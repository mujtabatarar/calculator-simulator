"""Fetch catalog photographs from the cited product pages and make web thumbnails.

Run only when refreshing the 50-brand expansion. URLs and models live in
src/brand-models.js; every downloaded image is validated by Pillow.
"""
from concurrent.futures import ThreadPoolExecutor, as_completed
from html.parser import HTMLParser
from io import BytesIO
from pathlib import Path
from urllib.parse import urljoin, urlparse, urlunparse
import json
import subprocess
import tempfile

from PIL import Image, ImageOps

ROOT = Path(__file__).resolve().parents[1]
IMAGES = ROOT / 'src' / 'product-images'
THUMBS = ROOT / 'src' / 'product-thumbnails'
IMAGES.mkdir(exist_ok=True)
THUMBS.mkdir(exist_ok=True)

class Images(HTMLParser):
    def __init__(self):
        super().__init__()
        self.tags = []
    def handle_starttag(self, tag, attrs):
        if tag in ('img', 'meta', 'a'):
            self.tags.append((tag, dict(attrs)))

def get(url):
    with tempfile.NamedTemporaryFile() as tmp:
        subprocess.run(['curl', '-fLsS', '--http1.1', '--retry', '2', '--max-time', '35',
                        url, '-o', tmp.name], check=True, stdout=subprocess.DEVNULL,
                       stderr=subprocess.PIPE)
        return Path(tmp.name).read_bytes()

def source_url(model, tags):
    strategy = model['photoStrategy']
    page = model['reference']
    if strategy == 'og':
        for tag, d in tags:
            if tag == 'meta' and d.get('property') == 'og:image':
                url = d['content']
                if model['brandSlug'] == 'victor':
                    parsed = urlparse(url)
                    url = urlunparse(parsed._replace(query=''))
                return urljoin(page, url)
    if strategy == 'sharp':
        for tag, d in tags:
            if tag == 'img' and d.get('src','').lower().endswith(f"{model['name'].lower()}.jpg"):
                return urljoin(page, d['src'])
        if model['name'] == 'EL-509TS':
            return urljoin(page, 'img/EL-509TS-GY.jpg')
        for tag, d in tags:
            if tag == 'img' and d.get('src','') == 'img/mainimg.jpg':
                return urljoin(page, d['src'])
    if strategy == 'aurora':
        for tag, d in tags:
            if tag == 'img' and d.get('alt','').lower().replace('-','') == f"aurora {model['name'].lower().replace('-','')}":
                return urljoin(page, d['src'])
        return urljoin(page, f"images/products/{model['name'].lower().replace('-','')}_sp.jpg")
    if strategy == 'olympia':
        for tag, d in tags:
            if tag == 'img' and 'pb_produktbild_gross' in d.get('class',''):
                return urljoin(page, d['src'])
    if strategy == 'citizen':
        for tag, d in tags:
            if tag == 'img' and '/product/big/' in d.get('src','') and model['name'].lower() in d.get('alt','').lower():
                return urljoin(page, d['src'])
    if strategy == 'milan':
        for tag, d in tags:
            src = d.get('src','')
            if tag == 'img' and 'productsImages' in src and '_02_adl.webp' in src:
                return urljoin(page, src)
        for tag, d in tags:
            src = d.get('src','')
            if tag == 'img' and 'productsImages' in src and '_01_l.webp' in src:
                return urljoin(page, src)
    if strategy == 'rebell':
        title = model['name'].replace(' ','').lower()
        for tag, d in tags:
            if tag == 'a' and '/files/content/image/' in d.get('href','') and title in d.get('title','').replace(' ','').lower():
                return d['href']
        # Some article pages omit the gallery link; the manufacturer's category
        # page supplies the same original image at this stable URL.
        catalog_id = {'SC2030':'30','SC2040':'37','SC2060S':'91','SC2080S':'88'}[model['name']]
        return f"https://www.rebell4you.com/files/content/image/{catalog_id}-{model['name'].lower()}.jpg"
    raise ValueError(f"No matching image on {page}")

def process(model):
    page = model['reference']
    html = get(page).decode('utf-8','replace')
    parser = Images(); parser.feed(html)
    image_url = source_url(model, parser.tags)
    image = Image.open(BytesIO(get(image_url)))
    image.load()
    image = ImageOps.exif_transpose(image)
    if image.mode not in ('RGB','RGBA'):
        image = image.convert('RGBA' if 'A' in image.getbands() else 'RGB')
    image.save(IMAGES / f"{model['slug']}.png", optimize=True)
    thumb = image.copy()
    thumb.thumbnail((900,900), Image.Resampling.LANCZOS)
    if thumb.mode == 'RGBA':
        white = Image.new('RGB', thumb.size, 'white')
        white.paste(thumb, mask=thumb.getchannel('A'))
        thumb = white
    thumb.convert('RGB').save(THUMBS / f"{model['slug']}.jpg", quality=87, optimize=True)
    return { 'brand':model['brand'], 'name':model['name'], 'slug':model['slug'],
             'page':page, 'image':image_url, 'size':list(image.size) }

models = json.loads(subprocess.check_output([
    'node','--input-type=module','-e',
    "import {brandModels} from './src/brand-models.js'; console.log(JSON.stringify(brandModels))"
], cwd=ROOT))
source_file = ROOT / 'BRAND_IMAGE_SOURCES.json'
results = json.loads(source_file.read_text()) if source_file.exists() else []
done = {row['slug'] for row in results if (IMAGES / f"{row['slug']}.png").exists()}
errors = []
with ThreadPoolExecutor(max_workers=8) as executor:
    futures = {executor.submit(process, model):model for model in models if model['slug'] not in done}
    for future in as_completed(futures):
        model = futures[future]
        try:
            result = future.result(); results.append(result)
            print(f"OK {result['brand']} {result['name']}: {result['size']} {result['image']}", flush=True)
        except Exception as exc:
            errors.append((model['brand'],model['name'],str(exc)))
            print(f"FAIL {model['brand']} {model['name']}: {exc}", flush=True)

(ROOT / 'BRAND_IMAGE_SOURCES.json').write_text(json.dumps(sorted(results,key=lambda x:(x['brand'],x['name'])),indent=2)+'\n')
print(f"Downloaded {len(results)} of {len(models)} product images")
if errors:
    raise SystemExit('\n'.join(f'{b} {n}: {e}' for b,n,e in errors))

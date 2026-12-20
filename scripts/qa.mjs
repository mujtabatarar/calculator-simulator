import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { models, pathFor } from '../src/models.js';
import { hardware, hardwareFamily } from '../src/hardware.js';
import { photoHardware } from '../src/photo-hardware.js';
import { languages, localizedPath } from '../src/i18n.js';
import { seoCopy } from '../src/seo-content.js';

const root = new URL('../',import.meta.url).pathname;
const dist = join(root,'dist');
const urls = new Set();
const photoHashes = new Set();
assert.equal(models.filter(model=>model.brand==='Casio').length,61,'Expected 61 Casio models');
assert.equal(models.length,112,'Expected 112 total model pages');
for (const brand of ['Sharp','Canon','Citizen','HP','Aurora','Deli','Olympia','Victor','MILAN','Rebell']) assert.equal(models.filter(model=>model.brand===brand).length,5,`Expected five ${brand} models`);
for (const model of models) {
  const url=pathFor(model);
  assert.ok(!urls.has(url),`Duplicate route: ${url}`); urls.add(url);
  assert.ok(model.reference.startsWith('https://'));
  assert.ok(model.supported.length>0 && model.planned.length>0);
  const file=join(dist,url,'index.html');
  const html=await readFile(file,'utf8');
  for (const expected of [model.name,'data-calculator','rel="canonical"','application/ld+json','Available now','In development']) assert.ok(html.includes(expected),`${url}: missing ${expected}`);
  assert.equal((html.match(/data-calculator/g)||[]).length,1,`${url}: a second interactive calculator was rendered`);
  assert.equal((html.match(/class="hardware-stage /g)||[]).length,1,`${url}: the pictured calculator must contain the controls`);
  assert.ok(!html.includes('class="key-grid"')&&!html.includes('class="reference-photo"'),`${url}: a separate generic calculator remains`);
  assert.ok(html.includes('class="model-guide"') && html.includes(`Can I use the ${model.brand} ${model.name} online?`),`${url}: useful model answers are missing`);
  assert.ok(html.includes(`href="/${model.brandSlug}/"`),`${url}: brand discovery link is missing`);
  if (model.brand==='Casio') {
    const extension=model.imageExt || 'png';
    const filename=`${model.slug}.${extension}`;
    const image=await readFile(join(dist,'product-images',filename));
    if (extension==='png') {
      assert.equal(image.subarray(1,4).toString(),'PNG',`${filename}: invalid PNG`);
      const width=image.readUInt32BE(16);
      const height=image.readUInt32BE(20);
      assert.ok(width>=(model.minImageWidth||1420) && height>=(model.minImageWidth||1420),`${filename}: full-resolution product image is missing`);
      assert.ok(html.includes(`width="${width}" height="${height}"`),`${url}: image dimensions do not match the full-resolution asset`);
      const thumbnail=await readFile(join(dist,'product-thumbnails',filename));
      assert.equal(thumbnail.readUInt32BE(16),1200,`${filename}: wrong thumbnail width`);
      assert.equal(thumbnail.readUInt32BE(20),1200,`${filename}: wrong thumbnail height`);
    } else {
      assert.equal(image.readUInt16BE(0),0xffd8,`${filename}: invalid JPEG`);
      assert.ok(image.length>40_000,`${filename}: incomplete photograph`);
      if (model.thumbnailExt) {
        assert.ok(image.length>(model.imageWidth===2000?100_000:40_000),`${filename}: original photograph is missing`);
        assert.ok(html.includes(`width="${model.imageWidth}" height="${model.imageHeight}"`),`${url}: image dimensions are wrong`);
        const thumbnail=await readFile(join(dist,'product-thumbnails',filename));
        assert.equal(thumbnail.readUInt16BE(0),0xffd8,`${filename}: invalid card thumbnail`);
      }
    }
    photoHashes.add(createHash('sha256').update(image).digest('hex'));
    assert.ok(html.includes(`/product-images/${filename}`),`${url}: wrong product image`);
    const map=hardware[hardwareFamily(model)];
    assert.ok(map,`${url}: hardware map is missing`);
    assert.ok(html.includes(`class="hardware-stage ${map.stageClass || 'casio-stage'}"`),`${url}: photo controls are missing`);
    const keys=new Set(map.keys.map(([key])=>key));
    for (const key of ['0','1','2','3','4','5','6','7','8','9','+','−','×','÷','ac','del','=']) assert.ok(keys.has(key),`${url}: missing ${key} hotspot`);
    const [left,top,width,height]=map.frame || [328,30,544,1140];
    for (const [key,x,y] of map.keys) assert.ok(x>=left&&x<=left+width&&y>=top&&y<=top+height,`${url}: ${key} hotspot outside photographed calculator`);
  } else if (model.brandSlug==='texas-instruments') {
    const filename=`${model.slug}.jpg`;
    const image=await readFile(join(dist,'product-images',filename));
    assert.equal(image.readUInt16BE(0),0xffd8,`${filename}: invalid JPEG`);
    assert.ok(image.length>500_000,`${filename}: product photograph is too small`);
    assert.ok(html.includes(`/product-images/${filename}`),`${url}: wrong product image`);
    assert.ok(html.includes('TraininteriorguyALT')&&html.includes('CC BY 4.0'),`${url}: attribution is missing`);
    const map=hardware[hardwareFamily(model)];
    for (const [key,x,y] of map.keys) assert.ok(x>=0&&x<=946&&y>=0&&y<=2048,`${url}: ${key} hotspot outside photograph`);
  } else {
    const filename=`${model.slug}.png`;
    const image=await readFile(join(dist,'product-images',filename));
    assert.equal(image.subarray(1,4).toString(),'PNG',`${filename}: invalid product image`);
    assert.ok(image.readUInt32BE(16)>=180 && image.readUInt32BE(20)>=180,`${filename}: photo is too small`);
    const thumb=await readFile(join(dist,'product-thumbnails',`${model.slug}.jpg`));
    assert.equal(thumb.readUInt16BE(0),0xffd8,`${filename}: invalid thumbnail`);
    assert.ok(html.includes('class="hardware-stage photo-stage"')&&html.includes(`/product-images/${filename}`),`${url}: interactive product photograph is missing`);
    assert.ok(html.includes(model.reference),`${url}: source attribution is missing`);
    assert.ok(!html.includes('class="key-grid"')&&!html.includes('class="reference-photo"'),`${url}: duplicate generic calculator remains`);
    const map=photoHardware(model);
    assert.ok(map,`${url}: photograph has no key layout`);
    const [left,top,right,bottom]=map.frame;
    assert.ok(left>=0&&top>=0&&right<=100&&bottom<=100&&right>left&&bottom>top,`${url}: photo crop is invalid`);
    const keySet=new Set(map.keys.map(([key])=>key));
    for (const key of ['0','1','2','3','4','5','6','7','8','9','+','−','×','÷','ac','=']) assert.ok(keySet.has(key),`${url}: photo key missing ${key}`);
    for (const [key,x,y] of map.keys) assert.ok(x>=0&&x<=1&&y>=0&&y<=1,`${url}: ${key} key outside photograph`);
  }
  assert.ok((await stat(file)).size>3000);
  assert.ok(html.includes('id="sound-toggle"'),`${url}: sound toggle is missing`);
  assert.ok(!html.includes('class="hardware-key" data-key="7" title='),`${url}: key tooltip should not cover the photograph`);
}
assert.equal(photoHashes.size,61,'Every Casio model needs its own distinct front photograph');
const home=await readFile(join(dist,'index.html'),'utf8');
for (const image of ['fx-991cw-pk.png','fx-jp900cw.png']) assert.ok(home.includes(`/product-images/${image}`),`Hero is missing ${image}`);
assert.ok(!home.includes('class="hero-photo hero-photo-back"><img src="/product-thumbnails/fx-991ex.png"'),'Previous hero photograph remains');
assert.ok(home.includes('id="model-search"'),'Homepage search is missing');
assert.ok(home.includes('id="model-directory"'),'Vertical model directory is missing');
assert.ok(!home.includes('id="slide-next"')&&!home.includes('id="slide-prev"'),'Horizontal carousel controls remain');
assert.equal((home.match(/class="model-card"/g)||[]).length,models.length,'Directory must list every model');
for (const brand of new Set(models.map(model=>model.brandSlug))) {
  assert.ok(home.includes(`data-brand="${brand}"`),`Company filter missing: ${brand}`);
  assert.ok(home.includes(`data-brand-group="${brand}"`),`Company group missing: ${brand}`);
}
for (const locale of ['es','ja','ar','fr','de','pt','it','ur']) {
  const localizedHome=await readFile(join(dist,locale,'index.html'),'utf8');
  assert.ok(localizedHome.includes('id="model-directory"'),`${locale}: model directory is missing`);
  assert.ok(!localizedHome.includes('Search by model or company...'),`${locale}: search placeholder is untranslated`);
}
for(const model of models) assert.ok(home.includes(pathFor(model)),`Homepage missing ${model.name}`);
for(const model of models.filter(model=>model.brand==='Casio')) assert.ok(home.includes(`/${(model.imageExt || 'png')==='png'||model.thumbnailExt?'product-thumbnails':'product-images'}/${model.slug}.${model.imageExt || 'png'}`),`Homepage missing ${model.name} photograph`);
assert.ok(home.includes('/product-images/ti-30xs-multiview.jpg'),'Homepage missing TI photograph');
for (const model of models.filter(model=>model.photoStrategy)) assert.ok(home.includes(`/product-thumbnails/${model.slug}.jpg`),`Homepage missing ${model.brand} ${model.name} thumbnail`);
const sitemap=await readFile(join(dist,'sitemap.xml'),'utf8');
const brands=[...new Set(models.map(model=>model.brandSlug))];
const modelByPath=new Map(models.map(model=>[pathFor(model),model]));
const pagePaths=['/',...brands.map(brand=>`/${brand}/`),...models.map(pathFor)];
assert.equal((sitemap.match(/<url>/g)||[]).length,pagePaths.length*languages.length,'Sitemap does not list every canonical page');
for(const path of pagePaths) for (const [locale] of languages) {
  const local=localizedPath(locale,path);
  assert.ok(sitemap.includes(`https://simulator.zeepora.com${local}`),`Sitemap missing ${local}`);
  const file=join(dist,local,'index.html');
  const html=await readFile(file,'utf8');
  assert.ok(html.includes('<h1') && html.includes('<meta name="description"'),`${local}: search text is missing`);
  assert.ok(html.includes(`<html lang="${locale}"`),`${local}: incorrect language`);
  assert.ok(html.includes(`rel="canonical" href="https://simulator.zeepora.com${local}"`),`${local}: incorrect canonical`);
  assert.ok(html.includes('id="language-switcher"'),`${local}: language menu missing`);
  for (const [alternate] of languages) assert.ok(html.includes(`hreflang="${alternate}" href="https://simulator.zeepora.com${localizedPath(alternate,path)}"`),`${local}: missing ${alternate} alternate`);
  if (locale==='ar'||locale==='ur') assert.ok(html.includes('dir="rtl"'),`${local}: missing RTL direction`);
  const json=html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/)?.[1];
  assert.ok(json,`${local}: JSON-LD is missing`);
  const schema=JSON.parse(json);
  if (path!=='/') assert.ok(schema['@graph']?.some(item=>item['@type']==='BreadcrumbList'),`${local}: breadcrumb data is missing`);
  if (brands.some(brand=>path===`/${brand}/`)) {
    assert.ok(html.includes('class="brand-directory"'),`${local}: brand model list is missing`);
    for (const model of models.filter(model=>path===`/${model.brandSlug}/`)) assert.ok(html.includes(localizedPath(locale,pathFor(model))),`${local}: missing ${model.name}`);
  } else if (path!=='/') {
    const model=modelByPath.get(path);
    const c=seoCopy(locale);
    for (const answer of [c.qUse(model.brand,model.name),c.qWorks(model.name),c.qExact(model.name)]) assert.ok(html.includes(answer),`${local}: model-specific answer is missing`);
  }
}
assert.ok((await readFile(join(dist,'robots.txt'),'utf8')).includes('Sitemap:'));
assert.ok((await readFile(join(dist,'llms.txt'),'utf8')).includes('does not claim exact hardware emulation'));
console.log(`QA passed: ${pagePaths.length*languages.length} canonical pages across ${languages.length} languages, ${brands.length} brand hubs, ${models.length} model guides, images, controls, structured data and crawl files.`);

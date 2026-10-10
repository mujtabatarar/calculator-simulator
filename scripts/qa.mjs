import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { createHash } from 'node:crypto';
import { join } from 'node:path';
import { models, pathFor } from '../src/models.js';
import { hardware, hardwareFamily } from '../src/hardware.js';

const root = new URL('../',import.meta.url).pathname;
const dist = join(root,'dist');
const urls = new Set();
const photoHashes = new Set();
assert.equal(models.filter(model=>model.brand==='Casio').length,61,'Expected 61 Casio models');
assert.equal(models.length,62,'Expected 62 total model pages');
for (const model of models) {
  const url=pathFor(model);
  assert.ok(!urls.has(url),`Duplicate route: ${url}`); urls.add(url);
  assert.ok(model.reference.startsWith('https://'));
  assert.ok(model.supported.length>0 && model.planned.length>0);
  const file=join(dist,url,'index.html');
  const html=await readFile(file,'utf8');
  for (const expected of [model.name,'data-calculator','rel="canonical"','application/ld+json','Available now','In development']) assert.ok(html.includes(expected),`${url}: missing ${expected}`);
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
  } else {
    const filename=`${model.slug}.jpg`;
    const image=await readFile(join(dist,'product-images',filename));
    assert.equal(image.readUInt16BE(0),0xffd8,`${filename}: invalid JPEG`);
    assert.ok(image.length>500_000,`${filename}: product photograph is too small`);
    assert.ok(html.includes(`/product-images/${filename}`),`${url}: wrong product image`);
    assert.ok(html.includes('TraininteriorguyALT')&&html.includes('CC BY 4.0'),`${url}: attribution is missing`);
    const map=hardware[hardwareFamily(model)];
    for (const [key,x,y] of map.keys) assert.ok(x>=0&&x<=946&&y>=0&&y<=2048,`${url}: ${key} hotspot outside photograph`);
  }
  assert.ok((await stat(file)).size>3000);
  assert.ok(html.includes('id="sound-toggle"'),`${url}: sound toggle is missing`);
  assert.ok(!html.includes('class="hardware-key" data-key="7" title='),`${url}: key tooltip should not cover the photograph`);
}
assert.equal(photoHashes.size,61,'Every Casio model needs its own distinct front photograph');
const home=await readFile(join(dist,'index.html'),'utf8');
assert.ok(home.includes('id="model-search"'),'Homepage search is missing');
for(const model of models) assert.ok(home.includes(pathFor(model)),`Homepage missing ${model.name}`);
for(const model of models.filter(model=>model.brand==='Casio')) assert.ok(home.includes(`/${(model.imageExt || 'png')==='png'||model.thumbnailExt?'product-thumbnails':'product-images'}/${model.slug}.${model.imageExt || 'png'}`),`Homepage missing ${model.name} photograph`);
assert.ok(home.includes('/product-images/ti-30xs-multiview.jpg'),'Homepage missing TI photograph');
const sitemap=await readFile(join(dist,'sitemap.xml'),'utf8');
for(const path of ['/',...models.map(pathFor)]) assert.ok(sitemap.includes(`https://simulator.zeepora.com${path}`));
assert.ok((await readFile(join(dist,'robots.txt'),'utf8')).includes('Sitemap:'));
assert.ok((await readFile(join(dist,'llms.txt'),'utf8')).includes('does not claim exact hardware emulation'));
console.log(`QA passed: ${models.length} photographed model routes, 61 unique Casio front views, key maps, homepage, source links and crawl files.`);

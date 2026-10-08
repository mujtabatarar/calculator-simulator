import assert from 'node:assert/strict';
import { readFile, stat } from 'node:fs/promises';
import { join } from 'node:path';
import { models, pathFor } from '../src/models.js';

const root = new URL('../',import.meta.url).pathname;
const dist = join(root,'dist');
const urls = new Set();
assert.equal(models.filter(model=>model.brand==='Casio').length,21,'Expected the original Casio model plus 20 additional Casio models');
assert.equal(models.length,22,'Expected 22 total model pages');
for (const model of models) {
  const url=pathFor(model);
  assert.ok(!urls.has(url),`Duplicate route: ${url}`); urls.add(url);
  assert.ok(model.reference.startsWith('https://'));
  assert.ok(model.supported.length>0 && model.planned.length>0);
  const file=join(dist,url,'index.html');
  const html=await readFile(file,'utf8');
  for (const expected of [model.name,'data-calculator','rel="canonical"','application/ld+json','Available now','In development']) assert.ok(html.includes(expected),`${url}: missing ${expected}`);
  assert.ok((await stat(file)).size>3000);
}
const home=await readFile(join(dist,'index.html'),'utf8');
assert.ok(home.includes('id="model-search"'),'Homepage search is missing');
for(const model of models) assert.ok(home.includes(pathFor(model)),`Homepage missing ${model.name}`);
const sitemap=await readFile(join(dist,'sitemap.xml'),'utf8');
for(const path of ['/',...models.map(pathFor)]) assert.ok(sitemap.includes(`https://simulator.zeepora.com${path}`));
assert.ok((await readFile(join(dist,'robots.txt'),'utf8')).includes('Sitemap:'));
assert.ok((await readFile(join(dist,'llms.txt'),'utf8')).includes('does not claim exact hardware emulation'));
console.log(`QA passed: ${models.length} model routes, homepage, source links, feature scope and crawl files.`);

import { readFile, mkdir, writeFile, cp, rm } from 'node:fs/promises';
import { join, dirname } from 'node:path';
import { models, pathFor } from '../src/models.js';
import { hardware, hardwareFamily, hardwareButton } from '../src/hardware.js';
import { languages, localizedPath, modelDescription, t } from '../src/i18n.js';

const root = new URL('../', import.meta.url).pathname;
const dist = join(root, 'dist');
const origin = 'https://simulator.zeepora.com';
const escape = value => String(value).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
const layout = ({title,description,path,body,schema,image,locale='en',basePath=path}) => `<!doctype html>
<html lang="${locale}"${['ar','ur'].includes(locale)?' dir="rtl"':''}><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title>${escape(title)}</title><meta name="description" content="${escape(description)}"><meta name="theme-color" content="#111827">
<link rel="canonical" href="${origin}${path}">${languages.map(([code])=>`<link rel="alternate" hreflang="${code}" href="${origin}${localizedPath(code,basePath)}">`).join('')}<link rel="alternate" hreflang="x-default" href="${origin}${basePath}">${image?`<meta property="og:image" content="${origin}${image}"><meta name="twitter:card" content="summary_large_image">`:""}<meta property="og:type" content="website"><meta property="og:title" content="${escape(title)}"><meta property="og:description" content="${escape(description)}"><meta property="og:url" content="${origin}${path}">
<link rel="icon" href="/favicon.svg" type="image/svg+xml"><link rel="stylesheet" href="/styles.css"><script type="application/ld+json">${JSON.stringify(schema)}</script></head>
<body>${body}<script type="module" src="/app.js"></script></body></html>`;
const header = `<header class="site-header"><a class="logo" href="/" aria-label="Calcarium home"><span class="logo-mark">C<span>·</span></span><span>calcarium</span></a><nav aria-label="Main navigation"><a href="/#models">Models</a><a href="/#about">About</a></nav></header>`;
const imageFor = m => `/product-images/${m.slug}.${m.imageExt || (m.brandSlug==='casio'?'png':'jpg')}`;
const thumbnailFor = m => m.thumbnailExt ? `/product-thumbnails/${m.slug}.${m.thumbnailExt}` : m.brandSlug==='casio' && (m.imageExt || 'png')==='png' ? `/product-thumbnails/${m.slug}.png` : imageFor(m);
const imageSizes = new Map(await Promise.all(models.map(async m => {
  if ((m.imageExt || (m.brandSlug==='casio'?'png':'jpg'))!=='png') return [m.slug,[m.imageWidth || (m.brandSlug==='casio'?1200:1859),m.imageHeight || 4025]];
  const data=await readFile(join(root,'src',imageFor(m)));
  return [m.slug,[data.readUInt32BE(16),data.readUInt32BE(20)]];
})));
const imageWidthFor = m => imageSizes.get(m.slug)[0];
const imageHeightFor = m => imageSizes.get(m.slug)[1];
const productPage = m => m.productPage || `https://www.casio.com/intl/scientific-calculators/product.${m.name.replaceAll(' ','').toUpperCase()}/`;
const imageCredit = m => m.brandSlug==='casio'
  ? `<p class="image-credit">Front photograph: <a href="${productPage(m)}" target="_blank" rel="noopener noreferrer">Casio official product page</a>.</p>`
  : m.brandSlug==='texas-instruments'
    ? `<p class="image-credit">Front photograph: <a href="https://commons.wikimedia.org/wiki/File:TI30XSMV.jpg" target="_blank" rel="noopener noreferrer">TraininteriorguyALT / Wikimedia Commons</a>, <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noopener noreferrer">CC BY 4.0</a>. Unmodified.</p>`
    : `<p class="image-credit">Front photograph: <a href="${escape(m.reference)}" target="_blank" rel="noopener noreferrer">${m.brandSlug==='citizen'?'Citizen model distributor':'Product image source'}</a>.</p>`;
const footer = `<footer class="footer"><div><a class="logo" href="/"><span class="logo-mark">C<span>·</span></span><span>calcarium</span></a><p>Interactive calculator studies, built for learning and exploration.</p></div><div><span>Independent project. Product names belong to their owners.</span><span>© ${new Date().getFullYear()} Calcarium</span></div></footer>`;
const renderCalculator = m => {
  if (hardware[hardwareFamily(m)]) {
    const h = hardware[hardwareFamily(m)];
    const [left,top,width,frameHeight] = h.frame || [328,30,544,1140];
    const [x,y,w,height] = h.screen;
    const screenStyle = `left:${((x-left)/width*100).toFixed(2)}%;top:${((y-top)/frameHeight*100).toFixed(2)}%;width:${(w/width*100).toFixed(2)}%;height:${(height/frameHeight*100).toFixed(2)}%`;
    return `<div class="calculator hardware-calculator" data-calculator data-model="${escape(m.slug)}"><div class="hardware-stage ${h.stageClass || (m.brandSlug==='casio'?'casio-stage':'ti-stage')}"><img class="hardware-image" src="${imageFor(m)}" alt="Front view of ${escape(m.brand)} ${escape(m.name)}" width="${imageWidthFor(m)}" height="${imageHeightFor(m)}" fetchpriority="high"><div class="hardware-screen" style="${screenStyle}"><div class="screen-top"><span id="angle-indicator">DEG</span><span>CALC</span></div><div class="screen-expression" id="expression" aria-label="Current expression">0</div><div class="screen-result" id="result" aria-live="polite">0</div></div>${h.keys.map(key=>hardwareButton(key,h.frame)).join('')}</div><div class="calc-status" id="calc-status" aria-live="polite">Ready</div></div>`;
  }
  const photo = m.photoStrategy ? `<figure class="reference-photo"><img src="${imageFor(m)}" alt="${escape(m.brand)} ${escape(m.name)} product photograph" width="${imageWidthFor(m)}" height="${imageHeightFor(m)}" fetchpriority="high"><figcaption>Product photograph · core calculation preview below</figcaption></figure>` : '';
  return `${photo}<div class="calculator" data-calculator data-model="${escape(m.slug)}"><div class="calc-head"><div><span class="calc-brand">${escape(m.brand)}</span><span class="calc-model">${escape(m.name)}</span></div><span class="solar" aria-hidden="true"></span></div><div class="screen"><div class="screen-top"><span id="angle-indicator">DEG</span><span>SCI</span></div><div class="screen-expression" id="expression" aria-label="Current expression">0</div><div class="screen-result" id="result" aria-live="polite">0</div></div><div class="calc-status" id="calc-status">Ready</div><div class="key-grid">${m.keys.flat().map(key=>`<button type="button" class="calc-key ${['='].includes(key)?'equals':''} ${['ac','del'].includes(key)?'danger':''} ${['shift','mode','left','right','up','down','on'].includes(key)?'utility':''}" data-key="${key}" aria-label="${key==='del'?'Delete':key==='ac'?'Clear all':key==='pow'?'Power':key==='sqrt'?'Square root':key==='square'?'Square':key==='ans'?'Previous answer':key}">${({shift:'SHIFT',mode:'DEG/RAD',left:'←',right:'→',up:'↑',down:'↓',on:'ON',asin:'sin⁻¹',acos:'cos⁻¹',atan:'tan⁻¹',sqrt:'√',square:'x²',pow:'xʸ',factorial:'x!',reciprocal:'1/x',del:'DEL',ac:'AC',ans:'Ans'})[key]??key}</button>`).join('')}</div></div>`;
};
const card = m => `<a class="model-card" data-search="${escape(`${m.brand} ${m.name} ${m.family}`)}" href="${pathFor(m)}" aria-label="Open ${escape(m.brand)} ${escape(m.name)} simulator"><div class="model-photo"><img src="${thumbnailFor(m)}" alt="" loading="lazy" width="${thumbnailFor(m)===imageFor(m)?imageWidthFor(m):1200}" height="${thumbnailFor(m)===imageFor(m)?imageHeightFor(m):1200}"></div><div class="card-details"><span class="brand-tag">${escape(m.brand)}</span><h4>${escape(m.name)}</h4><small>${escape(m.family)} calculator</small></div><span class="round-arrow" aria-hidden="true">↗</span></a>`;
const brandGroups = [...new Set(models.map(m=>m.brandSlug))].map(slug => ({slug,brand:models.find(m=>m.brandSlug===slug).brand,items:models.filter(m=>m.brandSlug===slug)})).sort((a,b)=>a.brand.localeCompare(b.brand,'en'));
const brandFilters = `<div class="brand-filters" role="group" aria-label="Filter by company"><button class="brand-filter" type="button" data-brand="all" aria-pressed="true">All companies <span>${models.length}</span></button>${brandGroups.map(group=>`<button class="brand-filter" type="button" data-brand="${group.slug}" aria-pressed="false">${escape(group.brand)} <span>${group.items.length}</span></button>`).join('')}</div>`;
const modelDirectory = brandGroups.map(group=>`<section class="brand-group" data-brand-group="${group.slug}" aria-labelledby="brand-${group.slug}"><div class="brand-group-heading"><h3 id="brand-${group.slug}">${escape(group.brand)}</h3><span class="brand-group-count">${group.items.length} models</span></div><div class="model-list">${group.items.sort((a,b)=>a.name.localeCompare(b.name,'en',{numeric:true})).map(card).join('')}</div></section>`).join('');
const home = `<div class="site-shell">${header}<main><section class="hero"><div class="hero-copy"><span class="eyebrow"><span class="pulse"></span> THE CALCULATOR LIBRARY</span><h1>Find your calculator.<br><em>Make it click.</em></h1><p>Explore the calculators you know through crisp product photography, responsive keys, and a clear view of what each simulator can do.</p><div class="hero-actions"><a class="button primary" href="#models">Explore models <span>↗</span></a><a class="text-link" href="#about">How it works <span>↓</span></a></div><div class="hero-facts"><div><strong>${models.length.toString().padStart(2,'0')}</strong><span>models to explore</span></div><div><strong>24/7</strong><span>browser access</span></div><div><strong>⌘</strong><span>keyboard ready</span></div></div></div><div class="hero-art" aria-hidden="true"><div class="hero-glow"></div><div class="hero-photo hero-photo-back"><img src="/product-images/fx-jp900cw.png" srcset="/product-thumbnails/fx-jp900cw.png 1200w, /product-images/fx-jp900cw.png 1440w" sizes="(max-width:620px) 407px, 561px" alt="" width="1440" height="1440" decoding="async"></div><div class="hero-photo hero-photo-front"><img src="/product-images/fx-991cw-pk.png" srcset="/product-thumbnails/fx-991cw-pk.png 1200w, /product-images/fx-991cw-pk.png 2000w" sizes="(max-width:620px) 407px, 561px" alt="" width="2000" height="2000" fetchpriority="high" decoding="async"></div><div class="hero-art-caption"><span>THE CALCULATOR LIBRARY</span><strong>${models.length} models to explore</strong></div></div></section><section id="models" class="models-section"><div class="section-heading"><div><span class="eyebrow dark">01 / EXPLORE THE COLLECTION</span><h2>Find your calculator.</h2><p>Choose a model to open its dedicated simulator and feature guide.</p></div></div><div class="model-toolbar"><label for="model-search">Search models</label><input id="model-search" type="search" placeholder="Search by model or company..." autocomplete="off"><span id="model-count" role="status" aria-live="polite">${models.length} models</span><button id="clear-filters" type="button" hidden>Clear filters</button></div><div class="filter-heading">Filter by company</div>${brandFilters}<div class="model-directory" id="model-directory">${modelDirectory}</div><div id="model-empty" class="model-empty" hidden><strong>No models found.</strong><p>Try another model name or company.</p><button type="button" id="empty-reset">Clear filters</button></div></section><section id="about" class="about-section"><div class="about-label">BUILT TO BE USEFUL</div><div><h2>A place to learn by doing.</h2><p>Each model page shows an interactive keyboard, calculation history and an honest feature checklist. We add deeper modes only after they pass model-specific checks against published documentation.</p><a href="#models" class="text-link light">Choose a model <span>↗</span></a></div><div class="about-grid"><div><span>01</span><h3>Pick a model</h3><p>Browse the collection by maker and model name.</p></div><div><span>02</span><h3>Press the keys</h3><p>Use your mouse, touch screen or keyboard.</p></div><div><span>03</span><h3>See the scope</h3><p>Check supported functions before relying on a result.</p></div></div></section></main>${footer}</div>`;

const localizeBody = (body, locale, basePath, model) => {
  const options = languages.map(([code,label])=>`<option value="${localizedPath(code,basePath)}"${code===locale?' selected':''}>${label}</option>`).join('');
  const picker = `<label class="language-picker"><span>🌐</span><select id="language-switcher" aria-label="Language">${options}</select></label>`;
  let result = body.replace(header,header.replace('</header>',`${picker}</header>`));
  if (model && locale!=='en') result=result.replaceAll(escape(model.description),escape(modelDescription(locale,model)));
  if (locale!=='en') {
    if (model) {
      result=result.replace(`${escape(model.brand.toUpperCase())} / ${escape(model.family.toUpperCase())}`,`${escape(model.brand.toUpperCase())} / ${escape(t(locale,`${model.family} calculator`))}`);
      result=result.replace(`${escape(model.brand)} and ${escape(model.name)} are trademarks of their respective owners. This independent educational simulator is not affiliated with or endorsed by the manufacturer.`,`${escape(model.brand)} ${escape(model.name)} · ${escape(t(locale,'Independent educational project, not affiliated with or endorsed by the manufacturer.'))}`);
    }
    result=result.replace(/>([^<>]+)</g,(match,value)=>{
      const phrase=value.trim();
      if (!phrase) return match;
      let translated=t(locale,phrase);
      if (/^\d+ models$/.test(phrase)) translated=phrase.replace('models',t(locale,'models'));
      if (phrase===`${models.length} models to explore`) translated=`${models.length} ${t(locale,'models to explore')}`;
      return `>${value.slice(0,value.indexOf(phrase))}${escape(translated)}${value.slice(value.indexOf(phrase)+phrase.length)}<`;
    });
    result=result.replace('placeholder="Search by model or company..."',`placeholder="${escape(t(locale,'Search by model or company...'))}"`);
    for (const key of ['Mute calculator key sounds','Previous models','Next models']) result=result.replaceAll(`aria-label="${key}"`,`aria-label="${escape(t(locale,key))}"`);
    for (const key of ['Main navigation','Language','Filter by company']) result=result.replaceAll(`aria-label="${key}"`,`aria-label="${escape(t(locale,key))}"`);
    result=result.replace(/aria-label="Open ([^"]+) simulator"/g,(_match,name)=>`aria-label="${escape(t(locale,'Open'))} ${name} ${escape(t(locale,'simulator.').replace(/[.۔。]$/,''))}"`);
  }
  if (locale!=='en') result=result.replace(/href="(\/[^"]*)"/g,(_match,href)=>`href="${localizedPath(locale,href)}"`);
  return result;
};

async function save(path,content) { const file=join(dist,path); await mkdir(dirname(file),{recursive:true}); await writeFile(file,content); }
await rm(dist,{recursive:true,force:true});
await mkdir(dist,{recursive:true});
for (const [locale] of languages) {
  const path=localizedPath(locale,'/');
  const description=locale==='en'?'Explore interactive calculator simulators. Browse models, use the keys, and discover supported functions.':`${t(locale,'THE CALCULATOR LIBRARY')} — ${t(locale,'Find your calculator.')} ${models.length} ${t(locale,'models')}.`;
  await save(join(path,'index.html'),layout({title:locale==='en'?'Calcarium — Interactive Calculator Simulators':`Calcarium — ${t(locale,'THE CALCULATOR LIBRARY')}`,description,path,basePath:'/',locale,body:localizeBody(home,locale,'/'),schema:{'@context':'https://schema.org','@type':'WebSite',name:'Calcarium',url:origin+path,description}}));
}
for (const m of models) {
  const path=pathFor(m);
  const body=`<div class="site-shell model-page ${m.tone}">${header}<main><div class="breadcrumb"><a href="/">Home</a><span>/</span><a href="/#models">Models</a><span>/</span><strong>${escape(m.name)}</strong></div><section class="model-hero"><div class="model-copy"><span class="eyebrow dark">${escape(m.brand.toUpperCase())} / ${escape(m.family.toUpperCase())}</span><h1>${escape(m.name)}<br><em>simulator.</em></h1><p>${escape(m.description)}</p><div class="model-meta"><span><b>01</b> Interactive keys</span><span><b>02</b> Keyboard support</span><span><b>03</b> Calculation history</span></div><a class="model-source" href="${escape(m.reference)}" target="_blank" rel="noopener noreferrer">Official model specifications ↗</a></div><div class="simulator-wrap"><div class="simulator-toolbar"><span class="live-indicator"><span></span> Interactive simulator</span><button type="button" id="sound-toggle" class="sound-toggle" aria-pressed="true" aria-label="Mute calculator key sounds">Sound on <span aria-hidden="true">♪</span></button></div>${renderCalculator(m)}<div class="keyboard-hint">⌨ Number and operator keys · Enter = result · Esc = clear · ! factorial · % percent · p π · e Euler constant</div>${imageCredit(m)}</div></section><section class="detail-section"><div class="detail-column"><span class="eyebrow dark">MODEL NOTES</span><h2>What works today.</h2><p>This is an independent simulator. Its current calculation core covers the functions below. It does not yet reproduce every hardware mode, screen behavior or physical detail.</p></div><div class="feature-list"><h3>Available now</h3>${m.supported.map(x=>`<div><span class="check">✓</span>${escape(x)}</div>`).join('')}<h3 class="planned-title">In development</h3>${m.planned.map(x=>`<div class="planned"><span class="check">○</span>${escape(x)}</div>`).join('')}</div></section><section class="history-section"><div><span class="eyebrow dark">YOUR SESSION</span><h2>Calculation history</h2><p>Recent results remain in this browser tab. Select one to reuse its answer.</p></div><div class="history-panel"><div class="history-head"><span>RECENT CALCULATIONS</span><button type="button" id="clear-history">Clear history</button></div><ol id="history-list"><li class="empty-history">No calculations yet. Try 12 × 8.</li></ol></div></section><section class="disclaimer">${escape(m.brand)} and ${escape(m.name)} are trademarks of their respective owners. This independent educational simulator is not affiliated with or endorsed by the manufacturer.</section></main>${footer}</div>`;
  const schema={'@context':'https://schema.org','@type':'WebApplication',name:`${m.brand} ${m.name} simulator`,url:origin+path,applicationCategory:'EducationalApplication',operatingSystem:'Web',description:m.description,isAccessibleForFree:true,image:origin+imageFor(m)};
  for (const [locale] of languages) {
    const localized=localizedPath(locale,path);
    const description=modelDescription(locale,m);
    await save(join(localized,'index.html'),layout({title:`${m.brand} ${m.name} ${t(locale,'simulator.').replace(/[.۔。]$/,'')} | Calcarium`,description,path:localized,basePath:path,locale,body:localizeBody(body,locale,path,m),schema:{...schema,url:origin+localized,description},image:imageFor(m)}));
  }
}
for (const asset of ['app.js','engine.js','i18n.js','styles.css','favicon.svg']) await cp(join(root,'src',asset),join(dist,asset));
await cp(join(root,'src','product-images'),join(dist,'product-images'),{recursive:true});
await cp(join(root,'src','product-thumbnails'),join(dist,'product-thumbnails'),{recursive:true});
await save('robots.txt',`User-agent: *\nAllow: /\nSitemap: ${origin}/sitemap.xml\n`);
await save('sitemap.xml',`<?xml version="1.0" encoding="UTF-8"?><urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">${['/',...models.map(pathFor)].flatMap(path=>languages.map(([locale])=>`<url><loc>${origin}${localizedPath(locale,path)}</loc>${languages.map(([code])=>`<xhtml:link rel="alternate" hreflang="${code}" href="${origin}${localizedPath(code,path)}"/>`).join('')}</url>`)).join('')}</urlset>`);
await save('llms.txt',`# Calcarium\n\nAn independent educational calculator simulator library. This release supports a documented subset of each model's functions and does not claim exact hardware emulation.\n\n## Models\n${models.map(m=>`- [${m.brand} ${m.name}](${origin}${pathFor(m)}): ${m.description} Supported: ${m.supported.join('; ')}. Planned: ${m.planned.join('; ')}. Official specifications: ${m.reference}`).join('\n')}\n`);
console.log(`Built ${models.length} model pages in ${languages.length} languages and ${languages.length} homepages.`);

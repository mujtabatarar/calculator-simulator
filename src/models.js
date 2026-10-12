import { brandModels } from './brand-models.js';

export const models = [
  {
    brand: 'Casio', brandSlug: 'casio', slug: 'fx-991es-plus-2', name: 'fx-991ES PLUS-2',
    family: 'Scientific', tone: 'graphite', display: 'Natural textbook display',
    description: 'A scientific calculator inspired by the fx-991ES PLUS 2nd edition. Explore core arithmetic, trigonometry, logarithms and powers in an interactive layout.',
    reference: 'https://www.casio.com/europe/scientific-calculators/product.FX-991ESPLUS-2/',
    supported: ['Arithmetic and parentheses', 'Degree and radian trigonometry', 'Inverse trigonometry', 'Logarithms and powers', 'Factorial, percent and constants', 'Answer memory and history'],
    planned: ['Natural textbook rendering', 'Fractions and exact answers', 'Matrix and vector modes', 'Complex numbers', 'Equation, integral and differential modes', 'All 417 hardware functions'],
    keys: [
      ['shift','mode','left','right','on'],
      ['sin','cos','tan','log','ln'],
      ['asin','acos','atan','sqrt','square'],
      ['(',')','pow','factorial','reciprocal'],
      ['7','8','9','del','ac'],
      ['4','5','6','×','÷'],
      ['1','2','3','+','−'],
      ['0','.','π','ans','=']
    ]
  },
  {
    brand: 'Texas Instruments', brandSlug: 'texas-instruments', slug: 'ti-30xs-multiview', name: 'TI-30XS MultiView',
    family: 'Scientific', tone: 'indigo', display: 'Four-line display',
    description: 'An interactive scientific calculator inspired by the TI-30XS MultiView, with entry history and core scientific operations.',
    reference: 'https://education.ti.com/en/products/calculators/scientific-calculators/ti-30xs-mv',
    supported: ['Arithmetic and parentheses', 'Degree and radian trigonometry', 'Inverse trigonometry', 'Logarithms and powers', 'Factorial, percent and constants', 'Answer memory and history'],
    planned: ['MathPrint and exact results', 'Fraction editor', 'Statistics and data lists', 'Table mode', 'Seven variable memories', 'All hardware menu modes'],
    keys: [
      ['mode','left','right','up','down'],
      ['sin','cos','tan','log','ln'],
      ['asin','acos','atan','sqrt','square'],
      ['(',')','pow','factorial','reciprocal'],
      ['7','8','9','del','ac'],
      ['4','5','6','×','÷'],
      ['1','2','3','+','−'],
      ['0','.','π','ans','=']
    ]
  }
];

export const pathFor = model => `/${model.brandSlug}/${model.slug}/`;

// Every entry below is listed in an official Casio family catalog. These are
// core-mode previews: the shared engine is never presented as full emulation.
const casioFamilies = [
  {
    family: 'ClassWiz CW', tone: 'cw', display: 'Natural textbook display',
    reference: 'https://www.casio.com/content/dam/casio/global/calculator/scientific-calculators/catalog/Classwiz_CW_Catalog.pdf',
    models: ['fx-991CW','fx-570CW','fx-350CW','fx-82CW'],
    planned: ['Model-specific key map and menus','Icon menu and natural textbook display','Fraction and exact-result modes','Statistics and table modes','Full model-specific function set']
  },
  {
    family: 'ClassWiz EX', tone: 'ex', display: 'High-resolution natural display',
    reference: 'https://www.casio.com/content/dam/casio/global/calculator/scientific-calculators/catalog/Classwiz_EX_Catalog.pdf',
    models: ['fx-991EX','fx-570EX','fx-350EX','fx-82EX'],
    planned: ['Model-specific key map and SHIFT layer','High-resolution natural display','Fraction and exact-result modes','Statistics and table modes','Full model-specific function set']
  },
  {
    family: 'ES PLUS 2nd edition', tone: 'es', display: 'Natural textbook display',
    reference: 'https://www.casio.com/content/dam/casio/global/calculator/scientific-calculators/catalog/fx-ES_PLUS_2.pdf',
    models: ['fx-570ES PLUS-2','fx-95ES PLUS-2','fx-82ES PLUS-2','fx-85ES PLUS-2','fx-350ES PLUS-2'],
    planned: ['Model-specific key map and SHIFT layer','Natural textbook display','Fraction and exact-result modes','Statistics and equation modes','Full model-specific function set']
  },
  {
    family: 'MS 2nd edition', tone: 'ms', display: 'Two-line display',
    reference: 'https://www.casio.com/content/dam/casio/global/calculator/scientific-calculators/catalog/fx_MS_2nd_Catalog.pdf',
    models: ['fx-82MS-2','fx-85MS-2','fx-350MS-2','fx-95MS-2','fx-991MS-2','fx-570MS-2','fx-100MS-2'],
    planned: ['Model-specific key map and SHIFT layer','Two-line screen behavior','Fraction operations','Statistics and memory modes','Full model-specific function set']
  }
];

const coreSupported = [
  'Arithmetic and parentheses', 'Degree and radian trigonometry',
  'Inverse trigonometry', 'Logarithms and powers',
  'Factorial, percent and constants', 'Answer memory and history'
];
const additionalCasioModels = casioFamilies.flatMap(series => series.models.map(name => ({
  brand: 'Casio', brandSlug: 'casio',
  slug: name.toLowerCase().replaceAll(' ','-'), name,
  family: series.family, tone: series.tone, display: series.display,
  description: `Explore a core scientific calculation preview for the Casio ${name}, part of the ${series.family} family. Use arithmetic, trigonometry, logarithms and powers; model-specific modes are documented as planned.`,
  reference: series.reference,
  supported: coreSupported,
  planned: series.planned,
  keys: models[0].keys
})));
models.splice(1, 0, ...additionalCasioModels);

// Additional catalog entries are individually photographed Casio products.
// Color suffixes are separate Casio product identifiers, with their own pages.
const nextTwenty = [
  ['fx-350MS','MS original','ms-legacy','ms_old','jpg',1000],
  ['fx-570MS','MS original','ms','ms','jpg',1200],
  ['fx-82MS','MS original','ms-legacy','ms_old','jpg',1000],
  ['fx-85MS','MS original','ms-legacy','ms_old','jpg',1000],
  ['fx-95MS','MS original','ms-legacy','ms_old','jpg',1000],
  ['fx-991MS','MS original','ms-legacy','ms_old_advanced','jpg',1000],
  ['fx-570ES PLUS','ES PLUS original','es-legacy','es_old','jpg',1000],
  ['fx-82ES PLUS BK','ES PLUS original','es-legacy','es_old_basic','jpg',1000],
  ['fx-85ES PLUS','ES PLUS original','es-legacy','es_old_basic','jpg',1000],
  ['fx-95ES PLUS','ES PLUS original','es-legacy','es_old_basic','jpg',1000],
  ['fx-991ES PLUS','ES PLUS original','es-legacy','es_old','jpg',1000],
  ['fx-991CW-PK','ClassWiz CW color','cw','cw','png',1200],
  ['fx-991EX-BU','ClassWiz EX color','ex','ex','png',1200],
  ['fx-991EX-PK','ClassWiz EX color','ex','ex','png',1200],
  ['fx-570EX-BU','ClassWiz EX color','ex','ex','png',1200],
  ['fx-570EX-PK','ClassWiz EX color','ex','ex','png',1200],
  ['fx-570ES PLUS-2BU','ES PLUS 2nd edition color','es','es','png',1200],
  ['fx-570ES PLUS-2PK','ES PLUS 2nd edition color','es','es','png',1200],
  ['fx-82ES PLUS-2BU','ES PLUS 2nd edition color','es','es','png',1200],
  ['fx-82ES PLUS-2PK','ES PLUS 2nd edition color','es','es','png',1200]
].map(([name,family,tone,hardwareProfile,imageExt,imageHeight])=>({
  brand:'Casio',brandSlug:'casio',slug:name.toLowerCase().replaceAll(' ','-'),name,family,tone,hardwareProfile,imageExt,imageHeight,
  display:family.startsWith('MS')?'Two-line display':'Natural textbook display',
  description:`Explore the Casio ${name} with a photographed front, interactive core calculation keys, and a clear list of modes still in development.`,
  reference:`https://www.casio.com/intl/scientific-calculators/product.${name.replaceAll(' ','').toUpperCase()}/`,
  supported:coreSupported,
  planned:['Full model-specific key behavior','Original screen and menu navigation','Fraction and exact-result modes','Statistics and memory modes','Full model-specific function set'],
  keys:models[0].keys
}));
models.splice(-1,0,...nextTwenty);

// Regional ClassWiz CW products have individual manufacturer product IDs and
// distinct front photographs. Their current simulator scope remains the core.
const regionalClassWiz = [
  ['fx-991DE CW','fx-991de-cw','Germany','de','FX-991DECW'],
  ['fx-87DE CW','fx-87de-cw','Germany','de','FX-87DECW'],
  ['fx-85DE CW','fx-85de-cw','Germany','de','FX-85DECW'],
  ['fx-82DE CW','fx-82de-cw','Germany','de','FX-82DECW'],
  ['fx-810DE CW','fx-810de-cw','Germany','de','FX-810DECW'],
  ['fx-991CW+ UK','fx-991cw-plus-uk','United Kingdom','uk','FX-991CW-PLUS-UK'],
  ['fx-83GT CW+ Black','fx-83gt-cw-plus-black','United Kingdom','uk','FX-83GT-CW-PLUS-BK'],
  ['fx-85GT CW+ Black','fx-85gt-cw-plus-black','United Kingdom','uk','FX-85GT-CW-PLUS'],
  ['fx-85SP CW','fx-85sp-cw','Spain','es','FX-85SPCW'],
  ['fx-82SP CW','fx-82sp-cw','Spain','es','FX-82SPCW']
].map(([name,slug,region,locale,productId])=>{
  const reference=`https://www.casio.com/${locale}/scientific-calculators/product.${productId}/`;
  return {
    brand:'Casio',brandSlug:'casio',slug,name,
    family:`ClassWiz CW · ${region}`,tone:'cw',hardwareProfile:'cw',imageExt:'png',
    display:'Natural textbook display',
    description:`Explore Casio ${name}, a model sold in ${region}, with its official high-resolution front view and interactive core scientific keys. Advanced model-specific modes are still in development.`,
    reference,productPage:reference,supported:coreSupported,
    planned:['Original model menus and screen navigation','Fraction and exact-result modes','Statistics and table modes','Regional functions and labels','Full model-specific function set'],
    keys:models[0].keys
  };
});
models.splice(-1,0,...regionalClassWiz);

// Additional official regional products, each with its own front photograph.
// The image source and product URL for every entry are recorded in IMAGE_SOURCES.md.
const nextTenClassWiz = [
  ['fx-82LA CW','fx-82la-cw','Latin America','latin','FX-82LACW','png','cw'],
  ['fx-570LA CW','fx-570la-cw','Latin America','latin','FX-570LACW','png','cw'],
  ['fx-991LA CW','fx-991la-cw','Latin America','latin','FX-991LACW','png','cw'],
  ['fx-JP500CW','fx-jp500cw','Japan','jp','FX-JP500CW','png','cw_japan'],
  ['fx-JP700CW','fx-jp700cw','Japan','jp','FX-JP700CW','png','cw_japan'],
  ['fx-JP900CW','fx-jp900cw','Japan','jp','FX-JP900CW','png','cw_japan'],
  ['fx-991SP CW','fx-991sp-cw','Spain','es','FX-991SPCW','jpg','cw_spain'],
  ['fx-570SP CW','fx-570sp-cw','Spain','es','FX-570SPCW','jpg','cw_spain'],
  ['fx-9910CW','fx-9910cw','United States','us','FX-9910CW','jpg','cw_us'],
  ['fx-85GT CW+ Blue','fx-85gt-cw-plus-blue','United Kingdom','uk','FX-85GT-CW-PLUS-EB','png','cw']
].map(([name,slug,region,locale,productId,imageExt,hardwareProfile])=>{
  const reference=`https://www.casio.com/${locale}/scientific-calculators/product.${productId}/`;
  return {
    brand:'Casio',brandSlug:'casio',slug,name,
    family:`ClassWiz CW · ${region}`,tone:'cw',hardwareProfile,imageExt,
    ...(imageExt==='jpg'?{thumbnailExt:'jpg',imageWidth:slug==='fx-9910cw'?1000:2000,imageHeight:slug==='fx-9910cw'?1000:2000}:{}),
    display:'Natural textbook display',
    description:`Explore Casio ${name}, a model sold in ${region==='United States'||region==='United Kingdom'?'the ':''}${region}, with its official front photograph and interactive core scientific keys. Advanced model-specific modes are still in development.`,
    reference,productPage:reference,supported:coreSupported,
    planned:['Original model menus and screen navigation','Fraction and exact-result modes','Statistics and table modes','Regional functions and labels','Full model-specific function set'],
    keys:models[0].keys
  };
});
models.splice(-1,0,...nextTenClassWiz);
models.push(...brandModels);

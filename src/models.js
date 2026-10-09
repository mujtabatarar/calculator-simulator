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

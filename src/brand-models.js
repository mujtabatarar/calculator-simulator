// Manufacturer product pages are the source of model identity and photographs.
// These pages use the shared calculation core; they do not claim firmware emulation.
const rows = [
  // Sharp
  ['Sharp','sharp','EL-W506T','Scientific','https://global.sharp/products/calculators/sc_calculator/el-w506t/index.html','sharp'],
  ['Sharp','sharp','EL-506TSBBW','Scientific','https://sharpcalculators.com/products/el506tsbbw','og'],
  ['Sharp','sharp','EL-W516TBSL','Scientific','https://sharpcalculators.com/products/elw516tbsl','og'],
  ['Sharp','sharp','EL-W535TGBBL','Scientific','https://sharpcalculators.com/products/elw535tgbbl','og'],
  ['Sharp','sharp','EL-509TS','Scientific','https://global.sharp/products/calculators/sc_calculator/el-509ts/index.html','sharp'],
  // Canon
  ['Canon','canon','F-570X','Scientific','https://my.canon/en/consumer/f-570x/main/product','og'],
  ['Canon','canon','F-570SG','Scientific','https://my.canon/en/consumer/f-570sg/main/product','og'],
  ['Canon','canon','F-789SGA','Scientific','https://my.canon/en/consumer/f-789sga/main/product','og'],
  ['Canon','canon','AS-120R','Desktop','https://my.canon/en/consumer/as-120r/main/product','og'],
  ['Canon','canon','AS-220RTS','Desktop','https://my.canon/en/consumer/as-220rts/main/product','og'],
  // Citizen's distributor publishes individual model photographs and specifications.
  ['Citizen','citizen','SR-135N','Scientific','https://citizenkalkulatory.com/product/citizen-sr-135n','citizen'],
  ['Citizen','citizen','SR-260N','Scientific','https://citizenkalkulatory.com/product/citizen-sr-260n','citizen'],
  ['Citizen','citizen','SR-270N','Scientific','https://citizenkalkulatory.com/product/citizen-sr-270n','citizen'],
  ['Citizen','citizen','SR-270X','Scientific','https://citizenkalkulatory.com/product/citizen-sr-270x','citizen'],
  ['Citizen','citizen','CT-666N','Desktop','https://citizenkalkulatory.com/product/citizen-ct-666n','citizen'],
  // HP calculators are sold by HP's licensed calculator partner.
  ['HP','hp','10s+','Scientific','https://hpcalcs.com/product/hp-10s-calculator/','og'],
  ['HP','hp','10sII','Scientific','https://hpcalcs.com/product/hp-10sii/','og'],
  ['HP','hp','300s+','Scientific','https://hpcalcs.com/product/hp-300s-calculator/','og'],
  ['HP','hp','15c Collector’s Edition','Scientific','https://hpcalcs.com/product/hp-15c-collectors-edition/','og'],
  ['HP','hp','Prime G2','Graphing','https://hpcalcs.com/product/hp-prime-graphing-calculator/','og'],
  // Aurora Europe
  ['Aurora','aurora','AX-501','Scientific','https://www.aurora-europe.co.uk/spec_ax501.html','aurora'],
  ['Aurora','aurora','AX-582BL','Scientific','https://www.aurora-europe.co.uk/spec_ax582bl.html','aurora'],
  ['Aurora','aurora','AX-595TV','Scientific','https://www.aurora-europe.co.uk/spec_ax595tv.html','aurora'],
  ['Aurora','aurora','AX-597W','Scientific','https://www.aurora-europe.co.uk/spec_ax597w.html','aurora'],
  ['Aurora','aurora','AX-600S','Scientific','https://www.aurora-europe.co.uk/spec_ax600s.html','aurora'],
  // Deli
  ['Deli','deli','1710','Scientific','https://www.deliworld.com/product/deli-1710-scientific-calculator.html','og'],
  ['Deli','deli','E1710','Scientific','https://www.deliworld.com/product/deli-e1710-scientific-calculator.html','og'],
  ['Deli','deli','1700','Scientific','https://www.deliworld.com/product/deli-1700-scientific-calculator.html','og'],
  ['Deli','deli','E1720SR','Scientific','https://www.deliworld.com/product/deli-e1720sr-scientific-calculator1.html','og'],
  ['Deli','deli','ED417PR','Scientific','https://www.deliworld.com/product/deli-ed417pr-scientific-calculator.html','og'],
  // Olympia
  ['Olympia','olympia','LCD 9210','Scientific','https://www.olympia-vertrieb.de/en/products/office/calculators/scientific-calculators/olympia-lcd-9210.html','olympia'],
  ['Olympia','olympia','LCD 412','Desktop','https://www.olympia-vertrieb.de/en/products/office/calculators/desktop-calculators/olympia-lcd-412.html','olympia'],
  ['Olympia','olympia','LCD 416','Desktop','https://www.olympia-vertrieb.de/en/products/office/calculators/desktop-calculators/olympia-lcd-416.html','olympia'],
  ['Olympia','olympia','LCD 4112','Desktop','https://www.olympia-vertrieb.de/en/products/office/calculators/desktop-calculators/olympia-lcd-4112.html','olympia'],
  ['Olympia','olympia','LCD 4312','Desktop','https://www.olympia-vertrieb.de/en/products/office/calculators/desktop-calculators/olympia-lcd-4312.html','olympia'],
  // Victor
  ['Victor','victor','2140','Desktop','https://victortech.com/products/victor-12-digit-desktop-calculator','og'],
  ['Victor','victor','6400','Desktop','https://victortech.com/products/victor-professional-desktop-calculator','og'],
  ['Victor','victor','6700','Desktop','https://victortech.com/products/victor-16-digit-extra-large-desktop-calculator','og'],
  ['Victor','victor','6500','Financial','https://victortech.com/products/victor-12-digit-executive-desktop-financial-calculator-with-loan-wizard','og'],
  ['Victor','victor','1208-2','Printing','https://victortech.com/products/victor-12-digit-compact-commercial-printing-calculator','og'],
  // MILAN color variants are distinct product SKUs and photographs.
  ['MILAN','milan','M240 Silver','Scientific','https://www.milan.es/en/blister-pack-m240-scientific-calculator-silver-series','milan'],
  ['MILAN','milan','M240 Sunset Pink','Scientific','https://www.milan.es/en/blister-pack-m240-scientific-calculator-sunset-series-pink-colour','milan'],
  ['MILAN','milan','M240 Sunset Turquoise','Scientific','https://www.milan.es/en/blister-pack-m240-scientific-calculator-sunset-series-turquoise-colour','milan'],
  ['MILAN','milan','M228 Acid Blue','Scientific','https://www.milan.es/en/blister-pack-m228-scientific-calculator-acid-series-blue','milan'],
  ['MILAN','milan','M228 Acid Yellow','Scientific','https://www.milan.es/en/blister-pack-m228-scientific-calculator-acid-series-yellow','milan'],
  // Rebell
  ['Rebell','rebell','SC2030','Scientific','https://www.rebell4you.com/en/article/30-sc2030','rebell'],
  ['Rebell','rebell','SC2040','Scientific','https://www.rebell4you.com/en/content/id/37-sc2040','rebell'],
  ['Rebell','rebell','SC2060S','Scientific','https://www.rebell4you.com/en/article/91-sc2060s','rebell'],
  ['Rebell','rebell','SC2080S','Scientific','https://www.rebell4you.com/en/article/88-sc2080s','rebell'],
  ['Rebell','rebell','SDC 412','Desktop','https://www.rebell4you.com/en/category/19-office-line','rebell']
];

const scientificKeys = [
  ['shift','mode','left','right','on'],['sin','cos','tan','log','ln'],
  ['asin','acos','atan','sqrt','square'],['(',')','pow','factorial','reciprocal'],
  ['7','8','9','del','ac'],['4','5','6','×','÷'],['1','2','3','+','−'],['0','.','π','ans','=']
];
const desktopKeys = [
  ['7','8','9','÷','ac'],['4','5','6','×','del'],
  ['1','2','3','−','%'],['0','.','ans','+','=']
];
export const brandRows = rows;
export const brandModels = rows.map(([brand,brandSlug,name,family,reference,photoStrategy]) => {
  const slug = name.toLowerCase().replaceAll('+','-plus').replace('collector’s','collectors').normalize('NFKD').replace(/[^a-z0-9]+/g,'-').replace(/^-|-$/g,'');
  const isScientific = family === 'Scientific' || family === 'Graphing';
  return {
    brand,brandSlug,name,slug,family,reference,productPage:reference,photoStrategy,
    imageExt:'png',thumbnailExt:'jpg',tone:'brand-preview',
    display:isScientific?'Scientific display':'Desktop display',
    description:`Explore the ${brand} ${name} with its product photograph and an interactive ${isScientific?'scientific':'arithmetic'} calculation preview. Model-specific modes and hardware behavior are still in development.`,
    supported:isScientific
      ? ['Arithmetic and parentheses','Degree and radian trigonometry','Inverse trigonometry','Logarithms and powers','Factorial, percent and constants','Answer memory and history']
      : ['Arithmetic','Percent','Answer memory and history','Mouse, touch and keyboard input'],
    planned:['Model-specific key layout and labels','Original screen behavior','Manufacturer modes and memory behavior','Full model-specific function set'],
    keys:isScientific?scientificKeys:desktopKeys
  };
});

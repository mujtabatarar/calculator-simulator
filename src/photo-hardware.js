// Product photographs use very different framing. These boxes locate the
// calculator in each source image; key templates cover the shared calculation
// core only. They are not a claim of manufacturer firmware emulation.
const frames = {
  'el-w506t':[4,3,96,96], 'el-506tsbbw':[27,6,74,94],
  'el-w516tbsl':[27,4,73,96], 'el-w535tgbbl':[24,2,75,98],
  'el-509ts':[0,0,100,100],
  'f-570x':[30,3,70,97], 'f-570sg':[31,3,70,88],
  'f-789sga':[32,3,70,88], 'as-120r':[22,3,78,97],
  'as-220rts':[13,3,86,97],
  'sr-135n':[18,4,78,96], 'sr-260n':[23,6,80,94],
  'sr-270n':[22,6,79,95], 'sr-270x':[26,6,76,92],
  'ct-666n':[12,5,91,94],
  '10s-plus':[7,4,93,96], '10sii':[5,4,41,96],
  '300s-plus':[5,2,96,98], '15c-collectors-edition':[6,6,95,95],
  'prime-g2':[0,0,100,100],
  'ax-501':[15,0,85,100], 'ax-582bl':[15,0,85,100],
  'ax-595tv':[15,0,85,100], 'ax-597w':[16,0,85,97],
  'ax-600s':[14,2,85,98],
  '1710':[25,2,77,98], 'e1710':[25,2,75,98],
  '1700':[17,2,65,98], 'e1720sr':[26,1,74,99],
  'ed417pr':[32,5,75,97],
  'lcd-9210':[19,6,77,95], 'lcd-412':[18,8,82,93],
  'lcd-416':[18,8,82,92], 'lcd-4112':[11,7,89,93],
  'lcd-4312':[9,7,91,93],
  '2140':[3,7,97,93], '6400':[12,3,88,97],
  '6700':[3,10,97,90], '6500':[16,6,84,94],
  '1208-2':[19,5,81,95],
  'm240-silver':[32,13,67,87],
  'm240-sunset-pink':[32,11,68,83],
  'm240-sunset-turquoise':[32,12,68,84],
  'm228-acid-blue':[33,16,68,85],
  'm228-acid-yellow':[33,16,68,85],
  'sc2030':[0,0,99,100], 'sc2040':[0,0,100,100],
  'sc2060s':[0,0,100,100], 'sc2080s':[0,0,100,100],
  'sdc-412':[0,0,100,100]
};

const rows = (names,xs,ys) => names.flatMap((row,i)=>row.map((key,j)=>[key,xs[j],ys[i]]));
const scientific = {
  screen:[.12,.12,.76,.16],
  keys:[
    ...rows([['shift','mode','left','right','on'],['sin','cos','tan','log','ln'],['sqrt','square','pow','(',')']],
      [.16,.33,.50,.67,.84],[.36,.48,.59]),
    ...rows([['7','8','9','del','ac'],['4','5','6','×','÷'],['1','2','3','+','−'],['0','.','ans','π','=']],
      [.15,.32,.49,.67,.85],[.69,.77,.85,.93])
  ]
};
const scientificRows=[['7','8','9','del','ac'],['4','5','6','×','÷'],['1','2','3','+','−'],['0','.','ans','π','=']];
const scientificPad=(xs,ys)=>({...scientific,keys:[...scientific.keys.slice(0,15),...rows(scientificRows,xs,ys)]});
const citizenScientific=scientificPad([.18,.33,.48,.63,.75],[.58,.66,.74,.82]);
const citizenX=scientificPad([.18,.33,.48,.63,.75],[.71,.78,.85,.92]);
const deliScientific=scientificPad([.17,.34,.51,.68,.84],[.67,.75,.83,.91]);
const sharpScientific={
  ...scientific,
  keys:[
    ['ac',.84,.35],['shift',.16,.45],['mode',.84,.45],['del',.84,.49],
    ['sin',.29,.56],['cos',.43,.56],['tan',.57,.56],
    ['pow',.16,.61],['sqrt',.29,.61],['square',.43,.61],['log',.57,.61],['ln',.70,.61],
    ...rows([['7','8','9','(',')'],['4','5','6','×','÷'],['1','2','3','+','−']],
      [.17,.35,.52,.69,.83],[.73,.80,.87]),
    ...rows([['0','.','negative','=']],[.17,.35,.52,.76],[.94])
  ]
};
const milanScientific={
  ...scientific,
  screen:[.14,.18,.72,.11],
  keys:[
    ['shift',.16,.41],['mode',.69,.41],
    ['sqrt',.16,.53],['square',.33,.53],['pow',.58,.53],['log',.69,.53],['ln',.83,.53],
    ['sin',.58,.59],['cos',.70,.59],['tan',.83,.59],['(',.50,.65],[')',.58,.65],
    ...rows([['7','8','9','del','ac'],['4','5','6','×','÷'],['1','2','3','+','−'],['0','.','exp10','ans','=']],
      [.16,.33,.50,.67,.83],[.72,.78,.84,.91])
  ]
};
const milanSilver={
  ...milanScientific,
  keys:milanScientific.keys.map(([key,x,y])=>{
    const numeric=['0','1','2','3','4','5','6','7','8','9','.','+','−','×','÷','=','del','ac','exp10','ans'];
    return numeric.includes(key)&&y>=.72?[key,x,y-.065]:[key,x,y-.04];
  })
};
const milanAcid={
  ...scientific,
  screen:[.14,.14,.72,.12],
  keys:[
    ['mode',.16,.34],['del',.33,.34],['ac',.83,.34],
    ['log',.33,.41],['ln',.50,.41],['square',.83,.41],
    ['sin',.58,.53],['cos',.70,.53],['tan',.83,.53],['(',.50,.59],[')',.58,.59],
    ...rows([['7','8','9','shift'],['4','5','6','×','÷'],['1','2','3','+','−'],['0','.','exp10','ans','=']],
      [.19,.35,.50,.66,.82],[.62,.68,.74,.81]),
  ]
};
const desktop = {
  screen:[.09,.12,.82,.17],
  keys:[
    ['ac',.17,.42],['del',.51,.42],
    ...rows([['7','8','9','%','sqrt'],['4','5','6','×','÷'],['1','2','3','+','−'],['0','00','.','+','=']],
      [.17,.34,.51,.67,.83],[.565,.65,.74,.82])
  ]
};
const desktopPad=(xs,ys)=>({...desktop,keys:[...desktop.keys.slice(0,2),...rows([['7','8','9','%','sqrt'],['4','5','6','×','÷'],['1','2','3','+','−'],['0','00','.','+','=']],xs,ys)]});
const desktopOverrides={
  'as-220rts':desktopPad([.27,.42,.56,.73,.87],[.51,.61,.71,.81]),
  'ct-666n':desktopPad([.31,.45,.59,.73,.86],[.57,.66,.75,.83]),
  'lcd-412':desktopPad([.29,.43,.57,.72,.86],[.61,.70,.79,.88]),
  'lcd-416':desktopPad([.29,.43,.57,.72,.86],[.61,.70,.79,.88]),
  'lcd-4112':desktopPad([.29,.42,.55,.70,.83],[.57,.66,.75,.84]),
  'lcd-4312':desktopPad([.29,.42,.55,.70,.83],[.57,.66,.75,.84]),
  '2140':desktopPad([.42,.54,.66,.78,.89],[.56,.65,.74,.82]),
  '6400':desktopPad([.31,.45,.59,.74,.87],[.58,.66,.74,.82]),
  '6700':desktopPad([.40,.53,.66,.78,.90],[.56,.64,.72,.80]),
  '6500':desktopPad([.29,.44,.59,.73,.86],[.54,.63,.72,.81]),
  'sdc-412':desktopPad([.18,.36,.53,.72,.88],[.55,.65,.75,.84])
};
const landscape = {
  screen:[.16,.08,.53,.20],
  keys:[
    ...rows([['7','8','9','÷'],['4','5','6','×'],['1','2','3','−'],['0','.','ans','+']],
      [.62,.72,.82,.93],[.39,.54,.68,.83]),
    ['=',.54,.76],['ac',.10,.83],['sin',.30,.54],
    ['cos',.40,.54],['tan',.50,.54],['pow',.10,.39]
  ]
};
const printing = {
  screen:[.14,.37,.72,.12],
  keys:rows([['7','8','9','÷','ac'],['4','5','6','×','del'],['1','2','3','−','%'],['0','.','ans','+','=']],
    [.25,.38,.51,.68,.82],[.66,.74,.82,.90])
};

export const photoHardware = model => {
  const frame=frames[model.slug];
  if (!frame) return null;
  const template=desktopOverrides[model.slug] || (model.family==='Printing'?printing
    :model.slug==='15c-collectors-edition'?landscape
    :['Desktop','Financial'].includes(model.family)?desktop
    :model.brandSlug==='citizen'?(model.slug==='sr-270x'?citizenX:citizenScientific)
    :model.brandSlug==='deli'?deliScientific
    :model.brandSlug==='sharp'?sharpScientific
    :model.brandSlug==='milan'?(model.slug.startsWith('m228')?milanAcid:model.slug==='m240-silver'?milanSilver:milanScientific):scientific);
  let keys=template.keys;
  if (['lcd-412','lcd-416'].includes(model.slug)) keys=keys.map(([key,x,y])=>key==='0'?[key,.16,y]:[key,x,y]);
  if (model.slug==='ct-666n') keys=keys.map(([key,x,y])=>key==='0'?[key,.15,y]:[key,x,y]);
  return {frame,screen:template.screen,keys};
};

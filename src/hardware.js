// Pixel positions were checked against Casio's 1200 × 1200 front product images.
// These maps cover the currently implemented calculation core, not every firmware mode.
const commonRows = (x, ys) => [
  ...[['7','8','9','del','ac'],['4','5','6','×','÷'],['1','2','3','+','−'],['0','.','exp10','ans','=']]
    .flatMap((row, i) => row.map((key, j) => [key, x[j], ys[i]]))
];

const upperSix = (ys, rows, x=[405,480,560,640,720,795]) =>
  rows.flatMap((row,i)=>row.map((key,j)=>[key,x[j],ys[i]]));

export const hardware = {
  cw: {
    screen: [384,199,432,173],
    keys: [
      ['on',400,472],['home',480,472],['up',640,472],['settings',400,547],['back',480,547],['left',560,547],['right',720,547],['down',640,626],
      ['shift',400,630],['variable',480,630],['function',560,630],['catalog',720,630],['tools',800,630],
      ['ans',400,770],['sin',480,770],['cos',560,770],['tan',640,770],['(',720,770],[')',800,770],
      ['variable',400,700],['fraction',480,700],['sqrt',560,700],['pow',640,700],['square',720,700],['logbase',800,700],
      ...commonRows([403,501,600,698,796],[849,929,1011,1092])
    ]
  },
  ex: {
    screen: [390,209,420,169],
    keys: [
      ['shift',405,484],['mode',726,484],['on',795,484],['up',600,480],['left',548,519],['right',652,519],['down',600,553],
      ['opt',405,571],['calc',480,571],['nthroot',718,571],['variable',794,571],
      ...upperSix([635,699,763],[
        ['fraction','sqrt','square','pow','logbase','ln'],
        ['negative','angle','reciprocal','sin','cos','tan'],
        ['memory','engineering','(',')','fraction','memory']
      ]),
      ...commonRows([413,506,600,693,786],[837,915,991,1067])
    ]
  },
  es: {
    screen: [390,223,418,167],
    keys: [
      ['shift',404,472],['mode',713,472],['on',784,472],['up',598,473],['left',545,514],['right',650,514],['down',598,548],
      ['calc',405,566],['nthroot',477,566],['reciprocal',712,566],['logbase',785,566],
      ...upperSix([629,693,756],[
        ['fraction','sqrt','square','pow','log','ln'],
        ['negative','angle','hyperbolic','sin','cos','tan'],
        ['memory','engineering','(',')','fraction','memory']
      ],[405,477,562,638,712,785]),
      ...commonRows([413,502,600,689,778],[837,914,992,1068])
    ]
  },
  ms: {
    screen: [382,226,436,132],
    keys: [
      ['shift',404,473],['mode',722,473],['on',793,473],['up',601,473],['left',545,513],['right',655,513],['down',601,550],
      ['reciprocal',410,564],['combination',487,564],['polar',716,564],['cube',793,564],
      ...upperSix([630,697,763],[
        ['fraction','sqrt','square','pow','log','ln'],
        ['negative','angle','hyperbolic','sin','cos','tan'],
        ['memory','engineering','(',')','fraction','memory']
      ],[410,487,563,639,716,793]),
      ...commonRows([416,508,602,694,786],[846,925,1004,1084])
    ]
  },
  ti: {
    frame: [0,0,946,2048],
    screen: [162,500,636,246],
    keys: [
      ['shift',205,861],['mode',345,861],['del',480,861],['up',709,847],['left',651,892],['right',766,892],['down',709,945],
      ['log',205,966],['probability',345,966],['data',480,966],
      ['ln',205,1072],['fraction',345,1072],['exp10',480,1072],['table',626,1072],['ac',764,1072],
      ['π',205,1187],['sin',345,1187],['cos',480,1187],['tan',626,1187],['÷',764,1187],
      ['pow',205,1297],['reciprocal',345,1297],['(',480,1297],[')',626,1297],['×',764,1297],
      ['square',205,1416],['7',345,1416],['8',480,1416],['9',626,1416],['−',764,1416],
      ['variable',205,1540],['4',345,1540],['5',480,1540],['6',626,1540],['+',764,1540],
      ['memory',205,1663],['1',345,1663],['2',480,1663],['3',626,1663],['left',764,1663],
      ['on',205,1800],['0',345,1800],['.',480,1800],['negative',626,1800],['=',764,1800]
    ]
  }
};

// Some regional photographs use a different amount of white space around the
// same CW keyboard. Map the key centers into their actual photographed frames.
const fitCwToFrame = (frame,stageClass) => {
  const source=[328,30,544,1140];
  const [sx,sy,sw,sh]=source;
  const [dx,dy,dw,dh]=frame;
  const x=value=>dx+(value-sx)*dw/sw;
  const y=value=>dy+(value-sy)*dh/sh;
  return {
    frame,stageClass,
    screen:[x(hardware.cw.screen[0]),y(hardware.cw.screen[1]),hardware.cw.screen[2]*dw/sw,hardware.cw.screen[3]*dh/sh],
    keys:hardware.cw.keys.map(([key,kx,ky])=>[key,x(kx),y(ky)])
  };
};
hardware.cw_spain=fitCwToFrame([380,135,460,945],'cw-spain-stage');
hardware.cw_us=fitCwToFrame([382,98,448,972],'cw-us-stage');
hardware.cw_us.screen=[418,274,368,151];
hardware.cw_japan={...hardware.cw,screen:[396,218,411,168]};

hardware.ms_old = {
  frame:[340,20,520,960],stageClass:'legacy-ms-stage',screen:[411,165,378,120],
  keys:[
    ['shift',426,374],['mode',711,374],['on',774,374],['up',600,355],['left',555,396],['right',645,396],['down',600,433],
    ['reciprocal',434,445],['combination',500,445],['polar',695,445],['cube',765,445],
    ...upperSix([502,556,615],[
      ['fraction','sqrt','square','pow','log','ln'],
      ['negative','angle','hyperbolic','sin','cos','tan'],
      ['memory','engineering','(',')','fraction','memory']
    ],[435,500,565,630,695,765]),
    ...commonRows([440,520,600,680,755],[690,756,825,895])
  ]
};
hardware.ms_old_advanced = {
  ...hardware.ms_old,
  keys:hardware.ms_old.keys.map(([key,x,y])=>y===445?[
    ({reciprocal:'calc',combination:'integral',polar:'reciprocal',cube:'constants'})[key]||key,x,y
  ]:[key,x,y])
};
hardware.es_old = {
  frame:[365,25,470,950],stageClass:'legacy-es-stage',screen:[423,167,355,141],
  keys:[
    ['shift',438,388],['mode',699,388],['on',764,388],['up',600,385],['left',555,420],['right',645,420],['down',600,455],
    ['calc',437,465],['nthroot',500,465],['reciprocal',699,465],['logbase',764,465],
    ...upperSix([520,574,628],[
      ['fraction','sqrt','square','pow','log','ln'],
      ['negative','angle','hyperbolic','sin','cos','tan'],
      ['memory','engineering','(',')','fraction','memory']
    ],[437,500,565,632,699,764]),
    ...commonRows([445,523,600,680,754],[692,758,825,892])
  ]
};
hardware.es_old_basic = {
  ...hardware.es_old,
  keys:hardware.es_old.keys.map(([key,x,y])=>y===465?[
    ({calc:'abs',nthroot:'cube'})[key]||key,x,y
  ]:[key,x,y])
};

export const hardwareFamily = model => model.hardwareProfile || (model.brandSlug === 'texas-instruments' ? 'ti' : model.tone === 'graphite' ? 'es' : model.tone);
export const hardwareButton = ([key,x,y], frame=[328,30,544,1140]) => {
  const label = ({del:'Delete',ac:'Clear all',sqrt:'Square root',square:'Square',pow:'Power',exp10:'Scientific notation',ans:'Previous answer',mode:'Mode / angle',fraction:'Fraction key',memory:'Memory key',engineering:'Engineering notation',negative:'Negative sign',angle:'Angle key',hyperbolic:'Hyperbolic key',home:'Home menu',settings:'Settings',back:'Back',variable:'Variable',function:'Function',catalog:'Catalog',tools:'Tools',opt:'Options',calc:'Calc',nthroot:'Nth root',logbase:'Logarithm base',combination:'Combinations',polar:'Polar conversion',cube:'Cube',probability:'Probability menu',data:'Data editor',table:'Table mode',integral:'Integral',constants:'Constants',abs:'Absolute value'})[key] || key;
  const available = ['0','00','1','2','3','4','5','6','7','8','9','.','+','−','×','÷','(',')','=','ac','del','shift','mode','settings','on','sin','cos','tan','sqrt','square','cube','pow','log','ln','logbase','ans','exp10','reciprocal','negative','π','abs','%'].includes(key);
  const [left,top,width,height]=frame;
  const style = `left:${((x-left)/width*100).toFixed(2)}%;top:${((y-top)/height*100).toFixed(2)}%`;
  return `<button type="button" class="hardware-key" data-key="${key}" aria-label="${label}${available?'':' (not yet supported)'}" style="${style}"></button>`;
};

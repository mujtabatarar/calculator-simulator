import { evaluate, formatResult } from './engine.js';
import { t } from './i18n.js';

const locale = document.documentElement.lang || 'en';
document.querySelector('#language-switcher')?.addEventListener('change', event => {
  window.location.assign(event.target.value);
});

const directory = document.querySelector('#model-directory');
const search = document.querySelector('#model-search');
if (directory && search) {
  const brandButtons = [...document.querySelectorAll('.brand-filter')];
  const groups = [...directory.querySelectorAll('.brand-group')];
  const count = document.querySelector('#model-count');
  const empty = document.querySelector('#model-empty');
  const clear = document.querySelector('#clear-filters');
  let brand = 'all';
  const normalize = value => value.normalize('NFKD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
  const applyFilters = () => {
    const query = normalize(search.value.trim());
    let visible = 0;
    for (const group of groups) {
      let inGroup = 0;
      for (const card of group.querySelectorAll('.model-card')) {
        card.hidden = (brand !== 'all' && group.dataset.brandGroup !== brand) || !normalize(card.dataset.search).includes(query);
        if (!card.hidden) { visible++; inGroup++; }
      }
      group.hidden = inGroup === 0;
      group.querySelector('.brand-group-count').textContent = `${inGroup} ${t(locale,inGroup===1?'model':'models')}`;
    }
    count.textContent = `${visible} ${t(locale,visible===1?'model':'models')}`;
    empty.hidden = visible !== 0;
    clear.hidden = brand === 'all' && !query;
  };
  for (const button of brandButtons) button.addEventListener('click', () => {
    brand = button.dataset.brand;
    for (const choice of brandButtons) choice.setAttribute('aria-pressed',String(choice === button));
    applyFilters();
  });
  search.addEventListener('input',applyFilters);
  clear.addEventListener('click',() => {
    search.value = '';
    brand = 'all';
    for (const choice of brandButtons) choice.setAttribute('aria-pressed',String(choice.dataset.brand === 'all'));
    applyFilters();
    search.focus();
  });
  document.querySelector('#empty-reset')?.addEventListener('click',() => clear.click());
  applyFilters();
}

const calculator = document.querySelector('[data-calculator]');
if (calculator) {
  const expressionEl = document.querySelector('#expression');
  const resultEl = document.querySelector('#result');
  const statusEl = document.querySelector('#calc-status');
  const angleEl = document.querySelector('#angle-indicator');
  const historyEl = document.querySelector('#history-list');
  let expression = '';
  let answer = 0;
  let angle = 'DEG';
  let history = [];
  let justCalculated = false;
  let shift = false;
  const soundToggle = document.querySelector('#sound-toggle');
  let soundEnabled = true;
  try { soundEnabled = localStorage.getItem('calcarium-key-sound') !== 'off'; } catch {}
  const syncSoundToggle = () => {
    if (!soundToggle) return;
    soundToggle.setAttribute('aria-pressed',String(soundEnabled));
    soundToggle.setAttribute('aria-label',t(locale,soundEnabled?'Mute calculator key sounds':'Enable calculator key sounds'));
    soundToggle.innerHTML = `${t(locale,soundEnabled?'Sound on':'Sound off')} <span aria-hidden="true">${soundEnabled?'♪':'×'}</span>`;
  };
  syncSoundToggle();
  soundToggle?.addEventListener('click',()=>{
    soundEnabled=!soundEnabled;
    try { localStorage.setItem('calcarium-key-sound',soundEnabled?'on':'off'); } catch {}
    syncSoundToggle();
  });
  let audioContext;
  let clickNoise;
  const playKeyClick = () => {
    if (!soundEnabled) return;
    try {
      const Context=window.AudioContext || window.webkitAudioContext;
      if (!Context) return;
      audioContext ||= new Context();
      if (audioContext.state==='suspended') audioContext.resume();
      if (!clickNoise) {
        clickNoise=audioContext.createBuffer(1,Math.ceil(audioContext.sampleRate*.025),audioContext.sampleRate);
        const samples=clickNoise.getChannelData(0);
        for(let i=0;i<samples.length;i++) samples[i]=(Math.random()*2-1)*(1-i/samples.length);
      }
      const now=audioContext.currentTime;
      const noise=audioContext.createBufferSource(); noise.buffer=clickNoise;
      const filter=audioContext.createBiquadFilter(); filter.type='highpass'; filter.frequency.value=1050;
      const noiseGain=audioContext.createGain();
      noiseGain.gain.setValueAtTime(.065,now);
      noiseGain.gain.exponentialRampToValueAtTime(.001,now+.025);
      noise.connect(filter).connect(noiseGain).connect(audioContext.destination);
      noise.start(now); noise.stop(now+.026);
      const body=audioContext.createOscillator(); body.type='triangle';
      body.frequency.setValueAtTime(430,now);
      body.frequency.exponentialRampToValueAtTime(180,now+.022);
      const bodyGain=audioContext.createGain();
      bodyGain.gain.setValueAtTime(.045,now);
      bodyGain.gain.exponentialRampToValueAtTime(.001,now+.024);
      body.connect(bodyGain).connect(audioContext.destination);
      body.start(now); body.stop(now+.025);
    } catch { /* Audio is optional when a browser blocks playback. */ }
  };
  const paint = () => { expressionEl.textContent = expression || '0'; angleEl.textContent=angle; };
  const showStatus = text => { statusEl.textContent=t(locale,text); };
  const append = value => {
    if (justCalculated && /^[\d.π(]|^(sin|cos|tan|asin|acos|atan|log|ln|sqrt|ans)/.test(value)) expression='';
    justCalculated=false; expression+=value; paint(); showStatus('Ready');
  };
  const addHistory = (input, result) => {
    history.unshift({input,result}); history=history.slice(0,12);
    historyEl.innerHTML='';
    for (const item of history) {
      const li=document.createElement('li');
      const button=document.createElement('button'); button.type='button'; button.className='history-item';
      const small=document.createElement('span'); small.textContent=item.input;
      const strong=document.createElement('strong'); strong.textContent=item.result;
      button.append(small,strong); button.addEventListener('click',()=>{ expression=`ans`; answer=Number(item.result); resultEl.textContent=item.result; justCalculated=false; paint(); showStatus('Answer recalled'); window.scrollTo({top:0,behavior:'smooth'}); });
      li.append(button); historyEl.append(li);
    }
  };
  function press(key) {
    playKeyClick();
    if (key==='shift') {
      shift=!shift;
      calculator.querySelector('[data-key="shift"]')?.classList.toggle('shift-active',shift);
      showStatus(shift?'SHIFT active':'SHIFT off');
      return;
    }
    if (shift) {
      const family = calculator.closest('.model-page')?.classList;
      if ((family?.contains('cw') && key==='ans') || (!family?.contains('cw') && !family?.contains('indigo') && key==='exp10')) key='π';
      else if (calculator.classList.contains('hardware-calculator') && !family?.contains('cw') && !family?.contains('indigo') && key==='reciprocal') key='factorial';
      else if (family?.contains('indigo') && key==='reciprocal') key='second reciprocal';
      else if (family?.contains('cw') && key==='square') key='log';
      else if (family?.contains('cw') && key==='8') key='e';
      else if (family?.contains('indigo') && key==='square') key='sqrt';
      else if (family?.contains('indigo') && key==='negative') key='ans';
      else if (family?.contains('indigo') && key==='log') key='tenpow';
      else key=({sin:'asin',cos:'acos',tan:'atan',ln:'exp',sqrt:'square','π':'e',factorial:'%',reciprocal:'abs',logbase:'ln'})[key]??key;
      shift=false;
      calculator.querySelector('[data-key="shift"]')?.classList.remove('shift-active');
    }
    if (/^[0-9.]$/.test(key)||key==='00') return append(key);
    if (['+','−','×','÷','(',')','π'].includes(key)) return append(key);
    if (key==='e'||key==='%') return append(key);
    if (key==='pow') return append('^');
    if (key==='exp10') return append('×10^(');
    if (key==='tenpow') return append('10^(');
    if (key==='negative') return append('−');
    if (key==='logbase') { showStatus('Using base 10 logarithm in the current preview'); return append('log('); }
    if (key==='square') return append('^2');
    if (key==='cube') return append('^3');
    if (key==='factorial') return append('!');
    if (key==='reciprocal') { expression=expression ? `1/(${expression})` : '1/('; justCalculated=false; paint(); return; }
    if (['sin','cos','tan','asin','acos','atan','log','ln','sqrt','exp','abs'].includes(key)) return append(`${key}(`);
    if (key==='ans') return append('ans');
    if (key==='mode'||key==='settings') { angle=angle==='DEG'?'RAD':'DEG'; paint(); showStatus(`${angle} mode`); return; }
    if (key==='del') { expression=expression.slice(0,-1); justCalculated=false; paint(); return; }
    if (key==='ac'||key==='on') { expression=''; resultEl.textContent='0'; justCalculated=false; paint(); showStatus('Cleared'); return; }
    if (key==='=') {
      try {
        const value=evaluate(expression,{angle,ans:answer});
        const result=formatResult(value);
        resultEl.textContent=result; answer=value; addHistory(expression,result);
        justCalculated=true; showStatus('Calculated');
      } catch(error) { resultEl.textContent='Error'; showStatus(error.message); }
      return;
    }
    if (['left','right','up','down'].includes(key)) { showStatus('Cursor navigation is coming in a later model update'); return; }
    showStatus(`${key} is not yet supported in this model preview`);
  }
  calculator.addEventListener('click',event=>{ const key=event.target.closest('[data-key]'); if(key) press(key.dataset.key); });
  document.addEventListener('keydown',event=>{
    if (event.metaKey||event.ctrlKey||event.altKey) return;
    if (event.target.closest('input,textarea,[contenteditable="true"]')) return;
    if (/^[0-9.]$/.test(event.key)) press(event.key);
    else if (event.key==='Enter'||event.key==='=') { event.preventDefault(); press('='); }
    else if (event.key==='Backspace') press('del');
    else if (event.key==='Escape') press('ac');
    else if (event.key==='*') press('×');
    else if (event.key==='/') { event.preventDefault(); press('÷'); }
    else if (event.key==='-') press('−');
    else if (event.key==='!') press('factorial');
    else if (event.key==='%') press('%');
    else if (event.key.toLowerCase()==='p') press('π');
    else if (event.key.toLowerCase()==='e') press('e');
    else if (event.key==='^') press('pow');
    else if (['+','(',')'].includes(event.key)) press(event.key);
  });
  document.querySelector('#clear-history')?.addEventListener('click',()=>{history=[];historyEl.innerHTML='';const empty=document.createElement('li');empty.className='empty-history';empty.textContent=t(locale,'No calculations yet. Try 12 × 8.');historyEl.append(empty);});
}

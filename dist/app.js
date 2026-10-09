import { evaluate, formatResult } from './engine.js';

const track = document.querySelector('#model-track');
document.querySelector('#slide-prev')?.addEventListener('click', () => track.scrollBy({left:-track.clientWidth*.75,behavior:'smooth'}));
document.querySelector('#slide-next')?.addEventListener('click', () => track.scrollBy({left:track.clientWidth*.75,behavior:'smooth'}));
const search = document.querySelector('#model-search');
search?.addEventListener('input', () => {
  const query = search.value.trim().toLowerCase();
  let visible = 0;
  for (const card of track.querySelectorAll('.model-card')) {
    card.hidden = !card.dataset.search.includes(query);
    if (!card.hidden) visible++;
  }
  document.querySelector('#model-count').textContent = `${visible} model${visible===1?'':'s'}`;
  track.scrollLeft = 0;
});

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
  const paint = () => { expressionEl.textContent = expression || '0'; angleEl.textContent=angle; };
  const showStatus = text => { statusEl.textContent=text; };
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
    if (/^[0-9.]$/.test(key)) return append(key);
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
    if (/^[0-9.]$/.test(event.key)) press(event.key);
    else if (event.key==='Enter'||event.key==='=') { event.preventDefault(); press('='); }
    else if (event.key==='Backspace') press('del');
    else if (event.key==='Escape') press('ac');
    else if (event.key==='*') press('×');
    else if (event.key==='/') { event.preventDefault(); press('÷'); }
    else if (event.key==='-') press('−');
    else if (event.key==='!') press('factorial');
    else if (event.key==='%') append('%');
    else if (event.key.toLowerCase()==='p') press('π');
    else if (event.key.toLowerCase()==='e') press('e');
    else if (['+','(',')','^'].includes(event.key)) append(event.key);
  });
  document.querySelector('#clear-history')?.addEventListener('click',()=>{history=[];historyEl.innerHTML='<li class="empty-history">No calculations yet. Try 12 × 8.</li>';});
}

const names = new Set(['sin','cos','tan','asin','acos','atan','log','ln','sqrt','abs','exp']);

function tokenize(input) {
  const source = input.replaceAll('×','*').replaceAll('÷','/').replaceAll('−','-').replaceAll('π','pi').replaceAll('√','sqrt');
  const tokens = [];
  let pos = 0;
  while (pos < source.length) {
    if (/\s/.test(source[pos])) { pos++; continue; }
    const rest = source.slice(pos);
    const number = rest.match(/^(?:\d+\.?\d*|\.\d+)(?:[eE][+-]?\d+)?/);
    if (number) { tokens.push({type:'number', value:Number(number[0])}); pos += number[0].length; continue; }
    const word = rest.match(/^[a-zA-Z]+/);
    if (word) { const value = word[0].toLowerCase(); if (!names.has(value) && !['pi','e','ans'].includes(value)) throw new Error(`Unknown function: ${word[0]}`); tokens.push({type:'word', value}); pos += word[0].length; continue; }
    if ('+-*/^()%!'.includes(source[pos])) { tokens.push({type:source[pos]}); pos++; continue; }
    throw new Error(`Unexpected character: ${source[pos]}`);
  }
  tokens.push({type:'end'});
  return tokens;
}

export function evaluate(expression, {angle='DEG', ans=0}={}) {
  const tokens = tokenize(expression);
  let i = 0;
  const peek = () => tokens[i];
  const take = type => peek().type === type ? tokens[i++] : null;
  const requireToken = type => { if (!take(type)) throw new Error(`Expected ${type}`); };
  const rad = x => angle === 'DEG' ? x * Math.PI / 180 : x;
  const unrad = x => angle === 'DEG' ? x * 180 / Math.PI : x;
  const functions = {
    sin:x=>Math.sin(rad(x)), cos:x=>Math.cos(rad(x)), tan:x=>Math.tan(rad(x)),
    asin:x=>unrad(Math.asin(x)), acos:x=>unrad(Math.acos(x)), atan:x=>unrad(Math.atan(x)),
    log:x=>Math.log10(x), ln:x=>Math.log(x), sqrt:x=>Math.sqrt(x), abs:x=>Math.abs(x), exp:x=>Math.exp(x)
  };
  function factorial(x) {
    if (!Number.isInteger(x) || x < 0 || x > 170) throw new Error('Factorial needs a whole number from 0 to 170');
    let result = 1; for (let n=2;n<=x;n++) result *= n; return result;
  }
  function primary() {
    if (take('(')) { const value=add(); requireToken(')'); return value; }
    const n=take('number'); if (n) return n.value;
    const w=take('word');
    if (w) {
      if (w.value==='pi') return Math.PI;
      if (w.value==='e') return Math.E;
      if (w.value==='ans') return ans;
      requireToken('('); const arg=add(); requireToken(')'); return functions[w.value](arg);
    }
    throw new Error('Enter a complete expression');
  }
  function postfix() {
    let x=primary();
    while (true) {
      if (take('!')) x=factorial(x);
      else if (take('%')) x=x/100;
      else break;
    }
    return x;
  }
  function power() { let x=postfix(); if (take('^')) x=Math.pow(x, unary()); return x; }
  function unary() { if (take('+')) return unary(); if (take('-')) return -unary(); return power(); }
  function multiply() { let x=unary(); while (true) { if (take('*')) x*=unary(); else if (take('/')) x/=unary(); else break; } return x; }
  function add() { let x=multiply(); while (true) { if (take('+')) x+=multiply(); else if (take('-')) x-=multiply(); else break; } return x; }
  if (peek().type==='end') throw new Error('Enter an expression');
  const value=add();
  if (peek().type!=='end') throw new Error('Check the expression');
  if (!Number.isFinite(value)) throw new Error('Math error');
  return Object.is(value,-0) ? 0 : value;
}

export function formatResult(value) {
  if (!Number.isFinite(value)) return 'Math error';
  if (value===0) return '0';
  return Number.parseFloat(value.toPrecision(12)).toString();
}

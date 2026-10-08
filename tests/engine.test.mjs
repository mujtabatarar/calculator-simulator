import test from 'node:test';
import assert from 'node:assert/strict';
import { evaluate, formatResult } from '../src/engine.js';

const close = (actual,expected) => assert.ok(Math.abs(actual-expected)<1e-10,`${actual} ≠ ${expected}`);
test('operator precedence, parentheses, signs and powers',()=>{
  assert.equal(evaluate('2+3×4'),14);
  assert.equal(evaluate('(2+3)×4'),20);
  assert.equal(evaluate('-2^2'),-4);
  assert.equal(evaluate('2^3^2'),512);
  assert.equal(evaluate('1.5e2÷3'),50);
});
test('degree and radian trig and inverse trig',()=>{
  close(evaluate('sin(30)'),0.5);
  close(evaluate('cos(π/3)',{angle:'RAD'}),0.5);
  close(evaluate('asin(0.5)'),30);
});
test('scientific functions, percent, factorial and answer memory',()=>{
  assert.equal(evaluate('sqrt(81)+5!'),129);
  assert.equal(evaluate('log(1000)+ln(e)'),4);
  assert.equal(evaluate('200×15%'),30);
  assert.equal(evaluate('ans+2',{ans:40}),42);
  assert.equal(formatResult(evaluate('1÷3')),'0.333333333333');
});
test('invalid expressions fail visibly',()=>{
  for(const input of ['2÷0','sqrt(-1)','4+','foo(1)','(-2)!','1+2junk']) assert.throws(()=>evaluate(input));
});

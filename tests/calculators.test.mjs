import assert from "node:assert/strict";import test from "node:test";import { CALCULATORS,calculate,calculatorKeys } from "../src/calculators.mjs";import { reportHtml } from "../src/report.mjs";
const close=(actual,expected)=>assert.ok(Math.abs(actual-expected)<1e-8,`${actual} ≠ ${expected}`);
test('defines every requested category with explicit configuration',()=>{assert.deepEqual(new Set(Object.values(CALCULATORS).map(item=>item.category)),new Set(['electrical','electronics','power','energy','motors','networking','components','unit conversion','harmonics']));for(const calculator of Object.values(CALCULATORS)){assert.ok(calculator.inputs.length);assert.ok(calculator.formula);assert.ok(calculator.assumptions);}});
test('calculates electrical and electronics formulas with stated units',()=>{close(calculate('ohmsVoltage',{current:2,resistance:12}).result.value,24);assert.equal(calculate('ohmsVoltage',{current:2,resistance:12}).result.unit,'V');close(calculate('divider',{vin:12,rTop:10000,rBottom:10000}).result.value,6);});
test('calculates power, energy, and motor formulas',()=>{close(calculate('threePhasePower',{lineVoltage:400,lineCurrent:10,powerFactor:.8}).result.value,Math.sqrt(3)*400*10*.8/1000);close(calculate('energyKwh',{powerW:1500,hours:2}).result.value,3);close(calculate('synchronousSpeed',{frequency:50,poles:4}).result.value,1500);});
test('calculates advanced balanced three-phase values with stated assumptions',()=>{close(calculate('threePhaseApparentPower',{lineVoltage:400,lineCurrent:10}).result.value,Math.sqrt(3)*400*10/1000);close(calculate('threePhaseReactivePower',{lineVoltage:400,lineCurrent:10,powerFactor:.8}).result.value,Math.sqrt(3)*400*10*.6/1000);close(calculate('threePhaseLineCurrent',{realPowerKw:5,lineVoltage:400,powerFactor:.8}).result.value,5000/(Math.sqrt(3)*400*.8));close(calculate('threePhaseVoltageDrop',{lineCurrent:10,lengthKm:.1,resistance:.4,reactance:.08,powerFactor:.8}).result.value,Math.sqrt(3)*10*.1*(.4*.8+.08*.6));assert.equal(calculate('threePhaseVoltageDrop',{lineCurrent:10,lengthKm:.1,resistance:.4,reactance:.08,powerFactor:.8}).result.unit,'V');});
test('calculates entered harmonic RMS and THD values without claiming full-spectrum analysis',()=>{close(calculate('currentThd',{fundamental:10,third:1,fifth:.8,seventh:.5,ninth:.3}).result.value,Math.hypot(1,.8,.5,.3)/10*100);close(calculate('harmonicRmsCurrent',{fundamental:10,third:1,fifth:.8,seventh:.5,ninth:.3}).result.value,Math.hypot(10,1,.8,.5,.3));assert.throws(()=>calculate('currentThd',{fundamental:0,third:1,fifth:0,seventh:0,ninth:0}),/Fundamental current/);});
test('calculates networking, components, and unit conversion formulas',()=>{assert.equal(calculate('ipv4Hosts',{prefix:24}).result.value,254);close(calculate('capacitorReactance',{frequency:1000,capacitanceUf:1}).result.value,1/(2*Math.PI*.001));close(calculate('celsiusToFahrenheit',{celsius:25}).result.value,77);});
test('rejects invalid values to prevent silent unit or range mistakes',()=>{assert.throws(()=>calculate('synchronousSpeed',{frequency:50,poles:3}),/even/);assert.throws(()=>calculate('threePhasePower',{lineVoltage:400,lineCurrent:1,powerFactor:1.2}),/0 to 1/);assert.throws(()=>calculate('ipv4Hosts',{prefix:31}),/0 to 30/);});
test('renders a local search, favorites, recents, history, and copy/reset workbench',()=>{const html=reportHtml();assert.match(html,/Search calculators/);assert.match(html,/Favorites only/);assert.match(html,/Recent calculations/);assert.match(html,/Calculation history/);assert.match(html,/Copy result/);assert.match(html,/No hidden unit conversion/);assert.match(html,/theme-toggle/);assert.match(html,/Optional encrypted synchronization/);assert.match(html,/AES-GCM/);assert.match(html,/nothing is transferred automatically/i);assert.match(html,/tech-calc-encrypted-sync-v1/);assert.match(html,/Direct endpoint sync requires HTTPS/);});

test('requires explicit numerical input even where zero is allowed',()=>{
  for(const vin of ['', '  ', null, false, [], '0x10']) assert.throws(()=>calculate('divider',{vin,rTop:10000,rBottom:10000}),/explicit decimal/);
  assert.equal(calculate('divider',{vin:'0',rTop:'1e4',rBottom:'10000'}).result.value,0);
  assert.equal(calculate('celsiusToFahrenheit',{celsius:'-5'}).result.value,23);
});
test('shared browser helper rejects blank form input before calculation',async()=>{
  const html=reportHtml();
  assert.match(html,/function numericInput\(value,label=/);
  assert.match(html,/numericInput\(input.value,input.name\)/);
  const {Script}=await import('node:vm');
  const script=html.match(/<script>\(function\(\)[\s\S]*?<\/script>/)[0].slice(8,-9);
  assert.doesNotThrow(()=>new Script(script));
});
test('host does not discover reports and allows only exact workbench paths',async()=>{
  const {isReportRoute}=await import('../src/report-route.mjs');
  const {readFile}=await import('node:fs/promises');
  assert.equal(isReportRoute('GET','/tech-calc.html'),true);
  assert.equal(isReportRoute('GET','/private.json'),false);
  assert.equal(isReportRoute('POST','/'),false);
  const source=await readFile(new URL('../src/render.mjs',import.meta.url),'utf8');
  assert.doesNotMatch(source,/readdir|readFile|createReadStream|findHtml/);
});

// node test.js — prueba sortear() y codificar/decodificar sacados del index.html
const assert = require('assert');
const html = require('fs').readFileSync(__dirname + '/index.html', 'utf8');
const src = html.split('// ---- lógica ----')[1].split('// ---- fin lógica ----')[0];
const { sortear, codificar, decodificar } = new Function(src + 'return { sortear, codificar, decodificar };')();

const nombres = ['Ana', 'Juan', 'Abuela Rosa', 'Tío Carlos', 'Marta'];
for (let k = 0; k < 2000; k++) {
  const res = sortear(nombres, [['Ana', 'Juan']]);
  assert.deepStrictEqual(res.map(p => p[0]), nombres);
  assert.deepStrictEqual(res.map(p => p[1]).sort(), [...nombres].sort()); // todos reciben exactamente una vez
  for (const [g, r] of res) {
    assert.notStrictEqual(g, r);
    assert.ok(!(g === 'Ana' && r === 'Juan') && !(g === 'Juan' && r === 'Ana'));
  }
}
assert.strictEqual(sortear(['A', 'B', 'C'], [['A', 'B'], ['A', 'C']]), null); // imposible
const s = JSON.stringify({ g: 'Tío Carlos', r: 'Ñoño 🎅' });
assert.strictEqual(decodificar(codificar(s)), s);
console.log('ok');

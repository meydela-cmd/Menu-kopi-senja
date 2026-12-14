const assert = require("assert");
global.MENU = null;
const fs = require("fs");
eval(fs.readFileSync(__dirname + "/public/menu.js", "utf8") + "; global.MENU = MENU; global.KONDISI = KONDISI;");
const { kondisiDariCuaca, rekomendasi } = require("./public/rekomendasi.js");

assert.strictEqual(kondisiDariCuaca(95, 25), "badai");
assert.strictEqual(kondisiDariCuaca(63, 25), "hujan");
assert.strictEqual(kondisiDariCuaca(53, 25), "gerimis");
assert.strictEqual(kondisiDariCuaca(0, 35), "panas");
assert.strictEqual(kondisiDariCuaca(3, 18), "dingin");
assert.strictEqual(kondisiDariCuaca(0, 28), "cerah");
assert.strictEqual(kondisiDariCuaca(3, 28), "berawan");

for (const k of Object.keys(KONDISI)) {
  const r = rekomendasi(k, MENU);
  assert.strictEqual(r.length, 3);
  assert.strictEqual(new Set(r.map(m => m.id)).size, 3);
  console.log(k.padEnd(8), r.map(m => m.nama).join(" | "));
}
console.log("OK");

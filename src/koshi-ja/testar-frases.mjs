// Testa se toda frase de cena (cenas.ts c(...) e at(...) em graficos.tsx) existe na narração, em ordem, e dá o segundo.
import fs from 'node:fs';
const W = JSON.parse(fs.readFileSync('words.ts', 'utf8').match(/=\s*(\[[\s\S]*\]);/)[1]);
const limpa = (s) => s.normalize('NFKC').toLowerCase().replace(/[^\p{L}\p{N}]/gu, '');
const CH = []; const CS = W.map((w) => { const c = [...limpa(w[2])]; c.forEach((_, q) => CH.push(w[0] + ((w[1] - w[0]) * q) / c.length)); return c.join(''); }).join('');
const t = (f, apos = 0) => { const a = limpa(f); for (let i = CS.indexOf(a); i >= 0; i = CS.indexOf(a, i + 1)) if (CH[i] >= apos - 0.35) return CH[i]; return null; };
const cen = fs.readFileSync('cenas.ts', 'utf8'); const FG = { K: fs.readFileSync('graficos.tsx', 'utf8'), G: fs.readFileSync('guia.tsx', 'utf8') };
let ant = 0; const C = [];
for (const m of cen.matchAll(/c\("(\w+)", (?:"([^"]+)"|(\d+)), (K|G)\.(\w+)\)/g)) { const de = m[3] ? +m[3] : t(m[2], ant); if (de == null) console.log('CENA FALHA', m[1], m[2]); else { C.push({ nome: m[1], de, comp: m[5], arq: m[4] }); ant = de; } }
let falhas = 0;
for (const [i, c] of C.entries()) {
  const g = FG[c.arq]; const ini = g.indexOf(`export const ${c.comp}:`); const fim = g.indexOf('export const ', ini + 10); const corpo = g.slice(ini, fim < 0 ? undefined : fim);
  const ate = C[i + 1]?.de ?? 1e9;
  for (const m of corpo.matchAll(/at\("([^"]+)"(?:, \w+)?\)/g)) { const s = t(m[1], c.de); if (s == null || s >= ate + 0.5) { falhas++; console.log('FALHA', c.nome, m[1], s?.toFixed(1)); } }
}
console.log(C.length, 'cenas,', falhas, 'falhas'); console.log(C.map((c) => c.nome + ' ' + c.de.toFixed(1)).join(' · '));

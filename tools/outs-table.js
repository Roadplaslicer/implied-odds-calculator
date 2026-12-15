// Prints the outs table as markdown: node tools/outs-table.js
const { outsTable } = require('../calc.js');
const pct = x => (x * 100).toFixed(1) + '%';
console.log('| Outs | Turn (1 of 47) | River (1 of 46) | Flop to river | Rule of 4 |');
console.log('|---:|---:|---:|---:|---:|');
for (const r of outsTable()) console.log(`| ${r.outs} | ${pct(r.turn)} | ${pct(r.river)} | ${pct(r.both)} | ${Math.round(r.rule4 * 100)}% |`);

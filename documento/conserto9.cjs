// Conserta as crases que o roteiro anterior gravou sem a barra dentro do guia do cartão de número.
const fs = require('fs');
const arq = 'mais.mjs';
let s = fs.readFileSync(arq, 'utf8');
const B = String.fromCharCode(92); // a barra invertida
const C = String.fromCharCode(96); // a crase
let n = 0;
for (const palavra of ['pessoas', 'atividade', 'dinheiro', 'resultado', 'tempo', 'semDado']) {
  const errado = '- ' + C + palavra + C + ':';
  const certo = '- ' + B + C + palavra + B + C + ':';
  if (s.includes(errado)) { s = s.split(errado).join(certo); n++; }
  const errado2 = 'use ' + C + palavra + C + '.';
  const certo2 = 'use ' + B + C + palavra + B + C + '.';
  if (s.includes(errado2)) { s = s.split(errado2).join(certo2); n++; }
}
fs.writeFileSync(arq, s, 'utf8');
console.log('crases consertadas:', n);

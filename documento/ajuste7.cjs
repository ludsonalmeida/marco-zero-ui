const fs = require('fs');
const arq = 'project/components/bundle.css';
let s = fs.readFileSync(arq, 'utf8');
const troca = (de, para) => { if (de instanceof RegExp ? !de.test(s) : !s.includes(de)) throw new Error('não achei ' + String(de).slice(0, 60)); s = de instanceof RegExp ? s.replace(de, () => para) : s.split(de).join(para); };
troca('.mz-giro { width: 16px; height: 16px; border-radius: 50%; border: 2px solid currentColor; border-right-color: transparent; animation: mz-gira 700ms linear infinite; }',
  '.mz-giro { flex: none; width: 16px; height: 16px; border-radius: 50%; border: 2px solid color-mix(in srgb, currentColor 28%, transparent); border-top-color: currentColor; animation: mz-gira 800ms linear infinite; will-change: transform; }');
troca(/\/\* quem desliga animação no aparelho[\s\S]*$/,
`/* quem desliga animação no aparelho fica só com a troca de estado.
   O que roda sem parar não pode ser encurtado: vira um giro frenético. O giro de carregando continua, mais calmo,
   porque é a única prova de que a tela está trabalhando. O cursor e o brilho do esqueleto param. */
@media (prefers-reduced-motion: reduce) {
  :root:not([data-mz-movimento="ligado"]) .mz *:not(.mz-giro),
  :root:not([data-mz-movimento="ligado"]) .mz *::before,
  :root:not([data-mz-movimento="ligado"]) .mz *::after { animation-duration: 1ms !important; animation-iteration-count: 1 !important; transition-duration: 1ms !important; }
  :root:not([data-mz-movimento="ligado"]) .mz .mz-giro { animation-duration: 1400ms !important; }
}
`);
fs.writeFileSync(arq, s, 'utf8');
console.log('giro corrigido');

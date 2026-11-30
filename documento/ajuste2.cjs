// Ajuste de 30/11: foco sem a moldura quadrada com alças; selo cancelada em vermelho e atrasada em laranja.
const fs = require('fs');
const path = require('path');
const p = (...a) => path.join(__dirname, ...a);
const troca = (arq, pares) => {
  let s = fs.readFileSync(arq, 'utf8');
  for (const [de, para] of pares) {
    if (de instanceof RegExp) {
      if (!de.test(s)) throw new Error(path.basename(arq) + ': não achei ' + de);
      s = s.replace(de, () => para);
    } else {
      if (!s.includes(de)) throw new Error(path.basename(arq) + ': não achei ' + de.slice(0, 60));
      s = s.split(de).join(para);
    }
  }
  fs.writeFileSync(arq, s, 'utf8');
};

// 1. estilo das peças
troca(p('project', 'components', 'bundle.css'), [
  [
    /\/\* ── moldura de foco[\s\S]*?(?=\/\* ── Botão ── \*\/)/,
    `/* ── foco: um anel azul que acompanha a forma da peça ── */
.mz-botao, .mz-campo__caixa, .mz-seletor__botao, .mz-filtro__item, .mz-chave__trilho, .mz-item { position: relative; }
.mz-botao:is(:focus-visible, [data-focus-visible], .is-foco),
.mz-filtro__item:is(:focus-visible, [data-focus-visible], .is-foco),
.mz-chave:is(:focus-within, [data-focus-visible], .is-foco) .mz-chave__trilho { outline: 2px solid var(--mz-azul); outline-offset: 2px; }
.mz-campo__caixa:is(:focus-within, [data-focus-within], .is-foco),
.mz-seletor__botao:is(:focus-visible, [data-focus-visible], [aria-expanded="true"], .is-foco, .is-aberto) {
  border-color: var(--mz-azul); box-shadow: inset 0 0 0 1px var(--mz-azul), 0 0 0 4px var(--mz-azul-claro); outline-style: none;
}

`,
  ],
  ['  --mz-perigo-claro: var(--perigo-claro, #fdecea);', '  --mz-perigo-claro: var(--perigo-claro, #fdecea);\n  --mz-atencao: var(--atencao, #e8590c);\n  --mz-atencao-forte: var(--atencao-forte, #b84300);\n  --mz-atencao-claro: var(--atencao-claro, #ffede0);'],
  ['transition: border-color var(--mz-d1) linear, background-color var(--mz-d1) linear;', 'transition: border-color var(--mz-d1) linear, background-color var(--mz-d1) linear, box-shadow var(--mz-d1) linear;'],
  ['font: 400 16px/24px var(--mz-sans); text-align: left; cursor: pointer; transition: border-color var(--mz-d1) linear;', 'font: 400 16px/24px var(--mz-sans); text-align: left; cursor: pointer; transition: border-color var(--mz-d1) linear, box-shadow var(--mz-d1) linear;'],
  ['.mz-campo__caixa:is(:focus-within, [data-focus-within], .is-foco) { border-color: var(--mz-azul); }\n', ''],
  ['.mz-seletor__botao:is([aria-expanded="true"], .is-aberto) { border-color: var(--mz-azul); }\n', ''],
  [
    /\.mz-selo--encerrado \{[\s\S]*?\.mz-selo--perigo::before \{[^}]*\}\n/,
    `.mz-selo--perigo { background: var(--mz-perigo-claro); color: var(--mz-perigo); }
.mz-selo--perigo::before { width: 9px; height: 9px; border: 0; border-radius: 0; background: linear-gradient(45deg, transparent 40%, var(--mz-perigo) 40% 60%, transparent 60%), linear-gradient(-45deg, transparent 40%, var(--mz-perigo) 40% 60%, transparent 60%); }
.mz-selo--atencao { background: var(--mz-atencao-claro); color: var(--mz-atencao-forte); }
.mz-selo--atencao::before { width: 10px; height: 9px; border: 0; border-radius: 0; background: var(--mz-atencao); clip-path: polygon(50% 0, 100% 100%, 0 100%); }
`,
  ],
]);

// 2. tokens
const tk = p('project', 'tokens.json');
const t = JSON.parse(fs.readFileSync(tk, 'utf8'));
const cor = (n) => t.color.tokens.find((x) => x.name === n);
cor('azul').usage = 'Controle: anel de foco e marca de item selecionado. 5,1:1 no papel.';
cor('azul-claro').usage = 'Fundo de item selecionado na lista, halo do campo em foco e fundo do selo de informação.';
cor('perigo').usage = 'Selo de cancelado, erro de campo e botão que apaga. Sempre com ícone e texto, nunca só a cor. 5,6:1 no papel.';
cor('perigo-claro').usage = 'Fundo do selo de cancelado e do aviso de erro.';
if (!cor('atencao')) {
  t.color.tokens.push(
    { name: 'atencao', value: '#E8590C', usage: 'Laranja do atraso: a marca em forma de triângulo no selo. Só em marca e ícone, nunca em texto.' },
    { name: 'atencao-forte', value: '#B84300', usage: 'Texto do selo de atraso, sobre atencao-claro. 4,8:1.' },
    { name: 'atencao-claro', value: '#FFEDE0', usage: 'Fundo do selo de atraso.' },
  );
}
fs.writeFileSync(tk, JSON.stringify(t, null, 2) + '\n', 'utf8');

// 3. gerador das prévias e dos guias
troca(p('gerar.mjs'), [
  ["Cancelada: 'encerrado'", "Cancelada: 'perigo'"],
  ["com('encerrado', selo('encerrado', 'cancelada')),\n      com('informação', selo('info', 'criada hoje')),\n      com('perigo', selo('perigo', 'atrasada')),", "com('perigo', selo('perigo', 'cancelada')),\n      com('atenção', selo('atencao', 'atrasada')),\n      com('informação', selo('info', 'criada hoje')),"],
  ['- \\`encerrado\\`: saiu do jogo. Borda tracejada e texto riscado.\n- \\`info\\`: uma marca a mais no item. Quadrado azul.\n- \\`perigo\\`: pede ação agora. Losango vermelho.', '- \\`perigo\\`: cancelado ou encerrado. Vermelho, com um X.\n- \\`atencao\\`: atrasado, pede ação agora. Laranja, com um triângulo.\n- \\`info\\`: uma marca a mais no item. Quadrado azul.'],
  ['- No foco, a borda vira \\`azul\\` e aparece a moldura com alças.', '- No foco, a borda vira \\`azul\\` com um halo claro em volta.'],
]);

// 4. livro da marca
troca(p('project', 'README.md'), [
  ['- **Controle.** Quem decide a forma é a pessoa. O foco do teclado é a moldura de seleção com alças, igual à das ferramentas de criação, em `azul`.', '- **Controle.** Quem decide a forma é a pessoa. O foco do teclado e o item selecionado aparecem sempre em `azul`, a cor de quem está no comando.'],
  ['- `perigo` vem sempre com ícone e texto. Não existe amarelo, em nenhum tom.', '- `perigo` é o vermelho do cancelado e do erro. `atencao` é o laranja do atraso, puxado para o vermelho. Os dois vêm sempre com ícone e texto. Não existe amarelo, em nenhum tom.'],
]);
console.log('ajuste aplicado');

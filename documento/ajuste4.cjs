// Ajuste de 30/11: hierarquia do cartão quando a tabela vira lista (hora, nome, estado, detalhes, ação).
const fs = require('fs');
const path = require('path');
const troca = (arq, pares) => {
  let s = fs.readFileSync(arq, 'utf8');
  for (const [de, para] of pares) {
    if (de instanceof RegExp) {
      if (!de.test(s)) throw new Error(path.basename(arq) + ': não achei ' + de);
      s = s.replace(de, () => para);
    } else {
      if (!s.includes(de)) throw new Error(path.basename(arq) + ': não achei ' + de.slice(0, 70));
      s = s.split(de).join(para);
    }
  }
  fs.writeFileSync(arq, s, 'utf8');
};

const LISTA = `@container (max-width: 640px) {
  /* cada linha vira um cartão com ordem de leitura: marco, nome, estado, detalhes, ação */
  .mz-tabela { background: transparent; border-radius: 0; overflow: visible; }
  .mz-tabela table, .mz-tabela tbody { display: block; }
  .mz-tabela thead { position: absolute; width: 1px; height: 1px; overflow: hidden; clip-path: inset(50%); }
  .mz-tabela tbody tr { display: flex; flex-wrap: wrap; align-items: center; padding: 14px 16px 16px; margin-bottom: 10px; background: var(--mz-papel); border-radius: var(--mz-raio-g); }
  .mz-tabela tbody tr:is(:hover, .is-hover) { background: var(--mz-papel); }
  .mz-tabela td { height: auto; padding: 0; border: 0; order: 4; }
  .mz-tabela__rotulo { display: block; font: 500 13px/16px var(--mz-mono); color: var(--mz-suave); }
  /* 1. o marco: o dado que ordena a lista, num bloco pintado pelo estado */
  .mz-tabela td.mz-col-marco { order: 1; flex: none; margin-right: 12px; padding: 6px 10px; border-radius: var(--mz-raio-p); background: var(--mz-tinta); color: var(--mz-papel); font: 600 18px/24px var(--mz-mono); }
  .mz-tabela td.mz-col-marco .mz-tabela__rotulo, .mz-tabela td.mz-col-chave .mz-tabela__rotulo, .mz-tabela td.mz-col-estado .mz-tabela__rotulo { display: none; }
  .mz-tabela tr.mz-linha--positivo td.mz-col-marco { background: var(--mz-destaque-claro); color: var(--mz-destaque-forte); }
  .mz-tabela tr.mz-linha--perigo td.mz-col-marco { background: var(--mz-perigo-claro); color: var(--mz-perigo); text-decoration: line-through; }
  .mz-tabela tr.mz-linha--atencao td.mz-col-marco { background: var(--mz-atencao-claro); color: var(--mz-atencao-forte); }
  /* 2. o nome */
  .mz-tabela td.mz-col-chave { order: 2; flex: 1; min-width: 0; font: 700 18px/24px var(--mz-sans); }
  .mz-tabela tr.mz-linha--perigo td.mz-col-chave { color: var(--mz-suave); }
  /* 3. o estado, no canto */
  .mz-tabela td.mz-col-estado { order: 3; flex: none; margin-left: 12px; }
  /* 4. os detalhes, numa faixa só */
  .mz-tabela td:not(.mz-col-marco, .mz-col-chave, .mz-col-estado, .mz-col-acao) { flex: 1 1 0; min-width: 72px; margin-top: 12px; padding-top: 10px; border-top: 1px solid var(--mz-linha); font: 600 16px/24px var(--mz-sans); }
  .mz-tabela td.mz-col-numero:not(.mz-col-marco) { font: 600 16px/24px var(--mz-mono); }
  /* 5. a ação, com a força de botão principal */
  .mz-tabela td.mz-col-acao { order: 5; flex: 1 1 100%; width: auto; margin-top: 14px; }
  .mz-tabela td.mz-col-acao:empty { display: none; }
  .mz-tabela td.mz-col-acao .mz-botao { width: 100%; min-height: 44px; font-size: 16px; background: var(--mz-tinta); color: var(--mz-papel); border-color: var(--mz-tinta); border-radius: var(--mz-raio-m); }
}
`;

troca(path.join('project', 'components', 'bundle.css'), [[/@container \(max-width: 640px\) \{[\s\S]*?\n\}\n(?=\n\/\* ── Vazio)/, LISTA]]);

troca('gerar.mjs', [
  [
    "`<tr${cls ? ` class=\"${cls}\"` : ''}><td class=\"mz-col-chave\">${nome}</td><td class=\"mz-col-numero\">${rot('Hora')}${hora}</td>",
    "`<tr class=\"mz-linha--${TIPO[estado] || 'neutro'}${cls ? ' ' + cls : ''}\"><td class=\"mz-col-chave\">${nome}</td><td class=\"mz-col-numero mz-col-marco\">${rot('Hora')}${hora}</td>",
  ],
  ["<td>${rot('Estado')}<span>${selo(TIPO[estado], estado.toLowerCase())}</span></td>", "<td class=\"mz-col-estado\">${rot('Estado')}<span>${selo(TIPO[estado], estado.toLowerCase())}</span></td>"],
  ["nome: 'Tabela', grupo: 'Dados', altura: 820", "nome: 'Tabela', grupo: 'Dados', altura: 860"],
  ["${tabela(RESERVAS.slice(0, 2))}</div>`,", "${tabela([RESERVAS[0], RESERVAS[1], RESERVAS[4]])}</div>`,"],
  [
    "- \\`chave\\`: o nome do item, em peso 600. No celular vira o título do cartão.\n- \\`numero\\`: hora, quantidade e dinheiro na letra de máquina.\n- \\`acao\\`: o botão da linha, encostado à direita. No celular ocupa a largura toda.",
    "- \\`chave\\`: o nome do item, em peso 600.\n- \\`marco\\`: o dado que ordena a lista, como a hora. Um por tabela.\n- \\`estado\\`: o selo.\n- \\`numero\\`: hora, quantidade e dinheiro na letra de máquina.\n- \\`acao\\`: o botão da linha, encostado à direita.\n\n**A ordem de leitura do cartão, no celular**\n1. O marco, num bloco pintado pelo estado: tinta para o que ainda vai acontecer, verde para o que já foi, vermelho riscado para o cancelado.\n2. O nome, em peso 700.\n3. O selo, no canto direito.\n4. Os outros dados numa faixa só, com o rótulo em cima de cada um.\n5. A ação, na largura toda e com força de botão principal.",
  ],
  ["- Abaixo de 640 px de largura da própria tabela, cada linha vira um cartão com rótulo e valor. Ninguém precisa escrever uma versão para celular.", "- Abaixo de 640 px de largura da própria tabela, cada linha vira um cartão. Ninguém precisa escrever uma versão para celular."],
]);
console.log('hierarquia aplicada');

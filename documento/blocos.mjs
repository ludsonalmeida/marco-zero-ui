// Ajuste de 30/11: campos de formulário em bloco (ícone, rótulo dentro, controle à direita) e janela com cabeçalho e rodapé.
export function aplicar(PECAS, { ic, I, botao, com }) {
  const J = {
    pessoa: ic('<path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2"/><circle cx="12" cy="7" r="4"/>'),
    pessoas: ic('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>'),
    lugar: ic('<path d="M20 10c0 5-5.5 10.2-7.4 11.8a1 1 0 0 1-1.2 0C9.5 20.2 4 15 4 10a8 8 0 0 1 16 0"/><circle cx="12" cy="10" r="3"/>'),
    mensagem: ic('<path d="M7.9 20A9 9 0 1 0 4 16.1L2 22Z"/>'),
    telefone: ic('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2"/>'),
    etiqueta: ic('<path d="M4 9h16"/><path d="M4 15h16"/><path d="M10 3 8 21"/><path d="m16 3-2 18"/>'),
    agenda: ic('<path d="M8 2v4"/><path d="M16 2v4"/><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M3 10h18"/><path d="M12 14v4"/><path d="M10 16h4"/>'),
  };

  const bloco = (icone, rotulo, miolo, { cls = '', marca = '', direita = '', ajuda = null, tag = 'label' } = {}) =>
    `<div class="mz-campo-bloco"><${tag} class="mz-bloco ${cls}"><span class="mz-bloco__icone">${icone}</span><span class="mz-bloco__meio"><span class="mz-bloco__rotulo">${rotulo}${marca ? `<span class="mz-bloco__marca">${marca}</span>` : ''}</span>${miolo}</span>${direita}</${tag}>${ajuda === null ? '' : `<span class="mz-bloco__ajuda">${ajuda}</span>`}</div>`;
  const entrada = (valor, dica = '', extra = '') => `<input class="mz-bloco__entrada" value="${valor}" placeholder="${dica}"${extra}>`;
  const passos = `<span class="mz-bloco__passos"><button type="button" class="mz-passo" aria-label="Menos uma pessoa">${I.menos}</button><button type="button" class="mz-passo" aria-label="Mais uma pessoa">${I.mais}</button></span>`;
  const escolha = (opcoes, escolhida) =>
    `<span class="mz-filtro" role="radiogroup" aria-label="Unidade">${opcoes.map((o) => `<button type="button" role="radio" aria-checked="${o === escolhida}" class="mz-filtro__item">${o}</button>`).join('')}</span>`;
  const chave = (ligada) => `<span class="mz-chave${ligada ? ' is-ligada' : ''}"><input type="checkbox"${ligada ? ' checked' : ''} aria-label="Avisar o titular por WhatsApp"><span class="mz-chave__trilho"></span></span>`;

  const nome = (cls = '', valor = 'Helena Prado', ajuda = null) => bloco(J.pessoa, 'nome do titular', entrada(valor, 'Como está no documento'), { cls, marca: 'obrigatório', ajuda });
  const pessoas = (cls = '') => bloco(J.pessoas, 'pessoas', `<input class="mz-bloco__entrada mz-bloco__numero" value="2" inputmode="numeric">`, { cls, direita: passos });
  const unidade = bloco(J.lugar, 'unidade', '', { direita: escolha(['Centro', 'Lago', 'Asa Norte'], 'Centro'), tag: 'div' });
  const avisar = bloco(J.mensagem, 'aviso', '<span class="mz-bloco__valor">Avisar o titular por WhatsApp</span>', { cls: 'mz-bloco--linha', direita: chave(true) });

  const peca = (n) => PECAS.find((p) => p.nome === n);

  Object.assign(peca('Campo'), {
    altura: 412,
    extra: '.w300 { width: 300px; } .sep { height: 1px; background: var(--mz-linha); }',
    corpo: `<div class="col" style="align-items:stretch"><span class="leg">em bloco, para formulário</span><div class="fila">${[
      `<div class="w300">${bloco(J.pessoa, 'nome do titular', entrada('', 'Como está no documento'), { marca: 'obrigatório', ajuda: 'Aparece na lista da recepção.' })}</div>`,
      `<div class="w300">${nome('is-foco', 'Helena Prado', 'Aparece na lista da recepção.')}</div>`,
      `<div class="w300">${bloco(J.telefone, 'telefone', entrada('61 9999'), { cls: 'mz-bloco--erro', ajuda: `${I.alerta}Faltam números. Use DDD e 9 dígitos.` })}</div>`,
      `<div class="w300">${bloco(J.etiqueta, 'código da reserva', entrada('R-2041', '', ' disabled'), { cls: 'mz-bloco--desabilitado', ajuda: 'Gerado pelo sistema.' })}</div>`,
    ].join('')}</div></div>
<div class="sep"></div>
<div class="col" style="align-items:stretch"><span class="leg">compacto, para barra de ferramentas</span><div class="fila"><div class="w240"><label class="mz-campo"><span class="mz-campo__rotulo">Nome do titular</span><span class="mz-campo__caixa"><input class="mz-campo__entrada" placeholder="Como está no documento"></span></label></div><div class="w240"><label class="mz-campo"><span class="mz-campo__rotulo">Nome do titular</span><span class="mz-campo__caixa is-foco"><input class="mz-campo__entrada" value="Helena Prado"></span></label></div></div></div>`,
  });
  peca('Campo').guia = `Campo recebe um texto curto, com o rótulo sempre visível.

**Você entrega:** o rótulo, o ícone que diz o assunto, se é obrigatório ou opcional, o texto de ajuda e a regra de erro.

**Duas formas**
- \`bloco\`: para formulário. Tem 60 px, ícone num quadrado à esquerda, rótulo em letra de máquina dentro do bloco e o valor em peso 600.
- \`compacto\`: para barra de ferramentas, ao lado de busca e filtro. Tem 40 px e o rótulo em cima.

**Regras**
- Num formulário, todo campo é bloco e todos têm a mesma altura: ícone, rótulo com valor e, se houver, o controle à direita.
- O rótulo nunca some. Texto de dica dentro do campo é exemplo, não rótulo.
- A linha de ajuda tem altura reservada: o erro aparece ali e o botão embaixo não pula.
- O erro diz o que houve e como resolver, com ícone, e o valor digitado fica no campo.
- No foco, a borda vira \`azul\` com um halo claro, e o quadrado do ícone também fica azul.
- No celular a letra do campo tem 16 px ou mais, para a tela não dar zoom sozinha.`;

  Object.assign(peca('CampoNumero'), {
    altura: 150,
    extra: '.w300 { width: 300px; }',
    corpo: `<div class="fila"><div class="w300">${bloco(J.pessoas, 'pessoas', `<input class="mz-bloco__entrada mz-bloco__numero" value="2" inputmode="numeric">`, { direita: passos, ajuda: 'De 1 a 40.' })}</div><div class="w300">${bloco(J.pessoas, 'pessoas', `<input class="mz-bloco__entrada mz-bloco__numero" value="12" inputmode="numeric">`, { cls: 'is-foco', direita: passos, ajuda: 'De 1 a 40.' })}</div></div>`,
  });

  Object.assign(peca('Seletor'), {
    altura: 452,
    extra: '.w300 { width: 300px; } .w360 { width: 360px; } .sep { height: 1px; background: var(--mz-linha); }',
    corpo: `<div class="col" style="align-items:stretch"><span class="leg">em bloco, para formulário: até 3 opções ficam à vista, 4 ou mais abrem a lista</span><div class="fila"><div class="w360">${unidade}</div><div class="w300">${bloco(J.lugar, 'unidade', '<span class="mz-bloco__valor">Asa Norte</span>', { direita: `<span class="mz-bloco__seta">${I.seta}</span>`, tag: 'button type="button"' }).replace('</button type="button">', '</button>')}</div></div></div>
<div class="sep"></div>
<div class="col" style="align-items:stretch"><span class="leg">compacto, para barra de ferramentas</span><div class="fila">${peca('Seletor').corpo.replace(/^<div class="fila">|<\/div>$/g, '')}</div></div>`,
  });
  peca('Seletor').guia += `\n- Num formulário o seletor é um bloco: com até 3 opções elas ficam à vista dentro dele, e com 4 ou mais o bloco inteiro abre a lista.`;

  Object.assign(peca('Chave'), {
    altura: 252,
    extra: '.w360 { width: 360px; } .sep { height: 1px; background: var(--mz-linha); }',
    corpo: `<div class="col" style="align-items:stretch"><span class="leg">em bloco, para formulário</span><div class="fila"><div class="w360">${avisar}</div><div class="w360">${bloco(J.mensagem, 'aviso', '<span class="mz-bloco__valor">Avisar o titular por WhatsApp</span>', { cls: 'mz-bloco--linha', direita: chave(false) })}</div></div></div>
<div class="sep"></div>
${peca('Chave').corpo}`,
  });
  peca('Chave').guia += `\n- Num formulário a chave mora num bloco com ícone e texto, e o bloco inteiro liga e desliga.`;

  Object.assign(peca('Janela'), {
    altura: 560,
    corpo: `<div class="palco"><div class="mz-janela" role="dialog" aria-label="Nova reserva">
  <div class="mz-janela__topo"><span class="mz-janela__icone">${J.agenda}</span><div class="mz-janela__titulos"><h2 class="mz-titulo-secao">Nova reserva</h2><p class="mz-apoio">Entra na lista de reservas de hoje.</p></div>${botao('quieto', '', { cls: 'mz-botao--icone', icone: I.fechar, extra: ' aria-label="Fechar"' })}</div>
  <div class="mz-janela__corpo">${nome('is-foco')}${pessoas()}${unidade}${avisar}</div>
  <div class="mz-janela__acoes"><span class="mz-etiqueta">esc fecha</span><span class="mz-janela__botoes">${botao('secundario', 'Cancelar')}${botao('principal', 'Criar reserva')}</span></div>
</div></div>`,
  });
  peca('Janela').guia = `Janela pede uma decisão ou um formulário curto sem tirar a pessoa da tela.

**Você entrega:** o ícone e o título, uma frase dizendo o que vai acontecer, o conteúdo e as ações. A ação principal fica à direita.

**As três faixas**
- **Topo:** ícone num quadrado na cor de destaque, título e uma frase de apoio. O X fica à direita.
- **Miolo:** os campos em bloco, todos com a mesma altura e 12 px entre eles.
- **Rodapé:** uma faixa em \`nevoa\` com a dica do teclado à esquerda e os botões à direita.

**Regras**
- O foco fica preso dentro dela, Esc fecha e o foco volta para o botão que abriu.
- Ela nasce do botão que abriu e o fundo escurece.
- No celular vira uma folha que sobe de baixo, com os botões empilhados e 48 px de altura.
- Tarefa longa ganha página própria, não janela.
- Janela que apaga leva o nome do item no título e o foco começa na opção segura.
- Duas janelas nunca abrem juntas: a obrigatória vem primeiro.`;
}

export const CSS_BLOCOS = `
/* ── campo em bloco: a forma de formulário. Ícone, rótulo com valor e controle à direita, sempre com 60 px ── */
.mz-campo-bloco { display: flex; flex-direction: column; gap: 6px; min-width: 0; }
.mz-bloco {
  position: relative; display: flex; align-items: center; gap: 12px; width: 100%; min-height: 60px; padding: 8px 12px;
  background: var(--mz-papel); border: 1px solid var(--mz-borda); border-radius: var(--mz-raio-m);
  font: 400 16px/24px var(--mz-sans); color: var(--mz-tinta); text-align: left; cursor: text;
  transition: border-color var(--mz-d1) linear, box-shadow var(--mz-d1) linear, background-color var(--mz-d1) linear;
}
button.mz-bloco, .mz-bloco--linha { cursor: pointer; }
.mz-bloco:is(:hover, [data-hovered], .is-hover) { border-color: var(--mz-tinta); }
.mz-bloco:is(:focus-within, :focus-visible, [data-focus-within], .is-foco) { border-color: var(--mz-azul); box-shadow: inset 0 0 0 1px var(--mz-azul), 0 0 0 4px var(--mz-azul-claro); outline-style: none; }
.mz-bloco__icone { flex: none; display: grid; place-items: center; width: 36px; height: 36px; border-radius: var(--mz-raio-p); background: var(--mz-nevoa); color: var(--mz-suave); transition: background-color var(--mz-d1) linear, color var(--mz-d1) linear; }
.mz-bloco__icone svg { width: 18px; height: 18px; }
.mz-bloco:is(:focus-within, :focus-visible, [data-focus-within], .is-foco) .mz-bloco__icone { background: var(--mz-azul-claro); color: var(--mz-azul-forte); }
.mz-bloco__meio { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 1px; }
.mz-bloco__rotulo { display: flex; align-items: baseline; gap: 8px; font: 500 13px/16px var(--mz-mono); color: var(--mz-suave); }
.mz-bloco__marca { color: var(--mz-destaque-forte); }
.mz-bloco__entrada { width: 100%; height: 26px; padding: 0; border: 0; background: transparent; color: var(--mz-tinta); font: 600 17px/26px var(--mz-sans); outline-style: none; }
.mz-bloco__entrada::placeholder { color: var(--mz-fraca); font-weight: 400; opacity: 1; }
.mz-bloco__valor { font: 600 17px/26px var(--mz-sans); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.mz-bloco__numero { font: 600 19px/26px var(--mz-mono); font-variant-numeric: tabular-nums; }
.mz-bloco__seta { display: grid; place-items: center; width: 28px; height: 28px; color: var(--mz-suave); }
.mz-bloco__seta svg { width: 18px; height: 18px; }
.mz-bloco__passos { display: flex; gap: 6px; }
.mz-passo { display: grid; place-items: center; width: 36px; height: 36px; padding: 0; border: 1px solid var(--mz-borda); border-radius: var(--mz-raio-p); background: var(--mz-papel); color: var(--mz-tinta); cursor: pointer; transition: background-color var(--mz-d1) linear, transform var(--mz-d1) var(--mz-sai); }
.mz-passo svg { width: 16px; height: 16px; }
.mz-passo:is(:hover, [data-hovered], .is-hover) { background: var(--mz-nevoa); border-color: var(--mz-tinta); }
.mz-passo:is(:active, [data-pressed]) { transform: scale(0.94); }
.mz-bloco .mz-filtro { flex: none; }
.mz-bloco .mz-chave { min-height: 0; }
.mz-bloco__ajuda { display: flex; align-items: center; gap: 6px; min-height: 20px; padding-left: 2px; font: 400 14px/20px var(--mz-sans); color: var(--mz-suave); }
.mz-bloco__ajuda svg { width: 16px; height: 16px; }
.mz-bloco--erro { border-color: var(--mz-perigo); box-shadow: inset 0 0 0 1px var(--mz-perigo); }
.mz-bloco--erro .mz-bloco__icone { background: var(--mz-perigo-claro); color: var(--mz-perigo); }
.mz-campo-bloco:has(.mz-bloco--erro) .mz-bloco__ajuda { color: var(--mz-perigo); font-weight: 600; }
.mz-bloco--desabilitado { background: var(--mz-nevoa); border-color: var(--mz-linha); cursor: not-allowed; }
.mz-bloco--desabilitado .mz-bloco__icone { background: var(--mz-nevoa-forte); }
.mz-bloco--desabilitado .mz-bloco__entrada { color: var(--mz-suave); }
.mz-bloco--linha:has(input:checked) .mz-bloco__icone, .mz-bloco--linha:has(.is-ligada) .mz-bloco__icone { background: var(--mz-destaque-claro); color: var(--mz-destaque-forte); }

/* ── janela em três faixas ── */
.mz-janela { width: 480px; }
.mz-janela__topo { align-items: flex-start; justify-content: flex-start; gap: 14px; padding: 20px 16px 16px 24px; border-bottom: 1px solid var(--mz-linha); }
.mz-janela__icone { flex: none; display: grid; place-items: center; width: 44px; height: 44px; border-radius: var(--mz-raio-m); background: var(--mz-destaque-claro); color: var(--mz-destaque-forte); }
.mz-janela__icone svg { width: 22px; height: 22px; }
.mz-janela__titulos { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 2px; }
.mz-janela__corpo { gap: 12px; padding: 20px 24px; }
.mz-janela__acoes { align-items: center; justify-content: space-between; padding: 16px 24px; background: var(--mz-nevoa); border-top: 1px solid var(--mz-linha); border-radius: 0 0 var(--mz-raio-g) var(--mz-raio-g); }
.mz-janela__botoes { display: flex; gap: 12px; }
@media (max-width: 520px) {
  .mz-janela__acoes .mz-etiqueta { display: none; }
  .mz-janela__botoes { flex-direction: column-reverse; width: 100%; }
  .mz-bloco:has(.mz-filtro) { flex-wrap: wrap; }
  .mz-bloco .mz-filtro { width: 100%; }
  .mz-bloco .mz-filtro__item { flex: 1; justify-content: center; min-height: 40px; }
  .mz-passo { width: 44px; height: 44px; }
}
`;

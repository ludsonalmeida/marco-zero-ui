// As 18 peças que completam o Marco Zero UI até 30, mais a tela de celular.
export function novas({ ic, I, botao, com }) {
  const K = {
    pontos: ic('<circle cx="12" cy="12" r="1"/><circle cx="19" cy="12" r="1"/><circle cx="5" cy="12" r="1"/>'),
    editar: ic('<path d="M12 20h9"/><path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z"/>'),
    trocar: ic('<path d="m16 3 4 4-4 4"/><path d="M20 7H4"/><path d="m8 21-4-4 4-4"/><path d="M4 17h16"/>'),
    enviar: ic('<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>'),
    cancelar: ic('<circle cx="12" cy="12" r="10"/><path d="m15 9-6 6"/><path d="m9 9 6 6"/>'),
    agenda: ic('<path d="M8 2v4"/><path d="M16 2v4"/><rect x="3" y="4" width="18" height="18" rx="2"/><path d="M3 10h18"/>'),
    esquerda: ic('<path d="m15 18-6-6 6-6"/>'),
    direita: ic('<path d="m9 18 6-6-6-6"/>'),
    subir: ic('<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m17 8-5-5-5 5"/><path d="M12 3v12"/>'),
    imagem: ic('<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="9" cy="9" r="2"/><path d="m21 15-3.1-3.1a2 2 0 0 0-2.8 0L6 21"/>'),
    casa: ic('<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1Z"/>'),
    mesas: ic('<rect x="3" y="3" width="7" height="7" rx="1"/><rect x="14" y="3" width="7" height="7" rx="1"/><rect x="3" y="14" width="7" height="7" rx="1"/><rect x="14" y="14" width="7" height="7" rx="1"/>'),
    grafico: ic('<path d="M3 3v18h18"/><path d="M8 17V9"/><path d="M13 17V5"/><path d="M18 17v-6"/>'),
    pessoas: ic('<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/>'),
    nota: ic('<path d="M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z"/><path d="M14 2v5h6"/><path d="M8 13h8"/><path d="M8 17h5"/>'),
    mesa: ic('<path d="M3 9h18"/><path d="M5 9v10"/><path d="M19 9v10"/><path d="M4 5h16v4H4z"/>'),
    relogio: ic('<circle cx="12" cy="12" r="10"/><path d="M12 6v6l4 2"/>'),
  };
  const faisca = `<svg viewBox="0 0 24 24" aria-hidden="true" class="mz-faisca"><path d="M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6Z"/></svg>`;
  const bloco = (icone, rotulo, miolo, { cls = '', direita = '', ajuda = null, tag = 'label' } = {}) =>
    `<div class="mz-campo-bloco"><${tag} class="mz-bloco ${cls}"><span class="mz-bloco__icone">${icone}</span><span class="mz-bloco__meio"><span class="mz-bloco__rotulo">${rotulo}</span>${miolo}</span>${direita}</${tag.split(' ')[0]}>${ajuda === null ? '' : `<span class="mz-bloco__ajuda">${ajuda}</span>`}</div>`;

  // calendário de dezembro de 2026, com o dia 5 escolhido
  const ano = 2026, mes = 11, escolhido = 5;
  const primeiro = new Date(ano, mes, 1).getDay();
  const dias = new Date(ano, mes + 1, 0).getDate();
  const diasAntes = new Date(ano, mes, 0).getDate();
  let celulas = '';
  for (let i = 0; i < primeiro; i++) celulas += `<span class="mz-dia mz-dia--fora${diasAntes - primeiro + 1 + i === 30 ? ' is-hoje' : ''}">${diasAntes - primeiro + 1 + i}</span>`;
  for (let d = 1; d <= dias; d++) celulas += `<button type="button" class="mz-dia${d === escolhido ? ' is-escolhido' : ''}"${d === escolhido ? ' aria-pressed="true"' : ''}>${d}</button>`;
  const sobra = (7 - ((primeiro + dias) % 7)) % 7;
  for (let i = 1; i <= sobra; i++) celulas += `<span class="mz-dia mz-dia--fora">${i}</span>`;
  const dataEscrita = new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: '2-digit', month: '2-digit' }).format(new Date(ano, mes, escolhido));
  const calendario = `<div class="mz-calendario" role="dialog" aria-label="Escolher a data"><div class="mz-calendario__topo"><strong>dezembro de 2026</strong><span>${botao('quieto', '', { cls: 'mz-botao--icone mz-botao--p', icone: K.esquerda, extra: ' aria-label="Mês anterior"' })}${botao('quieto', '', { cls: 'mz-botao--icone mz-botao--p', icone: K.direita, extra: ' aria-label="Próximo mês"' })}</span></div><div class="mz-calendario__grade">${['d', 's', 't', 'q', 'q', 's', 's'].map((s) => `<span class="mz-calendario__semana">${s}</span>`).join('')}${celulas}</div></div>`;

  const barras = [['seg', 22], ['ter', 28], ['qua', 31], ['qui', 44], ['sex', 58], ['sáb', 64], ['dom', 37]];
  const META = 40, TETO = 70;
  const grafico = `<div class="mz-grafico"><h3 class="mz-titulo-peca">Em que dias a casa bateu a meta de 40 reservas?</h3><p class="mz-apoio">Reservas por dia na semana de 23 a 29/11. Dados de exemplo.</p><div class="mz-barras" style="--meta:${(META / TETO) * 100}%">${barras
    .map(([d, v]) => `<div class="mz-barra${v >= META ? ' mz-barra--bateu' : ''}"><span class="mz-barra__dia">${d}</span><span class="mz-barra__trilho"><span class="mz-barra__cheio" style="width:${(v / TETO) * 100}%"></span></span><span class="mz-barra__valor">${v}</span><span class="mz-barra__nota">${v >= META ? 'bateu' : `faltou ${META - v}`}</span></div>`)
    .join('')}<span class="mz-barras__meta"><span>meta 40</span></span></div></div>`;

  const cartao = (rotulo, numero, unidade, nota, cls = '', icone = '', assunto = 'tempo') => `<div class="mz-cartao ${cls}">${icone ? `<span class="mz-assunto mz-assunto--${assunto}">${icone}</span>` : ''}<span class="mz-cartao__rotulo">${rotulo}</span><span class="mz-cartao__numero">${numero}<small>${unidade}</small></span><span class="mz-cartao__nota">${nota}</span></div>`;
  const item = (icone, texto, cls = '') => `<li class="mz-item ${cls}" role="menuitem"><span class="mz-item__icone">${icone}</span><span class="mz-item__texto">${texto}</span></li>`;
  const marcar = (texto, { ligado = false, cls = '', extra = '' } = {}) => `<label class="mz-marcar ${cls}"><input type="checkbox"${ligado ? ' checked' : ''}${extra}><span class="mz-marcar__caixa">${I.certo}</span>${texto}</label>`;
  const opcao = (titulo, apoio, ligado = false) => `<label class="mz-opcao"><input type="radio" name="aviso"${ligado ? ' checked' : ''}><span class="mz-opcao__bola"></span><span class="mz-opcao__texto"><strong>${titulo}</strong><span>${apoio}</span></span></label>`;
  const lateral = (icone, texto, conta = '', atual = false) => `<a class="mz-lateral__item${atual ? ' is-atual' : ''}" href="#"${atual ? ' aria-current="page"' : ''}>${icone}<span>${texto}</span>${conta ? `<span class="mz-lateral__conta">${conta}</span>` : ''}</a>`;
  const inferior = (icone, texto, atual = false) => `<a class="mz-inferior__item${atual ? ' is-atual' : ''}" href="#"${atual ? ' aria-current="page"' : ''}><span class="mz-inferior__icone">${icone}</span>${texto}</a>`;
  const cartaoLista = (hora, nome, tipo, estado, pessoas, mesa, unidade, acao) =>
    `<tr class="mz-linha--${tipo || 'neutro'}"><td class="mz-col-chave">${nome}</td><td class="mz-col-numero mz-col-marco">${hora}</td><td class="mz-col-numero"><span class="mz-tabela__rotulo">pessoas</span>${pessoas}</td><td class="mz-col-numero"><span class="mz-tabela__rotulo">mesa</span>${mesa}</td><td><span class="mz-tabela__rotulo">unidade</span>${unidade}</td><td class="mz-col-estado"><span class="mz-selo${tipo ? ` mz-selo--${tipo}` : ''}">${estado}</span></td><td class="mz-col-acao">${acao ? botao('secundario', 'Dar baixa', { cls: 'mz-botao--p', icone: I.certo }) : ''}</td></tr>`;

  const PECAS = [
    {
      nome: 'Menu', grupo: 'Ações', altura: 300,
      corpo: `<div class="fila"><div class="col">${botao('secundario', '', { cls: 'mz-botao--icone is-hover', icone: K.pontos, extra: ' aria-label="Mais ações da reserva" aria-expanded="true"' })}<ul class="mz-lista w240" role="menu" aria-label="Ações da reserva">${item(K.editar, 'Editar reserva', 'is-hover')}${item(K.trocar, 'Trocar de mesa')}${item(K.enviar, 'Reenviar o aviso')}<li class="mz-lista__sep" role="separator"></li>${item(K.cancelar, 'Cancelar reserva', 'mz-item--perigo')}</ul></div></div>`,
      guia: `Menu guarda as ações de apoio de um item atrás de um botão.

**Você entrega:** as ações, cada uma com verbo, objeto e ícone, na ordem de uso.

**Regras**
- A ação principal da linha fica fora do menu, à vista. O menu é para o resto.
- A ação que apaga ou cancela vem por último, separada por uma linha e em \`perigo\`.
- O botão que abre tem nome para leitor de tela ("Mais ações da reserva").
- Setas andam, Enter escolhe e Esc fecha, devolvendo o foco ao botão.
- Com uma ação só, use um botão.`,
    },
    {
      nome: 'CampoData', grupo: 'Entrada', altura: 440, extra: '.w320 { width: 320px; }',
      corpo: `<div class="fila"><div class="w320">${bloco(K.agenda, 'data', `<span class="mz-bloco__valor">${dataEscrita}</span>`, { direita: `<span class="mz-bloco__seta">${I.seta}</span>`, tag: 'button type="button"' })}</div><div class="w320">${bloco(K.agenda, 'data', `<span class="mz-bloco__valor">${dataEscrita}</span>`, { cls: 'is-foco', direita: `<span class="mz-bloco__seta">${I.seta}</span>`, tag: 'button type="button"' })}${calendario}</div></div>`,
      guia: `Campo de data escolhe um dia num calendário que abre embaixo do bloco.

**Você entrega:** o rótulo, a data inicial e o intervalo permitido.

**Regras**
- O valor aparece por extenso, com o dia da semana: "sábado, 05/12".
- Hoje tem um contorno e o dia escolhido fica em \`tinta\`.
- Dia fora do intervalo aparece apagado e não recebe clique.
- A semana começa no domingo e os meses vêm em português.
- Horário sempre de Brasília.
- Dá para digitar a data direto, no formato dia, mês e ano.`,
    },
    {
      nome: 'EnvioArquivo', grupo: 'Entrada', altura: 470, extra: '.w300 { width: 300px; }',
      corpo: `<div class="fila"><div class="w300 col" style="align-items:stretch"><div class="mz-envio"><span class="mz-envio__icone">${K.subir}</span><strong>Arraste a foto do comprovante</strong><span class="mz-apoio">ou ${botao('secundario', 'Escolher arquivo', { cls: 'mz-botao--p' })}</span><span class="mz-etiqueta">jpg ou png, até 5 mb</span></div><span class="leg">repouso</span></div><div class="w300 col" style="align-items:stretch"><div class="mz-envio is-sobre"><span class="mz-envio__icone">${K.subir}</span><strong>Pode soltar</strong><span class="mz-etiqueta">jpg ou png, até 5 mb</span></div><span class="leg">com o arquivo em cima</span></div><div class="w300 col" style="align-items:stretch"><div class="mz-arquivo"><span class="mz-bloco__icone">${K.imagem}</span><span class="mz-arquivo__meio"><strong>comprovante-ana.jpg</strong><span class="mz-progresso"><span class="mz-progresso__cheio" style="width:64%"></span></span><span class="mz-etiqueta">enviando, 64%</span></span>${botao('quieto', '', { cls: 'mz-botao--icone mz-botao--p', icone: I.fechar, extra: ' aria-label="Cancelar o envio"' })}</div><div class="mz-arquivo"><span class="mz-bloco__icone mz-bloco__icone--feito">${I.certo}</span><span class="mz-arquivo__meio"><strong>comprovante-bruno.png</strong><span class="mz-etiqueta">1,2 mb, enviado</span></span>${botao('quieto', '', { cls: 'mz-botao--icone mz-botao--p', icone: I.fechar, extra: ' aria-label="Remover o arquivo"' })}</div><span class="leg">enviando e enviado</span></div></div>`,
      guia: `Envio de arquivo recebe um arquivo por arraste ou pelo botão, e mostra o andamento.

**Você entrega:** o que a pessoa deve enviar, os formatos aceitos e o tamanho máximo.

**Regras**
- O botão "Escolher arquivo" existe sempre. Arrastar é atalho, nunca o único caminho.
- Formato e tamanho ficam escritos antes do envio, não só no erro.
- Cada arquivo vira uma linha com nome, tamanho e andamento, e dá para cancelar.
- Arquivo recusado diz o motivo e o que fazer: "Passou de 5 MB. Envie uma foto menor."
- No celular, o botão abre a câmera ou a galeria.`,
    },
    {
      nome: 'CaixaMarcar', grupo: 'Entrada', altura: 150,
      corpo: `<div class="fila">${com('desmarcada', marcar('Tem criança na mesa'))}${com('marcada', marcar('Tem criança na mesa', { ligado: true }))}${com('parte marcada', marcar('Todas as unidades', { cls: 'is-parte' }))}${com('desabilitada', marcar('Mesa na área externa', { cls: 'mz-marcar--desabilitada', extra: ' disabled' }))}</div>`,
      guia: `Caixa de marcar liga uma opção que só vale depois de salvar.

**Você entrega:** o texto afirmativo da opção e o estado inicial.

**Regras**
- Marcada fica em \`tinta\` com o sinal em \`papel\`.
- Para uma opção que vale na hora, use a Chave.
- Numa lista de caixas, uma caixa "todas" no alto mostra o traço quando só parte está marcada.
- O texto também recebe o clique, não só o quadrado.`,
    },
    {
      nome: 'Opcoes', grupo: 'Entrada', altura: 290, extra: '.w360 { width: 360px; }',
      corpo: `<div class="w360"><div class="mz-opcoes" role="radiogroup" aria-label="Como o titular fica sabendo"><span class="mz-campo__rotulo">Como o titular fica sabendo</span>${opcao('WhatsApp', 'Chega na hora em que a reserva é criada.', true)}${opcao('E-mail', 'Vai para o endereço do cadastro.')}${opcao('Sem aviso', 'A recepção avisa por telefone.')}</div></div>`,
      guia: `Opções escolhe uma entre poucas alternativas que precisam de explicação.

**Você entrega:** a pergunta e de 2 a 4 alternativas, cada uma com título e uma frase.

**Regras**
- Cada alternativa é um bloco inteiro clicável. A escolhida ganha borda em \`tinta\` e a bola cheia.
- Sempre vem uma alternativa já escolhida, a mais comum.
- Se as alternativas não precisam de frase, use o Filtro. Com 5 ou mais, use o Seletor.
- Setas andam entre as alternativas.`,
    },
    {
      nome: 'AreaTexto', grupo: 'Entrada', altura: 250, extra: '.w360 { width: 360px; }',
      corpo: `<div class="fila"><div class="w360">${bloco(K.nota, 'observação', `<textarea class="mz-bloco__entrada mz-bloco__texto" rows="3">Aniversário da Helena. Pediu mesa perto da janela e bolo às 21h.</textarea>`, { cls: 'mz-bloco--alto is-foco', ajuda: '<span>Aparece para a recepção no dia.</span><span class="mz-etiqueta">64 de 280</span>' })}</div></div>`,
      guia: `Área de texto recebe um texto longo e cresce com ele.

**Você entrega:** o rótulo, a ajuda e o limite de caracteres, se houver.

**Regras**
- Cresce conforme a pessoa digita, até uma altura máxima, e depois rola por dentro.
- O contador aparece na letra de máquina, à direita da ajuda.
- A barra da ação principal fica fixa embaixo: texto longo nunca empurra o botão para fora da tela.
- Ao sair do campo a tela não pula.`,
    },
    {
      nome: 'Fichas', grupo: 'Entrada', altura: 190, extra: '.w360 { width: 360px; }',
      corpo: `<div class="fila"><div class="w360">${bloco(K.mesa, 'mesas', `<span class="mz-fichas"><span class="mz-ficha">21<button type="button" aria-label="Tirar a mesa 21">${I.fechar}</button></span><span class="mz-ficha">22<button type="button" aria-label="Tirar a mesa 22">${I.fechar}</button></span><span class="mz-ficha">30<button type="button" aria-label="Tirar a mesa 30">${I.fechar}</button></span><input class="mz-bloco__entrada mz-fichas__entrada" placeholder="Outra mesa" inputmode="numeric"></span>`, { cls: 'mz-bloco--alto is-foco', ajuda: 'Digite o número e aperte Enter.' })}</div></div>`,
      guia: `Fichas recebem vários valores no mesmo campo, um por ficha.

**Você entrega:** o rótulo no plural ("mesas") e o que conta como um valor.

**Regras**
- Campo que aceita vários valores mostra isso na forma. Nunca um campo de texto único com uma dica pedindo vírgula.
- Enter ou vírgula fecha a ficha. Apagar com o campo vazio tira a última.
- Cada ficha tem um X com nome para leitor de tela.
- Valor repetido não entra duas vezes.`,
    },
    {
      nome: 'Comando', grupo: 'Entrada', altura: 250, extra: '.w520 { width: 520px; max-width: 100%; }',
      corpo: `<div class="w520 col" style="align-items:stretch"><div class="mz-comando">crie a lista de reservas do dia</div><ul class="mz-passos"><li class="is-feito">lendo o seu pedido</li><li class="is-feito">montando as telas</li><li class="is-pronto">${faisca}pronto pra testar</li></ul></div>`,
      guia: `Comando é a caixa onde a pessoa pede algo para a IA, e a resposta dela em passos.

**Você entrega:** o pedido de exemplo e os passos que a IA vai mostrar enquanto trabalha.

**Regras**
- O pedido vai na letra de máquina, em minúsculas, com o sinal \`>\` em \`destaque-forte\` e o cursor em \`lima\`.
- Tarefa que demora mais de 10 segundos responde na hora com o que entendeu e o que está fazendo.
- A faísca em \`lima\` marca o resultado pronto. Uma por tela.
- Valor sugerido pela IA tem cara diferente do valor confirmado pela pessoa.`,
    },
    {
      nome: 'Cartao', grupo: 'Dados', altura: 420,
      corpo: `<div class="mz-cartoes">${cartao('reservas de hoje', '6', '', '2 a mais que na segunda passada', '', K.agenda, 'resultado')}${cartao('pessoas esperadas', '32', '', 'maior mesa: 10 pessoas', '', K.pessoas, 'pessoas')}${cartao('já chegaram', '2', 'de 6', 'próxima às 19h30', '', K.relogio, 'atividade')}${cartao('gasto com avisos', 'R$ 12,60', '', '28 avisos por WhatsApp', '', K.enviar, 'dinheiro')}${cartao('avaliações', 'sem dado', '', 'a pesquisa sai depois das 22h', 'mz-cartao--vazio', K.nota, 'tempo')}</div>`,
      fundo: 'var(--mz-nevoa)',
      guia: `Cartão de número mostra um número que resume a tela, com o contexto embaixo.

**Você entrega:** o rótulo, o número, a unidade, uma frase que diz se isso é bom ou ruim, o ícone e o assunto.

**Assuntos, pela cor do quadrado do ícone**
- \`pessoas\`: gente que entra, segue, se inscreve. Azul.
- \`atividade\`: o que as pessoas fizeram, como assistir e clicar. Verde claro.
- \`dinheiro\`: gasto, custo, verba. Tinta.
- \`resultado\`: o número que a tela existe para mostrar. Um por faixa, na cor de destaque.
- \`tempo\`: data, prazo e o que é neutro. Cinza.

**Regras**
- O número vai grande, em peso 900. O rótulo vai na letra de máquina.
- Um cartão por linha pode ser pintado para dar ênfase: \`destaque-claro\` ou \`tinta\`. Os outros ficam em \`papel\`.
- Número que é soma de partes mostra as partes: "30 pessoas: 25 adultos e 5 crianças".
- O número anima do valor antigo para o novo.
- Nunca use número de enfeite. Cada cartão responde uma pergunta de quem abre a tela.
- Todo cartão tem o ícone no quadrado. É ele que guia o olho antes da leitura.
- Sem dado: use \`semDado\`. O número fica cinza e menor, e o quadrado apaga.
- O rótulo tem até três palavras e a frase de apoio até duas linhas.
- Numa faixa de cartões, todos os números têm o mesmo tamanho e começam na mesma linha. O rótulo cabe em uma linha.
- O número nunca passa da largura do cartão: ele encolhe junto com ela.`,
    },
    {
      nome: 'Grafico', grupo: 'Dados', altura: 400, extra: '.w640 { width: 640px; max-width: 100%; }',
      corpo: `<div class="w640">${grafico}</div>`,
      guia: `Gráfico de barras compara valores contra uma meta.

**Você entrega:** a pergunta que o gráfico responde, os valores, a meta e o período.

**Regras**
- O título é a pergunta: "Em que dias a casa bateu a meta de 40 reservas?".
- A meta é uma linha que atravessa as barras, com o valor escrito.
- Barra que bateu a meta fica em \`destaque-forte\` e a que ficou abaixo em \`tinta\`. A diferença também vem escrita ao lado: "bateu" ou "faltou 9".
- Cada barra tem o valor na ponta, na letra de máquina.
- O painel abre com o gráfico. A tabela dos mesmos dados fica por último.
- Nunca suavize a curva nem esconda um dia ruim numa média.`,
    },
    {
      nome: 'Progresso', grupo: 'Dados', altura: 250, extra: '.w520 { width: 520px; max-width: 100%; }',
      corpo: `<div class="w520 col" style="align-items:stretch;gap:28px"><div class="mz-andamento"><div class="mz-andamento__topo"><span>Enviando 184 avisos</span><span class="mz-numero">118 de 184</span></div><span class="mz-progresso"><span class="mz-progresso__cheio" style="width:64%"></span></span><span class="mz-apoio">Parou às 20h10 por causa do limite por hora. Volta sozinho às 21h00.</span></div><ol class="mz-etapas"><li class="is-feita"><span class="mz-etapas__ponto">${I.certo}</span>Planejar</li><li class="is-feita"><span class="mz-etapas__ponto">${I.certo}</span>Prototipar</li><li class="is-atual"><span class="mz-etapas__ponto">3</span>Construir</li><li><span class="mz-etapas__ponto">4</span>Refinar</li></ol></div>`,
      guia: `Progresso mostra quanto de uma tarefa já foi feito, em barra ou em etapas.

**Você entrega:** o que está andando, quanto já foi e, se parar, o motivo e a hora em que volta.

**Regras**
- A barra sempre tem o número ao lado: "118 de 184".
- Toda espera automática aparece escrita com o motivo e a hora em que volta. Barra parada sem explicação parece travamento.
- Sequência de etapas é desenho, nunca lista: feita com o sinal, atual em \`tinta\`, as próximas em contorno.
- A barra anima do valor antigo para o novo.`,
    },
    {
      nome: 'Paginacao', grupo: 'Dados', altura: 130,
      corpo: `<div class="mz-paginas"><span class="mz-etiqueta">linhas 41 a 60 de 240</span><nav aria-label="Páginas">${botao('secundario', '', { cls: 'mz-botao--icone mz-botao--p', icone: K.esquerda, extra: ' aria-label="Página anterior"' })}<button type="button" class="mz-pagina">1</button><button type="button" class="mz-pagina">2</button><button type="button" class="mz-pagina is-atual" aria-current="page">3</button><button type="button" class="mz-pagina">4</button><span class="mz-pagina mz-pagina--pulo">…</span><button type="button" class="mz-pagina">12</button>${botao('secundario', '', { cls: 'mz-botao--icone mz-botao--p', icone: K.direita, extra: ' aria-label="Próxima página"' })}</nav></div>`,
      guia: `Paginação divide uma lista longa em páginas numeradas.

**Você entrega:** o total de linhas e quantas cabem por página.

**Regras**
- Lista que pode passar de mil linhas nasce com páginas numeradas, nunca com rolagem sem fim.
- À esquerda fica o trecho que a pessoa está vendo: "linhas 41 a 60 de 240".
- A página atual fica em \`tinta\`.
- Trocar de página mantém busca e filtro, e a lista não pula de lugar: o segundo clique em "próxima" não pode cair numa linha.`,
    },
    {
      nome: 'Esqueleto', grupo: 'Dados', altura: 250, fundo: 'var(--mz-nevoa)',
      corpo: `<div class="mz-tabela"><table><thead><tr><th>titular</th><th>hora</th><th>pessoas</th><th>mesa</th><th>unidade</th><th>estado</th></tr></thead><tbody>${[150, 120, 170].map((w) => `<tr><td><span class="mz-osso" style="width:${w}px"></span></td><td><span class="mz-osso" style="width:48px"></span></td><td><span class="mz-osso" style="width:20px"></span></td><td><span class="mz-osso" style="width:56px"></span></td><td><span class="mz-osso" style="width:80px"></span></td><td><span class="mz-osso mz-osso--selo"></span></td></tr>`).join('')}</tbody></table></div>`,
      guia: `Esqueleto ocupa o lugar do conteúdo enquanto ele carrega, com o mesmo desenho.

**Você entrega:** nada. Cada peça de dado já sabe desenhar o próprio esqueleto.

**Regras**
- Só aparece se a espera passar de 150 ms.
- Tem a forma real do que vem: as mesmas colunas, a mesma altura de linha, o selo no lugar do selo.
- A tela anterior não some: "Atualizar" troca só os dados e mantém filtro e aba.
- Quando o conteúdo chega, a tela não pula.`,
    },
    {
      nome: 'Abas', grupo: 'Navegação', altura: 130,
      corpo: `<div class="mz-abas" role="tablist" aria-label="Período">${[['Hoje', 7, true], ['Amanhã', 12], ['Esta semana', 48], ['Canceladas', 3]].map(([n, c, a]) => `<button type="button" role="tab" aria-selected="${!!a}" class="mz-aba${a ? ' is-atual' : ''}">${n}<span class="mz-filtro__conta">${c}</span></button>`).join('')}</div>`,
      guia: `Abas trocam entre visões da mesma tela.

**Você entrega:** de 2 a 6 abas com nome curto e, se fizer sentido, a contagem.

**Regras**
- A aba atual tem o texto em \`tinta\` e uma linha grossa embaixo.
- Abas trocam a visão inteira. Para recortar uma lista, use o Filtro.
- Trocar de aba não recarrega a página e a busca continua valendo.
- No celular, as abas rolam para o lado dentro da própria faixa.`,
    },
    {
      nome: 'BarraTopo', grupo: 'Navegação', altura: 110, fundo: 'var(--mz-nevoa)', semPadding: true,
      corpo: `<header class="mz-topo"><span class="mz-topo__marca"></span><strong>Sua Empresa</strong><nav class="mz-topo__links" aria-label="Principal"><a href="#" class="is-atual" aria-current="page">Reservas</a><a href="#">Mesas</a><a href="#">Clientes</a><a href="#">Relatórios</a></nav><span class="mz-topo__fim">${botao('quieto', '', { cls: 'mz-botao--icone', icone: I.lupa, extra: ' aria-label="Buscar"' })}<span class="mz-avatar" aria-label="Conta de Helena Prado">HP</span></span></header>`,
      guia: `Barra do topo diz em que produto a pessoa está e leva às áreas principais.

**Você entrega:** o símbolo e o nome do produto, de 3 a 5 áreas e as ações da conta.

**Regras**
- Fundo em \`papel\`, sem borda e sem sombra, sobre a página em \`nevoa\`.
- O símbolo é o do aluno. O do Marco Zero não aparece no produto dele.
- A área atual tem o texto em \`tinta\` e uma linha embaixo.
- Com mais de 5 áreas, a navegação vai para o menu lateral.
- No celular, as áreas descem para a barra de baixo.`,
    },
    {
      nome: 'MenuLateral', grupo: 'Navegação', altura: 360, fundo: 'var(--mz-nevoa)',
      corpo: `<nav class="mz-lateral" aria-label="Áreas"><span class="mz-etiqueta">operação</span>${lateral(K.casa, 'Início')}${lateral(K.agenda, 'Reservas', '7', true)}${lateral(K.mesas, 'Mesas')}${lateral(K.pessoas, 'Clientes', '1.204')}<span class="mz-etiqueta">gestão</span>${lateral(K.grafico, 'Relatórios')}</nav>`,
      guia: `Menu lateral lista as áreas do sistema quando elas passam de 5.

**Você entrega:** as áreas com ícone e nome, agrupadas pelo que a pessoa faz.

**Regras**
- A área atual fica em \`azul-claro\`, com o ícone em \`azul-forte\`.
- Cada grupo tem um título na letra de máquina.
- Contagem ao lado só quando pede ação ou orienta, e vai na letra de máquina.
- No celular, o menu vira a barra de baixo com as 4 áreas mais usadas.`,
    },
    {
      nome: 'BarraInferior', grupo: 'Navegação', altura: 130, fundo: 'var(--mz-nevoa)', extra: '.w390 { width: 390px; max-width: 100%; }',
      corpo: `<nav class="mz-inferior w390" aria-label="Áreas">${inferior(K.agenda, 'Reservas', true)}${inferior(K.mesas, 'Mesas')}${inferior(K.pessoas, 'Clientes')}${inferior(K.grafico, 'Relatórios')}</nav>`,
      guia: `Barra de baixo é a navegação do celular, ao alcance do polegar.

**Você entrega:** de 3 a 5 áreas, com ícone e uma palavra cada.

**Regras**
- A área atual tem o ícone numa pílula em \`tinta\`.
- Cada item tem pelo menos 44 px de toque e o rótulo sempre escrito.
- Fica fixa embaixo e respeita a área segura do aparelho.
- A ação principal da tela fica logo acima dela, nunca escondida atrás.`,
    },
    {
      nome: 'Dica', grupo: 'Retorno', altura: 150,
      corpo: `<div class="fila" style="padding:44px 0 0 96px;gap:20px 140px"><div class="mz-dica-ancora">${botao('secundario', '', { cls: 'mz-botao--icone is-hover', icone: K.enviar, extra: ' aria-label="Reenviar o aviso"' })}<span class="mz-dica" role="tooltip">Reenviar o aviso por WhatsApp</span></div><div class="mz-dica-ancora">${botao('principal', 'Criar reserva', { cls: 'is-desabilitado', extra: ' disabled' })}<span class="mz-dica" role="tooltip">Falta o nome do titular</span></div></div>`,
      guia: `Dica explica um controle quando o mouse para em cima ou o foco chega nele.

**Você entrega:** uma frase curta.

**Regras**
- Todo botão só com ícone tem dica com o nome da ação.
- Botão desabilitado usa a dica para dizer o que falta.
- Nada essencial mora só na dica: no celular não existe mouse parado.
- Aparece depois de meio segundo e some ao sair.`,
    },
  ];

  const telaCelular = `<!-- @dsCard group="Telas" height=820 width=390 -->
<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Source+Code+Pro:wght@400;500;600&family=Source+Sans+3:wght@400;600;700;900&display=swap">
<style>
  body { margin: 0; }
  .cel { position: relative; width: 390px; height: 820px; overflow: hidden; display: flex; flex-direction: column; }
  .cel-topo { display: flex; align-items: center; gap: 10px; height: 52px; padding: 0 16px; background: var(--mz-papel); }
  .cel-miolo { flex: 1; overflow: hidden; padding: 20px 16px 0; display: flex; flex-direction: column; gap: 14px; }
  .cel-resumo { margin: 6px 0 0; color: var(--mz-suave); }
  .cel-filtro { overflow: hidden; }
  .cel-acao { padding: 12px 16px; background: linear-gradient(to top, var(--mz-nevoa) 70%, transparent); margin-top: -64px; position: relative; }
  .cel-acao .mz-botao { width: 100%; }
</style>
</head>
<body>
<div class="mz mz-mesa cel">
  <header class="cel-topo"><span class="mz-topo__marca"></span><strong>Sua Empresa</strong><span class="mz-topo__fim">${botao('quieto', '', { cls: 'mz-botao--icone', icone: I.lupa, extra: ' aria-label="Buscar"' })}</span></header>
  <main class="cel-miolo">
    <div><h1 class="mz-titulo-tela" style="font-size:28px;line-height:32px">Reservas de hoje.</h1><p class="cel-resumo"><span class="mz-marca-texto">6 reservas</span> com 32 pessoas. 2 já chegaram.</p></div>
    <div class="cel-filtro"><div class="mz-filtro" role="radiogroup" aria-label="Estado"><button type="button" role="radio" aria-checked="true" class="mz-filtro__item">Todas<span class="mz-filtro__conta">7</span></button><button type="button" role="radio" aria-checked="false" class="mz-filtro__item">Aguardando<span class="mz-filtro__conta">4</span></button><button type="button" role="radio" aria-checked="false" class="mz-filtro__item">Chegou<span class="mz-filtro__conta">2</span></button></div></div>
    <div class="mz-tabela"><table><tbody>${cartaoLista('18:30', 'Ana Souza', '', 'aguardando', 4, '12', 'Centro', true)}${cartaoLista('19:00', 'Carla Mendes', '', 'aguardando', 8, '21 e 22', 'Centro', true)}${cartaoLista('19:00', 'Bruno Lima', 'positivo', 'chegou', 2, '5', 'Lago', false)}</tbody></table></div>
  </main>
  <div class="cel-acao">${botao('criar', 'Nova reserva', { cls: 'mz-botao--g', icone: I.mais })}</div>
  <nav class="mz-inferior" aria-label="Áreas">${inferior(K.agenda, 'Reservas', true)}${inferior(K.mesas, 'Mesas')}${inferior(K.pessoas, 'Clientes')}${inferior(K.grafico, 'Relatórios')}</nav>
</div>
</body>
</html>
`;
  const guiaCelular = `A tela de prova no celular: a mesma lista de reservas em 390 px.

**O que muda do computador**
- A tabela vira lista de cartões, com a hora pintada pelo estado.
- A ação de criar desce para a base da tela, na largura toda, logo acima da barra de baixo.
- A navegação sai do topo e vai para a barra de baixo.
- O filtro rola para o lado dentro da própria faixa.

**Regras de composição**
- A ação principal fica ao alcance do polegar e continua visível com a lista cheia.
- Todo toque tem pelo menos 44 px.
- Nada crítico depende de mouse parado em cima.
- A página nunca rola para o lado.
`;
  return { PECAS, telaCelular, guiaCelular };
}

export const CSS_MAIS = `
/* ── Menu ── */
.mz-lista__sep { height: 1px; margin: 4px 6px; background: var(--mz-linha); list-style: none; }
.mz-item { justify-content: flex-start; }
.mz-item__texto { flex: 1; }
.mz-item > svg { margin-left: auto; }
.mz-item .mz-item__icone { display: grid; place-items: center; }
.mz-item .mz-item__icone svg { width: 16px; height: 16px; color: var(--mz-suave); opacity: 1; }
.mz-item--perigo { color: var(--mz-perigo); }
.mz-item--perigo .mz-item__icone svg { color: var(--mz-perigo); }
.mz-item--perigo:is(:hover, [data-hovered], [data-focused], .is-hover) { background: var(--mz-perigo-claro); }

/* ── Calendário ── */
.mz-calendario { width: 100%; max-width: 320px; margin-top: 6px; padding: 12px; background: var(--mz-papel); border-radius: var(--mz-raio-m); box-shadow: var(--mz-sombra-2); animation: mz-desce var(--mz-d2) var(--mz-sai) both; }
.mz-calendario__topo { display: flex; align-items: center; justify-content: space-between; padding: 0 2px 8px 8px; font: 700 16px/24px var(--mz-sans); }
.mz-calendario__topo > span { display: flex; gap: 2px; }
.mz-calendario__grade { display: grid; grid-template-columns: repeat(7, 1fr); gap: 2px; }
.mz-calendario__semana { display: grid; place-items: center; height: 28px; font: 500 13px/16px var(--mz-mono); color: var(--mz-suave); }
.mz-dia { display: grid; place-items: center; height: 38px; padding: 0; border: 1px solid transparent; border-radius: var(--mz-raio-p); background: transparent; color: var(--mz-tinta); font: 500 15px/20px var(--mz-mono); font-variant-numeric: tabular-nums; cursor: pointer; transition: background-color var(--mz-d1) linear; }
.mz-dia:is(:hover, [data-hovered], .is-hover) { background: var(--mz-nevoa); }
.mz-dia.is-hoje { border-color: var(--mz-borda); }
.mz-dia:is([aria-pressed="true"], [data-selected], .is-escolhido) { background: var(--mz-tinta); color: var(--mz-papel); border-color: var(--mz-tinta); }
.mz-dia--fora { color: var(--mz-fraca); cursor: default; }
.mz-dia:is(:focus-visible, [data-focus-visible]) { outline: 2px solid var(--mz-azul); outline-offset: 2px; }

/* ── Envio de arquivo ── */
.mz-envio { display: flex; flex-direction: column; align-items: center; gap: 8px; padding: 24px 16px; text-align: center; background: var(--mz-papel); border: 1.5px dashed var(--mz-borda); border-radius: var(--mz-raio-g); transition: border-color var(--mz-d1) linear, background-color var(--mz-d1) linear; }
.mz-envio__icone { display: grid; place-items: center; width: 44px; height: 44px; border-radius: var(--mz-raio-m); background: var(--mz-nevoa); color: var(--mz-suave); }
.mz-envio__icone svg { width: 22px; height: 22px; }
.mz-envio .mz-apoio { display: flex; align-items: center; gap: 8px; }
.mz-envio:is(.is-sobre, [data-drop-target]) { border-style: solid; border-color: var(--mz-azul); background: var(--mz-azul-claro); }
.mz-envio:is(.is-sobre, [data-drop-target]) .mz-envio__icone { background: var(--mz-papel); color: var(--mz-azul-forte); }
.mz-arquivo { display: flex; align-items: center; gap: 12px; padding: 10px 8px 10px 12px; background: var(--mz-papel); border: 1px solid var(--mz-linha); border-radius: var(--mz-raio-m); }
.mz-arquivo__meio { flex: 1; min-width: 0; display: flex; flex-direction: column; gap: 4px; }
.mz-arquivo__meio strong { font: 600 15px/20px var(--mz-sans); white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.mz-bloco__icone--feito { background: var(--mz-destaque-claro); color: var(--mz-destaque-forte); }

/* ── Progresso e etapas ── */
.mz-progresso { display: block; height: 8px; border-radius: 4px; background: var(--mz-nevoa-forte); overflow: hidden; }
.mz-progresso__cheio { display: block; height: 100%; border-radius: 4px; background: var(--mz-destaque-forte); transition: width var(--mz-d3) var(--mz-sai); }
.mz-andamento { display: flex; flex-direction: column; gap: 8px; }
.mz-andamento__topo { display: flex; justify-content: space-between; align-items: baseline; gap: 16px; font: 600 16px/24px var(--mz-sans); }
.mz-etapas { display: flex; gap: 0; margin: 0; padding: 0; list-style: none; }
.mz-etapas li { position: relative; flex: 1; display: flex; flex-direction: column; gap: 8px; font: 600 14px/20px var(--mz-sans); color: var(--mz-suave); }
.mz-etapas li::before { content: ""; position: absolute; top: 13px; left: 28px; right: 0; height: 2px; background: var(--mz-borda); }
.mz-etapas li:last-child::before { display: none; }
.mz-etapas li.is-feita::before { background: var(--mz-destaque-forte); }
.mz-etapas__ponto { position: relative; display: grid; place-items: center; width: 28px; height: 28px; border-radius: 50%; border: 1.5px solid var(--mz-borda); background: var(--mz-papel); font: 600 13px/16px var(--mz-mono); color: var(--mz-suave); }
.mz-etapas__ponto svg { width: 14px; height: 14px; }
.mz-etapas li.is-feita { color: var(--mz-tinta); }
.mz-etapas li.is-feita .mz-etapas__ponto { background: var(--mz-destaque-forte); border-color: var(--mz-destaque-forte); color: #ffffff; }
.mz-etapas li.is-atual { color: var(--mz-tinta); }
.mz-etapas li.is-atual .mz-etapas__ponto { background: var(--mz-tinta); border-color: var(--mz-tinta); color: var(--mz-papel); }

/* ── Caixa de marcar ── */
.mz-marcar { display: inline-flex; align-items: center; gap: 10px; min-height: 40px; font: 400 16px/24px var(--mz-sans); color: var(--mz-tinta); cursor: pointer; }
.mz-marcar input { position: absolute; opacity: 0; width: 1px; height: 1px; }
.mz-marcar__caixa { flex: none; display: grid; place-items: center; width: 20px; height: 20px; border: 1.5px solid var(--mz-borda); border-radius: 6px; background: var(--mz-papel); color: transparent; transition: background-color var(--mz-d1) linear, border-color var(--mz-d1) linear; }
.mz-marcar__caixa svg { width: 14px; height: 14px; stroke-width: 3; }
.mz-marcar:hover .mz-marcar__caixa { border-color: var(--mz-tinta); }
.mz-marcar input:checked + .mz-marcar__caixa { background: var(--mz-tinta); border-color: var(--mz-tinta); color: var(--mz-papel); }
.mz-marcar.is-parte .mz-marcar__caixa { background: var(--mz-tinta); border-color: var(--mz-tinta); background-image: linear-gradient(var(--mz-papel) 0 0); background-size: 10px 2px; background-position: center; background-repeat: no-repeat; }
.mz-marcar input:focus-visible + .mz-marcar__caixa { outline: 2px solid var(--mz-azul); outline-offset: 2px; }
.mz-marcar--desabilitada { color: var(--mz-suave); cursor: not-allowed; }
.mz-marcar--desabilitada .mz-marcar__caixa { background: var(--mz-nevoa-forte); border-color: var(--mz-linha); }

/* ── Opções ── */
.mz-opcoes { display: flex; flex-direction: column; gap: 8px; }
.mz-opcao { display: flex; align-items: center; gap: 12px; min-height: 60px; padding: 10px 14px; background: var(--mz-papel); border: 1px solid var(--mz-borda); border-radius: var(--mz-raio-m); cursor: pointer; transition: border-color var(--mz-d1) linear, box-shadow var(--mz-d1) linear; }
.mz-opcao input { position: absolute; opacity: 0; width: 1px; height: 1px; }
.mz-opcao__bola { flex: none; width: 20px; height: 20px; border-radius: 50%; border: 1.5px solid var(--mz-borda); background: var(--mz-papel); transition: border-width var(--mz-d1) var(--mz-sai), border-color var(--mz-d1) linear; }
.mz-opcao__texto { display: flex; flex-direction: column; }
.mz-opcao__texto strong { font: 600 16px/22px var(--mz-sans); }
.mz-opcao__texto span { font: 400 14px/20px var(--mz-sans); color: var(--mz-suave); }
.mz-opcao:hover { border-color: var(--mz-tinta); }
.mz-opcao:has(input:checked) { border-color: var(--mz-tinta); box-shadow: inset 0 0 0 1px var(--mz-tinta); }
.mz-opcao:has(input:checked) .mz-opcao__bola { border-width: 6px; border-color: var(--mz-tinta); }
.mz-opcao:has(input:focus-visible) { border-color: var(--mz-azul); box-shadow: inset 0 0 0 1px var(--mz-azul), 0 0 0 4px var(--mz-azul-claro); }

/* ── Área de texto e fichas ── */
.mz-bloco--alto { align-items: flex-start; }
.mz-bloco--alto .mz-bloco__icone { margin-top: 2px; }
.mz-bloco__texto { height: auto; min-height: 72px; max-height: 200px; resize: none; field-sizing: content; font: 400 16px/24px var(--mz-sans); }
.mz-bloco__ajuda { justify-content: space-between; }
.mz-fichas { display: flex; flex-wrap: wrap; align-items: center; gap: 6px; padding-top: 4px; }
.mz-ficha { display: inline-flex; align-items: center; gap: 2px; height: 30px; padding: 0 2px 0 10px; border-radius: var(--mz-raio-p); background: var(--mz-nevoa-forte); font: 600 15px/20px var(--mz-mono); font-variant-numeric: tabular-nums; animation: mz-pulsa var(--mz-d2) var(--mz-sai); }
.mz-ficha button { display: grid; place-items: center; width: 26px; height: 26px; padding: 0; border: 0; border-radius: 6px; background: transparent; color: var(--mz-suave); cursor: pointer; }
.mz-ficha button:hover { background: var(--mz-papel); color: var(--mz-tinta); }
.mz-ficha svg { width: 14px; height: 14px; }
.mz-fichas__entrada { flex: 1 1 96px; width: auto; height: 30px; font: 400 16px/24px var(--mz-sans); }

/* ── Comando ── */
.mz-passos { display: flex; flex-direction: column; gap: 6px; margin: 12px 0 0; padding: 0 0 0 18px; list-style: none; font: 500 15px/22px var(--mz-mono); color: var(--mz-suave); }
.mz-passos li { display: flex; align-items: center; gap: 10px; }
.mz-passos li.is-feito::before { content: ""; width: 6px; height: 6px; border-radius: 50%; background: var(--mz-borda); margin: 0 4px; }
.mz-passos li.is-pronto { color: var(--mz-tinta); font-weight: 600; }
.mz-faisca { width: 14px; height: 14px; fill: var(--mz-lima); stroke: var(--mz-tinta); stroke-width: 1.2; stroke-linejoin: round; }

/* ── Cartão de número ── */
.mz-cartoes { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 12px; }
.mz-cartao { display: flex; flex-direction: column; gap: 4px; padding: 18px 20px 20px; background: var(--mz-papel); border-radius: var(--mz-raio-g); }
.mz-cartao__rotulo { font: 500 13px/16px var(--mz-mono); color: var(--mz-suave); }
.mz-cartao__numero { display: flex; align-items: baseline; gap: 8px; font: 900 44px/48px var(--mz-sans); letter-spacing: -0.02em; font-variant-numeric: tabular-nums; }
.mz-cartao__numero small { font: 600 16px/24px var(--mz-sans); letter-spacing: 0; color: var(--mz-suave); }
.mz-cartao__nota { font: 400 14px/20px var(--mz-sans); color: var(--mz-suave); }
.mz-cartao--destaque { background: var(--mz-destaque-claro); }
.mz-cartao--destaque .mz-cartao__rotulo, .mz-cartao--destaque .mz-cartao__nota { color: var(--mz-destaque-forte); }
.mz-cartao--tinta { background: var(--mz-tinta); color: var(--mz-papel); }
.mz-cartao--tinta .mz-cartao__rotulo, .mz-cartao--tinta .mz-cartao__nota, .mz-cartao--tinta .mz-cartao__numero small { color: #c9c9c9; }

/* ── Gráfico de barras contra a meta ── */
.mz-grafico { display: flex; flex-direction: column; gap: 4px; padding: 20px; background: var(--mz-papel); border-radius: var(--mz-raio-g); }
.mz-barras { position: relative; display: flex; flex-direction: column; gap: 10px; margin-top: 28px; }
.mz-barra { display: grid; grid-template-columns: 36px 1fr 32px 76px; align-items: center; gap: 10px; }
.mz-barra__dia { font: 500 13px/16px var(--mz-mono); color: var(--mz-suave); }
.mz-barra__trilho { height: 20px; border-radius: 5px; background: var(--mz-nevoa); overflow: hidden; }
.mz-barra__cheio { display: block; height: 100%; border-radius: 5px; background: var(--mz-tinta); transition: width var(--mz-d3) var(--mz-sai); }
.mz-barra--bateu .mz-barra__cheio { background: var(--mz-destaque-forte); }
.mz-barra__valor { font: 600 15px/20px var(--mz-mono); font-variant-numeric: tabular-nums; text-align: right; }
.mz-barra__nota { font: 500 13px/16px var(--mz-mono); color: var(--mz-suave); }
.mz-barra--bateu .mz-barra__nota { color: var(--mz-destaque-forte); }
.mz-barras__meta { position: absolute; top: -22px; bottom: -4px; left: 46px; right: 128px; pointer-events: none; }
.mz-barras__meta::before { content: ""; position: absolute; top: 18px; bottom: 0; left: var(--meta); border-left: 2px dashed var(--mz-azul); }
.mz-barras__meta span { position: absolute; top: 0; left: var(--meta); transform: translateX(-50%); font: 600 13px/16px var(--mz-mono); color: var(--mz-azul-forte); white-space: nowrap; }

/* ── Paginação ── */
.mz-paginas { display: flex; align-items: center; justify-content: space-between; gap: 16px; flex-wrap: wrap; }
.mz-paginas nav { display: flex; align-items: center; gap: 4px; }
.mz-pagina { display: grid; place-items: center; min-width: 32px; height: 32px; padding: 0 6px; border: 0; border-radius: var(--mz-raio-p); background: transparent; color: var(--mz-tinta); font: 500 15px/20px var(--mz-mono); font-variant-numeric: tabular-nums; cursor: pointer; transition: background-color var(--mz-d1) linear; }
.mz-pagina:is(:hover, [data-hovered]) { background: var(--mz-nevoa-forte); }
.mz-pagina.is-atual { background: var(--mz-tinta); color: var(--mz-papel); }
.mz-pagina--pulo { color: var(--mz-suave); cursor: default; }
.mz-pagina:is(:focus-visible, [data-focus-visible]) { outline: 2px solid var(--mz-azul); outline-offset: 2px; }

/* ── Esqueleto ── */
.mz-osso { display: block; height: 14px; border-radius: 4px; background: linear-gradient(90deg, var(--mz-nevoa-forte) 0%, var(--mz-nevoa) 50%, var(--mz-nevoa-forte) 100%); background-size: 200% 100%; animation: mz-brilha 1400ms linear infinite; }
.mz-osso--selo { width: 96px; height: 24px; border-radius: var(--mz-raio-p); }
@keyframes mz-brilha { from { background-position: 100% 0; } to { background-position: -100% 0; } }

/* ── Abas ── */
.mz-abas { display: flex; gap: 4px; border-bottom: 1px solid var(--mz-linha); overflow-x: auto; }
.mz-aba { display: inline-flex; align-items: center; gap: 8px; min-height: 44px; padding: 0 14px; margin-bottom: -1px; border: 0; border-bottom: 3px solid transparent; background: transparent; color: var(--mz-suave); font: 600 16px/24px var(--mz-sans); white-space: nowrap; cursor: pointer; transition: color var(--mz-d1) linear, border-color var(--mz-d2) var(--mz-sai); }
.mz-aba:is(:hover, [data-hovered]) { color: var(--mz-tinta); }
.mz-aba:is([aria-selected="true"], [data-selected], .is-atual) { color: var(--mz-tinta); border-bottom-color: var(--mz-tinta); }
.mz-aba:is(:focus-visible, [data-focus-visible]) { outline: 2px solid var(--mz-azul); outline-offset: -2px; }

/* ── Navegação: topo, lateral e barra de baixo ── */
.mz-topo { display: flex; align-items: center; gap: 10px; height: 56px; padding: 0 24px; background: var(--mz-papel); font: 400 16px/24px var(--mz-sans); color: var(--mz-tinta); }
.mz-topo__marca { flex: none; width: 22px; height: 22px; border-radius: 6px; background: var(--mz-tinta); }
.mz-topo__links { display: flex; align-self: stretch; gap: 4px; margin-left: 24px; }
.mz-topo__links a { display: flex; align-items: center; padding: 0 12px; border-bottom: 3px solid transparent; border-top: 3px solid transparent; color: var(--mz-suave); font-weight: 600; text-decoration: none; transition: color var(--mz-d1) linear; }
.mz-topo__links a:hover { color: var(--mz-tinta); }
.mz-topo__links a.is-atual { color: var(--mz-tinta); border-bottom-color: var(--mz-tinta); }
.mz-topo__fim { display: flex; align-items: center; gap: 8px; margin-left: auto; }
.mz-avatar { display: grid; place-items: center; width: 34px; height: 34px; border-radius: 50%; background: var(--mz-nevoa-forte); color: var(--mz-tinta); font: 600 13px/16px var(--mz-mono); }
.mz-lateral { display: flex; flex-direction: column; gap: 2px; width: 240px; padding: 12px; background: var(--mz-papel); border-radius: var(--mz-raio-g); }
.mz-lateral .mz-etiqueta { padding: 12px 10px 6px; }
.mz-lateral__item { display: flex; align-items: center; gap: 12px; min-height: 40px; padding: 0 10px; border-radius: var(--mz-raio-p); color: var(--mz-tinta); font: 400 16px/24px var(--mz-sans); text-decoration: none; transition: background-color var(--mz-d1) linear; }
.mz-lateral__item svg { width: 18px; height: 18px; color: var(--mz-suave); }
.mz-lateral__item:hover { background: var(--mz-nevoa); }
.mz-lateral__item.is-atual { background: var(--mz-azul-claro); font-weight: 600; }
.mz-lateral__item.is-atual svg { color: var(--mz-azul-forte); }
.mz-lateral__conta { margin-left: auto; font: 500 13px/16px var(--mz-mono); color: var(--mz-suave); font-variant-numeric: tabular-nums; }
.mz-inferior { display: flex; background: var(--mz-papel); border-top: 1px solid var(--mz-linha); padding: 6px 4px calc(6px + env(safe-area-inset-bottom, 0px)); }
.mz-inferior__item { flex: 1; display: flex; flex-direction: column; align-items: center; gap: 2px; min-height: 52px; padding-top: 2px; color: var(--mz-suave); font: 600 13px/16px var(--mz-sans); text-decoration: none; }
.mz-inferior__icone { display: grid; place-items: center; width: 52px; height: 30px; border-radius: 15px; transition: background-color var(--mz-d2) var(--mz-sai), color var(--mz-d1) linear; }
.mz-inferior__icone svg { width: 20px; height: 20px; }
.mz-inferior__item.is-atual { color: var(--mz-tinta); }
.mz-inferior__item.is-atual .mz-inferior__icone { background: var(--mz-tinta); color: var(--mz-papel); }

/* ── Dica ── */
.mz-dica-ancora { position: relative; display: inline-flex; }
.mz-dica { position: absolute; bottom: calc(100% + 8px); left: 50%; transform: translateX(-50%); padding: 6px 10px; border-radius: var(--mz-raio-p); background: var(--mz-tinta); color: var(--mz-papel); font: 400 14px/20px var(--mz-sans); white-space: nowrap; box-shadow: var(--mz-sombra-1); animation: mz-aparece var(--mz-d1) linear both; }
.mz-dica::after { content: ""; position: absolute; top: 100%; left: 50%; width: 10px; height: 10px; background: var(--mz-tinta); transform: translate(-50%, -6px) rotate(45deg); border-radius: 2px; }
`;

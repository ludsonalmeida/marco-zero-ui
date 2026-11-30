// Gera a prévia e o guia de cada peça do Marco Zero UI a partir de uma lista só.
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { aplicar } from './blocos.mjs';
import { novas } from './mais.mjs';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), 'project', 'components');
const FONTES = 'https://fonts.googleapis.com/css2?family=Source+Code+Pro:wght@400;500;600&family=Source+Sans+3:wght@400;600;700;900&display=swap';

const ic = (d, extra = '') => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"${extra}>${d}</svg>`;
const I = {
  mais: ic('<path d="M5 12h14"/><path d="M12 5v14"/>'),
  menos: ic('<path d="M5 12h14"/>'),
  certo: ic('<path d="M20 6 9 17l-5-5"/>'),
  fechar: ic('<path d="M18 6 6 18"/><path d="m6 6 12 12"/>'),
  lupa: ic('<circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/>'),
  seta: ic('<path d="m6 9 6 6 6-6"/>'),
  alerta: ic('<circle cx="12" cy="12" r="10"/><path d="M12 8v4"/><path d="M12 16h.01"/>'),
};
const caminhos = `<svg viewBox="0 0 120 56" fill="none" aria-hidden="true"><path d="M10 28C42 28 52 8 110 8" style="stroke:var(--mz-borda)" stroke-width="1.5"/><path d="M10 28C42 28 52 48 110 48" style="stroke:var(--mz-borda)" stroke-width="1.5"/><path d="M10 28H104" style="stroke:var(--mz-destaque-forte)" stroke-width="3"/><circle cx="108" cy="28" r="6" style="fill:var(--mz-lima);stroke:var(--mz-tinta)" stroke-width="1.5"/><circle cx="10" cy="28" r="6" style="fill:var(--mz-tinta)"/></svg>`;

const pagina = (grupo, altura, corpo, { fundo = 'var(--mz-papel)', extra = '', largura = '' } = {}) =>
  `<!-- @dsCard group="${grupo}" height=${altura}${largura ? ` width=${largura}` : ''} -->
<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<link rel="stylesheet" href="${FONTES}">
<style>
  body { margin: 0; background: ${fundo}; }
  .pv { padding: 24px; display: flex; flex-direction: column; gap: 24px; }
  .fila { display: flex; flex-wrap: wrap; gap: 20px 24px; align-items: flex-start; }
  .col { display: flex; flex-direction: column; gap: 10px; align-items: flex-start; }
  .leg { font: 500 13px/16px "Source Code Pro", ui-monospace, monospace; color: #505050; }
  .w240 { width: 240px; } .w280 { width: 280px; } .w220 { width: 220px; }
  ${extra}
</style>
</head>
<body>
<div class="mz pv">
${corpo}
</div>
</body>
</html>
`;

const com = (leg, html) => `<div class="col">${html}<span class="leg">${leg}</span></div>`;
const botao = (v, texto, { cls = '', icone = '', extra = '' } = {}) => `<button type="button" class="mz-botao mz-botao--${v} ${cls}"${extra}>${icone}${texto}</button>`;
const campo = (rotulo, { valor = '', dica = '', ajuda = '', cls = '', caixa = '', marca = '', antes = '', depois = '', desab = false } = {}) =>
  `<label class="mz-campo ${cls}"><span class="mz-campo__rotulo">${rotulo}${marca ? `<span class="mz-campo__marca">${marca}</span>` : ''}</span><span class="mz-campo__caixa ${caixa}">${antes}<input class="mz-campo__entrada" value="${valor}" placeholder="${dica}"${desab ? ' disabled' : ''}>${depois}</span><span class="mz-campo__ajuda">${ajuda}</span></label>`;
const selo = (tipo, texto) => `<span class="mz-selo${tipo ? ` mz-selo--${tipo}` : ''}">${texto}</span>`;
const filtro = (escolhido, foco = '') =>
  `<div class="mz-filtro" role="radiogroup" aria-label="Estado">${[['Todas', 7], ['Aguardando', 4], ['Chegou', 2], ['Cancelada', 1]]
    .map(([n, c]) => `<button type="button" role="radio" aria-checked="${n === escolhido}" class="mz-filtro__item${n === foco ? ' is-foco' : ''}">${n}<span class="mz-filtro__conta">${c}</span></button>`)
    .join('')}</div>`;

const RESERVAS = [
  ['Ana Souza', '18:30', 4, '12', 'Centro', 'Aguardando'],
  ['Bruno Lima', '19:00', 2, '5', 'Lago', 'Chegou'],
  ['Carla Mendes', '19:00', 8, '21 e 22', 'Centro', 'Aguardando'],
  ['Diego Rocha', '19:30', 6, '9', 'Asa Norte', 'Aguardando'],
  ['Elaine Castro', '20:00', 3, '14', 'Lago', 'Cancelada'],
  ['Fábio Nunes', '20:30', 10, '30 a 32', 'Centro', 'Aguardando'],
  ['Gabriela Pires', '21:00', 2, '3', 'Asa Norte', 'Chegou'],
];
const TIPO = { Aguardando: '', Chegou: 'positivo', Cancelada: 'perigo' };
const rot = (t) => `<span class="mz-tabela__rotulo">${t.toLowerCase()}</span>`;
const linha = ([nome, hora, pessoas, mesa, unidade, estado], cls = '') =>
  `<tr class="mz-linha--${TIPO[estado] || 'neutro'}${cls ? ' ' + cls : ''}"><td class="mz-col-chave">${nome}</td><td class="mz-col-numero mz-col-marco">${rot('Hora')}${hora}</td><td class="mz-col-numero">${rot('Pessoas')}${pessoas}</td><td class="mz-col-numero">${rot('Mesa')}${mesa}</td><td>${rot('Unidade')}${unidade}</td><td class="mz-col-estado">${rot('Estado')}<span>${selo(TIPO[estado], estado.toLowerCase())}</span></td><td class="mz-col-acao">${estado === 'Aguardando' ? botao('secundario', 'Dar baixa', { cls: 'mz-botao--p', icone: I.certo }) : ''}</td></tr>`;
const tabela = (linhas, cls = []) =>
  `<div class="mz-tabela"><table><thead><tr><th>titular</th><th>hora</th><th>pessoas</th><th>mesa</th><th>unidade</th><th>estado</th><th><span style="position:absolute;clip-path:inset(50%)">ação</span></th></tr></thead><tbody>${linhas.map((l, i) => linha(l, cls[i] ?? '')).join('')}</tbody></table></div>`;
const seletor = (valor, cls = '') => `<button type="button" class="mz-seletor__botao ${cls}" aria-haspopup="listbox">${valor}${I.seta}</button>`;
const janela = `<div class="mz-janela" role="dialog" aria-label="Nova reserva">
  <div class="mz-janela__topo"><h2 class="mz-titulo-secao">Nova reserva</h2>${botao('quieto', '', { cls: 'mz-botao--icone', icone: I.fechar, extra: ' aria-label="Fechar"' })}</div>
  <div class="mz-janela__corpo">
    ${campo('Nome do titular', { valor: 'Helena Prado', marca: 'obrigatório', caixa: 'is-foco' })}
    <label class="mz-campo mz-numero"><span class="mz-campo__rotulo">Pessoas</span><span class="mz-campo__caixa"><input class="mz-campo__entrada mz-numero__valor" value="2" inputmode="numeric"><button type="button" class="mz-campo__acao" aria-label="Menos uma pessoa">${I.menos}</button><button type="button" class="mz-campo__acao" aria-label="Mais uma pessoa">${I.mais}</button></span></label>
    <div class="mz-campo"><span class="mz-campo__rotulo">Unidade</span>${seletor('Centro')}</div>
    <label class="mz-chave"><input type="checkbox" checked><span class="mz-chave__trilho"></span>Avisar o titular por WhatsApp</label>
  </div>
  <div class="mz-janela__acoes">${botao('secundario', 'Cancelar')}${botao('principal', 'Criar reserva')}</div>
</div>`;

const PECAS = [
  {
    nome: 'Botao', grupo: 'Ações', altura: 330,
    corpo: `<div class="fila">${[
      com('criar', botao('criar', 'Nova reserva', { icone: I.mais })),
      com('principal', botao('principal', 'Criar reserva')),
      com('secundário', botao('secundario', 'Cancelar')),
      com('quieto', botao('quieto', 'Limpar filtros')),
      com('perigo', botao('perigo', 'Apagar reserva')),
    ].join('')}</div>
<div class="fila">${[
      com('repouso', botao('principal', 'Criar reserva')),
      com('mouse em cima', botao('principal', 'Criar reserva', { cls: 'is-hover' })),
      com('foco no teclado', botao('principal', 'Criar reserva', { cls: 'is-foco' })),
      com('pressionado', botao('principal', 'Criar reserva', { cls: 'is-pressionado' })),
      com('carregando', botao('principal', 'Criando', { icone: '<span class="mz-giro"></span>' })),
      com('desabilitado', botao('principal', 'Criar reserva', { cls: 'is-desabilitado', extra: ' disabled' })),
    ].join('')}</div>
<div class="fila" style="align-items:flex-end">${[
      com('pequeno, 32 px', botao('secundario', 'Dar baixa', { cls: 'mz-botao--p', icone: I.certo })),
      com('médio, 40 px', botao('secundario', 'Dar baixa', { icone: I.certo })),
      com('grande, 48 px', botao('criar', 'Nova reserva', { cls: 'mz-botao--g', icone: I.mais })),
    ].join('')}</div>`,
    guia: `Botão dispara uma ação e diz, com verbo e objeto, o que vai acontecer.

**Você entrega:** o texto ("Criar reserva", nunca "OK"), a variante e o que acontece no clique.

**Variantes**
- \`criar\`: a ação que faz nascer algo novo na tela. Uma por tela, na cor de \`destaque\`.
- \`principal\`: confirma a tarefa da janela ou do formulário, em \`tinta\`.
- \`secundario\`: a saída segura ("Cancelar") e as ações de linha.
- \`quieto\`: ação de apoio que não disputa atenção.
- \`perigo\`: apaga ou desfaz algo que não volta. O texto leva o nome do item.

**Regras**
- Um botão \`criar\` ou \`principal\` por área. Dois juntos empatam e ninguém decide.
- Enquanto carrega, o botão gira no próprio lugar e a largura fica igual.
- Desabilitado sempre tem o motivo escrito perto.
- No celular todo botão tem 44 px de altura.
- O segundo clique não repete a ação: a trava mora no dado, não só no botão.`,
  },
  {
    nome: 'Campo', grupo: 'Entrada', altura: 280,
    corpo: `<div class="fila">${[
      `<div class="w240">${campo('Nome do titular', { dica: 'Como está no documento', marca: 'obrigatório', ajuda: 'Aparece na lista da recepção.' })}</div>`,
      `<div class="w240">${campo('Nome do titular', { valor: 'Helena Prado', marca: 'obrigatório', caixa: 'is-foco', ajuda: 'Aparece na lista da recepção.' })}</div>`,
      `<div class="w240">${campo('Telefone', { valor: '61 9999', cls: 'mz-campo--erro', ajuda: `${I.alerta}Faltam números. Use DDD e 9 dígitos.` })}</div>`,
      `<div class="w240">${campo('Código da reserva', { valor: 'R-2041', cls: 'mz-campo--desabilitado', desab: true, ajuda: 'Gerado pelo sistema.' })}</div>`,
    ].join('')}</div>`,
    guia: `Campo recebe um texto curto, com o rótulo sempre visível em cima.

**Você entrega:** o rótulo, se é obrigatório ou opcional, o texto de ajuda e a regra de erro.

**Regras**
- O rótulo nunca some. Texto de dica dentro do campo é exemplo, não rótulo.
- A linha de ajuda tem altura reservada: o erro aparece ali e o botão embaixo não pula.
- O erro diz o que houve e como resolver, com ícone, e o valor digitado fica no campo.
- No foco, a borda vira \`azul\` com um halo claro em volta.
- No celular a letra do campo tem 16 px, para a tela não dar zoom sozinha.`,
  },
  {
    nome: 'Busca', grupo: 'Entrada', altura: 144,
    corpo: `<div class="fila">${[
      `<div class="w280">${campo('Buscar por nome', { dica: 'Nome do titular', antes: I.lupa })}</div>`,
      `<div class="w280">${campo('Buscar por nome', { valor: 'carla', antes: I.lupa, caixa: 'is-foco', depois: `<button type="button" class="mz-campo__acao" aria-label="Limpar busca">${I.fechar}</button>` })}</div>`,
    ].join('')}</div>`,
    guia: `Busca filtra a lista enquanto a pessoa digita.

**Você entrega:** o rótulo dizendo no que a busca procura ("Buscar por nome") e a lista que ela filtra.

**Regras**
- Filtra a cada letra, sem botão de enviar.
- O X de limpar só aparece quando há texto, e devolve a lista inteira.
- Sem resultado, a lista mostra o estado vazio com a ação de limpar.
- A busca ignora acento e maiúscula.`,
  },
  {
    nome: 'Seletor', grupo: 'Entrada', altura: 290,
    corpo: `<div class="fila">${[
      `<div class="w220"><div class="mz-campo"><span class="mz-campo__rotulo">Unidade</span>${seletor('Todas')}</div></div>`,
      `<div class="w220"><div class="mz-campo"><span class="mz-campo__rotulo">Unidade</span>${seletor('Todas', 'is-aberto is-foco')}<ul class="mz-lista" role="listbox" aria-label="Unidade"><li class="mz-item is-escolhido" role="option" aria-selected="true">Todas${I.certo}</li><li class="mz-item" role="option">Centro${I.certo}</li><li class="mz-item is-hover" role="option">Lago${I.certo}</li><li class="mz-item" role="option">Asa Norte${I.certo}</li></ul></div></div>`,
    ].join('')}</div>`,
    guia: `Seletor escolhe uma opção de uma lista que abre embaixo dele.

**Você entrega:** o rótulo, as opções na ordem em que a pessoa procura e a opção inicial.

**Regras**
- Use com 4 opções ou mais. Com 2 ou 3 que cabem na tela, use o Filtro.
- A lista nasce do botão e a seta gira.
- A opção escolhida fica em \`azul-claro\` com a marca em \`azul\`.
- Funciona no teclado: setas andam, Enter escolhe, Esc fecha, e digitar uma letra pula para a opção.`,
  },
  {
    nome: 'Filtro', grupo: 'Entrada', altura: 150,
    corpo: `<div class="fila">${com('escolhido: todas', filtro('Todas'))}${com('escolhido: chegou, com foco em aguardando', filtro('Chegou', 'Aguardando'))}</div>`,
    guia: `Filtro troca o recorte da lista entre poucas opções que ficam à vista.

**Você entrega:** de 2 a 5 opções com nome curto e, se fizer sentido, a contagem de cada uma.

**Regras**
- A opção escolhida fica em \`tinta\`, com texto em \`papel\`.
- A contagem vai na letra de máquina e muda junto com a lista.
- Trocar de opção nunca recarrega a página nem apaga a busca.
- Com mais de 5 opções, use o Seletor.`,
  },
  {
    nome: 'CampoNumero', grupo: 'Entrada', altura: 144,
    corpo: `<div class="fila"><div class="w220"><label class="mz-campo mz-numero"><span class="mz-campo__rotulo">Pessoas</span><span class="mz-campo__caixa"><input class="mz-campo__entrada mz-numero__valor" value="2" inputmode="numeric"><button type="button" class="mz-campo__acao" aria-label="Menos uma pessoa">${I.menos}</button><button type="button" class="mz-campo__acao" aria-label="Mais uma pessoa">${I.mais}</button></span><span class="mz-campo__ajuda">De 1 a 40.</span></label></div><div class="w220"><label class="mz-campo mz-numero"><span class="mz-campo__rotulo">Pessoas</span><span class="mz-campo__caixa is-foco"><input class="mz-campo__entrada mz-numero__valor" value="12" inputmode="numeric"><button type="button" class="mz-campo__acao" aria-label="Menos uma pessoa">${I.menos}</button><button type="button" class="mz-campo__acao is-hover" aria-label="Mais uma pessoa">${I.mais}</button></span><span class="mz-campo__ajuda">De 1 a 40.</span></label></div></div>`,
    guia: `Campo de número recebe uma quantidade, digitando ou pelos botões de menos e mais.

**Você entrega:** o rótulo, o mínimo, o máximo e o passo.

**Regras**
- O número vai na letra de máquina, com algarismos de largura igual.
- Os botões param no mínimo e no máximo, e o limite fica escrito na ajuda.
- Dá para digitar direto. Valor fora do limite volta para o limite ao sair do campo.
- No celular abre o teclado numérico.
- Soma de partes aparece como total com cada parte escrita ao lado: "25 adultos e 5 crianças, 30 pessoas".`,
  },
  {
    nome: 'Chave', grupo: 'Entrada', altura: 130,
    corpo: `<div class="fila">${[
      com('desligada', `<label class="mz-chave"><input type="checkbox"><span class="mz-chave__trilho"></span>Avisar o titular por WhatsApp</label>`),
      com('ligada', `<label class="mz-chave"><input type="checkbox" checked><span class="mz-chave__trilho"></span>Avisar o titular por WhatsApp</label>`),
      com('desabilitada', `<label class="mz-chave mz-chave--desabilitada"><input type="checkbox" disabled><span class="mz-chave__trilho"></span>Avisar por e-mail</label>`),
    ].join('')}</div>`,
    guia: `Chave liga ou desliga uma opção que vale na hora.

**Você entrega:** o texto dizendo o que fica ligado ("Avisar o titular por WhatsApp") e o estado inicial.

**Regras**
- O texto é afirmativo. Ligada quer dizer sim.
- Ligada usa \`destaque-forte\` e desligada usa \`borda-campo\`. A posição da bolinha também diz o estado, não só a cor.
- Para uma escolha que só vale depois de salvar um formulário longo, prefira caixa de marcar.
- Desabilitada tem o motivo escrito perto.`,
  },
  {
    nome: 'Selo', grupo: 'Dados', altura: 110,
    corpo: `<div class="fila">${[
      com('neutro', selo('', 'aguardando')),
      com('positivo', selo('positivo', 'chegou')),
      com('perigo', selo('perigo', 'cancelada')),
      com('atenção', selo('atencao', 'atrasada')),
      com('informação', selo('info', 'criada hoje')),
    ].join('')}</div>`,
    guia: `Selo mostra o estado de um item em uma palavra.

**Você entrega:** a palavra do estado e o tipo.

**Tipos**
- \`neutro\`: ainda vai acontecer. Círculo vazado.
- \`positivo\`: aconteceu como esperado. Círculo cheio, na cor de destaque.
- \`perigo\`: cancelado ou encerrado. Vermelho, com um X.
- \`atencao\`: atrasado, pede ação agora. Laranja, com um triângulo.
- \`info\`: uma marca a mais no item. Quadrado azul.

**Regras**
- Cada tipo tem forma própria além da cor, então quem não distingue cor também lê.
- O texto vai na letra de máquina, em minúsculas, com uma ou duas palavras.
- O mesmo estado tem o mesmo nome em todas as telas.
- Numa lista, o selo fica em ponto fixo da linha, nunca depois de um texto de tamanho variável.`,
  },
  {
    nome: 'Tabela', grupo: 'Dados', altura: 860, fundo: 'var(--mz-nevoa)',
    extra: '.estreita { width: 360px; max-width: 100%; }',
    corpo: `<div class="col" style="align-items:stretch"><span class="leg">no computador</span>${tabela(RESERVAS.slice(0, 3), ['', 'is-hover', ''])}</div>
<div class="col estreita" style="align-items:stretch"><span class="leg">a mesma peça em 360 px vira lista sozinha</span>${tabela([RESERVAS[0], RESERVAS[1], RESERVAS[4]])}</div>`,
    guia: `Tabela mostra uma lista de itens em colunas e vira lista de cartões sozinha quando o espaço aperta.

**Você entrega:** as colunas (título, de onde vem o dado e o tipo) e as linhas. A primeira coluna é a que dá nome à linha.

**Tipos de coluna**
- \`chave\`: o nome do item, em peso 600.
- \`marco\`: o dado que ordena a lista, como a hora. Um por tabela.
- \`estado\`: o selo.
- \`numero\`: hora, quantidade e dinheiro na letra de máquina.
- \`acao\`: o botão da linha, encostado à direita.

**A ordem de leitura do cartão, no celular**
1. O marco, num bloco pintado pelo estado: tinta para o que ainda vai acontecer, verde para o que já foi, vermelho riscado para o cancelado.
2. O nome, em peso 700.
3. O selo, no canto direito.
4. Os outros dados numa faixa só, com o rótulo em cima de cada um.
5. A ação, na largura toda e com força de botão principal.

**Regras**
- Abaixo de 640 px de largura da própria tabela, cada linha vira um cartão. Ninguém precisa escrever uma versão para celular.
- Cada linha mostra só o que muda de um item para o outro.
- Linha nova entra piscando uma vez em \`lima\`.
- Linha escolhida fica em \`azul-claro\` com a marca em \`azul\` à esquerda.
- Lista que pode passar de mil linhas nasce com páginas numeradas.
- Sem linhas, mostra o estado vazio no lugar.`,
  },
  {
    nome: 'Vazio', grupo: 'Dados', altura: 352,
    corpo: `<div class="mz-vazio">${caminhos}<h3 class="mz-titulo-peca">Nenhuma reserva com esse filtro</h3><p class="mz-apoio">A busca por "zzz" não achou ninguém na unidade Centro.</p>${botao('secundario', 'Limpar filtros')}</div>`,
    guia: `Estado vazio explica por que não há nada na área e oferece o próximo passo.

**Você entrega:** o título dizendo o que está vazio, uma frase com o motivo e a ação para sair dali.

**Regras**
- Sempre tem uma ação: limpar o filtro ou criar o primeiro item.
- O desenho é o dos caminhos da marca: do ponto preto saem as opções e a escolhida termina em \`lima\`.
- Nunca use "Ops" nem culpe a pessoa.
- Primeira vez (ainda sem dados) e busca sem resultado têm textos diferentes.`,
  },
  {
    nome: 'Janela', grupo: 'Retorno', altura: 528, fundo: '#8b8b8b',
    extra: '.palco { display: flex; justify-content: center; }',
    corpo: `<div class="palco">${janela}</div>`,
    guia: `Janela pede uma decisão ou um formulário curto sem tirar a pessoa da tela.

**Você entrega:** o título, o conteúdo e as ações. A ação principal fica à direita.

**Regras**
- O foco fica preso dentro dela, Esc fecha e o foco volta para o botão que abriu.
- Ela nasce do botão que abriu e o fundo escurece.
- No celular vira uma folha que sobe de baixo, com os botões empilhados e 48 px de altura.
- Tarefa longa ganha página própria, não janela.
- Janela que apaga leva o nome do item no título e o foco começa na opção segura.
- Duas janelas nunca abrem juntas: a obrigatória vem primeiro.`,
  },
  {
    nome: 'Aviso', grupo: 'Retorno', altura: 210,
    corpo: `<div class="col">${[
      com('confirma e deixa desfazer', `<div class="mz-aviso" role="status"><span class="mz-aviso__texto">${I.certo}Baixa de Ana Souza feita.</span><button type="button" class="mz-aviso__acao">Desfazer</button></div>`),
      com('erro, com o que foi preservado', `<div class="mz-aviso mz-aviso--erro" role="alert"><span class="mz-aviso__texto">${I.alerta}A reserva não foi gravada. O que você digitou continua no formulário.</span><button type="button" class="mz-aviso__acao">Tentar de novo</button></div>`),
    ].join('')}</div>`,
    guia: `Aviso confirma o resultado de uma ação e some sozinho.

**Você entrega:** a frase com o resultado ("Baixa de Ana Souza feita.") e, se couber, a ação de desfazer.

**Regras**
- Aparece embaixo, subindo, e some em 5 segundos. Aviso com botão também some sozinho.
- Ação que não tem volta no servidor ganha um tempo de carência com "Desfazer".
- O erro diz o que houve, o que foi preservado e como tentar de novo. Nunca mostra código ou texto em inglês.
- Um aviso por vez. O novo substitui o anterior.
- Depois do aviso, a ação principal da tela continua visível e recebe o toque.`,
  },
];

aplicar(PECAS, { ic, I, botao, com });
const MAIS = novas({ ic, I, botao, com });
PECAS.push(...MAIS.PECAS);

for (const p of PECAS) {
  const pasta = join(RAIZ, p.nome);
  mkdirSync(pasta, { recursive: true });
  writeFileSync(join(pasta, 'preview.html'), pagina(p.grupo, p.altura, p.corpo, { fundo: p.fundo, extra: p.extra }), 'utf8');
  writeFileSync(join(pasta, 'README.md'), p.guia + '\n', 'utf8');
}

// A tela de prova: as 12 peças juntas
const tela = `<div class="mz mz-mesa tela">
  <header class="topo"><span class="marca"></span><strong>Sua Empresa</strong><span class="mz-etiqueta empurra">protótipo com dados de exemplo</span></header>
  <main class="miolo">
    <div class="cabeca">
      <div>
        <h1 class="mz-titulo-tela">Reservas de hoje.</h1>
        <p class="resumo"><span class="mz-marca-texto">6 reservas</span> com 32 pessoas. 2 já chegaram.</p>
      </div>
      ${botao('criar', 'Nova reserva', { cls: 'mz-botao--g', icone: I.mais })}
    </div>
    <div class="barra">
      <div class="w280">${campo('Buscar por nome', { dica: 'Nome do titular', antes: I.lupa }).replace('<span class="mz-campo__ajuda"></span>', '')}</div>
      <div class="w220"><div class="mz-campo"><span class="mz-campo__rotulo">Unidade</span>${seletor('Todas')}</div></div>
      <div class="empurra">${filtro('Todas')}</div>
    </div>
    ${tabela(RESERVAS, ['', '', 'is-hover'])}
  </main>
</div>`;
mkdirSync(join(RAIZ, 'TelaReservas'), { recursive: true });
writeFileSync(
  join(RAIZ, 'TelaReservas', 'preview.html'),
  `<!-- @dsCard group="Telas" height=720 width=1180 -->
<!doctype html>
<html lang="pt-BR">
<head>
<meta charset="utf-8">
<link rel="stylesheet" href="${FONTES}">
<style>
  body { margin: 0; }
  .tela { min-height: 720px; }
  .topo { display: flex; align-items: center; gap: 10px; height: 56px; padding: 0 32px; background: var(--mz-papel); }
  .marca { width: 22px; height: 22px; border-radius: 6px; background: var(--mz-tinta); }
  .empurra { margin-left: auto; }
  .miolo { max-width: 1180px; margin: 0 auto; padding: 32px; }
  .cabeca { display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; margin-bottom: 24px; }
  .resumo { margin: 8px 0 0; font: 400 16px/24px var(--mz-sans); color: var(--mz-suave); }
  .barra { display: flex; align-items: flex-end; gap: 16px; margin-bottom: 16px; }
  .w280 { width: 280px; } .w220 { width: 220px; }
</style>
</head>
<body>
${tela}
</body>
</html>
`,
  'utf8',
);
writeFileSync(
  join(RAIZ, 'TelaReservas', 'README.md'),
  `A tela de prova junta as peças numa tela de trabalho real: a lista de reservas do dia.

**O que ela mostra**
- Um título com ponto final e o número que importa marcado em \`lima\`, o único destaque da tela.
- Uma ação de criar, em \`destaque\`, no alto à direita.
- Busca, seletor e filtro numa linha só, alinhados pela base.
- A tabela em cartão de \`papel\`, sobre a mesa de pontos em \`nevoa\`.

**Regras de composição**
- Em 5 segundos dá para saber onde estou, o que importa e o que eu faço.
- Uma ação principal por tela.
- Quem usa sentado aproveita a largura. No celular a mesma tabela vira lista.
- É a mesma tela usada no comparativo das oito bibliotecas, com os mesmos dados de exemplo.
`,
  'utf8',
);
mkdirSync(join(RAIZ, 'TelaCelular'), { recursive: true });
writeFileSync(join(RAIZ, 'TelaCelular', 'preview.html'), MAIS.telaCelular, 'utf8');
writeFileSync(join(RAIZ, 'TelaCelular', 'README.md'), MAIS.guiaCelular, 'utf8');
console.log('peças:', PECAS.length, '+ 2 telas');

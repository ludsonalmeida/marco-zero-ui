// Regra de 30/11: a tela guia o olho. Cor por assunto, forma certa para cada dado e pouco texto.
const fs = require('fs');
const troca = (arq, pares) => { let s = fs.readFileSync(arq, 'utf8'); for (const [a, b] of pares) { if (!s.includes(a)) throw new Error(arq + ': falta ' + a.slice(0, 70)); s = s.split(a).join(b); } fs.writeFileSync(arq, s, 'utf8'); };

// 1. estilo: o quadrado do ícone por assunto e o cartão sem dado
const css = 'project/components/bundle.css';
if (!fs.readFileSync(css, 'utf8').includes('── Assunto ──')) troca(css, [['/* celular: todo controle', `/* ── Assunto ── a cor diz do que o bloco fala, antes de a pessoa ler */
.mz-assunto { flex: none; display: grid; place-items: center; width: 34px; height: 34px; border-radius: var(--mz-raio-p); background: var(--mz-nevoa-forte); color: var(--mz-suave); }
.mz-assunto svg { width: 18px; height: 18px; }
.mz-assunto--pessoas { background: var(--mz-azul-claro); color: var(--mz-azul-forte); }
.mz-assunto--atividade { background: var(--mz-destaque-claro); color: var(--mz-destaque-forte); }
.mz-assunto--dinheiro { background: var(--mz-tinta); color: var(--mz-papel); }
.mz-assunto--resultado { background: var(--mz-destaque); color: var(--mz-sobre-destaque); }
.mz-assunto--tempo { background: var(--mz-nevoa-forte); color: var(--mz-suave); }
.mz-cartao .mz-assunto { margin-bottom: 8px; }
.mz-cartao__nota { display: -webkit-box; -webkit-line-clamp: 2; -webkit-box-orient: vertical; overflow: hidden; }
/* sem dado recua, para o que tem valor saltar */
.mz-cartao--vazio .mz-cartao__numero { font: 600 clamp(16px, 11cqw, 20px)/34px var(--mz-sans); letter-spacing: 0; color: var(--mz-fraca); }
.mz-cartao--vazio .mz-assunto { background: var(--mz-nevoa); color: var(--mz-fraca); box-shadow: inset 0 0 0 1px var(--mz-linha); }
.mz-cartao--tinta .mz-assunto { background: rgba(255, 255, 255, 0.16); color: var(--mz-papel); }

/* celular: todo controle`]]);

// 2. livro da marca: a regra
const livro = 'project/README.md';
if (!fs.readFileSync(livro, 'utf8').includes('## A tela guia o olho')) troca(livro, [['## Cor\n', `## A tela guia o olho

Quem abre a tela não lê: bate o olho. A hierarquia vem de cor, forma e tamanho, e o texto entra por último. Se a pessoa precisa ler tudo para achar o que importa, a tela falhou.

**Três níveis, sempre diferentes entre si**
- **O que decide:** o número ou a frase da decisão. Peso 900, em \`tinta\`.
- **O nome:** o rótulo, com até três palavras. Peso 600, em \`tinta-suave\`.
- **O apoio:** uma frase, com no máximo duas linhas. Em \`tinta-fraca\`, só sobre \`papel\`.

**A cor diz o assunto antes da leitura**
- Cada bloco de informação tem uma âncora: um ícone num quadrado de 34 px.
- O quadrado muda de cor pelo assunto: pessoas em \`azul-claro\`, atividade em \`destaque-claro\`, dinheiro em \`tinta\`, resultado em \`destaque\`, tempo em \`nevoa-forte\`.
- O mesmo assunto tem a mesma cor em todas as telas do produto.
- Estado é outra conversa e usa o selo: positivo, atenção em laranja, perigo em vermelho.

**Cada tipo de dado tem a sua forma**
- Estado de um item: Selo.
- Número que resume a tela: Cartão de número.
- Quantidade contra uma meta: Barras contra a meta ou Progresso.
- Sequência de passos: Etapas.
- Vários itens com os mesmos campos: Tabela.
- Algo que vale para a área inteira: Alerta em linha.
- Texto corrido é a última escolha, nunca a primeira.

**Pouco texto é regra**
- Num bloco de informação cabem um rótulo, um valor e uma frase de apoio. Nada além disso.
- O que der para mostrar com selo, barra, ícone ou número não vira frase.
- Explicação longa vai para a Dica ou para um Recolhível.
- Título de seção tem uma linha. Parágrafo de apoio tem até duas frases.

**O que está vazio recua**
- Número sem dado fica cinza, menor e com o quadrado apagado, para o que tem valor saltar.
- Numa faixa de números, todos têm o mesmo tamanho, começam na mesma linha e nenhum passa da coluna.

**Áreas diferentes têm fundos diferentes**
- A página é \`nevoa\`, o que se lê mora em \`papel\`, e a faixa da decisão pode ser pintada pelo estado.
- Uma tela toda branca, só com texto preto, não tem hierarquia.

## Cor
`]]);

// 3. o cartão de número no documento: com ícone, assunto e o estado sem dado
troca('mais.mjs', [
  ["const cartao = (rotulo, numero, unidade, nota, cls = '') => `<div class=\"mz-cartao ${cls}\"><span class=\"mz-cartao__rotulo\">${rotulo}</span>", "const cartao = (rotulo, numero, unidade, nota, cls = '', icone = '', assunto = 'tempo') => `<div class=\"mz-cartao ${cls}\">${icone ? `<span class=\"mz-assunto mz-assunto--${assunto}\">${icone}</span>` : ''}<span class=\"mz-cartao__rotulo\">${rotulo}</span>"],
  ["corpo: `<div class=\"mz-cartoes\">${cartao('reservas de hoje', '6', '', '2 a mais que na segunda passada')}${cartao('pessoas esperadas', '32', '', 'maior mesa: 10 pessoas', 'mz-cartao--destaque')}${cartao('já chegaram', '2', 'de 6', 'próxima às 19h30', 'mz-cartao--tinta')}</div>`,",
   "corpo: `<div class=\"mz-cartoes\">${cartao('reservas de hoje', '6', '', '2 a mais que na segunda passada', '', K.agenda, 'resultado')}${cartao('pessoas esperadas', '32', '', 'maior mesa: 10 pessoas', '', K.pessoas, 'pessoas')}${cartao('já chegaram', '2', 'de 6', 'próxima às 19h30', '', K.relogio, 'atividade')}${cartao('gasto com avisos', 'R$ 12,60', '', '28 avisos por WhatsApp', '', K.enviar, 'dinheiro')}${cartao('avaliações', 'sem dado', '', 'a pesquisa sai depois das 22h', 'mz-cartao--vazio', K.nota, 'tempo')}</div>`,"],
  ["nome: 'Cartao', grupo: 'Dados', altura: 200,", "nome: 'Cartao', grupo: 'Dados', altura: 230,"],
  ["**Você entrega:** o rótulo, o número, a unidade e uma frase que diz se isso é bom ou ruim.", "**Você entrega:** o rótulo, o número, a unidade, uma frase que diz se isso é bom ou ruim, o ícone e o assunto.\n\n**Assuntos, pela cor do quadrado do ícone**\n- \`pessoas\`: gente que entra, segue, se inscreve. Azul.\n- \`atividade\`: o que as pessoas fizeram, como assistir e clicar. Verde claro.\n- \`dinheiro\`: gasto, custo, verba. Tinta.\n- \`resultado\`: o número que a tela existe para mostrar. Um por faixa, na cor de destaque.\n- \`tempo\`: data, prazo e o que é neutro. Cinza."],
  ["- Nunca use número de enfeite. Cada cartão responde uma pergunta de quem abre a tela.", "- Nunca use número de enfeite. Cada cartão responde uma pergunta de quem abre a tela.\n- Todo cartão tem o ícone no quadrado. É ele que guia o olho antes da leitura.\n- Sem dado: use \`semDado\`. O número fica cinza e menor, e o quadrado apaga.\n- O rótulo tem até três palavras e a frase de apoio até duas linhas."],
]);
console.log('regra no documento');

Você fala a tela. Ela sai pronta.

O Marco Zero UI é o conjunto de regras e peças com que o Claude monta as telas dos alunos do Marco Zero. O aluno fala o que quer, o Claude monta com estas peças, e a tela já sai bonita e certa, sem o aluno escolher cor, letra ou espaço.

## Três ideias em toda tela

- **Controle.** Quem decide a forma é a pessoa. O foco do teclado e o item selecionado aparecem sempre em `azul`, a cor de quem está no comando.
- **Inteligência artificial.** Onde a IA entra em cena aparece o `lima`: o marca-texto no número que importa, o cursor da caixa de comando, a linha que acabou de nascer.
- **Possibilidades.** O estado vazio desenha os caminhos que saem do ponto preto, e o escolhido termina em `lima`.

A tela nunca parece banco: nada de verde chapado com amarelo, cartão muito arredondado ou lista de vantagens com sinal de confirmado.

## O que o aluno troca

- **A cor de destaque.** O token `destaque` começa no verde do Marco Zero. O aluno põe a cor da marca dele e o sistema calcula `destaque-forte`, `destaque-claro` e `sobre-destaque` para a leitura continuar boa.
- **O símbolo**, no topo da tela.

O resto é a estrutura do Marco Zero e fica igual em todo produto: `tinta`, `papel`, `nevoa`, `lima`, `azul`, as duas letras, os cantos e o movimento.

## A tela guia o olho

Quem abre a tela não lê: bate o olho. A hierarquia vem de cor, forma e tamanho, e o texto entra por último. Se a pessoa precisa ler tudo para achar o que importa, a tela falhou.

**Três níveis, sempre diferentes entre si**
- **O que decide:** o número ou a frase da decisão. Peso 900, em `tinta`.
- **O nome:** o rótulo, com até três palavras. Peso 600, em `tinta-suave`.
- **O apoio:** uma frase, com no máximo duas linhas. Em `tinta-fraca`, só sobre `papel`.

**A cor diz o assunto antes da leitura**
- Cada bloco de informação tem uma âncora: um ícone num quadrado de 34 px.
- O quadrado muda de cor pelo assunto: pessoas em `azul-claro`, atividade em `destaque-claro`, dinheiro em `tinta`, resultado em `destaque`, tempo em `nevoa-forte`.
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
- A página é `nevoa`, o que se lê mora em `papel`, e a faixa da decisão pode ser pintada pelo estado.
- Uma tela toda branca, só com texto preto, não tem hierarquia.

## Cor

- Fundo sempre claro: `papel` para onde o texto mora e `nevoa` para a página, com a grade de pontos da mesa de criação.
- Texto e botão principal em `tinta`.
- `destaque` é fundo do botão de criar, um por tela, com texto em `sobre-destaque`. Nunca é cor de texto.
- Texto, ícone e marca na cor do aluno usam `destaque-forte`.
- `lima` aparece uma vez por tela, sempre com texto em `tinta`.
- `azul` é só do controle: foco e item selecionado.
- `perigo` é o vermelho do cancelado e do erro. `atencao` é o laranja do atraso, puxado para o vermelho. Os dois vêm sempre com ícone e texto. Não existe amarelo, em nenhum tom.
- Estado nunca depende só da cor: cada selo tem uma forma própria.
- Texto mantém 4,5:1 sobre o fundo dele, e borda de controle mantém 3:1.

## Letra

Duas letras: uma para falar, outra para mandar.

- **Source Sans 3** fala. Títulos em peso 900, texto em 400 e 600.
- **Source Code Pro** manda. Vai no pedido feito para a IA, nos números em coluna e nas etiquetas.
- O título da tela usa `titulo-tela`: frase curta, só a inicial maiúscula, com ponto final. "Reservas de hoje."
- Rótulo de campo usa `rotulo` e fica sempre visível em cima do campo.
- Hora, quantidade e dinheiro usam `numero`, com algarismos de largura igual.
- Selo e cabeçalho de coluna usam `etiqueta`, em minúsculas.
- Nunca título inteiro em maiúsculas, nem letra de máquina em texto corrido.
- Nenhum texto abaixo de 13 px. Campo no celular com 16 px.

## Espaço e forma

- Os espaços saem da escala `espaco-4` a `espaco-64`. O espaço dentro de um grupo é menor que o espaço entre grupos.
- Cantos: `raio-p` no selo e no item de lista, `raio-m` no botão e no campo, `raio-g` no cartão e na janela.
- Cartão não tem borda: é `papel` sobre `nevoa`. Sombra só no que flutua: `sombra-2` na lista do seletor, no aviso e na janela.
- Controle tem `altura-m` no computador e nunca menos que `altura-toque` no celular.

## Movimento

Toda ação responde na hora e nada aparece do nada.

- Controle responde em 130 ms. Entrada de lista, janela e aviso leva 250 ms. A saída é mais rápida que a entrada.
- A curva é suave na chegada e nunca quica.
- Botão afunda ao pressionar. A lista do seletor nasce do botão. A janela sobe e o fundo escurece. A linha nova pisca uma vez em `lima`. O selo que muda de estado pulsa.
- Movimento nunca atrasa o próximo clique.
- Quem desliga animação no aparelho fica com a troca de estado, sem deslocamento.

## Ícones

- Lucide, traço de 2 px, pontas redondas, 18 px dentro de botão e campo.
- Ícone sozinho sempre tem nome para leitor de tela.
- Nunca emoji no lugar de ícone.

## Como a tela fala

- Português do Brasil, com "você" e "seu". Frase afirmativa e curta.
- Botão é verbo com objeto: "Criar reserva", "Dar baixa", "Limpar filtros".
- O erro diz o que houve, o que foi preservado e como resolver.
- Horário em Brasília e dinheiro como `R$ 1.234,56`.
- Evite a palavra "coisa", "Ops", "Bem-vindo de volta" e travessão.
- Dado de exemplo é identificado como exemplo.

## Por baixo

As peças usam o React Aria, o motor gratuito de acessibilidade do Spectrum 2, e ícones Lucide. O Claude copia as peças para o projeto do aluno na hora de prototipar.

Este documento é a versão para aprovar a cara. As 30 peças aparecem aqui desenhadas, com os estados, e as duas telas de prova mostram elas juntas no computador e no celular. O código delas é o próximo passo.

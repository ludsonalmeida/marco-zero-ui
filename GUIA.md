# Guia do Marco Zero UI para o Claude

Gerado por `scripts/guia.mjs`. Leia inteiro antes de montar uma tela com o Marco Zero UI.

## Como ligar num projeto (React 19 com Vite)

O pacote vem dentro da skill do Marco Zero, em `assets/marco-zero-ui/`. Instale a partir do arquivo, com o caminho completo da skill na máquina:

```bash
npm install "CAMINHO_DA_SKILL/assets/marco-zero-ui/marco-zero-ui-0.1.0.tgz" lucide-react
```

A pasta da skill costuma ser `~/.claude/skills/marco-zero`. No Windows, escreva o caminho inteiro, como `C:/Users/SEU_USUARIO/.claude/skills/marco-zero`.

Quem recebeu só o link do GitHub instala direto dele, sem a skill:

```bash
npm install github:ludsonalmeida/marco-zero-ui lucide-react
```

Na entrada do projeto:

```tsx
import 'marco-zero-ui/estilo.css';
import { Avisos, Idioma, definirMarca } from 'marco-zero-ui';

definirMarca('#00B368'); // a cor de destaque do aluno. O sistema calcula as outras três.

createRoot(document.getElementById('root')!).render(
  <Idioma locale="pt-BR">
    <Avisos>
      <Tela />
    </Avisos>
  </Idioma>,
);
```

No `index.html`, as duas letras:

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Source+Code+Pro:wght@400;500;600&family=Source+Sans+3:wght@400;600;700;900&display=swap" />
```

A raiz da tela leva a classe `mz`. O fundo da página leva `mz mz-mesa`. Os ícones das telas vêm do `lucide-react`.

## A regra principal: a tela guia o olho

Quem abre a tela não lê, bate o olho. Antes de entregar qualquer tela, confira os seis pontos. Se um falhar, a tela não está pronta.

1. **Três níveis diferentes entre si.** O que decide (número ou frase da decisão) em peso 900 e `tinta`. O rótulo, com até três palavras, em peso 600 e `tinta-suave`. O apoio, uma frase de até duas linhas, em `tinta-fraca`.
2. **Âncora visual em todo bloco de informação.** Um ícone no quadrado colorido (`IconeDeAssunto`, ou as props `icone` e `assunto` do `Cartao`). A cor do quadrado diz o assunto: `pessoas` azul, `atividade` verde claro, `dinheiro` tinta, `resultado` na cor de destaque (um por faixa), `tempo` cinza. O mesmo assunto tem a mesma cor em todas as telas.
3. **A forma certa para cada dado.** Estado vira `Selo`. Número-resumo vira `Cartao`. Quantidade contra meta vira `BarrasMeta` ou `Progresso`. Sequência vira `Etapas`. Itens com os mesmos campos viram `Tabela`. Aviso da área inteira vira `Alerta`. Texto corrido é a última escolha.
4. **Pouco texto.** Num bloco cabem um rótulo, um valor e uma frase de apoio. O que der para mostrar com selo, barra, ícone ou número não vira frase. Explicação longa vai para a `Dica` ou para um `Recolhivel`. Título de seção tem uma linha.
5. **O que está vazio recua.** Número sem dado usa `semDado`: fica cinza e menor, para o que tem valor saltar.
6. **Áreas com fundos diferentes.** Página em `mz-mesa`, conteúdo em cartão de `papel`, faixa da decisão pintada pelo estado. Tela toda branca com texto preto não tem hierarquia.

## Regras que valem para toda tela

- Um botão `criar` por tela e um título com ponto final (`<h1 className="mz-titulo-tela">`).
- O `lima` aparece uma vez por tela: `<span className="mz-marca-texto">6 reservas</span>`.
- Em formulário, todo campo é bloco. Em barra de ferramentas, compacto.
- A trava do clique duplo mora no dado: antes de gravar, confira se já foi gravado.
- Nunca `alert`, `confirm` ou `prompt`: use Janela e Avisos.
- Eventos e estados usam os nomes do React Aria: `onPress`, `isDisabled`, `isSelected`, `value`, `onChange`.
- Blocagem dos números: numa faixa de números, todos têm o mesmo tamanho, começam na mesma linha e nenhum passa da coluna. A ênfase vem da cor, não de um tamanho que não cabe.
- Quando faltar uma peça, monte com os fundamentos (`var(--tinta)`, `var(--espaco-16)`, `var(--raio-m)`) e avise que a peça não existe.


# Ações

## Botao

```tsx
<Botao variante="criar" tamanho="g" icone={<Plus />} onPress={abrir}>Nova reserva</Botao>
<Botao variante="principal" carregando={gravando} onPress={gravar}>Criar reserva</Botao>
<Botao onPress={fechar}>Cancelar</Botao>
<Botao tamanho="p" icone={<Check />} onPress={() => darBaixa(r.id)}>Dar baixa</Botao>
<Botao soIcone icone={<Send />}>Reenviar o aviso</Botao>
```

Botão dispara uma ação e diz, com verbo e objeto, o que vai acontecer.

**Você entrega:** o texto ("Criar reserva", nunca "OK"), a variante e o que acontece no clique.

**Variantes**
- `criar`: a ação que faz nascer algo novo na tela. Uma por tela, na cor de `destaque`.
- `principal`: confirma a tarefa da janela ou do formulário, em `tinta`.
- `secundario`: a saída segura ("Cancelar") e as ações de linha.
- `quieto`: ação de apoio que não disputa atenção.
- `perigo`: apaga ou desfaz algo que não volta. O texto leva o nome do item.

**Regras**
- Um botão `criar` ou `principal` por área. Dois juntos empatam e ninguém decide.
- Enquanto carrega, o botão gira no próprio lugar e a largura fica igual.
- Desabilitado sempre tem o motivo escrito perto.
- No celular todo botão tem 44 px de altura.
- O segundo clique não repete a ação: a trava mora no dado, não só no botão.

## Menu

```tsx
<Menu rotulo="Mais ações da reserva" aoEscolher={(id) => fazer(id)} acoes={[
  { id: 'editar', texto: 'Editar reserva', icone: <Pencil /> },
  { id: 'cancelar', texto: 'Cancelar reserva', icone: <CircleX />, perigo: true },
]} />
```

Menu guarda as ações de apoio de um item atrás de um botão.

**Você entrega:** as ações, cada uma com verbo, objeto e ícone, na ordem de uso.

**Regras**
- A ação principal da linha fica fora do menu, à vista. O menu é para o resto.
- A ação que apaga ou cancela vem por último, separada por uma linha e em `perigo`.
- O botão que abre tem nome para leitor de tela ("Mais ações da reserva").
- Setas andam, Enter escolhe e Esc fecha, devolvendo o foco ao botão.
- Com uma ação só, use um botão.

# Entrada

## Campo

```tsx
<Campo rotulo="nome do titular" icone={<User />} obrigatorio dica="Como está no documento"
  ajuda="Aparece na lista da recepção." value={nome} onChange={setNome} erro={erroDoNome} />
<Campo forma="compacto" rotulo="Nome do titular" value={nome} onChange={setNome} />
```

Campo recebe um texto curto, com o rótulo sempre visível.

**Você entrega:** o rótulo, o ícone que diz o assunto, se é obrigatório ou opcional, o texto de ajuda e a regra de erro.

**Duas formas**
- `bloco`: para formulário. Tem 60 px, ícone num quadrado à esquerda, rótulo em letra de máquina dentro do bloco e o valor em peso 600.
- `compacto`: para barra de ferramentas, ao lado de busca e filtro. Tem 40 px e o rótulo em cima.

**Regras**
- Num formulário, todo campo é bloco e todos têm a mesma altura: ícone, rótulo com valor e, se houver, o controle à direita.
- O rótulo nunca some. Texto de dica dentro do campo é exemplo, não rótulo.
- A linha de ajuda tem altura reservada: o erro aparece ali e o botão embaixo não pula.
- O erro diz o que houve e como resolver, com ícone, e o valor digitado fica no campo.
- No foco, a borda vira `azul` com um halo claro, e o quadrado do ícone também fica azul.
- No celular a letra do campo tem 16 px ou mais, para a tela não dar zoom sozinha.

## Busca

```tsx
<Busca rotulo="Buscar por nome" dica="Nome do titular" value={busca} onChange={setBusca} />
```

Busca filtra a lista enquanto a pessoa digita.

**Você entrega:** o rótulo dizendo no que a busca procura ("Buscar por nome") e a lista que ela filtra.

**Regras**
- Filtra a cada letra, sem botão de enviar.
- O X de limpar só aparece quando há texto, e devolve a lista inteira.
- Sem resultado, a lista mostra o estado vazio com a ação de limpar.
- A busca ignora acento e maiúscula.

## AreaTexto

```tsx
<AreaTexto rotulo="observação" icone={<FileText />} value={obs} onChange={setObs} limite={280} ajuda="Aparece para a recepção no dia." />
```

Área de texto recebe um texto longo e cresce com ele.

**Você entrega:** o rótulo, a ajuda e o limite de caracteres, se houver.

**Regras**
- Cresce conforme a pessoa digita, até uma altura máxima, e depois rola por dentro.
- O contador aparece na letra de máquina, à direita da ajuda.
- A barra da ação principal fica fixa embaixo: texto longo nunca empurra o botão para fora da tela.
- Ao sair do campo a tela não pula.

## CampoNumero

```tsx
<CampoNumero rotulo="pessoas" icone={<Users />} unidade="pessoa" minValue={1} maxValue={40}
  value={pessoas} onChange={(v) => Number.isFinite(v) && setPessoas(v)} ajuda="De 1 a 40." />
```

Campo de número recebe uma quantidade, digitando ou pelos botões de menos e mais.

**Você entrega:** o rótulo, o mínimo, o máximo e o passo.

**Regras**
- O número vai na letra de máquina, com algarismos de largura igual.
- Os botões param no mínimo e no máximo, e o limite fica escrito na ajuda.
- Dá para digitar direto. Valor fora do limite volta para o limite ao sair do campo.
- No celular abre o teclado numérico.
- Soma de partes aparece como total com cada parte escrita ao lado: "25 adultos e 5 crianças, 30 pessoas".

## Seletor

```tsx
<Seletor rotulo="estado do país" icone={<MapPin />} valor={uf} aoMudar={setUf}
  opcoes={[{ id: 'df', texto: 'Distrito Federal' }, { id: 'go', texto: 'Goiás' }]} />
<Seletor forma="compacto" rotulo="Unidade" valor={unidade} aoMudar={setUnidade} opcoes={unidades} />
```

Seletor escolhe uma opção de uma lista que abre embaixo dele.

**Você entrega:** o rótulo, as opções na ordem em que a pessoa procura e a opção inicial.

**Regras**
- Use com 4 opções ou mais. Com 2 ou 3 que cabem na tela, use o Filtro.
- A lista nasce do botão e a seta gira.
- A opção escolhida fica em `azul-claro` com a marca em `azul`.
- Funciona no teclado: setas andam, Enter escolhe, Esc fecha, e digitar uma letra pula para a opção.
- Num formulário o seletor é um bloco: com até 3 opções elas ficam à vista dentro dele, e com 4 ou mais o bloco inteiro abre a lista.

## Filtro

```tsx
<Filtro rotulo="Estado" valor={estado} aoMudar={setEstado} opcoes={[
  { id: 'Todas', texto: 'Todas', conta: 7 }, { id: 'Aguardando', texto: 'Aguardando', conta: 4 },
]} />
<Filtro forma="bloco" rotulo="unidade" icone={<MapPin />} valor={unidade} aoMudar={setUnidade} opcoes={tresUnidades} />
```

Filtro troca o recorte da lista entre poucas opções que ficam à vista.

**Você entrega:** de 2 a 5 opções com nome curto e, se fizer sentido, a contagem de cada uma.

**Regras**
- A opção escolhida fica em `tinta`, com texto em `papel`.
- A contagem vai na letra de máquina e muda junto com a lista.
- Trocar de opção nunca recarrega a página nem apaga a busca.
- Com mais de 5 opções, use o Seletor.

## Chave

```tsx
<Chave isSelected={avisar} onChange={setAvisar}>Avisar o titular por WhatsApp</Chave>
<Chave forma="bloco" rotulo="aviso" icone={<MessageCircle />} isSelected={avisar} onChange={setAvisar}>Avisar o titular por WhatsApp</Chave>
```

Chave liga ou desliga uma opção que vale na hora.

**Você entrega:** o texto dizendo o que fica ligado ("Avisar o titular por WhatsApp") e o estado inicial.

**Regras**
- O texto é afirmativo. Ligada quer dizer sim.
- Ligada usa `destaque-forte` e desligada usa `borda-campo`. A posição da bolinha também diz o estado, não só a cor.
- Para uma escolha que só vale depois de salvar um formulário longo, prefira caixa de marcar.
- Desabilitada tem o motivo escrito perto.
- Num formulário a chave mora num bloco com ícone e texto, e o bloco inteiro liga e desliga.

## CaixaMarcar

```tsx
<CaixaMarcar isSelected={temCrianca} onChange={setTemCrianca}>Tem criança na mesa</CaixaMarcar>
```

Caixa de marcar liga uma opção que só vale depois de salvar.

**Você entrega:** o texto afirmativo da opção e o estado inicial.

**Regras**
- Marcada fica em `tinta` com o sinal em `papel`.
- Para uma opção que vale na hora, use a Chave.
- Numa lista de caixas, uma caixa "todas" no alto mostra o traço quando só parte está marcada.
- O texto também recebe o clique, não só o quadrado.

## Opcoes

```tsx
<Opcoes rotulo="Como o titular fica sabendo" valor={canal} aoMudar={setCanal} opcoes={[
  { id: 'whatsapp', titulo: 'WhatsApp', apoio: 'Chega na hora em que a reserva é criada.' },
  { id: 'email', titulo: 'E-mail', apoio: 'Vai para o endereço do cadastro.' },
]} />
```

Opções escolhe uma entre poucas alternativas que precisam de explicação.

**Você entrega:** a pergunta e de 2 a 4 alternativas, cada uma com título e uma frase.

**Regras**
- Cada alternativa é um bloco inteiro clicável. A escolhida ganha borda em `tinta` e a bola cheia.
- Sempre vem uma alternativa já escolhida, a mais comum.
- Se as alternativas não precisam de frase, use o Filtro. Com 5 ou mais, use o Seletor.
- Setas andam entre as alternativas.

## Fichas

```tsx
<Fichas rotulo="mesas" icone={<LayoutGrid />} valores={mesas} aoMudar={setMesas} dica="Outra mesa"
  nomeDoItem="a mesa" limpar={(t) => t.replace(/\D/g, '')} ajuda="Digite o número e aperte Enter." />
```

Fichas recebem vários valores no mesmo campo, um por ficha.

**Você entrega:** o rótulo no plural ("mesas") e o que conta como um valor.

**Regras**
- Campo que aceita vários valores mostra isso na forma. Nunca um campo de texto único com uma dica pedindo vírgula.
- Enter ou vírgula fecha a ficha. Apagar com o campo vazio tira a última.
- Cada ficha tem um X com nome para leitor de tela.
- Valor repetido não entra duas vezes.

## CampoData

```tsx
import { DataDoCalendario, hoje, fusoDoAparelho } from 'marco-zero-ui';
<CampoData rotulo="data" valor={data} aoMudar={setData} minimo={hoje(fusoDoAparelho())} />
```

Campo de data escolhe um dia num calendário que abre embaixo do bloco.

**Você entrega:** o rótulo, a data inicial e o intervalo permitido.

**Regras**
- O valor aparece por extenso, com o dia da semana: "sábado, 05/12".
- Hoje tem um contorno e o dia escolhido fica em `tinta`.
- Dia fora do intervalo aparece apagado e não recebe clique.
- A semana começa no domingo e os meses vêm em português.
- Horário sempre de Brasília.
- Dá para digitar a data direto, no formato dia, mês e ano.

## EnvioArquivo e ArquivoEnviado

```tsx
<EnvioArquivo titulo="Arraste a foto do comprovante" regra="jpg ou png, até 5 mb"
  aceita={['image/png', 'image/jpeg']} aoEscolher={(arquivos) => enviar(arquivos)} />
<ArquivoEnviado nome="comprovante.jpg" detalhe="enviando, 64%" progresso={64} aoRemover={cancelar} />
```

Envio de arquivo recebe um arquivo por arraste ou pelo botão, e mostra o andamento.

**Você entrega:** o que a pessoa deve enviar, os formatos aceitos e o tamanho máximo.

**Regras**
- O botão "Escolher arquivo" existe sempre. Arrastar é atalho, nunca o único caminho.
- Formato e tamanho ficam escritos antes do envio, não só no erro.
- Cada arquivo vira uma linha com nome, tamanho e andamento, e dá para cancelar.
- Arquivo recusado diz o motivo e o que fazer: "Passou de 5 MB. Envie uma foto menor."
- No celular, o botão abre a câmera ou a galeria.

## Comando

```tsx
<Comando passos={[{ texto: 'lendo o seu pedido' }, { texto: 'pronto pra testar', pronto: true }]}>crie a lista de reservas do dia</Comando>
```

Comando é a caixa onde a pessoa pede algo para a IA, e a resposta dela em passos.

**Você entrega:** o pedido de exemplo e os passos que a IA vai mostrar enquanto trabalha.

**Regras**
- O pedido vai na letra de máquina, em minúsculas, com o sinal `>` em `destaque-forte` e o cursor em `lima`.
- Tarefa que demora mais de 10 segundos responde na hora com o que entendeu e o que está fazendo.
- A faísca em `lima` marca o resultado pronto. Uma por tela.
- Valor sugerido pela IA tem cara diferente do valor confirmado pela pessoa.

# Dados

## Tabela

```tsx
<Tabela rotulo="Reservas de hoje" linhas={reservas} idDe={(r) => r.id} tomDe={(r) => TOM[r.estado]} novas={novas}
  vazio={<Vazio titulo="Nenhuma reserva com esse filtro" acao={<Botao onPress={limpar}>Limpar filtros</Botao>}>Troque a busca.</Vazio>}
  colunas={[
    { id: 'nome', titulo: 'Titular', tipo: 'chave' },
    { id: 'hora', titulo: 'Hora', tipo: 'marco' },
    { id: 'pessoas', titulo: 'Pessoas', tipo: 'numero' },
    { id: 'estado', titulo: 'Estado', tipo: 'estado', celula: (r) => <Selo tom={TOM[r.estado]}>{r.estado.toLowerCase()}</Selo> },
    { id: 'acao', titulo: 'Ação', tipo: 'acao', tituloEscondido: true, celula: (r) => <Botao tamanho="p" onPress={() => darBaixa(r.id)}>Dar baixa</Botao> },
  ]} />
```

Tabela mostra uma lista de itens em colunas e vira lista de cartões sozinha quando o espaço aperta.

**Você entrega:** as colunas (título, de onde vem o dado e o tipo) e as linhas. A primeira coluna é a que dá nome à linha.

**Tipos de coluna**
- `chave`: o nome do item, em peso 600.
- `marco`: o dado que ordena a lista, como a hora. Um por tabela.
- `estado`: o selo.
- `numero`: hora, quantidade e dinheiro na letra de máquina.
- `acao`: o botão da linha, encostado à direita.

**A ordem de leitura do cartão, no celular**
1. O marco, num bloco pintado pelo estado: tinta para o que ainda vai acontecer, verde para o que já foi, vermelho riscado para o cancelado.
2. O nome, em peso 700.
3. O selo, no canto direito.
4. Os outros dados numa faixa só, com o rótulo em cima de cada um.
5. A ação, na largura toda e com força de botão principal.

**Regras**
- Abaixo de 640 px de largura da própria tabela, cada linha vira um cartão. Ninguém precisa escrever uma versão para celular.
- Cada linha mostra só o que muda de um item para o outro.
- Linha nova entra piscando uma vez em `lima`.
- Linha escolhida fica em `azul-claro` com a marca em `azul` à esquerda.
- Lista que pode passar de mil linhas nasce com páginas numeradas.
- Sem linhas, mostra o estado vazio no lugar.

## Selo

```tsx
<Selo>aguardando</Selo> <Selo tom="positivo">chegou</Selo> <Selo tom="perigo">cancelada</Selo> <Selo tom="atencao">atrasada</Selo> <Selo tom="info">criada hoje</Selo>
```

Selo mostra o estado de um item em uma palavra.

**Você entrega:** a palavra do estado e o tipo.

**Tipos**
- `neutro`: ainda vai acontecer. Círculo vazado.
- `positivo`: aconteceu como esperado. Círculo cheio, na cor de destaque.
- `perigo`: cancelado ou encerrado. Vermelho, com um X.
- `atencao`: atrasado, pede ação agora. Laranja, com um triângulo.
- `info`: uma marca a mais no item. Quadrado azul.

**Regras**
- Cada tipo tem forma própria além da cor, então quem não distingue cor também lê.
- O texto vai na letra de máquina, em minúsculas, com uma ou duas palavras.
- O mesmo estado tem o mesmo nome em todas as telas.
- Numa lista, o selo fica em ponto fixo da linha, nunca depois de um texto de tamanho variável.

## Vazio

```tsx
<Vazio titulo="Nenhuma reserva com esse filtro" acao={<Botao onPress={limpar}>Limpar filtros</Botao>}>A busca não achou ninguém.</Vazio>
```

Estado vazio explica por que não há nada na área e oferece o próximo passo.

**Você entrega:** o título dizendo o que está vazio, uma frase com o motivo e a ação para sair dali.

**Regras**
- Sempre tem uma ação: limpar o filtro ou criar o primeiro item.
- O desenho é o dos caminhos da marca: do ponto preto saem as opções e a escolhida termina em `lima`.
- Nunca use "Ops" nem culpe a pessoa.
- Primeira vez (ainda sem dados) e busca sem resultado têm textos diferentes.

## Cartao e Cartoes

```tsx
<Cartoes>
  <Cartao rotulo="reservas de hoje" numero="6" nota="2 a mais que na segunda passada" icone={<Calendar />} assunto="resultado" />
  <Cartao rotulo="pessoas esperadas" numero="32" nota="maior mesa: 10 pessoas" icone={<Users />} assunto="pessoas" />
  <Cartao rotulo="gasto com avisos" numero="R$ 12,60" nota="28 avisos por WhatsApp" icone={<Send />} assunto="dinheiro" />
  <Cartao rotulo="avaliações" numero="sem dado" nota="a pesquisa sai depois das 22h" icone={<FileText />} semDado />
</Cartoes>
```

Cartão de número mostra um número que resume a tela, com o contexto embaixo.

**Você entrega:** o rótulo, o número, a unidade, uma frase que diz se isso é bom ou ruim, o ícone e o assunto.

**Assuntos, pela cor do quadrado do ícone**
- `pessoas`: gente que entra, segue, se inscreve. Azul.
- `atividade`: o que as pessoas fizeram, como assistir e clicar. Verde claro.
- `dinheiro`: gasto, custo, verba. Tinta.
- `resultado`: o número que a tela existe para mostrar. Um por faixa, na cor de destaque.
- `tempo`: data, prazo e o que é neutro. Cinza.

**Regras**
- O número vai grande, em peso 900. O rótulo vai na letra de máquina.
- Um cartão por linha pode ser pintado para dar ênfase: `destaque-claro` ou `tinta`. Os outros ficam em `papel`.
- Número que é soma de partes mostra as partes: "30 pessoas: 25 adultos e 5 crianças".
- O número anima do valor antigo para o novo.
- Nunca use número de enfeite. Cada cartão responde uma pergunta de quem abre a tela.
- Todo cartão tem o ícone no quadrado. É ele que guia o olho antes da leitura.
- Sem dado: use `semDado`. O número fica cinza e menor, e o quadrado apaga.
- O rótulo tem até três palavras e a frase de apoio até duas linhas.
- Numa faixa de cartões, todos os números têm o mesmo tamanho e começam na mesma linha. O rótulo cabe em uma linha.
- O número nunca passa da largura do cartão: ele encolhe junto com ela.

## BarrasMeta

```tsx
<BarrasMeta pergunta="Em que dias a casa bateu a meta de 40 reservas?" apoio="Semana de 23 a 29/11." meta={40}
  barras={[{ rotulo: 'seg', valor: 22 }, { rotulo: 'ter', valor: 28 }]} />
<BarrasMeta pergunta="Qual anúncio passou do teto de R$ 3,50?" meta={3.5} menosEhMelhor formato={(n) => 'R$ ' + n.toFixed(2).replace('.', ',')} barras={anuncios} />
```

Gráfico de barras compara valores contra uma meta.

**Você entrega:** a pergunta que o gráfico responde, os valores, a meta e o período.

**Regras**
- O título é a pergunta: "Em que dias a casa bateu a meta de 40 reservas?".
- A meta é uma linha que atravessa as barras, com o valor escrito.
- Barra que bateu a meta fica em `destaque-forte` e a que ficou abaixo em `tinta`. A diferença também vem escrita ao lado: "bateu" ou "faltou 9".
- Cada barra tem o valor na ponta, na letra de máquina.
- O painel abre com o gráfico. A tabela dos mesmos dados fica por último.
- Nunca suavize a curva nem esconda um dia ruim numa média.

## Progresso e Etapas

```tsx
<Progresso rotulo="Enviando 184 avisos" feito={118} total={184} nota="Parou às 20h10 pelo limite por hora. Volta sozinho às 21h00." />
<Etapas etapas={['Planejar', 'Prototipar', 'Construir']} atual={2} />
```

Progresso mostra quanto de uma tarefa já foi feito, em barra ou em etapas.

**Você entrega:** o que está andando, quanto já foi e, se parar, o motivo e a hora em que volta.

**Regras**
- A barra sempre tem o número ao lado: "118 de 184".
- Toda espera automática aparece escrita com o motivo e a hora em que volta. Barra parada sem explicação parece travamento.
- Sequência de etapas é desenho, nunca lista: feita com o sinal, atual em `tinta`, as próximas em contorno.
- A barra anima do valor antigo para o novo.

## Paginacao

```tsx
<Paginacao pagina={pagina} totalDeLinhas={240} porPagina={20} aoMudar={setPagina} />
```

Paginação divide uma lista longa em páginas numeradas.

**Você entrega:** o total de linhas e quantas cabem por página.

**Regras**
- Lista que pode passar de mil linhas nasce com páginas numeradas, nunca com rolagem sem fim.
- À esquerda fica o trecho que a pessoa está vendo: "linhas 41 a 60 de 240".
- A página atual fica em `tinta`.
- Trocar de página mantém busca e filtro, e a lista não pula de lugar: o segundo clique em "próxima" não pode cair numa linha.

## Esqueleto e EsqueletoTabela

```tsx
<EsqueletoTabela colunas={[{ titulo: 'Titular', tipo: 'chave' }, { titulo: 'Estado', tipo: 'estado' }]} linhas={5} />
```

Esqueleto ocupa o lugar do conteúdo enquanto ele carrega, com o mesmo desenho.

**Você entrega:** nada. Cada peça de dado já sabe desenhar o próprio esqueleto.

**Regras**
- Só aparece se a espera passar de 150 ms.
- Tem a forma real do que vem: as mesmas colunas, a mesma altura de linha, o selo no lugar do selo.
- A tela anterior não some: "Atualizar" troca só os dados e mantém filtro e aba.
- Quando o conteúdo chega, a tela não pula.

# Navegação

## Abas

```tsx
<Abas rotulo="Período" atual={aba} aoMudar={setAba} abas={[{ id: 'hoje', texto: 'Hoje', conta: 7 }, { id: 'amanha', texto: 'Amanhã' }]}>
  {conteudoDaAba}
</Abas>
```

Abas trocam entre visões da mesma tela.

**Você entrega:** de 2 a 6 abas com nome curto e, se fizer sentido, a contagem.

**Regras**
- A aba atual tem o texto em `tinta` e uma linha grossa embaixo.
- Abas trocam a visão inteira. Para recortar uma lista, use o Filtro.
- Trocar de aba não recarrega a página e a busca continua valendo.
- No celular, as abas rolam para o lado dentro da própria faixa.

## BarraTopo

```tsx
<BarraTopo nome="Sua Empresa" atual="reservas" areas={[{ id: 'reservas', texto: 'Reservas', href: '/reservas' }]} fim={<Botao variante="quieto">Sair</Botao>} />
```

Barra do topo diz em que produto a pessoa está e leva às áreas principais.

**Você entrega:** o símbolo e o nome do produto, de 3 a 5 áreas e as ações da conta.

**Regras**
- Fundo em `papel`, sem borda e sem sombra, sobre a página em `nevoa`.
- O símbolo é o do aluno. O do Marco Zero não aparece no produto dele.
- A área atual tem o texto em `tinta` e uma linha embaixo.
- Com mais de 5 áreas, a navegação vai para o menu lateral.
- No celular, as áreas descem para a barra de baixo.

## MenuLateral

```tsx
<MenuLateral atual="reservas" grupos={[{ titulo: 'operação', areas: [{ id: 'reservas', texto: 'Reservas', href: '/reservas', icone: <Calendar />, conta: '7' }] }]} />
```

Menu lateral lista as áreas do sistema quando elas passam de 5.

**Você entrega:** as áreas com ícone e nome, agrupadas pelo que a pessoa faz.

**Regras**
- A área atual fica em `azul-claro`, com o ícone em `azul-forte`.
- Cada grupo tem um título na letra de máquina.
- Contagem ao lado só quando pede ação ou orienta, e vai na letra de máquina.
- No celular, o menu vira a barra de baixo com as 4 áreas mais usadas.

## BarraInferior

```tsx
<BarraInferior atual="reservas" areas={[{ id: 'reservas', texto: 'Reservas', href: '/reservas', icone: <Calendar /> }]} />
```

Barra de baixo é a navegação do celular, ao alcance do polegar.

**Você entrega:** de 3 a 5 áreas, com ícone e uma palavra cada.

**Regras**
- A área atual tem o ícone numa pílula em `tinta`.
- Cada item tem pelo menos 44 px de toque e o rótulo sempre escrito.
- Fica fixa embaixo e respeita a área segura do aparelho.
- A ação principal da tela fica logo acima dela, nunca escondida atrás.

# Retorno

## Janela

```tsx
<Janela aberta={aberta} aoMudar={setAberta} titulo="Nova reserva" apoio="Entra na lista de reservas de hoje." icone={<CalendarPlus />}
  acoes={<><Botao onPress={() => setAberta(false)}>Cancelar</Botao><Botao variante="principal" onPress={criar}>Criar reserva</Botao></>}>
  <Campo rotulo="nome do titular" icone={<User />} obrigatorio value={nome} onChange={setNome} autoFocus />
</Janela>
```

Janela pede uma decisão ou um formulário curto sem tirar a pessoa da tela.

**Você entrega:** o ícone e o título, uma frase dizendo o que vai acontecer, o conteúdo e as ações. A ação principal fica à direita.

**As três faixas**
- **Topo:** ícone num quadrado na cor de destaque, título e uma frase de apoio. O X fica à direita.
- **Miolo:** os campos em bloco, todos com a mesma altura e 12 px entre eles.
- **Rodapé:** uma faixa em `nevoa` com a dica do teclado à esquerda e os botões à direita.

**Regras**
- O foco fica preso dentro dela, Esc fecha e o foco volta para o botão que abriu.
- Ela nasce do botão que abriu e o fundo escurece.
- No celular vira uma folha que sobe de baixo, com os botões empilhados e 48 px de altura.
- Tarefa longa ganha página própria, não janela.
- Janela que apaga leva o nome do item no título e o foco começa na opção segura.
- Duas janelas nunca abrem juntas: a obrigatória vem primeiro.

## Avisos e useAviso

```tsx
// na entrada do projeto: <Avisos>{tela}</Avisos>
const avisar = useAviso();
avisar({ texto: 'Baixa de Ana Souza feita.', acao: { texto: 'Desfazer', aoPressionar: desfazer } });
avisar({ tom: 'erro', texto: 'A reserva não foi gravada. O que você digitou continua no formulário.' });
```

Aviso confirma o resultado de uma ação e some sozinho.

**Você entrega:** a frase com o resultado ("Baixa de Ana Souza feita.") e, se couber, a ação de desfazer.

**Regras**
- Aparece embaixo, subindo, e some em 5 segundos. Aviso com botão também some sozinho.
- Ação que não tem volta no servidor ganha um tempo de carência com "Desfazer".
- O erro diz o que houve, o que foi preservado e como tentar de novo. Nunca mostra código ou texto em inglês.
- Um aviso por vez. O novo substitui o anterior.
- Depois do aviso, a ação principal da tela continua visível e recebe o toque.

## Dica

```tsx
<Dica texto="Reenviar o aviso por WhatsApp"><Botao soIcone icone={<Send />}>Reenviar o aviso</Botao></Dica>
```

Dica explica um controle quando o mouse para em cima ou o foco chega nele.

**Você entrega:** uma frase curta.

**Regras**
- Todo botão só com ícone tem dica com o nome da ação.
- Botão desabilitado usa a dica para dizer o que falta.
- Nada essencial mora só na dica: no celular não existe mouse parado.
- Aparece depois de meio segundo e some ao sair.

## Alerta

```tsx
<Alerta tom="atencao" titulo="Conserte primeiro: taxa de clique, 0,6%">Troque os 3 primeiros segundos do vídeo.</Alerta>
<Alerta tom="perigo" titulo="Números da Meta indisponíveis">Inscritos e Ideias seguem funcionando.</Alerta>
```

Alerta em linha avisa algo que vale para a área inteira e fica na tela até a situação mudar.

- Tons: `neutro`, `atencao` (laranja), `perigo` (vermelho), `positivo` e `info`.
- O título diz o que houve. O texto diz o que foi preservado e como resolver.
- Para confirmar uma ação que acabou de acontecer, use o aviso (`useAviso`), que some sozinho.

# Dados

## Recolhivel

```tsx
<Recolhivel titulo="Todos os números, em tabela">{tabela}</Recolhivel>
```

Recolhível guarda um conteúdo de apoio que a pessoa abre se quiser.

- O painel abre com o gráfico. A tabela dos mesmos números fica por último, recolhida.
- O título diz o que tem dentro.

# Entrada

## CampoPeriodo

```tsx
import { lerData } from 'marco-zero-ui';
<CampoPeriodo rotulo="Período" rotuloEscondido valor={{ inicio: lerData('2026-11-23'), fim: lerData('2026-11-29') }} aoMudar={setPeriodo} maximo={lerData('2026-11-30')} />
```

Período escolhe duas datas, digitando ou no calendário.

- Numa barra de ferramentas o rótulo fica escondido de quem enxerga (`rotuloEscondido`).
- Datas no formato dia, mês e ano, com a semana começando no domingo.

## CampoDataHora

```tsx
import { lerDataHora } from 'marco-zero-ui';
<CampoDataHora rotulo="dia e hora da aula" valor={lerDataHora('2026-12-05T10:00')} aoMudar={setQuando} obrigatorio ajuda="Horário de Brasília." />
```

Data com hora escolhe um dia e um horário, em 24 horas.

- É um campo em bloco, para formulário.
- Horário sempre de Brasília, e isso fica escrito na ajuda.

# Ações

## BotaoLink

```tsx
<BotaoLink href="/admin/inscritos.csv">Baixar planilha</BotaoLink>
```

Botão que é link leva para outro endereço ou baixa um arquivo, com cara de botão.

- Para uma ação na própria tela, use o `Botao`.

# A tela de prova, inteira

É a referência de como juntar as peças. Fica em `exemplos/src/TelaReservas.tsx`.

```tsx
// A tela de prova: a lista de reservas do dia, montada só com peças do Marco Zero UI. Dados de exemplo.
import { useMemo, useState } from 'react';
import { CalendarPlus, Check, MapPin, MessageCircle, Plus, User, Users } from 'lucide-react';
import { Botao, Busca, Campo, CampoNumero, Chave, Filtro, Janela, Selo, Seletor, Tabela, Vazio, useAviso, type Coluna, type Tom } from 'marco-zero-ui';

type Estado = 'Aguardando' | 'Chegou' | 'Cancelada';
interface Reserva {
  id: string;
  nome: string;
  hora: string;
  pessoas: number;
  mesa: string;
  unidade: string;
  estado: Estado;
}
const INICIAIS: Reserva[] = [
  { id: 'r1', nome: 'Ana Souza', hora: '18:30', pessoas: 4, mesa: '12', unidade: 'Centro', estado: 'Aguardando' },
  { id: 'r2', nome: 'Bruno Lima', hora: '19:00', pessoas: 2, mesa: '5', unidade: 'Lago', estado: 'Chegou' },
  { id: 'r3', nome: 'Carla Mendes', hora: '19:00', pessoas: 8, mesa: '21 e 22', unidade: 'Centro', estado: 'Aguardando' },
  { id: 'r4', nome: 'Diego Rocha', hora: '19:30', pessoas: 6, mesa: '9', unidade: 'Asa Norte', estado: 'Aguardando' },
  { id: 'r5', nome: 'Elaine Castro', hora: '20:00', pessoas: 3, mesa: '14', unidade: 'Lago', estado: 'Cancelada' },
  { id: 'r6', nome: 'Fábio Nunes', hora: '20:30', pessoas: 10, mesa: '30 a 32', unidade: 'Centro', estado: 'Aguardando' },
  { id: 'r7', nome: 'Gabriela Pires', hora: '21:00', pessoas: 2, mesa: '3', unidade: 'Asa Norte', estado: 'Chegou' },
];
const UNIDADES = ['Centro', 'Lago', 'Asa Norte'];
const TOM: Record<Estado, Tom> = { Aguardando: 'neutro', Chegou: 'positivo', Cancelada: 'perigo' };
const semAcento = (t: string) => t.normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();

export function TelaReservas({ comTopo = true, dentro = false }: { comTopo?: boolean; dentro?: boolean }) {
  const Titulo = dentro ? 'h2' : 'h1';
  const avisar = useAviso();
  const [lista, setLista] = useState(INICIAIS);
  const [busca, setBusca] = useState('');
  const [unidade, setUnidade] = useState('Todas');
  const [estado, setEstado] = useState('Todas');
  const [aberta, setAberta] = useState(false);
  const [nome, setNome] = useState('');
  const [erroNome, setErroNome] = useState('');
  const [pessoas, setPessoas] = useState(2);
  const [unidadeNova, setUnidadeNova] = useState('Centro');
  const [avisarTitular, setAvisarTitular] = useState(true);
  const [novas, setNovas] = useState<ReadonlySet<string>>(new Set());
  const [trocou, setTrocou] = useState<string | null>(null);

  const daUnidade = useMemo(() => lista.filter((r) => (unidade === 'Todas' || r.unidade === unidade) && (busca.trim() === '' || semAcento(r.nome).includes(semAcento(busca.trim())))), [lista, unidade, busca]);
  const visiveis = daUnidade.filter((r) => estado === 'Todas' || r.estado === estado);
  const conta = (e: Estado) => daUnidade.filter((r) => r.estado === e).length;
  const ativas = lista.filter((r) => r.estado !== 'Cancelada');
  const total = ativas.reduce((s, r) => s + r.pessoas, 0);
  const chegaram = lista.filter((r) => r.estado === 'Chegou').length;

  // A trava do clique duplo mora no dado: a baixa só acontece se a reserva ainda estiver aguardando.
  const darBaixa = (id: string) => {
    const alvo = lista.find((r) => r.id === id);
    if (!alvo || alvo.estado !== 'Aguardando') return;
    setLista((atual) => atual.map((r) => (r.id === id && r.estado === 'Aguardando' ? { ...r, estado: 'Chegou' } : r)));
    setTrocou(id);
    avisar({
      texto: `Baixa de ${alvo.nome} feita.`,
      acao: { texto: 'Desfazer', aoPressionar: () => setLista((atual) => atual.map((r) => (r.id === id ? { ...r, estado: 'Aguardando' } : r))) },
    });
  };

  const criar = () => {
    const limpo = nome.trim();
    if (limpo === '') {
      setErroNome('Escreva o nome de quem fez a reserva.');
      return;
    }
    // Mesma trava: nome igual, na mesma unidade e criado agora, não entra duas vezes.
    if (lista.some((r) => r.id.startsWith('n') && r.nome === limpo && r.unidade === unidadeNova)) {
      setAberta(false);
      return;
    }
    const id = 'n' + Date.now();
    setLista((atual) => [...atual, { id, nome: limpo, hora: '21:30', pessoas, mesa: 'A definir', unidade: unidadeNova, estado: 'Aguardando' }]);
    setNovas(new Set([id]));
    setAberta(false);
    setNome('');
    setErroNome('');
    setPessoas(2);
    avisar({ texto: avisarTitular ? `Reserva de ${limpo} criada. O aviso por WhatsApp é simulado.` : `Reserva de ${limpo} criada.` });
  };

  const colunas: Coluna<Reserva>[] = [
    { id: 'nome', titulo: 'Titular', tipo: 'chave' },
    { id: 'hora', titulo: 'Hora', tipo: 'marco' },
    { id: 'pessoas', titulo: 'Pessoas', tipo: 'numero' },
    { id: 'mesa', titulo: 'Mesa', tipo: 'numero' },
    { id: 'unidade', titulo: 'Unidade' },
    { id: 'estado', titulo: 'Estado', tipo: 'estado', celula: (r) => <Selo tom={TOM[r.estado]} trocou={trocou === r.id}>{r.estado.toLowerCase()}</Selo> },
    {
      id: 'acao',
      titulo: 'Ação',
      tipo: 'acao',
      tituloEscondido: true,
      celula: (r) =>
        r.estado === 'Aguardando' ? (
          <Botao tamanho="p" icone={<Check />} onPress={() => darBaixa(r.id)}>
            Dar baixa
          </Botao>
        ) : null,
    },
  ];

  return (
    <div className={dentro ? 'mz mz-mesa tela tela--solta' : 'mz mz-mesa tela'}>
      {comTopo ? (
        <header className="mz-topo">
          <span className="mz-topo__marca" />
          <strong>Sua Empresa</strong>
          <span className="mz-topo__fim mz-etiqueta">dados de exemplo</span>
        </header>
      ) : null}
      <main className="tela-miolo">
        <div className="tela-cabeca">
          <div>
            <Titulo className="mz-titulo-tela">Reservas de hoje.</Titulo>
            <p className="tela-resumo" data-resumo>
              <span className="mz-marca-texto">{ativas.length} reservas</span> com {total} pessoas. {chegaram} já chegaram.
            </p>
          </div>
          <div className="tela-criar">
            <Botao variante="criar" tamanho="g" icone={<Plus />} onPress={() => setAberta(true)}>
              Nova reserva
            </Botao>
          </div>
        </div>

        <div className="tela-barra">
          <div className="tela-busca">
            <Busca rotulo="Buscar por nome" dica="Nome do titular" value={busca} onChange={setBusca} />
          </div>
          <div className="tela-unidade">
            <Seletor forma="compacto" rotulo="Unidade" opcoes={['Todas', ...UNIDADES].map((u) => ({ id: u, texto: u }))} valor={unidade} aoMudar={setUnidade} />
          </div>
          <div className="tela-filtro">
            <Filtro
              rotulo="Estado"
              valor={estado}
              aoMudar={setEstado}
              opcoes={[
                { id: 'Todas', texto: 'Todas', conta: daUnidade.length },
                { id: 'Aguardando', texto: 'Aguardando', conta: conta('Aguardando') },
                { id: 'Chegou', texto: 'Chegou', conta: conta('Chegou') },
                { id: 'Cancelada', texto: 'Cancelada', conta: conta('Cancelada') },
              ]}
            />
          </div>
        </div>

        <Tabela
          rotulo="Reservas de hoje"
          colunas={colunas}
          linhas={visiveis}
          idDe={(r) => r.id}
          tomDe={(r) => TOM[r.estado]}
          novas={novas}
          vazio={
            <Vazio
              titulo="Nenhuma reserva com esse filtro"
              acao={
                <Botao
                  onPress={() => {
                    setBusca('');
                    setUnidade('Todas');
                    setEstado('Todas');
                  }}
                >
                  Limpar filtros
                </Botao>
              }
            >
              Troque a busca, a unidade ou o estado para ver as outras reservas.
            </Vazio>
          }
        />
      </main>

      <Janela
        aberta={aberta}
        aoMudar={setAberta}
        titulo="Nova reserva"
        apoio="Entra na lista de reservas de hoje."
        icone={<CalendarPlus />}
        acoes={
          <>
            <Botao onPress={() => setAberta(false)}>Cancelar</Botao>
            <Botao variante="principal" onPress={criar}>
              Criar reserva
            </Botao>
          </>
        }
      >
        <Campo
          rotulo="nome do titular"
          icone={<User />}
          obrigatorio
          dica="Como está no documento"
          value={nome}
          onChange={(v) => {
            setNome(v);
            if (erroNome) setErroNome('');
          }}
          erro={erroNome || undefined}
          autoFocus
        />
        <CampoNumero rotulo="pessoas" icone={<Users />} unidade="pessoa" minValue={1} maxValue={40} value={pessoas} onChange={(v) => Number.isFinite(v) && setPessoas(v)} />
        <Filtro forma="bloco" rotulo="unidade" icone={<MapPin />} valor={unidadeNova} aoMudar={setUnidadeNova} opcoes={UNIDADES.map((u) => ({ id: u, texto: u }))} />
        <Chave forma="bloco" rotulo="aviso" icone={<MessageCircle />} isSelected={avisarTitular} onChange={setAvisarTitular}>
          Avisar o titular por WhatsApp
        </Chave>
      </Janela>
    </div>
  );
}
```

## O estilo de página da tela de prova

As classes que começam com `tela` (`tela`, `tela-miolo`, `tela-cabeca`, `tela-barra` e as outras) cuidam só de posição e respiro da página e **não vêm no pacote**. Copie este CSS para um arquivo do seu projeto e importe na entrada, depois do `marco-zero-ui/estilo.css`. Sem ele a tela fica sem largura, sem respiro e sem a barra de filtros alinhada.

```css
html, body { margin: 0; background: var(--nevoa); }
body { font-family: var(--font-sans); color: var(--tinta); }

/* tela de prova */
.tela { min-height: 100dvh; }
.tela--dentro { border-radius: var(--raio-g); overflow: hidden; }
.tela--solta { min-height: 0; padding-bottom: 8px; }
.tela--solta .tela-criar { position: static; padding: 0; background: none; }
.tela-miolo { max-width: 1180px; margin: 0 auto; padding: 32px; }
.tela-cabeca { display: flex; justify-content: space-between; align-items: flex-end; gap: 24px; margin-bottom: 24px; }
.tela-resumo { margin: 8px 0 0; color: var(--tinta-suave); }
.tela-barra { display: flex; align-items: flex-end; gap: 16px; margin-bottom: 16px; flex-wrap: wrap; }
.tela-busca { width: 280px; }
.tela-unidade { width: 220px; }
.tela-filtro { margin-left: auto; max-width: 100%; overflow-x: auto; }
@media (max-width: 720px) {
  .tela-miolo { padding: 20px 16px 104px; }
  .tela-cabeca { margin-bottom: 16px; }
  .tela-busca, .tela-unidade { width: 100%; }
  .tela-filtro { margin-left: 0; width: 100%; }
  /* a ação principal desce para a base, ao alcance do polegar, e fica fixa */
  .tela-criar { position: fixed; left: 0; right: 0; bottom: 0; z-index: 20; padding: 12px 16px calc(12px + env(safe-area-inset-bottom, 0px)); background: linear-gradient(to top, var(--nevoa) 72%, transparent); }
  .tela-criar .mz-botao { width: 100%; }
  .mz-avisos { bottom: calc(84px + env(safe-area-inset-bottom, 0px)); }
}
```

Projeto novo do Vite traz `src/index.css` e `src/App.css` com cor, fonte e modo escuro próprios. Apague os dois e tire os imports antes de montar a tela.

# O livro da marca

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

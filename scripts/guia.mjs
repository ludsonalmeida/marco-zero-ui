// Gera o GUIA.md: o que o Claude lê antes de montar uma tela. Junta o exemplo de código de cada peça
// com as regras de uso que estão no documento de UI (documento/project/components/<Peça>/README.md).
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const regras = (pasta) => {
  const arq = join(RAIZ, 'documento', 'project', 'components', pasta, 'README.md');
  return existsSync(arq) ? readFileSync(arq, 'utf8').trim() : '';
};

// [nome no código, pasta no documento, grupo, exemplo]
const PECAS = [
  ['Botao', 'Botao', 'Ações', `<Botao variante="criar" tamanho="g" icone={<Plus />} onPress={abrir}>Nova reserva</Botao>
<Botao variante="principal" carregando={gravando} onPress={gravar}>Criar reserva</Botao>
<Botao onPress={fechar}>Cancelar</Botao>
<Botao tamanho="p" icone={<Check />} onPress={() => darBaixa(r.id)}>Dar baixa</Botao>
<Botao soIcone icone={<Send />}>Reenviar o aviso</Botao>`],
  ['Menu', 'Menu', 'Ações', `<Menu rotulo="Mais ações da reserva" aoEscolher={(id) => fazer(id)} acoes={[
  { id: 'editar', texto: 'Editar reserva', icone: <Pencil /> },
  { id: 'cancelar', texto: 'Cancelar reserva', icone: <CircleX />, perigo: true },
]} />`],
  ['Campo', 'Campo', 'Entrada', `<Campo rotulo="nome do titular" icone={<User />} obrigatorio dica="Como está no documento"
  ajuda="Aparece na lista da recepção." value={nome} onChange={setNome} erro={erroDoNome} />
<Campo forma="compacto" rotulo="Nome do titular" value={nome} onChange={setNome} />`],
  ['Busca', 'Busca', 'Entrada', `<Busca rotulo="Buscar por nome" dica="Nome do titular" value={busca} onChange={setBusca} />`],
  ['AreaTexto', 'AreaTexto', 'Entrada', `<AreaTexto rotulo="observação" icone={<FileText />} value={obs} onChange={setObs} limite={280} ajuda="Aparece para a recepção no dia." />`],
  ['CampoNumero', 'CampoNumero', 'Entrada', `<CampoNumero rotulo="pessoas" icone={<Users />} unidade="pessoa" minValue={1} maxValue={40}
  value={pessoas} onChange={(v) => Number.isFinite(v) && setPessoas(v)} ajuda="De 1 a 40." />`],
  ['Seletor', 'Seletor', 'Entrada', `<Seletor rotulo="estado do país" icone={<MapPin />} valor={uf} aoMudar={setUf}
  opcoes={[{ id: 'df', texto: 'Distrito Federal' }, { id: 'go', texto: 'Goiás' }]} />
<Seletor forma="compacto" rotulo="Unidade" valor={unidade} aoMudar={setUnidade} opcoes={unidades} />`],
  ['Filtro', 'Filtro', 'Entrada', `<Filtro rotulo="Estado" valor={estado} aoMudar={setEstado} opcoes={[
  { id: 'Todas', texto: 'Todas', conta: 7 }, { id: 'Aguardando', texto: 'Aguardando', conta: 4 },
]} />
<Filtro forma="bloco" rotulo="unidade" icone={<MapPin />} valor={unidade} aoMudar={setUnidade} opcoes={tresUnidades} />`],
  ['Chave', 'Chave', 'Entrada', `<Chave isSelected={avisar} onChange={setAvisar}>Avisar o titular por WhatsApp</Chave>
<Chave forma="bloco" rotulo="aviso" icone={<MessageCircle />} isSelected={avisar} onChange={setAvisar}>Avisar o titular por WhatsApp</Chave>`],
  ['CaixaMarcar', 'CaixaMarcar', 'Entrada', `<CaixaMarcar isSelected={temCrianca} onChange={setTemCrianca}>Tem criança na mesa</CaixaMarcar>`],
  ['Opcoes', 'Opcoes', 'Entrada', `<Opcoes rotulo="Como o titular fica sabendo" valor={canal} aoMudar={setCanal} opcoes={[
  { id: 'whatsapp', titulo: 'WhatsApp', apoio: 'Chega na hora em que a reserva é criada.' },
  { id: 'email', titulo: 'E-mail', apoio: 'Vai para o endereço do cadastro.' },
]} />`],
  ['Fichas', 'Fichas', 'Entrada', `<Fichas rotulo="mesas" icone={<LayoutGrid />} valores={mesas} aoMudar={setMesas} dica="Outra mesa"
  nomeDoItem="a mesa" limpar={(t) => t.replace(/\\D/g, '')} ajuda="Digite o número e aperte Enter." />`],
  ['CampoData', 'CampoData', 'Entrada', `import { DataDoCalendario, hoje, fusoDoAparelho } from 'marco-zero-ui';
<CampoData rotulo="data" valor={data} aoMudar={setData} minimo={hoje(fusoDoAparelho())} />`],
  ['EnvioArquivo e ArquivoEnviado', 'EnvioArquivo', 'Entrada', `<EnvioArquivo titulo="Arraste a foto do comprovante" regra="jpg ou png, até 5 mb"
  aceita={['image/png', 'image/jpeg']} aoEscolher={(arquivos) => enviar(arquivos)} />
<ArquivoEnviado nome="comprovante.jpg" detalhe="enviando, 64%" progresso={64} aoRemover={cancelar} />`],
  ['Comando', 'Comando', 'Entrada', `<Comando passos={[{ texto: 'lendo o seu pedido' }, { texto: 'pronto pra testar', pronto: true }]}>crie a lista de reservas do dia</Comando>`],
  ['Tabela', 'Tabela', 'Dados', `<Tabela rotulo="Reservas de hoje" linhas={reservas} idDe={(r) => r.id} tomDe={(r) => TOM[r.estado]} novas={novas}
  vazio={<Vazio titulo="Nenhuma reserva com esse filtro" acao={<Botao onPress={limpar}>Limpar filtros</Botao>}>Troque a busca.</Vazio>}
  colunas={[
    { id: 'nome', titulo: 'Titular', tipo: 'chave' },
    { id: 'hora', titulo: 'Hora', tipo: 'marco' },
    { id: 'pessoas', titulo: 'Pessoas', tipo: 'numero' },
    { id: 'estado', titulo: 'Estado', tipo: 'estado', celula: (r) => <Selo tom={TOM[r.estado]}>{r.estado.toLowerCase()}</Selo> },
    { id: 'acao', titulo: 'Ação', tipo: 'acao', tituloEscondido: true, celula: (r) => <Botao tamanho="p" onPress={() => darBaixa(r.id)}>Dar baixa</Botao> },
  ]} />`],
  ['Selo', 'Selo', 'Dados', `<Selo>aguardando</Selo> <Selo tom="positivo">chegou</Selo> <Selo tom="perigo">cancelada</Selo> <Selo tom="atencao">atrasada</Selo> <Selo tom="info">criada hoje</Selo>`],
  ['Vazio', 'Vazio', 'Dados', `<Vazio titulo="Nenhuma reserva com esse filtro" acao={<Botao onPress={limpar}>Limpar filtros</Botao>}>A busca não achou ninguém.</Vazio>`],
  ['Cartao e Cartoes', 'Cartao', 'Dados', `<Cartoes>
  <Cartao rotulo="reservas de hoje" numero="6" nota="2 a mais que na segunda passada" />
  <Cartao rotulo="pessoas esperadas" numero="32" nota="maior mesa: 10 pessoas" tom="destaque" />
</Cartoes>`],
  ['BarrasMeta', 'Grafico', 'Dados', `<BarrasMeta pergunta="Em que dias a casa bateu a meta de 40 reservas?" apoio="Semana de 23 a 29/11." meta={40}
  barras={[{ rotulo: 'seg', valor: 22 }, { rotulo: 'ter', valor: 28 }]} />
<BarrasMeta pergunta="Qual anúncio passou do teto de R$ 3,50?" meta={3.5} menosEhMelhor formato={(n) => 'R$ ' + n.toFixed(2).replace('.', ',')} barras={anuncios} />`],
  ['Progresso e Etapas', 'Progresso', 'Dados', `<Progresso rotulo="Enviando 184 avisos" feito={118} total={184} nota="Parou às 20h10 pelo limite por hora. Volta sozinho às 21h00." />
<Etapas etapas={['Planejar', 'Prototipar', 'Construir']} atual={2} />`],
  ['Paginacao', 'Paginacao', 'Dados', `<Paginacao pagina={pagina} totalDeLinhas={240} porPagina={20} aoMudar={setPagina} />`],
  ['Esqueleto e EsqueletoTabela', 'Esqueleto', 'Dados', `<EsqueletoTabela colunas={[{ titulo: 'Titular', tipo: 'chave' }, { titulo: 'Estado', tipo: 'estado' }]} linhas={5} />`],
  ['Abas', 'Abas', 'Navegação', `<Abas rotulo="Período" atual={aba} aoMudar={setAba} abas={[{ id: 'hoje', texto: 'Hoje', conta: 7 }, { id: 'amanha', texto: 'Amanhã' }]}>
  {conteudoDaAba}
</Abas>`],
  ['BarraTopo', 'BarraTopo', 'Navegação', `<BarraTopo nome="Sua Empresa" atual="reservas" areas={[{ id: 'reservas', texto: 'Reservas', href: '/reservas' }]} fim={<Botao variante="quieto">Sair</Botao>} />`],
  ['MenuLateral', 'MenuLateral', 'Navegação', `<MenuLateral atual="reservas" grupos={[{ titulo: 'operação', areas: [{ id: 'reservas', texto: 'Reservas', href: '/reservas', icone: <Calendar />, conta: '7' }] }]} />`],
  ['BarraInferior', 'BarraInferior', 'Navegação', `<BarraInferior atual="reservas" areas={[{ id: 'reservas', texto: 'Reservas', href: '/reservas', icone: <Calendar /> }]} />`],
  ['Janela', 'Janela', 'Retorno', `<Janela aberta={aberta} aoMudar={setAberta} titulo="Nova reserva" apoio="Entra na lista de reservas de hoje." icone={<CalendarPlus />}
  acoes={<><Botao onPress={() => setAberta(false)}>Cancelar</Botao><Botao variante="principal" onPress={criar}>Criar reserva</Botao></>}>
  <Campo rotulo="nome do titular" icone={<User />} obrigatorio value={nome} onChange={setNome} autoFocus />
</Janela>`],
  ['Avisos e useAviso', 'Aviso', 'Retorno', `// na entrada do projeto: <Avisos>{tela}</Avisos>
const avisar = useAviso();
avisar({ texto: 'Baixa de Ana Souza feita.', acao: { texto: 'Desfazer', aoPressionar: desfazer } });
avisar({ tom: 'erro', texto: 'A reserva não foi gravada. O que você digitou continua no formulário.' });`],
  ['Dica', 'Dica', 'Retorno', `<Dica texto="Reenviar o aviso por WhatsApp"><Botao soIcone icone={<Send />}>Reenviar o aviso</Botao></Dica>`],
];

const marca = readFileSync(join(RAIZ, 'documento', 'project', 'README.md'), 'utf8').trim();
const telaDeProva = readFileSync(join(RAIZ, 'exemplos', 'src', 'TelaReservas.tsx'), 'utf8').trim();

let s = `# Guia do Marco Zero UI para o Claude

Gerado por \`scripts/guia.mjs\`. Leia inteiro antes de montar uma tela com o Marco Zero UI.

## Como ligar num projeto (React 19 com Vite)

\`\`\`bash
npm install github:ludsonmane/marco-zero-ui lucide-react
\`\`\`

Na entrada do projeto:

\`\`\`tsx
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
\`\`\`

No \`index.html\`, as duas letras:

\`\`\`html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Source+Code+Pro:wght@400;500;600&family=Source+Sans+3:wght@400;600;700;900&display=swap" />
\`\`\`

A raiz da tela leva a classe \`mz\`. O fundo da página leva \`mz mz-mesa\`. Os ícones das telas vêm do \`lucide-react\`.

## Regras que valem para toda tela

- Um botão \`criar\` por tela e um título com ponto final (\`<h1 className="mz-titulo-tela">\`).
- O \`lima\` aparece uma vez por tela: \`<span className="mz-marca-texto">6 reservas</span>\`.
- Em formulário, todo campo é bloco. Em barra de ferramentas, compacto.
- A trava do clique duplo mora no dado: antes de gravar, confira se já foi gravado.
- Nunca \`alert\`, \`confirm\` ou \`prompt\`: use Janela e Avisos.
- Eventos e estados usam os nomes do React Aria: \`onPress\`, \`isDisabled\`, \`isSelected\`, \`value\`, \`onChange\`.
- Quando faltar uma peça, monte com os fundamentos (\`var(--tinta)\`, \`var(--espaco-16)\`, \`var(--raio-m)\`) e avise que a peça não existe.

`;
let grupo = '';
for (const [nome, pasta, g, exemplo] of PECAS) {
  if (g !== grupo) {
    grupo = g;
    s += `\n# ${g}\n`;
  }
  s += `\n## ${nome}\n\n\`\`\`tsx\n${exemplo}\n\`\`\`\n\n${regras(pasta)}\n`;
}
s += `\n# A tela de prova, inteira\n\nÉ a referência de como juntar as peças. Fica em \`exemplos/src/TelaReservas.tsx\`.\n\n\`\`\`tsx\n${telaDeProva}\n\`\`\`\n\n# O livro da marca\n\n${marca}\n`;
writeFileSync(join(RAIZ, 'GUIA.md'), s, 'utf8');
console.log('GUIA.md:', PECAS.length, 'peças,', Math.round(s.length / 1024), 'kB');

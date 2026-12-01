// A página de exemplos: as 35 peças vivas, a troca da cor de destaque e a tela de prova.
import { useState, type ReactNode } from 'react';
import { createRoot } from 'react-dom/client';
import { ArrowLeftRight, Calendar, ChartColumn, CircleX, FileText, Hash, House, LayoutGrid, MapPin, MessageCircle, Pencil, Phone, Plus, Send, User, Users } from 'lucide-react';
import 'marco-zero-ui/estilo.css';
import './exemplos.css';
import {
  Abas,
  Alerta,
  AreaTexto,
  ArquivoEnviado,
  Avisos,
  BarraInferior,
  BarraTopo,
  BarrasMeta,
  Botao,
  BotaoLink,
  Busca,
  CaixaMarcar,
  Campo,
  CampoData,
  CampoDataHora,
  CampoPeriodo,
  CampoNumero,
  Cartao,
  Cartoes,
  Chave,
  Comando,
  DataDoCalendario,
  DataHoraDoCalendario,
  Dica,
  EnvioArquivo,
  EsqueletoTabela,
  Etapas,
  Fichas,
  Filtro,
  Idioma,
  Janela,
  Menu,
  MenuLateral,
  Opcoes,
  Paginacao,
  Progresso,
  Recolhivel,
  Selo,
  Seletor,
  Vazio,
  definirMarca,
  definirMovimento,
  useAviso,
} from 'marco-zero-ui';
import { TelaReservas } from './TelaReservas';

const CORES = [
  ['#00B368', 'Verde do Marco Zero'],
  ['#2F5BFF', 'Azul'],
  ['#E8590C', 'Laranja'],
  ['#7A3FF2', 'Roxo'],
  ['#D6336C', 'Rosa'],
  ['#131313', 'Preto'],
];
const AREAS = [
  { id: 'inicio', texto: 'Início', href: '#navegacao', icone: <House /> },
  { id: 'reservas', texto: 'Reservas', href: '#navegacao', icone: <Calendar />, conta: '7' },
  { id: 'mesas', texto: 'Mesas', href: '#navegacao', icone: <LayoutGrid /> },
  { id: 'clientes', texto: 'Clientes', href: '#navegacao', icone: <Users />, conta: '1.204' },
];

function Peca({ nome, larga, mesa, children }: { nome: string; larga?: boolean; mesa?: boolean; children: ReactNode }) {
  return (
    <section className={['gal-peca', larga && 'gal-peca--larga'].filter(Boolean).join(' ')}>
      <header>
        <h3>{nome}</h3>
      </header>
      <div className={mesa ? 'mz-mesa' : undefined} style={mesa ? { padding: 16, borderRadius: 12 } : undefined}>
        {children}
      </div>
    </section>
  );
}

function Galeria() {
  const avisar = useAviso();
  const [cor, setCor] = useState(CORES[0][0]);
  const [movimento, setMovimento] = useState(false);
  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('61 9999');
  const [busca, setBusca] = useState('');
  const [obs, setObs] = useState('Aniversário da Helena. Pediu mesa perto da janela.');
  const [pessoas, setPessoas] = useState(2);
  const [unidade, setUnidade] = useState('Centro');
  const [regiao, setRegiao] = useState('df');
  const [estado, setEstado] = useState('Todas');
  const [chave, setChave] = useState(true);
  const [crianca, setCrianca] = useState(false);
  const [canal, setCanal] = useState('whatsapp');
  const [mesas, setMesas] = useState(['21', '22']);
  const [data, setData] = useState<InstanceType<typeof DataDoCalendario> | null>(new DataDoCalendario(2026, 12, 5));
  const [arquivos, setArquivos] = useState<string[]>([]);
  const [pagina, setPagina] = useState(3);
  const [aba, setAba] = useState('hoje');
  const [area, setArea] = useState('reservas');
  const [janela, setJanela] = useState(false);
  const [carregando, setCarregando] = useState(false);
  const [periodo, setPeriodo] = useState<{ inicio: InstanceType<typeof DataDoCalendario>; fim: InstanceType<typeof DataDoCalendario> } | null>({ inicio: new DataDoCalendario(2026, 11, 23), fim: new DataDoCalendario(2026, 11, 29) });
  const [aula, setAula] = useState<InstanceType<typeof DataHoraDoCalendario> | null>(new DataHoraDoCalendario(2026, 12, 5, 10, 0));

  const trocarCor = (c: string) => {
    setCor(c);
    definirMarca(c);
  };
  const ir = (id: string) => {
    setArea(id);
    return false;
  };

  return (
    <div className="mz">
      <div className="gal-topo">
        <BarraTopo
          nome="Marco Zero UI"
          areas={[
            { id: 'entrada', texto: 'Entrada', href: '#entrada' },
            { id: 'dados', texto: 'Dados', href: '#dados' },
            { id: 'navegacao', texto: 'Navegação', href: '#navegacao' },
            { id: 'retorno', texto: 'Retorno', href: '#retorno' },
          ]}
          fim={<span className="mz-etiqueta">versão 0.1 · dados de exemplo</span>}
        />
      </div>
      <main className="gal">
        <div className="gal-abre">
          <h1 className="mz-titulo-tela">Você fala a tela. Ela sai pronta.</h1>
          <p>Estas são as 35 peças que o Claude usa para montar a sua tela. Todas funcionam: clique, digite e troque a cor para ver.</p>
        </div>

        <div className="gal-controle">
          <span className="mz-etiqueta">a cor de destaque do aluno</span>
          <div className="gal-cores">
            {CORES.map(([c, n]) => (
              <button key={c} type="button" className="gal-cor" style={{ background: c }} aria-label={n} aria-pressed={cor === c} onClick={() => trocarCor(c)} />
            ))}
          </div>
          <Chave
            isSelected={movimento}
            onChange={(v) => {
              setMovimento(v);
              definirMovimento(v);
            }}
          >
            Movimento ligado, mesmo com a animação do aparelho desligada
          </Chave>
        </div>

        <div className="gal-prova">
          <Comando passos={[{ texto: 'lendo o seu pedido' }, { texto: 'montando as telas' }, { texto: 'pronto pra testar', pronto: true }]}>crie a lista de reservas do dia</Comando>
          <div className="tela--dentro" style={{ marginTop: 16 }}>
            <TelaReservas dentro />
          </div>
        </div>

        <section className="gal-secao" id="acoes">
          <h2 className="mz-titulo-secao">Ações</h2>
          <p>O que a pessoa manda a tela fazer.</p>
          <div className="gal-grade">
            <Peca nome="Botão">
              <div className="gal-fila">
                <Botao variante="criar" icone={<Plus />}>Nova reserva</Botao>
                <Botao variante="principal">Criar reserva</Botao>
                <Botao>Cancelar</Botao>
                <Botao variante="quieto">Limpar filtros</Botao>
                <Botao variante="perigo">Apagar reserva</Botao>
                <Botao
                  variante="principal"
                  carregando={carregando}
                  onPress={() => {
                    setCarregando(true);
                    setTimeout(() => {
                      setCarregando(false);
                      avisar({ texto: 'Reserva gravada.' });
                    }, 1800);
                  }}
                >
                  {carregando ? 'Gravando' : 'Gravar e ver o giro'}
                </Botao>
              </div>
            </Peca>
            <Peca nome="Menu">
              <div className="gal-fila">
                <Menu
                  rotulo="Mais ações da reserva"
                  aoEscolher={(id) => avisar({ texto: `Você escolheu: ${id}.` })}
                  acoes={[
                    { id: 'editar', texto: 'Editar reserva', icone: <Pencil /> },
                    { id: 'trocar', texto: 'Trocar de mesa', icone: <ArrowLeftRight /> },
                    { id: 'reenviar', texto: 'Reenviar o aviso', icone: <Send /> },
                    { id: 'cancelar', texto: 'Cancelar reserva', icone: <CircleX />, perigo: true },
                  ]}
                />
                <span className="mz-apoio">As ações de apoio da linha.</span>
              </div>
            </Peca>
          </div>
        </section>

        <section className="gal-secao" id="entrada">
          <h2 className="mz-titulo-secao">Entrada</h2>
          <p>Onde a pessoa escreve e escolhe.</p>
          <div className="gal-grade">
            <Peca nome="Campo">
              <div className="gal-coluna">
                <Campo rotulo="nome do titular" icone={<User />} obrigatorio dica="Como está no documento" ajuda="Aparece na lista da recepção." value={nome} onChange={setNome} />
                <Campo rotulo="telefone" icone={<Phone />} value={telefone} onChange={setTelefone} erro={telefone.replace(/\D/g, '').length < 11 ? 'Faltam números. Use DDD e 9 dígitos.' : undefined} ajuda="Só para a recepção ligar." />
                <Campo rotulo="código da reserva" icone={<Hash />} value="R-2041" isDisabled ajuda="Gerado pelo sistema." />
              </div>
            </Peca>
            <Peca nome="Busca e campo compacto">
              <div className="gal-coluna">
                <Busca rotulo="Buscar por nome" dica="Nome do titular" value={busca} onChange={setBusca} />
                <Campo forma="compacto" rotulo="Nome do titular" dica="Como está no documento" value={nome} onChange={setNome} />
              </div>
            </Peca>
            <Peca nome="Número e data">
              <div className="gal-coluna">
                <CampoNumero rotulo="pessoas" icone={<Users />} unidade="pessoa" minValue={1} maxValue={40} value={pessoas} onChange={(v) => Number.isFinite(v) && setPessoas(v)} ajuda="De 1 a 40." />
                <CampoData rotulo="data" valor={data} aoMudar={setData} />
              </div>
            </Peca>
            <Peca nome="Seletor e filtro">
              <div className="gal-coluna">
                <Filtro forma="bloco" rotulo="unidade" icone={<MapPin />} valor={unidade} aoMudar={setUnidade} opcoes={['Centro', 'Lago', 'Asa Norte'].map((u) => ({ id: u, texto: u }))} />
                <Seletor rotulo="estado do país" icone={<MapPin />} valor={regiao} aoMudar={setRegiao} opcoes={[{ id: 'df', texto: 'Distrito Federal' }, { id: 'go', texto: 'Goiás' }, { id: 'mg', texto: 'Minas Gerais' }, { id: 'sp', texto: 'São Paulo' }, { id: 'ac', texto: 'Acre' }]} />
                <Filtro rotulo="Estado" valor={estado} aoMudar={setEstado} opcoes={[{ id: 'Todas', texto: 'Todas', conta: 7 }, { id: 'Aguardando', texto: 'Aguardando', conta: 4 }, { id: 'Chegou', texto: 'Chegou', conta: 2 }]} />
              </div>
            </Peca>
            <Peca nome="Chave, caixa de marcar e opções">
              <div className="gal-coluna">
                <Chave forma="bloco" rotulo="aviso" icone={<MessageCircle />} isSelected={chave} onChange={setChave}>Avisar o titular por WhatsApp</Chave>
                <CaixaMarcar isSelected={crianca} onChange={setCrianca}>Tem criança na mesa</CaixaMarcar>
                <Opcoes rotulo="Como o titular fica sabendo" valor={canal} aoMudar={setCanal} opcoes={[{ id: 'whatsapp', titulo: 'WhatsApp', apoio: 'Chega na hora em que a reserva é criada.' }, { id: 'email', titulo: 'E-mail', apoio: 'Vai para o endereço do cadastro.' }, { id: 'nada', titulo: 'Sem aviso', apoio: 'A recepção avisa por telefone.' }]} />
              </div>
            </Peca>
            <Peca nome="Área de texto, fichas e envio">
              <div className="gal-coluna">
                <AreaTexto rotulo="observação" icone={<FileText />} value={obs} onChange={setObs} limite={280} ajuda="Aparece para a recepção no dia." />
                <Fichas rotulo="mesas" icone={<LayoutGrid />} valores={mesas} aoMudar={setMesas} dica="Outra mesa" nomeDoItem="a mesa" ajuda="Digite o número e aperte Enter." limpar={(t) => t.replace(/\D/g, '')} />
                <EnvioArquivo titulo="Arraste a foto do comprovante" regra="jpg ou png, até 5 mb" aceita={['image/png', 'image/jpeg']} aoEscolher={(lista) => setArquivos((a) => [...a, ...lista.map((f) => f.name)])} />
                {arquivos.map((a) => (
                  <ArquivoEnviado key={a} nome={a} detalhe="recebido nesta página, sem envio de verdade" aoRemover={() => setArquivos((l) => l.filter((x) => x !== a))} />
                ))}
              </div>
            </Peca>
          </div>
        </section>

        <section className="gal-secao" id="dados">
          <h2 className="mz-titulo-secao">Dados</h2>
          <p>Como a tela mostra o que sabe. A tabela está na tela de prova, lá em cima.</p>
          <div className="gal-grade">
            <section className="gal-peca gal-peca--larga gal-peca--mesa">
              <Cartoes>
                <Cartao rotulo="reservas de hoje" numero="6" nota="2 a mais que na segunda passada" icone={<Calendar />} assunto="resultado" />
                <Cartao rotulo="pessoas esperadas" numero="32" nota="maior mesa: 10 pessoas" icone={<Users />} assunto="pessoas" />
                <Cartao rotulo="já chegaram" numero="2" unidade="de 6" nota="próxima às 19h30" icone={<User />} assunto="atividade" />
                <Cartao rotulo="gasto com avisos" numero="R$ 12,60" nota="28 avisos por WhatsApp" icone={<Send />} assunto="dinheiro" />
                <Cartao rotulo="avaliações" numero="sem dado" nota="a pesquisa sai depois das 22h" icone={<FileText />} semDado />
              </Cartoes>
            </section>
            <Peca nome="Barras contra a meta" larga>
              <BarrasMeta pergunta="Em que dias a casa bateu a meta de 40 reservas?" apoio="Reservas por dia na semana de 23 a 29/11. Dados de exemplo." meta={40} teto={70} barras={[['seg', 22], ['ter', 28], ['qua', 31], ['qui', 44], ['sex', 58], ['sáb', 64], ['dom', 37]].map(([rotulo, valor]) => ({ rotulo: String(rotulo), valor: Number(valor) }))} />
            </Peca>
            <Peca nome="Selo">
              <div className="gal-fila">
                <Selo>aguardando</Selo>
                <Selo tom="positivo">chegou</Selo>
                <Selo tom="perigo">cancelada</Selo>
                <Selo tom="atencao">atrasada</Selo>
                <Selo tom="info">criada hoje</Selo>
              </div>
            </Peca>
            <Peca nome="Progresso e etapas">
              <div className="gal-coluna" style={{ gap: 24 }}>
                <Progresso rotulo="Enviando 184 avisos" feito={118} total={184} nota="Parou às 20h10 por causa do limite por hora. Volta sozinho às 21h00." />
                <Etapas etapas={['Planejar', 'Prototipar', 'Construir', 'Refinar']} atual={3} />
              </div>
            </Peca>
            <Peca nome="Paginação">
              <Paginacao pagina={pagina} totalDeLinhas={240} porPagina={20} aoMudar={setPagina} />
            </Peca>
            <Peca nome="Estado vazio">
              <Vazio titulo="Nenhuma reserva com esse filtro" acao={<Botao>Limpar filtros</Botao>}>A busca não achou ninguém na unidade Centro.</Vazio>
            </Peca>
            <Peca nome="Esqueleto" larga mesa>
              <EsqueletoTabela colunas={[{ titulo: 'Titular', tipo: 'chave' }, { titulo: 'Hora', tipo: 'marco' }, { titulo: 'Pessoas', tipo: 'numero' }, { titulo: 'Unidade' }, { titulo: 'Estado', tipo: 'estado' }]} />
            </Peca>
          </div>
        </section>

        <section className="gal-secao" id="navegacao">
          <h2 className="mz-titulo-secao">Navegação</h2>
          <p>Como a pessoa anda pelo sistema.</p>
          <div className="gal-grade">
            <Peca nome="Abas" larga>
              <Abas rotulo="Período" atual={aba} aoMudar={setAba} abas={[{ id: 'hoje', texto: 'Hoje', conta: 7 }, { id: 'amanha', texto: 'Amanhã', conta: 12 }, { id: 'semana', texto: 'Esta semana', conta: 48 }, { id: 'canceladas', texto: 'Canceladas', conta: 3 }]}>
                <p className="mz-apoio" style={{ paddingTop: 16 }}>Você está vendo: {aba}.</p>
              </Abas>
            </Peca>
            <Peca nome="Barra do topo" larga mesa>
              <BarraTopo nome="Sua Empresa" areas={AREAS} atual={area} aoIr={ir} fim={<span className="mz-avatar" aria-label="Conta de Helena Prado">HP</span>} />
            </Peca>
            <Peca nome="Menu lateral" mesa>
              <MenuLateral atual={area} aoIr={ir} grupos={[{ titulo: 'operação', areas: AREAS }, { titulo: 'gestão', areas: [{ id: 'relatorios', texto: 'Relatórios', href: '#navegacao', icone: <ChartColumn /> }] }]} />
            </Peca>
            <Peca nome="Barra de baixo" mesa>
              <div style={{ maxWidth: 390 }}>
                <BarraInferior areas={AREAS} atual={area} aoIr={ir} />
              </div>
            </Peca>
          </div>
        </section>

        <section className="gal-secao" id="retorno">
          <h2 className="mz-titulo-secao">Retorno</h2>
          <p>Como a tela responde ao que a pessoa fez.</p>
          <div className="gal-grade">
            <Peca nome="Janela">
              <div className="gal-fila">
                <Botao onPress={() => setJanela(true)}>Abrir a janela</Botao>
              </div>
              <Janela
                aberta={janela}
                aoMudar={setJanela}
                titulo="Cancelar a reserva de Ana Souza?"
                apoio="A mesa 12 volta a ficar livre às 18h30."
                icone={<CircleX />}
                acoes={
                  <>
                    <Botao autoFocus onPress={() => setJanela(false)}>Manter a reserva</Botao>
                    <Botao variante="perigo" onPress={() => { setJanela(false); avisar({ texto: 'Reserva de Ana Souza cancelada.', acao: { texto: 'Desfazer', aoPressionar: () => undefined } }); }}>Cancelar reserva</Botao>
                  </>
                }
              >
                <p className="mz-apoio">O titular não é avisado sozinho. Para avisar, use "Reenviar o aviso" no menu da linha.</p>
              </Janela>
            </Peca>
            <Peca nome="Aviso">
              <div className="gal-fila">
                <Botao onPress={() => avisar({ texto: 'Baixa de Ana Souza feita.', acao: { texto: 'Desfazer', aoPressionar: () => undefined } })}>Mostrar aviso</Botao>
                <Botao onPress={() => avisar({ tom: 'erro', texto: 'A reserva não foi gravada. O que você digitou continua no formulário.', acao: { texto: 'Tentar de novo', aoPressionar: () => undefined } })}>Mostrar erro</Botao>
              </div>
            </Peca>
            <Peca nome="Dica">
              <div className="gal-fila">
                <Dica texto="Reenviar o aviso por WhatsApp">
                  <Botao soIcone icone={<Send />}>Reenviar o aviso</Botao>
                </Dica>
                <span className="mz-apoio">Pare o mouse em cima ou chegue com a tecla Tab.</span>
              </div>
            </Peca>
          </div>
        </section>
        <section className="gal-secao" id="painel">
          <h2 className="mz-titulo-secao">Do painel</h2>
          <p>As cinco peças que o primeiro produto real pediu.</p>
          <div className="gal-grade">
            <Peca nome="Período e data com hora">
              <div className="gal-coluna">
                <CampoPeriodo rotulo="Período" valor={periodo} aoMudar={setPeriodo} maximo={new DataDoCalendario(2026, 11, 30)} />
                <CampoDataHora rotulo="dia e hora da aula" valor={aula} aoMudar={setAula} obrigatorio ajuda="Horário de Brasília." />
              </div>
            </Peca>
            <Peca nome="Alerta em linha">
              <div className="gal-coluna">
                <Alerta tom="atencao" titulo="Conserte primeiro: taxa de clique, 0,6%">O anúncio não está parando o dedo. Troque os 3 primeiros segundos.</Alerta>
                <Alerta tom="perigo" titulo="Números da Meta indisponíveis">Inscritos e Ideias seguem funcionando.</Alerta>
                <Alerta tom="positivo" titulo="Tudo dentro da meta">Nada para mudar agora.</Alerta>
              </div>
            </Peca>
            <Peca nome="Recolhível e botão que é link">
              <div className="gal-coluna">
                <div className="mz-mesa" style={{ padding: 12, borderRadius: 12 }}>
                  <Recolhivel titulo="Todos os números, em tabela">
                    <p className="mz-apoio">A tabela fica por último e recolhida. O painel abre com o gráfico.</p>
                  </Recolhivel>
                </div>
                <div className="gal-fila">
                  <BotaoLink href="#painel">Baixar planilha</BotaoLink>
                </div>
              </div>
            </Peca>
          </div>
        </section>
      </main>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <Idioma locale="pt-BR">
    <Avisos>
      <Galeria />
    </Avisos>
  </Idioma>,
);

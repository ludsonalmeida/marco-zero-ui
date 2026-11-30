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

// Peças de dados: tabela, selo, estado vazio, cartão de número, barras contra a meta, progresso, etapas, paginação e esqueleto.
import type { CSSProperties, ReactNode } from 'react';
import { Button } from 'react-aria-components';
import { Caminhos, IconeCerto, IconeDireita, IconeEsquerda } from './icones';

const junta = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ');

export type Tom = 'neutro' | 'positivo' | 'perigo' | 'atencao' | 'info';

/* ───────── Selo ───────── */
export interface SeloProps {
  /** neutro: ainda vai acontecer. positivo: aconteceu. perigo: cancelado. atencao: atrasado. info: uma marca a mais. */
  tom?: Tom;
  /** Uma ou duas palavras, em minúsculas. */
  children: ReactNode;
  /** Toca a animação de troca. Use quando o estado acabou de mudar. */
  trocou?: boolean;
}
export function Selo({ tom = 'neutro', children, trocou }: SeloProps) {
  return <span className={junta('mz-selo', tom !== 'neutro' && `mz-selo--${tom}`, trocou && 'mz-selo--trocou')}>{children}</span>;
}

/* ───────── Vazio ───────── */
export interface VazioProps {
  /** O que está vazio. */
  titulo: string;
  /** Por que está vazio. */
  children?: ReactNode;
  /** A ação para sair dali: limpar o filtro ou criar o primeiro item. */
  acao?: ReactNode;
}
export function Vazio({ titulo, children, acao }: VazioProps) {
  return (
    <div className="mz-vazio">
      <Caminhos />
      <h3 className="mz-titulo-peca">{titulo}</h3>
      {children ? <p className="mz-apoio">{children}</p> : null}
      {acao}
    </div>
  );
}

/* ───────── Tabela ───────── */
export interface Coluna<L> {
  id: string;
  titulo: string;
  /** chave: o nome da linha. marco: o dado que ordena a lista, como a hora. estado: o selo. numero: letra de máquina. acao: o botão. */
  tipo?: 'chave' | 'marco' | 'estado' | 'numero' | 'acao' | 'texto';
  /** O que aparece na célula. Sem isso, usa linha[id]. */
  celula?: (linha: L) => ReactNode;
  /** Esconde o título da coluna de quem enxerga (a coluna de ação). */
  tituloEscondido?: boolean;
}
export interface TabelaProps<L> {
  /** Nome da tabela para leitor de tela. */
  rotulo: string;
  colunas: Coluna<L>[];
  linhas: L[];
  idDe: (linha: L) => string;
  /** Pinta o marco no celular conforme o estado da linha. */
  tomDe?: (linha: L) => Tom;
  /** O que mostrar sem linhas. Use a peça Vazio. */
  vazio?: ReactNode;
  /** Ids das linhas que acabaram de nascer: piscam uma vez em lima. */
  novas?: ReadonlySet<string>;
}
export function Tabela<L>({ rotulo, colunas, linhas, idDe, tomDe, vazio, novas }: TabelaProps<L>) {
  if (linhas.length === 0 && vazio) return <div className="mz-tabela"><div style={{ background: 'var(--mz-papel)', borderRadius: 'var(--mz-raio-g)' }}>{vazio}</div></div>;
  const classe = (c: Coluna<L>) => junta(c.tipo === 'chave' && 'mz-col-chave', c.tipo === 'marco' && 'mz-col-numero mz-col-marco', c.tipo === 'numero' && 'mz-col-numero', c.tipo === 'estado' && 'mz-col-estado', c.tipo === 'acao' && 'mz-col-acao') || undefined;
  return (
    <div className="mz-tabela">
      <table aria-label={rotulo}>
        <thead>
          <tr>
            {colunas.map((c) => (
              <th key={c.id} scope="col">
                {c.tituloEscondido ? <span className="mz-so-leitor">{c.titulo}</span> : c.titulo.toLowerCase()}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {linhas.map((l) => {
            const id = idDe(l);
            return (
              <tr key={id} data-linha={id} className={junta(`mz-linha--${tomDe?.(l) ?? 'neutro'}`, novas?.has(id) && 'mz-linha-nova')}>
                {colunas.map((c) => {
                  const conteudo = c.celula ? c.celula(l) : ((l as Record<string, ReactNode>)[c.id] ?? null);
                  return (
                    <td key={c.id} className={classe(c)}>
                      {c.tipo === 'acao' ? conteudo || null : (
                        <>
                          <span className="mz-tabela__rotulo">{c.titulo.toLowerCase()}</span>
                          {conteudo}
                        </>
                      )}
                    </td>
                  );
                })}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

/* ───────── Assunto ───────── */
/** pessoas: quem entra ou segue. atividade: o que fizeram. dinheiro: gasto e custo. resultado: o número que a tela existe para mostrar. tempo: data e o que é neutro. */
export type Assunto = 'pessoas' | 'atividade' | 'dinheiro' | 'resultado' | 'tempo';
/** O quadrado colorido com o ícone: a âncora que diz do que o bloco fala antes de a pessoa ler. */
export function IconeDeAssunto({ assunto = 'tempo', children }: { assunto?: Assunto; children: ReactNode }) {
  return (
    <span className={`mz-assunto mz-assunto--${assunto}`} aria-hidden="true">
      {children}
    </span>
  );
}

/* ───────── Cartão de número ───────── */
export interface CartaoProps {
  rotulo: string;
  numero: ReactNode;
  unidade?: string;
  /** Uma frase que diz se o número é bom ou ruim. */
  nota?: ReactNode;
  /** Um cartão por linha pode ser pintado para dar ênfase. */
  tom?: 'papel' | 'destaque' | 'tinta';
  /** O ícone que guia o olho antes da leitura. Todo cartão tem. */
  icone?: ReactNode;
  /** Do que o número fala. Dá a cor do quadrado do ícone. */
  assunto?: Assunto;
  /** Sem dado: o número fica cinza e menor e o quadrado apaga, para o que tem valor saltar. */
  semDado?: boolean;
}
export function Cartao({ rotulo, numero, unidade, nota, tom = 'papel', icone, assunto = 'tempo', semDado }: CartaoProps) {
  return (
    <div className={junta('mz-cartao', tom !== 'papel' && `mz-cartao--${tom}`, semDado && 'mz-cartao--vazio')}>
      {icone ? <IconeDeAssunto assunto={assunto}>{icone}</IconeDeAssunto> : null}
      <span className="mz-cartao__rotulo">{rotulo}</span>
      <span className="mz-cartao__numero">
        {numero}
        {unidade ? <small>{unidade}</small> : null}
      </span>
      {nota ? <span className="mz-cartao__nota">{nota}</span> : null}
    </div>
  );
}
export function Cartoes({ children }: { children: ReactNode }) {
  return <div className="mz-cartoes">{children}</div>;
}

/* ───────── Barras contra a meta ───────── */
export interface BarrasMetaProps {
  /** O título é a pergunta que o gráfico responde. */
  pergunta: string;
  /** Período e origem do dado. */
  apoio?: string;
  barras: { rotulo: string; valor: number }[];
  meta: number;
  /** O valor que enche a barra inteira. Sem isso, usa o maior valor. */
  teto?: number;
  /** Como escrever o número: (40) vira "40" ou "R$ 3,00". */
  formato?: (n: number) => string;
  /** true quando menos é melhor (custo). */
  menosEhMelhor?: boolean;
}
export function BarrasMeta({ pergunta, apoio, barras, meta, teto, formato = (n) => String(n), menosEhMelhor }: BarrasMetaProps) {
  const cheio = teto ?? Math.max(meta, ...barras.map((b) => b.valor)) * 1.1;
  const bateu = (v: number) => (menosEhMelhor ? v <= meta : v >= meta);
  return (
    <div className="mz-grafico">
      <h3 className="mz-titulo-peca">{pergunta}</h3>
      {apoio ? <p className="mz-apoio">{apoio}</p> : null}
      <div className="mz-barras" style={{ '--meta': `${Math.min(100, (meta / cheio) * 100)}%` } as CSSProperties}>
        {barras.map((b) => (
          <div key={b.rotulo} className={junta('mz-barra', bateu(b.valor) && 'mz-barra--bateu')}>
            <span className="mz-barra__dia">{b.rotulo}</span>
            <span className="mz-barra__trilho">
              <span className="mz-barra__cheio" style={{ width: `${Math.min(100, (b.valor / cheio) * 100)}%` }} />
            </span>
            <span className="mz-barra__valor">{formato(b.valor)}</span>
            <span className="mz-barra__nota">{bateu(b.valor) ? 'bateu' : `${menosEhMelhor ? 'passou' : 'faltou'} ${formato(Math.abs(meta - b.valor))}`}</span>
          </div>
        ))}
        <span className="mz-barras__meta">
          <span>meta {formato(meta)}</span>
        </span>
      </div>
    </div>
  );
}

/* ───────── Progresso e etapas ───────── */
export interface ProgressoProps {
  /** O que está andando. */
  rotulo: string;
  feito: number;
  total: number;
  /** Se parou, o motivo e a hora em que volta. */
  nota?: ReactNode;
}
export function Progresso({ rotulo, feito, total, nota }: ProgressoProps) {
  const pct = total > 0 ? Math.min(100, (feito / total) * 100) : 0;
  return (
    <div className="mz-andamento">
      <div className="mz-andamento__topo">
        <span>{rotulo}</span>
        <span className="mz-numero">
          {feito.toLocaleString('pt-BR')} de {total.toLocaleString('pt-BR')}
        </span>
      </div>
      <span className="mz-progresso" role="progressbar" aria-label={rotulo} aria-valuenow={feito} aria-valuemin={0} aria-valuemax={total}>
        <span className="mz-progresso__cheio" style={{ width: `${pct}%` }} />
      </span>
      {nota ? <span className="mz-apoio">{nota}</span> : null}
    </div>
  );
}
export interface EtapasProps {
  etapas: string[];
  /** Posição da etapa atual, começando em 1. */
  atual: number;
}
export function Etapas({ etapas, atual }: EtapasProps) {
  return (
    <ol className="mz-etapas">
      {etapas.map((e, i) => {
        const n = i + 1;
        return (
          <li key={e} className={n < atual ? 'is-feita' : n === atual ? 'is-atual' : undefined} aria-current={n === atual ? 'step' : undefined}>
            <span className="mz-etapas__ponto">{n < atual ? <IconeCerto /> : n}</span>
            {e}
          </li>
        );
      })}
    </ol>
  );
}

/* ───────── Paginação ───────── */
export interface PaginacaoProps {
  pagina: number;
  totalDeLinhas: number;
  porPagina: number;
  aoMudar: (pagina: number) => void;
}
export function Paginacao({ pagina, totalDeLinhas, porPagina, aoMudar }: PaginacaoProps) {
  const paginas = Math.max(1, Math.ceil(totalDeLinhas / porPagina));
  const de = totalDeLinhas === 0 ? 0 : (pagina - 1) * porPagina + 1;
  const ate = Math.min(totalDeLinhas, pagina * porPagina);
  const mostrar = new Set([1, paginas, pagina - 1, pagina, pagina + 1].filter((p) => p >= 1 && p <= paginas));
  const lista = [...mostrar].sort((a, b) => a - b);
  return (
    <div className="mz-paginas">
      <span className="mz-etiqueta">
        linhas {de.toLocaleString('pt-BR')} a {ate.toLocaleString('pt-BR')} de {totalDeLinhas.toLocaleString('pt-BR')}
      </span>
      <nav aria-label="Páginas">
        <Button className="mz-botao mz-botao--secundario mz-botao--p mz-botao--icone" aria-label="Página anterior" isDisabled={pagina <= 1} onPress={() => aoMudar(pagina - 1)}>
          <IconeEsquerda />
        </Button>
        {lista.map((p, i) => (
          <span key={p} style={{ display: 'contents' }}>
            {i > 0 && p - lista[i - 1] > 1 ? <span className="mz-pagina mz-pagina--pulo">…</span> : null}
            <Button className={junta('mz-pagina', p === pagina && 'is-atual')} aria-current={p === pagina ? 'page' : undefined} aria-label={`Página ${p}`} onPress={() => aoMudar(p)}>
              {p}
            </Button>
          </span>
        ))}
        <Button className="mz-botao mz-botao--secundario mz-botao--p mz-botao--icone" aria-label="Próxima página" isDisabled={pagina >= paginas} onPress={() => aoMudar(pagina + 1)}>
          <IconeDireita />
        </Button>
      </nav>
    </div>
  );
}

/* ───────── Esqueleto ───────── */
export function Esqueleto({ largura = 120, selo }: { largura?: number | string; selo?: boolean }) {
  return <span className={junta('mz-osso', selo && 'mz-osso--selo')} style={selo ? undefined : { width: largura }} />;
}
/** A tabela carregando, com as mesmas colunas e a mesma altura de linha. */
export function EsqueletoTabela({ colunas, linhas = 3 }: { colunas: { titulo: string; tipo?: Coluna<unknown>['tipo'] }[]; linhas?: number }) {
  const larguras = [150, 120, 170, 140, 160];
  return (
    <div className="mz-tabela" aria-busy="true">
      <table>
        <thead>
          <tr>
            {colunas.map((c) => (
              <th key={c.titulo}>{c.tipo === 'acao' ? '' : c.titulo.toLowerCase()}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: linhas }, (_, i) => (
            <tr key={i}>
              {colunas.map((c) => (
                <td key={c.titulo}>{c.tipo === 'acao' ? null : <Esqueleto selo={c.tipo === 'estado'} largura={c.tipo === 'chave' ? larguras[i % 5] : c.tipo === 'numero' || c.tipo === 'marco' ? 48 : 88} />}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

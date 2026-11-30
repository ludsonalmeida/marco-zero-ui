// Peças de navegação: abas, barra do topo, menu lateral, barra de baixo e menu de ações.
import type { ReactNode } from 'react';
import { Button, Menu as MenuDoMotor, MenuItem, MenuTrigger, Popover, Separator, Tab, TabList, TabPanel, Tabs, type Key } from 'react-aria-components';
import { IconePontos } from './icones';

const junta = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ');

/* ───────── Abas ───────── */
export interface AbasProps {
  /** Nome do grupo de abas para leitor de tela. */
  rotulo: string;
  abas: { id: string; texto: string; conta?: number }[];
  atual: string;
  aoMudar: (id: string) => void;
  /** O conteúdo da aba atual. */
  children?: ReactNode;
}
export function Abas({ rotulo, abas, atual, aoMudar, children }: AbasProps) {
  return (
    <Tabs selectedKey={atual} onSelectionChange={(k: Key) => aoMudar(String(k))}>
      <TabList aria-label={rotulo} className="mz-abas">
        {abas.map((a) => (
          <Tab key={a.id} id={a.id} className="mz-aba">
            {a.texto}
            {a.conta != null ? <span className="mz-filtro__conta">{a.conta.toLocaleString('pt-BR')}</span> : null}
          </Tab>
        ))}
      </TabList>
      <TabPanel id={atual} className="mz-abas-painel">
        {children}
      </TabPanel>
    </Tabs>
  );
}

/* ───────── Barra do topo ───────── */
export interface Area {
  id: string;
  texto: string;
  href: string;
  icone?: ReactNode;
  conta?: string;
}
export interface BarraTopoProps {
  /** O símbolo do produto do aluno. */
  marca?: ReactNode;
  nome: string;
  /** De 3 a 5 áreas. Com mais, use o menu lateral. */
  areas?: Area[];
  atual?: string;
  /** O que fica à direita: busca, conta, sair. */
  fim?: ReactNode;
  /** Chamado ao clicar numa área. Se devolver false, o link não navega. */
  aoIr?: (id: string) => boolean | void;
}
export function BarraTopo({ marca, nome, areas = [], atual, fim, aoIr }: BarraTopoProps) {
  return (
    <header className="mz-topo">
      {marca ?? <span className="mz-topo__marca" />}
      <strong>{nome}</strong>
      {areas.length ? (
        <nav className="mz-topo__links" aria-label="Principal">
          {areas.map((a) => (
            <a
              key={a.id}
              href={a.href}
              className={a.id === atual ? 'is-atual' : undefined}
              aria-current={a.id === atual ? 'page' : undefined}
              onClick={(e) => {
                if (aoIr?.(a.id) === false) e.preventDefault();
              }}
            >
              {a.texto}
            </a>
          ))}
        </nav>
      ) : null}
      {fim ? <span className="mz-topo__fim">{fim}</span> : null}
    </header>
  );
}

/* ───────── Menu lateral ───────── */
export interface MenuLateralProps {
  grupos: { titulo?: string; areas: Area[] }[];
  atual?: string;
  aoIr?: (id: string) => boolean | void;
}
export function MenuLateral({ grupos, atual, aoIr }: MenuLateralProps) {
  return (
    <nav className="mz-lateral" aria-label="Áreas">
      {grupos.map((g, i) => (
        <div key={g.titulo ?? i} style={{ display: 'contents' }}>
          {g.titulo ? <span className="mz-etiqueta">{g.titulo.toLowerCase()}</span> : null}
          {g.areas.map((a) => (
            <a
              key={a.id}
              href={a.href}
              className={junta('mz-lateral__item', a.id === atual && 'is-atual')}
              aria-current={a.id === atual ? 'page' : undefined}
              onClick={(e) => {
                if (aoIr?.(a.id) === false) e.preventDefault();
              }}
            >
              {a.icone}
              <span>{a.texto}</span>
              {a.conta ? <span className="mz-lateral__conta">{a.conta}</span> : null}
            </a>
          ))}
        </div>
      ))}
    </nav>
  );
}

/* ───────── Barra de baixo ───────── */
export interface BarraInferiorProps {
  /** De 3 a 5 áreas, com ícone e uma palavra. */
  areas: Area[];
  atual?: string;
  aoIr?: (id: string) => boolean | void;
}
export function BarraInferior({ areas, atual, aoIr }: BarraInferiorProps) {
  return (
    <nav className="mz-inferior" aria-label="Áreas">
      {areas.map((a) => (
        <a
          key={a.id}
          href={a.href}
          className={junta('mz-inferior__item', a.id === atual && 'is-atual')}
          aria-current={a.id === atual ? 'page' : undefined}
          onClick={(e) => {
            if (aoIr?.(a.id) === false) e.preventDefault();
          }}
        >
          <span className="mz-inferior__icone">{a.icone}</span>
          {a.texto}
        </a>
      ))}
    </nav>
  );
}

/* ───────── Menu de ações ───────── */
export interface AcaoDeMenu {
  id: string;
  texto: string;
  icone?: ReactNode;
  /** Apaga ou cancela: vem por último, separada e em vermelho. */
  perigo?: boolean;
}
export interface MenuProps {
  /** Nome do botão para leitor de tela: "Mais ações da reserva". */
  rotulo: string;
  acoes: AcaoDeMenu[];
  aoEscolher: (id: string) => void;
  /** O ícone do botão. Sem isso, três pontos. */
  icone?: ReactNode;
}
export function Menu({ rotulo, acoes, aoEscolher, icone }: MenuProps) {
  const comuns = acoes.filter((a) => !a.perigo);
  const perigosas = acoes.filter((a) => a.perigo);
  const item = (a: AcaoDeMenu) => (
    <MenuItem key={a.id} id={a.id} textValue={a.texto} className={junta('mz-item', a.perigo && 'mz-item--perigo')}>
      {a.icone ? <span className="mz-item__icone">{a.icone}</span> : null}
      <span className="mz-item__texto">{a.texto}</span>
    </MenuItem>
  );
  return (
    <MenuTrigger>
      <Button className="mz-botao mz-botao--secundario mz-botao--icone" aria-label={rotulo}>
        {icone ?? <IconePontos />}
      </Button>
      <Popover className="mz mz-flutua" offset={6} placement="bottom end">
        <MenuDoMotor className="mz-lista" aria-label={rotulo} onAction={(k) => aoEscolher(String(k))} style={{ minWidth: 220 }}>
          {comuns.map(item)}
          {comuns.length && perigosas.length ? <Separator className="mz-lista__sep" /> : null}
          {perigosas.map(item)}
        </MenuDoMotor>
      </Popover>
    </MenuTrigger>
  );
}

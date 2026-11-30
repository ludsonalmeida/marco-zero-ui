// Peças que o primeiro produto real pediu (o painel do Marco Zero): alerta em linha, bloco recolhível,
// período com duas datas, data com hora e botão que é link.
import type { AnchorHTMLAttributes, ReactNode } from 'react';
import {
  Button,
  Calendar,
  CalendarCell,
  CalendarGrid,
  DateInput,
  DatePicker,
  DateRangePicker,
  DateSegment,
  Dialog,
  Disclosure,
  DisclosurePanel,
  FieldError,
  Group,
  Heading,
  Label,
  Popover,
  RangeCalendar,
  Text,
} from 'react-aria-components';
import type { CalendarDate, CalendarDateTime } from '@internationalized/date';
import { IconeAgenda, IconeAlerta, IconeCerto, IconeDireita, IconeEsquerda, IconeSeta } from './icones';

const junta = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ');

/* ───────── Alerta em linha ───────── */
export interface AlertaProps {
  /** neutro: informação. atencao: pede cuidado. perigo: algo deu errado. positivo: deu certo. info: uma marca a mais. */
  tom?: 'neutro' | 'atencao' | 'perigo' | 'positivo' | 'info';
  /** O que houve, em uma linha. */
  titulo?: ReactNode;
  /** O que foi preservado e como resolver. */
  children?: ReactNode;
}
export function Alerta({ tom = 'neutro', titulo, children }: AlertaProps) {
  return (
    <div className={junta('mz-alerta', tom !== 'neutro' && `mz-alerta--${tom}`)} role={tom === 'perigo' ? 'alert' : 'note'}>
      {tom === 'positivo' ? <IconeCerto /> : <IconeAlerta />}
      <div>
        {titulo ? <strong className="mz-alerta__titulo">{titulo}</strong> : null}
        {children ? <div className="mz-alerta__texto">{children}</div> : null}
      </div>
    </div>
  );
}

/* ───────── Recolhível ───────── */
export interface RecolhivelProps {
  titulo: ReactNode;
  children: ReactNode;
  abertoNoInicio?: boolean;
}
export function Recolhivel({ titulo, children, abertoNoInicio }: RecolhivelProps) {
  return (
    <Disclosure defaultExpanded={abertoNoInicio} className="mz-recolhe">
      <Heading style={{ margin: 0 }}>
        <Button slot="trigger" className="mz-recolhe__botao">
          <IconeSeta />
          {titulo}
        </Button>
      </Heading>
      <DisclosurePanel className="mz-recolhe__painel">{children}</DisclosurePanel>
    </Disclosure>
  );
}

/* ───────── Botão que é link ───────── */
export interface BotaoLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  variante?: 'criar' | 'principal' | 'secundario' | 'quieto';
  tamanho?: 'p' | 'm' | 'g';
  icone?: ReactNode;
}
/** Leva para outro endereço ou baixa um arquivo, com cara de botão. Para uma ação na tela, use o Botao. */
export function BotaoLink({ variante = 'secundario', tamanho = 'm', icone, children, className, ...resto }: BotaoLinkProps) {
  return (
    <a {...resto} className={junta('mz-botao', `mz-botao--${variante}`, tamanho !== 'm' && `mz-botao--${tamanho}`, className)}>
      {icone}
      {children}
    </a>
  );
}

const Mes = () => (
  <header className="mz-calendario__topo">
    <Heading style={{ font: 'inherit', margin: 0 }} />
    <span>
      <Button slot="previous" className="mz-botao mz-botao--quieto mz-botao--p mz-botao--icone" aria-label="Mês anterior">
        <IconeEsquerda />
      </Button>
      <Button slot="next" className="mz-botao mz-botao--quieto mz-botao--p mz-botao--icone" aria-label="Próximo mês">
        <IconeDireita />
      </Button>
    </span>
  </header>
);

/* ───────── Período ───────── */
export interface CampoPeriodoProps {
  /** Nome do campo. Fica escondido de quem enxerga quando o campo está numa barra de ferramentas. */
  rotulo: string;
  rotuloEscondido?: boolean;
  valor: { inicio: CalendarDate; fim: CalendarDate } | null;
  aoMudar: (valor: { inicio: CalendarDate; fim: CalendarDate } | null) => void;
  minimo?: CalendarDate;
  maximo?: CalendarDate;
}
export function CampoPeriodo({ rotulo, rotuloEscondido, valor, aoMudar, minimo, maximo }: CampoPeriodoProps) {
  return (
    <DateRangePicker
      value={valor ? { start: valor.inicio, end: valor.fim } : null}
      onChange={(v) => aoMudar(v ? { inicio: v.start as CalendarDate, fim: v.end as CalendarDate } : null)}
      minValue={minimo}
      maxValue={maximo}
      className="mz-campo"
    >
      <Label className={rotuloEscondido ? 'mz-so-leitor' : 'mz-campo__rotulo'}>{rotulo}</Label>
      <Group className="mz-periodo">
        <DateInput slot="start" className="mz-data-digitada">
          {(s) => <DateSegment segment={s} className="mz-segmento" />}
        </DateInput>
        <span className="mz-periodo__ate" aria-hidden="true">
          a
        </span>
        <DateInput slot="end" className="mz-data-digitada">
          {(s) => <DateSegment segment={s} className="mz-segmento" />}
        </DateInput>
        <Button className="mz-periodo__botao" aria-label="Abrir o calendário">
          <IconeAgenda />
        </Button>
      </Group>
      <Popover className="mz mz-flutua" offset={6} placement="bottom end">
        <Dialog aria-label={rotulo} style={{ outline: 'none' }}>
          <RangeCalendar className="mz-calendario" style={{ width: 320, marginTop: 0 }}>
            <Mes />
            <CalendarGrid weekdayStyle="narrow">{(dia) => <CalendarCell date={dia} className="mz-dia mz-dia--faixa" />}</CalendarGrid>
          </RangeCalendar>
        </Dialog>
      </Popover>
    </DateRangePicker>
  );
}

/* ───────── Data com hora ───────── */
export interface CampoDataHoraProps {
  rotulo: string;
  icone?: ReactNode;
  valor: CalendarDateTime | null;
  aoMudar: (valor: CalendarDateTime | null) => void;
  ajuda?: ReactNode;
  erro?: string;
  obrigatorio?: boolean;
}
/** Dia e hora, sempre de Brasília e em 24 horas. Dá para digitar ou escolher o dia no calendário. */
export function CampoDataHora({ rotulo, icone, valor, aoMudar, ajuda, erro, obrigatorio }: CampoDataHoraProps) {
  return (
    <DatePicker value={valor} onChange={(v) => aoMudar(v as CalendarDateTime | null)} granularity="minute" hourCycle={24} hideTimeZone isRequired={obrigatorio} isInvalid={!!erro} className="mz-campo-bloco">
      <Group className={junta('mz-bloco', erro && 'mz-bloco--erro')}>
        <span className="mz-bloco__icone">{icone ?? <IconeAgenda />}</span>
        <span className="mz-bloco__meio">
          <Label className="mz-bloco__rotulo">
            {rotulo}
            {obrigatorio ? <span className="mz-bloco__marca">obrigatório</span> : null}
          </Label>
          <DateInput className="mz-data-digitada mz-bloco__numero">{(s) => <DateSegment segment={s} className="mz-segmento" />}</DateInput>
        </span>
        <Button className="mz-passo" aria-label="Abrir o calendário">
          <IconeAgenda />
        </Button>
      </Group>
      {erro ? (
        <FieldError className="mz-bloco__ajuda">
          <span style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}>
            <IconeAlerta />
            {erro}
          </span>
        </FieldError>
      ) : ajuda ? (
        <Text slot="description" className="mz-bloco__ajuda">
          {ajuda}
        </Text>
      ) : null}
      <Popover className="mz mz-flutua" offset={6} placement="bottom end">
        <Dialog aria-label={rotulo} style={{ outline: 'none' }}>
          <Calendar className="mz-calendario" style={{ width: 320, marginTop: 0 }}>
            <Mes />
            <CalendarGrid weekdayStyle="narrow">{(dia) => <CalendarCell date={dia} className="mz-dia" />}</CalendarGrid>
          </Calendar>
        </Dialog>
      </Popover>
    </DatePicker>
  );
}

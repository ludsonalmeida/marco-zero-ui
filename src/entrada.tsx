// Peças de ação e de entrada: botão, campo, busca, área de texto, número, seletor, filtro, chave,
// caixa de marcar, opções, fichas, data, envio de arquivo e comando.
import { useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import {
  Button,
  Calendar,
  CalendarCell,
  CalendarGrid,
  Checkbox,
  Dialog,
  DialogTrigger,
  DropZone,
  FieldError,
  FileTrigger,
  Group,
  Heading,
  Input,
  Label,
  ListBox,
  ListBoxItem,
  NumberField,
  Popover,
  Radio,
  RadioGroup,
  SearchField,
  Select,
  SelectValue,
  Switch,
  Text,
  TextArea,
  TextField,
  type ButtonProps,
  type CheckboxProps,
  type Key,
  type NumberFieldProps,
  type SearchFieldProps,
  type SwitchProps,
  type TextFieldProps,
} from 'react-aria-components';
import type { CalendarDate } from '@internationalized/date';
import { IconeAlerta, IconeAgenda, IconeCerto, IconeDireita, IconeEsquerda, IconeFechar, IconeLupa, IconeMais, IconeMenos, IconeSeta, IconeSubir, Faisca } from './icones';

const junta = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ');

/* ───────── Botão ───────── */
export interface BotaoProps extends Omit<ButtonProps, 'className' | 'children'> {
  /** criar: faz nascer algo novo, um por tela. principal: confirma. secundario: saída segura e ação de linha. quieto: apoio. perigo: apaga. */
  variante?: 'criar' | 'principal' | 'secundario' | 'quieto' | 'perigo';
  tamanho?: 'p' | 'm' | 'g';
  icone?: ReactNode;
  /** Mostra o giro no lugar do ícone e trava o clique. A largura não muda se o texto for do mesmo tamanho. */
  carregando?: boolean;
  /** Botão só com ícone: o texto vira o nome para leitor de tela. */
  soIcone?: boolean;
  larguraTotal?: boolean;
  children: ReactNode;
}
export function Botao({ variante = 'secundario', tamanho = 'm', icone, carregando, soIcone, larguraTotal, children, ...resto }: BotaoProps) {
  return (
    <Button
      {...resto}
      isPending={carregando}
      aria-label={soIcone && typeof children === 'string' ? children : resto['aria-label']}
      className={junta('mz-botao', `mz-botao--${variante}`, tamanho !== 'm' && `mz-botao--${tamanho}`, soIcone && 'mz-botao--icone')}
      style={larguraTotal ? { width: '100%' } : undefined}
    >
      {carregando ? <span className="mz-giro" /> : icone}
      {soIcone ? null : children}
    </Button>
  );
}

/* ───────── partes comuns do campo em bloco ───────── */
function focarDentro(e: React.PointerEvent<HTMLElement>) {
  const alvo = e.target as HTMLElement;
  if (alvo.closest('input, textarea, button, [role="radio"], [role="switch"], label[data-rac]')) return;
  const campo = e.currentTarget.querySelector<HTMLElement>('input, textarea');
  if (campo) {
    e.preventDefault();
    campo.focus();
  }
}
interface Moldura {
  rotulo: string;
  icone?: ReactNode;
  /** Texto de apoio embaixo. A linha tem altura reservada, então o erro não empurra o botão. */
  ajuda?: ReactNode;
  /** Mensagem de erro: o que houve e como resolver. */
  erro?: string;
  /** Mostra "obrigatório" ao lado do rótulo. */
  obrigatorio?: boolean;
}
function Ajuda({ ajuda, erro, extra }: { ajuda?: ReactNode; erro?: string; extra?: ReactNode }) {
  if (erro)
    return (
      <FieldError className="mz-bloco__ajuda">
        <span style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}>
          <IconeAlerta />
          {erro}
        </span>
      </FieldError>
    );
  if (!ajuda && !extra) return null;
  return (
    <Text slot="description" className="mz-bloco__ajuda">
      <span>{ajuda}</span>
      {extra}
    </Text>
  );
}

/* ───────── Campo ───────── */
export interface CampoProps extends Omit<TextFieldProps, 'className' | 'children' | 'isInvalid' | 'isRequired'>, Moldura {
  /** bloco: para formulário. compacto: para barra de ferramentas. */
  forma?: 'bloco' | 'compacto';
  /** Exemplo dentro do campo. Não substitui o rótulo. */
  dica?: string;
}
export function Campo({ rotulo, icone, ajuda, erro, obrigatorio, forma = 'bloco', dica, ...resto }: CampoProps) {
  if (forma === 'compacto')
    return (
      <TextField {...resto} isRequired={obrigatorio} isInvalid={!!erro} className={junta('mz-campo', erro && 'mz-campo--erro', resto.isDisabled && 'mz-campo--desabilitado')}>
        <Label className="mz-campo__rotulo">
          {rotulo}
          {obrigatorio ? <span className="mz-campo__marca">obrigatório</span> : null}
        </Label>
        <span className="mz-campo__caixa" onPointerDown={focarDentro}>
          {icone}
          <Input className="mz-campo__entrada" placeholder={dica} />
        </span>
        {erro ? <FieldError className="mz-campo__ajuda">{erro}</FieldError> : ajuda ? <Text slot="description" className="mz-campo__ajuda">{ajuda}</Text> : null}
      </TextField>
    );
  return (
    <TextField {...resto} isRequired={obrigatorio} isInvalid={!!erro} className="mz-campo-bloco">
      <div className={junta('mz-bloco', erro && 'mz-bloco--erro', resto.isDisabled && 'mz-bloco--desabilitado')} onPointerDown={focarDentro}>
        {icone ? <span className="mz-bloco__icone">{icone}</span> : null}
        <span className="mz-bloco__meio">
          <Label className="mz-bloco__rotulo">
            {rotulo}
            {obrigatorio ? <span className="mz-bloco__marca">obrigatório</span> : null}
          </Label>
          <Input className="mz-bloco__entrada" placeholder={dica} />
        </span>
      </div>
      <Ajuda ajuda={ajuda} erro={erro} />
    </TextField>
  );
}

/* ───────── Busca ───────── */
export interface BuscaProps extends Omit<SearchFieldProps, 'className' | 'children'> {
  rotulo: string;
  /** Esconde o rótulo de quem enxerga, quando o lugar já diz o que a busca procura. */
  rotuloEscondido?: boolean;
  dica?: string;
}
export function Busca({ rotulo, rotuloEscondido, dica, ...resto }: BuscaProps) {
  return (
    <SearchField {...resto} className="mz-campo">
      <Label className={rotuloEscondido ? 'mz-so-leitor' : 'mz-campo__rotulo'}>{rotulo}</Label>
      <span className="mz-campo__caixa" onPointerDown={focarDentro}>
        <IconeLupa />
        <Input className="mz-campo__entrada" placeholder={dica} />
        {resto.value ? (
          <Button className="mz-campo__acao" aria-label="Limpar busca">
            <IconeFechar />
          </Button>
        ) : null}
      </span>
    </SearchField>
  );
}

/* ───────── Área de texto ───────── */
export interface AreaTextoProps extends Omit<TextFieldProps, 'className' | 'children' | 'isInvalid' | 'isRequired'>, Moldura {
  dica?: string;
  /** Limite de caracteres. Mostra o contador à direita da ajuda. */
  limite?: number;
}
export function AreaTexto({ rotulo, icone, ajuda, erro, obrigatorio, dica, limite, ...resto }: AreaTextoProps) {
  const tamanho = String(resto.value ?? '').length;
  return (
    <TextField {...resto} maxLength={limite} isRequired={obrigatorio} isInvalid={!!erro} className="mz-campo-bloco">
      <div className={junta('mz-bloco', 'mz-bloco--alto', erro && 'mz-bloco--erro')} onPointerDown={focarDentro}>
        {icone ? <span className="mz-bloco__icone">{icone}</span> : null}
        <span className="mz-bloco__meio">
          <Label className="mz-bloco__rotulo">{rotulo}</Label>
          <TextArea className="mz-bloco__entrada mz-bloco__texto" placeholder={dica} rows={3} />
        </span>
      </div>
      <Ajuda ajuda={ajuda} erro={erro} extra={limite ? <span className="mz-etiqueta">{tamanho} de {limite}</span> : undefined} />
    </TextField>
  );
}

/* ───────── Campo de número ───────── */
export interface CampoNumeroProps extends Omit<NumberFieldProps, 'className' | 'children' | 'isInvalid' | 'isRequired'>, Moldura {
  /** O que o número conta, no singular, para o leitor de tela: "pessoa" vira "Mais uma pessoa". */
  unidade?: string;
}
export function CampoNumero({ rotulo, icone, ajuda, erro, obrigatorio, unidade = 'unidade', ...resto }: CampoNumeroProps) {
  return (
    <NumberField {...resto} isRequired={obrigatorio} isInvalid={!!erro} className="mz-campo-bloco">
      <Group className={junta('mz-bloco', erro && 'mz-bloco--erro')} onPointerDown={focarDentro}>
        {icone ? <span className="mz-bloco__icone">{icone}</span> : null}
        <span className="mz-bloco__meio">
          <Label className="mz-bloco__rotulo">{rotulo}</Label>
          <Input className="mz-bloco__entrada mz-bloco__numero" inputMode="numeric" />
        </span>
        <span className="mz-bloco__passos">
          <Button slot="decrement" className="mz-passo" aria-label={`Menos uma ${unidade}`}>
            <IconeMenos />
          </Button>
          <Button slot="increment" className="mz-passo" aria-label={`Mais uma ${unidade}`}>
            <IconeMais />
          </Button>
        </span>
      </Group>
      <Ajuda ajuda={ajuda} erro={erro} />
    </NumberField>
  );
}

/* ───────── Seletor ───────── */
export interface Opcao {
  id: string;
  texto: string;
}
export interface SeletorProps extends Moldura {
  opcoes: Opcao[];
  valor: string | null;
  aoMudar: (id: string) => void;
  forma?: 'bloco' | 'compacto';
  /** Só na forma compacta: esconde o rótulo de quem enxerga. */
  rotuloEscondido?: boolean;
  dica?: string;
  desabilitado?: boolean;
}
export function Seletor({ rotulo, icone, ajuda, erro, opcoes, valor, aoMudar, forma = 'bloco', rotuloEscondido, dica = 'Escolha', desabilitado }: SeletorProps) {
  const lista = (
    <Popover className="mz mz-flutua" offset={6}>
      <ListBox className="mz-lista" items={opcoes}>
        {(o) => (
          <ListBoxItem id={o.id} textValue={o.texto} className="mz-item">
            <span className="mz-item__texto">{o.texto}</span>
            <IconeCerto />
          </ListBoxItem>
        )}
      </ListBox>
    </Popover>
  );
  const comum = { selectedKey: valor, onSelectionChange: (k: Key | null) => k != null && aoMudar(String(k)), isDisabled: desabilitado, isInvalid: !!erro, placeholder: dica };
  if (forma === 'compacto')
    return (
      <Select {...comum} className="mz-campo">
        <Label className={rotuloEscondido ? 'mz-so-leitor' : 'mz-campo__rotulo'}>{rotulo}</Label>
        <Button className="mz-seletor__botao">
          <SelectValue>{({ selectedText, isPlaceholder }) => (isPlaceholder ? dica : selectedText)}</SelectValue>
          <IconeSeta />
        </Button>
        {lista}
      </Select>
    );
  return (
    <Select {...comum} className="mz-campo-bloco">
      <Button className={junta('mz-bloco', erro && 'mz-bloco--erro')} style={{ cursor: 'pointer' }}>
        {icone ? <span className="mz-bloco__icone">{icone}</span> : null}
        <span className="mz-bloco__meio">
          <Label className="mz-bloco__rotulo" elementType="span">
            {rotulo}
          </Label>
          <SelectValue className="mz-bloco__valor">{({ selectedText, isPlaceholder }) => (isPlaceholder ? dica : selectedText)}</SelectValue>
        </span>
        <span className="mz-bloco__seta">
          <IconeSeta />
        </span>
      </Button>
      {lista}
      <Ajuda ajuda={ajuda} erro={erro} />
    </Select>
  );
}

/* ───────── Filtro ───────── */
export interface OpcaoFiltro extends Opcao {
  /** Quantos itens caem nessa opção. Vai na letra de máquina. */
  conta?: number;
}
export interface FiltroProps {
  /** Nome do grupo para leitor de tela e, na forma em bloco, o rótulo visível. */
  rotulo: string;
  opcoes: OpcaoFiltro[];
  valor: string;
  aoMudar: (id: string) => void;
  /** solto: numa barra de ferramentas. bloco: dentro de um formulário, com ícone e rótulo. */
  forma?: 'solto' | 'bloco';
  icone?: ReactNode;
  larguraTotal?: boolean;
}
export function Filtro({ rotulo, opcoes, valor, aoMudar, forma = 'solto', icone, larguraTotal }: FiltroProps) {
  const itens = opcoes.map((o) => (
    <Radio key={o.id} value={o.id} className="mz-filtro__item">
      {o.texto}
      {o.conta != null ? <span className="mz-filtro__conta">{o.conta}</span> : null}
    </Radio>
  ));
  if (forma === 'bloco')
    return (
      <div className="mz-campo-bloco">
        <RadioGroup value={valor} onChange={aoMudar} orientation="horizontal" className="mz-bloco">
          {icone ? <span className="mz-bloco__icone">{icone}</span> : null}
          <span className="mz-bloco__meio">
            <Label className="mz-bloco__rotulo">{rotulo}</Label>
          </span>
          <span className="mz-filtro">{itens}</span>
        </RadioGroup>
      </div>
    );
  return (
    <RadioGroup value={valor} onChange={aoMudar} orientation="horizontal" aria-label={rotulo} className={junta('mz-filtro', larguraTotal && 'mz-filtro--cheio')}>
      {itens}
    </RadioGroup>
  );
}

/* ───────── Chave ───────── */
export interface ChaveProps extends Omit<SwitchProps, 'className' | 'children'> {
  children: ReactNode;
  /** solta: uma linha com o texto. bloco: dentro de um formulário, com ícone e rótulo. */
  forma?: 'solta' | 'bloco';
  icone?: ReactNode;
  /** Rótulo em letra de máquina, só na forma em bloco. */
  rotulo?: string;
}
export function Chave({ children, forma = 'solta', icone, rotulo, ...resto }: ChaveProps) {
  if (forma === 'bloco')
    return (
      <div className="mz-campo-bloco">
        <Switch {...resto} className="mz-bloco mz-bloco--linha">
          {icone ? <span className="mz-bloco__icone">{icone}</span> : null}
          <span className="mz-bloco__meio">
            {rotulo ? <span className="mz-bloco__rotulo">{rotulo}</span> : null}
            <span className="mz-bloco__valor">{children}</span>
          </span>
          <span className="mz-chave">
            <span className="mz-chave__trilho" />
          </span>
        </Switch>
      </div>
    );
  return (
    <Switch {...resto} className="mz-chave">
      <span className="mz-chave__trilho" />
      {children}
    </Switch>
  );
}

/* ───────── Caixa de marcar ───────── */
export function CaixaMarcar({ children, ...resto }: Omit<CheckboxProps, 'className' | 'children'> & { children: ReactNode }) {
  return (
    <Checkbox {...resto} className="mz-marcar">
      <span className="mz-marcar__caixa">
        <IconeCerto />
      </span>
      {children}
    </Checkbox>
  );
}

/* ───────── Opções ───────── */
export interface OpcaoComApoio {
  id: string;
  titulo: string;
  apoio?: string;
}
export interface OpcoesProps {
  /** A pergunta. */
  rotulo: string;
  opcoes: OpcaoComApoio[];
  valor: string;
  aoMudar: (id: string) => void;
}
export function Opcoes({ rotulo, opcoes, valor, aoMudar }: OpcoesProps) {
  return (
    <RadioGroup value={valor} onChange={aoMudar} className="mz-opcoes">
      <Label className="mz-campo__rotulo">{rotulo}</Label>
      {opcoes.map((o) => (
        <Radio key={o.id} value={o.id} className="mz-opcao">
          <span className="mz-opcao__bola" />
          <span className="mz-opcao__texto">
            <strong>{o.titulo}</strong>
            {o.apoio ? <span>{o.apoio}</span> : null}
          </span>
        </Radio>
      ))}
    </RadioGroup>
  );
}

/* ───────── Fichas ───────── */
export interface FichasProps extends Moldura {
  valores: string[];
  aoMudar: (valores: string[]) => void;
  dica?: string;
  /** Como o leitor de tela chama cada ficha ao tirar: "a mesa" vira "Tirar a mesa 21". */
  nomeDoItem?: string;
  /** Devolve o valor limpo, ou vazio para recusar. */
  limpar?: (texto: string) => string;
}
export function Fichas({ rotulo, icone, ajuda, erro, valores, aoMudar, dica, nomeDoItem = 'o item', limpar = (t) => t.trim() }: FichasProps) {
  const [texto, setTexto] = useState('');
  const id = useId();
  const fechar = () => {
    const v = limpar(texto);
    if (v && !valores.includes(v)) aoMudar([...valores, v]);
    setTexto('');
  };
  const tecla = (e: KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' || e.key === ',') {
      e.preventDefault();
      fechar();
    } else if (e.key === 'Backspace' && texto === '' && valores.length) {
      aoMudar(valores.slice(0, -1));
    }
  };
  return (
    <div className="mz-campo-bloco">
      <div className={junta('mz-bloco', 'mz-bloco--alto', erro && 'mz-bloco--erro')} onPointerDown={focarDentro}>
        {icone ? <span className="mz-bloco__icone">{icone}</span> : null}
        <span className="mz-bloco__meio">
          <label className="mz-bloco__rotulo" htmlFor={id}>
            {rotulo}
          </label>
          <span className="mz-fichas">
            {valores.map((v) => (
              <span key={v} className="mz-ficha">
                {v}
                <button type="button" aria-label={`Tirar ${nomeDoItem} ${v}`} onClick={() => aoMudar(valores.filter((x) => x !== v))}>
                  <IconeFechar />
                </button>
              </span>
            ))}
            <input id={id} className="mz-bloco__entrada mz-fichas__entrada" value={texto} placeholder={dica} onChange={(e) => setTexto(e.target.value)} onKeyDown={tecla} onBlur={fechar} />
          </span>
        </span>
      </div>
      {erro || ajuda ? <span className="mz-bloco__ajuda">{erro ?? ajuda}</span> : null}
    </div>
  );
}

/* ───────── Campo de data ───────── */
export interface CampoDataProps extends Moldura {
  valor: CalendarDate | null;
  aoMudar: (data: CalendarDate) => void;
  minimo?: CalendarDate;
  maximo?: CalendarDate;
}
const porExtenso = new Intl.DateTimeFormat('pt-BR', { weekday: 'long', day: '2-digit', month: '2-digit', timeZone: 'UTC' });
export function CampoData({ rotulo, icone, ajuda, erro, valor, aoMudar, minimo, maximo }: CampoDataProps) {
  const [aberto, setAberto] = useState(false);
  const escrito = valor ? porExtenso.format(new Date(Date.UTC(valor.year, valor.month - 1, valor.day))) : 'Escolha a data';
  return (
    <div className="mz-campo-bloco">
      <DialogTrigger isOpen={aberto} onOpenChange={setAberto}>
        <Button className={junta('mz-bloco', erro && 'mz-bloco--erro')} style={{ cursor: 'pointer' }}>
          <span className="mz-bloco__icone">{icone ?? <IconeAgenda />}</span>
          <span className="mz-bloco__meio">
            <span className="mz-bloco__rotulo">{rotulo}</span>
            <span className="mz-bloco__valor">{escrito}</span>
          </span>
          <span className="mz-bloco__seta">
            <IconeSeta />
          </span>
        </Button>
        <Popover className="mz mz-flutua" offset={6} placement="bottom start">
          <Dialog aria-label={rotulo} style={{ outline: 'none' }}>
            <Calendar
              aria-label={rotulo}
              value={valor}
              minValue={minimo}
              maxValue={maximo}
              onChange={(d) => {
                aoMudar(d);
                setAberto(false);
              }}
              className="mz-calendario"
              style={{ width: 320, marginTop: 0 }}
            >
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
              <CalendarGrid weekdayStyle="narrow">{(dia) => <CalendarCell date={dia} className="mz-dia" />}</CalendarGrid>
            </Calendar>
          </Dialog>
        </Popover>
      </DialogTrigger>
      {erro || ajuda ? <span className="mz-bloco__ajuda">{erro ?? ajuda}</span> : null}
    </div>
  );
}

/* ───────── Envio de arquivo ───────── */
export interface EnvioArquivoProps {
  /** O que a pessoa deve enviar: "Arraste a foto do comprovante". */
  titulo: string;
  /** Formatos e tamanho, escritos antes do envio: "jpg ou png, até 5 mb". */
  regra: string;
  /** Tipos aceitos, como ["image/png", "image/jpeg"]. */
  aceita?: string[];
  varios?: boolean;
  aoEscolher: (arquivos: File[]) => void;
}
export function EnvioArquivo({ titulo, regra, aceita, varios, aoEscolher }: EnvioArquivoProps) {
  return (
    <DropZone
      className="mz-envio"
      onDrop={async (e) => {
        const arquivos = await Promise.all(e.items.filter((i) => i.kind === 'file').map((i) => (i as { getFile: () => Promise<File> }).getFile()));
        if (arquivos.length) aoEscolher(varios ? arquivos : arquivos.slice(0, 1));
      }}
    >
      {({ isDropTarget }) => (
        <>
          <span className="mz-envio__icone">
            <IconeSubir />
          </span>
          <strong>{isDropTarget ? 'Pode soltar' : titulo}</strong>
          {isDropTarget ? null : (
            <span className="mz-apoio">
              ou
              <FileTrigger acceptedFileTypes={aceita} allowsMultiple={varios} onSelect={(lista) => lista && aoEscolher(Array.from(lista))}>
                <Button className="mz-botao mz-botao--secundario mz-botao--p">Escolher arquivo</Button>
              </FileTrigger>
            </span>
          )}
          <span className="mz-etiqueta">{regra}</span>
        </>
      )}
    </DropZone>
  );
}
export interface ArquivoEnviadoProps {
  nome: string;
  /** "1,2 mb, enviado" ou "enviando, 64%". */
  detalhe: string;
  /** De 0 a 100. Sem valor, o arquivo já foi enviado. */
  progresso?: number;
  aoRemover?: () => void;
}
export function ArquivoEnviado({ nome, detalhe, progresso, aoRemover }: ArquivoEnviadoProps) {
  const enviando = progresso != null && progresso < 100;
  return (
    <div className="mz-arquivo">
      <span className={junta('mz-bloco__icone', !enviando && 'mz-bloco__icone--feito')}>{enviando ? <IconeSubir /> : <IconeCerto />}</span>
      <span className="mz-arquivo__meio">
        <strong>{nome}</strong>
        {enviando ? (
          <span className="mz-progresso" role="progressbar" aria-valuenow={progresso} aria-valuemin={0} aria-valuemax={100} aria-label={`Envio de ${nome}`}>
            <span className="mz-progresso__cheio" style={{ width: `${progresso}%` }} />
          </span>
        ) : null}
        <span className="mz-etiqueta">{detalhe}</span>
      </span>
      {aoRemover ? (
        <Button className="mz-botao mz-botao--quieto mz-botao--p mz-botao--icone" aria-label={enviando ? `Cancelar o envio de ${nome}` : `Remover ${nome}`} onPress={aoRemover}>
          <IconeFechar />
        </Button>
      ) : null}
    </div>
  );
}

/* ───────── Comando ───────── */
export interface ComandoProps {
  /** O pedido, em minúsculas, como quem digita. */
  children: ReactNode;
  /** O que a IA está fazendo. O último pode ser marcado como pronto e ganha a faísca. */
  passos?: { texto: string; pronto?: boolean }[];
}
export function Comando({ children, passos }: ComandoProps) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div ref={ref}>
      <div className="mz-comando">{children}</div>
      {passos?.length ? (
        <ul className="mz-passos" aria-live="polite">
          {passos.map((p) => (
            <li key={p.texto} className={p.pronto ? 'is-pronto' : 'is-feito'}>
              {p.pronto ? <Faisca /> : null}
              {p.texto}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

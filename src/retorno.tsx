// Peças de retorno: janela, aviso e dica.
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState, type ReactElement, type ReactNode } from 'react';
import { Button, Dialog, Heading, Modal, ModalOverlay, Tooltip, TooltipTrigger } from 'react-aria-components';
import { IconeAlerta, IconeCerto, IconeFechar } from './icones';

const junta = (...c: (string | false | null | undefined)[]) => c.filter(Boolean).join(' ');

/* ───────── Janela ───────── */
export interface JanelaProps {
  aberta: boolean;
  aoMudar: (aberta: boolean) => void;
  titulo: string;
  /** Uma frase dizendo o que vai acontecer. */
  apoio?: string;
  /** Ícone no quadrado do topo. */
  icone?: ReactNode;
  /** Os campos em bloco. */
  children: ReactNode;
  /** Os botões do rodapé. A ação principal fica por último, à direita. */
  acoes?: ReactNode;
  /** Dica do teclado no rodapé. */
  dica?: string;
  /** false para decisão obrigatória: clicar fora e Esc não fecham. */
  podeFechar?: boolean;
}
export function Janela({ aberta, aoMudar, titulo, apoio, icone, children, acoes, dica = 'esc fecha', podeFechar = true }: JanelaProps) {
  return (
    <ModalOverlay isOpen={aberta} onOpenChange={aoMudar} isDismissable={podeFechar} isKeyboardDismissDisabled={!podeFechar} className="mz mz-fundo-janela">
      <Modal className="mz-janela">
        <Dialog>
          <div className="mz-janela__topo">
            {icone ? <span className="mz-janela__icone">{icone}</span> : null}
            <div className="mz-janela__titulos">
              <Heading slot="title" className="mz-titulo-secao">
                {titulo}
              </Heading>
              {apoio ? <p className="mz-apoio">{apoio}</p> : null}
            </div>
            {podeFechar ? (
              <Button className="mz-botao mz-botao--quieto mz-botao--icone" aria-label="Fechar" onPress={() => aoMudar(false)}>
                <IconeFechar />
              </Button>
            ) : null}
          </div>
          <div className="mz-janela__corpo">{children}</div>
          {acoes ? (
            <div className="mz-janela__acoes">
              <span className="mz-etiqueta">{podeFechar ? dica : ''}</span>
              <span className="mz-janela__botoes">{acoes}</span>
            </div>
          ) : null}
        </Dialog>
      </Modal>
    </ModalOverlay>
  );
}

/* ───────── Aviso ───────── */
export interface PedidoDeAviso {
  /** A frase com o resultado: "Baixa de Ana Souza feita." */
  texto: string;
  tom?: 'neutro' | 'erro';
  /** A ação do aviso: desfazer ou tentar de novo. */
  acao?: { texto: string; aoPressionar: () => void };
  /** Quanto tempo fica na tela, em milissegundos. O padrão é 5 segundos, com ou sem botão. */
  duracao?: number;
}
interface AvisoVivo extends PedidoDeAviso {
  chave: number;
}
const Contexto = createContext<(a: PedidoDeAviso) => void>(() => {
  throw new Error('Envolva a tela com <Avisos> antes de usar useAviso().');
});

/** Devolve a função que mostra um aviso. Um por vez: o novo substitui o anterior. */
export function useAviso() {
  return useContext(Contexto);
}

export interface AvisosProps {
  children: ReactNode;
  /** true quando a tela tem barra de baixo: o aviso sobe para não ficar em cima dela. */
  acimaDaBarra?: boolean;
}
/** Envolve a tela e desenha o aviso da vez numa região fixa embaixo. */
export function Avisos({ children, acimaDaBarra }: AvisosProps) {
  const [aviso, setAviso] = useState<AvisoVivo | null>(null);
  const relogio = useRef<ReturnType<typeof setTimeout> | null>(null);
  const fechar = useCallback(() => {
    if (relogio.current) clearTimeout(relogio.current);
    setAviso(null);
  }, []);
  const avisar = useCallback(
    (a: PedidoDeAviso) => {
      if (relogio.current) clearTimeout(relogio.current);
      setAviso({ ...a, chave: Date.now() });
      relogio.current = setTimeout(() => setAviso(null), a.duracao ?? 5000);
    },
    [],
  );
  useEffect(() => () => void (relogio.current && clearTimeout(relogio.current)), []);
  const valor = useMemo(() => avisar, [avisar]);
  return (
    <Contexto.Provider value={valor}>
      {children}
      <div className={junta('mz mz-avisos', acimaDaBarra && 'mz-avisos--acima-da-barra')}>
        {aviso ? (
          <div key={aviso.chave} className={junta('mz-aviso', aviso.tom === 'erro' && 'mz-aviso--erro')} role={aviso.tom === 'erro' ? 'alert' : 'status'}>
            <span className="mz-aviso__texto">
              {aviso.tom === 'erro' ? <IconeAlerta /> : <IconeCerto />}
              {aviso.texto}
            </span>
            {aviso.acao ? (
              <button
                type="button"
                className="mz-aviso__acao"
                onClick={() => {
                  aviso.acao?.aoPressionar();
                  fechar();
                }}
              >
                {aviso.acao.texto}
              </button>
            ) : null}
          </div>
        ) : null}
      </div>
    </Contexto.Provider>
  );
}

/* ───────── Dica ───────── */
export interface DicaProps {
  /** Uma frase curta. */
  texto: string;
  /** O controle que recebe a dica: um Botao. */
  children: ReactElement;
}
export function Dica({ texto, children }: DicaProps) {
  return (
    <TooltipTrigger delay={500} closeDelay={0}>
      {children}
      <Tooltip className="mz mz-balao" offset={0}>
        {texto}
      </Tooltip>
    </TooltipTrigger>
  );
}

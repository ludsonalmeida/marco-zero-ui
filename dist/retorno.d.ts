import { type ReactElement, type ReactNode } from 'react';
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
export declare function Janela({ aberta, aoMudar, titulo, apoio, icone, children, acoes, dica, podeFechar }: JanelaProps): import("react").JSX.Element;
export interface PedidoDeAviso {
    /** A frase com o resultado: "Baixa de Ana Souza feita." */
    texto: string;
    tom?: 'neutro' | 'erro';
    /** A ação do aviso: desfazer ou tentar de novo. */
    acao?: {
        texto: string;
        aoPressionar: () => void;
    };
    /** Quanto tempo fica na tela, em milissegundos. O padrão é 5 segundos, com ou sem botão. */
    duracao?: number;
}
/** Devolve a função que mostra um aviso. Um por vez: o novo substitui o anterior. */
export declare function useAviso(): (a: PedidoDeAviso) => void;
export interface AvisosProps {
    children: ReactNode;
    /** true quando a tela tem barra de baixo: o aviso sobe para não ficar em cima dela. */
    acimaDaBarra?: boolean;
}
/** Envolve a tela e desenha o aviso da vez numa região fixa embaixo. */
export declare function Avisos({ children, acimaDaBarra }: AvisosProps): import("react").JSX.Element;
export interface DicaProps {
    /** Uma frase curta. */
    texto: string;
    /** O controle que recebe a dica: um Botao. */
    children: ReactElement;
}
export declare function Dica({ texto, children }: DicaProps): import("react").JSX.Element;

import type { ReactNode } from 'react';
export interface AbasProps {
    /** Nome do grupo de abas para leitor de tela. */
    rotulo: string;
    abas: {
        id: string;
        texto: string;
        conta?: number;
    }[];
    atual: string;
    aoMudar: (id: string) => void;
    /** O conteúdo da aba atual. */
    children?: ReactNode;
}
export declare function Abas({ rotulo, abas, atual, aoMudar, children }: AbasProps): import("react").JSX.Element;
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
export declare function BarraTopo({ marca, nome, areas, atual, fim, aoIr }: BarraTopoProps): import("react").JSX.Element;
export interface MenuLateralProps {
    grupos: {
        titulo?: string;
        areas: Area[];
    }[];
    atual?: string;
    aoIr?: (id: string) => boolean | void;
}
export declare function MenuLateral({ grupos, atual, aoIr }: MenuLateralProps): import("react").JSX.Element;
export interface BarraInferiorProps {
    /** De 3 a 5 áreas, com ícone e uma palavra. */
    areas: Area[];
    atual?: string;
    aoIr?: (id: string) => boolean | void;
}
export declare function BarraInferior({ areas, atual, aoIr }: BarraInferiorProps): import("react").JSX.Element;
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
export declare function Menu({ rotulo, acoes, aoEscolher, icone }: MenuProps): import("react").JSX.Element;

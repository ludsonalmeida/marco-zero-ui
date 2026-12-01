import type { ReactNode } from 'react';
export type Tom = 'neutro' | 'positivo' | 'perigo' | 'atencao' | 'info';
export interface SeloProps {
    /** neutro: ainda vai acontecer. positivo: aconteceu. perigo: cancelado. atencao: atrasado. info: uma marca a mais. */
    tom?: Tom;
    /** Uma ou duas palavras, em minúsculas. */
    children: ReactNode;
    /** Toca a animação de troca. Use quando o estado acabou de mudar. */
    trocou?: boolean;
}
export declare function Selo({ tom, children, trocou }: SeloProps): import("react").JSX.Element;
export interface VazioProps {
    /** O que está vazio. */
    titulo: string;
    /** Por que está vazio. */
    children?: ReactNode;
    /** A ação para sair dali: limpar o filtro ou criar o primeiro item. */
    acao?: ReactNode;
}
export declare function Vazio({ titulo, children, acao }: VazioProps): import("react").JSX.Element;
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
export declare function Tabela<L>({ rotulo, colunas, linhas, idDe, tomDe, vazio, novas }: TabelaProps<L>): import("react").JSX.Element;
/** pessoas: quem entra ou segue. atividade: o que fizeram. dinheiro: gasto e custo. resultado: o número que a tela existe para mostrar. tempo: data e o que é neutro. */
export type Assunto = 'pessoas' | 'atividade' | 'dinheiro' | 'resultado' | 'tempo';
/** O quadrado colorido com o ícone: a âncora que diz do que o bloco fala antes de a pessoa ler. */
export declare function IconeDeAssunto({ assunto, children }: {
    assunto?: Assunto;
    children: ReactNode;
}): import("react").JSX.Element;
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
export declare function Cartao({ rotulo, numero, unidade, nota, tom, icone, assunto, semDado }: CartaoProps): import("react").JSX.Element;
export declare function Cartoes({ children }: {
    children: ReactNode;
}): import("react").JSX.Element;
export interface BarrasMetaProps {
    /** O título é a pergunta que o gráfico responde. */
    pergunta: string;
    /** Período e origem do dado. */
    apoio?: string;
    barras: {
        rotulo: string;
        valor: number;
    }[];
    meta: number;
    /** O valor que enche a barra inteira. Sem isso, usa o maior valor. */
    teto?: number;
    /** Como escrever o número: (40) vira "40" ou "R$ 3,00". */
    formato?: (n: number) => string;
    /** true quando menos é melhor (custo). */
    menosEhMelhor?: boolean;
}
export declare function BarrasMeta({ pergunta, apoio, barras, meta, teto, formato, menosEhMelhor }: BarrasMetaProps): import("react").JSX.Element;
export interface ProgressoProps {
    /** O que está andando. */
    rotulo: string;
    feito: number;
    total: number;
    /** Se parou, o motivo e a hora em que volta. */
    nota?: ReactNode;
}
export declare function Progresso({ rotulo, feito, total, nota }: ProgressoProps): import("react").JSX.Element;
export interface EtapasProps {
    etapas: string[];
    /** Posição da etapa atual, começando em 1. */
    atual: number;
}
export declare function Etapas({ etapas, atual }: EtapasProps): import("react").JSX.Element;
export interface PaginacaoProps {
    pagina: number;
    totalDeLinhas: number;
    porPagina: number;
    aoMudar: (pagina: number) => void;
}
export declare function Paginacao({ pagina, totalDeLinhas, porPagina, aoMudar }: PaginacaoProps): import("react").JSX.Element;
export declare function Esqueleto({ largura, selo }: {
    largura?: number | string;
    selo?: boolean;
}): import("react").JSX.Element;
/** A tabela carregando, com as mesmas colunas e a mesma altura de linha. */
export declare function EsqueletoTabela({ colunas, linhas }: {
    colunas: {
        titulo: string;
        tipo?: Coluna<unknown>['tipo'];
    }[];
    linhas?: number;
}): import("react").JSX.Element;

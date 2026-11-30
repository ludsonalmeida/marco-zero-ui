import type { AnchorHTMLAttributes, ReactNode } from 'react';
import type { CalendarDate, CalendarDateTime } from '@internationalized/date';
export interface AlertaProps {
    /** neutro: informação. atencao: pede cuidado. perigo: algo deu errado. positivo: deu certo. info: uma marca a mais. */
    tom?: 'neutro' | 'atencao' | 'perigo' | 'positivo' | 'info';
    /** O que houve, em uma linha. */
    titulo?: ReactNode;
    /** O que foi preservado e como resolver. */
    children?: ReactNode;
}
export declare function Alerta({ tom, titulo, children }: AlertaProps): import("react").JSX.Element;
export interface RecolhivelProps {
    titulo: ReactNode;
    children: ReactNode;
    abertoNoInicio?: boolean;
}
export declare function Recolhivel({ titulo, children, abertoNoInicio }: RecolhivelProps): import("react").JSX.Element;
export interface BotaoLinkProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
    variante?: 'criar' | 'principal' | 'secundario' | 'quieto';
    tamanho?: 'p' | 'm' | 'g';
    icone?: ReactNode;
}
/** Leva para outro endereço ou baixa um arquivo, com cara de botão. Para uma ação na tela, use o Botao. */
export declare function BotaoLink({ variante, tamanho, icone, children, className, ...resto }: BotaoLinkProps): import("react").JSX.Element;
export interface CampoPeriodoProps {
    /** Nome do campo. Fica escondido de quem enxerga quando o campo está numa barra de ferramentas. */
    rotulo: string;
    rotuloEscondido?: boolean;
    valor: {
        inicio: CalendarDate;
        fim: CalendarDate;
    } | null;
    aoMudar: (valor: {
        inicio: CalendarDate;
        fim: CalendarDate;
    } | null) => void;
    minimo?: CalendarDate;
    maximo?: CalendarDate;
}
export declare function CampoPeriodo({ rotulo, rotuloEscondido, valor, aoMudar, minimo, maximo }: CampoPeriodoProps): import("react").JSX.Element;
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
export declare function CampoDataHora({ rotulo, icone, valor, aoMudar, ajuda, erro, obrigatorio }: CampoDataHoraProps): import("react").JSX.Element;

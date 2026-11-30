import { type ReactNode } from 'react';
import { type ButtonProps, type CheckboxProps, type NumberFieldProps, type SearchFieldProps, type SwitchProps, type TextFieldProps } from 'react-aria-components';
import type { CalendarDate } from '@internationalized/date';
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
export declare function Botao({ variante, tamanho, icone, carregando, soIcone, larguraTotal, children, ...resto }: BotaoProps): import("react").JSX.Element;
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
export interface CampoProps extends Omit<TextFieldProps, 'className' | 'children' | 'isInvalid' | 'isRequired'>, Moldura {
    /** bloco: para formulário. compacto: para barra de ferramentas. */
    forma?: 'bloco' | 'compacto';
    /** Exemplo dentro do campo. Não substitui o rótulo. */
    dica?: string;
}
export declare function Campo({ rotulo, icone, ajuda, erro, obrigatorio, forma, dica, ...resto }: CampoProps): import("react").JSX.Element;
export interface BuscaProps extends Omit<SearchFieldProps, 'className' | 'children'> {
    rotulo: string;
    /** Esconde o rótulo de quem enxerga, quando o lugar já diz o que a busca procura. */
    rotuloEscondido?: boolean;
    dica?: string;
}
export declare function Busca({ rotulo, rotuloEscondido, dica, ...resto }: BuscaProps): import("react").JSX.Element;
export interface AreaTextoProps extends Omit<TextFieldProps, 'className' | 'children' | 'isInvalid' | 'isRequired'>, Moldura {
    dica?: string;
    /** Limite de caracteres. Mostra o contador à direita da ajuda. */
    limite?: number;
}
export declare function AreaTexto({ rotulo, icone, ajuda, erro, obrigatorio, dica, limite, ...resto }: AreaTextoProps): import("react").JSX.Element;
export interface CampoNumeroProps extends Omit<NumberFieldProps, 'className' | 'children' | 'isInvalid' | 'isRequired'>, Moldura {
    /** O que o número conta, no singular, para o leitor de tela: "pessoa" vira "Mais uma pessoa". */
    unidade?: string;
}
export declare function CampoNumero({ rotulo, icone, ajuda, erro, obrigatorio, unidade, ...resto }: CampoNumeroProps): import("react").JSX.Element;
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
export declare function Seletor({ rotulo, icone, ajuda, erro, opcoes, valor, aoMudar, forma, rotuloEscondido, dica, desabilitado }: SeletorProps): import("react").JSX.Element;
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
export declare function Filtro({ rotulo, opcoes, valor, aoMudar, forma, icone, larguraTotal }: FiltroProps): import("react").JSX.Element;
export interface ChaveProps extends Omit<SwitchProps, 'className' | 'children'> {
    children: ReactNode;
    /** solta: uma linha com o texto. bloco: dentro de um formulário, com ícone e rótulo. */
    forma?: 'solta' | 'bloco';
    icone?: ReactNode;
    /** Rótulo em letra de máquina, só na forma em bloco. */
    rotulo?: string;
}
export declare function Chave({ children, forma, icone, rotulo, ...resto }: ChaveProps): import("react").JSX.Element;
export declare function CaixaMarcar({ children, ...resto }: Omit<CheckboxProps, 'className' | 'children'> & {
    children: ReactNode;
}): import("react").JSX.Element;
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
export declare function Opcoes({ rotulo, opcoes, valor, aoMudar }: OpcoesProps): import("react").JSX.Element;
export interface FichasProps extends Moldura {
    valores: string[];
    aoMudar: (valores: string[]) => void;
    dica?: string;
    /** Como o leitor de tela chama cada ficha ao tirar: "a mesa" vira "Tirar a mesa 21". */
    nomeDoItem?: string;
    /** Devolve o valor limpo, ou vazio para recusar. */
    limpar?: (texto: string) => string;
}
export declare function Fichas({ rotulo, icone, ajuda, erro, valores, aoMudar, dica, nomeDoItem, limpar }: FichasProps): import("react").JSX.Element;
export interface CampoDataProps extends Moldura {
    valor: CalendarDate | null;
    aoMudar: (data: CalendarDate) => void;
    minimo?: CalendarDate;
    maximo?: CalendarDate;
}
export declare function CampoData({ rotulo, icone, ajuda, erro, valor, aoMudar, minimo, maximo }: CampoDataProps): import("react").JSX.Element;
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
export declare function EnvioArquivo({ titulo, regra, aceita, varios, aoEscolher }: EnvioArquivoProps): import("react").JSX.Element;
export interface ArquivoEnviadoProps {
    nome: string;
    /** "1,2 mb, enviado" ou "enviando, 64%". */
    detalhe: string;
    /** De 0 a 100. Sem valor, o arquivo já foi enviado. */
    progresso?: number;
    aoRemover?: () => void;
}
export declare function ArquivoEnviado({ nome, detalhe, progresso, aoRemover }: ArquivoEnviadoProps): import("react").JSX.Element;
export interface ComandoProps {
    /** O pedido, em minúsculas, como quem digita. */
    children: ReactNode;
    /** O que a IA está fazendo. O último pode ser marcado como pronto e ganha a faísca. */
    passos?: {
        texto: string;
        pronto?: boolean;
    }[];
}
export declare function Comando({ children, passos }: ComandoProps): import("react").JSX.Element;
export {};

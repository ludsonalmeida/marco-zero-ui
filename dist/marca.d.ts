/** Contraste entre duas cores, de 1 a 21. */
export declare const contraste: (a: string, b: string) => number;
export interface Marca {
    destaque: string;
    destaqueForte: string;
    destaqueClaro: string;
    sobreDestaque: string;
}
/** Calcula as cores derivadas de uma cor de destaque. */
export declare function calcularMarca(cor: string): Marca;
/** Aplica a cor de destaque do aluno na tela inteira (ou só dentro de um elemento). */
export declare function definirMarca(cor: string, onde?: HTMLElement): Marca;
/** Liga o movimento mesmo quando o aparelho está com animação desligada. Guarda a escolha no elemento raiz. */
export declare function definirMovimento(ligado: boolean): void;

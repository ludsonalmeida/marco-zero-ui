// A cor que o aluno troca. A partir de uma cor de destaque, o sistema calcula as outras três
// para a leitura continuar boa: texto e marca (4,5:1 no papel), fundo claro e a cor do texto em cima do destaque.

type RGB = [number, number, number];

const paraRGB = (hex: string): RGB => {
  const h = hex.replace('#', '').trim();
  const cheio = h.length === 3 ? h.split('').map((c) => c + c).join('') : h;
  if (!/^[0-9a-f]{6}$/i.test(cheio)) throw new Error(`Cor inválida: "${hex}". Use o formato #00B368.`);
  return [0, 2, 4].map((i) => parseInt(cheio.slice(i, i + 2), 16)) as RGB;
};
const paraHex = (c: RGB) => '#' + c.map((v) => Math.round(v).toString(16).padStart(2, '0')).join('');
const luz = ([r, g, b]: RGB) => {
  const canal = (v: number) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * canal(r) + 0.7152 * canal(g) + 0.0722 * canal(b);
};
/** Contraste entre duas cores, de 1 a 21. */
export const contraste = (a: string, b: string) => {
  const [l1, l2] = [luz(paraRGB(a)), luz(paraRGB(b))].sort((x, y) => y - x);
  return (l1 + 0.05) / (l2 + 0.05);
};
const misturar = (a: RGB, b: RGB, quanto: number): RGB => a.map((v, i) => v + (b[i] - v) * quanto) as RGB;

export interface Marca {
  destaque: string;
  destaqueForte: string;
  destaqueClaro: string;
  sobreDestaque: string;
}

const TINTA = '#131313';
const PAPEL = '#ffffff';

/** Calcula as cores derivadas de uma cor de destaque. */
export function calcularMarca(cor: string): Marca {
  const base = paraRGB(cor);
  const destaque = paraHex(base);
  // escurece até dar 4,5:1 em cima do papel
  let forte = base;
  for (let passo = 0; passo < 40 && contraste(paraHex(forte), PAPEL) < 4.5; passo++) forte = misturar(forte, [0, 0, 0], 0.06);
  const destaqueClaro = paraHex(misturar(base, [255, 255, 255], 0.88));
  const sobreDestaque = contraste(TINTA, destaque) >= contraste(PAPEL, destaque) ? TINTA : PAPEL;
  return { destaque, destaqueForte: paraHex(forte), destaqueClaro, sobreDestaque };
}

/** Aplica a cor de destaque do aluno na tela inteira (ou só dentro de um elemento). */
export function definirMarca(cor: string, onde: HTMLElement = document.documentElement): Marca {
  const m = calcularMarca(cor);
  onde.style.setProperty('--destaque', m.destaque);
  onde.style.setProperty('--destaque-forte', m.destaqueForte);
  onde.style.setProperty('--destaque-claro', m.destaqueClaro);
  onde.style.setProperty('--sobre-destaque', m.sobreDestaque);
  return m;
}

/** Liga o movimento mesmo quando o aparelho está com animação desligada. Guarda a escolha no elemento raiz. */
export function definirMovimento(ligado: boolean) {
  if (ligado) document.documentElement.setAttribute('data-mz-movimento', 'ligado');
  else document.documentElement.removeAttribute('data-mz-movimento');
}

// Junta os três arquivos de estilo num só para quem instala o pacote: dist/estilo.css.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const juntar = ['fundamentos.css', 'pecas.css', 'motor.css'].map((a) => readFileSync(join(RAIZ, 'src', a), 'utf8')).join('\n');
writeFileSync(join(RAIZ, 'dist', 'estilo.css'), juntar, 'utf8');
console.log('dist/estilo.css:', Math.round(juntar.length / 1024), 'kB');

// O documento de UI é a fonte da cara. Este roteiro leva os fundamentos e o estilo das peças do documento para o código.
import { readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const RAIZ = join(dirname(fileURLToPath(import.meta.url)), '..');
const t = JSON.parse(readFileSync(join(RAIZ, 'documento', 'project', 'tokens.json'), 'utf8'));

const linhas = ['/* Marco Zero UI · fundamentos. Gerado de documento/project/tokens.json por scripts/sincronizar.mjs. Não edite à mão. */', ':root {'];
const tema = t.color.themes[0].id;
for (const c of t.color.tokens) linhas.push(`  --${c.name}: ${String(typeof c.value === 'string' ? c.value : c.value[tema]).toLowerCase()};`);
for (const familia of ['spacing', 'radius', 'shadow', 'altura']) for (const x of t[familia]?.tokens ?? []) linhas.push(`  --${x.name}: ${x.value};`);
for (const [chave, pilha] of Object.entries(t.type.families)) linhas.push(`  --font-${chave}: ${pilha};`);
linhas.push('}', '');
writeFileSync(join(RAIZ, 'src', 'fundamentos.css'), linhas.join('\n'), 'utf8');

const pecas = readFileSync(join(RAIZ, 'documento', 'project', 'components', 'bundle.css'), 'utf8');
writeFileSync(join(RAIZ, 'src', 'pecas.css'), '/* Copiado de documento/project/components/bundle.css por scripts/sincronizar.mjs. Mude lá e rode de novo. */\n' + pecas, 'utf8');
console.log('fundamentos:', linhas.length - 3, 'valores · peças:', pecas.split('\n').length, 'linhas');

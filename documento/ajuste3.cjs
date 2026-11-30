const fs = require('fs');
const path = require('path');
(async () => {
  const { CSS_BLOCOS } = await import('./blocos.mjs');
  // gerador: liga o arquivo dos blocos
  let g = fs.readFileSync('gerar.mjs', 'utf8');
  if (!g.includes("./blocos.mjs")) {
    g = g.replace("import { fileURLToPath } from 'node:url';", () => "import { fileURLToPath } from 'node:url';\nimport { aplicar } from './blocos.mjs';");
    const alvo = 'for (const p of PECAS) {';
    if (!g.includes(alvo)) throw new Error('laço não achado');
    g = g.replace(alvo, () => 'aplicar(PECAS, { ic, I, botao, com });\n\n' + alvo);
    fs.writeFileSync('gerar.mjs', g, 'utf8');
  }
  // estilo: entra antes do bloco do celular
  const arq = path.join('project', 'components', 'bundle.css');
  let c = fs.readFileSync(arq, 'utf8');
  if (!c.includes('campo em bloco')) {
    const marca = '/* celular: todo controle';
    if (!c.includes(marca)) throw new Error('marca do celular não achada');
    c = c.replace(marca, () => CSS_BLOCOS.trimStart() + '\n' + marca);
    fs.writeFileSync(arq, c, 'utf8');
  }
  console.log('ligado');
})();

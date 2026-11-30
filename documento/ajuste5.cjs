const fs = require('fs');
const path = require('path');
(async () => {
  const { CSS_MAIS } = await import('./mais.mjs');
  let g = fs.readFileSync('gerar.mjs', 'utf8');
  if (!g.includes('./mais.mjs')) {
    g = g.replace("import { aplicar } from './blocos.mjs';", () => "import { aplicar } from './blocos.mjs';\nimport { novas } from './mais.mjs';");
    g = g.replace('aplicar(PECAS, { ic, I, botao, com });', () => 'aplicar(PECAS, { ic, I, botao, com });\nconst MAIS = novas({ ic, I, botao, com });\nPECAS.push(...MAIS.PECAS);');
    g = g.replace("console.log('peças:', PECAS.length + 1);", () => "mkdirSync(join(RAIZ, 'TelaCelular'), { recursive: true });\nwriteFileSync(join(RAIZ, 'TelaCelular', 'preview.html'), MAIS.telaCelular, 'utf8');\nwriteFileSync(join(RAIZ, 'TelaCelular', 'README.md'), MAIS.guiaCelular, 'utf8');\nconsole.log('peças:', PECAS.length, '+ 2 telas');");
    if (!g.includes('MAIS.telaCelular')) throw new Error('gerador não ligou');
    fs.writeFileSync('gerar.mjs', g, 'utf8');
  }
  const arq = path.join('project', 'components', 'bundle.css');
  let c = fs.readFileSync(arq, 'utf8');
  if (!c.includes('── Menu ──')) {
    const marca = '/* celular: todo controle';
    if (!c.includes(marca)) throw new Error('marca não achada');
    c = c.replace(marca, () => CSS_MAIS.trimStart() + '\n' + marca);
    fs.writeFileSync(arq, c, 'utf8');
  }
  console.log('ligado');
})();

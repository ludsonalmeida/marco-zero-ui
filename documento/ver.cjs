// Desenha cada prévia no computador com o estilo das peças, para conferir antes de publicar.
const fs = require('fs');
const path = require('path');
const { chromium } = require('D:/www/comparativo-ui/node_modules/playwright-core');
const comp = path.join(__dirname, 'project', 'components');
const css = fs.readFileSync(path.join(comp, 'bundle.css'), 'utf8');
const saida = path.join(__dirname, 'ver');
fs.mkdirSync(saida, { recursive: true });
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  for (const nome of fs.readdirSync(comp).filter((n) => fs.existsSync(path.join(comp, n, 'preview.html')))) {
    let h = fs.readFileSync(path.join(comp, nome, 'preview.html'), 'utf8');
    const m = /height=(\d+)(?: width=(\d+))?/.exec(h);
    h = h.replace('</head>', () => '<style>' + css + '</style></head>').replace(/\/_blob\/[0-9a-f]+/g, 'file:///D:/www/marco-zero/public/img/marco-zero-simbolo.svg');
    const arq = path.join(saida, nome + '.html');
    fs.writeFileSync(arq, h, 'utf8');
    const w = Number(m[2] || 960);
    const p = await b.newPage({ viewport: { width: w, height: Number(m[1]) } });
    await p.goto('file:///' + arq.split(path.sep).join('/'));
    await p.waitForTimeout(900);
    const alto = await p.evaluate(() => document.documentElement.scrollHeight);
    const largo = await p.evaluate(() => document.documentElement.scrollWidth);
    await p.screenshot({ path: path.join(saida, nome + '.png') });
    console.log(nome.padEnd(13), 'cartão', m[1], 'conteúdo', alto, largo > w ? 'PASSA DA LARGURA ' + largo : '');
    await p.close();
  }
  await b.close();
})();

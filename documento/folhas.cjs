const fs = require('fs');
const path = require('path');
const { chromium } = require('D:/www/comparativo-ui/node_modules/playwright-core');
const grupos = {
  f1: ['Menu', 'CampoData', 'EnvioArquivo'],
  f2: ['CaixaMarcar', 'Opcoes', 'AreaTexto', 'Fichas', 'Comando'],
  f3: ['Cartao', 'Grafico', 'Progresso', 'Paginacao'],
  f4: ['Esqueleto', 'Abas', 'BarraTopo', 'MenuLateral', 'BarraInferior', 'Dica'],
};
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  for (const [f, nomes] of Object.entries(grupos)) {
    const html = '<body style="margin:0;background:#bbb;display:flex;flex-direction:column;gap:6px">' + nomes.map((n) => `<div style="font:12px monospace;background:#333;color:#fff;padding:2px 8px">${n}</div><img src="${n}.png" style="display:block">`).join('') + '</body>';
    const arq = path.join(__dirname, 'ver', '_' + f + '.html');
    fs.writeFileSync(arq, html, 'utf8');
    const p = await b.newPage({ viewport: { width: 960, height: 600 } });
    await p.goto('file:///' + arq.split(path.sep).join('/'));
    await p.waitForTimeout(500);
    await p.screenshot({ path: path.join(__dirname, 'ver', '_' + f + '.png'), fullPage: true });
    await p.close();
  }
  await b.close();
  console.log('folhas prontas');
})();

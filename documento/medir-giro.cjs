// Mede o giro do botão com a animação do aparelho desligada (como no Windows do Ludson).
const path = require('path');
const { chromium } = require('D:/www/comparativo-ui/node_modules/playwright-core');
(async () => {
  const b = await chromium.launch({ channel: 'chrome' });
  for (const modo of ['reduce', 'no-preference']) {
    const c = await b.newContext({ viewport: { width: 960, height: 330 }, reducedMotion: modo });
    const p = await c.newPage();
    await p.goto('file:///' + path.join(__dirname, 'ver', 'Botao.html').split(path.sep).join('/'));
    await p.waitForTimeout(400);
    const r = await p.evaluate(async () => {
      const g = document.querySelector('.mz-giro');
      const s = getComputedStyle(g);
      const angulo = () => { const m = new DOMMatrix(getComputedStyle(g).transform); return Math.round((Math.atan2(m.b, m.a) * 180) / Math.PI); };
      const a1 = angulo(); await new Promise((r) => setTimeout(r, 100)); const a2 = angulo();
      return { duracao: s.animationDuration, voltas: s.animationIterationCount, grausEm100ms: ((a2 - a1) + 360) % 360 };
    });
    console.log(modo.padEnd(14), JSON.stringify(r));
    await c.close();
  }
  await b.close();
})();

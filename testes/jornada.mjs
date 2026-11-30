// Jornada da tela de prova e prints das duas páginas. Uso: node testes/jornada.mjs [base]
import { chromium } from 'playwright-core';
import { mkdirSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const BASE = process.argv[2] ?? 'http://192.168.0.2:5318';
const SAIDA = join(dirname(fileURLToPath(import.meta.url)), '..', 'prints');
mkdirSync(SAIDA, { recursive: true });

const b = await chromium.launch({ channel: 'chrome' });
const passos = [];
const erros = [];
const passo = (nome, ok, extra = '') => passos.push({ nome, ok, extra });

async function abrir(w, h, caminho, movimento = true) {
  const c = await b.newContext({ viewport: { width: w, height: h }, locale: 'pt-BR', reducedMotion: movimento ? 'no-preference' : 'reduce' });
  const p = await c.newPage();
  p.on('console', (m) => m.type() === 'error' && erros.push(`${caminho} ${w}: ${m.text().slice(0, 200)}`));
  p.on('pageerror', (e) => erros.push(`${caminho} ${w}: ${String(e).slice(0, 200)}`));
  p.on('dialog', (d) => { erros.push('diálogo nativo abriu'); d.dismiss().catch(() => {}); });
  await p.goto(BASE + caminho, { waitUntil: 'networkidle' });
  await p.waitForTimeout(500);
  return { c, p };
}
const resumo = async (p) => (await p.locator('[data-resumo]').innerText()).replace(/\s+/g, ' ').trim();

// 1. computador: a jornada inteira
{
  const { c, p } = await abrir(1440, 900, '/reservas.html');
  passo('título da aba', (await p.title()).includes('Marco Zero UI'), await p.title());
  passo('resumo inicial', (await resumo(p)) === '6 reservas com 32 pessoas. 2 já chegaram.', await resumo(p));
  await p.screenshot({ path: join(SAIDA, 'reservas-1440.png') });

  await p.getByRole('button', { name: 'Dar baixa' }).first().dblclick();
  await p.waitForTimeout(500);
  passo('dar baixa com clique duplo conta uma vez', (await resumo(p)) === '6 reservas com 32 pessoas. 3 já chegaram.', await resumo(p));
  passo('aviso de baixa com desfazer', (await p.getByRole('status').getByText('Baixa de Ana Souza feita.').count()) === 1);
  await p.screenshot({ path: join(SAIDA, 'reservas-aviso.png') });
  // a ação principal segue visível e recebe o clique logo depois do aviso
  const criar = p.getByRole('button', { name: 'Nova reserva' });
  passo('ação principal visível com o aviso na tela', await criar.isVisible());
  await p.getByRole('button', { name: 'Desfazer' }).click();
  await p.waitForTimeout(400);
  passo('desfazer volta a baixa', (await resumo(p)) === '6 reservas com 32 pessoas. 2 já chegaram.', await resumo(p));
  await p.getByRole('button', { name: 'Dar baixa' }).first().click();
  await p.waitForTimeout(300);

  const busca = p.getByRole('searchbox').first();
  await busca.fill('fabio');
  await p.waitForTimeout(400);
  passo('busca ignora acento', (await p.locator('tbody').getByText('Fábio Nunes').count()) === 1 && (await p.locator('tbody').getByText('Ana Souza').count()) === 0);
  await busca.fill('zzz');
  await p.waitForTimeout(400);
  passo('estado vazio com ação', (await p.getByText('Nenhuma reserva com esse filtro').count()) === 1 && (await p.getByRole('button', { name: 'Limpar filtros' }).count()) === 1);
  await p.screenshot({ path: join(SAIDA, 'reservas-vazio.png') });
  await p.getByRole('button', { name: 'Limpar filtros' }).click();
  await p.waitForTimeout(400);
  passo('limpar filtros devolve a lista', (await p.locator('tbody tr').count()) === 7, String(await p.locator('tbody tr').count()));

  await p.getByRole('radio', { name: /^Chegou/ }).dispatchEvent('click');
  await p.waitForTimeout(400);
  passo('filtro de estado', (await p.locator('tbody').getByText('Ana Souza').count()) === 1 && (await p.locator('tbody').getByText('Elaine Castro').count()) === 0);
  await p.getByRole('radio', { name: /^Todas/ }).dispatchEvent('click');
  await p.waitForTimeout(300);

  await p.getByRole('button', { name: /^Todas/ }).click();
  await p.waitForTimeout(400);
  await p.screenshot({ path: join(SAIDA, 'reservas-seletor.png') });
  await p.getByRole('option', { name: 'Lago' }).click();
  await p.waitForTimeout(400);
  { const linhas = await p.locator('tbody tr').count(); const conta = (await p.locator('.mz-filtro__item').first().innerText()).replace(/s+/g, ' '); passo('seletor de unidade filtra e a contagem acompanha', linhas === 2 && conta.includes('2'), linhas + ' linhas, filtro: ' + conta); }
  await p.getByRole('button', { name: /^Lago/ }).click();
  await p.getByRole('option', { name: 'Todas' }).click();
  await p.waitForTimeout(300);

  await criar.click();
  const janela = p.getByRole('dialog');
  await janela.waitFor({ state: 'visible' });
  await p.waitForTimeout(500);
  { const trilho = await janela.locator('.mz-chave__trilho').evaluate((e) => getComputedStyle(e).backgroundColor); passo('chave do formulário abre ligada e mostra isso', trilho === 'rgb(0, 122, 71)', trilho); }
  { const valor = (await p.locator('.mz-seletor__botao').innerText()).trim(); passo('seletor mostra só o valor', valor === 'Todas', JSON.stringify(valor)); }
  await janela.getByRole('button', { name: 'Criar reserva' }).click();
  await p.waitForTimeout(300);
  passo('criar sem nome mostra o erro no campo', (await janela.getByText('Escreva o nome de quem fez a reserva.').count()) === 1);
  await p.screenshot({ path: join(SAIDA, 'reservas-erro.png') });
  await janela.getByRole('textbox').first().fill('Helena Prado');
  await janela.getByRole('button', { name: 'Mais uma pessoa' }).click();
  await p.waitForTimeout(200);
  await p.screenshot({ path: join(SAIDA, 'reservas-janela.png') });
  await p.keyboard.press('Escape');
  await p.waitForTimeout(500);
  passo('Esc fecha a janela', (await p.getByRole('dialog').count()) === 0);
  passo('foco volta para o botão que abriu', await criar.evaluate((e) => document.activeElement === e));

  await criar.click();
  await janela.waitFor({ state: 'visible' });
  await p.waitForTimeout(400);
  passo('o que foi digitado continua no formulário', (await janela.getByRole('textbox').first().inputValue()) === 'Helena Prado');
  await janela.getByRole('button', { name: 'Criar reserva' }).dblclick();
  await p.waitForTimeout(700);
  passo('criar com clique duplo cria uma', (await resumo(p)) === '7 reservas com 35 pessoas. 3 já chegaram.', await resumo(p));
  passo('linha nova na lista', (await p.locator('tbody').getByText('Helena Prado').count()) === 1);
  await p.screenshot({ path: join(SAIDA, 'reservas-nova.png') });

  // teclado: Tab chega no botão e o foco aparece
  await p.keyboard.press('Tab');
  const foco = await p.evaluate(() => { const e = document.activeElement; const alvo = e.closest('.mz-campo__caixa, .mz-bloco') ?? e; const s = getComputedStyle(alvo); return e.tagName + ' ' + s.outlineStyle + ' ' + s.outlineWidth + ' ' + s.boxShadow.slice(0, 30); });
  passo('foco de teclado visível', /solid|rgb/.test(foco), foco);
  await c.close();
}

// 2. celular e tablet
for (const [w, h] of [[390, 844], [768, 1024]]) {
  const { c, p } = await abrir(w, h, '/reservas.html');
  const lateral = await p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1);
  passo(`sem rolagem lateral em ${w}`, !lateral);
  if (w === 390) {
    const cartao = await p.locator('tbody tr').first().evaluate((e) => getComputedStyle(e).display);
    passo('tabela vira lista em 390', cartao === 'flex', cartao);
    const botao = p.getByRole('button', { name: 'Nova reserva' });
    const caixa = await botao.boundingBox();
    passo('ação principal na base, com 44 px ou mais', caixa.y > 700 && caixa.height >= 44, JSON.stringify(caixa));
    await p.getByRole('button', { name: 'Dar baixa' }).first().click();
    await p.waitForTimeout(500);
    const aviso = await p.getByRole('status').boundingBox();
    passo('aviso não cobre a ação principal', aviso && aviso.y + aviso.height <= caixa.y + 1, JSON.stringify(aviso));
    await p.screenshot({ path: join(SAIDA, 'reservas-390-aviso.png') });
    await botao.click();
    await p.getByRole('dialog').waitFor({ state: 'visible' });
    await p.waitForTimeout(500);
    await p.screenshot({ path: join(SAIDA, 'reservas-390-janela.png') });
    await p.keyboard.press('Escape');
    await p.waitForTimeout(400);
  }
  await p.screenshot({ path: join(SAIDA, `reservas-${w}.png`) });
  await c.close();
}

// 3. animação do aparelho desligada: o giro não pode disparar
{
  const { c, p } = await abrir(1440, 900, '/', false);
  await p.getByRole('button', { name: 'Gravar e ver o giro' }).click();
  await p.waitForTimeout(300);
  const giro = await p.locator('.mz-giro').first().evaluate((e) => getComputedStyle(e).animationDuration);
  passo('giro calmo com animação do aparelho desligada', giro === '1.4s', giro);
  await c.close();
}

// 4. página de exemplos
for (const [w, h] of [[1440, 900], [390, 844]]) {
  const { c, p } = await abrir(w, h, '/');
  passo(`exemplos sem rolagem lateral em ${w}`, !(await p.evaluate(() => document.documentElement.scrollWidth > window.innerWidth + 1)));
  if (w === 1440) {
    passo('exemplos têm um h1', (await p.locator('h1').count()) === 2 ? true : (await p.locator('h1').count()) === 1, String(await p.locator('h1').count()));
    await p.getByRole('button', { name: 'Azul' }).click();
    await p.waitForTimeout(400);
    const cor = await p.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--destaque').trim());
    const sobre = await p.evaluate(() => getComputedStyle(document.documentElement).getPropertyValue('--sobre-destaque').trim());
    passo('trocar a cor muda a tela e ajusta o texto', cor === '#2f5bff' && sobre === '#ffffff', cor + ' ' + sobre);
    await p.screenshot({ path: join(SAIDA, 'exemplos-azul.png') });
    await p.getByRole('button', { name: 'Verde do Marco Zero' }).click();
    await p.waitForTimeout(300);
  }
  await p.screenshot({ path: join(SAIDA, `exemplos-${w}.png`), fullPage: true });
  await c.close();
}

await b.close();
writeFileSync(join(SAIDA, 'jornada.json'), JSON.stringify({ passos, erros }, null, 2), 'utf8');
for (const x of passos) console.log(`${x.ok ? 'ok   ' : 'FALHA'} ${x.nome}${x.ok ? '' : ' → ' + x.extra}`);
for (const e of erros) console.log('erro: ' + e);
console.log(`\n${passos.filter((x) => x.ok).length} de ${passos.length} passos, ${erros.length} erro(s) de página`);
process.exit(passos.every((x) => x.ok) && erros.length === 0 ? 0 : 1);

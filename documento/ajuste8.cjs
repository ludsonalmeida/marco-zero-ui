// As cinco peças que o painel pediu: alerta, recolhível, período, data com hora e botão que é link.
const fs = require('fs');
const arq = 'project/components/bundle.css';
let c = fs.readFileSync(arq, 'utf8');
if (!c.includes('── Alerta em linha ──')) {
  const marca = '/* celular: todo controle';
  if (!c.includes(marca)) throw new Error('marca não achada');
  c = c.replace(marca, () => `/* ── Alerta em linha ── */
.mz-alerta { display: flex; gap: 12px; align-items: flex-start; padding: 14px 16px; border-radius: var(--mz-raio-m); background: var(--mz-nevoa-forte); color: var(--mz-tinta); font: 400 16px/24px var(--mz-sans); }
.mz-alerta > svg { width: 20px; height: 20px; margin-top: 2px; color: var(--mz-suave); }
.mz-alerta__titulo { display: block; font-weight: 700; }
.mz-alerta__texto { margin: 0; }
.mz-alerta--atencao { background: var(--mz-atencao-claro); }
.mz-alerta--atencao > svg { color: var(--mz-atencao-forte); }
.mz-alerta--perigo { background: var(--mz-perigo-claro); }
.mz-alerta--perigo > svg { color: var(--mz-perigo); }
.mz-alerta--positivo { background: var(--mz-destaque-claro); }
.mz-alerta--positivo > svg { color: var(--mz-destaque-forte); }
.mz-alerta--info { background: var(--mz-azul-claro); }
.mz-alerta--info > svg { color: var(--mz-azul-forte); }

/* ── Recolhível ── */
.mz-recolhe { background: var(--mz-papel); border-radius: var(--mz-raio-g); }
.mz-recolhe__botao { display: flex; align-items: center; gap: 10px; width: 100%; min-height: 56px; padding: 0 20px; border: 0; border-radius: var(--mz-raio-g); background: transparent; color: var(--mz-tinta); font: 700 18px/24px var(--mz-sans); text-align: left; cursor: pointer; transition: background-color var(--mz-d1) linear; }
.mz-recolhe__botao svg { width: 18px; height: 18px; color: var(--mz-suave); transform: rotate(-90deg); transition: transform var(--mz-d2) var(--mz-sai); }
.mz-recolhe:is([data-expanded], .is-aberto) .mz-recolhe__botao svg { transform: none; }
.mz-recolhe__botao:is(:hover, [data-hovered]) { background: var(--mz-nevoa); }
.mz-recolhe__botao:is(:focus-visible, [data-focus-visible]) { outline: 2px solid var(--mz-azul); outline-offset: -2px; }
.mz-recolhe__painel { padding: 4px 20px 20px; }

/* ── Período e data com hora ── */
.mz-periodo { display: inline-flex; align-items: center; gap: 8px; min-height: 40px; padding: 0 5px 0 12px; background: var(--mz-papel); border: 1px solid var(--mz-borda); border-radius: var(--mz-raio-m); font: 500 15px/24px var(--mz-mono); font-variant-numeric: tabular-nums; color: var(--mz-tinta); transition: border-color var(--mz-d1) linear, box-shadow var(--mz-d1) linear; }
.mz-periodo:is(:hover, [data-hovered]) { border-color: var(--mz-tinta); }
.mz-periodo:is(:focus-within, [data-focus-within]) { border-color: var(--mz-azul); box-shadow: inset 0 0 0 1px var(--mz-azul), 0 0 0 4px var(--mz-azul-claro); }
.mz-periodo__ate { font-family: var(--mz-sans); color: var(--mz-suave); }
.mz-data-digitada { display: inline-flex; align-items: center; }
.mz-segmento { padding: 0 1px; border-radius: 4px; outline-style: none; caret-color: transparent; }
.mz-segmento[data-placeholder] { color: var(--mz-fraca); }
.mz-segmento:is(:focus, [data-focused]) { background: var(--mz-azul); color: #ffffff; }
.mz-periodo__botao { display: grid; place-items: center; width: 30px; height: 30px; padding: 0; border: 0; border-radius: var(--mz-raio-p); background: var(--mz-nevoa); color: var(--mz-tinta); cursor: pointer; transition: background-color var(--mz-d1) linear; }
.mz-periodo__botao:is(:hover, [data-hovered]) { background: var(--mz-nevoa-forte); }
.mz-periodo__botao svg { width: 16px; height: 16px; }
.mz-dia--faixa:is([data-selected], .is-na-faixa) { background: var(--mz-azul-claro); color: var(--mz-tinta); border-color: transparent; border-radius: 0; }
.mz-dia--faixa:is([data-selection-start], [data-selection-end], .is-ponta) { background: var(--mz-tinta); color: var(--mz-papel); border-radius: var(--mz-raio-p); }

` + marca);
  fs.writeFileSync(arq, c, 'utf8');
}
console.log('estilo das cinco peças no documento');

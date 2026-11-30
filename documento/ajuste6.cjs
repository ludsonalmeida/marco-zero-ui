const fs = require('fs');
const troca = (arq, pares) => {
  let s = fs.readFileSync(arq, 'utf8');
  for (const [de, para] of pares) {
    if (!s.includes(de)) throw new Error(arq + ': não achei ' + de.slice(0, 70));
    s = s.split(de).join(para);
  }
  fs.writeFileSync(arq, s, 'utf8');
};
troca('mais.mjs', [
  ['<div class="fila" style="padding-top:44px"><div class="mz-dica-ancora">', '<div class="fila" style="padding:44px 0 0 96px;gap:20px 140px"><div class="mz-dica-ancora">'],
  ["nome: 'EnvioArquivo', grupo: 'Entrada', altura: 330", "nome: 'EnvioArquivo', grupo: 'Entrada', altura: 470"],
  ['celulas += `<span class="mz-dia mz-dia--fora">${diasAntes - primeiro + 1 + i}</span>`;', 'celulas += `<span class="mz-dia mz-dia--fora${diasAntes - primeiro + 1 + i === 30 ? \' is-hoje\' : \'\'}">${diasAntes - primeiro + 1 + i}</span>`;'],
  ["${d === escolhido ? ' is-escolhido' : ''}${d === 1 ? ' is-hoje' : ''}", "${d === escolhido ? ' is-escolhido' : ''}"],
  ["${cartaoLista('19:00', 'Bruno Lima', 'positivo', 'chegou', 2, '5', 'Lago', false)}${cartaoLista('19:00', 'Carla Mendes', '', 'aguardando', 8, '21 e 22', 'Centro', true)}", "${cartaoLista('19:00', 'Carla Mendes', '', 'aguardando', 8, '21 e 22', 'Centro', true)}${cartaoLista('19:00', 'Bruno Lima', 'positivo', 'chegou', 2, '5', 'Lago', false)}"],
]);
troca('project/components/bundle.css', [
  ['.mz-tabela { container-type: inline-size; background: var(--mz-papel); border-radius: var(--mz-raio-g); overflow: hidden; }\n.mz-tabela table { width: 100%; border-collapse: collapse; }', '.mz-tabela { container-type: inline-size; }\n.mz-tabela table { width: 100%; border-collapse: separate; border-spacing: 0; background: var(--mz-papel); border-radius: var(--mz-raio-g); overflow: hidden; }'],
  ['  .mz-tabela { background: transparent; border-radius: 0; overflow: visible; }\n  .mz-tabela table, .mz-tabela tbody { display: block; }', '  .mz-tabela table { display: block; background: transparent; border-radius: 0; overflow: visible; }\n  .mz-tabela tbody { display: block; }'],
]);
troca('project/README.md', [
  ['Este documento é a versão para aprovar a cara. As 12 peças aparecem aqui desenhadas, com todos os estados. O código delas é o próximo passo.', 'Este documento é a versão para aprovar a cara. As 30 peças aparecem aqui desenhadas, com os estados, e as duas telas de prova mostram elas juntas no computador e no celular. O código delas é o próximo passo.'],
]);
console.log('ok');

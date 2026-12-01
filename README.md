# Marco Zero UI

Você fala a tela. Ela sai pronta.

As 35 peças de tela do Marco Zero, com a cara do Marco Zero e a cor do aluno por cima. Por baixo rodam o React Aria, o motor gratuito de acessibilidade do Spectrum 2, e os ícones Lucide.

- **Documento de UI:** fundamentos, peças desenhadas e regras, em https://claude.ai/artifact/12tfwueyCNK2PZjQjsnnv7 (privado).
- **Página de exemplos:** https://ludsonalmeida.github.io/marco-zero-ui/ (as peças funcionando). Na sua máquina: `npm run exemplos` e abra a porta 5318.
- **Guia para o Claude:** [`GUIA.md`](GUIA.md), com o exemplo de código e as regras de cada peça.

## Como usar

```bash
npm install github:ludsonalmeida/marco-zero-ui lucide-react
```

```tsx
import 'marco-zero-ui/estilo.css';
import { Avisos, Botao, Campo, Idioma, definirMarca } from 'marco-zero-ui';
import { Plus, User } from 'lucide-react';

definirMarca('#00B368'); // a cor de destaque do aluno

function Tela() {
  const [nome, setNome] = useState('');
  return (
    <div className="mz mz-mesa">
      <h1 className="mz-titulo-tela">Reservas de hoje.</h1>
      <Campo rotulo="nome do titular" icone={<User />} obrigatorio value={nome} onChange={setNome} />
      <Botao variante="criar" icone={<Plus />}>Nova reserva</Botao>
    </div>
  );
}

createRoot(document.getElementById('root')!).render(
  <Idioma locale="pt-BR">
    <Avisos>
      <Tela />
    </Avisos>
  </Idioma>,
);
```

No `index.html`, carregue as duas letras:

```html
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Source+Code+Pro:wght@400;500;600&family=Source+Sans+3:wght@400;600;700;900&display=swap" />
```

## As peças

| Grupo | Peças |
|---|---|
| Ações | `Botao`, `Menu` |
| Entrada | `Campo`, `Busca`, `AreaTexto`, `CampoNumero`, `Seletor`, `Filtro`, `Chave`, `CaixaMarcar`, `Opcoes`, `Fichas`, `CampoData`, `EnvioArquivo`, `Comando` |
| Dados | `Tabela`, `Selo`, `Vazio`, `Cartao` (com `Cartoes` e `IconeDeAssunto`), `BarrasMeta`, `Progresso`, `Etapas`, `Paginacao`, `Esqueleto` |
| Navegação | `Abas`, `BarraTopo`, `MenuLateral`, `BarraInferior` |
| Retorno | `Janela`, `Avisos`, `Dica` |
| Do painel | `Alerta`, `Recolhivel`, `CampoPeriodo`, `CampoDataHora`, `BotaoLink` |

O [`GUIA.md`](GUIA.md) traz as 35, cada uma com exemplo de código e regras.

## O que só ele faz

- **A tabela vira lista sozinha.** Abaixo de 640 px de largura, cada linha vira um cartão com ordem de leitura: o marco pintado pelo estado, o nome, o selo, os detalhes e a ação.
- **A cor do aluno nunca quebra a leitura.** `definirMarca('#2F5BFF')` calcula a cor de texto, o fundo claro e a cor do texto em cima do destaque para manter 4,5:1.
- **Formulário em bloco.** Todo campo de formulário tem a mesma anatomia: ícone, rótulo com valor e o controle à direita.

## Roteiros

| Comando | O que faz |
|---|---|
| `npm run exemplos` | Abre a página de exemplos e a tela de prova, na porta 5318. |
| `npm run build` | Compila o pacote em `dist/` (código, tipos e `estilo.css`). |
| `npm run tipos` | Confere os tipos. |
| `npm run jornada` | Roda a jornada da tela de prova (30 passos) contra a prévia e grava os prints em `prints/`. |
| `npm run sincronizar` | Traz os fundamentos e o estilo do documento de UI (`documento/`) para `src/`. |
| `node scripts/guia.mjs` | Gera o `GUIA.md` de novo. |

## Onde mora cada coisa

- `documento/`: a fonte da cara. O que está publicado no documento de UI sai daqui.
- `src/fundamentos.css` e `src/pecas.css`: gerados do documento. Não edite à mão.
- `src/motor.css`: o que só existe com a peça viva.
- `src/*.tsx`: as peças.
- `exemplos/`: a página de exemplos e a tela de prova.

## Situação

Versão 0.1, de 30/11/2026. Repositório público, com licença MIT (arquivo [`LICENSE`](LICENSE)): você pode usar, copiar e mudar, inclusive em projeto pago, mantendo o aviso de autoria. O pacote não está no npm: a instalação é direto do GitHub, com o comando de "Como usar".

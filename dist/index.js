import { jsx as a, jsxs as s, Fragment as v } from "react/jsx-runtime";
import { useState as V, useRef as ca, useId as ua, useCallback as X, useEffect as pa, useMemo as za, useContext as Na, createContext as ba } from "react";
import { TextField as A, Label as _, TextArea as _a, Button as h, SearchField as fa, Input as M, Checkbox as va, FieldError as H, Text as O, DialogTrigger as ga, Popover as D, Dialog as T, Calendar as ta, Heading as k, CalendarGrid as W, CalendarCell as Z, NumberField as ya, Group as G, Switch as Y, DropZone as xa, FileTrigger as Ca, Radio as ia, RadioGroup as L, Select as aa, SelectValue as ea, ListBox as Da, ListBoxItem as wa, Tabs as Ma, TabList as qa, Tab as Pa, TabPanel as Ta, MenuTrigger as ka, Menu as Sa, Separator as Ia, MenuItem as $a, TooltipTrigger as Ba, Tooltip as ja, ModalOverlay as Aa, Modal as La, DatePicker as Ea, DateInput as E, DateSegment as R, DateRangePicker as Ra, RangeCalendar as Fa, Disclosure as Va, DisclosurePanel as Ha } from "react-aria-components";
import { I18nProvider as Ze } from "react-aria-components";
import { CalendarDate as Ke, CalendarDateTime as Ue, getLocalTimeZone as Je, today as Qe, parseDate as Xe, parseDateTime as Ye } from "@internationalized/date";
const b = (e) => /* @__PURE__ */ a("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: e }), Oa = () => b(/* @__PURE__ */ s(v, { children: [
  /* @__PURE__ */ a("path", { d: "M5 12h14" }),
  /* @__PURE__ */ a("path", { d: "M12 5v14" })
] })), Wa = () => b(/* @__PURE__ */ a("path", { d: "M5 12h14" })), x = () => b(/* @__PURE__ */ a("path", { d: "M20 6 9 17l-5-5" })), S = () => b(/* @__PURE__ */ s(v, { children: [
  /* @__PURE__ */ a("path", { d: "M18 6 6 18" }),
  /* @__PURE__ */ a("path", { d: "m6 6 12 12" })
] })), Za = () => b(/* @__PURE__ */ s(v, { children: [
  /* @__PURE__ */ a("circle", { cx: "11", cy: "11", r: "8" }),
  /* @__PURE__ */ a("path", { d: "m21 21-4.3-4.3" })
] })), q = () => b(/* @__PURE__ */ a("path", { d: "m6 9 6 6 6-6" })), K = () => b(/* @__PURE__ */ a("path", { d: "m15 18-6-6 6-6" })), U = () => b(/* @__PURE__ */ a("path", { d: "m9 18 6-6-6-6" })), I = () => b(/* @__PURE__ */ s(v, { children: [
  /* @__PURE__ */ a("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ a("path", { d: "M12 8v4" }),
  /* @__PURE__ */ a("path", { d: "M12 16h.01" })
] })), ra = () => b(/* @__PURE__ */ s(v, { children: [
  /* @__PURE__ */ a("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
  /* @__PURE__ */ a("path", { d: "m17 8-5-5-5 5" }),
  /* @__PURE__ */ a("path", { d: "M12 3v12" })
] })), P = () => b(/* @__PURE__ */ s(v, { children: [
  /* @__PURE__ */ a("path", { d: "M8 2v4" }),
  /* @__PURE__ */ a("path", { d: "M16 2v4" }),
  /* @__PURE__ */ a("rect", { x: "3", y: "4", width: "18", height: "18", rx: "2" }),
  /* @__PURE__ */ a("path", { d: "M3 10h18" })
] })), Ga = () => b(/* @__PURE__ */ s(v, { children: [
  /* @__PURE__ */ a("circle", { cx: "12", cy: "12", r: "1" }),
  /* @__PURE__ */ a("circle", { cx: "19", cy: "12", r: "1" }),
  /* @__PURE__ */ a("circle", { cx: "5", cy: "12", r: "1" })
] })), Ka = () => /* @__PURE__ */ a("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", className: "mz-faisca", children: /* @__PURE__ */ a("path", { d: "M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6Z" }) }), Ua = () => /* @__PURE__ */ s("svg", { viewBox: "0 0 120 56", fill: "none", "aria-hidden": "true", children: [
  /* @__PURE__ */ a("path", { d: "M10 28C42 28 52 8 110 8", style: { stroke: "var(--mz-borda)" }, strokeWidth: 1.5 }),
  /* @__PURE__ */ a("path", { d: "M10 28C42 28 52 48 110 48", style: { stroke: "var(--mz-borda)" }, strokeWidth: 1.5 }),
  /* @__PURE__ */ a("path", { d: "M10 28H104", style: { stroke: "var(--mz-destaque-forte)" }, strokeWidth: 3 }),
  /* @__PURE__ */ a("circle", { cx: "108", cy: "28", r: "6", style: { fill: "var(--mz-lima)", stroke: "var(--mz-tinta)" }, strokeWidth: 1.5 }),
  /* @__PURE__ */ a("circle", { cx: "10", cy: "28", r: "6", style: { fill: "var(--mz-tinta)" } })
] }), f = (...e) => e.filter(Boolean).join(" ");
function oe({ variante: e = "secundario", tamanho: o = "m", icone: n, carregando: l, soIcone: c, larguraTotal: t, children: i, ...r }) {
  return /* @__PURE__ */ s(
    h,
    {
      ...r,
      isPending: l,
      "aria-label": c && typeof i == "string" ? i : r["aria-label"],
      className: f("mz-botao", `mz-botao--${e}`, o !== "m" && `mz-botao--${o}`, c && "mz-botao--icone"),
      style: t ? { width: "100%" } : void 0,
      children: [
        l ? /* @__PURE__ */ a("span", { className: "mz-giro" }) : n,
        c ? null : i
      ]
    }
  );
}
function y(e) {
  if (e.target.closest('input, textarea, button, [role="radio"], [role="switch"], label[data-rac]')) return;
  const n = e.currentTarget.querySelector("input, textarea");
  n && (e.preventDefault(), n.focus());
}
function $({ ajuda: e, erro: o, extra: n }) {
  return o ? /* @__PURE__ */ a(H, { className: "mz-bloco__ajuda", children: /* @__PURE__ */ s("span", { style: { display: "inline-flex", gap: 6, alignItems: "center" }, children: [
    /* @__PURE__ */ a(I, {}),
    o
  ] }) }) : !e && !n ? null : /* @__PURE__ */ s(O, { slot: "description", className: "mz-bloco__ajuda", children: [
    /* @__PURE__ */ a("span", { children: e }),
    n
  ] });
}
function ne({ rotulo: e, icone: o, ajuda: n, erro: l, obrigatorio: c, forma: t = "bloco", dica: i, ...r }) {
  return t === "compacto" ? /* @__PURE__ */ s(A, { ...r, isRequired: c, isInvalid: !!l, className: f("mz-campo", l && "mz-campo--erro", r.isDisabled && "mz-campo--desabilitado"), children: [
    /* @__PURE__ */ s(_, { className: "mz-campo__rotulo", children: [
      e,
      c ? /* @__PURE__ */ a("span", { className: "mz-campo__marca", children: "obrigatório" }) : null
    ] }),
    /* @__PURE__ */ s("span", { className: "mz-campo__caixa", onPointerDown: y, children: [
      o,
      /* @__PURE__ */ a(M, { className: "mz-campo__entrada", placeholder: i })
    ] }),
    l ? /* @__PURE__ */ a(H, { className: "mz-campo__ajuda", children: l }) : n ? /* @__PURE__ */ a(O, { slot: "description", className: "mz-campo__ajuda", children: n }) : null
  ] }) : /* @__PURE__ */ s(A, { ...r, isRequired: c, isInvalid: !!l, className: "mz-campo-bloco", children: [
    /* @__PURE__ */ s("div", { className: f("mz-bloco", l && "mz-bloco--erro", r.isDisabled && "mz-bloco--desabilitado"), onPointerDown: y, children: [
      o ? /* @__PURE__ */ a("span", { className: "mz-bloco__icone", children: o }) : null,
      /* @__PURE__ */ s("span", { className: "mz-bloco__meio", children: [
        /* @__PURE__ */ s(_, { className: "mz-bloco__rotulo", children: [
          e,
          c ? /* @__PURE__ */ a("span", { className: "mz-bloco__marca", children: "obrigatório" }) : null
        ] }),
        /* @__PURE__ */ a(M, { className: "mz-bloco__entrada", placeholder: i })
      ] })
    ] }),
    /* @__PURE__ */ a($, { ajuda: n, erro: l })
  ] });
}
function se({ rotulo: e, rotuloEscondido: o, dica: n, ...l }) {
  return /* @__PURE__ */ s(fa, { ...l, className: "mz-campo", children: [
    /* @__PURE__ */ a(_, { className: o ? "mz-so-leitor" : "mz-campo__rotulo", children: e }),
    /* @__PURE__ */ s("span", { className: "mz-campo__caixa", onPointerDown: y, children: [
      /* @__PURE__ */ a(Za, {}),
      /* @__PURE__ */ a(M, { className: "mz-campo__entrada", placeholder: n }),
      l.value ? /* @__PURE__ */ a(h, { className: "mz-campo__acao", "aria-label": "Limpar busca", children: /* @__PURE__ */ a(S, {}) }) : null
    ] })
  ] });
}
function ce({ rotulo: e, icone: o, ajuda: n, erro: l, obrigatorio: c, dica: t, limite: i, ...r }) {
  const m = String(r.value ?? "").length;
  return /* @__PURE__ */ s(A, { ...r, maxLength: i, isRequired: c, isInvalid: !!l, className: "mz-campo-bloco", children: [
    /* @__PURE__ */ s("div", { className: f("mz-bloco", "mz-bloco--alto", l && "mz-bloco--erro"), onPointerDown: y, children: [
      o ? /* @__PURE__ */ a("span", { className: "mz-bloco__icone", children: o }) : null,
      /* @__PURE__ */ s("span", { className: "mz-bloco__meio", children: [
        /* @__PURE__ */ a(_, { className: "mz-bloco__rotulo", children: e }),
        /* @__PURE__ */ a(_a, { className: "mz-bloco__entrada mz-bloco__texto", placeholder: t, rows: 3 })
      ] })
    ] }),
    /* @__PURE__ */ a($, { ajuda: n, erro: l, extra: i ? /* @__PURE__ */ s("span", { className: "mz-etiqueta", children: [
      m,
      " de ",
      i
    ] }) : void 0 })
  ] });
}
function te({ rotulo: e, icone: o, ajuda: n, erro: l, obrigatorio: c, unidade: t = "unidade", ...i }) {
  return /* @__PURE__ */ s(ya, { ...i, isRequired: c, isInvalid: !!l, className: "mz-campo-bloco", children: [
    /* @__PURE__ */ s(G, { className: f("mz-bloco", l && "mz-bloco--erro"), onPointerDown: y, children: [
      o ? /* @__PURE__ */ a("span", { className: "mz-bloco__icone", children: o }) : null,
      /* @__PURE__ */ s("span", { className: "mz-bloco__meio", children: [
        /* @__PURE__ */ a(_, { className: "mz-bloco__rotulo", children: e }),
        /* @__PURE__ */ a(M, { className: "mz-bloco__entrada mz-bloco__numero", inputMode: "numeric" })
      ] }),
      /* @__PURE__ */ s("span", { className: "mz-bloco__passos", children: [
        /* @__PURE__ */ a(h, { slot: "decrement", className: "mz-passo", "aria-label": `Menos uma ${t}`, children: /* @__PURE__ */ a(Wa, {}) }),
        /* @__PURE__ */ a(h, { slot: "increment", className: "mz-passo", "aria-label": `Mais uma ${t}`, children: /* @__PURE__ */ a(Oa, {}) })
      ] })
    ] }),
    /* @__PURE__ */ a($, { ajuda: n, erro: l })
  ] });
}
function ie({ rotulo: e, icone: o, ajuda: n, erro: l, opcoes: c, valor: t, aoMudar: i, forma: r = "bloco", rotuloEscondido: m, dica: d = "Escolha", desabilitado: u }) {
  const z = /* @__PURE__ */ a(D, { className: "mz mz-flutua", offset: 6, children: /* @__PURE__ */ a(Da, { className: "mz-lista", items: c, children: (N) => /* @__PURE__ */ s(wa, { id: N.id, textValue: N.texto, className: "mz-item", children: [
    /* @__PURE__ */ a("span", { className: "mz-item__texto", children: N.texto }),
    /* @__PURE__ */ a(x, {})
  ] }) }) }), C = { selectedKey: t, onSelectionChange: (N) => N != null && i(String(N)), isDisabled: u, isInvalid: !!l, placeholder: d };
  return r === "compacto" ? /* @__PURE__ */ s(aa, { ...C, className: "mz-campo", children: [
    /* @__PURE__ */ a(_, { className: m ? "mz-so-leitor" : "mz-campo__rotulo", children: e }),
    /* @__PURE__ */ s(h, { className: "mz-seletor__botao", children: [
      /* @__PURE__ */ a(ea, { children: ({ selectedText: N, isPlaceholder: p }) => p ? d : N }),
      /* @__PURE__ */ a(q, {})
    ] }),
    z
  ] }) : /* @__PURE__ */ s(aa, { ...C, className: "mz-campo-bloco", children: [
    /* @__PURE__ */ s(h, { className: f("mz-bloco", l && "mz-bloco--erro"), style: { cursor: "pointer" }, children: [
      o ? /* @__PURE__ */ a("span", { className: "mz-bloco__icone", children: o }) : null,
      /* @__PURE__ */ s("span", { className: "mz-bloco__meio", children: [
        /* @__PURE__ */ a(_, { className: "mz-bloco__rotulo", elementType: "span", children: e }),
        /* @__PURE__ */ a(ea, { className: "mz-bloco__valor", children: ({ selectedText: N, isPlaceholder: p }) => p ? d : N })
      ] }),
      /* @__PURE__ */ a("span", { className: "mz-bloco__seta", children: /* @__PURE__ */ a(q, {}) })
    ] }),
    z,
    /* @__PURE__ */ a($, { ajuda: n, erro: l })
  ] });
}
function re({ rotulo: e, opcoes: o, valor: n, aoMudar: l, forma: c = "solto", icone: t, larguraTotal: i }) {
  const r = o.map((m) => /* @__PURE__ */ s(ia, { value: m.id, className: "mz-filtro__item", children: [
    m.texto,
    m.conta != null ? /* @__PURE__ */ a("span", { className: "mz-filtro__conta", children: m.conta }) : null
  ] }, m.id));
  return c === "bloco" ? /* @__PURE__ */ a("div", { className: "mz-campo-bloco", children: /* @__PURE__ */ s(L, { value: n, onChange: l, orientation: "horizontal", className: "mz-bloco", children: [
    t ? /* @__PURE__ */ a("span", { className: "mz-bloco__icone", children: t }) : null,
    /* @__PURE__ */ a("span", { className: "mz-bloco__meio", children: /* @__PURE__ */ a(_, { className: "mz-bloco__rotulo", children: e }) }),
    /* @__PURE__ */ a("span", { className: "mz-filtro", children: r })
  ] }) }) : /* @__PURE__ */ a(L, { value: n, onChange: l, orientation: "horizontal", "aria-label": e, className: f("mz-filtro", i && "mz-filtro--cheio"), children: r });
}
function me({ children: e, forma: o = "solta", icone: n, rotulo: l, ...c }) {
  return o === "bloco" ? /* @__PURE__ */ a("div", { className: "mz-campo-bloco", children: /* @__PURE__ */ s(Y, { ...c, className: "mz-bloco mz-bloco--linha", children: [
    n ? /* @__PURE__ */ a("span", { className: "mz-bloco__icone", children: n }) : null,
    /* @__PURE__ */ s("span", { className: "mz-bloco__meio", children: [
      l ? /* @__PURE__ */ a("span", { className: "mz-bloco__rotulo", children: l }) : null,
      /* @__PURE__ */ a("span", { className: "mz-bloco__valor", children: e })
    ] }),
    /* @__PURE__ */ a("span", { className: "mz-chave", children: /* @__PURE__ */ a("span", { className: "mz-chave__trilho" }) })
  ] }) }) : /* @__PURE__ */ s(Y, { ...c, className: "mz-chave", children: [
    /* @__PURE__ */ a("span", { className: "mz-chave__trilho" }),
    e
  ] });
}
function de({ children: e, ...o }) {
  return /* @__PURE__ */ s(va, { ...o, className: "mz-marcar", children: [
    /* @__PURE__ */ a("span", { className: "mz-marcar__caixa", children: /* @__PURE__ */ a(x, {}) }),
    e
  ] });
}
function he({ rotulo: e, opcoes: o, valor: n, aoMudar: l }) {
  return /* @__PURE__ */ s(L, { value: n, onChange: l, className: "mz-opcoes", children: [
    /* @__PURE__ */ a(_, { className: "mz-campo__rotulo", children: e }),
    o.map((c) => /* @__PURE__ */ s(ia, { value: c.id, className: "mz-opcao", children: [
      /* @__PURE__ */ a("span", { className: "mz-opcao__bola" }),
      /* @__PURE__ */ s("span", { className: "mz-opcao__texto", children: [
        /* @__PURE__ */ a("strong", { children: c.titulo }),
        c.apoio ? /* @__PURE__ */ a("span", { children: c.apoio }) : null
      ] })
    ] }, c.id))
  ] });
}
function ue({ rotulo: e, icone: o, ajuda: n, erro: l, valores: c, aoMudar: t, dica: i, nomeDoItem: r = "o item", limpar: m = (d) => d.trim() }) {
  const [d, u] = V(""), z = ua(), C = () => {
    const p = m(d);
    p && !c.includes(p) && t([...c, p]), u("");
  }, N = (p) => {
    p.key === "Enter" || p.key === "," ? (p.preventDefault(), C()) : p.key === "Backspace" && d === "" && c.length && t(c.slice(0, -1));
  };
  return /* @__PURE__ */ s("div", { className: "mz-campo-bloco", children: [
    /* @__PURE__ */ s("div", { className: f("mz-bloco", "mz-bloco--alto", l && "mz-bloco--erro"), onPointerDown: y, children: [
      o ? /* @__PURE__ */ a("span", { className: "mz-bloco__icone", children: o }) : null,
      /* @__PURE__ */ s("span", { className: "mz-bloco__meio", children: [
        /* @__PURE__ */ a("label", { className: "mz-bloco__rotulo", htmlFor: z, children: e }),
        /* @__PURE__ */ s("span", { className: "mz-fichas", children: [
          c.map((p) => /* @__PURE__ */ s("span", { className: "mz-ficha", children: [
            p,
            /* @__PURE__ */ a("button", { type: "button", "aria-label": `Tirar ${r} ${p}`, onClick: () => t(c.filter((ha) => ha !== p)), children: /* @__PURE__ */ a(S, {}) })
          ] }, p)),
          /* @__PURE__ */ a("input", { id: z, className: "mz-bloco__entrada mz-fichas__entrada", value: d, placeholder: i, onChange: (p) => u(p.target.value), onKeyDown: N, onBlur: C })
        ] })
      ] })
    ] }),
    l || n ? /* @__PURE__ */ a("span", { className: "mz-bloco__ajuda", children: l ?? n }) : null
  ] });
}
const Ja = new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "2-digit", month: "2-digit", timeZone: "UTC" });
function pe({ rotulo: e, icone: o, ajuda: n, erro: l, valor: c, aoMudar: t, minimo: i, maximo: r }) {
  const [m, d] = V(!1), u = c ? Ja.format(new Date(Date.UTC(c.year, c.month - 1, c.day))) : "Escolha a data";
  return /* @__PURE__ */ s("div", { className: "mz-campo-bloco", children: [
    /* @__PURE__ */ s(ga, { isOpen: m, onOpenChange: d, children: [
      /* @__PURE__ */ s(h, { className: f("mz-bloco", l && "mz-bloco--erro"), style: { cursor: "pointer" }, children: [
        /* @__PURE__ */ a("span", { className: "mz-bloco__icone", children: o ?? /* @__PURE__ */ a(P, {}) }),
        /* @__PURE__ */ s("span", { className: "mz-bloco__meio", children: [
          /* @__PURE__ */ a("span", { className: "mz-bloco__rotulo", children: e }),
          /* @__PURE__ */ a("span", { className: "mz-bloco__valor", children: u })
        ] }),
        /* @__PURE__ */ a("span", { className: "mz-bloco__seta", children: /* @__PURE__ */ a(q, {}) })
      ] }),
      /* @__PURE__ */ a(D, { className: "mz mz-flutua", offset: 6, placement: "bottom start", children: /* @__PURE__ */ a(T, { "aria-label": e, style: { outline: "none" }, children: /* @__PURE__ */ s(
        ta,
        {
          "aria-label": e,
          value: c,
          minValue: i,
          maxValue: r,
          onChange: (z) => {
            t(z), d(!1);
          },
          className: "mz-calendario",
          style: { width: 320, marginTop: 0 },
          children: [
            /* @__PURE__ */ s("header", { className: "mz-calendario__topo", children: [
              /* @__PURE__ */ a(k, { style: { font: "inherit", margin: 0 } }),
              /* @__PURE__ */ s("span", { children: [
                /* @__PURE__ */ a(h, { slot: "previous", className: "mz-botao mz-botao--quieto mz-botao--p mz-botao--icone", "aria-label": "Mês anterior", children: /* @__PURE__ */ a(K, {}) }),
                /* @__PURE__ */ a(h, { slot: "next", className: "mz-botao mz-botao--quieto mz-botao--p mz-botao--icone", "aria-label": "Próximo mês", children: /* @__PURE__ */ a(U, {}) })
              ] })
            ] }),
            /* @__PURE__ */ a(W, { weekdayStyle: "narrow", children: (z) => /* @__PURE__ */ a(Z, { date: z, className: "mz-dia" }) })
          ]
        }
      ) }) })
    ] }),
    l || n ? /* @__PURE__ */ a("span", { className: "mz-bloco__ajuda", children: l ?? n }) : null
  ] });
}
function ze({ titulo: e, regra: o, aceita: n, varios: l, aoEscolher: c }) {
  return /* @__PURE__ */ a(
    xa,
    {
      className: "mz-envio",
      onDrop: async (t) => {
        const i = await Promise.all(t.items.filter((r) => r.kind === "file").map((r) => r.getFile()));
        i.length && c(l ? i : i.slice(0, 1));
      },
      children: ({ isDropTarget: t }) => /* @__PURE__ */ s(v, { children: [
        /* @__PURE__ */ a("span", { className: "mz-envio__icone", children: /* @__PURE__ */ a(ra, {}) }),
        /* @__PURE__ */ a("strong", { children: t ? "Pode soltar" : e }),
        t ? null : /* @__PURE__ */ s("span", { className: "mz-apoio", children: [
          "ou",
          /* @__PURE__ */ a(Ca, { acceptedFileTypes: n, allowsMultiple: l, onSelect: (i) => i && c(Array.from(i)), children: /* @__PURE__ */ a(h, { className: "mz-botao mz-botao--secundario mz-botao--p", children: "Escolher arquivo" }) })
        ] }),
        /* @__PURE__ */ a("span", { className: "mz-etiqueta", children: o })
      ] })
    }
  );
}
function Ne({ nome: e, detalhe: o, progresso: n, aoRemover: l }) {
  const c = n != null && n < 100;
  return /* @__PURE__ */ s("div", { className: "mz-arquivo", children: [
    /* @__PURE__ */ a("span", { className: f("mz-bloco__icone", !c && "mz-bloco__icone--feito"), children: c ? /* @__PURE__ */ a(ra, {}) : /* @__PURE__ */ a(x, {}) }),
    /* @__PURE__ */ s("span", { className: "mz-arquivo__meio", children: [
      /* @__PURE__ */ a("strong", { children: e }),
      c ? /* @__PURE__ */ a("span", { className: "mz-progresso", role: "progressbar", "aria-valuenow": n, "aria-valuemin": 0, "aria-valuemax": 100, "aria-label": `Envio de ${e}`, children: /* @__PURE__ */ a("span", { className: "mz-progresso__cheio", style: { width: `${n}%` } }) }) : null,
      /* @__PURE__ */ a("span", { className: "mz-etiqueta", children: o })
    ] }),
    l ? /* @__PURE__ */ a(h, { className: "mz-botao mz-botao--quieto mz-botao--p mz-botao--icone", "aria-label": c ? `Cancelar o envio de ${e}` : `Remover ${e}`, onPress: l, children: /* @__PURE__ */ a(S, {}) }) : null
  ] });
}
function be({ children: e, passos: o }) {
  const n = ca(null);
  return /* @__PURE__ */ s("div", { ref: n, children: [
    /* @__PURE__ */ a("div", { className: "mz-comando", children: e }),
    o?.length ? /* @__PURE__ */ a("ul", { className: "mz-passos", "aria-live": "polite", children: o.map((l) => /* @__PURE__ */ s("li", { className: l.pronto ? "is-pronto" : "is-feito", children: [
      l.pronto ? /* @__PURE__ */ a(Ka, {}) : null,
      l.texto
    ] }, l.texto)) }) : null
  ] });
}
const g = (...e) => e.filter(Boolean).join(" ");
function _e({ tom: e = "neutro", children: o, trocou: n }) {
  return /* @__PURE__ */ a("span", { className: g("mz-selo", e !== "neutro" && `mz-selo--${e}`, n && "mz-selo--trocou"), children: o });
}
function fe({ titulo: e, children: o, acao: n }) {
  return /* @__PURE__ */ s("div", { className: "mz-vazio", children: [
    /* @__PURE__ */ a(Ua, {}),
    /* @__PURE__ */ a("h3", { className: "mz-titulo-peca", children: e }),
    o ? /* @__PURE__ */ a("p", { className: "mz-apoio", children: o }) : null,
    n
  ] });
}
function ve({ rotulo: e, colunas: o, linhas: n, idDe: l, tomDe: c, vazio: t, novas: i }) {
  if (n.length === 0 && t) return /* @__PURE__ */ a("div", { className: "mz-tabela", children: /* @__PURE__ */ a("div", { style: { background: "var(--mz-papel)", borderRadius: "var(--mz-raio-g)" }, children: t }) });
  const r = (m) => g(m.tipo === "chave" && "mz-col-chave", m.tipo === "marco" && "mz-col-numero mz-col-marco", m.tipo === "numero" && "mz-col-numero", m.tipo === "estado" && "mz-col-estado", m.tipo === "acao" && "mz-col-acao") || void 0;
  return /* @__PURE__ */ a("div", { className: "mz-tabela", children: /* @__PURE__ */ s("table", { "aria-label": e, children: [
    /* @__PURE__ */ a("thead", { children: /* @__PURE__ */ a("tr", { children: o.map((m) => /* @__PURE__ */ a("th", { scope: "col", children: m.tituloEscondido ? /* @__PURE__ */ a("span", { className: "mz-so-leitor", children: m.titulo }) : m.titulo.toLowerCase() }, m.id)) }) }),
    /* @__PURE__ */ a("tbody", { children: n.map((m) => {
      const d = l(m);
      return /* @__PURE__ */ a("tr", { "data-linha": d, className: g(`mz-linha--${c?.(m) ?? "neutro"}`, i?.has(d) && "mz-linha-nova"), children: o.map((u) => {
        const z = u.celula ? u.celula(m) : m[u.id] ?? null;
        return /* @__PURE__ */ a("td", { className: r(u), children: u.tipo === "acao" ? z || null : /* @__PURE__ */ s(v, { children: [
          /* @__PURE__ */ a("span", { className: "mz-tabela__rotulo", children: u.titulo.toLowerCase() }),
          z
        ] }) }, u.id);
      }) }, d);
    }) })
  ] }) });
}
function Qa({ assunto: e = "tempo", children: o }) {
  return /* @__PURE__ */ a("span", { className: `mz-assunto mz-assunto--${e}`, "aria-hidden": "true", children: o });
}
function ge({ rotulo: e, numero: o, unidade: n, nota: l, tom: c = "papel", icone: t, assunto: i = "tempo", semDado: r }) {
  return /* @__PURE__ */ s("div", { className: g("mz-cartao", c !== "papel" && `mz-cartao--${c}`, r && "mz-cartao--vazio"), children: [
    t ? /* @__PURE__ */ a(Qa, { assunto: i, children: t }) : null,
    /* @__PURE__ */ a("span", { className: "mz-cartao__rotulo", children: e }),
    /* @__PURE__ */ s("span", { className: "mz-cartao__numero", children: [
      o,
      n ? /* @__PURE__ */ a("small", { children: n }) : null
    ] }),
    l ? /* @__PURE__ */ a("span", { className: "mz-cartao__nota", children: l }) : null
  ] });
}
function ye({ children: e }) {
  return /* @__PURE__ */ a("div", { className: "mz-cartoes", children: e });
}
function xe({ pergunta: e, apoio: o, barras: n, meta: l, teto: c, formato: t = (r) => String(r), menosEhMelhor: i }) {
  const r = c ?? Math.max(l, ...n.map((d) => d.valor)) * 1.1, m = (d) => i ? d <= l : d >= l;
  return /* @__PURE__ */ s("div", { className: "mz-grafico", children: [
    /* @__PURE__ */ a("h3", { className: "mz-titulo-peca", children: e }),
    o ? /* @__PURE__ */ a("p", { className: "mz-apoio", children: o }) : null,
    /* @__PURE__ */ s("div", { className: "mz-barras", style: { "--meta": `${Math.min(100, l / r * 100)}%` }, children: [
      n.map((d) => /* @__PURE__ */ s("div", { className: g("mz-barra", m(d.valor) && "mz-barra--bateu"), children: [
        /* @__PURE__ */ a("span", { className: "mz-barra__dia", children: d.rotulo }),
        /* @__PURE__ */ a("span", { className: "mz-barra__trilho", children: /* @__PURE__ */ a("span", { className: "mz-barra__cheio", style: { width: `${Math.min(100, d.valor / r * 100)}%` } }) }),
        /* @__PURE__ */ a("span", { className: "mz-barra__valor", children: t(d.valor) }),
        /* @__PURE__ */ a("span", { className: "mz-barra__nota", children: m(d.valor) ? "bateu" : `${i ? "passou" : "faltou"} ${t(Math.abs(l - d.valor))}` })
      ] }, d.rotulo)),
      /* @__PURE__ */ a("span", { className: "mz-barras__meta", children: /* @__PURE__ */ s("span", { children: [
        "meta ",
        t(l)
      ] }) })
    ] })
  ] });
}
function Ce({ rotulo: e, feito: o, total: n, nota: l }) {
  const c = n > 0 ? Math.min(100, o / n * 100) : 0;
  return /* @__PURE__ */ s("div", { className: "mz-andamento", children: [
    /* @__PURE__ */ s("div", { className: "mz-andamento__topo", children: [
      /* @__PURE__ */ a("span", { children: e }),
      /* @__PURE__ */ s("span", { className: "mz-numero", children: [
        o.toLocaleString("pt-BR"),
        " de ",
        n.toLocaleString("pt-BR")
      ] })
    ] }),
    /* @__PURE__ */ a("span", { className: "mz-progresso", role: "progressbar", "aria-label": e, "aria-valuenow": o, "aria-valuemin": 0, "aria-valuemax": n, children: /* @__PURE__ */ a("span", { className: "mz-progresso__cheio", style: { width: `${c}%` } }) }),
    l ? /* @__PURE__ */ a("span", { className: "mz-apoio", children: l }) : null
  ] });
}
function De({ etapas: e, atual: o }) {
  return /* @__PURE__ */ a("ol", { className: "mz-etapas", children: e.map((n, l) => {
    const c = l + 1;
    return /* @__PURE__ */ s("li", { className: c < o ? "is-feita" : c === o ? "is-atual" : void 0, "aria-current": c === o ? "step" : void 0, children: [
      /* @__PURE__ */ a("span", { className: "mz-etapas__ponto", children: c < o ? /* @__PURE__ */ a(x, {}) : c }),
      n
    ] }, n);
  }) });
}
function we({ pagina: e, totalDeLinhas: o, porPagina: n, aoMudar: l }) {
  const c = Math.max(1, Math.ceil(o / n)), t = o === 0 ? 0 : (e - 1) * n + 1, i = Math.min(o, e * n), m = [...new Set([1, c, e - 1, e, e + 1].filter((d) => d >= 1 && d <= c))].sort((d, u) => d - u);
  return /* @__PURE__ */ s("div", { className: "mz-paginas", children: [
    /* @__PURE__ */ s("span", { className: "mz-etiqueta", children: [
      "linhas ",
      t.toLocaleString("pt-BR"),
      " a ",
      i.toLocaleString("pt-BR"),
      " de ",
      o.toLocaleString("pt-BR")
    ] }),
    /* @__PURE__ */ s("nav", { "aria-label": "Páginas", children: [
      /* @__PURE__ */ a(h, { className: "mz-botao mz-botao--secundario mz-botao--p mz-botao--icone", "aria-label": "Página anterior", isDisabled: e <= 1, onPress: () => l(e - 1), children: /* @__PURE__ */ a(K, {}) }),
      m.map((d, u) => /* @__PURE__ */ s("span", { style: { display: "contents" }, children: [
        u > 0 && d - m[u - 1] > 1 ? /* @__PURE__ */ a("span", { className: "mz-pagina mz-pagina--pulo", children: "…" }) : null,
        /* @__PURE__ */ a(h, { className: g("mz-pagina", d === e && "is-atual"), "aria-current": d === e ? "page" : void 0, "aria-label": `Página ${d}`, onPress: () => l(d), children: d })
      ] }, d)),
      /* @__PURE__ */ a(h, { className: "mz-botao mz-botao--secundario mz-botao--p mz-botao--icone", "aria-label": "Próxima página", isDisabled: e >= c, onPress: () => l(e + 1), children: /* @__PURE__ */ a(U, {}) })
    ] })
  ] });
}
function Xa({ largura: e = 120, selo: o }) {
  return /* @__PURE__ */ a("span", { className: g("mz-osso", o && "mz-osso--selo"), style: o ? void 0 : { width: e } });
}
function Me({ colunas: e, linhas: o = 3 }) {
  const n = [150, 120, 170, 140, 160];
  return /* @__PURE__ */ a("div", { className: "mz-tabela", "aria-busy": "true", children: /* @__PURE__ */ s("table", { children: [
    /* @__PURE__ */ a("thead", { children: /* @__PURE__ */ a("tr", { children: e.map((l) => /* @__PURE__ */ a("th", { children: l.tipo === "acao" ? "" : l.titulo.toLowerCase() }, l.titulo)) }) }),
    /* @__PURE__ */ a("tbody", { children: Array.from({ length: o }, (l, c) => /* @__PURE__ */ a("tr", { children: e.map((t) => /* @__PURE__ */ a("td", { children: t.tipo === "acao" ? null : /* @__PURE__ */ a(Xa, { selo: t.tipo === "estado", largura: t.tipo === "chave" ? n[c % 5] : t.tipo === "numero" || t.tipo === "marco" ? 48 : 88 }) }, t.titulo)) }, c)) })
  ] }) });
}
const J = (...e) => e.filter(Boolean).join(" ");
function qe({ rotulo: e, abas: o, atual: n, aoMudar: l, children: c }) {
  return /* @__PURE__ */ s(Ma, { selectedKey: n, onSelectionChange: (t) => l(String(t)), children: [
    /* @__PURE__ */ a(qa, { "aria-label": e, className: "mz-abas", children: o.map((t) => /* @__PURE__ */ s(Pa, { id: t.id, className: "mz-aba", children: [
      t.texto,
      t.conta != null ? /* @__PURE__ */ a("span", { className: "mz-filtro__conta", children: t.conta.toLocaleString("pt-BR") }) : null
    ] }, t.id)) }),
    /* @__PURE__ */ a(Ta, { id: n, className: "mz-abas-painel", children: c })
  ] });
}
function Pe({ marca: e, nome: o, areas: n = [], atual: l, fim: c, aoIr: t }) {
  return /* @__PURE__ */ s("header", { className: "mz-topo", children: [
    e ?? /* @__PURE__ */ a("span", { className: "mz-topo__marca" }),
    /* @__PURE__ */ a("strong", { children: o }),
    n.length ? /* @__PURE__ */ a("nav", { className: "mz-topo__links", "aria-label": "Principal", children: n.map((i) => /* @__PURE__ */ a(
      "a",
      {
        href: i.href,
        className: i.id === l ? "is-atual" : void 0,
        "aria-current": i.id === l ? "page" : void 0,
        onClick: (r) => {
          t?.(i.id) === !1 && r.preventDefault();
        },
        children: i.texto
      },
      i.id
    )) }) : null,
    c ? /* @__PURE__ */ a("span", { className: "mz-topo__fim", children: c }) : null
  ] });
}
function Te({ grupos: e, atual: o, aoIr: n }) {
  return /* @__PURE__ */ a("nav", { className: "mz-lateral", "aria-label": "Áreas", children: e.map((l, c) => /* @__PURE__ */ s("div", { style: { display: "contents" }, children: [
    l.titulo ? /* @__PURE__ */ a("span", { className: "mz-etiqueta", children: l.titulo.toLowerCase() }) : null,
    l.areas.map((t) => /* @__PURE__ */ s(
      "a",
      {
        href: t.href,
        className: J("mz-lateral__item", t.id === o && "is-atual"),
        "aria-current": t.id === o ? "page" : void 0,
        onClick: (i) => {
          n?.(t.id) === !1 && i.preventDefault();
        },
        children: [
          t.icone,
          /* @__PURE__ */ a("span", { children: t.texto }),
          t.conta ? /* @__PURE__ */ a("span", { className: "mz-lateral__conta", children: t.conta }) : null
        ]
      },
      t.id
    ))
  ] }, l.titulo ?? c)) });
}
function ke({ areas: e, atual: o, aoIr: n }) {
  return /* @__PURE__ */ a("nav", { className: "mz-inferior", "aria-label": "Áreas", children: e.map((l) => /* @__PURE__ */ s(
    "a",
    {
      href: l.href,
      className: J("mz-inferior__item", l.id === o && "is-atual"),
      "aria-current": l.id === o ? "page" : void 0,
      onClick: (c) => {
        n?.(l.id) === !1 && c.preventDefault();
      },
      children: [
        /* @__PURE__ */ a("span", { className: "mz-inferior__icone", children: l.icone }),
        l.texto
      ]
    },
    l.id
  )) });
}
function Se({ rotulo: e, acoes: o, aoEscolher: n, icone: l }) {
  const c = o.filter((r) => !r.perigo), t = o.filter((r) => r.perigo), i = (r) => /* @__PURE__ */ s($a, { id: r.id, textValue: r.texto, className: J("mz-item", r.perigo && "mz-item--perigo"), children: [
    r.icone ? /* @__PURE__ */ a("span", { className: "mz-item__icone", children: r.icone }) : null,
    /* @__PURE__ */ a("span", { className: "mz-item__texto", children: r.texto })
  ] }, r.id);
  return /* @__PURE__ */ s(ka, { children: [
    /* @__PURE__ */ a(h, { className: "mz-botao mz-botao--secundario mz-botao--icone", "aria-label": e, children: l ?? /* @__PURE__ */ a(Ga, {}) }),
    /* @__PURE__ */ a(D, { className: "mz mz-flutua", offset: 6, placement: "bottom end", children: /* @__PURE__ */ s(Sa, { className: "mz-lista", "aria-label": e, onAction: (r) => n(String(r)), style: { minWidth: 220 }, children: [
      c.map(i),
      c.length && t.length ? /* @__PURE__ */ a(Ia, { className: "mz-lista__sep" }) : null,
      t.map(i)
    ] }) })
  ] });
}
const la = (...e) => e.filter(Boolean).join(" ");
function Ie({ aberta: e, aoMudar: o, titulo: n, apoio: l, icone: c, children: t, acoes: i, dica: r = "esc fecha", podeFechar: m = !0 }) {
  return /* @__PURE__ */ a(Aa, { isOpen: e, onOpenChange: o, isDismissable: m, isKeyboardDismissDisabled: !m, className: "mz mz-fundo-janela", children: /* @__PURE__ */ a(La, { className: "mz-janela", children: /* @__PURE__ */ s(T, { children: [
    /* @__PURE__ */ s("div", { className: "mz-janela__topo", children: [
      c ? /* @__PURE__ */ a("span", { className: "mz-janela__icone", children: c }) : null,
      /* @__PURE__ */ s("div", { className: "mz-janela__titulos", children: [
        /* @__PURE__ */ a(k, { slot: "title", className: "mz-titulo-secao", children: n }),
        l ? /* @__PURE__ */ a("p", { className: "mz-apoio", children: l }) : null
      ] }),
      m ? /* @__PURE__ */ a(h, { className: "mz-botao mz-botao--quieto mz-botao--icone", "aria-label": "Fechar", onPress: () => o(!1), children: /* @__PURE__ */ a(S, {}) }) : null
    ] }),
    /* @__PURE__ */ a("div", { className: "mz-janela__corpo", children: t }),
    i ? /* @__PURE__ */ s("div", { className: "mz-janela__acoes", children: [
      /* @__PURE__ */ a("span", { className: "mz-etiqueta", children: m ? r : "" }),
      /* @__PURE__ */ a("span", { className: "mz-janela__botoes", children: i })
    ] }) : null
  ] }) }) });
}
const ma = ba(() => {
  throw new Error("Envolva a tela com <Avisos> antes de usar useAviso().");
});
function $e() {
  return Na(ma);
}
function Be({ children: e, acimaDaBarra: o }) {
  const [n, l] = V(null), c = ca(null), t = X(() => {
    c.current && clearTimeout(c.current), l(null);
  }, []), i = X(
    (m) => {
      c.current && clearTimeout(c.current), l({ ...m, chave: Date.now() }), c.current = setTimeout(() => l(null), m.duracao ?? 5e3);
    },
    []
  );
  pa(() => () => {
    c.current && clearTimeout(c.current);
  }, []);
  const r = za(() => i, [i]);
  return /* @__PURE__ */ s(ma.Provider, { value: r, children: [
    e,
    /* @__PURE__ */ a("div", { className: la("mz mz-avisos", o && "mz-avisos--acima-da-barra"), children: n ? /* @__PURE__ */ s("div", { className: la("mz-aviso", n.tom === "erro" && "mz-aviso--erro"), role: n.tom === "erro" ? "alert" : "status", children: [
      /* @__PURE__ */ s("span", { className: "mz-aviso__texto", children: [
        n.tom === "erro" ? /* @__PURE__ */ a(I, {}) : /* @__PURE__ */ a(x, {}),
        n.texto
      ] }),
      n.acao ? /* @__PURE__ */ a(
        "button",
        {
          type: "button",
          className: "mz-aviso__acao",
          onClick: () => {
            n.acao?.aoPressionar(), t();
          },
          children: n.acao.texto
        }
      ) : null
    ] }, n.chave) : null })
  ] });
}
function je({ texto: e, children: o }) {
  return /* @__PURE__ */ s(Ba, { delay: 500, closeDelay: 0, children: [
    o,
    /* @__PURE__ */ a(ja, { className: "mz mz-balao", offset: 0, children: e })
  ] });
}
const Q = (...e) => e.filter(Boolean).join(" ");
function Ae({ tom: e = "neutro", titulo: o, children: n }) {
  return /* @__PURE__ */ s("div", { className: Q("mz-alerta", e !== "neutro" && `mz-alerta--${e}`), role: e === "perigo" ? "alert" : "note", children: [
    e === "positivo" ? /* @__PURE__ */ a(x, {}) : /* @__PURE__ */ a(I, {}),
    /* @__PURE__ */ s("div", { children: [
      o ? /* @__PURE__ */ a("strong", { className: "mz-alerta__titulo", children: o }) : null,
      n ? /* @__PURE__ */ a("div", { className: "mz-alerta__texto", children: n }) : null
    ] })
  ] });
}
function Le({ titulo: e, children: o, abertoNoInicio: n }) {
  return /* @__PURE__ */ s(Va, { defaultExpanded: n, className: "mz-recolhe", children: [
    /* @__PURE__ */ a(k, { style: { margin: 0 }, children: /* @__PURE__ */ s(h, { slot: "trigger", className: "mz-recolhe__botao", children: [
      /* @__PURE__ */ a(q, {}),
      e
    ] }) }),
    /* @__PURE__ */ a(Ha, { className: "mz-recolhe__painel", children: o })
  ] });
}
function Ee({ variante: e = "secundario", tamanho: o = "m", icone: n, children: l, className: c, ...t }) {
  return /* @__PURE__ */ s("a", { ...t, className: Q("mz-botao", `mz-botao--${e}`, o !== "m" && `mz-botao--${o}`, c), children: [
    n,
    l
  ] });
}
const da = () => /* @__PURE__ */ s("header", { className: "mz-calendario__topo", children: [
  /* @__PURE__ */ a(k, { style: { font: "inherit", margin: 0 } }),
  /* @__PURE__ */ s("span", { children: [
    /* @__PURE__ */ a(h, { slot: "previous", className: "mz-botao mz-botao--quieto mz-botao--p mz-botao--icone", "aria-label": "Mês anterior", children: /* @__PURE__ */ a(K, {}) }),
    /* @__PURE__ */ a(h, { slot: "next", className: "mz-botao mz-botao--quieto mz-botao--p mz-botao--icone", "aria-label": "Próximo mês", children: /* @__PURE__ */ a(U, {}) })
  ] })
] });
function Re({ rotulo: e, rotuloEscondido: o, valor: n, aoMudar: l, minimo: c, maximo: t }) {
  return /* @__PURE__ */ s(
    Ra,
    {
      value: n ? { start: n.inicio, end: n.fim } : null,
      onChange: (i) => l(i ? { inicio: i.start, fim: i.end } : null),
      minValue: c,
      maxValue: t,
      className: "mz-campo",
      children: [
        /* @__PURE__ */ a(_, { className: o ? "mz-so-leitor" : "mz-campo__rotulo", children: e }),
        /* @__PURE__ */ s(G, { className: "mz-periodo", children: [
          /* @__PURE__ */ a(E, { slot: "start", className: "mz-data-digitada", children: (i) => /* @__PURE__ */ a(R, { segment: i, className: "mz-segmento" }) }),
          /* @__PURE__ */ a("span", { className: "mz-periodo__ate", "aria-hidden": "true", children: "a" }),
          /* @__PURE__ */ a(E, { slot: "end", className: "mz-data-digitada", children: (i) => /* @__PURE__ */ a(R, { segment: i, className: "mz-segmento" }) }),
          /* @__PURE__ */ a(h, { className: "mz-periodo__botao", "aria-label": "Abrir o calendário", children: /* @__PURE__ */ a(P, {}) })
        ] }),
        /* @__PURE__ */ a(D, { className: "mz mz-flutua", offset: 6, placement: "bottom end", children: /* @__PURE__ */ a(T, { "aria-label": e, style: { outline: "none" }, children: /* @__PURE__ */ s(Fa, { className: "mz-calendario", style: { width: 320, marginTop: 0 }, children: [
          /* @__PURE__ */ a(da, {}),
          /* @__PURE__ */ a(W, { weekdayStyle: "narrow", children: (i) => /* @__PURE__ */ a(Z, { date: i, className: "mz-dia mz-dia--faixa" }) })
        ] }) }) })
      ]
    }
  );
}
function Fe({ rotulo: e, icone: o, valor: n, aoMudar: l, ajuda: c, erro: t, obrigatorio: i }) {
  return /* @__PURE__ */ s(Ea, { value: n, onChange: (r) => l(r), granularity: "minute", hourCycle: 24, hideTimeZone: !0, isRequired: i, isInvalid: !!t, className: "mz-campo-bloco", children: [
    /* @__PURE__ */ s(G, { className: Q("mz-bloco", t && "mz-bloco--erro"), children: [
      /* @__PURE__ */ a("span", { className: "mz-bloco__icone", children: o ?? /* @__PURE__ */ a(P, {}) }),
      /* @__PURE__ */ s("span", { className: "mz-bloco__meio", children: [
        /* @__PURE__ */ s(_, { className: "mz-bloco__rotulo", children: [
          e,
          i ? /* @__PURE__ */ a("span", { className: "mz-bloco__marca", children: "obrigatório" }) : null
        ] }),
        /* @__PURE__ */ a(E, { className: "mz-data-digitada mz-bloco__numero", children: (r) => /* @__PURE__ */ a(R, { segment: r, className: "mz-segmento" }) })
      ] }),
      /* @__PURE__ */ a(h, { className: "mz-passo", "aria-label": "Abrir o calendário", children: /* @__PURE__ */ a(P, {}) })
    ] }),
    t ? /* @__PURE__ */ a(H, { className: "mz-bloco__ajuda", children: /* @__PURE__ */ s("span", { style: { display: "inline-flex", gap: 6, alignItems: "center" }, children: [
      /* @__PURE__ */ a(I, {}),
      t
    ] }) }) : c ? /* @__PURE__ */ a(O, { slot: "description", className: "mz-bloco__ajuda", children: c }) : null,
    /* @__PURE__ */ a(D, { className: "mz mz-flutua", offset: 6, placement: "bottom end", children: /* @__PURE__ */ a(T, { "aria-label": e, style: { outline: "none" }, children: /* @__PURE__ */ s(ta, { className: "mz-calendario", style: { width: 320, marginTop: 0 }, children: [
      /* @__PURE__ */ a(da, {}),
      /* @__PURE__ */ a(W, { weekdayStyle: "narrow", children: (r) => /* @__PURE__ */ a(Z, { date: r, className: "mz-dia" }) })
    ] }) }) })
  ] });
}
const F = (e) => {
  const o = e.replace("#", "").trim(), n = o.length === 3 ? o.split("").map((l) => l + l).join("") : o;
  if (!/^[0-9a-f]{6}$/i.test(n)) throw new Error(`Cor inválida: "${e}". Use o formato #00B368.`);
  return [0, 2, 4].map((l) => parseInt(n.slice(l, l + 2), 16));
}, w = (e) => "#" + e.map((o) => Math.round(o).toString(16).padStart(2, "0")).join(""), oa = ([e, o, n]) => {
  const l = (c) => {
    const t = c / 255;
    return t <= 0.03928 ? t / 12.92 : ((t + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * l(e) + 0.7152 * l(o) + 0.0722 * l(n);
}, B = (e, o) => {
  const [n, l] = [oa(F(e)), oa(F(o))].sort((c, t) => t - c);
  return (n + 0.05) / (l + 0.05);
}, na = (e, o, n) => e.map((l, c) => l + (o[c] - l) * n), sa = "#131313", j = "#ffffff";
function Ya(e) {
  const o = F(e), n = w(o);
  let l = o;
  for (let i = 0; i < 40 && B(w(l), j) < 4.5; i++) l = na(l, [0, 0, 0], 0.06);
  const c = w(na(o, [255, 255, 255], 0.88)), t = B(sa, n) >= B(j, n) ? sa : j;
  return { destaque: n, destaqueForte: w(l), destaqueClaro: c, sobreDestaque: t };
}
function Ve(e, o = document.documentElement) {
  const n = Ya(e);
  return o.style.setProperty("--destaque", n.destaque), o.style.setProperty("--destaque-forte", n.destaqueForte), o.style.setProperty("--destaque-claro", n.destaqueClaro), o.style.setProperty("--sobre-destaque", n.sobreDestaque), n;
}
function He(e) {
  e ? document.documentElement.setAttribute("data-mz-movimento", "ligado") : document.documentElement.removeAttribute("data-mz-movimento");
}
export {
  qe as Abas,
  Ae as Alerta,
  ce as AreaTexto,
  Ne as ArquivoEnviado,
  Be as Avisos,
  ke as BarraInferior,
  Pe as BarraTopo,
  xe as BarrasMeta,
  oe as Botao,
  Ee as BotaoLink,
  se as Busca,
  de as CaixaMarcar,
  Ua as Caminhos,
  ne as Campo,
  pe as CampoData,
  Fe as CampoDataHora,
  te as CampoNumero,
  Re as CampoPeriodo,
  ge as Cartao,
  ye as Cartoes,
  me as Chave,
  be as Comando,
  Ke as DataDoCalendario,
  Ue as DataHoraDoCalendario,
  je as Dica,
  ze as EnvioArquivo,
  Xa as Esqueleto,
  Me as EsqueletoTabela,
  De as Etapas,
  Ka as Faisca,
  ue as Fichas,
  re as Filtro,
  Qa as IconeDeAssunto,
  Ze as Idioma,
  Ie as Janela,
  Se as Menu,
  Te as MenuLateral,
  he as Opcoes,
  we as Paginacao,
  Ce as Progresso,
  Le as Recolhivel,
  ie as Seletor,
  _e as Selo,
  ve as Tabela,
  fe as Vazio,
  Ya as calcularMarca,
  B as contraste,
  Ve as definirMarca,
  He as definirMovimento,
  Je as fusoDoAparelho,
  Qe as hoje,
  Xe as lerData,
  Ye as lerDataHora,
  $e as useAviso
};

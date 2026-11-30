import { jsx as a, jsxs as c, Fragment as v } from "react/jsx-runtime";
import { useState as $, useRef as H, useId as na, useCallback as L, useEffect as sa, useMemo as ca, useContext as ta, createContext as ia } from "react";
import { TextField as S, Label as f, TextArea as ra, Button as u, SearchField as ma, Input as M, Checkbox as da, FieldError as K, Text as Z, DialogTrigger as ha, Popover as j, Dialog as U, Calendar as ua, Heading as J, CalendarGrid as pa, CalendarCell as za, NumberField as Na, Group as _a, Switch as E, DropZone as ba, FileTrigger as fa, Radio as Q, RadioGroup as k, Select as R, SelectValue as F, ListBox as va, ListBoxItem as ga, Tabs as ya, TabList as xa, Tab as Ca, TabPanel as wa, MenuTrigger as Ma, Menu as qa, Separator as Da, MenuItem as Pa, TooltipTrigger as Ta, Tooltip as Sa, ModalOverlay as ka, Modal as Ba } from "react-aria-components";
import { I18nProvider as Se } from "react-aria-components";
import { CalendarDate as Be, getLocalTimeZone as Ie, today as $e, parseDate as je } from "@internationalized/date";
const _ = (e) => /* @__PURE__ */ a("svg", { viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", strokeWidth: 2, strokeLinecap: "round", strokeLinejoin: "round", "aria-hidden": "true", children: e }), Ia = () => _(/* @__PURE__ */ c(v, { children: [
  /* @__PURE__ */ a("path", { d: "M5 12h14" }),
  /* @__PURE__ */ a("path", { d: "M12 5v14" })
] })), $a = () => _(/* @__PURE__ */ a("path", { d: "M5 12h14" })), C = () => _(/* @__PURE__ */ a("path", { d: "M20 6 9 17l-5-5" })), q = () => _(/* @__PURE__ */ c(v, { children: [
  /* @__PURE__ */ a("path", { d: "M18 6 6 18" }),
  /* @__PURE__ */ a("path", { d: "m6 6 12 12" })
] })), ja = () => _(/* @__PURE__ */ c(v, { children: [
  /* @__PURE__ */ a("circle", { cx: "11", cy: "11", r: "8" }),
  /* @__PURE__ */ a("path", { d: "m21 21-4.3-4.3" })
] })), B = () => _(/* @__PURE__ */ a("path", { d: "m6 9 6 6 6-6" })), X = () => _(/* @__PURE__ */ a("path", { d: "m15 18-6-6 6-6" })), Y = () => _(/* @__PURE__ */ a("path", { d: "m9 18 6-6-6-6" })), aa = () => _(/* @__PURE__ */ c(v, { children: [
  /* @__PURE__ */ a("circle", { cx: "12", cy: "12", r: "10" }),
  /* @__PURE__ */ a("path", { d: "M12 8v4" }),
  /* @__PURE__ */ a("path", { d: "M12 16h.01" })
] })), ea = () => _(/* @__PURE__ */ c(v, { children: [
  /* @__PURE__ */ a("path", { d: "M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" }),
  /* @__PURE__ */ a("path", { d: "m17 8-5-5-5 5" }),
  /* @__PURE__ */ a("path", { d: "M12 3v12" })
] })), Aa = () => _(/* @__PURE__ */ c(v, { children: [
  /* @__PURE__ */ a("path", { d: "M8 2v4" }),
  /* @__PURE__ */ a("path", { d: "M16 2v4" }),
  /* @__PURE__ */ a("rect", { x: "3", y: "4", width: "18", height: "18", rx: "2" }),
  /* @__PURE__ */ a("path", { d: "M3 10h18" })
] })), La = () => _(/* @__PURE__ */ c(v, { children: [
  /* @__PURE__ */ a("circle", { cx: "12", cy: "12", r: "1" }),
  /* @__PURE__ */ a("circle", { cx: "19", cy: "12", r: "1" }),
  /* @__PURE__ */ a("circle", { cx: "5", cy: "12", r: "1" })
] })), Ea = () => /* @__PURE__ */ a("svg", { viewBox: "0 0 24 24", "aria-hidden": "true", className: "mz-faisca", children: /* @__PURE__ */ a("path", { d: "M12 0l2.6 9.4L24 12l-9.4 2.6L12 24l-2.6-9.4L0 12l9.4-2.6Z" }) }), Ra = () => /* @__PURE__ */ c("svg", { viewBox: "0 0 120 56", fill: "none", "aria-hidden": "true", children: [
  /* @__PURE__ */ a("path", { d: "M10 28C42 28 52 8 110 8", style: { stroke: "var(--mz-borda)" }, strokeWidth: 1.5 }),
  /* @__PURE__ */ a("path", { d: "M10 28C42 28 52 48 110 48", style: { stroke: "var(--mz-borda)" }, strokeWidth: 1.5 }),
  /* @__PURE__ */ a("path", { d: "M10 28H104", style: { stroke: "var(--mz-destaque-forte)" }, strokeWidth: 3 }),
  /* @__PURE__ */ a("circle", { cx: "108", cy: "28", r: "6", style: { fill: "var(--mz-lima)", stroke: "var(--mz-tinta)" }, strokeWidth: 1.5 }),
  /* @__PURE__ */ a("circle", { cx: "10", cy: "28", r: "6", style: { fill: "var(--mz-tinta)" } })
] }), b = (...e) => e.filter(Boolean).join(" ");
function Ka({ variante: e = "secundario", tamanho: o = "m", icone: n, carregando: l, soIcone: s, larguraTotal: t, children: i, ...r }) {
  return /* @__PURE__ */ c(
    u,
    {
      ...r,
      isPending: l,
      "aria-label": s && typeof i == "string" ? i : r["aria-label"],
      className: b("mz-botao", `mz-botao--${e}`, o !== "m" && `mz-botao--${o}`, s && "mz-botao--icone"),
      style: t ? { width: "100%" } : void 0,
      children: [
        l ? /* @__PURE__ */ a("span", { className: "mz-giro" }) : n,
        s ? null : i
      ]
    }
  );
}
function y(e) {
  if (e.target.closest('input, textarea, button, [role="radio"], [role="switch"], label[data-rac]')) return;
  const n = e.currentTarget.querySelector("input, textarea");
  n && (e.preventDefault(), n.focus());
}
function D({ ajuda: e, erro: o, extra: n }) {
  return o ? /* @__PURE__ */ a(K, { className: "mz-bloco__ajuda", children: /* @__PURE__ */ c("span", { style: { display: "inline-flex", gap: 6, alignItems: "center" }, children: [
    /* @__PURE__ */ a(aa, {}),
    o
  ] }) }) : !e && !n ? null : /* @__PURE__ */ c(Z, { slot: "description", className: "mz-bloco__ajuda", children: [
    /* @__PURE__ */ a("span", { children: e }),
    n
  ] });
}
function Za({ rotulo: e, icone: o, ajuda: n, erro: l, obrigatorio: s, forma: t = "bloco", dica: i, ...r }) {
  return t === "compacto" ? /* @__PURE__ */ c(S, { ...r, isRequired: s, isInvalid: !!l, className: b("mz-campo", l && "mz-campo--erro", r.isDisabled && "mz-campo--desabilitado"), children: [
    /* @__PURE__ */ c(f, { className: "mz-campo__rotulo", children: [
      e,
      s ? /* @__PURE__ */ a("span", { className: "mz-campo__marca", children: "obrigatório" }) : null
    ] }),
    /* @__PURE__ */ c("span", { className: "mz-campo__caixa", onPointerDown: y, children: [
      o,
      /* @__PURE__ */ a(M, { className: "mz-campo__entrada", placeholder: i })
    ] }),
    l ? /* @__PURE__ */ a(K, { className: "mz-campo__ajuda", children: l }) : n ? /* @__PURE__ */ a(Z, { slot: "description", className: "mz-campo__ajuda", children: n }) : null
  ] }) : /* @__PURE__ */ c(S, { ...r, isRequired: s, isInvalid: !!l, className: "mz-campo-bloco", children: [
    /* @__PURE__ */ c("div", { className: b("mz-bloco", l && "mz-bloco--erro", r.isDisabled && "mz-bloco--desabilitado"), onPointerDown: y, children: [
      o ? /* @__PURE__ */ a("span", { className: "mz-bloco__icone", children: o }) : null,
      /* @__PURE__ */ c("span", { className: "mz-bloco__meio", children: [
        /* @__PURE__ */ c(f, { className: "mz-bloco__rotulo", children: [
          e,
          s ? /* @__PURE__ */ a("span", { className: "mz-bloco__marca", children: "obrigatório" }) : null
        ] }),
        /* @__PURE__ */ a(M, { className: "mz-bloco__entrada", placeholder: i })
      ] })
    ] }),
    /* @__PURE__ */ a(D, { ajuda: n, erro: l })
  ] });
}
function Ua({ rotulo: e, dica: o, ...n }) {
  return /* @__PURE__ */ c(ma, { ...n, className: "mz-campo", children: [
    /* @__PURE__ */ a(f, { className: "mz-campo__rotulo", children: e }),
    /* @__PURE__ */ c("span", { className: "mz-campo__caixa", onPointerDown: y, children: [
      /* @__PURE__ */ a(ja, {}),
      /* @__PURE__ */ a(M, { className: "mz-campo__entrada", placeholder: o }),
      n.value ? /* @__PURE__ */ a(u, { className: "mz-campo__acao", "aria-label": "Limpar busca", children: /* @__PURE__ */ a(q, {}) }) : null
    ] })
  ] });
}
function Ja({ rotulo: e, icone: o, ajuda: n, erro: l, obrigatorio: s, dica: t, limite: i, ...r }) {
  const m = String(r.value ?? "").length;
  return /* @__PURE__ */ c(S, { ...r, maxLength: i, isRequired: s, isInvalid: !!l, className: "mz-campo-bloco", children: [
    /* @__PURE__ */ c("div", { className: b("mz-bloco", "mz-bloco--alto", l && "mz-bloco--erro"), onPointerDown: y, children: [
      o ? /* @__PURE__ */ a("span", { className: "mz-bloco__icone", children: o }) : null,
      /* @__PURE__ */ c("span", { className: "mz-bloco__meio", children: [
        /* @__PURE__ */ a(f, { className: "mz-bloco__rotulo", children: e }),
        /* @__PURE__ */ a(ra, { className: "mz-bloco__entrada mz-bloco__texto", placeholder: t, rows: 3 })
      ] })
    ] }),
    /* @__PURE__ */ a(D, { ajuda: n, erro: l, extra: i ? /* @__PURE__ */ c("span", { className: "mz-etiqueta", children: [
      m,
      " de ",
      i
    ] }) : void 0 })
  ] });
}
function Qa({ rotulo: e, icone: o, ajuda: n, erro: l, obrigatorio: s, unidade: t = "unidade", ...i }) {
  return /* @__PURE__ */ c(Na, { ...i, isRequired: s, isInvalid: !!l, className: "mz-campo-bloco", children: [
    /* @__PURE__ */ c(_a, { className: b("mz-bloco", l && "mz-bloco--erro"), onPointerDown: y, children: [
      o ? /* @__PURE__ */ a("span", { className: "mz-bloco__icone", children: o }) : null,
      /* @__PURE__ */ c("span", { className: "mz-bloco__meio", children: [
        /* @__PURE__ */ a(f, { className: "mz-bloco__rotulo", children: e }),
        /* @__PURE__ */ a(M, { className: "mz-bloco__entrada mz-bloco__numero", inputMode: "numeric" })
      ] }),
      /* @__PURE__ */ c("span", { className: "mz-bloco__passos", children: [
        /* @__PURE__ */ a(u, { slot: "decrement", className: "mz-passo", "aria-label": `Menos uma ${t}`, children: /* @__PURE__ */ a($a, {}) }),
        /* @__PURE__ */ a(u, { slot: "increment", className: "mz-passo", "aria-label": `Mais uma ${t}`, children: /* @__PURE__ */ a(Ia, {}) })
      ] })
    ] }),
    /* @__PURE__ */ a(D, { ajuda: n, erro: l })
  ] });
}
function Xa({ rotulo: e, icone: o, ajuda: n, erro: l, opcoes: s, valor: t, aoMudar: i, forma: r = "bloco", dica: m = "Escolha", desabilitado: d }) {
  const h = /* @__PURE__ */ a(j, { className: "mz mz-flutua", offset: 6, children: /* @__PURE__ */ a(va, { className: "mz-lista", items: s, children: (z) => /* @__PURE__ */ c(ga, { id: z.id, textValue: z.texto, className: "mz-item", children: [
    /* @__PURE__ */ a("span", { className: "mz-item__texto", children: z.texto }),
    /* @__PURE__ */ a(C, {})
  ] }) }) }), N = { selectedKey: t, onSelectionChange: (z) => z != null && i(String(z)), isDisabled: d, isInvalid: !!l, placeholder: m };
  return r === "compacto" ? /* @__PURE__ */ c(R, { ...N, className: "mz-campo", children: [
    /* @__PURE__ */ a(f, { className: "mz-campo__rotulo", children: e }),
    /* @__PURE__ */ c(u, { className: "mz-seletor__botao", children: [
      /* @__PURE__ */ a(F, { children: ({ selectedText: z, isPlaceholder: x }) => x ? m : z }),
      /* @__PURE__ */ a(B, {})
    ] }),
    h
  ] }) : /* @__PURE__ */ c(R, { ...N, className: "mz-campo-bloco", children: [
    /* @__PURE__ */ c(u, { className: b("mz-bloco", l && "mz-bloco--erro"), style: { cursor: "pointer" }, children: [
      o ? /* @__PURE__ */ a("span", { className: "mz-bloco__icone", children: o }) : null,
      /* @__PURE__ */ c("span", { className: "mz-bloco__meio", children: [
        /* @__PURE__ */ a(f, { className: "mz-bloco__rotulo", elementType: "span", children: e }),
        /* @__PURE__ */ a(F, { className: "mz-bloco__valor", children: ({ selectedText: z, isPlaceholder: x }) => x ? m : z })
      ] }),
      /* @__PURE__ */ a("span", { className: "mz-bloco__seta", children: /* @__PURE__ */ a(B, {}) })
    ] }),
    h,
    /* @__PURE__ */ a(D, { ajuda: n, erro: l })
  ] });
}
function Ya({ rotulo: e, opcoes: o, valor: n, aoMudar: l, forma: s = "solto", icone: t, larguraTotal: i }) {
  const r = o.map((m) => /* @__PURE__ */ c(Q, { value: m.id, className: "mz-filtro__item", children: [
    m.texto,
    m.conta != null ? /* @__PURE__ */ a("span", { className: "mz-filtro__conta", children: m.conta }) : null
  ] }, m.id));
  return s === "bloco" ? /* @__PURE__ */ a("div", { className: "mz-campo-bloco", children: /* @__PURE__ */ c(k, { value: n, onChange: l, orientation: "horizontal", className: "mz-bloco", children: [
    t ? /* @__PURE__ */ a("span", { className: "mz-bloco__icone", children: t }) : null,
    /* @__PURE__ */ a("span", { className: "mz-bloco__meio", children: /* @__PURE__ */ a(f, { className: "mz-bloco__rotulo", children: e }) }),
    /* @__PURE__ */ a("span", { className: "mz-filtro", children: r })
  ] }) }) : /* @__PURE__ */ a(k, { value: n, onChange: l, orientation: "horizontal", "aria-label": e, className: b("mz-filtro", i && "mz-filtro--cheio"), children: r });
}
function ae({ children: e, forma: o = "solta", icone: n, rotulo: l, ...s }) {
  return o === "bloco" ? /* @__PURE__ */ a("div", { className: "mz-campo-bloco", children: /* @__PURE__ */ c(E, { ...s, className: "mz-bloco mz-bloco--linha", children: [
    n ? /* @__PURE__ */ a("span", { className: "mz-bloco__icone", children: n }) : null,
    /* @__PURE__ */ c("span", { className: "mz-bloco__meio", children: [
      l ? /* @__PURE__ */ a("span", { className: "mz-bloco__rotulo", children: l }) : null,
      /* @__PURE__ */ a("span", { className: "mz-bloco__valor", children: e })
    ] }),
    /* @__PURE__ */ a("span", { className: "mz-chave", children: /* @__PURE__ */ a("span", { className: "mz-chave__trilho" }) })
  ] }) }) : /* @__PURE__ */ c(E, { ...s, className: "mz-chave", children: [
    /* @__PURE__ */ a("span", { className: "mz-chave__trilho" }),
    e
  ] });
}
function ee({ children: e, ...o }) {
  return /* @__PURE__ */ c(da, { ...o, className: "mz-marcar", children: [
    /* @__PURE__ */ a("span", { className: "mz-marcar__caixa", children: /* @__PURE__ */ a(C, {}) }),
    e
  ] });
}
function le({ rotulo: e, opcoes: o, valor: n, aoMudar: l }) {
  return /* @__PURE__ */ c(k, { value: n, onChange: l, className: "mz-opcoes", children: [
    /* @__PURE__ */ a(f, { className: "mz-campo__rotulo", children: e }),
    o.map((s) => /* @__PURE__ */ c(Q, { value: s.id, className: "mz-opcao", children: [
      /* @__PURE__ */ a("span", { className: "mz-opcao__bola" }),
      /* @__PURE__ */ c("span", { className: "mz-opcao__texto", children: [
        /* @__PURE__ */ a("strong", { children: s.titulo }),
        s.apoio ? /* @__PURE__ */ a("span", { children: s.apoio }) : null
      ] })
    ] }, s.id))
  ] });
}
function oe({ rotulo: e, icone: o, ajuda: n, erro: l, valores: s, aoMudar: t, dica: i, nomeDoItem: r = "o item", limpar: m = (d) => d.trim() }) {
  const [d, h] = $(""), N = na(), z = () => {
    const p = m(d);
    p && !s.includes(p) && t([...s, p]), h("");
  }, x = (p) => {
    p.key === "Enter" || p.key === "," ? (p.preventDefault(), z()) : p.key === "Backspace" && d === "" && s.length && t(s.slice(0, -1));
  };
  return /* @__PURE__ */ c("div", { className: "mz-campo-bloco", children: [
    /* @__PURE__ */ c("div", { className: b("mz-bloco", "mz-bloco--alto", l && "mz-bloco--erro"), onPointerDown: y, children: [
      o ? /* @__PURE__ */ a("span", { className: "mz-bloco__icone", children: o }) : null,
      /* @__PURE__ */ c("span", { className: "mz-bloco__meio", children: [
        /* @__PURE__ */ a("label", { className: "mz-bloco__rotulo", htmlFor: N, children: e }),
        /* @__PURE__ */ c("span", { className: "mz-fichas", children: [
          s.map((p) => /* @__PURE__ */ c("span", { className: "mz-ficha", children: [
            p,
            /* @__PURE__ */ a("button", { type: "button", "aria-label": `Tirar ${r} ${p}`, onClick: () => t(s.filter((oa) => oa !== p)), children: /* @__PURE__ */ a(q, {}) })
          ] }, p)),
          /* @__PURE__ */ a("input", { id: N, className: "mz-bloco__entrada mz-fichas__entrada", value: d, placeholder: i, onChange: (p) => h(p.target.value), onKeyDown: x, onBlur: z })
        ] })
      ] })
    ] }),
    l || n ? /* @__PURE__ */ a("span", { className: "mz-bloco__ajuda", children: l ?? n }) : null
  ] });
}
const Fa = new Intl.DateTimeFormat("pt-BR", { weekday: "long", day: "2-digit", month: "2-digit", timeZone: "UTC" });
function ne({ rotulo: e, icone: o, ajuda: n, erro: l, valor: s, aoMudar: t, minimo: i, maximo: r }) {
  const [m, d] = $(!1), h = s ? Fa.format(new Date(Date.UTC(s.year, s.month - 1, s.day))) : "Escolha a data";
  return /* @__PURE__ */ c("div", { className: "mz-campo-bloco", children: [
    /* @__PURE__ */ c(ha, { isOpen: m, onOpenChange: d, children: [
      /* @__PURE__ */ c(u, { className: b("mz-bloco", l && "mz-bloco--erro"), style: { cursor: "pointer" }, children: [
        /* @__PURE__ */ a("span", { className: "mz-bloco__icone", children: o ?? /* @__PURE__ */ a(Aa, {}) }),
        /* @__PURE__ */ c("span", { className: "mz-bloco__meio", children: [
          /* @__PURE__ */ a("span", { className: "mz-bloco__rotulo", children: e }),
          /* @__PURE__ */ a("span", { className: "mz-bloco__valor", children: h })
        ] }),
        /* @__PURE__ */ a("span", { className: "mz-bloco__seta", children: /* @__PURE__ */ a(B, {}) })
      ] }),
      /* @__PURE__ */ a(j, { className: "mz mz-flutua", offset: 6, placement: "bottom start", children: /* @__PURE__ */ a(U, { "aria-label": e, style: { outline: "none" }, children: /* @__PURE__ */ c(
        ua,
        {
          "aria-label": e,
          value: s,
          minValue: i,
          maxValue: r,
          onChange: (N) => {
            t(N), d(!1);
          },
          className: "mz-calendario",
          style: { width: 320, marginTop: 0 },
          children: [
            /* @__PURE__ */ c("header", { className: "mz-calendario__topo", children: [
              /* @__PURE__ */ a(J, { style: { font: "inherit", margin: 0 } }),
              /* @__PURE__ */ c("span", { children: [
                /* @__PURE__ */ a(u, { slot: "previous", className: "mz-botao mz-botao--quieto mz-botao--p mz-botao--icone", "aria-label": "Mês anterior", children: /* @__PURE__ */ a(X, {}) }),
                /* @__PURE__ */ a(u, { slot: "next", className: "mz-botao mz-botao--quieto mz-botao--p mz-botao--icone", "aria-label": "Próximo mês", children: /* @__PURE__ */ a(Y, {}) })
              ] })
            ] }),
            /* @__PURE__ */ a(pa, { weekdayStyle: "narrow", children: (N) => /* @__PURE__ */ a(za, { date: N, className: "mz-dia" }) })
          ]
        }
      ) }) })
    ] }),
    l || n ? /* @__PURE__ */ a("span", { className: "mz-bloco__ajuda", children: l ?? n }) : null
  ] });
}
function se({ titulo: e, regra: o, aceita: n, varios: l, aoEscolher: s }) {
  return /* @__PURE__ */ a(
    ba,
    {
      className: "mz-envio",
      onDrop: async (t) => {
        const i = await Promise.all(t.items.filter((r) => r.kind === "file").map((r) => r.getFile()));
        i.length && s(l ? i : i.slice(0, 1));
      },
      children: ({ isDropTarget: t }) => /* @__PURE__ */ c(v, { children: [
        /* @__PURE__ */ a("span", { className: "mz-envio__icone", children: /* @__PURE__ */ a(ea, {}) }),
        /* @__PURE__ */ a("strong", { children: t ? "Pode soltar" : e }),
        t ? null : /* @__PURE__ */ c("span", { className: "mz-apoio", children: [
          "ou",
          /* @__PURE__ */ a(fa, { acceptedFileTypes: n, allowsMultiple: l, onSelect: (i) => i && s(Array.from(i)), children: /* @__PURE__ */ a(u, { className: "mz-botao mz-botao--secundario mz-botao--p", children: "Escolher arquivo" }) })
        ] }),
        /* @__PURE__ */ a("span", { className: "mz-etiqueta", children: o })
      ] })
    }
  );
}
function ce({ nome: e, detalhe: o, progresso: n, aoRemover: l }) {
  const s = n != null && n < 100;
  return /* @__PURE__ */ c("div", { className: "mz-arquivo", children: [
    /* @__PURE__ */ a("span", { className: b("mz-bloco__icone", !s && "mz-bloco__icone--feito"), children: s ? /* @__PURE__ */ a(ea, {}) : /* @__PURE__ */ a(C, {}) }),
    /* @__PURE__ */ c("span", { className: "mz-arquivo__meio", children: [
      /* @__PURE__ */ a("strong", { children: e }),
      s ? /* @__PURE__ */ a("span", { className: "mz-progresso", role: "progressbar", "aria-valuenow": n, "aria-valuemin": 0, "aria-valuemax": 100, "aria-label": `Envio de ${e}`, children: /* @__PURE__ */ a("span", { className: "mz-progresso__cheio", style: { width: `${n}%` } }) }) : null,
      /* @__PURE__ */ a("span", { className: "mz-etiqueta", children: o })
    ] }),
    l ? /* @__PURE__ */ a(u, { className: "mz-botao mz-botao--quieto mz-botao--p mz-botao--icone", "aria-label": s ? `Cancelar o envio de ${e}` : `Remover ${e}`, onPress: l, children: /* @__PURE__ */ a(q, {}) }) : null
  ] });
}
function te({ children: e, passos: o }) {
  const n = H(null);
  return /* @__PURE__ */ c("div", { ref: n, children: [
    /* @__PURE__ */ a("div", { className: "mz-comando", children: e }),
    o?.length ? /* @__PURE__ */ a("ul", { className: "mz-passos", "aria-live": "polite", children: o.map((l) => /* @__PURE__ */ c("li", { className: l.pronto ? "is-pronto" : "is-feito", children: [
      l.pronto ? /* @__PURE__ */ a(Ea, {}) : null,
      l.texto
    ] }, l.texto)) }) : null
  ] });
}
const g = (...e) => e.filter(Boolean).join(" ");
function ie({ tom: e = "neutro", children: o, trocou: n }) {
  return /* @__PURE__ */ a("span", { className: g("mz-selo", e !== "neutro" && `mz-selo--${e}`, n && "mz-selo--trocou"), children: o });
}
function re({ titulo: e, children: o, acao: n }) {
  return /* @__PURE__ */ c("div", { className: "mz-vazio", children: [
    /* @__PURE__ */ a(Ra, {}),
    /* @__PURE__ */ a("h3", { className: "mz-titulo-peca", children: e }),
    o ? /* @__PURE__ */ a("p", { className: "mz-apoio", children: o }) : null,
    n
  ] });
}
function me({ rotulo: e, colunas: o, linhas: n, idDe: l, tomDe: s, vazio: t, novas: i }) {
  if (n.length === 0 && t) return /* @__PURE__ */ a("div", { className: "mz-tabela", children: /* @__PURE__ */ a("div", { style: { background: "var(--mz-papel)", borderRadius: "var(--mz-raio-g)" }, children: t }) });
  const r = (m) => g(m.tipo === "chave" && "mz-col-chave", m.tipo === "marco" && "mz-col-numero mz-col-marco", m.tipo === "numero" && "mz-col-numero", m.tipo === "estado" && "mz-col-estado", m.tipo === "acao" && "mz-col-acao") || void 0;
  return /* @__PURE__ */ a("div", { className: "mz-tabela", children: /* @__PURE__ */ c("table", { "aria-label": e, children: [
    /* @__PURE__ */ a("thead", { children: /* @__PURE__ */ a("tr", { children: o.map((m) => /* @__PURE__ */ a("th", { scope: "col", children: m.tituloEscondido ? /* @__PURE__ */ a("span", { className: "mz-so-leitor", children: m.titulo }) : m.titulo.toLowerCase() }, m.id)) }) }),
    /* @__PURE__ */ a("tbody", { children: n.map((m) => {
      const d = l(m);
      return /* @__PURE__ */ a("tr", { "data-linha": d, className: g(`mz-linha--${s?.(m) ?? "neutro"}`, i?.has(d) && "mz-linha-nova"), children: o.map((h) => {
        const N = h.celula ? h.celula(m) : m[h.id] ?? null;
        return /* @__PURE__ */ a("td", { className: r(h), children: h.tipo === "acao" ? N || null : /* @__PURE__ */ c(v, { children: [
          /* @__PURE__ */ a("span", { className: "mz-tabela__rotulo", children: h.titulo.toLowerCase() }),
          N
        ] }) }, h.id);
      }) }, d);
    }) })
  ] }) });
}
function de({ rotulo: e, numero: o, unidade: n, nota: l, tom: s = "papel" }) {
  return /* @__PURE__ */ c("div", { className: g("mz-cartao", s !== "papel" && `mz-cartao--${s}`), children: [
    /* @__PURE__ */ a("span", { className: "mz-cartao__rotulo", children: e }),
    /* @__PURE__ */ c("span", { className: "mz-cartao__numero", children: [
      o,
      n ? /* @__PURE__ */ a("small", { children: n }) : null
    ] }),
    l ? /* @__PURE__ */ a("span", { className: "mz-cartao__nota", children: l }) : null
  ] });
}
function he({ children: e }) {
  return /* @__PURE__ */ a("div", { className: "mz-cartoes", children: e });
}
function ue({ pergunta: e, apoio: o, barras: n, meta: l, teto: s, formato: t = (r) => String(r), menosEhMelhor: i }) {
  const r = s ?? Math.max(l, ...n.map((d) => d.valor)) * 1.1, m = (d) => i ? d <= l : d >= l;
  return /* @__PURE__ */ c("div", { className: "mz-grafico", children: [
    /* @__PURE__ */ a("h3", { className: "mz-titulo-peca", children: e }),
    o ? /* @__PURE__ */ a("p", { className: "mz-apoio", children: o }) : null,
    /* @__PURE__ */ c("div", { className: "mz-barras", style: { "--meta": `${Math.min(100, l / r * 100)}%` }, children: [
      n.map((d) => /* @__PURE__ */ c("div", { className: g("mz-barra", m(d.valor) && "mz-barra--bateu"), children: [
        /* @__PURE__ */ a("span", { className: "mz-barra__dia", children: d.rotulo }),
        /* @__PURE__ */ a("span", { className: "mz-barra__trilho", children: /* @__PURE__ */ a("span", { className: "mz-barra__cheio", style: { width: `${Math.min(100, d.valor / r * 100)}%` } }) }),
        /* @__PURE__ */ a("span", { className: "mz-barra__valor", children: t(d.valor) }),
        /* @__PURE__ */ a("span", { className: "mz-barra__nota", children: m(d.valor) ? "bateu" : `${i ? "passou" : "faltou"} ${t(Math.abs(l - d.valor))}` })
      ] }, d.rotulo)),
      /* @__PURE__ */ a("span", { className: "mz-barras__meta", children: /* @__PURE__ */ c("span", { children: [
        "meta ",
        t(l)
      ] }) })
    ] })
  ] });
}
function pe({ rotulo: e, feito: o, total: n, nota: l }) {
  const s = n > 0 ? Math.min(100, o / n * 100) : 0;
  return /* @__PURE__ */ c("div", { className: "mz-andamento", children: [
    /* @__PURE__ */ c("div", { className: "mz-andamento__topo", children: [
      /* @__PURE__ */ a("span", { children: e }),
      /* @__PURE__ */ c("span", { className: "mz-numero", children: [
        o.toLocaleString("pt-BR"),
        " de ",
        n.toLocaleString("pt-BR")
      ] })
    ] }),
    /* @__PURE__ */ a("span", { className: "mz-progresso", role: "progressbar", "aria-label": e, "aria-valuenow": o, "aria-valuemin": 0, "aria-valuemax": n, children: /* @__PURE__ */ a("span", { className: "mz-progresso__cheio", style: { width: `${s}%` } }) }),
    l ? /* @__PURE__ */ a("span", { className: "mz-apoio", children: l }) : null
  ] });
}
function ze({ etapas: e, atual: o }) {
  return /* @__PURE__ */ a("ol", { className: "mz-etapas", children: e.map((n, l) => {
    const s = l + 1;
    return /* @__PURE__ */ c("li", { className: s < o ? "is-feita" : s === o ? "is-atual" : void 0, "aria-current": s === o ? "step" : void 0, children: [
      /* @__PURE__ */ a("span", { className: "mz-etapas__ponto", children: s < o ? /* @__PURE__ */ a(C, {}) : s }),
      n
    ] }, n);
  }) });
}
function Ne({ pagina: e, totalDeLinhas: o, porPagina: n, aoMudar: l }) {
  const s = Math.max(1, Math.ceil(o / n)), t = o === 0 ? 0 : (e - 1) * n + 1, i = Math.min(o, e * n), m = [...new Set([1, s, e - 1, e, e + 1].filter((d) => d >= 1 && d <= s))].sort((d, h) => d - h);
  return /* @__PURE__ */ c("div", { className: "mz-paginas", children: [
    /* @__PURE__ */ c("span", { className: "mz-etiqueta", children: [
      "linhas ",
      t.toLocaleString("pt-BR"),
      " a ",
      i.toLocaleString("pt-BR"),
      " de ",
      o.toLocaleString("pt-BR")
    ] }),
    /* @__PURE__ */ c("nav", { "aria-label": "Páginas", children: [
      /* @__PURE__ */ a(u, { className: "mz-botao mz-botao--secundario mz-botao--p mz-botao--icone", "aria-label": "Página anterior", isDisabled: e <= 1, onPress: () => l(e - 1), children: /* @__PURE__ */ a(X, {}) }),
      m.map((d, h) => /* @__PURE__ */ c("span", { style: { display: "contents" }, children: [
        h > 0 && d - m[h - 1] > 1 ? /* @__PURE__ */ a("span", { className: "mz-pagina mz-pagina--pulo", children: "…" }) : null,
        /* @__PURE__ */ a(u, { className: g("mz-pagina", d === e && "is-atual"), "aria-current": d === e ? "page" : void 0, "aria-label": `Página ${d}`, onPress: () => l(d), children: d })
      ] }, d)),
      /* @__PURE__ */ a(u, { className: "mz-botao mz-botao--secundario mz-botao--p mz-botao--icone", "aria-label": "Próxima página", isDisabled: e >= s, onPress: () => l(e + 1), children: /* @__PURE__ */ a(Y, {}) })
    ] })
  ] });
}
function Oa({ largura: e = 120, selo: o }) {
  return /* @__PURE__ */ a("span", { className: g("mz-osso", o && "mz-osso--selo"), style: o ? void 0 : { width: e } });
}
function _e({ colunas: e, linhas: o = 3 }) {
  const n = [150, 120, 170, 140, 160];
  return /* @__PURE__ */ a("div", { className: "mz-tabela", "aria-busy": "true", children: /* @__PURE__ */ c("table", { children: [
    /* @__PURE__ */ a("thead", { children: /* @__PURE__ */ a("tr", { children: e.map((l) => /* @__PURE__ */ a("th", { children: l.tipo === "acao" ? "" : l.titulo.toLowerCase() }, l.titulo)) }) }),
    /* @__PURE__ */ a("tbody", { children: Array.from({ length: o }, (l, s) => /* @__PURE__ */ a("tr", { children: e.map((t) => /* @__PURE__ */ a("td", { children: t.tipo === "acao" ? null : /* @__PURE__ */ a(Oa, { selo: t.tipo === "estado", largura: t.tipo === "chave" ? n[s % 5] : t.tipo === "numero" || t.tipo === "marco" ? 48 : 88 }) }, t.titulo)) }, s)) })
  ] }) });
}
const A = (...e) => e.filter(Boolean).join(" ");
function be({ rotulo: e, abas: o, atual: n, aoMudar: l, children: s }) {
  return /* @__PURE__ */ c(ya, { selectedKey: n, onSelectionChange: (t) => l(String(t)), children: [
    /* @__PURE__ */ a(xa, { "aria-label": e, className: "mz-abas", children: o.map((t) => /* @__PURE__ */ c(Ca, { id: t.id, className: "mz-aba", children: [
      t.texto,
      t.conta != null ? /* @__PURE__ */ a("span", { className: "mz-filtro__conta", children: t.conta.toLocaleString("pt-BR") }) : null
    ] }, t.id)) }),
    /* @__PURE__ */ a(wa, { id: n, className: "mz-abas-painel", children: s })
  ] });
}
function fe({ marca: e, nome: o, areas: n = [], atual: l, fim: s, aoIr: t }) {
  return /* @__PURE__ */ c("header", { className: "mz-topo", children: [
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
    s ? /* @__PURE__ */ a("span", { className: "mz-topo__fim", children: s }) : null
  ] });
}
function ve({ grupos: e, atual: o, aoIr: n }) {
  return /* @__PURE__ */ a("nav", { className: "mz-lateral", "aria-label": "Áreas", children: e.map((l, s) => /* @__PURE__ */ c("div", { style: { display: "contents" }, children: [
    l.titulo ? /* @__PURE__ */ a("span", { className: "mz-etiqueta", children: l.titulo.toLowerCase() }) : null,
    l.areas.map((t) => /* @__PURE__ */ c(
      "a",
      {
        href: t.href,
        className: A("mz-lateral__item", t.id === o && "is-atual"),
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
  ] }, l.titulo ?? s)) });
}
function ge({ areas: e, atual: o, aoIr: n }) {
  return /* @__PURE__ */ a("nav", { className: "mz-inferior", "aria-label": "Áreas", children: e.map((l) => /* @__PURE__ */ c(
    "a",
    {
      href: l.href,
      className: A("mz-inferior__item", l.id === o && "is-atual"),
      "aria-current": l.id === o ? "page" : void 0,
      onClick: (s) => {
        n?.(l.id) === !1 && s.preventDefault();
      },
      children: [
        /* @__PURE__ */ a("span", { className: "mz-inferior__icone", children: l.icone }),
        l.texto
      ]
    },
    l.id
  )) });
}
function ye({ rotulo: e, acoes: o, aoEscolher: n, icone: l }) {
  const s = o.filter((r) => !r.perigo), t = o.filter((r) => r.perigo), i = (r) => /* @__PURE__ */ c(Pa, { id: r.id, textValue: r.texto, className: A("mz-item", r.perigo && "mz-item--perigo"), children: [
    r.icone ? /* @__PURE__ */ a("span", { className: "mz-item__icone", children: r.icone }) : null,
    /* @__PURE__ */ a("span", { className: "mz-item__texto", children: r.texto })
  ] }, r.id);
  return /* @__PURE__ */ c(Ma, { children: [
    /* @__PURE__ */ a(u, { className: "mz-botao mz-botao--secundario mz-botao--icone", "aria-label": e, children: l ?? /* @__PURE__ */ a(La, {}) }),
    /* @__PURE__ */ a(j, { className: "mz mz-flutua", offset: 6, placement: "bottom end", children: /* @__PURE__ */ c(qa, { className: "mz-lista", "aria-label": e, onAction: (r) => n(String(r)), style: { minWidth: 220 }, children: [
      s.map(i),
      s.length && t.length ? /* @__PURE__ */ a(Da, { className: "mz-lista__sep" }) : null,
      t.map(i)
    ] }) })
  ] });
}
const O = (...e) => e.filter(Boolean).join(" ");
function xe({ aberta: e, aoMudar: o, titulo: n, apoio: l, icone: s, children: t, acoes: i, dica: r = "esc fecha", podeFechar: m = !0 }) {
  return /* @__PURE__ */ a(ka, { isOpen: e, onOpenChange: o, isDismissable: m, isKeyboardDismissDisabled: !m, className: "mz mz-fundo-janela", children: /* @__PURE__ */ a(Ba, { className: "mz-janela", children: /* @__PURE__ */ c(U, { children: [
    /* @__PURE__ */ c("div", { className: "mz-janela__topo", children: [
      s ? /* @__PURE__ */ a("span", { className: "mz-janela__icone", children: s }) : null,
      /* @__PURE__ */ c("div", { className: "mz-janela__titulos", children: [
        /* @__PURE__ */ a(J, { slot: "title", className: "mz-titulo-secao", children: n }),
        l ? /* @__PURE__ */ a("p", { className: "mz-apoio", children: l }) : null
      ] }),
      m ? /* @__PURE__ */ a(u, { className: "mz-botao mz-botao--quieto mz-botao--icone", "aria-label": "Fechar", onPress: () => o(!1), children: /* @__PURE__ */ a(q, {}) }) : null
    ] }),
    /* @__PURE__ */ a("div", { className: "mz-janela__corpo", children: t }),
    i ? /* @__PURE__ */ c("div", { className: "mz-janela__acoes", children: [
      /* @__PURE__ */ a("span", { className: "mz-etiqueta", children: m ? r : "" }),
      /* @__PURE__ */ a("span", { className: "mz-janela__botoes", children: i })
    ] }) : null
  ] }) }) });
}
const la = ia(() => {
  throw new Error("Envolva a tela com <Avisos> antes de usar useAviso().");
});
function Ce() {
  return ta(la);
}
function we({ children: e, acimaDaBarra: o }) {
  const [n, l] = $(null), s = H(null), t = L(() => {
    s.current && clearTimeout(s.current), l(null);
  }, []), i = L(
    (m) => {
      s.current && clearTimeout(s.current), l({ ...m, chave: Date.now() }), s.current = setTimeout(() => l(null), m.duracao ?? 5e3);
    },
    []
  );
  sa(() => () => {
    s.current && clearTimeout(s.current);
  }, []);
  const r = ca(() => i, [i]);
  return /* @__PURE__ */ c(la.Provider, { value: r, children: [
    e,
    /* @__PURE__ */ a("div", { className: O("mz mz-avisos", o && "mz-avisos--acima-da-barra"), children: n ? /* @__PURE__ */ c("div", { className: O("mz-aviso", n.tom === "erro" && "mz-aviso--erro"), role: n.tom === "erro" ? "alert" : "status", children: [
      /* @__PURE__ */ c("span", { className: "mz-aviso__texto", children: [
        n.tom === "erro" ? /* @__PURE__ */ a(aa, {}) : /* @__PURE__ */ a(C, {}),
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
function Me({ texto: e, children: o }) {
  return /* @__PURE__ */ c(Ta, { delay: 500, closeDelay: 0, children: [
    o,
    /* @__PURE__ */ a(Sa, { className: "mz mz-balao", offset: 0, children: e })
  ] });
}
const I = (e) => {
  const o = e.replace("#", "").trim(), n = o.length === 3 ? o.split("").map((l) => l + l).join("") : o;
  if (!/^[0-9a-f]{6}$/i.test(n)) throw new Error(`Cor inválida: "${e}". Use o formato #00B368.`);
  return [0, 2, 4].map((l) => parseInt(n.slice(l, l + 2), 16));
}, w = (e) => "#" + e.map((o) => Math.round(o).toString(16).padStart(2, "0")).join(""), V = ([e, o, n]) => {
  const l = (s) => {
    const t = s / 255;
    return t <= 0.03928 ? t / 12.92 : ((t + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * l(e) + 0.7152 * l(o) + 0.0722 * l(n);
}, P = (e, o) => {
  const [n, l] = [V(I(e)), V(I(o))].sort((s, t) => t - s);
  return (n + 0.05) / (l + 0.05);
}, W = (e, o, n) => e.map((l, s) => l + (o[s] - l) * n), G = "#131313", T = "#ffffff";
function Va(e) {
  const o = I(e), n = w(o);
  let l = o;
  for (let i = 0; i < 40 && P(w(l), T) < 4.5; i++) l = W(l, [0, 0, 0], 0.06);
  const s = w(W(o, [255, 255, 255], 0.88)), t = P(G, n) >= P(T, n) ? G : T;
  return { destaque: n, destaqueForte: w(l), destaqueClaro: s, sobreDestaque: t };
}
function qe(e, o = document.documentElement) {
  const n = Va(e);
  return o.style.setProperty("--destaque", n.destaque), o.style.setProperty("--destaque-forte", n.destaqueForte), o.style.setProperty("--destaque-claro", n.destaqueClaro), o.style.setProperty("--sobre-destaque", n.sobreDestaque), n;
}
function De(e) {
  e ? document.documentElement.setAttribute("data-mz-movimento", "ligado") : document.documentElement.removeAttribute("data-mz-movimento");
}
export {
  be as Abas,
  Ja as AreaTexto,
  ce as ArquivoEnviado,
  we as Avisos,
  ge as BarraInferior,
  fe as BarraTopo,
  ue as BarrasMeta,
  Ka as Botao,
  Ua as Busca,
  ee as CaixaMarcar,
  Ra as Caminhos,
  Za as Campo,
  ne as CampoData,
  Qa as CampoNumero,
  de as Cartao,
  he as Cartoes,
  ae as Chave,
  te as Comando,
  Be as DataDoCalendario,
  Me as Dica,
  se as EnvioArquivo,
  Oa as Esqueleto,
  _e as EsqueletoTabela,
  ze as Etapas,
  Ea as Faisca,
  oe as Fichas,
  Ya as Filtro,
  Se as Idioma,
  xe as Janela,
  ye as Menu,
  ve as MenuLateral,
  le as Opcoes,
  Ne as Paginacao,
  pe as Progresso,
  Xa as Seletor,
  ie as Selo,
  me as Tabela,
  re as Vazio,
  Va as calcularMarca,
  P as contraste,
  qe as definirMarca,
  De as definirMovimento,
  Ie as fusoDoAparelho,
  $e as hoje,
  je as lerData,
  Ce as useAviso
};

// /comparar · cena 3 (8,9–14,6 s): a casa se refazendo com cara de obra e os nomes dos serviços trocados por algo visual.
// Marcos da fala (take03, começa em 8,9): windows ≈10,7 · doors ≈11,3 · siding ≈11,9 · decks ≈12,45 · "done right" ≈13,2.
// Tudo roda em tempo real do filme (sem SHIFT neste filme).
const fn = f => { const s = f.toString(); return s.slice(s.indexOf("{") + 1, s.lastIndexOf("}")); };

export const PREFIXO = "obra3";
export const TITULO = "Cena 3 · a casa em obra";
export const SUB = "Logo, céu e \"Done right\" iguais em todas. Muda como as peças chegam na casa e o que fica embaixo no lugar dos nomes.";
export const START = "/* ===== CENA 3 ===== */";
export const END = "/* ===== fim da cena 3 ===== */";
export const ATUAL = { name: "Como está hoje", desc: "Peças aparecem e os nomes Windows · Doors · Siding · Decks embaixo." };

export const COMMON = fn(() => {
  // ---- igual em todas: logo, céu esquentando, sol, casa velha some, "Done right" e saída ----
  const lp1 = $("#lg1 .p1"), lp2 = $("#lg1 .p2");
  S("#lg1", { opacity: 0 }); tl.set("#lg1", { opacity: 1 }, 8.85);
  S([lp1, lp2], { attr: { "stroke-dasharray": 64 } });
  draw(lp1, 8.9, .65, 64); draw(lp2, 9.3, .3, 64);
  sl("#lg1 .l1", 9.4, { st: .05 });
  kRise(H("#lg1 .l2"), 9.7, { st: .02, y: 20 });
  S(".chips", { opacity: 0 });
  tl.fromTo("#warm1", { opacity: 0 }, { opacity: 1, duration: 1.1, ease: "power1.inOut", immediateRender: false }, 11.9);
  tl.fromTo("#sun1", { y: 420, opacity: 0 }, { y: 0, opacity: 1, duration: 1.1, ease: "power2.out", immediateRender: false }, 12.0);
  tl.fromTo(H1.old, { opacity: 1 }, { opacity: 0, duration: .2, immediateRender: false }, 13.0);
  slam("#dr1", 13.2, -3, cam1);
  tl.fromTo(cam1, { scale: 1 }, { scale: 1.18, duration: .4, ease: "power2.in", immediateRender: false }, 14.2);
  tl.fromTo("#ov1", { opacity: 0 }, { opacity: 1, duration: .3, ease: "power1.in", immediateRender: false }, 14.3);
  // ícones dos serviços em traço, centrados em 0,0 (janela, porta, siding, deck)
  const ICON = (k, g, c, w, extra) => {
    const a = Object.assign({ fill: "none", stroke: c || "#f3f4f1", "stroke-width": w || 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, extra || {});
    const P = d => mk("path", Object.assign({ d: d }, a), g);
    if (k === "win") { P("M-24 -24 h48 v48 h-48 Z"); P("M0 -24 v48"); P("M-24 0 h48"); }
    if (k === "door") { P("M-17 30 v-58 h34 v58"); P("M-28 30 h56"); P("M8 2 h2"); }
    if (k === "sid") { P("M-26 -24 h52 v48 h-52 Z"); P("M-26 -12 h52"); P("M-26 0 h52"); P("M-26 12 h52"); }
    if (k === "deck") { P("M-30 -22 h60"); P("M-30 4 h60"); P("M-22 -22 v26"); P("M0 -22 v26"); P("M22 -22 v26"); P("M-24 4 v24"); P("M24 4 v24"); }
    return g;
  };
  const KINDS = ["win", "door", "sid", "deck"];
  const revWin = (t, d) => H1.win.forEach((w, i) => TR(w, ts(w.cx, w.cy, 0), ts(w.cx, w.cy, 1), d || .45, "back.out(2)", t + i * .09));
  const revDoor = t => TR(H1.door, "translate(414 0) scale(0.001 1) translate(-414 0)", "translate(414 0) scale(1 1) translate(-414 0)", .5, "back.out(1.6)", t);
  const revSid = (t, d, ease) => tl.fromTo(H1.clipR, { attr: { height: 0 } }, { attr: { height: 760 }, duration: d || .75, ease: ease || "power2.inOut", immediateRender: false }, t);
  const revDeck = t => {
    tl.fromTo(H1.posts, { opacity: 0 }, { opacity: 1, duration: .2, stagger: .05, immediateRender: false }, t);
    H1.planks.forEach((p, i) => tl.fromTo(p, { opacity: 0, y: -160 }, { opacity: 1, y: 0, duration: .4, ease: "bounce.out", immediateRender: false }, t + .05 + i * .07));
  };
  const revRail = t => tl.fromTo(H1.rail, { opacity: 0, y: -40 }, { opacity: 1, y: 0, duration: .3, ease: "back.out(2)", immediateRender: false }, t);
  const top = mk("g", {}, hs1);   // camada por cima da casa e do vento
});

export const OPTIONS = {
  A: {
    name: "Guindaste",
    desc: "Um guindaste entra e desce as janelas e a porta pelo cabo; poeira quando cada peça encaixa. Embaixo, 4 círculos com ícones que acendem com check.",
    code: fn(() => {
      // guindaste
      const cr = mk("g", {}, top);
      mk("rect", { x: 70, y: 600, width: 26, height: 700, fill: "none", stroke: "#e3b04b", "stroke-width": 5 }, cr);
      for (let y = 600; y < 1300; y += 50) mk("path", { d: "M70 " + y + " L96 " + (y + 50) + " M96 " + y + " L70 " + (y + 50), stroke: "#e3b04b", "stroke-width": 3 }, cr);
      mk("rect", { x: 20, y: 578, width: 860, height: 22, fill: "#e3b04b" }, cr);
      for (let x = 30; x < 870; x += 40) mk("path", { d: "M" + x + " 582 l20 14 l20 -14", fill: "none", stroke: "#b88a2e", "stroke-width": 3 }, cr);
      mk("rect", { x: 20, y: 600, width: 64, height: 46, rx: 4, fill: "#5b625e" }, cr);
      mk("rect", { x: 62, y: 536, width: 44, height: 42, rx: 6, fill: "#a45a2a" }, cr);
      mk("rect", { x: 70, y: 544, width: 28, height: 16, rx: 3, fill: "#cfe3ea" }, cr);
      const trol = mk("rect", { x: -20, y: 598, width: 40, height: 14, rx: 3, fill: "#1f302b" }, cr);
      const cab = mk("line", { x1: 480, y1: 610, x2: 480, y2: 640, stroke: "#e9e4d8", "stroke-width": 3 }, cr);
      S(cr, { attr: { transform: "translate(-900 0)" } });
      TR(cr, "translate(-900 0)", "translate(0 0)", .55, "power3.out", 9.95);
      TR(cr, "translate(0 0)", "translate(-1000 0)", .5, "power3.in", 13.0);
      const T = (x0, x1, d, t) => TR(trol, "translate(" + x0 + " 0)", "translate(" + x1 + " 0)", d, "power2.inOut", t);
      S(trol, { attr: { transform: "translate(480 0)" } });
      // janelas descem juntas numa barra
      const off = 250, bar = mk("g", {}, top);
      mk("line", { x1: 480, y1: 890, x2: 480, y2: 890, stroke: "#e9e4d8", "stroke-width": 3 }, bar);
      mk("rect", { x: 300, y: 884, width: 360, height: 12, rx: 4, fill: "#e3b04b" }, bar);
      mk("line", { x1: 330, y1: 896, x2: 330, y2: 954, stroke: "#e9e4d8", "stroke-width": 3 }, bar);
      mk("line", { x1: 630, y1: 896, x2: 630, y2: 954, stroke: "#e9e4d8", "stroke-width": 3 }, bar);
      const wins = H1.win.concat([bar]);
      S(wins, { attr: { transform: "translate(0 " + -off + ")" }, opacity: 0 });
      tl.set(wins, { opacity: 1 }, 10.15);
      wins.forEach(w => TR(w, "translate(0 " + -off + ")", "translate(0 0)", .5, "power2.inOut", 10.15));
      tl.fromTo(cab, { attr: { x1: 480, x2: 480, y2: 890 - off } }, { attr: { y2: 890 }, duration: .5, ease: "power2.inOut", immediateRender: false }, 10.15);
      puff(330, 1086, 10.65, 7, 60); puff(630, 1086, 10.65, 7, 60);
      tl.fromTo(bar, { opacity: 1 }, { opacity: 0, duration: .15, immediateRender: false }, 10.72);
      tl.fromTo(cab, { attr: { y2: 890 } }, { attr: { y2: 630 }, duration: .25, ease: "power2.in", immediateRender: false }, 10.72);
      // porta
      T(480, 470, .2, 10.75);
      S(H1.door, { attr: { transform: "translate(0 -480)" }, opacity: 0 });
      tl.set(H1.door, { opacity: 1 }, 10.95);
      TR(H1.door, "translate(0 -480)", "translate(0 0)", .35, "power2.in", 10.95);
      tl.fromTo(cab, { attr: { x1: 470, x2: 470, y2: 624 } }, { attr: { y2: 1104 }, duration: .35, ease: "power2.in", immediateRender: false }, 10.95);
      puff(470, 1298, 11.3, 12, 110); shake(hw1, 11.3, .5);
      tl.fromTo(cab, { attr: { y2: 1104 } }, { attr: { y2: 630 }, duration: .3, ease: "power2.in", immediateRender: false }, 11.36);
      // siding desce com poeira na borda
      revSid(11.9);
      [0, 1, 2, 3, 4].forEach(k => puff(260 + k * 115, 1290, 12.5 + k * .03, 4, 50));
      // corrimão do deck pelo cabo
      T(470, 845, .5, 11.75);
      revDeck(12.45);
      S(H1.rail, { attr: { transform: "translate(0 -500)" }, opacity: 0 });
      tl.set(H1.rail, { opacity: 1 }, 12.4);
      TR(H1.rail, "translate(0 -500)", "translate(0 0)", .45, "power2.in", 12.4);
      tl.fromTo(cab, { attr: { x1: 845, x2: 845, y2: 650 } }, { attr: { y2: 1150 }, duration: .45, ease: "power2.in", immediateRender: false }, 12.4);
      puff(845, 1240, 12.85, 8, 70);
      tl.fromTo(cab, { attr: { y2: 1150 } }, { attr: { y2: 630 }, duration: .2, immediateRender: false }, 12.9);
      // embaixo: 4 círculos com ícone que acendem e ganham check
      KINDS.forEach((k, i) => {
        const g = mk("g", { transform: "translate(" + (255 + i * 190) + " 1440)" }, top), ss = mk("g", {}, g);
        const c = mk("circle", { r: 64, fill: "rgba(243,244,241,.06)", stroke: "rgba(243,244,241,.3)", "stroke-width": 4 }, ss);
        const ig = ICON(k, mk("g", {}, ss), "#f3f4f1", 5);
        const ck = mk("g", {}, ss); mk("circle", { r: 20, fill: "#7fa08f" }, ck); mk("path", { d: "M-9 0 l6 6 l12 -12", fill: "none", stroke: "#fff", "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, ck);
        S(ss, { attr: { transform: ts(0, 0, 0) } }); TR(ss, ts(0, 0, 0), ts(0, 0, 1), .4, "back.out(2)", 10.0 + i * .08);
        S(ig, { opacity: .4 });
        const on = [10.65, 11.3, 12.05, 12.85][i];
        tl.fromTo(c, { attr: { fill: "rgba(243,244,241,.06)", stroke: "rgba(243,244,241,.3)" } }, { attr: { fill: "#a45a2a", stroke: "#a45a2a" }, duration: .2, immediateRender: false }, on);
        tl.fromTo(ig, { opacity: .4 }, { opacity: 1, duration: .2, immediateRender: false }, on);
        TR(ss, ts(0, 0, 1), ts(0, 0, 1.15), .12, "power2.out", on, { yoyo: true, repeat: 1 });
        S(ck, { attr: { transform: "translate(46 -46) scale(0)" } });
        TR(ck, "translate(46 -46) scale(0)", "translate(46 -46) scale(1)", .3, "back.out(3)", on + .1);
      });
    }),
  },
  B: {
    name: "Martelo e barra de obra",
    desc: "Um martelo bate duas vezes em cada peça (faísca e poeira), um rolo passa pintando o siding. Embaixo, uma barra de obra enche de 0 a 100% com os ícones.",
    code: fn(() => {
      // martelo: pivô na ponta do cabo; a cabeça bate à esquerda
      const hm = mk("g", {}, top);
      mk("rect", { x: -7, y: -4, width: 14, height: 118, rx: 6, fill: "#8b4a20" }, hm);
      mk("rect", { x: -34, y: -26, width: 68, height: 32, rx: 6, fill: "#6b716d" }, hm);
      mk("rect", { x: -34, y: -26, width: 68, height: 8, rx: 4, fill: "#9aa09c" }, hm);
      const M = (x, y, r, s) => "translate(" + x + " " + y + ") rotate(" + r + " 0 110) scale(" + s + ")";
      const spots = [[430, 1020, 10.45, 10.7], [560, 1190, 11.05, 11.3], [935, 1236, 12.55, 12.85]];
      S(hm, { attr: { transform: M(430, 1020, 50, 0) } });
      TR(hm, M(430, 1020, 50, 0), M(430, 1020, 50, 1), .25, "back.out(2)", 10.05);
      const star = (x, y, t) => { for (let i = 0; i < 7; i++) { const a = i * 52 + 10, l = mk("line", { x1: x, y1: y, x2: x, y2: y, stroke: "#e3b04b", "stroke-width": 5, "stroke-linecap": "round" }, top);
        const cx = Math.cos(a * Math.PI / 180), cy = Math.sin(a * Math.PI / 180); S(l, { opacity: 0 });
        tl.fromTo(l, { attr: { x1: x + cx * 10, y1: y + cy * 10, x2: x + cx * 14, y2: y + cy * 14 }, opacity: 1 }, { attr: { x1: x + cx * 40, y1: y + cy * 40, x2: x + cx * 62, y2: y + cy * 62 }, opacity: 0, duration: .3, ease: "power2.out", immediateRender: false }, t); } };
      spots.forEach(([x, y, t1, t2], i) => {
        if (i > 0) { const [px, py] = spots[i - 1]; TR(hm, M(px, py, 50, 1), M(x, y, 50, 1), .22, "power2.inOut", t1 - .3); }
        [t1, t2].forEach(t => {
          TR(hm, M(x, y, 50, 1), M(x, y, -6, 1), .12, "power3.in", t - .12);
          TR(hm, M(x, y, -6, 1), M(x, y, 50, 1), .2, "power2.out", t);
          star(x - 38, y - 10, t); puff(x - 38, y, t, 5, 50);
        });
      });
      TR(hm, M(935, 1236, 50, 1), M(935, 1236, 50, 0), .2, "power2.in", 13.05);
      // as peças entram no golpe
      H1.win.forEach((w, i) => TR(w, ts(w.cx, w.cy, 0), ts(w.cx, w.cy, 1), .4, "back.out(2.4)", 10.7 + i * .09));
      revDoor(11.3);
      revDeck(12.4); revRail(12.85);
      // rolo pinta o siding junto com a borda
      const rl = mk("g", {}, top);
      mk("rect", { x: 200, y: -20, width: 560, height: 40, rx: 20, fill: "#a45a2a" }, rl);
      mk("rect", { x: 200, y: -20, width: 560, height: 10, rx: 5, fill: "#c8743e" }, rl);
      mk("path", { d: "M760 0 h40 v70 h-30", fill: "none", stroke: "#1f302b", "stroke-width": 8, "stroke-linecap": "round" }, rl);
      S(rl, { attr: { transform: "translate(0 600)" }, opacity: 0 });
      tl.set(rl, { opacity: 1 }, 11.9);
      TR(rl, "translate(0 600)", "translate(0 1300)", .75, "power1.inOut", 11.9);
      revSid(11.9, .75, "power1.inOut");
      tl.fromTo(rl, { opacity: 1 }, { opacity: 0, duration: .15, immediateRender: false }, 12.65);
      // barra de obra
      const lab = mk("text", { x: 160, y: 1392, fill: "#b9c0bb", "font-family": "Archivo", "font-weight": 800, "font-size": 30, "letter-spacing": 4 }, top); lab.textContent = "BUILDING";
      const lab2 = mk("text", { x: 160, y: 1392, fill: "#e3b04b", "font-family": "Archivo", "font-weight": 800, "font-size": 30, "letter-spacing": 4 }, top); lab2.textContent = "DONE";
      mk("rect", { x: 160, y: 1410, width: 760, height: 24, rx: 12, fill: "rgba(243,244,241,.14)" }, top);
      const fill = mk("rect", { x: 160, y: 1410, width: 0, height: 24, rx: 12, fill: "#a45a2a" }, top);
      const pct = ["0%", "25%", "50%", "75%", "100%"].map(p => { const t = mk("text", { x: 920, y: 1392, "text-anchor": "end", fill: "#f3f4f1", "font-family": "Archivo", "font-weight": 800, "font-size": 34 }, top); t.textContent = p; return t; });
      const bar = [lab, lab2, fill].concat(pct);
      const track = fill.previousSibling;
      S(bar.concat([track]), { opacity: 0 });
      tl.fromTo([lab, fill, pct[0], track], { opacity: 0 }, { opacity: 1, duration: .3, immediateRender: false }, 10.0);
      const steps = [10.7, 11.3, 12.05, 12.85];
      steps.forEach((t, i) => {
        tl.fromTo(fill, { attr: { width: 190 * i } }, { attr: { width: 190 * (i + 1) }, duration: .35, ease: "power2.out", immediateRender: false }, t);
        tl.set(pct[i], { opacity: 0 }, t); tl.set(pct[i + 1], { opacity: 1 }, t);
        const g = mk("g", { transform: "translate(" + (255 + i * 190) + " 1500)" }, top), ss = mk("g", {}, g);
        ICON(KINDS[i], ss, "#f3f4f1", 5);
        S(ss, { attr: { transform: ts(0, 0, 0) }, opacity: .35 });
        tl.set(ss, { attr: { transform: ts(0, 0, .8) } }, 10.1);
        TR(ss, ts(0, 0, .8), ts(0, 0, 1.25), .3, "back.out(3)", t);
        tl.fromTo(ss, { opacity: .35 }, { opacity: 1, duration: .2, immediateRender: false }, t);
        tl.fromTo(ss.querySelectorAll("path"), { attr: { stroke: "#f3f4f1" } }, { attr: { stroke: "#e3b04b" }, duration: .2, immediateRender: false }, t);
      });
      tl.set(lab, { opacity: 0 }, 12.85); tl.set(lab2, { opacity: 1 }, 12.85);
    }),
  },
  C: {
    name: "Planta de obra",
    desc: "A casa vira uma planta azul com medidas; cada peça primeiro se desenha em traço e depois ganha cor com um flash. Embaixo, 4 cartões em que o ícone se desenha.",
    code: fn(() => {
      const bp = mk("g", {}, top);
      mk("rect", { x: 150, y: 620, width: 820, height: 690, rx: 18, fill: "#24527a", opacity: .38 }, bp);
      for (let x = 170; x < 970; x += 40) mk("line", { x1: x, y1: 630, x2: x, y2: 1300, stroke: "#9fc6e6", "stroke-width": 1, opacity: .25 }, bp);
      for (let y = 640; y < 1305; y += 40) mk("line", { x1: 160, y1: y, x2: 960, y2: y, stroke: "#9fc6e6", "stroke-width": 1, opacity: .25 }, bp);
      S(bp, { opacity: 0 });
      tl.fromTo(bp, { opacity: 0 }, { opacity: 1, duration: .35, immediateRender: false }, 10.05);
      tl.fromTo(bp, { opacity: 1 }, { opacity: 0, duration: .4, immediateRender: false }, 12.95);
      const ln = { fill: "none", stroke: "#e8f3fb", "stroke-width": 4, "stroke-dasharray": 1, "stroke-dashoffset": 1, pathLength: 1, "stroke-linecap": "round" };
      const P = (d, t, dur) => { const p = mk("path", Object.assign({ d: d }, ln), bp); draw(p, t, dur || .35); return p; };
      const txt = (s, x, y, t) => { const e = mk("text", { x: x, y: y, "text-anchor": "middle", fill: "#e8f3fb", "font-family": "Archivo", "font-weight": 800, "font-size": 30 }, bp); e.textContent = s; S(e, { opacity: 0 }); tl.fromTo(e, { opacity: 0 }, { opacity: 1, duration: .2, immediateRender: false }, t); };
      const flash = (x, y, w, h, t) => { const f = mk("rect", { x: x, y: y, width: w, height: h, fill: "#fff" }, top); S(f, { opacity: 0 }); tl.fromTo(f, { opacity: .85 }, { opacity: 0, duration: .35, ease: "power2.out", immediateRender: false }, t); };
      // janelas
      P("M264 954 h132 v132 h-132 Z", 10.2); P("M564 954 h132 v132 h-132 Z", 10.28);
      P("M264 930 h132 M264 922 v16 M396 922 v16", 10.35, .25); txt("4'", 330, 916, 10.45);
      revWin(10.7, .3); flash(264, 954, 132, 132, 10.7); flash(564, 954, 132, 132, 10.79);
      // porta
      P("M414 1300 v-196 h112 v196", 10.85); P("M550 1104 v196 M542 1104 h16 M542 1300 h16", 10.95, .25); txt("7'", 580, 1210, 11.05);
      revDoor(11.3); flash(414, 1104, 112, 196, 11.3);
      // siding: hachuras
      for (let y = 933, k = 0; y < 1300; y += 56, k++) P("M220 " + y + " h520", 11.45 + k * .04, .25);
      revSid(11.9); flash(220, 905, 520, 395, 12.6);
      // deck
      P("M736 1150 h218 M736 1226 h218 M752 1246 v54 M842 1246 v54 M932 1246 v54", 12.05, .35);
      revDeck(12.45); revRail(12.85); flash(736, 1150, 218, 150, 12.9);
      // embaixo: cartões em que o ícone se desenha
      KINDS.forEach((k, i) => {
        const g = mk("g", { transform: "translate(" + (255 + i * 190) + " 1440)" }, top), ss = mk("g", {}, g);
        const card = mk("rect", { x: -72, y: -72, width: 144, height: 144, rx: 22, fill: "rgba(36,82,122,.45)", stroke: "#9fc6e6", "stroke-width": 3, "stroke-dasharray": "10 8" }, ss);
        const ig = ICON(k, mk("g", {}, ss), "#e8f3fb", 6, { pathLength: 1, "stroke-dasharray": 1, "stroke-dashoffset": 1 });
        S(ss, { attr: { transform: ts(0, 0, 0) } }); TR(ss, ts(0, 0, 0), ts(0, 0, 1), .4, "back.out(2)", 10.0 + i * .08);
        const on = [10.35, 10.95, 11.5, 12.1][i], fillT = [10.7, 11.3, 12.05, 12.85][i];
        ig.querySelectorAll("path").forEach(p => draw(p, on, .4));
        tl.fromTo(card, { attr: { fill: "rgba(36,82,122,.45)", stroke: "#9fc6e6" } }, { attr: { fill: "#a45a2a", stroke: "#a45a2a" }, duration: .2, immediateRender: false }, fillT);
        tl.fromTo(card, { attr: { "stroke-dasharray": "10 8" } }, { attr: { "stroke-dasharray": "10 0" }, duration: .01, immediateRender: false }, fillT);
        TR(ss, ts(0, 0, 1), ts(0, 0, 1.12), .12, "power2.out", fillT, { yoyo: true, repeat: 1 });
      });
    }),
  },
  D: {
    name: "Caixa de ferramentas",
    desc: "Fita de obra na frente da casa e uma caixa de ferramentas embaixo: cada ícone salta da caixa até a casa e vira a peça, com poeira; o siding sobe tábua por tábua. No fim os ícones voltam numa fileira.",
    code: fn(() => {
      // fita de obra (some quando a casa fica pronta)
      const tape = mk("g", {}, top);
      mk("rect", { x: -40, y: 1250, width: 1160, height: 34, fill: "#e3b04b" }, tape);
      for (let x = -40; x < 1120; x += 56) mk("polygon", { points: (x) + ",1250 " + (x + 26) + ",1250 " + (x + 4) + ",1284 " + (x - 22) + ",1284", fill: "#18211e" }, tape);
      S(tape, { attr: { transform: "translate(0 0) rotate(-2 540 1267)" }, opacity: 0 });
      tl.set(tape, { opacity: 1 }, 10.0);
      TR(tape, "translate(-1200 0) rotate(-2 540 1267)", "translate(0 0) rotate(-2 540 1267)", .4, "power3.out", 10.0);
      TR(tape, "translate(0 0) rotate(-2 540 1267)", "translate(0 420) rotate(14 540 1267)", .4, "power2.in", 12.95);
      tl.fromTo(tape, { opacity: 1 }, { opacity: 0, duration: .15, immediateRender: false }, 13.25);
      // cones
      [[150, 1300], [960, 1300]].forEach(([x, y], i) => { const c = mk("g", {}, top);
        mk("polygon", { points: (x - 26) + "," + y + " " + x + "," + (y - 74) + " " + (x + 26) + "," + y, fill: "#e0702e" }, c);
        mk("rect", { x: x - 16, y: y - 44, width: 32, height: 10, fill: "#fff" }, c);
        mk("rect", { x: x - 34, y: y - 6, width: 68, height: 8, rx: 3, fill: "#c25a20" }, c);
        S(c, { attr: { transform: "translate(0 -500)" } }); TR(c, "translate(0 -500)", "translate(0 0)", .45, "bounce.out", 10.05 + i * .1);
        TR(c, "translate(0 0)", "translate(0 600)", .35, "power2.in", 12.95); });
      // caixa de ferramentas
      const box = mk("g", {}, top);
      mk("rect", { x: 400, y: 1400, width: 280, height: 110, rx: 14, fill: "#a45a2a" }, box);
      mk("rect", { x: 400, y: 1440, width: 280, height: 10, fill: "#8b4a20" }, box);
      const lid = mk("g", {}, box);
      mk("rect", { x: 396, y: 1366, width: 288, height: 38, rx: 10, fill: "#c8743e" }, lid);
      mk("path", { d: "M500 1366 v-20 h80 v20", fill: "none", stroke: "#1f302b", "stroke-width": 8, "stroke-linejoin": "round" }, lid);
      S(box, { attr: { transform: "translate(0 500)" } });
      TR(box, "translate(0 500)", "translate(0 0)", .45, "back.out(1.6)", 9.95);
      S(lid, { attr: { transform: "rotate(0 400 1404)" } });
      TR(lid, "rotate(0 400 1404)", "rotate(-82 400 1404)", .3, "back.out(2)", 10.2);
      TR(lid, "rotate(-82 400 1404)", "rotate(0 400 1404)", .25, "power2.in", 12.9);
      TR(box, "translate(0 0)", "translate(0 520)", .35, "power2.in", 13.05);
      // cada ícone salta da caixa até a peça
      const dest = [[480, 1020, 10.7], [470, 1200, 11.3], [480, 1100, 11.9], [845, 1200, 12.45]];
      const slots = [255, 445, 635, 825];
      KINDS.forEach((k, i) => {
        const [dx, dy, t] = dest[i];
        const gx = mk("g", {}, top), gy = mk("g", {}, gx), ss = mk("g", {}, gy);
        mk("circle", { r: 50, fill: "#f3f4f1" }, ss); ICON(k, ss, "#a45a2a", 6);
        S(gx, { attr: { transform: "translate(540 0)" } }); S(gy, { attr: { transform: "translate(0 1420)" } }); S(ss, { attr: { transform: ts(0, 0, 0) }, opacity: 1 });
        const t0 = t - .45;
        TR(ss, ts(0, 0, 0), ts(0, 0, 1), .2, "back.out(2)", t0);
        TR(gx, "translate(540 0)", "translate(" + dx + " 0)", .45, "power1.inOut", t0);
        TR(gy, "translate(0 1420)", "translate(0 " + dy + ")", .45, "power3.out", t0);
        TR(ss, ts(0, 0, 1), ts(0, 0, 1.8), .2, "power2.out", t);
        tl.fromTo(ss, { opacity: 1 }, { opacity: 0, duration: .2, immediateRender: false }, t);
        puff(dx, dy + 40, t, 10, 90);
        // no fim volta numa fileira
        TR(gx, "translate(" + dx + " 0)", "translate(" + slots[i] + " 0)", .01, "none", 13.0);
        TR(gy, "translate(0 " + dy + ")", "translate(0 1450)", .01, "none", 13.0);
        tl.fromTo(ss, { opacity: 0 }, { opacity: 1, duration: .15, immediateRender: false }, 13.1 + i * .07);
        TR(ss, ts(0, 0, 0), ts(0, 0, 1.1), .35, "back.out(2.4)", 13.1 + i * .07);
      });
      revWin(10.7); revDoor(11.3);
      revSid(11.9, .75, "steps(14)");
      for (let k = 0; k < 7; k++) puff(260 + (k % 4) * 150, 960 + k * 50, 11.95 + k * .1, 3, 40);
      revDeck(12.45); revRail(12.85);
    }),
  },
};

export const LOOPS = [
  { label: "casa se refazendo", from: 9.6, to: 14.6 },
  { label: "cenas 1 a 3 inteiras", from: 0, to: 14.6 },
];

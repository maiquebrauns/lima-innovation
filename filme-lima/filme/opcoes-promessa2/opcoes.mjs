// /comparar · cena 7 (promessa), rodada 2: o bairro da opção A (noite → dia, morros, vizinhos, passarinhos)
// + o teste do tempo da opção B (chuva, neve, sol, RAIN ✓ SNOW ✓ SUN ✓).
// Tempos no código (1x): cena 32,65–36,45 · texto 32,85 / 33,75 · BUILT TO LAST 35,1 · saída 36,45.
const fn = f => { const s = f.toString(); return s.slice(s.indexOf("{") + 1, s.lastIndexOf("}")); };

export const PREFIXO = "promessa2";
export const TITULO = "Promessa · bairro + teste do tempo";
export const SUB = "O bairro da A (noite virando dia, morros, vizinhos e passarinhos) com o teste do tempo da B. Muda a ordem do clima e o final.";
export const START = "/* ===== CENA 7 ===== */";
export const END = "/* ===== fim da cena 7 ===== */";
export const ATUAL = { name: "Como está hoje", desc: "Casa nova com o sol subindo atrás, parada depois de 1 s." };

export const COMMON = fn(() => {
  const H5 = house($("#hs5"), "5");
  S(H5.old, { opacity: 0 });
  const hs5 = $("#hs5"), pa5 = $("#pa5");
  const GROUND = H5.g.children[1], GLINE = H5.g.children[2];
  let r7 = 7177; const R7 = () => (r7 = (r7 * 16807) % 2147483647) / 2147483647;
  const layer = before => { const s = document.createElementNS(NS, "svg"); s.setAttribute("class", "lay"); pa5.insertBefore(s, before); return s; };
  const fillTo = (el, a, b, t, d) => tl.fromTo(el, { attr: { fill: a } }, { attr: { fill: b }, duration: d || 1, ease: "power1.inOut", immediateRender: false }, t);
  const strokeTo = (el, a, b, t, d) => tl.fromTo(el, { attr: { stroke: a } }, { attr: { stroke: b }, duration: d || 1, ease: "power1.inOut", immediateRender: false }, t);
  const roofY = x => x < 168 || x > 792 ? 1300 : x < 480 ? 918 - (x - 168) * 276 / 312 : 642 + (x - 480) * 276 / 312;
  const TEXTO = () => { kRise(H("#a5"), 32.85, { st: .025, y: 70 }); kRise(H("#b5"), 33.75, { st: .025, y: 70 }); };
  const SAIDA = () => tl.fromTo("#pa5", { y: 0, opacity: 1 }, { y: 420, opacity: 0, duration: .4, ease: "power2.in", immediateRender: false }, 36.45);
  tl.fromTo("#hw5", { scale: 1.12, y: 60 }, { scale: 1, y: 0, duration: 1.0, ease: "power3.out", immediateRender: false }, 32.65);

  // ---------- o bairro (da opção A) ----------
  const sky = layer($("#sun5")), mid = layer($("#hw5"));
  const dg = mk("defs", {}, sky), lg = mk("linearGradient", { id: "mn7", x1: 0, y1: 0, x2: 0, y2: 1 }, dg);
  mk("stop", { offset: 0, "stop-color": "#3b5e6e" }, lg); mk("stop", { offset: .55, "stop-color": "#c98a5a" }, lg); mk("stop", { offset: 1, "stop-color": "#efc086" }, lg);
  const morn = mk("rect", { x: 0, y: 0, width: 1080, height: 1320, fill: "url(#mn7)" }, sky); S(morn, { opacity: 0 });
  const stars = mk("g", {}, sky);
  for (let i = 0; i < 50; i++) { const s = mk("circle", { cx: R7() * 1080, cy: 60 + R7() * 900, r: 1.5 + R7() * 2.5, fill: "#f3f4f1" }, stars);
    S(s, { opacity: .3 }); tl.fromTo(s, { opacity: .3 }, { opacity: .95, duration: .4 + R7() * .4, yoyo: true, repeat: 3, ease: "sine.inOut", immediateRender: false }, 32.65 + R7() * .3); }
  const range = (pts, base) => "M-40 " + base + " " + pts.map(p => "L" + p[0] + " " + p[1]).join(" ") + " L1120 " + base + " Z";
  const far = mk("path", { d: range([[0, 1150], [140, 1060], [260, 1120], [400, 1020], [560, 1110], [700, 1040], [860, 1120], [1000, 1050], [1080, 1090]], 1310), fill: "#22362f" }, mid);
  const near = mk("path", { d: range([[0, 1220], [180, 1170], [340, 1215], [520, 1160], [700, 1210], [880, 1165], [1080, 1200]], 1310), fill: "#2a4038" }, mid);
  const NB = [], NW = [];
  [[60, 1150, .8], [900, 1140, .75]].forEach(([x, y, s]) => { const g = mk("g", { transform: `translate(${x} ${y}) scale(${s})` }, mid);
    const rf = mk("polygon", { points: "0,40 70,-20 140,40", fill: "#1c2b26" }, g); const bd = mk("rect", { x: 10, y: 40, width: 120, height: 90, fill: "#2b3e37" }, g);
    NB.push({ g, rf, bd, x, y, s });
    [[28, 62], [82, 62]].forEach(([wx, wy]) => NW.push(mk("rect", { x: wx, y: wy, width: 28, height: 28, fill: "#f6d27a" }, g))); });
  const blades = [];
  for (let i = 0; i < 40; i++) { const x = R7() * 1080, y = 1310 + R7() * 600, b = mk("path", { d: `M${x} ${y} l -6 -22 M${x} ${y} l 6 -18`, stroke: "#1c2b26", "stroke-width": 4, "stroke-linecap": "round", fill: "none" }, H5.g);
    H5.g.insertBefore(b, H5.old); blades.push(b); }
  // amanhecer: céu, morros, vizinhos, grama e o sol
  const DIA = (t, from) => { from = from || {};
    tl.fromTo(morn, { opacity: 0 }, { opacity: .9, duration: 1.0, ease: "power1.inOut", immediateRender: false }, t);
    fillTo(far, from.far || "#22362f", "#7d9a78", t, 1.0); fillTo(near, from.near || "#2a4038", "#5f8a58", t + .05, 1.0);
    NB.forEach(n => fillTo(n.bd, "#2b3e37", "#d8d2c4", t, .8));
    NW.forEach((w, k) => fillTo(w, "#f6d27a", "#7fa6b5", t + .1 + k * .05, .25));
    fillTo(GROUND, from.ground || "#15221d", "#3f6b3c", t, 1.0); fillTo(GLINE, from.gline || "#2e4a40", "#6c9a52", t, 1.0);
    blades.forEach(b => strokeTo(b, from.blade || "#1c2b26", "#7fae5e", t, 1.0));
    S("#sun5", { y: 380, opacity: 0 });
    tl.fromTo("#sun5", { y: 380, opacity: 0 }, { y: 0, opacity: 1, duration: .9, ease: "power2.out", immediateRender: false }, t); };
  const PASSAROS = t => [[560, 0], [640, .2], [600, .4]].forEach(([y, dt]) => { const b = mk("path", { d: "M0 0 q 14 -12 28 0 q 14 -12 28 0", fill: "none", stroke: "#1f302b", "stroke-width": 4, "stroke-linecap": "round" }, sky);
    S(b, { attr: { transform: `translate(-80 ${y})` } }); TR(b, `translate(-80 ${y})`, `translate(1140 ${y - 120})`, 2.2, "none", t + dt);
    tl.fromTo(b, { attr: { d: "M0 0 q 14 -12 28 0 q 14 -12 28 0" } }, { attr: { d: "M0 0 q 14 8 28 0 q 14 8 28 0" }, duration: .16, yoyo: true, repeat: 11, ease: "sine.inOut", immediateRender: false }, t + dt); });

  // ---------- o teste do tempo (da opção B) ----------
  const NUVENS = (tin, tout, col) => [[180, 560, 1], [820, 600, .85], [520, 520, .7]].forEach(([x, y, s], k) => { const g = mk("g", {}, sky);
    [[0, 0, 70], [70, -20, 80], [150, 0, 66], [75, 30, 70]].forEach(([dx, dy, r]) => mk("circle", { cx: dx, cy: dy, r: r, fill: k === 2 ? (col || "#4d585c") : (col ? col : "#646f73") }, g));
    const a = `translate(${x - 900 * (k % 2 ? -1 : 1)} ${y}) scale(${s})`, b = `translate(${x - 75} ${y}) scale(${s})`, c = `translate(${x + 1000 * (k % 2 ? 1 : -1)} ${y}) scale(${s})`;
    S(g, { attr: { transform: a } }); TR(g, a, b, .6, "power2.out", tin + k * .08); TR(g, b, c, .6, "power2.in", tout); });
  const CHUVA = (t0, dur, n, wind) => { wind = wind || 60;
    for (let i = 0; i < (n || 46); i++) { const x = 40 + R7() * 1000, hy = roofY(x), t = t0 + R7() * dur;
      const d = mk("line", { x1: 0, y1: -36, x2: wind * .5, y2: 0, stroke: "#cfe3f2", "stroke-width": 4, "stroke-linecap": "round" }, hs5); S(d, { opacity: 0, attr: { transform: `translate(${x - wind} -60)` } });
      tl.set(d, { opacity: 1 }, t); TR(d, `translate(${x - wind} -60)`, `translate(${x} ${hy})`, .3, "none", t); tl.set(d, { opacity: 0 }, t + .3);
      [-1, 1].forEach(s => { const c = mk("circle", { cx: x, cy: hy, r: 4, fill: "#cfe3f2" }, hs5); S(c, { opacity: 0 });
        tl.fromTo(c, { attr: { cx: x, cy: hy }, opacity: .9 }, { attr: { cx: x + s * 26, cy: hy - 22 }, opacity: 0, duration: .25, ease: "power2.out", immediateRender: false }, t + .3); }); } };
  const NEVE = (t0, dur, n) => { for (let i = 0; i < (n || 40); i++) { const x = 40 + R7() * 1000, hy = roofY(x), t = t0 + R7() * dur;
    const f = mk("circle", { cx: 0, cy: 0, r: 5 + R7() * 5, fill: "#ffffff" }, hs5); S(f, { opacity: 0, attr: { transform: `translate(${x - 50} -30)` } });
    tl.set(f, { opacity: 1 }, t); TR(f, `translate(${x - 50} -30)`, `translate(${x} ${hy})`, .6, "none", t); tl.set(f, { opacity: 0 }, t + .6); } };
  const CAPA = (ton, toff) => { const cap = mk("polygon", { points: "160,924 480,636 800,924 786,930 480,664 174,930", fill: "#ffffff" }, H5.neu); S(cap, { opacity: 0 });
    tl.fromTo(cap, { opacity: 0 }, { opacity: 1, duration: .45, immediateRender: false }, ton);
    tl.fromTo(cap, { opacity: 1 }, { opacity: 0, duration: .4, ease: "power1.in", immediateRender: false }, toff);
    [190, 770].forEach((x, k) => { for (let j = 0; j < 2; j++) { const dp = mk("circle", { cx: x, cy: 930, r: 6, fill: "#cfe3f2" }, hs5); S(dp, { opacity: 0 });
      tl.fromTo(dp, { attr: { cy: 930 }, opacity: 1 }, { attr: { cy: 1296 }, opacity: 0, duration: .4, ease: "power2.in", immediateRender: false }, toff + .02 + j * .18 + k * .08); } }); };
  const RAIO = ts0 => ts0.forEach(t => { const f = mk("rect", { x: 0, y: 0, width: 1080, height: 1920, fill: "#eef6ff" }, hs5); S(f, { opacity: 0 });
    tl.fromTo(f, { opacity: .75 }, { opacity: 0, duration: .22, ease: "power2.out", immediateRender: false }, t);
    const b = mk("path", { d: "M760 470 L720 560 L748 560 L700 680", fill: "none", stroke: "#fff6d8", "stroke-width": 6, "stroke-linejoin": "round" }, sky); S(b, { opacity: 0 });
    tl.fromTo(b, { opacity: 1 }, { opacity: 0, duration: .2, immediateRender: false }, t); });
  const CHIPS = list => { const row = document.createElement("div"); Object.assign(row.style, { position: "absolute", left: "0", top: "1345px", width: "1080px", display: "flex", justifyContent: "center", gap: "22px" });
    pa5.insertBefore(row, $("#bl5").parentNode);
    list.forEach(([w, t]) => { const c = document.createElement("span");
      Object.assign(c.style, { font: "800 34px/1 var(--f)", letterSpacing: "2px", color: "#f3f4f1", background: "rgba(20,34,29,.55)", border: "3px solid #e3b04b", borderRadius: "40px", padding: "14px 26px" });
      c.innerHTML = w + ' <b style="color:#e3b04b">✓</b>'; row.appendChild(c);
      S(c, { opacity: 0, scale: .4 }); tl.fromTo(c, { opacity: 0, scale: .4 }, { opacity: 1, scale: 1, duration: .3, ease: "back.out(2.4)", immediateRender: false }, t); }); };
  const glint = (t, d) => { const b = mk("polygon", { points: "0,600 70,600 -110,1320 -180,1320", fill: "#ffffff", opacity: .42, "clip-path": "url(#sid5)" }, H5.neu);
    S(b, { attr: { transform: "translate(80 0)" } }); TR(b, "translate(80 0)", "translate(1180 0)", d || .55, "power2.inOut", t); };
  // final com placa de madeira (da A), um pouco mais baixa para caber os selos
  const PLACA = t => { Object.assign($("#bl5").style, { background: "#a45a2a", color: "#ffffff", border: "6px solid #7a3d18" });
    const post = mk("g", {}, hs5); mk("rect", { x: 527, y: 1588, width: 26, height: 140, fill: "#7a3d18" }, post);
    S(post, { attr: { transform: "translate(0 -1850)" } }); TR(post, "translate(0 -1850)", "translate(0 40)", .3, "power3.in", t - .3);
    S("#bl5", { y: -1850, rotation: -10 });
    tl.fromTo("#bl5", { y: -1850, rotation: -10 }, { y: 40, rotation: -2, duration: .3, ease: "power3.in", immediateRender: false }, t - .3);
    tl.fromTo("#bl5", { rotation: -2 }, { rotation: 1.5, duration: .12, yoyo: true, repeat: 1, ease: "sine.inOut", immediateRender: false }, t + .02);
    for (let i = 0; i < 12; i++) { const c = mk("circle", { cx: 540, cy: 1766, r: 6, fill: i % 2 ? "#cfc4a8" : "#b5a888" }, hs5), a = Math.PI * (1 + R7()), d = 60 + R7() * 90; S(c, { opacity: 0 });
      tl.fromTo(c, { attr: { cx: 540, cy: 1766, r: 6 }, opacity: .9 }, { attr: { cx: 540 + Math.cos(a) * d * 1.6, cy: 1766 + Math.sin(a) * d * .5, r: 18 + R7() * 12 }, opacity: 0, duration: .7, ease: "power2.out", immediateRender: false }, t); }
    shake("#pa5", t, 1); };
});

export const OPTIONS = {
  A: {
    name: "Tempestade à noite → amanhecer",
    desc: "Noite no bairro, chega a tempestade: raios, chuva batendo no telhado, depois neve cobrindo. O dia nasce, o sol derrete a neve, a grama fica verde e os passarinhos passam. RAIN ✓ SNOW ✓ SUN ✓ e o BUILT TO LAST bate como selo.",
    code: fn(() => {
      tl.fromTo(stars, { opacity: 1 }, { opacity: 0, duration: .5, immediateRender: false }, 32.95);
      NUVENS(32.75, 34.45);
      RAIO([33.2, 33.5]);
      CHUVA(33.0, .75);
      NEVE(33.75, .55); CAPA(34.0, 34.7);
      DIA(34.5);
      PASSAROS(34.8);
      CHIPS([["RAIN", 33.55], ["SNOW", 34.35], ["SUN", 34.95]]);
      TEXTO();
      glint(35.05);
      slam("#bl5", 35.1, -3, "#pa5");
      SAIDA();
    }),
  },
  B: {
    name: "Tempestade + placa no gramado",
    desc: "A mesma noite de tempestade (chuva e neve), o amanhecer com passarinhos e os selos do clima; no fim, em vez do selo, a placa de madeira BUILT TO LAST cai e finca no gramado com poeira.",
    code: fn(() => {
      tl.fromTo(stars, { opacity: 1 }, { opacity: 0, duration: .5, immediateRender: false }, 32.95);
      NUVENS(32.75, 34.45);
      CHUVA(33.0, .75);
      NEVE(33.75, .55); CAPA(34.0, 34.7);
      DIA(34.5);
      PASSAROS(34.8);
      CHIPS([["RAIN", 33.55], ["SNOW", 34.35], ["SUN", 34.95]]);
      TEXTO();
      glint(34.75);
      PLACA(35.1);
      SAIDA();
    }),
  },
  C: {
    name: "Estações do ano",
    desc: "Começa no inverno, à noite: a neve cai e deixa telhado, morros e chão brancos. Vem a chuva da primavera e lava a neve. Nasce o sol do verão, tudo fica verde e os passarinhos passam. SNOW ✓ RAIN ✓ SUN ✓ e a placa finca no gramado.",
    code: fn(() => {
      tl.fromTo(stars, { opacity: 1 }, { opacity: .35, duration: .5, immediateRender: false }, 33.0);
      // inverno
      NEVE(32.75, .8, 50); CAPA(33.05, 33.95);
      fillTo(far, "#22362f", "#b9c6c8", 33.0, .6); fillTo(near, "#2a4038", "#d7dfe0", 33.05, .6);
      fillTo(GROUND, "#15221d", "#dfe7e8", 33.0, .6); fillTo(GLINE, "#2e4a40", "#f3f6f6", 33.0, .6);
      blades.forEach(b => strokeTo(b, "#1c2b26", "#eef3f3", 33.0, .6));
      NB.forEach(n => fillTo(n.rf, "#1c2b26", "#eef3f3", 33.1, .5));
      // primavera: chuva lava a neve
      NUVENS(33.6, 34.45, "#7d878b");
      CHUVA(33.75, .7, 40);
      fillTo(far, "#b9c6c8", "#22362f", 34.0, .5); fillTo(near, "#d7dfe0", "#2a4038", 34.0, .5);
      fillTo(GROUND, "#dfe7e8", "#15221d", 34.0, .5); fillTo(GLINE, "#f3f6f6", "#2e4a40", 34.0, .5);
      blades.forEach(b => strokeTo(b, "#eef3f3", "#1c2b26", 34.0, .5));
      NB.forEach(n => fillTo(n.rf, "#eef3f3", "#1c2b26", 34.0, .5));
      tl.fromTo(stars, { opacity: .35 }, { opacity: 0, duration: .4, immediateRender: false }, 34.1);
      // verão
      DIA(34.55);
      PASSAROS(34.85);
      CHIPS([["SNOW", 33.4], ["RAIN", 34.2], ["SUN", 34.95]]);
      TEXTO();
      glint(34.75);
      PLACA(35.1);
      SAIDA();
    }),
  },
  D: {
    name: "Os vizinhos sofrem, a Lima aguenta",
    desc: "Noite de vento e chuva: as casas vizinhas perdem telhas e a luz delas pisca e apaga, enquanto a casa da Lima fica intacta. Depois a neve, o amanhecer com passarinhos, os selos do clima e o BUILT TO LAST batendo.",
    code: fn(() => {
      tl.fromTo(stars, { opacity: 1 }, { opacity: 0, duration: .5, immediateRender: false }, 32.95);
      NUVENS(32.75, 34.45);
      CHUVA(33.0, .8, 54, 140);
      // vento arranca telhas dos vizinhos e a luz deles pisca
      NB.forEach((n, k) => { for (let j = 0; j < 3; j++) { const sx = n.x + (30 + j * 30) * n.s, sy = n.y + (6 + j * 8) * n.s;
          const sh = mk("rect", { x: -14, y: -5, width: 28, height: 10, rx: 2, fill: "#3a4d46" }, mid);
          const a = `translate(${sx} ${sy}) rotate(0)`, b = `translate(${sx + 500} ${sy - 260 + j * 40}) rotate(${300 + j * 80})`;
          S(sh, { attr: { transform: a } }); TR(sh, a, b, .7, "power1.in", 33.15 + k * .25 + j * .09); tl.set(sh, { opacity: 0 }, 33.86 + k * .25 + j * .09); } });
      NW.forEach((w, k) => { const t = 33.3 + k * .12;
        tl.fromTo(w, { opacity: 1 }, { opacity: .15, duration: .05, yoyo: true, repeat: 3, immediateRender: false }, t);
        tl.fromTo(w, { opacity: 1 }, { opacity: 0, duration: .05, immediateRender: false }, t + .25); });
      glint(33.6, .5);
      NEVE(33.85, .5); CAPA(34.05, 34.7);
      NW.forEach(w => tl.fromTo(w, { opacity: 0 }, { opacity: 1, duration: .1, immediateRender: false }, 34.45));
      DIA(34.5);
      PASSAROS(34.8);
      CHIPS([["WIND", 33.45], ["RAIN", 33.75], ["SNOW", 34.35], ["SUN", 34.95]]);
      TEXTO();
      glint(35.05);
      slam("#bl5", 35.1, -3, "#pa5");
      SAIDA();
    }),
  },
};

export const LOOPS = [
  { label: "promessa inteira", from: 29.3, to: 33.4 },
  { label: "clima + amanhecer", from: 29.8, to: 32.4 },
];

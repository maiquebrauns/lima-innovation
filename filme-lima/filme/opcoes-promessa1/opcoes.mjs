// /comparar · cena 7 (promessa): "Quality exterior improvements, built to last."
// Tempos no código (1x): cena 32,65–36,45 · texto 32,85 / 33,75 · BUILT TO LAST 35,1 · saída do painel 36,45 (igual em todas).
const fn = f => { const s = f.toString(); return s.slice(s.indexOf("{") + 1, s.lastIndexOf("}")); };

export const PREFIXO = "promessa1";
export const TITULO = "Cena da promessa · Built to last";
export const SUB = "Mesma fala, mesmo texto e BUILT TO LAST no mesmo tempo. Muda o que acontece com a casa e com o fundo.";
export const START = "/* ===== CENA 7 ===== */";
export const END = "/* ===== fim da cena 7 ===== */";
export const ATUAL = { name: "Como está hoje", desc: "Casa nova com o sol subindo atrás; depois de 1 s tudo fica parado e a metade de baixo fica vazia." };

export const COMMON = fn(() => {
  const H5 = house($("#hs5"), "5");
  S(H5.old, { opacity: 0 });
  const hs5 = $("#hs5"), pa5 = $("#pa5");
  const GROUND = H5.g.children[1], GLINE = H5.g.children[2];
  let r7 = 7177; const R7 = () => (r7 = (r7 * 16807) % 2147483647) / 2147483647;
  const layer = before => { const s = document.createElementNS(NS, "svg"); s.setAttribute("class", "lay"); pa5.insertBefore(s, before); return s; };
  const fillTo = (el, a, b, t, d) => tl.fromTo(el, { attr: { fill: a } }, { attr: { fill: b }, duration: d || 1, ease: "power1.inOut", immediateRender: false }, t);
  // brilho que atravessa a fachada
  const glint = (t, d) => { const b = mk("polygon", { points: "0,600 70,600 -110,1320 -180,1320", fill: "#ffffff", opacity: .42, "clip-path": "url(#sid5)" }, H5.neu);
    S(b, { attr: { transform: "translate(80 0)" } }); TR(b, "translate(80 0)", "translate(1180 0)", d || .55, "power2.inOut", t); };
  const sunRise = t => { S("#sun5", { y: 380, opacity: 0 });
    tl.fromTo("#sun5", { y: 380, opacity: 0 }, { y: 0, opacity: 1, duration: 1.2, ease: "power2.out", immediateRender: false }, t); };
  const TEXTO = () => { kRise(H("#a5"), 32.85, { st: .025, y: 70 }); kRise(H("#b5"), 33.75, { st: .025, y: 70 }); };
  const SAIDA = () => tl.fromTo("#pa5", { y: 0, opacity: 1 }, { y: 420, opacity: 0, duration: .4, ease: "power2.in", immediateRender: false }, 36.45);
  const roofY = x => x < 168 || x > 792 ? 1300 : x < 480 ? 918 - (x - 168) * 276 / 312 : 642 + (x - 480) * 276 / 312;
});

export const OPTIONS = {
  A: {
    name: "Amanhecer no bairro",
    desc: "Volta o bairro do começo do filme: estrelas somem, morros e grama esquentam, as janelas dos vizinhos apagam e passarinhos cruzam o céu. BUILT TO LAST vira uma placa de madeira que cai e finca no gramado com poeira.",
    code: fn(() => {
      const sky = layer($("#sun5")), mid = layer($("#hw5"));
      const dg = mk("defs", {}, sky), lg = mk("linearGradient", { id: "mn7", x1: 0, y1: 0, x2: 0, y2: 1 }, dg);
      mk("stop", { offset: 0, "stop-color": "#3b5e6e" }, lg); mk("stop", { offset: .55, "stop-color": "#c98a5a" }, lg); mk("stop", { offset: 1, "stop-color": "#efc086" }, lg);
      const morn = mk("rect", { x: 0, y: 0, width: 1080, height: 1320, fill: "url(#mn7)" }, sky); S(morn, { opacity: 0 });
      tl.fromTo(morn, { opacity: 0 }, { opacity: .9, duration: 1.6, ease: "power1.inOut", immediateRender: false }, 33.0);
      const stars = mk("g", {}, sky);
      for (let i = 0; i < 50; i++) { const s = mk("circle", { cx: R7() * 1080, cy: 60 + R7() * 900, r: 1.5 + R7() * 2.5, fill: "#f3f4f1" }, stars);
        S(s, { opacity: .3 }); tl.fromTo(s, { opacity: .3 }, { opacity: .95, duration: .4 + R7() * .4, yoyo: true, repeat: 3, ease: "sine.inOut", immediateRender: false }, 32.65 + R7() * .3); }
      tl.fromTo(stars, { opacity: 1 }, { opacity: 0, duration: .9, ease: "power1.in", immediateRender: false }, 33.3);
      const range = (pts, base) => "M-40 " + base + " " + pts.map(p => "L" + p[0] + " " + p[1]).join(" ") + " L1120 " + base + " Z";
      const far = mk("path", { d: range([[0, 1150], [140, 1060], [260, 1120], [400, 1020], [560, 1110], [700, 1040], [860, 1120], [1000, 1050], [1080, 1090]], 1310), fill: "#22362f" }, mid);
      const near = mk("path", { d: range([[0, 1220], [180, 1170], [340, 1215], [520, 1160], [700, 1210], [880, 1165], [1080, 1200]], 1310), fill: "#2a4038" }, mid);
      fillTo(far, "#22362f", "#7d9a78", 33.1, 1.5); fillTo(near, "#2a4038", "#5f8a58", 33.2, 1.5);
      // casas vizinhas nos morros, janelas que apagam com o dia
      [[60, 1150, .8], [900, 1140, .75]].forEach(([x, y, s], k) => { const g = mk("g", { transform: `translate(${x} ${y}) scale(${s})` }, mid);
        mk("polygon", { points: "0,40 70,-20 140,40", fill: "#1c2b26" }, g); const bd = mk("rect", { x: 10, y: 40, width: 120, height: 90, fill: "#2b3e37" }, g);
        fillTo(bd, "#2b3e37", "#d8d2c4", 33.3, 1.2);
        [[28, 62], [82, 62]].forEach(([wx, wy]) => { const w = mk("rect", { x: wx, y: wy, width: 28, height: 28, fill: "#f6d27a" }, g); fillTo(w, "#f6d27a", "#7fa6b5", 33.6 + k * .2, .3); }); });
      fillTo(GROUND, "#15221d", "#3f6b3c", 33.0, 1.4); fillTo(GLINE, "#2e4a40", "#6c9a52", 33.0, 1.4);
      for (let i = 0; i < 40; i++) { const x = R7() * 1080, y = 1310 + R7() * 600, b = mk("path", { d: `M${x} ${y} l -6 -22 M${x} ${y} l 6 -18`, stroke: "#2e4a40", "stroke-width": 4, "stroke-linecap": "round", fill: "none" }, H5.g);
        H5.g.insertBefore(b, H5.old); tl.fromTo(b, { attr: { stroke: "#1c2b26" } }, { attr: { stroke: "#7fae5e" }, duration: 1.2, immediateRender: false }, 33.0); }
      sunRise(32.7);
      tl.fromTo("#hw5", { scale: 1.12, y: 60 }, { scale: 1, y: 0, duration: 1.0, ease: "power3.out", immediateRender: false }, 32.65);
      // passarinhos
      [[560, 33.5], [640, 33.7], [600, 33.9]].forEach(([y, t], k) => { const b = mk("path", { d: "M0 0 q 14 -12 28 0 q 14 -12 28 0", fill: "none", stroke: "#1f302b", "stroke-width": 4, "stroke-linecap": "round" }, sky);
        S(b, { attr: { transform: `translate(-80 ${y})` } }); TR(b, `translate(-80 ${y})`, `translate(1140 ${y - 120})`, 2.8, "none", t);
        tl.fromTo(b, { attr: { d: "M0 0 q 14 -12 28 0 q 14 -12 28 0" } }, { attr: { d: "M0 0 q 14 8 28 0 q 14 8 28 0" }, duration: .16, yoyo: true, repeat: 15, ease: "sine.inOut", immediateRender: false }, t); });
      TEXTO();
      glint(34.3);
      // placa BUILT TO LAST que finca no gramado
      Object.assign($("#bl5").style, { background: "#a45a2a", color: "#ffffff", border: "6px solid #7a3d18" });
      const post = mk("g", {}, hs5); mk("rect", { x: 527, y: 1548, width: 26, height: 140, fill: "#7a3d18" }, post);
      S(post, { attr: { transform: "translate(0 -1850)" } }); TR(post, "translate(0 -1850)", "translate(0 0)", .3, "power3.in", 34.8);
      S("#bl5", { y: -1850, rotation: -10 });
      tl.fromTo("#bl5", { y: -1850, rotation: -10 }, { y: 0, rotation: -2, duration: .3, ease: "power3.in", immediateRender: false }, 34.8);
      tl.fromTo("#bl5", { rotation: -2 }, { rotation: 1.5, duration: .12, yoyo: true, repeat: 1, ease: "sine.inOut", immediateRender: false }, 35.12);
      for (let i = 0; i < 12; i++) { const c = mk("circle", { cx: 540, cy: 1686, r: 6, fill: i % 2 ? "#cfc4a8" : "#b5a888" }, hs5), a = Math.PI * (1 + R7()), d = 60 + R7() * 90; S(c, { opacity: 0 });
        tl.fromTo(c, { attr: { cx: 540, cy: 1686, r: 6 }, opacity: .9 }, { attr: { cx: 540 + Math.cos(a) * d * 1.6, cy: 1686 + Math.sin(a) * d * .5, r: 18 + R7() * 12 }, opacity: 0, duration: .7, ease: "power2.out", immediateRender: false }, 35.1); }
      shake("#pa5", 35.1, 1);
      SAIDA();
    }),
  },
  B: {
    name: "Teste do tempo",
    desc: "A casa enfrenta o clima do Colorado: chuva bate no telhado e respinga, neve cai e cobre o telhado, o sol nasce e derrete tudo. Embaixo acendem RAIN ✓ SNOW ✓ SUN ✓, e a casa continua perfeita quando BUILT TO LAST bate.",
    code: fn(() => {
      const sky = layer($("#sun5"));
      const storm = mk("rect", { x: 0, y: 0, width: 1080, height: 1320, fill: "#2b3438", opacity: .75 }, sky);
      tl.fromTo(storm, { opacity: .75 }, { opacity: 0, duration: .6, ease: "power1.inOut", immediateRender: false }, 34.5);
      // nuvens
      [[180, 560, 1], [820, 600, .85], [520, 520, .7]].forEach(([x, y, s], k) => { const g = mk("g", {}, sky);
        [[0, 0, 70], [70, -20, 80], [150, 0, 66], [75, 30, 70]].forEach(([dx, dy, r]) => mk("circle", { cx: dx, cy: dy, r: r, fill: k === 2 ? "#5f6b70" : "#7d878b" }, g));
        const a = `translate(${x - 900 * (k % 2 ? -1 : 1)} ${y}) scale(${s})`, b = `translate(${x - 75} ${y}) scale(${s})`, c = `translate(${x + 1000 * (k % 2 ? 1 : -1)} ${y}) scale(${s})`;
        S(g, { attr: { transform: a } }); TR(g, a, b, .6, "power2.out", 32.7 + k * .08); TR(g, b, c, .6, "power2.in", 34.45); });
      S("#sun5", { y: 380, opacity: 0 });
      tl.fromTo("#sun5", { y: 380, opacity: 0 }, { y: 0, opacity: 1, duration: .8, ease: "power2.out", immediateRender: false }, 34.55);
      tl.fromTo("#hw5", { scale: 1.12, y: 60 }, { scale: 1, y: 0, duration: 1.0, ease: "power3.out", immediateRender: false }, 32.65);
      // chuva que bate e respinga
      for (let i = 0; i < 46; i++) { const x = 40 + R7() * 1000, hy = roofY(x), t = 33.0 + R7() * .75;
        const d = mk("line", { x1: 0, y1: -36, x2: 0, y2: 0, stroke: "#cfe3f2", "stroke-width": 4, "stroke-linecap": "round" }, hs5); S(d, { opacity: 0, attr: { transform: `translate(${x - 60} -60)` } });
        tl.set(d, { opacity: 1 }, t); TR(d, `translate(${x - 60} -60)`, `translate(${x} ${hy})`, .3, "none", t); tl.set(d, { opacity: 0 }, t + .3);
        [-1, 1].forEach(s => { const c = mk("circle", { cx: x, cy: hy, r: 4, fill: "#cfe3f2" }, hs5); S(c, { opacity: 0 });
          tl.fromTo(c, { attr: { cx: x, cy: hy }, opacity: .9 }, { attr: { cx: x + s * 26, cy: hy - 22 }, opacity: 0, duration: .25, ease: "power2.out", immediateRender: false }, t + .3); }); }
      // neve que cobre o telhado e derrete com o sol
      for (let i = 0; i < 40; i++) { const x = 40 + R7() * 1000, hy = roofY(x), t = 33.75 + R7() * .55;
        const f = mk("circle", { cx: 0, cy: 0, r: 5 + R7() * 5, fill: "#ffffff" }, hs5); S(f, { opacity: 0, attr: { transform: `translate(${x - 50} -30)` } });
        tl.set(f, { opacity: 1 }, t); TR(f, `translate(${x - 50} -30)`, `translate(${x} ${hy})`, .6, "none", t); tl.set(f, { opacity: 0 }, t + .6); }
      const cap = mk("polygon", { points: "160,924 480,636 800,924 786,930 480,664 174,930", fill: "#ffffff" }, H5.neu); S(cap, { opacity: 0 });
      tl.fromTo(cap, { opacity: 0 }, { opacity: 1, duration: .45, immediateRender: false }, 34.0);
      tl.fromTo(cap, { opacity: 1 }, { opacity: 0, duration: .4, ease: "power1.in", immediateRender: false }, 34.7);
      [190, 770].forEach((x, k) => { for (let j = 0; j < 2; j++) { const dp = mk("circle", { cx: x, cy: 930, r: 6, fill: "#cfe3f2" }, hs5); S(dp, { opacity: 0 });
        tl.fromTo(dp, { attr: { cy: 930 }, opacity: 1 }, { attr: { cy: 1296 }, opacity: 0, duration: .4, ease: "power2.in", immediateRender: false }, 34.72 + j * .18 + k * .08); } });
      // RAIN ✓ SNOW ✓ SUN ✓
      const chips = document.createElement("div"); Object.assign(chips.style, { position: "absolute", left: "0", top: "1345px", width: "1080px", display: "flex", justifyContent: "center", gap: "22px" });
      pa5.insertBefore(chips, $("#bl5").parentNode);
      [["RAIN", 33.55], ["SNOW", 34.35], ["SUN", 34.95]].forEach(([w, t]) => { const c = document.createElement("span");
        Object.assign(c.style, { font: "800 34px/1 var(--f)", letterSpacing: "2px", color: "#f3f4f1", background: "rgba(255,255,255,.12)", border: "3px solid #e3b04b", borderRadius: "40px", padding: "14px 26px" });
        c.innerHTML = w + ' <b style="color:#e3b04b">✓</b>'; chips.appendChild(c);
        S(c, { opacity: 0, scale: .4 }); tl.fromTo(c, { opacity: 0, scale: .4 }, { opacity: 1, scale: 1, duration: .3, ease: "back.out(2.4)", immediateRender: false }, t); });
      TEXTO();
      glint(35.05);
      slam("#bl5", 35.1, -3, "#pa5");
      SAIDA();
    }),
  },
  C: {
    name: "Planta que vira casa",
    desc: "A cena começa como planta azul de arquitetura (igual às folhas da mesa): a casa se desenha em linhas brancas com cotas. Uma linha de luz passa da esquerda para a direita e transforma a planta na casa de verdade, com o sol.",
    code: fn(() => {
      const bp = document.createElement("div");
      Object.assign(bp.style, { position: "absolute", inset: "0", background: "#1d4f7a", backgroundImage: "linear-gradient(rgba(207,227,242,.14) 1px,transparent 1px),linear-gradient(90deg,rgba(207,227,242,.14) 1px,transparent 1px)", backgroundSize: "36px 36px" });
      pa5.insertBefore(bp, $("#a5"));
      const ln = document.createElementNS(NS, "svg"); ln.setAttribute("class", "lay"); bp.appendChild(ln);
      const L = (d, t, dur, w) => { const p = mk("path", { d: d, fill: "none", stroke: "#e8f3fb", "stroke-width": w || 5, "stroke-linejoin": "round", "stroke-linecap": "round", pathLength: 1, "stroke-dasharray": 1 }, ln); draw(p, t, dur, 1, "power1.inOut"); return p; };
      L("M-20 1300 H1100", 32.7, .35, 4);
      L("M168 918 L480 642 L792 918 Z", 32.8, .45);
      L("M220 905 V1300 M740 905 V1300", 32.95, .35);
      L("M640 780 V690 H690 V820", 33.05, .3);
      L("M270 960 h120 v120 h-120 Z M330 960 v120 M270 1020 h120", 33.2, .35, 4);
      L("M570 960 h120 v120 h-120 Z M630 960 v120 M570 1020 h120", 33.3, .35, 4);
      L("M420 1300 V1110 H520 V1300", 33.4, .3, 4);
      L("M480 822 m -34 0 a 34 34 0 1 0 68 0 a 34 34 0 1 0 -68 0", 33.45, .3, 4);
      L("M740 1230 H950 M752 1230 V1300 M842 1230 V1300 M932 1230 V1300 M740 1156 H950", 33.55, .35, 4);
      L("M220 1360 V1392 M740 1360 V1392 M220 1376 H740", 33.6, .3, 3);
      L("M1000 642 V1300 M984 642 H1016 M984 1300 H1016", 33.65, .3, 3);
      const dim = (x, y, s, rot) => { const t = mk("text", { x: x, y: y, "text-anchor": "middle", fill: "#e8f3fb", "font-family": "Archivo", "font-weight": 700, "font-size": 30, transform: rot ? `rotate(-90 ${x} ${y})` : "" }, ln); t.textContent = s; fadeIn(t, 33.8, .3); };
      dim(480, 1430, "32'-0\"", 0); dim(1046, 971, "24'-6\"", 1);
      const tag = mk("text", { x: 1040, y: 1560, "text-anchor": "end", fill: "#e8f3fb", opacity: .8, "font-family": "Archivo", "font-weight": 800, "font-size": 24, "letter-spacing": 4 }, ln); tag.textContent = "SHEET A-4 · FRONT ELEVATION"; fadeIn(tag, 33.0, .4);
      // a linha de luz troca a planta pela casa de verdade
      S(bp, { clipPath: "inset(0px 0px 0px 0%)" });
      tl.fromTo(bp, { clipPath: "inset(0px 0px 0px 0%)" }, { clipPath: "inset(0px 0px 0px 100%)", duration: .75, ease: "power2.inOut", immediateRender: false }, 34.0);
      const bar = document.createElement("div"); Object.assign(bar.style, { position: "absolute", top: "0", left: "0", width: "14px", height: "1920px", background: "#fff6d8", boxShadow: "0 0 40px 18px rgba(246,210,122,.75)" });
      pa5.insertBefore(bar, $("#a5")); S(bar, { x: -40, opacity: 0 });
      tl.fromTo(bar, { x: -40, opacity: 1 }, { x: 1090, opacity: 1, duration: .75, ease: "power2.inOut", immediateRender: false }, 34.0);
      tl.set(bar, { opacity: 0 }, 34.76);
      sunRise(33.6);
      tl.fromTo("#hw5", { scale: 1, y: 0 }, { scale: 1.06, y: 20, duration: .75, ease: "power2.inOut", immediateRender: false }, 34.0);
      tl.fromTo("#hw5", { scale: 1.06, y: 20 }, { scale: 1, y: 0, duration: .6, ease: "power2.out", immediateRender: false }, 34.75);
      TEXTO();
      glint(34.8);
      slam("#bl5", 35.1, -3, "#pa5");
      SAIDA();
    }),
  },
  D: {
    name: "Selo de garantia",
    desc: "A câmera abre da porta para a casa inteira com o sol subindo; um selo dourado se desenha em volta da casa com \"QUALITY · SINCE 2012 · LICENSED & INSURED\" girando, e BUILT TO LAST desenrola como a fita do selo, com brilhos.",
    code: fn(() => {
      sunRise(32.7);
      S("#hw5", { transformOrigin: "470px 1200px" });
      tl.fromTo("#hw5", { scale: 2.1 }, { scale: 1, duration: 1.3, ease: "power2.inOut", immediateRender: false }, 32.65);
      const top = layer($("#a5")), CX = 560, CY = 990;
      const ring = mk("circle", { cx: CX, cy: CY, r: 500, fill: "none", stroke: "#f3cb88", "stroke-width": 10, pathLength: 1, "stroke-dasharray": 1, transform: `rotate(-90 ${CX} ${CY})` }, top);
      draw(ring, 34.0, .7, 1, "power2.inOut");
      const inner = mk("circle", { cx: CX, cy: CY, r: 470, fill: "none", stroke: "#f3cb88", "stroke-width": 4, "stroke-dasharray": "3 16", "stroke-linecap": "round" }, top); fadeIn(inner, 34.4, .4);
      const dfs = mk("defs", {}, top); mk("path", { id: "rp7", d: `M${CX - 435} ${CY} A435 435 0 1 1 ${CX + 435} ${CY} A435 435 0 1 1 ${CX - 435} ${CY}` }, dfs);
      const tg = mk("g", {}, top), tx = mk("text", { fill: "#f3cb88", "font-family": "Archivo", "font-weight": 800, "font-size": 34, "letter-spacing": 8 }, tg);
      const tp = mk("textPath", { href: "#rp7", startOffset: "0" }, tx); tp.textContent = "QUALITY · SINCE 2012 · LICENSED & INSURED · QUALITY · SINCE 2012 · LICENSED & INSURED ·";
      fadeIn(tg, 34.5, .4);
      S(tg, { attr: { transform: `rotate(0 ${CX} ${CY})` } }); TR(tg, `rotate(0 ${CX} ${CY})`, `rotate(25 ${CX} ${CY})`, 1.95, "none", 34.5);
      TEXTO();
      glint(34.75);
      // fita
      Object.assign($("#bl5").style, { background: "#a45a2a", color: "#ffffff" });
      [[210, 1, 1460], [870, -1, 1460]].forEach(([x, s, y]) => { const p = mk("polygon", { points: `${x + s * 80},${y} ${x - s * 30},${y} ${x + s * 10},${y + 58} ${x - s * 30},${y + 116} ${x + s * 80},${y + 116}`, fill: "#7a3d18" }, hs5);
        S(p, { opacity: 0, attr: { transform: `translate(${s * 60} 0)` } }); tl.set(p, { opacity: 1 }, 35.18); TR(p, `translate(${s * 60} 0)`, "translate(0 0)", .25, "back.out(2)", 35.18); });
      S("#bl5", { scaleX: 0, opacity: 1 });
      tl.fromTo("#bl5", { scaleX: 0 }, { scaleX: 1, duration: .35, ease: "back.out(1.6)", immediateRender: false }, 35.1);
      shake("#pa5", 35.3, .8);
      // brilhos
      [[170, 640], [960, 700], [120, 1180], [990, 1260], [560, 470], [300, 1480]].forEach(([x, y], k) => {
        const s = mk("path", { d: "M0 -26 L6 -6 L26 0 L6 6 L0 26 L-6 6 L-26 0 L-6 -6 Z", fill: "#fff1c9" }, top);
        S(s, { attr: { transform: `translate(${x} ${y}) scale(0)` } });
        TR(s, `translate(${x} ${y}) scale(0)`, `translate(${x} ${y}) scale(1.2)`, .2, "power2.out", 35.2 + k * .07);
        TR(s, `translate(${x} ${y}) scale(1.2)`, `translate(${x} ${y}) scale(0)`, .3, "power2.in", 35.4 + k * .07); });
      SAIDA();
    }),
  },
};

export const LOOPS = [
  { label: "promessa inteira", from: 29.3, to: 33.4 },
  { label: "BUILT TO LAST", from: 31.3, to: 33.4 },
];

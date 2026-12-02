// /comparar · fundo das cenas 1 a 3 (céu atrás da casa e a faixa verde-escura do chão embaixo).
// Tempos no código = versão 1x; o filme toca a 1,1x (tempo real = código / 1,1). A casa é refeita em 10,7–12,9 (código);
// o céu esquenta em 11,9 pelo #warm1. Vento constante até 11,9.
const fn = f => { const s = f.toString(); return s.slice(s.indexOf("{") + 1, s.lastIndexOf("}")); };

export const PREFIXO = "fundo1";
export const TITULO = "Cenas 1–3 · céu e chão atrás da casa";
export const SUB = "A casa, o vento, o martelo e os textos ficam iguais. Muda o céu atrás e a faixa do chão embaixo, que também muda quando a casa fica pronta.";
export const START = "/* ===== FUNDO DA CENA 1 ===== */";
export const END = "/* ===== fim do fundo da cena 1 ===== */";
export const ATUAL = { name: "Como está hoje", desc: "Céu liso escuro e chão liso verde-escuro." };

export const COMMON = fn(() => {
  // camadas: céu (atrás do sol), relevo (entre o sol e a casa) e chão (dentro da casa, por cima do chão liso)
  const sky = document.createElementNS(NS, "svg"); sky.setAttribute("class", "lay"); cam1.insertBefore(sky, $("#sun1"));
  const mid = document.createElementNS(NS, "svg"); mid.setAttribute("class", "lay"); cam1.insertBefore(mid, $("#hw1"));
  const gnd = mk("g", {}, H1.g); H1.g.insertBefore(gnd, H1.old);
  let rs = 4049; const R = () => (rs = (rs * 16807) % 2147483647) / 2147483647;
  const FIX = 11.9;   // a casa fica pronta e o fundo muda
  const fillTo = (el, a, b, t, d) => tl.fromTo(el, { attr: { fill: a } }, { attr: { fill: b }, duration: d || 1, ease: "power1.inOut", immediateRender: false }, t);
  const range = (pts, base) => "M-40 " + base + " " + pts.map(p => "L" + p[0] + " " + p[1]).join(" ") + " L1120 " + base + " Z";
});

export const OPTIONS = {
  A: {
    name: "Bairro à noite → amanhecer",
    desc: "Céu com estrelas piscando e lua, morros e casas vizinhas com janelas acesas; chão de grama que balança com o vento e um caminho de pedras até a porta. Na reforma amanhece: estrelas somem, janelas apagam, a grama fica verde.",
    code: fn(() => {
      const stars = mk("g", {}, sky);
      for (let i = 0; i < 64; i++) { const s = mk("circle", { cx: R() * 1080, cy: 80 + R() * 950, r: 1.5 + R() * 2.5, fill: "#f3f4f1", opacity: .5 }, stars);
        tl.fromTo(s, { opacity: .15 }, { opacity: .9, duration: .5 + R() * .6, yoyo: true, repeat: 11, ease: "sine.inOut", immediateRender: false }, R() * 1.5); }
      const moon = mk("g", {}, sky);
      mk("circle", { cx: 860, cy: 560, r: 52, fill: "#ece8dc" }, moon); mk("circle", { cx: 880, cy: 548, r: 52, fill: "#1c2a25" }, moon);
      tl.fromTo([stars, moon], { opacity: 1 }, { opacity: 0, duration: 1, ease: "power1.in", immediateRender: false }, FIX);
      const far = mk("path", { d: range([[0, 1150], [140, 1060], [260, 1120], [400, 1020], [560, 1110], [700, 1040], [860, 1120], [1000, 1050], [1080, 1090]], 1310), fill: "#22362f" }, mid);
      const near = mk("path", { d: range([[0, 1210], [180, 1170], [380, 1220], [600, 1180], [820, 1230], [1080, 1190]], 1310), fill: "#1b2c26" }, mid);
      fillTo(far, "#22362f", "#7a5a40", FIX); fillTo(near, "#1b2c26", "#4d4632", FIX);
      // casas vizinhas com janelas acesas
      const nb = (x, w, h) => { const g = mk("g", {}, mid);
        mk("polygon", { points: (x - 10) + "," + (1300 - h) + " " + (x + w / 2) + "," + (1300 - h - 60) + " " + (x + w + 10) + "," + (1300 - h), fill: "#16241f" }, g);
        mk("rect", { x: x, y: 1300 - h, width: w, height: h, fill: "#16241f" }, g);
        const ws = [mk("rect", { x: x + 18, y: 1300 - h + 30, width: 26, height: 26, fill: "#e9b45f" }, g), mk("rect", { x: x + w - 44, y: 1300 - h + 30, width: 26, height: 26, fill: "#e9b45f" }, g)];
        fillTo(ws, "#e9b45f", "#2a3b34", FIX + .3, .4); };
      nb(-40, 150, 150); nb(960, 160, 130);
      // grama, caminho e solo
      const lawn = mk("rect", { x: -200, y: 1300, width: 1480, height: 620, fill: "#1a2f24" }, gnd);
      fillTo(lawn, "#1a2f24", "#2c4a2f", FIX);
      for (let k = 0; k < 7; k++) { const y = 1330 + k * 78, w = 70 + k * 16; mk("ellipse", { cx: 470 + k * k * 4, cy: y, rx: w / 2, ry: 14 + k * 2, fill: "#3a4540" }, gnd); }
      const blades = mk("g", {}, gnd);
      for (let x = -20; x < 1100; x += 14) { const h = 16 + R() * 22, b = mk("path", { d: "M" + x + " 1304 q4 " + -h / 2 + " 8 " + -h, fill: "none", stroke: "#2f5a3a", "stroke-width": 4, "stroke-linecap": "round" }, blades);
        S(b, { attr: { transform: "rotate(0 " + x + " 1304)" } });
        TR(b, "rotate(-6 " + x + " 1304)", "rotate(14 " + x + " 1304)", .45 + R() * .2, "sine.inOut", R() * .4, { yoyo: true, repeat: 25 }); }
      tl.fromTo(blades.querySelectorAll("path"), { attr: { stroke: "#2f5a3a" } }, { attr: { stroke: "#5f9a4e" }, duration: 1, immediateRender: false }, FIX);
    }),
  },
  B: {
    name: "Canteiro de obra",
    desc: "Nuvens passando com o vento e montanhas apagadas; o chão vira terra de obra com cascalho, marcas de pneu, pilha de madeira e carrinho de mão. Na reforma, um rolo de grama desenrola por cima da terra e a madeira e o carrinho saem.",
    code: fn(() => {
      mk("path", { d: range([[0, 1120], [200, 1000], [360, 1090], [560, 960], [760, 1080], [920, 1000], [1080, 1060]], 1310), fill: "#21332d" }, mid);
      const clouds = mk("g", {}, sky);
      for (let i = 0; i < 6; i++) { const y = 180 + R() * 520, s = .7 + R() * .8, c = mk("g", {}, clouds), b = mk("g", { opacity: .13 }, c);
        [[0, 0, 70], [60, -20, 55], [110, 5, 60], [-50, 10, 45]].forEach(p => mk("circle", { cx: p[0] * s, cy: y + p[1] * s, r: p[2] * s, fill: "#f3f4f1" }, b));
        const x0 = -260 + R() * 1300, dur = 9 + R() * 5;
        TR(c, "translate(" + x0 + " 0)", "translate(" + (x0 + 1500 / dur * 14.6) + " 0)", 14.6, "none", 0); }
      const dirt = mk("rect", { x: -200, y: 1300, width: 1480, height: 620, fill: "#3a2e24" }, gnd);
      for (let i = 0; i < 110; i++) mk("circle", { cx: R() * 1080, cy: 1312 + R() * 600, r: 2 + R() * 4, fill: R() < .5 ? "#4b3d30" : "#2c231b" }, gnd);
      [0, 34].forEach(o => mk("path", { d: "M" + (60 + o) + " 1920 C 300 1600, 380 1420, " + (520 + o) + " 1310", fill: "none", stroke: "#2a2119", "stroke-width": 14, "stroke-dasharray": "22 12" }, gnd));
      const pile = mk("g", {}, gnd);
      for (let k = 0; k < 4; k++) mk("rect", { x: 30 + (k % 2) * 8, y: 1288 - k * 16, width: 150, height: 14, rx: 3, fill: k % 2 ? "#c8743e" : "#a45a2a" }, pile);
      const wb = mk("g", {}, gnd);
      mk("path", { d: "M960 1262 h96 l-20 34 h-66 Z", fill: "#5b625e" }, wb); mk("circle", { cx: 1000, cy: 1300, r: 12, fill: "#1f302b" }, wb);
      mk("path", { d: "M1056 1262 l30 -16", stroke: "#8b4a20", "stroke-width": 7, "stroke-linecap": "round" }, wb);
      // grama desenrola
      const sodW = mk("rect", { x: -200, y: 1300, width: 0, height: 620, fill: "#2f5233" }, gnd);
      const rollG = mk("g", {}, gnd); mk("rect", { x: -18, y: 1300, width: 36, height: 620, rx: 18, fill: "#3f6b3d" }, rollG);
      tl.fromTo(sodW, { attr: { width: 0 } }, { attr: { width: 1480 }, duration: .9, ease: "power2.inOut", immediateRender: false }, FIX + .1);
      S(rollG, { attr: { transform: "translate(-220 0)" }, opacity: 0 }); tl.set(rollG, { opacity: 1 }, FIX + .1);
      TR(rollG, "translate(-200 0)", "translate(1280 0)", .9, "power2.inOut", FIX + .1);
      tl.fromTo([pile, wb], { opacity: 1 }, { opacity: 0, duration: .3, immediateRender: false }, FIX + .2);
      tl.fromTo(clouds, { opacity: 1 }, { opacity: .5, duration: 1, immediateRender: false }, FIX);
    }),
  },
  C: {
    name: "Tempestade nas montanhas",
    desc: "Montanhas do Colorado com neve no topo e nuvens pesadas; chuva inclinada pelo vento e um relâmpago no \"deserves better\"; o chão molhado reflete a casa e faz poças. Na reforma a chuva para, as nuvens abrem e o reflexo fica quente.",
    code: fn(() => {
      const mt = mk("path", { d: range([[0, 1080], [120, 940], [210, 1010], [340, 860], [470, 990], [600, 900], [730, 1010], [860, 880], [980, 980], [1080, 930]], 1310), fill: "#273a34" }, mid);
      const caps = mk("g", {}, mid);
      [[340, 860], [860, 880], [120, 940], [600, 900]].forEach(p => mk("path", { d: "M" + (p[0] - 46) + " " + (p[1] + 52) + " L" + p[0] + " " + p[1] + " L" + (p[0] + 46) + " " + (p[1] + 52) + " l-18 -10 l-14 12 l-14 -12 Z", fill: "#dfe6e2" }, caps));
      fillTo(mt, "#273a34", "#6e5844", FIX);
      const cl = mk("g", {}, sky);
      for (let i = 0; i < 9; i++) mk("ellipse", { cx: i * 140 - 40, cy: 120 + (i % 3) * 50, rx: 170, ry: 80, fill: "#2b3b36" }, cl);
      S(cl, { attr: { transform: "translate(0 0)" } });
      TR(cl, "translate(0 0)", "translate(80 0)", FIX, "none", 0);
      TR(cl, "translate(80 0)", "translate(80 -420)", 1.1, "power2.in", FIX);
      // chuva inclinada
      const rain = mk("g", {}, sky);
      for (let i = 0; i < 70; i++) { const x0 = -300 + R() * 1300, y0 = -100 - R() * 300, l = mk("line", { x1: 0, y1: 0, x2: 14, y2: 46, stroke: "#b8cbd4", "stroke-width": 3, opacity: .45, "stroke-linecap": "round" }, rain);
        const d = .55 + R() * .25; TR(l, "translate(" + x0 + " " + y0 + ")", "translate(" + (x0 + 420) + " " + (y0 + 1500) + ")", d, "none", R() * d, { repeat: Math.floor((FIX - .6) / d) }); }
      tl.fromTo(rain, { opacity: 1 }, { opacity: 0, duration: .4, immediateRender: false }, FIX);
      // relâmpago
      const fl = mk("rect", { x: -100, y: -100, width: 1300, height: 2200, fill: "#e8eef2" }, sky);
      const bolt = mk("path", { d: "M760 100 L700 360 L760 360 L680 640", fill: "none", stroke: "#fff8d8", "stroke-width": 8, "stroke-linejoin": "round" }, sky);
      S([fl, bolt], { opacity: 0 });
      [[6.22, .5], [6.42, .3]].forEach(([t, o]) => { tl.fromTo(fl, { opacity: o }, { opacity: 0, duration: .18, immediateRender: false }, t); tl.fromTo(bolt, { opacity: 1 }, { opacity: 0, duration: .2, immediateRender: false }, t); });
      // chão molhado com reflexo da casa
      H1.old.id = "hold1"; H1.neu.id = "hneu1";
      const wet = mk("rect", { x: -200, y: 1300, width: 1480, height: 620, fill: "#18262a" }, gnd);
      fillTo(wet, "#18262a", "#2a2a22", FIX);
      const rf = mk("g", { transform: "translate(0 2606) scale(1 -1)", opacity: .2 }, gnd);
      mk("use", { href: "#hold1" }, rf); mk("use", { href: "#hneu1" }, rf);
      for (let i = 0; i < 14; i++) { const x = 60 + R() * 960, y = 1340 + R() * 520, rg = mk("ellipse", { cx: x, cy: y, rx: 4, ry: 2, fill: "none", stroke: "#b8cbd4", "stroke-width": 2 }, gnd);
        const d = .7 + R() * .5; S(rg, { opacity: 0 });
        tl.fromTo(rg, { attr: { rx: 4, ry: 2 }, opacity: .6 }, { attr: { rx: 46, ry: 12 }, opacity: 0, duration: d, ease: "power2.out", repeat: Math.floor((FIX - 1) / d), immediateRender: false }, R()); }
    }),
  },
  D: {
    name: "Planta de obra",
    desc: "Fundo azul de planta com grade que desliza e linhas de cota; o chão vira um corte técnico com hachura e uma régua de escala embaixo. Na reforma a planta esquenta e a grade some aos poucos.",
    code: fn(() => {
      const bg = mk("rect", { x: -100, y: -100, width: 1300, height: 2200, fill: "#16324a" }, sky);
      tl.fromTo(bg, { opacity: 1 }, { opacity: 0, duration: 1.2, ease: "power1.inOut", immediateRender: false }, FIX);
      const grid = mk("g", {}, sky);
      for (let x = -80; x < 1200; x += 60) mk("line", { x1: x, y1: -100, x2: x, y2: 2100, stroke: "#7fb0d6", "stroke-width": x % 240 ? 1 : 2, opacity: .22 }, grid);
      for (let y = -80; y < 2100; y += 60) mk("line", { x1: -100, y1: y, x2: 1200, y2: y, stroke: "#7fb0d6", "stroke-width": y % 240 ? 1 : 2, opacity: .22 }, grid);
      S(grid, { attr: { transform: "translate(0 0)" } }); TR(grid, "translate(0 0)", "translate(60 -60)", 14.6, "none", 0);
      tl.fromTo(grid, { opacity: 1 }, { opacity: .25, duration: 1.2, immediateRender: false }, FIX);
      // cotas em volta da casa
      const cota = mk("g", { stroke: "#cfe3f2", "stroke-width": 3, fill: "none", opacity: .7 }, mid);
      mk("path", { d: "M168 600 v-30 M792 600 v-30 M168 585 h624" }, cota);
      mk("path", { d: "M960 642 h30 M960 1300 h30 M975 642 v658" }, cota);
      const t1 = mk("text", { x: 480, y: 570, "text-anchor": "middle", fill: "#cfe3f2", "font-family": "Archivo", "font-weight": 800, "font-size": 30, opacity: .8 }, mid); t1.textContent = "34' 0\"";
      tl.fromTo([cota, t1], { opacity: .7 }, { opacity: 0, duration: .6, immediateRender: false }, 8.7);
      // corte do terreno com hachura e régua
      const sec = mk("rect", { x: -200, y: 1300, width: 1480, height: 620, fill: "#122a3d" }, gnd);
      fillTo(sec, "#122a3d", "#1b2622", FIX, 1.2);
      const hatch = mk("g", { stroke: "#7fb0d6", "stroke-width": 2, opacity: .45 }, gnd);
      for (let x = -40; x < 1120; x += 22) mk("line", { x1: x, y1: 1306, x2: x + 26, y2: 1340 }, hatch);
      mk("line", { x1: -40, y1: 1302, x2: 1120, y2: 1302, stroke: "#cfe3f2", "stroke-width": 4 }, gnd);
      const ruler = mk("g", {}, gnd);
      mk("rect", { x: 140, y: 1790, width: 800, height: 22, fill: "none", stroke: "#cfe3f2", "stroke-width": 3 }, ruler);
      for (let k = 0; k < 8; k++) if (k % 2 === 0) mk("rect", { x: 140 + k * 100, y: 1790, width: 100, height: 22, fill: "#cfe3f2" }, ruler);
      ["0", "10", "20", "30", "40 ft"].forEach((s, k) => { const t = mk("text", { x: 140 + k * 200, y: 1850, "text-anchor": "middle", fill: "#cfe3f2", "font-family": "Archivo", "font-weight": 700, "font-size": 28 }, ruler); t.textContent = s; });
      const lab = mk("text", { x: 140, y: 1770, fill: "#cfe3f2", "font-family": "Archivo", "font-weight": 800, "font-size": 28, "letter-spacing": 4 }, ruler); lab.textContent = "FRONT ELEVATION";
      tl.fromTo([hatch, ruler], { opacity: 1 }, { opacity: .35, duration: 1.2, immediateRender: false }, FIX);
    }),
  },
};

export const LOOPS = [
  { label: "cenas 1 a 3 inteiras", from: 0, to: 13.27 },
  { label: "dor + virada (vento, tábua)", from: 0, to: 8.2 },
  { label: "casa ficando pronta", from: 8.2, to: 13.27 },
];

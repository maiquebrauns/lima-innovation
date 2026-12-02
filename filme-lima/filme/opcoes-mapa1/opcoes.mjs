// /comparar · cena 6 (prova): SINCE 2012 + mapa do norte do Colorado.
// Tempos no código (versão 1x). Mantém a fala: carimbo 26,95 · texto 27,85/28,3 · mapa 27,45 · pinos Windsor 28,45,
// Greeley 28,8, Berthoud 29,15, Longmont 29,5, Loveland 30,4, Fort Collins 31,3 · saída com zoom em Loveland 32,25.
const fn = f => { const s = f.toString(); return s.slice(s.indexOf("{") + 1, s.lastIndexOf("}")); };

export const PREFIXO = "mapa1";
export const TITULO = "Cena do mapa · Since 2012";
export const SUB = "Mesma fala e mesmos tempos de cada cidade. Muda o visual do mapa, os pinos e como a cena começa.";
export const START = "/* ===== CENA 6 ===== */";
export const END = "/* ===== fim da cena 6 ===== */";
export const ATUAL = { name: "Como está hoje", desc: "Fundo claro, cartão do mapa, pinos que caem quicando e fotos em fileira embaixo." };

export const COMMON = fn(() => {
  const sv4 = $("#sv4");
  const TOWNS = [
    ["Windsor", 595, 974, 28.45, "house7"], ["Greeley", 805, 1041, 28.8, "decks-08"], ["Berthoud", 402, 1182, 29.15, "house3-1"],
    ["Longmont", 375, 1356, 29.5, "siding-15"], ["Loveland", 402, 1073, 30.4, "door-1"], ["Fort Collins", 397, 842, 31.3, "house2-1"]];
  let r4 = 4049; const R4 = () => (r4 = (r4 * 16807) % 2147483647) / 2147483647;
  // a geografia é a mesma em todas: montanhas a oeste, I-25 no meio, estradas para o leste
  const MAPA = (par, c) => { const g = mk("g", {}, par);
    if (c.card) mk("rect", { x: 70, y: 600, width: 940, height: 900, rx: 36, fill: c.card, stroke: c.edge || "none", "stroke-width": 4 }, g);
    mk("polygon", { points: "72,640 150,700 110,780 220,860 160,960 260,1040 190,1140 280,1240 200,1330 250,1420 150,1498 72,1498", fill: c.m1 }, g);
    mk("polygon", { points: "72,700 120,760 90,840 170,920 120,1010 200,1090 140,1190 210,1280 150,1370 180,1440 110,1498 72,1498", fill: c.m2 }, g);
    mk("line", { x1: 432, y1: 620, x2: 432, y2: 1480, stroke: c.i25, "stroke-width": 9, "stroke-dasharray": "30 18" }, g);
    mk("path", { d: "M402 1073 C 520 1060 680 1050 805 1041", fill: "none", stroke: c.road, "stroke-width": 7 }, g);
    mk("path", { d: "M432 980 C 500 978 560 975 595 974 C 680 990 760 1020 805 1041", fill: "none", stroke: c.road, "stroke-width": 7 }, g);
    mk("rect", { x: 390, y: 1416, width: 84, height: 54, rx: 10, fill: c.sh }, g);
    const t = mk("text", { x: 432, y: 1454, "text-anchor": "middle", fill: c.shT, "font-family": "Archivo", "font-weight": 800, "font-size": 30 }, g); t.textContent = "I-25";
    return g; };
  // foto real de cada cidade na fileira de baixo
  const FOTO = (i, img, t, frame) => { const m = document.createElement("div"); m.className = "mini";
    m.innerHTML = `<img src="assets/img/${img}.jpg" alt="">`;
    Object.assign(m.style, { left: (28 + i * 172) + "px", top: "1575px" }, frame || {}); $("#strip4").appendChild(m);
    const r = i % 2 ? 4 : -4;
    S(m, { opacity: 0, y: 120, rotation: r * 3, scale: .6 });
    tl.fromTo(m, { opacity: 0, y: 120, rotation: r * 3, scale: .6 }, { opacity: 1, y: 0, rotation: r, scale: 1, duration: .45, ease: "back.out(1.8)", immediateRender: false }, t);
    return m; };
  const TEXTO = () => { slam("#st4", 26.95, -5, "#cam4"); kRise(H("#a4"), 27.85, { st: .025 }); kRise(H("#b4"), 28.3, { st: .025 }); };
  const SAIDA = () => {
    tl.fromTo("#cam4", { scale: 1, transformOrigin: "402px 1073px" }, { scale: 3.2, transformOrigin: "402px 1073px", duration: .4, ease: "power2.in", immediateRender: false }, 32.25);
    tl.fromTo("#ov4", { opacity: 0 }, { opacity: 1, duration: .3, ease: "power1.in", immediateRender: false }, 32.35); };
  const ring = (x, y, t, col, rmax) => { const c = mk("circle", { cx: x, cy: y, r: 8, fill: "none", stroke: col, "stroke-width": 4 }, sv4); S(c, { opacity: 0 });
    tl.fromTo(c, { attr: { r: 8 }, opacity: .85 }, { attr: { r: rmax || 70 }, opacity: 0, duration: .6, ease: "power2.out", immediateRender: false }, t); };
});

export const OPTIONS = {
  A: {
    name: "Mapa na mesa",
    desc: "Continua na mesa de madeira: uma folha creme cobre a tela e a câmera recua até ela virar um mapa em cima da mesa, com a caneca no canto. As cidades levam tachinhas e as fotos caem como polaroids.",
    code: fn(() => {
      S("#wp3", { background: "#f4f1e8" });
      S("#s4", { background: "#8b5a36" });
      const cam = $("#cam4"), wd = document.createElementNS(NS, "svg"); wd.setAttribute("class", "lay"); cam.insertBefore(wd, cam.firstChild);
      for (let i = 0; i < 13; i++) { mk("rect", { x: 0, y: i * 150, width: 1080, height: 150, fill: i % 2 ? "#8b5a36" : "#966240" }, wd); mk("line", { x1: 0, y1: i * 150, x2: 1080, y2: i * 150, stroke: "#6e4428", "stroke-width": 3 }, wd);
        for (let k = 0; k < 3; k++) { const y = i * 150 + 30 + k * 40; mk("path", { d: "M0 " + y + " C 300 " + (y - 12) + ", 600 " + (y + 14) + ", 1080 " + (y - 6), fill: "none", stroke: "#7a4c2e", "stroke-width": 2, opacity: .5 }, wd); } }
      const mug = mk("g", {}, wd);
      mk("circle", { cx: 990, cy: 420, r: 80, fill: "#e9e4d8" }, mug); mk("circle", { cx: 990, cy: 420, r: 62, fill: "#4a2c1a" }, mug);
      mk("rect", { x: 1060, y: 404, width: 50, height: 32, rx: 14, fill: "#e9e4d8" }, mug);
      [0, 1, 2].forEach(k => { const p = mk("path", { d: "M" + (970 + k * 20) + " 400 c -14 -30, 14 -50, 0 -80 c -14 -30, 14 -50, 0 -80", fill: "none", stroke: "#fff", "stroke-width": 6, "stroke-linecap": "round", opacity: 0 }, wd);
        for (let t0 = 26.5 + k * .4; t0 < 32.0; t0 += 1.2) tl.fromTo(p, { y: 0, opacity: 0 }, { y: -90, opacity: .55, duration: .6, ease: "sine.out", immediateRender: false }, t0), tl.fromTo(p, { opacity: .55 }, { opacity: 0, duration: .5, immediateRender: false }, t0 + .6); });
      // a folha-mapa: começa cobrindo a tela (a mesma cor da cortina do passo 2) e a câmera recua
      const d4 = mk("defs", {}, sv4), gp = mk("pattern", { id: "gp4", width: 24, height: 24, patternUnits: "userSpaceOnUse" }, d4);
      mk("path", { d: "M24 0H0V24", fill: "none", stroke: "rgba(80,130,180,.2)", "stroke-width": 1.2 }, gp);
      const pg = mk("g", {}, sv4);
      mk("rect", { x: 86, y: 588, width: 940, height: 940, fill: "rgba(0,0,0,.3)" }, pg);
      mk("rect", { x: 70, y: 570, width: 940, height: 940, fill: "#f4f1e8" }, pg);
      const grd = mk("rect", { x: 70, y: 570, width: 940, height: 940, fill: "url(#gp4)" }, pg);
      S(grd, { opacity: 0 }); tl.fromTo(grd, { opacity: 0 }, { opacity: 1, duration: .4, immediateRender: false }, 26.5);
      const mp = MAPA(pg, { m1: "#ddd3bd", m2: "#cdc1a8", i25: "#a3a89f", road: "#d2c7b0", sh: "#2e4a40", shT: "#f3f4f1" });
      S(mp, { opacity: 0 }); tl.fromTo(mp, { opacity: 0 }, { opacity: 1, duration: .45, immediateRender: false }, 26.75);
      const tg = mk("text", { x: 990, y: 1494, "text-anchor": "end", fill: "#5b625e", "font-family": "Archivo", "font-weight": 800, "font-size": 20, "letter-spacing": 4 }, pg); tg.textContent = "SHEET B-1 · SERVICE AREA";
      S(pg, { attr: { transform: ts(540, 1040, 2.3) } });
      TR(pg, ts(540, 1040, 2.3), ts(540, 1040, 1), .7, "power3.inOut", 26.35);
      // texto branco com sombra, como no passo 2
      const shd = "0 4px 14px rgba(0,0,0,.45)";
      S(["#a4", "#b4"], { color: "#ffffff", textShadow: shd }); S("#b4 .acc", { color: "#f0c36a" });
      TEXTO();
      // tachinhas: caem de perto da câmera e cravam no papel
      TOWNS.forEach(([name, x, y, t, img], i) => { const big = name === "Loveland";
        const sh = mk("ellipse", { cx: x + 9, cy: y + 7, rx: big ? 15 : 12, ry: big ? 7 : 5, fill: "rgba(0,0,0,.32)" }, sv4);
        const pin = mk("g", {}, sv4);
        mk("circle", { cx: 0, cy: 0, r: big ? 24 : 18, fill: big ? "#2e4a40" : "#a45a2a" }, pin);
        mk("circle", { cx: -6, cy: -6, r: big ? 8 : 6, fill: big ? "#6d9384" : "#e0915a" }, pin);
        S(pin, { attr: { transform: `translate(${x} ${y}) scale(3.4)` }, opacity: 0 }); tl.set(pin, { opacity: 1 }, t);
        TR(pin, `translate(${x} ${y}) scale(3.4)`, `translate(${x} ${y}) scale(1)`, .2, "power3.in", t);
        S(sh, { opacity: 0 }); tl.set(sh, { opacity: 1 }, t + .2);
        ring(x, y, t + .2, big ? "#2e4a40" : "#a45a2a", big ? 90 : 60);
        const lb = mk("text", { x: x + (big ? 36 : 28), y: y + 11, fill: "#18211e", stroke: "#f4f1e8", "stroke-width": 8, "paint-order": "stroke", "font-family": "Archivo", "font-weight": 800, "font-size": big ? 36 : 30 }, sv4);
        lb.textContent = name; S(lb, { opacity: 0, x: -14 });
        tl.fromTo(lb, { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: .3, ease: "power2.out", immediateRender: false }, t + .25);
        if (big) { const hb = mk("text", { x: x + 36, y: y + 50, fill: "#a45a2a", stroke: "#f4f1e8", "stroke-width": 8, "paint-order": "stroke", "font-family": "Archivo", "font-weight": 800, "font-size": 26, "letter-spacing": 3 }, sv4);
          hb.textContent = "HOME BASE"; S(hb, { opacity: 0 }); tl.fromTo(hb, { opacity: 0 }, { opacity: 1, duration: .3, immediateRender: false }, t + .45); }
        FOTO(i, img, t + .15, { boxShadow: "0 18px 30px rgba(0,0,0,.4)" });
      });
      SAIDA();
    }),
  },
  B: {
    name: "Noite que acende",
    desc: "Mapa escuro sob estrelas (como o bairro do começo). De Loveland sai uma linha dourada até cada cidade, que acende com janelinhas de luz; em \"Loveland\" a base acende grande. O escuro emenda no nascer do sol da cena seguinte.",
    code: fn(() => {
      S("#wp3", { background: "#14211d" });
      S("#s4", { background: "#14211d" });
      const cam = $("#cam4"), sky = document.createElementNS(NS, "svg"); sky.setAttribute("class", "lay"); cam.insertBefore(sky, cam.firstChild);
      for (let i = 0; i < 46; i++) { const x = R4() * 1080, y = R4() < .6 ? R4() * 560 : 560 + R4() * 1360, s = mk("circle", { cx: x, cy: y, r: 1.5 + R4() * 2.5, fill: "#f3f4f1" }, sky);
        S(s, { opacity: .25 }); tl.fromTo(s, { opacity: .25 }, { opacity: .95, duration: .5 + R4() * .6, yoyo: true, repeat: 7, ease: "sine.inOut", immediateRender: false }, 26.35 + R4() * .6); }
      const d4 = mk("defs", {}, sv4), fl = mk("filter", { id: "gl4", x: "-2", y: "-2", width: "5", height: "5" }, d4);
      mk("feGaussianBlur", { stdDeviation: 12 }, fl);
      const map = MAPA(sv4, { card: "#1b2b26", edge: "#2c4038", m1: "#22372f", m2: "#2b4339", i25: "#41584e", road: "#33493f", sh: "#a45a2a", shT: "#f3f4f1" });
      S(map, { attr: { transform: ts(540, 1050, .9) }, opacity: 0 });
      tl.fromTo(map, { attr: { transform: ts(540, 1050, .9) }, opacity: 0 }, { attr: { transform: ts(540, 1050, 1) }, opacity: 1, duration: .5, ease: "power2.out", immediateRender: false }, 27.45);
      S("#st4", { color: "#f0c36a", borderColor: "#f0c36a", background: "rgba(10,20,16,.55)" });
      S(["#a4", "#b4"], { color: "#f3f4f1" }); S("#b4 .acc", { color: "#f0c36a" });
      TEXTO();
      const [LX, LY] = [402, 1073];
      const base = mk("circle", { cx: LX, cy: LY, r: 7, fill: "#f0c36a" }, sv4); S(base, { opacity: 0 });
      tl.fromTo(base, { opacity: 0 }, { opacity: .7, duration: .3, immediateRender: false }, 27.9);
      const arcs = [];
      const light = (x, y, t, big) => {
        const gw = mk("circle", { cx: x, cy: y, r: 10, fill: "#f6d27a", filter: "url(#gl4)" }, sv4); S(gw, { opacity: 0 });
        tl.fromTo(gw, { attr: { r: 10 }, opacity: 0 }, { attr: { r: big ? 70 : 40 }, opacity: .9, duration: .4, ease: "power2.out", immediateRender: false }, t);
        const co = mk("circle", { cx: x, cy: y, r: 0, fill: "#fff6d8" }, sv4);
        tl.fromTo(co, { attr: { r: 0 } }, { attr: { r: big ? 15 : 9 }, duration: .3, ease: "back.out(3)", immediateRender: false }, t);
        ring(x, y, t + .05, "#f6d27a", big ? 120 : 70);
        if (big) { ring(x, y, t + .2, "#f6d27a", 160); ring(x, y, t + .35, "#f6d27a", 200); }
        for (let k = 0; k < (big ? 9 : 5); k++) { const a = R4() * Math.PI * 2, d = 26 + R4() * (big ? 44 : 30);
          const w = mk("rect", { x: x + Math.cos(a) * d - 4, y: y + Math.sin(a) * d - 4, width: 8, height: 8, rx: 1.5, fill: "#f6d27a" }, sv4); S(w, { opacity: 0 });
          tl.fromTo(w, { opacity: 0 }, { opacity: .9, duration: .12, immediateRender: false }, t + .12 + k * .05); } };
      TOWNS.forEach(([name, x, y, t, img], i) => { const big = name === "Loveland";
        if (!big) { const mx = (LX + x) / 2, my = (LY + y) / 2, dx = x - LX, dy = y - LY, L = Math.hypot(dx, dy) || 1, bend = Math.min(140, L * .45);
          const a = mk("path", { d: `M${LX} ${LY} Q ${mx + dy / L * bend} ${my - dx / L * bend} ${x} ${y}`, fill: "none", stroke: "#f0c36a", "stroke-width": 4, "stroke-linecap": "round", opacity: .85, pathLength: 1, "stroke-dasharray": 1, "stroke-dashoffset": 1 }, sv4);
          arcs.push(a); draw(a, t - .32, .32, 1, "power1.in"); }
        light(x, y, t, big);
        const lb = mk("text", { x: x + (big ? 30 : 22), y: y - (big ? 26 : 18), fill: "#e9efe9", "font-family": "Archivo", "font-weight": 800, "font-size": big ? 36 : 30 }, sv4);
        lb.textContent = name; S(lb, { opacity: 0, x: -14 });
        tl.fromTo(lb, { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: .3, ease: "power2.out", immediateRender: false }, t + .2);
        if (big) { const hb = mk("text", { x: x + 30, y: y + 12, fill: "#f0c36a", "font-family": "Archivo", "font-weight": 800, "font-size": 26, "letter-spacing": 3 }, sv4);
          hb.textContent = "HOME BASE"; S(hb, { opacity: 0 }); tl.fromTo(hb, { opacity: 0 }, { opacity: 1, duration: .3, immediateRender: false }, t + .45);
          tl.fromTo(arcs, { attr: { "stroke-width": 4 } }, { attr: { "stroke-width": 8 }, duration: .15, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t + .05); }
        FOTO(i, img, t + .15, { boxShadow: "0 0 34px rgba(246,210,122,.4)" });
      });
      SAIDA();
    }),
  },
  C: {
    name: "Casas brotando",
    desc: "No \"homes all across\" dezenas de casinhas brotam pelo mapa todo; em cada cidade nasce um grupinho de casas cedar e uma etiqueta com o nome. Loveland ganha a etiqueta escura de HOME BASE.",
    code: fn(() => {
      const map = MAPA(sv4, { card: "#e4e9e3", edge: "#d3d7d1", m1: "#c3cdc6", m2: "#adbab2", i25: "#b5bdb7", road: "#c6ccc7", sh: "#2e4a40", shT: "#f3f4f1" });
      mk("path", { d: "M300 640 C 340 760 520 820 560 900 C 610 1000 760 1080 1000 1110", fill: "none", stroke: "#b9d0dc", "stroke-width": 6, "stroke-linecap": "round" }, map);
      S(map, { attr: { transform: ts(540, 1050, .9) }, opacity: 0 });
      tl.fromTo(map, { attr: { transform: ts(540, 1050, .9) }, opacity: 0 }, { attr: { transform: ts(540, 1050, 1) }, opacity: 1, duration: .5, ease: "power2.out", immediateRender: false }, 27.45);
      TEXTO();
      const casa = (x, y, s, col, t) => { const g = mk("g", {}, sv4);
        mk("path", { d: "M-14 6 V-8 L0 -21 L14 -8 V6 Z", fill: col }, g); mk("rect", { x: -4, y: -4, width: 8, height: 10, fill: "#f3f4f1", opacity: .85 }, g);
        S(g, { attr: { transform: `translate(${x} ${y}) scale(0)` } });
        TR(g, `translate(${x} ${y}) scale(0)`, `translate(${x} ${y}) scale(${s})`, .3, "back.out(3)", t); return g; };
      // casas espalhadas pela região toda, de oeste para leste
      const pts = [];
      for (let k = 0; pts.length < 30 && k < 400; k++) { const x = 150 + R4() * 820, y = 680 + R4() * 760;
        if (TOWNS.some(([n, tx, ty]) => Math.hypot(tx - x, ty - y) < 120 || (n !== "Greeley" && x > tx + 40 && x < tx + 320 && Math.abs(y - ty - (n === "Loveland" ? 20 : 0)) < (n === "Loveland" ? 80 : 50)) || (n === "Greeley" && Math.abs(x - tx) < 120 && y > ty + 30 && y < ty + 120)) || pts.some(([px, py]) => Math.hypot(px - x, py - y) < 70)) continue; pts.push([x, y]); }
      pts.sort((a, b) => a[0] - b[0]).forEach(([x, y], k) => casa(x, y, .8 + R4() * .3, ["#5b625e", "#2e4a40", "#7d8a83"][k % 3], 27.75 + k * .025));
      // em cada cidade, um grupinho de casas cedar e uma etiqueta
      TOWNS.forEach(([name, x, y, t, img], i) => { const big = name === "Loveland";
        for (let j = 0; j < (big ? 7 : 5); j++) { const a = j / (big ? 7 : 5) * Math.PI * 2 + R4() * .5, d = j ? 26 + R4() * 22 : 0;
          casa(x + Math.cos(a) * d, y + Math.sin(a) * d * .8, big ? 1.35 : 1.15, big ? "#2e4a40" : "#a45a2a", t + j * .045); }
        ring(x, y, t, big ? "#2e4a40" : "#a45a2a", big ? 110 : 80);
        const below = name === "Greeley", w = name.length * (big ? 21 : 18) + 36, lx = below ? x - w / 2 : x + 64, ly = below ? y + 74 : y;
        const pl = mk("g", {}, sv4);
        mk("rect", { x: lx + 3, y: ly - 24, width: w, height: 50, rx: 25, fill: "rgba(0,0,0,.14)" }, pl);
        mk("rect", { x: lx, y: ly - 28, width: w, height: 50, rx: 25, fill: big ? "#1f302b" : "#ffffff" }, pl);
        const tx = mk("text", { x: lx + w / 2, y: ly + 7, "text-anchor": "middle", fill: big ? "#f3f4f1" : "#18211e", "font-family": "Archivo", "font-weight": 800, "font-size": big ? 32 : 28 }, pl); tx.textContent = name;
        S(pl, { opacity: 0, y: 16 }); tl.fromTo(pl, { opacity: 0, y: 16 }, { opacity: 1, y: 0, duration: .3, ease: "back.out(2)", immediateRender: false }, t + .2);
        if (big) { const hb = mk("text", { x: lx + 18, y: y + 56, fill: "#a45a2a", "font-family": "Archivo", "font-weight": 800, "font-size": 24, "letter-spacing": 3 }, sv4);
          hb.textContent = "HOME BASE"; S(hb, { opacity: 0 }); tl.fromTo(hb, { opacity: 0 }, { opacity: 1, duration: .3, immediateRender: false }, t + .45); }
        FOTO(i, img, t + .15);
      });
      SAIDA();
    }),
  },
  D: {
    name: "Câmera que abre + rota",
    desc: "O mapa começa bem de perto em Windsor e a câmera vai abrindo enquanto os pinos caem, até mostrar a região toda. Em \"from Loveland to Fort Collins\" uma van da Lima sobe a I-25 desenhando a rota e chega junto com o pino de Fort Collins.",
    code: fn(() => {
      TEXTO();
      // a câmera só mostra o mapa entre o título e a fileira de fotos
      const cp = mk("clipPath", { id: "clipMapa6" }, mk("defs", {}, sv4)); mk("rect", { x: 0, y: 540, width: 1080, height: 1020 }, cp);
      const w = mk("g", {}, mk("g", { "clip-path": "url(#clipMapa6)" }, sv4));
      MAPA(w, { card: "#e4e9e3", edge: "#d3d7d1", m1: "#c3cdc6", m2: "#adbab2", i25: "#b5bdb7", road: "#c6ccc7", sh: "#2e4a40", shT: "#f3f4f1" });
      const A0 = "translate(540 1050) scale(2.6) translate(-595 -974)", A1 = "translate(540 1050) scale(1) translate(-540 -1050)";
      S(w, { attr: { transform: A0 }, opacity: 0 });
      tl.fromTo(w, { opacity: 0 }, { opacity: 1, duration: .35, immediateRender: false }, 27.45);
      TR(w, A0, A1, 2.5, "power2.inOut", 27.45);
      // rota Loveland → Fort Collins pela I-25, desenhada pela van
      const route = mk("path", { d: "M402 1073 C 428 1030 432 990 432 940 C 432 890 420 860 397 842", fill: "none", stroke: "#a45a2a", "stroke-width": 8, "stroke-linecap": "round" }, w);
      const len = route.getTotalLength(); route.setAttribute("pathLength", 1); route.setAttribute("stroke-dasharray", 1); route.setAttribute("stroke-dashoffset", 1);
      const T0 = 30.55, T1 = 31.25; draw(route, T0, T1 - T0, 1, "none");
      const van = mk("g", {}, w);
      mk("rect", { x: -26, y: -14, width: 36, height: 28, rx: 5, fill: "#a45a2a" }, van);
      mk("path", { d: "M10 -14 H18 L28 -4 V14 H10 Z", fill: "#1f302b" }, van);
      mk("rect", { x: 15, y: -9, width: 8, height: 8, fill: "#cfe3f2" }, van);
      const N = 10, P = [];
      for (let k = 0; k <= N; k++) { const a = route.getPointAtLength(len * k / N), b = route.getPointAtLength(Math.min(len, len * k / N + 2)), c = route.getPointAtLength(Math.max(0, len * k / N - 2));
        P.push(`translate(${a.x.toFixed(1)} ${a.y.toFixed(1)}) rotate(${(Math.atan2(b.y - c.y, b.x - c.x) * 180 / Math.PI).toFixed(1)})`); }
      S(van, { attr: { transform: P[0] }, opacity: 0 });
      tl.fromTo(van, { opacity: 0 }, { opacity: 1, duration: .15, immediateRender: false }, T0 - .1);
      for (let k = 0; k < N; k++) TR(van, P[k], P[k + 1], (T1 - T0) / N, "none", T0 + k * (T1 - T0) / N);
      // pinos como hoje (gota que cai quicando), dentro do mapa para acompanhar a câmera
      TOWNS.forEach(([name, x, y, t, img], i) => { const big = name === "Loveland";
        const g = mk("g", {}, w);
        mk("ellipse", { cx: 0, cy: 0, rx: 16, ry: 6, fill: "rgba(0,0,0,.18)" }, g);
        mk("path", { d: "M0 0 C -26 -34 -30 -48 -30 -60 A 30 30 0 1 1 30 -60 C 30 -48 26 -34 0 0 Z", fill: big ? "#1f302b" : "#a45a2a", transform: big ? "scale(1.3)" : "" }, g);
        mk("circle", { cx: 0, cy: big ? -78 : -60, r: big ? 14 : 11, fill: "#f3f4f1" }, g);
        S(g, { attr: { transform: `translate(${x} ${y - 320})` }, opacity: 0 }); tl.set(g, { opacity: 1 }, t);
        TR(g, `translate(${x} ${y - 320})`, `translate(${x} ${y})`, .5, "bounce.out", t);
        const rg = mk("circle", { cx: x, cy: y, r: 8, fill: "none", stroke: big ? "#1f302b" : "#a45a2a", "stroke-width": 4 }, w); S(rg, { opacity: 0 });
        tl.fromTo(rg, { attr: { r: 8 }, opacity: .8 }, { attr: { r: 70 }, opacity: 0, duration: .6, ease: "power2.out", immediateRender: false }, t + .3);
        const lb = mk("text", { x: x + (big ? 48 : 40), y: y - (big ? 62 : 48), fill: "#18211e", "font-family": "Archivo", "font-weight": 800, "font-size": big ? 36 : 30 }, w);
        lb.textContent = name; S(lb, { opacity: 0, x: -14 });
        tl.fromTo(lb, { opacity: 0, x: -14 }, { opacity: 1, x: 0, duration: .3, ease: "power2.out", immediateRender: false }, t + .3);
        if (big) { const hb = mk("text", { x: x + 48, y: y - 24, fill: "#a45a2a", "font-family": "Archivo", "font-weight": 800, "font-size": 28, "letter-spacing": 3 }, w);
          hb.textContent = "HOME BASE"; S(hb, { opacity: 0 }); tl.fromTo(hb, { opacity: 0 }, { opacity: 1, duration: .3, immediateRender: false }, t + .45); }
        FOTO(i, img, t + .15);
      });
      SAIDA();
    }),
  },
};

export const LOOPS = [
  { label: "cena do mapa inteira", from: 23.3, to: 30.3 },
  { label: "cidades acendendo", from: 25.4, to: 29.4 },
];

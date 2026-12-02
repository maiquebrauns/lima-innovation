// /comparar · cena 4, passo 1 (código 14,6–20,05; real ÷1,1): fundo novo + cena mais animada.
// Marcos da fala (take04, código 14,8): "we come out" ≈14,85 · "measure everything" ≈16,25 · "a clear, free quote" ≈17,95 · "free" ≈18,55.
const fn = f => { const s = f.toString(); return s.slice(s.indexOf("{") + 1, s.lastIndexOf("}")); };

export const PREFIXO = "passo1";
export const TITULO = "Passo 1 · fundo e animação";
export const SUB = "Texto, prancheta e carimbo FREE nos mesmos tempos. Muda o fundo e o que acontece em volta da casa, da trena e da prancheta.";
export const START = "/* ===== CENA 4 ===== */";
export const END = "/* ===== fim da cena 4 ===== */";
export const ATUAL = { name: "Como está hoje", desc: "Fundo claro com grade, casa em traço, trena, prancheta e carimbo." };

export const COMMON = fn(() => {
  const sv2 = $("#sv2"), d2 = mk("defs", {}, sv2);
  const pt = mk("pattern", { id: "tk2", width: 20, height: 26, patternUnits: "userSpaceOnUse" }, d2);
  mk("rect", { width: 20, height: 26, fill: "#e3b04b" }, pt); mk("rect", { x: 0, y: 0, width: 3, height: 11, fill: "#18211e" }, pt);
  S("#gr2", { opacity: 0 });
  const bg2 = document.createElementNS(NS, "svg"); bg2.setAttribute("class", "lay"); $("#s2").insertBefore(bg2, $("#cam2"));
  const top2 = document.createElementNS(NS, "svg"); top2.setAttribute("class", "lay"); $("#cam2").appendChild(top2);
  let r2 = 2027; const R = () => (r2 = (r2 * 16807) % 2147483647) / 2147483647;
  const puff2 = (x, y, t, n, sp, col) => { for (let i = 0; i < n; i++) {
    const c = mk("circle", { cx: x, cy: y, r: 4, fill: col || (i % 3 ? "#d8cfc0" : "#bfb5a5") }, sv2);
    const a = -Math.PI * (.08 + R() * .84), d = sp * (.5 + R() * .7); S(c, { opacity: 0 });
    tl.fromTo(c, { attr: { cx: x, cy: y, r: 4 + R() * 6 }, opacity: .9 }, { attr: { cx: x + Math.cos(a) * d * 1.4, cy: y + Math.sin(a) * d * .7, r: 14 + R() * 16 }, opacity: 0, duration: .7 + R() * .3, ease: "power2.out", immediateRender: false }, t + R() * .05); } };
  const HL = ["M260 760 L540 560 L820 760", "M300 740 L300 1060 L780 1060 L780 740", "M500 1060 L500 940 L580 940 L580 1060", "M360 820 h100 v90 h-100 Z", "M620 820 h100 v90 h-100 Z"];
  const houseLine = (col, times, durs) => HL.map((dd, i) => { const p = mk("path", { d: dd, fill: "none", stroke: col, "stroke-width": 8, "stroke-linecap": "round", "stroke-linejoin": "round", pathLength: 1, "stroke-dasharray": 1, "stroke-dashoffset": 1 }, sv2);
    draw(p, times ? times[i] : 14.85 + i * .14, durs ? durs[i] : .55); return p; });
  // trena: corpo entra, fita estica com o carretel girando e o balão conta 0 → 40 ft
  const tapeM = (x0, y, len, tIn, tExt) => {
    const tape = mk("rect", { x: x0, y: y - 13, width: 0, height: 26, fill: "url(#tk2)" }, sv2);
    const hook = mk("rect", { x: x0, y: y - 21, width: 10, height: 42, rx: 3, fill: "#1f302b" }, sv2);
    const tb = mk("g", {}, sv2);
    mk("rect", { x: x0 - 106, y: y - 53, width: 110, height: 106, rx: 24, fill: "#a45a2a" }, tb);
    const spin = mk("g", {}, tb);
    mk("circle", { cx: x0 - 51, cy: y, r: 26, fill: "#f3f4f1" }, spin); mk("rect", { x: x0 - 53, y: y - 24, width: 4, height: 16, fill: "#1f302b" }, spin);
    mk("circle", { cx: x0 - 51, cy: y, r: 8, fill: "#1f302b" }, tb);
    S(tb, { attr: { transform: "translate(-460 0)" } }); TR(tb, "translate(-460 0)", "translate(0 0)", .5, "back.out(1.4)", tIn);
    S(spin, { attr: { transform: "rotate(0 " + (x0 - 51) + " " + y + ")" } });
    TR(spin, "rotate(0 " + (x0 - 51) + " " + y + ")", "rotate(-900 " + (x0 - 51) + " " + y + ")", .7, "power2.out", tExt);
    tl.fromTo(tape, { attr: { width: 0 } }, { attr: { width: len }, duration: .7, ease: "power2.out", immediateRender: false }, tExt);
    tl.fromTo(hook, { attr: { x: x0 } }, { attr: { x: x0 + len }, duration: .7, ease: "power2.out", immediateRender: false }, tExt);
    S(hook, { opacity: 0 }); tl.set(hook, { opacity: 1 }, tExt);
    const bub = mk("g", {}, sv2);
    mk("rect", { x: -82, y: -122, width: 164, height: 76, rx: 20, fill: "#1f302b" }, bub);
    mk("polygon", { points: "-12,-48 0,-32 12,-48", fill: "#1f302b" }, bub);
    ["0 ft", "10 ft", "20 ft", "30 ft", "40 ft"].forEach((s, k) => { const tx = mk("text", { x: 0, y: -70, "text-anchor": "middle", fill: "#f3f4f1", "font-family": "Archivo", "font-weight": 800, "font-size": 40 }, bub); tx.textContent = s;
      S(tx, { opacity: 0 }); tl.set(tx, { opacity: 1 }, tExt + k * .13); if (k < 4) tl.set(tx, { opacity: 0 }, tExt + (k + 1) * .13); });
    S(bub, { attr: { transform: "translate(" + x0 + " " + (y - 14) + ") scale(0)" } });
    TR(bub, "translate(" + x0 + " " + (y - 14) + ") scale(0)", "translate(" + x0 + " " + (y - 14) + ") scale(1)", .18, "back.out(2)", tExt);
    TR(bub, "translate(" + x0 + " " + (y - 14) + ") scale(1)", "translate(" + (x0 + len) + " " + (y - 14) + ") scale(1)", .7, "power2.out", tExt + .02);
    return { tb: tb, tape: tape, hook: hook, bub: bub };
  };
  // texto, prancheta, checks e carimbo (iguais em todas)
  sl("#a2", 14.85); sl("#b2", 16.25); sl("#c2", 17.95); kPill("#f2", 18.55);
  S("#cb2", { y: 800, rotation: 8 });
  tl.fromTo("#cb2", { y: 800, rotation: 8 }, { y: 0, rotation: -2, duration: .55, ease: "back.out(1.3)", immediateRender: false }, 17.2);
  document.querySelectorAll("#cb2 .ck").forEach(c => S(c, { attr: { "stroke-dasharray": 1 } }));
  document.querySelectorAll("#cb2 .ck").forEach((c, i) => draw(c, 17.6 + i * .3, .22, 1, "power2.out"));
  slam("#st2", 18.55, -12, "#cam2");
  tl.fromTo("#ov2", { opacity: 0 }, { opacity: 1, duration: .32, ease: "power1.in", immediateRender: false }, 19.72);
  // lápis que marca os checks (posição dos quadradinhos na prancheta)
  const pencil = () => { const g = mk("g", {}, top2);
    mk("polygon", { points: "0,0 10,-26 26,-14", fill: "#f1d3a6" }, g); mk("polygon", { points: "0,0 4,-10 10,-6", fill: "#18211e" }, g);
    mk("polygon", { points: "10,-26 26,-14 120,-140 104,-152", fill: "#e3b04b" }, g); mk("polygon", { points: "104,-152 120,-140 132,-156 116,-168", fill: "#c8743e" }, g);
    const pts = [[332, 1406], [334, 1514], [336, 1622]], T = (a, b, d, t) => TR(g, "translate(" + a[0] + " " + a[1] + ")", "translate(" + b[0] + " " + b[1] + ")", d, "power2.inOut", t);
    S(g, { attr: { transform: "translate(1200 1500)" } });
    T([1200, 1500], pts[0], .35, 17.25);
    pts.forEach((p, i) => { T(p, [p[0] + 26, p[1] - 22], .2, 17.6 + i * .3); if (i < 2) T([p[0] + 26, p[1] - 22], pts[i + 1], .1, 17.8 + i * .3); });
    T([pts[2][0] + 26, pts[2][1] - 22], [1250, 1300], .3, 18.35);
    return g; };
});

export const OPTIONS = {
  A: {
    name: "Terreno com estacas",
    desc: "Dia claro com sol e nuvens; o chão vira terreno de obra. Estacas com bandeirinha caem nos cantos da casa com poeira, a linha de marcação estica entre elas e as bandeiras balançam. A trena conta de 0 a 40 ft e um lápis marca os checks.",
    code: fn(() => {
      const g1 = mk("linearGradient", { id: "skyA2", x1: 0, y1: 0, x2: 0, y2: 1 }, d2);
      mk("stop", { offset: 0, "stop-color": "#b9d8e4" }, g1); mk("stop", { offset: 1, "stop-color": "#eef3ef" }, g1);
      mk("rect", { x: 0, y: 0, width: 1080, height: 1090, fill: "url(#skyA2)" }, bg2);
      mk("circle", { cx: 900, cy: 520, r: 110, fill: "#f4cf86", opacity: .3 }, bg2); mk("circle", { cx: 900, cy: 520, r: 62, fill: "#f4cf86" }, bg2);
      for (let i = 0; i < 4; i++) { const c = mk("g", { opacity: .85 }, bg2), y = 480 + i * 120, x0 = -300 + i * 330, s = .7 + (i % 2) * .4;
        [[0, 0, 46], [44, -16, 38], [84, 2, 40], [-38, 8, 32]].forEach(p => mk("circle", { cx: p[0] * s, cy: y + p[1] * s, r: p[2] * s, fill: "#fff" }, c));
        TR(c, "translate(" + x0 + " 0)", "translate(" + (x0 + 260) + " 0)", 5.45, "none", 14.6); }
      mk("rect", { x: 0, y: 1080, width: 1080, height: 840, fill: "#d6bb90" }, bg2);
      for (let i = 0; i < 90; i++) mk("circle", { cx: R() * 1080, cy: 1090 + R() * 820, r: 2 + R() * 4, fill: R() < .5 ? "#c4a678" : "#e2cba4" }, bg2);
      for (let x = 10; x < 1080; x += 38) mk("path", { d: "M" + x + " 1084 l6 -18 l4 18 l6 -14 l4 14", fill: "none", stroke: "#7f9a5a", "stroke-width": 3 }, bg2);
      houseLine("#2e4a40");
      // estacas com bandeirinha
      const stk = [[300, 1080, 14.75], [780, 1080, 14.9], [540, 1080, 15.05]];
      stk.forEach(([x, y, t]) => { const g = mk("g", {}, sv2), fl = mk("g", {}, g);
        mk("rect", { x: x - 6, y: y - 120, width: 12, height: 130, rx: 3, fill: "#a8794e" }, g);
        mk("polygon", { points: (x + 6) + "," + (y - 118) + " " + (x + 56) + "," + (y - 104) + " " + (x + 6) + "," + (y - 88), fill: "#e0702e" }, fl);
        S(g, { attr: { transform: "translate(0 -700)" } }); TR(g, "translate(0 -700)", "translate(0 0)", .42, "bounce.out", t);
        puff2(x, y, t + .2, 7, 60);
        S(fl, { attr: { transform: "rotate(0 " + (x + 6) + " " + (y - 104) + ")" } });
        TR(fl, "rotate(-10 " + (x + 6) + " " + (y - 104) + ")", "rotate(10 " + (x + 6) + " " + (y - 104) + ")", .22, "sine.inOut", t + .5, { yoyo: true, repeat: 17 }); });
      const line = mk("path", { d: "M300 990 L540 990 L780 990", fill: "none", stroke: "#e0702e", "stroke-width": 4, pathLength: 1, "stroke-dasharray": 1, "stroke-dashoffset": 1 }, sv2);
      draw(line, 15.35, .35, 1, "power3.out");
      tl.fromTo(line, { attr: { d: "M300 990 L540 1004 L780 990" } }, { attr: { d: "M300 990 L540 990 L780 990" }, duration: .4, ease: "elastic.out(1.2,.3)", immediateRender: false }, 15.7);
      tapeM(296, 1099, 500, 15.7, 16.3);
      pencil();
    }),
  },
  B: {
    name: "Planta azul",
    desc: "Fundo azul de planta com grade deslizando; a casa se desenha em branco seguida por uma mira de CAD que pula de canto em canto com um anel. Cotas crescem com setas e medidas. A trena conta 0 → 40 ft.",
    code: fn(() => {
      S(["#a2", "#b2", "#c2"], { color: "#f3f4f1" });
      mk("rect", { x: 0, y: 0, width: 1080, height: 1920, fill: "#16324a" }, bg2);
      const grid = mk("g", {}, bg2);
      for (let x = -120; x < 1200; x += 60) mk("line", { x1: x, y1: -120, x2: x, y2: 2040, stroke: "#7fb0d6", "stroke-width": x % 240 ? 1 : 2.5, opacity: .25 }, grid);
      for (let y = -120; y < 2040; y += 60) mk("line", { x1: -120, y1: y, x2: 1200, y2: y, stroke: "#7fb0d6", "stroke-width": y % 240 ? 1 : 2.5, opacity: .25 }, grid);
      S(grid, { attr: { transform: "translate(0 0)" } }); TR(grid, "translate(0 0)", "translate(60 -120)", 5.45, "none", 14.6);
      houseLine("#e8f3fb");
      // mira de CAD
      const cr = mk("g", {}, sv2);
      mk("path", { d: "M-40 0 h80 M0 -40 v80", stroke: "#e3b04b", "stroke-width": 3 }, cr); mk("rect", { x: -9, y: -9, width: 18, height: 18, fill: "none", stroke: "#e3b04b", "stroke-width": 3 }, cr);
      const corners = [[300, 1060], [300, 740], [540, 560], [780, 740], [780, 1060], [540, 1060]];
      S(cr, { attr: { transform: "translate(300 1060)" }, opacity: 0 }); tl.set(cr, { opacity: 1 }, 14.8); tl.set(cr, { opacity: 0 }, 16.1);
      corners.forEach((p, i) => { if (i) TR(cr, "translate(" + corners[i - 1][0] + " " + corners[i - 1][1] + ")", "translate(" + p[0] + " " + p[1] + ")", .16, "power3.inOut", 14.85 + i * .2);
        const rg = mk("circle", { cx: p[0], cy: p[1], r: 6, fill: "none", stroke: "#e3b04b", "stroke-width": 3 }, sv2); S(rg, { opacity: 0 });
        tl.fromTo(rg, { attr: { r: 6 }, opacity: 1 }, { attr: { r: 40 }, opacity: 0, duration: .35, ease: "power2.out", immediateRender: false }, 15.0 + i * .2); });
      // cotas
      const dim = (d, t, lab, lx, ly) => { const p = mk("path", { d: d, fill: "none", stroke: "#cfe3f2", "stroke-width": 3, pathLength: 1, "stroke-dasharray": 1, "stroke-dashoffset": 1 }, sv2); draw(p, t, .4, 1, "power2.out");
        const tx = mk("text", { x: lx, y: ly, "text-anchor": "middle", fill: "#cfe3f2", "font-family": "Archivo", "font-weight": 800, "font-size": 32 }, sv2); tx.textContent = lab;
        S(tx, { opacity: 0, y: 14 }); tl.fromTo(tx, { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: .25, ease: "back.out(2)", immediateRender: false }, t + .3); };
      dim("M870 560 v500 M856 560 h28 M856 1060 h28 M860 580 l10 -20 l10 20 M860 1040 l10 20 l10 -20", 15.6, "18'", 920, 820);
      dim("M300 520 h480 M300 506 v28 M780 506 v28", 15.45, "34' 0\"", 540, 500);
      tapeM(296, 1099, 500, 15.7, 16.3);
      pencil();
    }),
  },
  C: {
    name: "Mesa do orçamento",
    desc: "Vista de cima de uma mesa de madeira: uma folha de planta desliza, um lápis desenha a casa nela, a caneca solta vapor. A trena conta 0 → 40 ft e um carimbo de mão desce e bate o FREE.",
    code: fn(() => {
      S(["#a2", "#b2", "#c2"], { color: "#ffffff", textShadow: "0 4px 14px rgba(0,0,0,.45)" });
      for (let i = 0; i < 13; i++) { mk("rect", { x: 0, y: i * 150, width: 1080, height: 150, fill: i % 2 ? "#8b5a36" : "#966240" }, bg2); mk("line", { x1: 0, y1: i * 150, x2: 1080, y2: i * 150, stroke: "#6e4428", "stroke-width": 3 }, bg2);
        for (let k = 0; k < 3; k++) { const y = i * 150 + 30 + k * 40; mk("path", { d: "M0 " + y + " C 300 " + (y - 12) + ", 600 " + (y + 14) + ", 1080 " + (y - 6), fill: "none", stroke: "#7a4c2e", "stroke-width": 2, opacity: .5 }, bg2); } }
      // folha
      const sheet = mk("g", {}, bg2);
      mk("rect", { x: 186, y: 490, width: 720, height: 660, fill: "rgba(0,0,0,.25)", transform: "translate(10 14)" }, sheet);
      mk("rect", { x: 180, y: 480, width: 720, height: 660, fill: "#f4f1e8" }, sheet);
      for (let x = 210; x < 900; x += 40) mk("line", { x1: x, y1: 480, x2: x, y2: 1140, stroke: "#9cc0dc", "stroke-width": 1, opacity: .5 }, sheet);
      for (let y = 510; y < 1140; y += 40) mk("line", { x1: 180, y1: y, x2: 900, y2: y, stroke: "#9cc0dc", "stroke-width": 1, opacity: .5 }, sheet);
      S(sheet, { attr: { transform: "translate(0 1400) rotate(8 540 810)" } });
      TR(sheet, "translate(0 1400) rotate(8 540 810)", "translate(0 0) rotate(-2 540 810)", .5, "power3.out", 14.6);
      // caneca com vapor
      const mug = mk("g", {}, bg2);
      mk("circle", { cx: 990, cy: 420, r: 80, fill: "#e9e4d8" }, mug); mk("circle", { cx: 990, cy: 420, r: 62, fill: "#4a2c1a" }, mug);
      mk("rect", { x: 1060, y: 404, width: 50, height: 32, rx: 14, fill: "#e9e4d8" }, mug);
      for (let k = 0; k < 3; k++) { const p = mk("path", { d: "M" + (970 + k * 20) + " 400 c -14 -30, 14 -50, 0 -80 c -14 -30, 14 -50, 0 -80", fill: "none", stroke: "#fff", "stroke-width": 6, "stroke-linecap": "round", opacity: 0 }, bg2);
        for (let t0 = 14.6 + k * .4; t0 < 19.8; t0 += 1.2) tl.fromTo(p, { y: 0, opacity: 0 }, { y: -90, opacity: .55, duration: .6, ease: "sine.out", immediateRender: false }, t0), tl.fromTo(p, { opacity: .55 }, { opacity: 0, duration: .5, immediateRender: false }, t0 + .6); }
      // lápis desenha a casa
      const ord = [15.0, 15.3, 15.75, 15.95, 16.05], du = [.3, .45, .2, .12, .12];
      houseLine("#2e4a40", ord, du);
      const pn = mk("g", {}, top2);
      mk("polygon", { points: "0,0 10,-26 26,-14", fill: "#f1d3a6" }, pn); mk("polygon", { points: "0,0 4,-10 10,-6", fill: "#18211e" }, pn);
      mk("polygon", { points: "10,-26 26,-14 120,-140 104,-152", fill: "#e3b04b" }, pn);
      const path = [[1150, 700, 14.7, .3], [260, 760, 15.0, 0], [540, 560, 15.0, .15], [820, 760, 15.15, .15], [300, 740, 15.3, .05], [300, 1060, 15.35, .13], [780, 1060, 15.48, .17], [780, 740, 15.65, .1], [1150, 600, 15.9, .3]];
      S(pn, { attr: { transform: "translate(1150 700)" } });
      path.forEach((p, i) => { if (i) TR(pn, "translate(" + path[i - 1][0] + " " + path[i - 1][1] + ")", "translate(" + p[0] + " " + p[1] + ")", p[3] || .01, "none", p[2]); });
      tapeM(296, 1099, 500, 15.7, 16.3);
      pencil();
      // carimbo de mão
      const hs = mk("g", {}, top2);
      mk("rect", { x: -170, y: -30, width: 340, height: 60, rx: 10, fill: "#5b625e" }, hs); mk("rect", { x: -40, y: -150, width: 80, height: 130, rx: 12, fill: "#8b4a20" }, hs);
      mk("circle", { cx: 0, cy: -170, r: 46, fill: "#a45a2a" }, hs);
      S(hs, { attr: { transform: "translate(740 900) rotate(-12)" }, opacity: 0 });
      tl.set(hs, { opacity: 1 }, 18.2);
      TR(hs, "translate(740 900) rotate(-12)", "translate(740 1760) rotate(-12)", .33, "power3.in", 18.22);
      TR(hs, "translate(740 1760) rotate(-12)", "translate(900 700) rotate(-30)", .4, "power2.in", 18.68);
      tl.set(hs, { opacity: 0 }, 19.1);
    }),
  },
  D: {
    name: "Caminhonete da Lima chega",
    desc: "Rua de dia com morros ao fundo; uma caminhonete cedar com LIMA na porta chega, freia com poeira e balança. A trena sai de trás dela e conta 0 → 40 ft; um lápis marca os checks.",
    code: fn(() => {
      const g1 = mk("linearGradient", { id: "skyD2", x1: 0, y1: 0, x2: 0, y2: 1 }, d2);
      mk("stop", { offset: 0, "stop-color": "#c3dde6" }, g1); mk("stop", { offset: 1, "stop-color": "#f0f3ee" }, g1);
      mk("rect", { x: 0, y: 0, width: 1080, height: 1090, fill: "url(#skyD2)" }, bg2);
      mk("path", { d: "M0 1090 L0 900 L140 820 L300 900 L460 800 L640 890 L820 790 L1000 880 L1080 850 L1080 1090 Z", fill: "#b7c9bd" }, bg2);
      mk("path", { d: "M0 1090 L0 960 L200 920 L420 970 L640 930 L860 980 L1080 940 L1080 1090 Z", fill: "#9fb6a6" }, bg2);
      mk("rect", { x: 0, y: 1080, width: 1080, height: 110, fill: "#4a4f4c" }, bg2);
      for (let x = 0; x < 1080; x += 90) mk("rect", { x: x, y: 1130, width: 50, height: 8, fill: "#e3b04b" }, bg2);
      mk("rect", { x: 0, y: 1190, width: 1080, height: 730, fill: "#6f9a5a" }, bg2);
      houseLine("#2e4a40");
      // caminhonete
      const tk = mk("g", {}, sv2);
      mk("rect", { x: 10, y: 990, width: 190, height: 70, rx: 8, fill: "#a45a2a" }, tk);
      mk("path", { d: "M200 1060 V958 Q200 946 212 946 H262 Q276 946 284 960 L304 1004 V1060 Z", fill: "#a45a2a" }, tk);
      mk("path", { d: "M222 960 H262 L282 1002 H222 Z", fill: "#cfe3ea" }, tk);
      mk("rect", { x: 4, y: 1046, width: 306, height: 16, rx: 6, fill: "#1f302b" }, tk);
      const lt = mk("text", { x: 104, y: 1038, "text-anchor": "middle", fill: "#f3f4f1", "font-family": "Archivo", "font-weight": 800, "font-size": 34, "letter-spacing": 4 }, tk); lt.textContent = "LIMA";
      const wheels = [70, 250].map(cx => { const w = mk("g", {}, tk); mk("circle", { cx: cx, cy: 1068, r: 28, fill: "#18211e" }, w); mk("circle", { cx: cx, cy: 1068, r: 11, fill: "#9aa09c" }, w);
        mk("rect", { x: cx - 2, y: 1044, width: 4, height: 48, fill: "#5b625e" }, w); return [w, cx]; });
      S(tk, { attr: { transform: "translate(-560 0)" } });
      TR(tk, "translate(-560 0)", "translate(0 0)", .6, "power3.out", 14.65);
      wheels.forEach(([w, cx]) => { S(w, { attr: { transform: "rotate(0 " + cx + " 1068)" } }); TR(w, "rotate(0 " + cx + " 1068)", "rotate(900 " + cx + " 1068)", .6, "power3.out", 14.65); });
      TR(tk, "translate(0 0)", "translate(0 -10)", .1, "power2.out", 15.25, { yoyo: true, repeat: 3 });
      puff2(20, 1080, 15.1, 10, 90); puff2(250, 1090, 15.2, 6, 60);
      tapeM(400, 1099, 380, 15.7, 16.3);
      pencil();
    }),
  },
};

export const LOOPS = [
  { label: "passo 1 inteiro", from: 13.27, to: 18.4 },
  { label: "casa e trena", from: 13.27, to: 15.8 },
  { label: "prancheta e FREE", from: 15.6, to: 18.4 },
];

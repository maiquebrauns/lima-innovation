// /comparar · cena 5, passo 2 (código 20,05–26,35; real ÷1,1): fundo novo + cena mais animada.
// Marcos da fala (take05, código 20,1): "tears off the old" ≈20,2–21,85 · "builds it new" ≈21,98–22,93 · "made for" ≈23,2 · "Colorado weather" ≈24,35–25,6.
const fn = f => { const s = f.toString(); return s.slice(s.indexOf("{") + 1, s.lastIndexOf("}")); };

export const PREFIXO = "passo2";
export const TITULO = "Passo 2 · fundo e animação";
export const SUB = "Textos e fotos da obra nos mesmos tempos da fala. Muda o fundo e como as fotos, a neve e o sol se mexem.";
export const START = "/* ===== CENA 5 ===== */";
export const END = "/* ===== fim da cena 5 ===== */";
export const ATUAL = { name: "Como está hoje", desc: "Fundo verde com grade; três polaroids entram e a neve ricocheteia na última." };

export const COMMON = fn(() => {
  S("#gr3", { opacity: 0 });
  const bg3 = document.createElementNS(NS, "svg"); bg3.setAttribute("class", "lay"); $("#s3").insertBefore(bg3, $("#cam3"));
  const top3 = document.createElementNS(NS, "svg"); top3.setAttribute("class", "lay"); $("#cam3").appendChild(top3);
  const d3 = mk("defs", {}, bg3);
  let r3 = 6151; const R = () => (r3 = (r3 * 16807) % 2147483647) / 2147483647;
  // texto (igual em todas)
  sl("#a3", 20.2); sl("#b3", 21.95); kPill("#n3", 22.25);
  kRise(H("#c3"), 23.2, { st: .03 });
  kRise(H("#d3"), 24.35, { st: .025 });
  // sol, brilho na foto final e saída (iguais)
  const rays = $("#rays3");
  for (let i = 0; i < 12; i++) mk("rect", { x: -6, y: -96, width: 12, height: 34, rx: 6, fill: "#e9b45f", transform: "rotate(" + (i * 30) + ")" }, rays);
  pop("#sun3", 24.85, .45);
  S(rays, { attr: { transform: "rotate(0)" } }); TR(rays, "rotate(0)", "rotate(75)", 1.4, "none", 24.85);
  S("#sh3", { x: -260, opacity: 0 });
  tl.fromTo("#sh3", { x: -260, opacity: 1 }, { x: 640, opacity: 1, duration: .5, ease: "power2.inOut", immediateRender: false }, 25.0);
  tl.fromTo("#wp3", { scaleX: 0 }, { scaleX: 1, duration: .45, ease: "power3.in", immediateRender: false }, 25.88);
  // estrelinha de impacto
  const star = (x, y, t, col) => { for (let i = 0; i < 7; i++) { const a = (i * 51 + 8) * Math.PI / 180, l = mk("line", { stroke: col || "#e3b04b", "stroke-width": 5, "stroke-linecap": "round" }, top3); S(l, { opacity: 0 });
    tl.fromTo(l, { attr: { x1: x + Math.cos(a) * 8, y1: y + Math.sin(a) * 8, x2: x + Math.cos(a) * 12, y2: y + Math.sin(a) * 12 }, opacity: 1 }, { attr: { x1: x + Math.cos(a) * 36, y1: y + Math.sin(a) * 36, x2: x + Math.cos(a) * 58, y2: y + Math.sin(a) * 58 }, opacity: 0, duration: .3, ease: "power2.out", immediateRender: false }, t); } };
  // neve que bate na foto final e ricocheteia
  const snowHit = (t, n, wind) => { for (let i = 0; i < n; i++) { const sz = 12 + R() * 14, x = 260 + R() * 520, hy = 560 + R() * 260, side = R() < .5 ? -1 : 1, t0 = t + i * (.6 / n);
    const f = mk("circle", { cx: x - (wind || 0), cy: -40, r: sz / 2, fill: "#fff" }, top3); S(f, { opacity: 0 });
    tl.fromTo(f, { attr: { cx: x - (wind || 0), cy: -40 }, opacity: 0 }, { attr: { cx: x, cy: hy }, opacity: 1, duration: .45, ease: "power1.in", immediateRender: false }, t0);
    tl.fromTo(f, { attr: { cx: x, cy: hy }, opacity: 1 }, { attr: { cx: x + side * (160 + R() * 200), cy: hy - 120 - R() * 120 }, opacity: 0, duration: .55, ease: "power2.out", immediateRender: false }, t0 + .45); } };
  const P = ["#p31", "#p32", "#p33"];
});

export const OPTIONS = {
  A: {
    name: "Tapume de obra",
    desc: "Fundo de tapume de compensado com parafusos e faixa zebrada; as fotos ficam presas com fita. No tear-off um pé de cabra arranca a foto e voam pedaços de siding velho; no \"build it new\" a pistola de pregos solta faíscas nos cantos. Neve com vento e sol.",
    code: fn(() => {
      S(["#a3", "#b3", "#c3"], { color: "#18211e" });
      for (let c = 0; c < 3; c++) for (let r = 0; r < 4; r++) { const x = c * 360, y = r * 480;
        mk("rect", { x: x, y: y, width: 360, height: 480, fill: (c + r) % 2 ? "#d8b98c" : "#ceae80", stroke: "#a8875c", "stroke-width": 4 }, bg3);
        for (let k = 0; k < 5; k++) { const gy = y + 50 + k * 90; mk("path", { d: "M" + x + " " + gy + " C " + (x + 120) + " " + (gy - 16) + ", " + (x + 240) + " " + (gy + 18) + ", " + (x + 360) + " " + (gy - 4), fill: "none", stroke: "#b8976a", "stroke-width": 2, opacity: .6 }, bg3); }
        [[16, 16], [344, 16], [16, 464], [344, 464]].forEach(p => mk("circle", { cx: x + p[0], cy: y + p[1], r: 5, fill: "#8a7354" }, bg3)); }
      const zb = mk("g", {}, bg3); mk("rect", { x: 0, y: 1840, width: 1080, height: 80, fill: "#e3b04b" }, zb);
      for (let x = -40; x < 1120; x += 64) mk("polygon", { points: x + ",1840 " + (x + 32) + ",1840 " + (x - 8) + ",1920 " + (x - 40) + ",1920", fill: "#18211e" }, zb);
      // fita prendendo cada foto
      P.forEach((p, i) => { const t = document.createElement("div"); Object.assign(t.style, { position: "absolute", left: "220px", top: "-22px", width: "140px", height: "44px", background: "rgba(240,232,210,.85)", transform: "rotate(" + (i % 2 ? 4 : -5) + "deg)" }); $(p).appendChild(t); });
      S("#p31", { x: -1150, rotation: -25 }); S("#p32", { x: 1150, rotation: 22 }); S("#p33", { y: 1500, rotation: 10 });
      tl.fromTo("#p31", { x: -1150, rotation: -25 }, { x: 0, rotation: -5, duration: .55, ease: "back.out(1.4)", immediateRender: false }, 20.3);
      tl.fromTo("#p32", { x: 1150, rotation: 22 }, { x: 0, rotation: 4, duration: .5, ease: "back.out(1.4)", immediateRender: false }, 21.95);
      tl.fromTo("#p33", { y: 1500, rotation: 10 }, { y: 0, rotation: -2, duration: .5, ease: "back.out(1.4)", immediateRender: false }, 22.5);
      // pé de cabra arranca, pedaços voam
      const bar = mk("g", {}, top3);
      mk("path", { d: "M0 0 L0 -260 q0 -40 -36 -46", fill: "none", stroke: "#5b625e", "stroke-width": 18, "stroke-linecap": "round" }, bar);
      mk("path", { d: "M0 0 l-30 18", stroke: "#5b625e", "stroke-width": 18, "stroke-linecap": "round" }, bar);
      S(bar, { attr: { transform: "translate(900 1260) rotate(30)" }, opacity: 0 }); tl.set(bar, { opacity: 1 }, 20.85);
      TR(bar, "translate(900 1260) rotate(30)", "translate(830 1060) rotate(-10)", .25, "power3.out", 20.85);
      TR(bar, "translate(830 1060) rotate(-10)", "translate(830 1060) rotate(28)", .14, "power3.in", 21.15, { yoyo: true, repeat: 3 });
      TR(bar, "translate(830 1060) rotate(-10)", "translate(1200 1400) rotate(40)", .3, "power2.in", 21.75);
      [21.29, 21.57].forEach(t => { tl.fromTo("#p31", { rotation: -5 }, { rotation: -8, duration: .07, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, t);
        for (let k = 0; k < 6; k++) { const ch = mk("rect", { x: -26, y: -8, width: 52 + R() * 30, height: 16, fill: k % 2 ? "#9a9c97" : "#858782", stroke: "#6f716c", "stroke-width": 2 }, top3);
          const x0 = 700 + R() * 120, y0 = 900 + R() * 200, x1 = x0 + 120 + R() * 260, y1 = y0 + 500 + R() * 400, r1 = R() * 600 - 300;
          S(ch, { attr: { transform: "translate(" + x0 + " " + y0 + ") rotate(0)" }, opacity: 0 }); tl.set(ch, { opacity: 1 }, t);
          TR(ch, "translate(" + x0 + " " + y0 + ") rotate(0)", "translate(" + (x0 + (x1 - x0) * .4) + " " + (y0 - 160) + ") rotate(" + r1 * .4 + ")", .2, "power2.out", t);
          TR(ch, "translate(" + (x0 + (x1 - x0) * .4) + " " + (y0 - 160) + ") rotate(" + r1 * .4 + ")", "translate(" + x1 + " " + y1 + ") rotate(" + r1 + ")", .45, "power2.in", t + .2); tl.set(ch, { opacity: 0 }, t + .66); } });
      // pistola de pregos nos cantos
      [[300, 520, 22.95], [800, 500, 23.07], [290, 1110, 23.19], [810, 1100, 23.31]].forEach(([x, y, t]) => { star(x, y, t); const n = mk("circle", { cx: x, cy: y, r: 7, fill: "#e9e4d8", stroke: "#5b625e", "stroke-width": 3 }, top3); S(n, { opacity: 0 }); tl.set(n, { opacity: 1 }, t); });
      snowHit(24.3, 18, 260);
      tl.fromTo("#p33", { scale: 1 }, { scale: 1.04, duration: .14, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, 25.0);
    }),
  },
  B: {
    name: "Antes e depois com slider",
    desc: "Obra à noite com refletores que varrem o fundo; as três fotos ficam no mesmo quadro e uma barra de \"antes e depois\" passa revelando a próxima. Nevasca atravessa a tela, o sol abre com raios gigantes e um escudo com check carimba a foto.",
    code: fn(() => {
      const lg = mk("radialGradient", { id: "spot3" }, d3); mk("stop", { offset: 0, "stop-color": "#f3e2b8", "stop-opacity": .35 }, lg); mk("stop", { offset: 1, "stop-color": "#f3e2b8", "stop-opacity": 0 }, lg);
      mk("rect", { x: 0, y: 0, width: 1080, height: 1920, fill: "#15231e" }, bg3);
      const beams = [[120, 1920, -14], [960, 1920, 14]].map(([x, y, a]) => { const g = mk("g", {}, bg3);
        mk("polygon", { points: x + "," + y + " " + (x - 260) + ",0 " + (x + 260) + ",0", fill: "url(#spot3)" }, g);
        mk("rect", { x: x - 40, y: y - 40, width: 80, height: 50, rx: 8, fill: "#3a4540" }, g);
        S(g, { attr: { transform: "rotate(" + a + " " + x + " " + y + ")" } });
        TR(g, "rotate(" + a + " " + x + " " + y + ")", "rotate(" + (-a) + " " + x + " " + y + ")", 1.6, "sine.inOut", 20.05, { yoyo: true, repeat: 3 }); return g; });
      for (let i = 0; i < 26; i++) { const c = mk("circle", { cx: R() * 1080, cy: R() * 1920, r: 2 + R() * 3, fill: "#d9cfb8", opacity: .35 }, bg3);
        TR(c, "translate(0 0)", "translate(" + (60 + R() * 80) + " " + (-120 - R() * 160) + ")", 6.3, "none", 20.05); }
      // as três fotos no mesmo lugar, reveladas por um slider
      S(P, { rotation: -2 });
      S("#p31", { x: -1150, rotation: -20 });
      tl.fromTo("#p31", { x: -1150, rotation: -20 }, { x: 0, rotation: -2, duration: .55, ease: "back.out(1.4)", immediateRender: false }, 20.3);
      const hd = document.createElement("div");
      Object.assign(hd.style, { position: "absolute", left: "250px", top: "470px", width: "8px", height: "650px", marginLeft: "-4px", background: "#fff", boxShadow: "0 0 18px rgba(255,255,255,.7)", transform: "rotate(-2deg)" });
      hd.innerHTML = '<div style="position:absolute;left:-30px;top:295px;width:68px;height:68px;border-radius:50%;background:#a45a2a;border:5px solid #fff;color:#fff;font:900 30px/58px Archivo;text-align:center">&lsaquo;&rsaquo;</div>';
      $("#cam3").appendChild(hd);
      S(hd, { x: 0, opacity: 0 });
      [["#p32", 21.95], ["#p33", 22.55]].forEach(([p, t]) => {
        S(p, { clipPath: "inset(0% 100% 0% 0%)" });
        tl.fromTo(p, { clipPath: "inset(0% 100% 0% 0%)" }, { clipPath: "inset(0% 0% 0% 0%)", duration: .5, ease: "power2.inOut", immediateRender: false }, t);
        tl.set(hd, { opacity: 1 }, t);
        tl.fromTo(hd, { x: 0 }, { x: 580, duration: .5, ease: "power2.inOut", immediateRender: false }, t);
        tl.set(hd, { opacity: 0 }, t + .52); });
      // nevasca e sol com raios
      for (let i = 0; i < 40; i++) { const y0 = R() * 1600, l = mk("line", { x1: 0, y1: 0, x2: 40, y2: 10, stroke: "#fff", "stroke-width": 4, "stroke-linecap": "round", opacity: .8 }, top3); S(l, { opacity: 0 });
        tl.set(l, { opacity: .8 }, 24.3); tl.set(l, { opacity: 0 }, 24.9);
        TR(l, "translate(-120 " + y0 + ")", "translate(1200 " + (y0 + 260) + ")", .45 + R() * .2, "none", 24.3 + R() * .2); }
      snowHit(24.35, 10, 300);
      const big = mk("g", {}, bg3);
      for (let i = 0; i < 16; i++) mk("polygon", { points: "540,800 " + (540 + Math.cos(i * Math.PI / 8 - .08) * 1400) + "," + (800 + Math.sin(i * Math.PI / 8 - .08) * 1400) + " " + (540 + Math.cos(i * Math.PI / 8 + .08) * 1400) + "," + (800 + Math.sin(i * Math.PI / 8 + .08) * 1400), fill: "#e9b45f", opacity: .18 }, big);
      S(big, { attr: { transform: "rotate(0 540 800)" }, opacity: 0 });
      tl.fromTo(big, { opacity: 0 }, { opacity: 1, duration: .4, immediateRender: false }, 24.85);
      TR(big, "rotate(0 540 800)", "rotate(25 540 800)", 1.5, "none", 24.85);
      const sh = mk("g", {}, top3);
      mk("path", { d: "M0 -60 L50 -40 V0 C50 36 24 56 0 66 C-24 56 -50 36 -50 0 V-40 Z", fill: "#2e4a40", stroke: "#f3f4f1", "stroke-width": 6 }, sh);
      mk("path", { d: "M-20 2 l14 14 l28 -30", fill: "none", stroke: "#e3b04b", "stroke-width": 9, "stroke-linecap": "round", "stroke-linejoin": "round" }, sh);
      S(sh, { attr: { transform: "translate(780 1050) scale(0)" } });
      TR(sh, "translate(780 1050) scale(2.6) rotate(-20)", "translate(780 1050) scale(1) rotate(-8)", .3, "back.out(2)", 25.05);
      tl.set(sh, { attr: { transform: "translate(780 1050) scale(0) rotate(-8)" } }, 0);
      tl.fromTo("#p33", { scale: 1 }, { scale: 1.04, duration: .14, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, 25.0);
    }),
  },
  C: {
    name: "Varal no céu do Colorado",
    desc: "Céu de tempestade com montanhas nevadas embaixo; as fotos caem e ficam penduradas num varal com prendedores, balançando no vento. Em \"Colorado weather\" neva em tudo e depois o céu abre azul com o sol.",
    code: fn(() => {
      S(["#a3", "#b3", "#c3", "#d3"], { textShadow: "0 4px 16px rgba(0,0,0,.55)" });
      const gs = mk("linearGradient", { id: "storm3", x1: 0, y1: 0, x2: 0, y2: 1 }, d3); mk("stop", { offset: 0, "stop-color": "#46525a" }, gs); mk("stop", { offset: 1, "stop-color": "#7d878b" }, gs);
      const gb = mk("linearGradient", { id: "blue3", x1: 0, y1: 0, x2: 0, y2: 1 }, d3); mk("stop", { offset: 0, "stop-color": "#5f9fc4" }, gb); mk("stop", { offset: 1, "stop-color": "#cfe3ea" }, gb);
      mk("rect", { x: 0, y: 0, width: 1080, height: 1920, fill: "url(#storm3)" }, bg3);
      const blue = mk("rect", { x: 0, y: 0, width: 1080, height: 1920, fill: "url(#blue3)" }, bg3);
      S(blue, { opacity: 0 }); tl.fromTo(blue, { opacity: 0 }, { opacity: 1, duration: .6, ease: "power1.inOut", immediateRender: false }, 24.85);
      const cl = mk("g", {}, bg3);
      for (let i = 0; i < 8; i++) mk("ellipse", { cx: i * 160 - 60, cy: 110 + (i % 3) * 60, rx: 190, ry: 90, fill: "#39444a" }, cl);
      S(cl, { attr: { transform: "translate(0 0)" } }); TR(cl, "translate(0 0)", "translate(90 0)", 4.8, "none", 20.05);
      TR(cl, "translate(90 0)", "translate(90 -460)", .7, "power2.in", 24.85);
      mk("path", { d: "M0 1920 L0 1560 L140 1440 L260 1530 L420 1380 L560 1500 L700 1400 L860 1520 L1000 1430 L1080 1480 L1080 1920 Z", fill: "#2b3a36" }, bg3);
      [[420, 1380], [700, 1400], [140, 1440], [1000, 1430]].forEach(p => mk("path", { d: "M" + (p[0] - 50) + " " + (p[1] + 56) + " L" + p[0] + " " + p[1] + " L" + (p[0] + 50) + " " + (p[1] + 56) + " l-18 -10 l-16 12 l-16 -12 Z", fill: "#e7ecea" }, bg3));
      // varal
      const line = mk("path", { d: "M-20 440 Q540 500 1100 440", fill: "none", stroke: "#e9e4d8", "stroke-width": 5 }, bg3);
      P.forEach((p, i) => { const pin = document.createElement("div"); pin.innerHTML = '<div style="position:absolute;left:150px;top:-40px;width:22px;height:62px;border-radius:5px;background:#c8743e"></div><div style="position:absolute;left:400px;top:-40px;width:22px;height:62px;border-radius:5px;background:#c8743e"></div>'; $(p).appendChild(pin); });
      const hang = (p, t, rot) => { S(p, { y: -1300, rotation: 0, transformOrigin: "50% 0%" });
        tl.fromTo(p, { y: -1300 }, { y: 0, duration: .45, ease: "back.out(1.3)", immediateRender: false }, t);
        tl.fromTo(p, { rotation: 0 }, { rotation: rot + 7, duration: .25, ease: "sine.out", immediateRender: false }, t + .4);
        tl.fromTo(p, { rotation: rot + 7 }, { rotation: rot - 3, duration: .35, ease: "sine.inOut", immediateRender: false }, t + .65);
        tl.fromTo(p, { rotation: rot - 3 }, { rotation: rot, duration: .35, ease: "sine.inOut", immediateRender: false }, t + 1.0);
        tl.fromTo(p, { rotation: rot }, { rotation: rot + 2.5, duration: .55, ease: "sine.inOut", yoyo: true, repeat: 3, immediateRender: false }, t + 1.4); };
      hang("#p31", 20.3, -3); hang("#p32", 21.95, 3); hang("#p33", 22.5, -1.5);
      tl.fromTo(line, { attr: { d: "M-20 440 Q540 500 1100 440" } }, { attr: { d: "M-20 440 Q540 540 1100 440" }, duration: .15, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, 20.72);
      // neve em tudo, depois sol
      for (let i = 0; i < 60; i++) { const x = R() * 1080, sz = 6 + R() * 12, f = mk("circle", { cx: 0, cy: 0, r: sz / 2, fill: "#fff", opacity: .9 }, top3), d = 1.2 + R() * .6;
        S(f, { attr: { transform: "translate(" + x + " -40)" }, opacity: 0 }); tl.set(f, { opacity: .9 }, 23.2); tl.fromTo(f, { opacity: .9 }, { opacity: 0, duration: .4, immediateRender: false }, 24.85);
        TR(f, "translate(" + x + " -40)", "translate(" + (x + 120) + " 1960)", d, "none", 23.2 + R() * d, { repeat: 1 }); }
      snowHit(24.3, 10, 120);
      tl.fromTo("#p33", { scale: 1 }, { scale: 1.04, duration: .14, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, 25.0);
    }),
  },
  D: {
    name: "Foto que vira + termômetro",
    desc: "Fundo escuro com trenas nas bordas e serragem flutuando; a foto gira como cartão e vira a próxima etapa (tear-off → barreira → siding novo). Em \"Colorado weather\" um termômetro despenca no frio com neve e sobe no calor com o sol.",
    code: fn(() => {
      mk("rect", { x: 0, y: 0, width: 1080, height: 1920, fill: "#1b2a25" }, bg3);
      const pt = mk("pattern", { id: "tk3", width: 40, height: 40, patternUnits: "userSpaceOnUse" }, d3);
      mk("rect", { width: 40, height: 40, fill: "#e3b04b" }, pt); mk("rect", { x: 0, y: 0, width: 18, height: 3, fill: "#18211e" }, pt); mk("rect", { x: 0, y: 20, width: 10, height: 3, fill: "#18211e" }, pt);
      const tL = mk("rect", { x: 0, y: -80, width: 40, height: 2100, fill: "url(#tk3)", opacity: .8 }, bg3), tRr = mk("rect", { x: 1040, y: -80, width: 40, height: 2100, fill: "url(#tk3)", opacity: .8 }, bg3);
      TR(tL, "translate(0 0)", "translate(0 -80)", 6.3, "none", 20.05); TR(tRr, "translate(0 -80)", "translate(0 0)", 6.3, "none", 20.05);
      for (let i = 0; i < 40; i++) { const c = mk("rect", { x: R() * 1080, y: R() * 1920, width: 4 + R() * 6, height: 2 + R() * 3, fill: "#c8a46e", opacity: .45 }, bg3);
        TR(c, "translate(0 0) rotate(0)", "translate(" + (40 + R() * 100) + " " + (-60 - R() * 140) + ") rotate(" + (R() * 360) + ")", 6.3, "none", 20.05); }
      // a foto vira como cartão
      S(P, { transformPerspective: 1400, rotation: -2 });
      S("#p31", { x: -1150, rotation: -20, rotationY: 0 });
      tl.fromTo("#p31", { x: -1150, rotation: -20 }, { x: 0, rotation: -2, duration: .55, ease: "back.out(1.4)", immediateRender: false }, 20.3);
      const flip = (a, b, t) => { S(b, { rotationY: -90, opacity: 0 });
        tl.fromTo(a, { rotationY: 0 }, { rotationY: 90, duration: .2, ease: "power2.in", immediateRender: false }, t);
        tl.set(a, { opacity: 0 }, t + .2); tl.set(b, { opacity: 1 }, t + .2);
        tl.fromTo(b, { rotationY: -90 }, { rotationY: 0, duration: .28, ease: "back.out(1.8)", immediateRender: false }, t + .2); };
      flip("#p31", "#p32", 21.9); flip("#p32", "#p33", 22.45);
      tl.fromTo("#p33", { scale: 1 }, { scale: 1.06, duration: .12, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, 22.93);
      // termômetro
      const th = mk("g", {}, top3);
      mk("rect", { x: 900, y: 560, width: 56, height: 420, rx: 28, fill: "#f3f4f1" }, th); mk("circle", { cx: 928, cy: 1000, r: 48, fill: "#f3f4f1" }, th);
      const bulb = mk("circle", { cx: 928, cy: 1000, r: 34, fill: "#7fb0d6" }, th);
      const merc = mk("rect", { x: 914, y: 760, width: 28, height: 240, rx: 14, fill: "#7fb0d6" }, th);
      for (let k = 0; k < 7; k++) mk("rect", { x: 960, y: 600 + k * 55, width: 22, height: 4, fill: "#f3f4f1" }, th);
      S(th, { attr: { transform: "translate(300 0)" }, opacity: 0 }); tl.set(th, { opacity: 1 }, 23.15);
      TR(th, "translate(300 0)", "translate(0 0)", .35, "back.out(1.6)", 23.15);
      tl.fromTo(merc, { attr: { y: 760, height: 240 } }, { attr: { y: 930, height: 70 }, duration: .35, ease: "power3.in", immediateRender: false }, 24.35);
      tl.fromTo(merc, { attr: { y: 930, height: 70, fill: "#7fb0d6" } }, { attr: { y: 600, height: 400, fill: "#c8743e" }, duration: .45, ease: "back.out(1.4)", immediateRender: false }, 24.85);
      tl.fromTo(bulb, { attr: { fill: "#7fb0d6" } }, { attr: { fill: "#c8743e" }, duration: .3, immediateRender: false }, 24.85);
      TR(th, "translate(0 0)", "translate(500 0)", .3, "power2.in", 25.7);
      snowHit(24.3, 14, 200);
      tl.fromTo("#p33", { scale: 1 }, { scale: 1.04, duration: .14, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, 25.0);
    }),
  },
};

export const LOOPS = [
  { label: "passo 2 inteiro", from: 18.2, to: 24.0 },
  { label: "fotos da obra", from: 18.2, to: 21.0 },
  { label: "\"Colorado weather\"", from: 20.8, to: 24.0 },
];

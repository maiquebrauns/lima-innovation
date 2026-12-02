// /comparar · passagem passo 1 → passo 2 na mesma mesa de madeira + fotos da obra como folhas de planta.
// Código 19,3–20,05: algo limpa a mesa (folha, trena, prancheta e texto saem; a caneca fica). Código 20,05+: passo 2 na mesma mesa.
// Fala do passo 2 (take05, código 20,1): "tears off the old" ≈20,2 · "builds it new" ≈21,98 · "made for" ≈23,2 · "Colorado weather" ≈24,35.
const fn = f => { const s = f.toString(); return s.slice(s.indexOf("{") + 1, s.lastIndexOf("}")); };

export const PREFIXO = "mesa2";
export const TITULO = "Passo 1 → passo 2 · a mesa é limpa e as plantas entram";
export const SUB = "Mesmo fundo de madeira e a mesma caneca nos dois passos. Muda como a mesa é limpa e o estilo de planta das fotos.";
export const START = "/* ===== CENA 5 ===== */";
export const END = "/* ===== fim da cena 5 ===== */";
export const ATUAL = { name: "Como está hoje", desc: "O passo 1 corta direto para o fundo verde com as polaroids." };

export const COMMON = fn(() => {
  // ---- passo 2 na mesma mesa ----
  S("#gr3", { opacity: 0 });
  const bg3 = document.createElementNS(NS, "svg"); bg3.setAttribute("class", "lay"); $("#s3").insertBefore(bg3, $("#cam3"));
  const top3 = document.createElementNS(NS, "svg"); top3.setAttribute("class", "lay"); $("#cam3").appendChild(top3);
  const ov2 = document.createElementNS(NS, "svg"); ov2.setAttribute("class", "lay"); $("#s2").appendChild(ov2);
  let r3 = 8111; const R = () => (r3 = (r3 * 16807) % 2147483647) / 2147483647;
  for (let i = 0; i < 13; i++) { mk("rect", { x: 0, y: i * 150, width: 1080, height: 150, fill: i % 2 ? "#8b5a36" : "#966240" }, bg3); mk("line", { x1: 0, y1: i * 150, x2: 1080, y2: i * 150, stroke: "#6e4428", "stroke-width": 3 }, bg3);
    for (let k = 0; k < 3; k++) { const y = i * 150 + 30 + k * 40; mk("path", { d: "M0 " + y + " C 300 " + (y - 12) + ", 600 " + (y + 14) + ", 1080 " + (y - 6), fill: "none", stroke: "#7a4c2e", "stroke-width": 2, opacity: .5 }, bg3); } }
  const mug3 = mk("g", {}, bg3);
  mk("circle", { cx: 990, cy: 420, r: 80, fill: "#e9e4d8" }, mug3); mk("circle", { cx: 990, cy: 420, r: 62, fill: "#4a2c1a" }, mug3);
  mk("rect", { x: 1060, y: 404, width: 50, height: 32, rx: 14, fill: "#e9e4d8" }, mug3);
  const steam3 = [0, 1, 2].map(k => { const p = mk("path", { d: "M" + (970 + k * 20) + " 400 c -14 -30, 14 -50, 0 -80 c -14 -30, 14 -50, 0 -80", fill: "none", stroke: "#fff", "stroke-width": 6, "stroke-linecap": "round", opacity: 0 }, bg3);
    for (let t0 = 20.0 + k * .4; t0 < 26.2; t0 += 1.2) tl.fromTo(p, { y: 0, opacity: 0 }, { y: -90, opacity: .55, duration: .6, ease: "sine.out", immediateRender: false }, t0), tl.fromTo(p, { opacity: .55 }, { opacity: 0, duration: .5, immediateRender: false }, t0 + .6); return p; });
  // texto sobre a madeira
  const shd = "0 4px 14px rgba(0,0,0,.45)";
  S(["#a3", "#b3", "#c3"], { color: "#ffffff", textShadow: shd }); S("#d3", { color: "#f0c36a", textShadow: shd });
  sl("#a3", 20.2); sl("#b3", 21.95);
  kPill("#n3", 22.25, "#e3b04b"); tl.fromTo("#n3", { color: "#ffffff" }, { color: "#18211e", duration: .1, immediateRender: false }, 22.46);
  kRise(H("#c3"), 23.2, { st: .03 }); kRise(H("#d3"), 24.35, { st: .025 });
  // sol perto da foto (a caneca fica no canto)
  S("#sun3", { x: -170, y: 10 });
  const rays = $("#rays3");
  for (let i = 0; i < 12; i++) mk("rect", { x: -6, y: -96, width: 12, height: 34, rx: 6, fill: "#e9b45f", transform: "rotate(" + (i * 30) + ")" }, rays);
  pop("#sun3", 24.85, .45);
  S(rays, { attr: { transform: "rotate(0)" } }); TR(rays, "rotate(0)", "rotate(75)", 1.4, "none", 24.85);
  S("#sh3", { x: -260, opacity: 0 });
  tl.fromTo("#sh3", { x: -260, opacity: 1 }, { x: 640, opacity: 1, duration: .5, ease: "power2.inOut", immediateRender: false }, 25.0);
  tl.fromTo("#p33", { scale: 1 }, { scale: 1.04, duration: .14, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, 25.0);
  tl.fromTo("#wp3", { scaleX: 0 }, { scaleX: 1, duration: .45, ease: "power3.in", immediateRender: false }, 25.88);
  // neve que bate na foto final e ricocheteia
  for (let i = 0; i < 16; i++) { const sz = 12 + R() * 14, x = 260 + R() * 520, hy = 560 + R() * 260, side = R() < .5 ? -1 : 1, t0 = 24.3 + i * .035;
    const f = mk("circle", { cx: x - 200, cy: -40, r: sz / 2, fill: "#fff" }, top3); S(f, { opacity: 0 });
    tl.fromTo(f, { attr: { cx: x - 200, cy: -40 }, opacity: 0 }, { attr: { cx: x, cy: hy }, opacity: 1, duration: .45, ease: "power1.in", immediateRender: false }, t0);
    tl.fromTo(f, { attr: { cx: x, cy: hy }, opacity: 1 }, { attr: { cx: x + side * (160 + R() * 200), cy: hy - 120 - R() * 120 }, opacity: 0, duration: .55, ease: "power2.out", immediateRender: false }, t0 + .45); }
  // fotos colocadas na mesa (posição final de cada uma)
  const P = ["#p31", "#p32", "#p33"], POS = [[-70, -10, -7], [50, 30, 5], [0, 70, -2]], TIN = [20.3, 21.95, 22.5];
  const place = (i, d) => { const [x, y, r] = POS[i];
    S(P[i], { x: x, y: y - 80, rotation: r + 12, scale: 1.4, opacity: 0 });
    tl.fromTo(P[i], { x: x, y: y - 80, rotation: r + 12, scale: 1.4, opacity: 0 }, { y: y, rotation: r, scale: 1, opacity: 1, duration: d || .32, ease: "power3.in", immediateRender: false }, TIN[i]);
    tl.fromTo(P[i], { scale: 1 }, { scale: 1.025, duration: .08, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, TIN[i] + (d || .32)); };
  // estilo planta: folha azul com grade, moldura branca e carimbo de folha
  const sheetStyle = (p, i, mode) => { const el = $(p), img = el.querySelector("img"), b = el.querySelector("b");
    const blue = mode !== "creme";
    Object.assign(el.style, { background: blue ? "#1d4f7a" : "#f4f1e8", padding: "24px 24px 0", border: "3px solid " + (blue ? "#cfe3f2" : "#2e4a40"),
      backgroundImage: "linear-gradient(" + (blue ? "rgba(207,227,242,.14)" : "rgba(80,130,180,.18)") + " 1px,transparent 1px),linear-gradient(90deg," + (blue ? "rgba(207,227,242,.14)" : "rgba(80,130,180,.18)") + " 1px,transparent 1px)", backgroundSize: "24px 24px", boxShadow: "0 26px 50px rgba(0,0,0,.45)" });
    Object.assign(img.style, { width: "100%", height: "500px", border: "4px solid " + (blue ? "#e8f3fb" : "#2e4a40") });
    const cap = b.textContent;
    Object.assign(b.style, { color: blue ? "#e8f3fb" : "#18211e", textAlign: "left", fontSize: "36px", lineHeight: "84px", borderTop: "3px solid " + (blue ? "rgba(232,243,251,.6)" : "#2e4a40"), marginTop: "16px" });
    b.innerHTML = '<span style="display:inline-block;padding-right:18px;margin-right:18px;border-right:3px solid currentColor;font-size:22px;letter-spacing:.18em;opacity:.8">SHEET A-' + (i + 1) + '</span>' + cap; };
});

export const OPTIONS = {
  A: {
    name: "Rodo + planta azul",
    desc: "Um rodo de madeira passa pela mesa e empurra a folha, a trena e a prancheta para fora; o texto sobe e some, a caneca fica. As fotos chegam como folhas de planta azuis com grade e carimbo \"SHEET A-1\", caindo na mesa.",
    code: fn(() => {
      const rodo = mk("g", {}, ov2);
      mk("rect", { x: -60, y: 530, width: 60, height: 1390, rx: 12, fill: "#8b4a20" }, rodo);
      mk("rect", { x: -16, y: 530, width: 16, height: 1390, fill: "#2b2b2b" }, rodo);
      mk("rect", { x: -240, y: 1160, width: 190, height: 28, rx: 14, fill: "#c8743e" }, rodo);
      S(rodo, { attr: { transform: "translate(-200 0)" }, opacity: 0 }); tl.set(rodo, { opacity: 1 }, 19.3); tl.set(rodo, { opacity: 0 }, 20.0);
      TR(rodo, "translate(-200 0)", "translate(1500 0)", .65, "power1.in", 19.33);
      const push = (el, left, svgTR) => { const t = 19.33 + .65 * Math.sqrt((left + 200) / 1700);
        if (svgTR) TR(el, "translate(0 0) rotate(-2 540 810)", "translate(1300 0) rotate(6 540 810)", .4, "power2.in", t);
        else tl.fromTo(el, { x: 0 }, { x: 1300, duration: .4, ease: "power2.in", immediateRender: false }, t); };
      push(C4.sheet, 180, true); push("#sv2", 180); push("#cb2", 220);
      kOut(["#a2", "#b2", "#c2"], 19.3, .3);
      ["#p31", "#p32", "#p33"].forEach((p, i) => sheetStyle(p, i, "azul"));
      place(0); place(1); place(2);
    }),
  },
  B: {
    name: "Tremida + planta que desenrola",
    desc: "A mesa dá um tranco e tudo escorrega e cai para fora pela borda de baixo, girando; a caneca balança mas fica. As fotos chegam como plantas enroladas que desenrolam em cima da mesa.",
    code: fn(() => {
      shake("#cam2", 19.3, 2);
      tl.fromTo("#s2", { x: 0 }, { x: -14, duration: .05, yoyo: true, repeat: 5, ease: "sine.inOut", immediateRender: false }, 19.3);
      tl.fromTo(C4.mug, { attr: { transform: "rotate(0 990 420)" } }, { attr: { transform: "rotate(6 990 420)" }, duration: .08, yoyo: true, repeat: 5, ease: "sine.inOut", immediateRender: false }, 19.32);
      TR(C4.sheet, "translate(0 0) rotate(-2 540 810)", "translate(-80 1500) rotate(-24 540 810)", .5, "power2.in", 19.45);
      tl.fromTo("#sv2", { y: 0, rotation: 0 }, { y: 1500, rotation: 18, duration: .5, ease: "power2.in", immediateRender: false }, 19.5);
      tl.fromTo("#cb2", { y: 0, rotation: -2 }, { y: 1100, rotation: 30, duration: .45, ease: "power2.in", immediateRender: false }, 19.4);
      ["#a2", "#b2", "#c2"].forEach((t, i) => tl.fromTo(t, { y: 0, rotation: 0, opacity: 1 }, { y: 1700, rotation: (i % 2 ? 14 : -12), opacity: 1, duration: .55, ease: "power2.in", immediateRender: false }, 19.42 + i * .05));
      ["#p31", "#p32", "#p33"].forEach((p, i) => { sheetStyle(p, i, "azul"); const [x, y, r] = POS[i];
        S(p, { x: x, y: y, rotation: r, scaleY: .06, transformOrigin: "50% 0%", opacity: 0 });
        tl.set(p, { opacity: 1 }, TIN[i]);
        tl.fromTo(p, { scaleY: .06 }, { scaleY: 1, duration: .38, ease: "back.out(1.3)", immediateRender: false }, TIN[i]);
        const roll = document.createElement("div");
        Object.assign(roll.style, { position: "absolute", left: "-6px", right: "-6px", bottom: "-18px", height: "36px", borderRadius: "18px", background: "linear-gradient(#cfe3f2,#7fa8c8 60%,#1d4f7a)" });
        $(p).appendChild(roll); tl.fromTo(roll, { opacity: 1 }, { opacity: 0, duration: .1, immediateRender: false }, TIN[i] + .36); });
    }),
  },
  C: {
    name: "Sopro de vento + planta creme",
    desc: "Uma rajada de vento atravessa a mesa: a folha, a trena e a prancheta saem voando e girando para a direita, o vapor da caneca entorta. As fotos chegam como folhas de desenho creme com linhas azuis e moldura verde.",
    code: fn(() => {
      for (let i = 0; i < 12; i++) { const y = 300 + i * 130, l = mk("path", { d: "M-200 " + y + " C 200 " + (y - 30) + ", 600 " + (y + 30) + ", 1300 " + y, fill: "none", stroke: "#fff", "stroke-width": 4, opacity: .55, pathLength: 1, "stroke-dasharray": "0.2 1.4", "stroke-dashoffset": .2 }, ov2);
        tl.fromTo(l, { attr: { "stroke-dashoffset": .2 } }, { attr: { "stroke-dashoffset": -1.1 }, duration: .45, ease: "power1.in", immediateRender: false }, 19.25 + (i % 4) * .05); }
      TR(C4.sheet, "translate(0 0) rotate(-2 540 810)", "translate(1400 -500) rotate(60 540 810)", .5, "power2.in", 19.38);
      tl.fromTo("#sv2", { x: 0, y: 0, rotation: 0 }, { x: 1400, y: -300, rotation: 40, duration: .5, ease: "power2.in", immediateRender: false }, 19.42);
      tl.fromTo("#cb2", { x: 0, y: 0, rotation: -2 }, { x: 1300, y: -260, rotation: 50, duration: .5, ease: "power2.in", immediateRender: false }, 19.46);
      ["#a2", "#b2", "#c2"].forEach((t, i) => tl.fromTo(t, { x: 0, opacity: 1, filter: "blur(0px)" }, { x: 1200, opacity: 0, filter: "blur(10px)", duration: .4, ease: "power2.in", immediateRender: false }, 19.3 + i * .05));
      tl.fromTo(C4.mug, { attr: { transform: "translate(0 0)" } }, { attr: { transform: "translate(6 0)" }, duration: .05, yoyo: true, repeat: 3, immediateRender: false }, 19.3);
      ["#p31", "#p32", "#p33"].forEach((p, i) => sheetStyle(p, i, "creme"));
      place(0); place(1); place(2);
    }),
  },
  D: {
    name: "Pano de limpeza + planta cianótipo",
    desc: "Um pano passa em zigue-zague e cada coisa que ele toca some com um brilho; sobra a mesa limpa e a caneca. As fotos chegam azuladas como cópia de planta e ganham cor quando assentam na mesa.",
    code: fn(() => {
      const cloth = mk("g", {}, ov2);
      mk("rect", { x: -130, y: -110, width: 260, height: 220, rx: 40, fill: "#e8ddc8" }, cloth);
      mk("path", { d: "M-110 -40 Q0 -70 110 -40 M-110 20 Q0 -10 110 20 M-110 70 Q0 40 110 70", fill: "none", stroke: "#cbbd9f", "stroke-width": 6 }, cloth);
      const pts = [[-200, 300, 19.25], [760, 300, 19.42], [760, 820, 19.5], [-150, 820, 19.68], [-150, 1480, 19.76], [1250, 1480, 19.98]];
      S(cloth, { attr: { transform: "translate(-200 300) rotate(0)" }, opacity: 0 }); tl.set(cloth, { opacity: 1 }, 19.25); tl.set(cloth, { opacity: 0 }, 20.0);
      pts.forEach((p, i) => { if (i) TR(cloth, "translate(" + pts[i - 1][0] + " " + pts[i - 1][1] + ") rotate(" + (i % 2 ? 0 : 8) + ")", "translate(" + p[0] + " " + p[1] + ") rotate(" + (i % 2 ? 8 : 0) + ")", p[2] - pts[i - 1][2], "sine.inOut", pts[i - 1][2]); });
      const gone = (el, t, svgTR) => { if (svgTR) tl.fromTo(el, { opacity: 1 }, { opacity: 0, duration: .12, immediateRender: false }, t);
        else tl.fromTo(el, { opacity: 1, filter: "blur(0px)" }, { opacity: 0, filter: "blur(8px)", duration: .12, immediateRender: false }, t); };
      gone("#a2", 19.3); gone("#b2", 19.36); gone("#c2", 19.4);
      gone(C4.sheet, 19.6, true); gone("#sv2", 19.62);
      gone("#cb2", 19.86);
      [[300, 320, 19.45], [600, 820, 19.66], [500, 1480, 19.95], [880, 1100, 19.75]].forEach(([x, y, t]) => { for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2, l = mk("line", { stroke: "#fff6d8", "stroke-width": 5, "stroke-linecap": "round" }, ov2); S(l, { opacity: 0 });
        tl.fromTo(l, { attr: { x1: x, y1: y, x2: x, y2: y }, opacity: 1 }, { attr: { x1: x + Math.cos(a) * 12, y1: y + Math.sin(a) * 12, x2: x + Math.cos(a) * 40, y2: y + Math.sin(a) * 40 }, opacity: 0, duration: .3, immediateRender: false }, t); } });
      ["#p31", "#p32", "#p33"].forEach((p, i) => { sheetStyle(p, i, "azul"); const img = $(p).querySelector("img");
        S(img, { filter: "grayscale(1) sepia(1) hue-rotate(170deg) saturate(3) brightness(.85)" });
        tl.fromTo(img, { filter: "grayscale(1) sepia(1) hue-rotate(170deg) saturate(3) brightness(.85)" }, { filter: "grayscale(0) sepia(0) hue-rotate(0deg) saturate(1) brightness(1)", duration: .45, ease: "power1.inOut", immediateRender: false }, TIN[i] + .4); });
      place(0); place(1); place(2);
    }),
  },
};

export const LOOPS = [
  { label: "limpeza + passo 2", from: 16.8, to: 24.0 },
  { label: "a mesa sendo limpa", from: 16.8, to: 19.2 },
  { label: "plantas na mesa", from: 18.2, to: 21.0 },
];

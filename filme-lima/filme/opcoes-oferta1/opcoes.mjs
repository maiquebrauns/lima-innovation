// /comparar · cena 8 (oferta): "Get your free estimate today."
// Tempos no código (1x): fala 37,0–38,76 · carimbo FREE 37,35 · "today." 38,05 · saída do painel 39,0 (igual em todas).
const fn = f => { const s = f.toString(); return s.slice(s.indexOf("{") + 1, s.lastIndexOf("}")); };

export const PREFIXO = "oferta1";
export const TITULO = "Cena da oferta · Free estimate today";
export const SUB = "Mesma fala, FREE carimbado no \"free\" e \"today.\" no mesmo tempo. Muda como o orçamento chega e o fundo.";
export const START = "/* ===== CENA 8 ===== */";
export const END = "/* ===== fim da cena 8 ===== */";
export const ATUAL = { name: "Como está hoje", desc: "O bairro cai e some, a prancheta cai num fundo liso, FREE carimba com confete." };

export const COMMON = fn(() => {
  const pb5 = $("#pb5");
  let r8 = 8089; const R8 = () => (r8 = (r8 * 16807) % 2147483647) / 2147483647;
  const bgLayer = () => { const s = document.createElementNS(NS, "svg"); s.setAttribute("class", "lay"); pb5.insertBefore(s, pb5.firstChild); return s; };
  const topLayer = () => { const s = document.createElementNS(NS, "svg"); s.setAttribute("class", "lay"); pb5.appendChild(s); return s; };
  const shd = "0 4px 14px rgba(0,0,0,.45)";
  const SAIDA = () => tl.fromTo("#pb5", { scale: 1, opacity: 1, filter: "blur(0px)" }, { scale: .05, opacity: 0, filter: "blur(8px)", duration: .36, ease: "power3.in", immediateRender: false }, 39.0);
  const C5 = () => kRise(H("#c5"), 37.0, { st: .02 });
  const D5 = () => kZoomIn(H("#d5"), 38.05, { st: .04 });
  // quintal de dia (o mesmo céu, morros e grama do fim da promessa)
  const QUINTAL = par => { const g = mk("g", {}, par), dg = mk("defs", {}, g), lg = mk("linearGradient", { id: "dy8", x1: 0, y1: 0, x2: 0, y2: 1 }, dg);
    mk("stop", { offset: 0, "stop-color": "#3b5e6e" }, lg); mk("stop", { offset: .55, "stop-color": "#c98a5a" }, lg); mk("stop", { offset: 1, "stop-color": "#efc086" }, lg);
    mk("rect", { x: -20, y: 0, width: 1120, height: 1320, fill: "url(#dy8)" }, g);
    const range = (pts, base) => "M-40 " + base + " " + pts.map(p => "L" + p[0] + " " + p[1]).join(" ") + " L1120 " + base + " Z";
    mk("path", { d: range([[0, 1150], [140, 1060], [260, 1120], [400, 1020], [560, 1110], [700, 1040], [860, 1120], [1000, 1050], [1080, 1090]], 1310), fill: "#7d9a78" }, g);
    mk("path", { d: range([[0, 1220], [180, 1170], [340, 1215], [520, 1160], [700, 1210], [880, 1165], [1080, 1200]], 1310), fill: "#5f8a58" }, g);
    mk("rect", { x: -20, y: 1300, width: 1120, height: 640, fill: "#3f6b3c" }, g); mk("rect", { x: -20, y: 1296, width: 1120, height: 10, fill: "#6c9a52" }, g);
    for (let i = 0; i < 40; i++) { const x = R8() * 1080, y = 1330 + R8() * 580; mk("path", { d: `M${x} ${y} l -6 -22 M${x} ${y} l 6 -18`, stroke: "#7fae5e", "stroke-width": 4, "stroke-linecap": "round", fill: "none" }, g); }
    return g; };
  const MADEIRA = par => { const g = mk("g", {}, par);
    for (let i = 0; i < 13; i++) { mk("rect", { x: 0, y: i * 150, width: 1080, height: 150, fill: i % 2 ? "#8b5a36" : "#966240" }, g); mk("line", { x1: 0, y1: i * 150, x2: 1080, y2: i * 150, stroke: "#6e4428", "stroke-width": 3 }, g);
      for (let k = 0; k < 3; k++) { const y = i * 150 + 30 + k * 40; mk("path", { d: "M0 " + y + " C 300 " + (y - 12) + ", 600 " + (y + 14) + ", 1080 " + (y - 6), fill: "none", stroke: "#7a4c2e", "stroke-width": 2, opacity: .5 }, g); } }
    const mug = mk("g", {}, g);
    mk("circle", { cx: 990, cy: 300, r: 80, fill: "#e9e4d8" }, mug); mk("circle", { cx: 990, cy: 300, r: 62, fill: "#4a2c1a" }, mug);
    mk("rect", { x: 1060, y: 284, width: 50, height: 32, rx: 14, fill: "#e9e4d8" }, mug);
    [0, 1, 2].forEach(k => { const p = mk("path", { d: "M" + (970 + k * 20) + " 280 c -14 -30, 14 -50, 0 -80 c -14 -30, 14 -50, 0 -80", fill: "none", stroke: "#fff", "stroke-width": 6, "stroke-linecap": "round", opacity: 0 }, g);
      for (let t0 = 36.6 + k * .4; t0 < 38.8; t0 += 1.2) tl.fromTo(p, { y: 0, opacity: 0 }, { y: -90, opacity: .55, duration: .6, ease: "sine.out", immediateRender: false }, t0), tl.fromTo(p, { opacity: .55 }, { opacity: 0, duration: .5, immediateRender: false }, t0 + .6); });
    return g; };
});

export const OPTIONS = {
  A: {
    name: "Caixa de correio no quintal",
    desc: "A câmera anda pela rua até a caixa de correio do quintal (mesmo céu e grama da promessa). A bandeirinha sobe, a portinha abre e o orçamento salta lá de dentro; FREE carimba com confete.",
    code: fn(() => {
      S("#pb5", { opacity: 0 }); tl.set("#pb5", { opacity: 1 }, 36.45);
      const bg = bgLayer(), world = mk("g", {}, bg);
      QUINTAL(world);
      // caixa de correio
      const mb = mk("g", {}, world);
      mk("rect", { x: 524, y: 1120, width: 32, height: 230, fill: "#7a3d18" }, mb);
      mk("path", { d: "M380 1130 V990 A160 110 0 0 1 700 990 V1130 Z", fill: "#2e4a40" }, mb);
      mk("path", { d: "M380 1130 V990 A160 110 0 0 1 700 990", fill: "none", stroke: "#1f302b", "stroke-width": 8 }, mb);
      const hole = mk("path", { d: "M396 1122 V992 A144 96 0 0 1 684 992 V1122 Z", fill: "#14211d" }, mb);
      const door = mk("path", { d: "M396 1122 V992 A144 96 0 0 1 684 992 V1122 Z", fill: "#3c5c50", stroke: "#1f302b", "stroke-width": 6 }, mb);
      mk("rect", { x: 520, y: 1040, width: 40, height: 14, rx: 7, fill: "#e3b04b" }, door);
      const flag = mk("g", {}, mb); mk("rect", { x: 700, y: 960, width: 12, height: 130, fill: "#a45a2a" }, flag); mk("rect", { x: 712, y: 960, width: 70, height: 46, fill: "#a45a2a" }, flag);
      S(flag, { attr: { transform: "rotate(90 706 1090)" } }); TR(flag, "rotate(90 706 1090)", "rotate(0 706 1090)", .3, "back.out(2.5)", 36.92);
      S(door, { attr: { transform: "translate(0 1122) scale(1 1) translate(0 -1122)" } });
      TR(door, "translate(0 1122) scale(1 1) translate(0 -1122)", "translate(0 1122) scale(1 -.25) translate(0 -1122)", .2, "power2.in", 37.05);
      // a câmera anda até a caixa
      S(world, { attr: { transform: "translate(1100 0)" } }); TR(world, "translate(1100 0)", "translate(0 0)", .5, "power3.inOut", 36.45);
      // o orçamento salta da caixa
      S("#cb5", { scale: .12, y: 250, rotation: -14, opacity: 0 });
      tl.fromTo("#cb5", { scale: .12, y: 250, rotation: -14, opacity: 0 }, { scale: 1, y: -60, rotation: 2, opacity: 1, duration: .32, ease: "back.out(1.4)", immediateRender: false }, 37.08);
      slam("#st5", 37.35, -10, "#pb5");
      kConfetti("#pb5", 540, 820, 37.45, 46);
      S(["#c5", "#d5"], { textShadow: shd }); S("#d5", { color: "#f0c36a" });
      C5(); D5();
      SAIDA();
    }),
  },
  B: {
    name: "Entregue em mãos, na mesa",
    desc: "Volta a mesa de madeira dos passos 1 e 2, com a caneca. Uma mão entra e coloca a prancheta do orçamento na mesa; o carimbo de mão desce e bate o FREE; serragem voa.",
    code: fn(() => {
      S("#pb5", { opacity: 0 }); tl.set("#pb5", { opacity: 1 }, 36.45);
      const bg = bgLayer(), wd = MADEIRA(bg);
      S(wd, { attr: { transform: "translate(0 1920)" } }); TR(wd, "translate(0 1920)", "translate(0 0)", .45, "power3.inOut", 36.45);
      // mão que traz a prancheta (presa na borda direita)
      const arm = document.createElement("div"); Object.assign(arm.style, { position: "absolute", left: "780px", top: "860px", width: "520px", height: "520px" });
      arm.innerHTML = '<svg viewBox="0 0 520 520" style="width:520px;height:520px;overflow:visible"><path d="M120 120 L520 420 L520 560 L60 230 Z" fill="#2e4a40"/><rect x="40" y="70" width="130" height="150" rx="60" fill="#e0b48c" transform="rotate(-36 105 145)"/><rect x="20" y="96" width="84" height="34" rx="17" fill="#e0b48c" transform="rotate(-20 62 113)"/></svg>';
      $("#pb5").appendChild(arm);
      const from = { x: 760, y: 520, rotation: 18 }, to = { x: 0, y: 0, rotation: 2 };
      S(["#cb5", arm], Object.assign({ opacity: 1 }, from));
      tl.fromTo(["#cb5", arm], from, Object.assign({ duration: .4, ease: "power3.out", immediateRender: false }, to), 36.7);
      S(arm, { transformOrigin: "0px 0px" });
      tl.fromTo(arm, { x: 0, y: 0, rotation: 2 }, { x: 640, y: 560, rotation: 10, duration: .3, ease: "power2.in", immediateRender: false }, 37.12);
      // carimbo de mão
      const top = topLayer(), stp = mk("g", {}, top);
      mk("ellipse", { cx: 0, cy: -230, rx: 52, ry: 40, fill: "#7a3d18" }, stp);
      mk("rect", { x: -20, y: -200, width: 40, height: 130, fill: "#8b4a20" }, stp);
      mk("rect", { x: -150, y: -80, width: 300, height: 60, rx: 10, fill: "#5a3a22" }, stp);
      mk("rect", { x: -140, y: -22, width: 280, height: 22, rx: 4, fill: "#a45a2a" }, stp);
      const P0 = "translate(520 -400) rotate(-10)", P1 = "translate(520 1060) rotate(-10)";
      S(stp, { attr: { transform: P0 } });
      TR(stp, P0, P1, .2, "power3.in", 37.15); TR(stp, P1, P0, .35, "power2.in", 37.48);
      S("#st5", { opacity: 0, rotation: -10 }); tl.set("#st5", { opacity: 1 }, 37.35);
      tl.fromTo("#st5", { scale: 1.12 }, { scale: 1, duration: .15, ease: "power2.out", immediateRender: false }, 37.35);
      shake("#pb5", 37.35, 1.2);
      kConfetti("#pb5", 540, 1060, 37.38, 46);
      S(["#c5", "#d5"], { textShadow: shd }); S("#d5", { color: "#f0c36a" });
      C5(); D5();
      SAIDA();
    }),
  },
  C: {
    name: "Raspadinha",
    desc: "A prancheta cai num fundo com raios girando; onde vai o preço há uma faixa prateada de raspadinha. Uma moeda dourada raspa em zigue-zague e revela o FREE bem no \"free\", com faíscas.",
    code: fn(() => {
      S("#pb5", { opacity: 0 }); tl.set("#pb5", { opacity: 1 }, 36.7);
      const bg = bgLayer(), rays = mk("g", {}, bg);
      for (let i = 0; i < 16; i++) mk("polygon", { points: "0,0 -120,-1400 120,-1400", fill: i % 2 ? "rgba(243,203,136,.10)" : "rgba(243,203,136,.03)", transform: `rotate(${i * 22.5})` }, rays);
      S(rays, { attr: { transform: "translate(540 830) rotate(0)" }, opacity: 0 });
      tl.fromTo(rays, { opacity: 0 }, { opacity: 1, duration: .4, immediateRender: false }, 36.75);
      TR(rays, "translate(540 830) rotate(0)", "translate(540 830) rotate(60)", 2.3, "none", 36.75);
      S("#cb5", { y: -1300, rotation: -14 });
      tl.fromTo("#cb5", { y: -1300, rotation: -14 }, { y: 0, rotation: 2, duration: .55, ease: "back.out(1.2)", immediateRender: false }, 36.75);
      // faixa prateada sobre o FREE
      S("#st5", { opacity: 1, rotation: -10 });
      const cb = $("#cb5"), sc = document.createElement("div");
      Object.assign(sc.style, { position: "absolute", left: "96px", top: "452px", width: "420px", height: "160px", borderRadius: "18px", transform: "rotate(-10deg)",
        background: "repeating-linear-gradient(135deg,#c9ced1 0 14px,#b4babe 14px 28px)", boxShadow: "inset 0 0 0 4px #9aa1a5", display: "flex", alignItems: "center", justifyContent: "center",
        font: "800 34px/1 var(--f)", letterSpacing: "6px", color: "#6d7478" });
      sc.textContent = "SCRATCH"; cb.appendChild(sc);
      S(sc, { clipPath: "inset(0px 0px 0px 0%)" });
      tl.fromTo(sc, { clipPath: "inset(0px 0px 0px 0%)" }, { clipPath: "inset(0px 0px 0px 100%)", duration: .3, ease: "none", immediateRender: false }, 37.05);
      const coin = document.createElement("div");
      Object.assign(coin.style, { position: "absolute", left: "0", top: "0", width: "96px", height: "96px", borderRadius: "50%", background: "radial-gradient(circle at 35% 35%,#ffe7a3,#e3b04b 60%,#b9822a)", boxShadow: "0 8px 18px rgba(0,0,0,.35), inset 0 0 0 6px #c8913a" });
      cb.appendChild(coin);
      const path = [[60, 520], [180, 470], [140, 590], [290, 440], [260, 570], [420, 430], [400, 540], [540, 470]];
      S(coin, { x: path[0][0], y: path[0][1] - 400, opacity: 0 });
      tl.fromTo(coin, { x: path[0][0], y: path[0][1] - 400, opacity: 0 }, { x: path[0][0], y: path[0][1], opacity: 1, duration: .15, ease: "power2.out", immediateRender: false }, 36.9);
      for (let k = 1; k < path.length; k++) tl.fromTo(coin, { x: path[k - 1][0], y: path[k - 1][1] }, { x: path[k][0], y: path[k][1], duration: .3 / (path.length - 1), ease: "none", immediateRender: false }, 37.05 + (k - 1) * .3 / (path.length - 1));
      tl.fromTo(coin, { x: 540, y: 470, opacity: 1 }, { x: 900, y: 200, opacity: 0, duration: .3, ease: "power2.in", immediateRender: false }, 37.38);
      // pó prateado e faíscas
      for (let i = 0; i < 16; i++) { const d = document.createElement("span"); Object.assign(d.style, { position: "absolute", left: (120 + i * 26) + "px", top: (500 - i * 4) + "px", width: "10px", height: "10px", borderRadius: "3px", background: "#c9ced1" }); cb.appendChild(d);
        S(d, { opacity: 0 }); tl.fromTo(d, { opacity: 1, x: 0, y: 0 }, { opacity: 0, x: (R8() - .5) * 120, y: 80 + R8() * 120, duration: .4, ease: "power2.out", immediateRender: false }, 37.05 + i * .018); }
      tl.fromTo("#st5", { scale: 1 }, { scale: 1.12, duration: .12, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, 37.35);
      kConfetti("#pb5", 540, 1000, 37.4, 46);
      C5(); D5();
      SAIDA();
    }),
  },
  D: {
    name: "Calendário até TODAY",
    desc: "A prancheta cai e o FREE carimba como hoje; no \"today\" entra um bloquinho de calendário que arranca as folhas MON, TUE, WED, THU de uma vez e para em TODAY.",
    code: fn(() => {
      S("#pb5", { opacity: 0 }); tl.set("#pb5", { opacity: 1 }, 36.7);
      S("#cb5", { y: -1300, rotation: -14 });
      tl.fromTo("#cb5", { y: -1300, rotation: -14 }, { y: -80, rotation: 2, duration: .55, ease: "back.out(1.2)", immediateRender: false }, 36.75);
      slam("#st5", 37.35, -10, "#pb5");
      kConfetti("#pb5", 540, 820, 37.45, 46);
      S("#c5", { y: -110 }); C5();
      S("#d5", { opacity: 0 });
      // bloquinho de calendário
      const cal = document.createElement("div"); Object.assign(cal.style, { position: "absolute", left: "330px", top: "1360px", width: "420px", height: "380px" });
      cal.innerHTML = '<div style="position:absolute;inset:0;top:30px;background:#e9e4d8;border-radius:22px;box-shadow:0 22px 40px rgba(0,0,0,.35)"></div>';
      const pg = (txt, last) => { const p = document.createElement("div");
        Object.assign(p.style, { position: "absolute", left: "10px", right: "10px", top: "70px", bottom: "12px", background: "#ffffff", borderRadius: "14px", display: "flex", alignItems: "center", justifyContent: "center",
          font: "900 " + (last ? 88 : 120) + "px/1 var(--f)", letterSpacing: "-2px", color: last ? "#a45a2a" : "#18211e", transformOrigin: "0% 0%", boxShadow: "0 2px 0 #d6d1c4" });
        p.textContent = txt; return p; };
      const names = ["TODAY.", "THU", "WED", "TUE", "MON"], pages = names.map((n, i) => pg(n, i === 0));
      pages.forEach(p => cal.appendChild(p));
      const bind = document.createElement("div"); Object.assign(bind.style, { position: "absolute", left: "0", top: "20px", width: "420px", height: "70px", background: "#a45a2a", borderRadius: "22px 22px 8px 8px" });
      bind.innerHTML = '<div style="position:absolute;left:96px;top:-22px;width:22px;height:52px;border-radius:11px;background:#5b625e"></div><div style="position:absolute;right:96px;top:-22px;width:22px;height:52px;border-radius:11px;background:#5b625e"></div>';
      cal.appendChild(bind);
      $("#pb5").appendChild(cal);
      S(cal, { y: 600, rotation: -6, opacity: 0 });
      tl.fromTo(cal, { y: 600, rotation: -6, opacity: 0 }, { y: 0, rotation: -3, opacity: 1, duration: .35, ease: "back.out(1.6)", immediateRender: false }, 37.55);
      // as folhas saem uma a uma (de cima: MON, TUE, WED, THU) e fica TODAY
      [4, 3, 2, 1].forEach((k, j) => { const p = pages[k], t = 37.78 + j * .07;
        tl.fromTo(p, { x: 0, y: 0, rotation: 0, opacity: 1 }, { x: -260 - j * 40, y: 520, rotation: -38, opacity: 0, duration: .32, ease: "power2.in", immediateRender: false }, t); });
      tl.fromTo(pages[0], { scale: 1 }, { scale: 1.1, duration: .14, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, 38.05);
      shake("#pb5", 38.08, .8);
      SAIDA();
    }),
  },
};

export const LOOPS = [
  { label: "oferta inteira", from: 32.9, to: 35.6 },
  { label: "FREE + today", from: 33.6, to: 35.3 },
];

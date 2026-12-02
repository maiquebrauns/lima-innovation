// /comparar · cena 3: como o logo LIMA INNOVATIONS (≈8,9–10,3 s) e o adesivo "Done right." (≈13,2 s) entram.
// A fala "Lima Innovations" vai de 8,9 a 10,24; "done right" ≈13,16–13,88. O martelo, o rolo e a barra (opção B da rodada obra3) ficam iguais.
const fn = f => { const s = f.toString(); return s.slice(s.indexOf("{") + 1, s.lastIndexOf("}")); };

export const PREFIXO = "texto3";
export const TITULO = "Cena 3 · como o texto chega";
export const SUB = "Só muda a entrada do logo LIMA INNOVATIONS e do \"Done right.\". A casa, o martelo, o rolo e a barra ficam iguais.";
export const START = "/* ===== TEXTO DA CENA 3 ===== */";
export const END = "/* ===== fim do texto da cena 3 ===== */";
export const ATUAL = { name: "Como está hoje", desc: "O logo se desenha e as letras sobem; o adesivo bate de cima." };

export const OPTIONS = {
  A: {
    name: "O guindaste traz",
    desc: "Um guindaste entra no topo e desce o logo pendurado por cabos; ele balança, assenta e os cabos soltam. Depois o guindaste desce o \"Done right.\" do mesmo jeito.",
    code: fn(() => {
      const lg = $("#lg1"), dr = $("#dr1");
      // guindaste: lança no topo e torre à direita (atrás do texto)
      const cr = mk("g", {}, hs1);
      mk("rect", { x: -40, y: 24, width: 1160, height: 26, fill: "#e3b04b" }, cr);
      for (let x = -30; x < 1120; x += 44) mk("path", { d: "M" + x + " 28 l22 18 l22 -18", fill: "none", stroke: "#b88a2e", "stroke-width": 3 }, cr);
      mk("rect", { x: 1000, y: 50, width: 28, height: 1250, fill: "none", stroke: "#e3b04b", "stroke-width": 5 }, cr);
      for (let y = 50; y < 1300; y += 50) mk("path", { d: "M1000 " + y + " L1028 " + (y + 50) + " M1028 " + y + " L1000 " + (y + 50), stroke: "#e3b04b", "stroke-width": 3 }, cr);
      mk("rect", { x: 980, y: 0, width: 70, height: 24, rx: 4, fill: "#a45a2a" }, cr);
      mk("rect", { x: 520, y: 46, width: 40, height: 14, rx: 3, fill: "#1f302b" }, cr);
      const main = mk("line", { x1: 540, y1: 60, x2: 540, y2: 90, stroke: "#e9e4d8", "stroke-width": 4 }, cr);
      S(cr, { attr: { transform: "translate(1150 0)" } });
      TR(cr, "translate(1150 0)", "translate(0 0)", .5, "power3.out", 8.3);
      TR(cr, "translate(0 0)", "translate(1250 0)", .5, "power3.in", 13.7);
      // cabos presos a uma peça (gancho 130 px acima dela)
      const slings = (host, half) => {
        const sv = document.createElementNS(NS, "svg");
        sv.setAttribute("width", "2"); sv.setAttribute("height", "200");
        Object.assign(sv.style, { position: "absolute", left: "50%", top: "-130px", overflow: "visible" });
        host.appendChild(sv);
        mk("line", { x1: 0, y1: 0, x2: -half, y2: 132, stroke: "#e9e4d8", "stroke-width": 3 }, sv);
        mk("line", { x1: 0, y1: 0, x2: half, y2: 132, stroke: "#e9e4d8", "stroke-width": 3 }, sv);
        mk("circle", { cx: 0, cy: 2, r: 10, fill: "none", stroke: "#e3b04b", "stroke-width": 5 }, sv);
        return sv;
      };
      // logo
      const s1 = slings(lg, 290);
      S(lg, { opacity: 0, y: -640, rotation: 6, transformOrigin: "50% -130px" }); tl.set(lg, { opacity: 1 }, 8.8);
      tl.fromTo(lg, { y: -640, rotation: 6 }, { y: 0, rotation: -3, duration: .9, ease: "power2.inOut", immediateRender: false }, 8.85);
      tl.fromTo(main, { attr: { y2: 90 - 640 } }, { attr: { y2: 90 }, duration: .9, ease: "power2.inOut", immediateRender: false }, 8.85);
      tl.fromTo(lg, { rotation: -3 }, { rotation: 2, duration: .22, ease: "sine.inOut", immediateRender: false }, 9.75);
      tl.fromTo(lg, { rotation: 2 }, { rotation: -1, duration: .2, ease: "sine.inOut", immediateRender: false }, 9.97);
      tl.fromTo(lg, { rotation: -1 }, { rotation: 0, duration: .18, ease: "sine.out", immediateRender: false }, 10.17);
      tl.fromTo(s1, { opacity: 1 }, { opacity: 0, duration: .2, immediateRender: false }, 10.4);
      tl.fromTo(main, { attr: { y2: 90 } }, { attr: { y2: 60 }, duration: .25, ease: "power2.in", immediateRender: false }, 10.4);
      // Done right
      dr.style.position = "relative";
      const s2 = slings(dr, 300);
      S(dr, { opacity: 0, y: -1500, rotation: -9, transformOrigin: "50% -130px" }); tl.set(dr, { opacity: 1 }, 12.6);
      tl.fromTo(dr, { y: -1500, rotation: -9 }, { y: 0, rotation: -3, duration: .55, ease: "power2.in", immediateRender: false }, 12.65);
      tl.fromTo(main, { attr: { y2: 1430 - 1500 } }, { attr: { y2: 1430 }, duration: .55, ease: "power2.in", immediateRender: false }, 12.65);
      tl.fromTo(dr, { y: 0 }, { y: -26, duration: .12, ease: "power2.out", yoyo: true, repeat: 1, immediateRender: false }, 13.2);
      shake(cam1, 13.22, 1);
      tl.fromTo(s2, { opacity: 1 }, { opacity: 0, duration: .2, immediateRender: false }, 13.5);
      tl.fromTo(main, { attr: { y2: 1430 } }, { attr: { y2: 60 }, duration: .3, ease: "power2.in", immediateRender: false }, 13.5);
    }),
  },
  B: {
    name: "Letras pregadas",
    desc: "O logo se desenha e cada letra de LIMA cai como uma tábua, achata ao bater e solta faísca e poeira; INNOVATIONS LLC se digita. O adesivo cai e leva 4 pregos com faísca.",
    code: fn(() => {
      const lp1 = $("#lg1 .p1"), lp2 = $("#lg1 .p2");
      S("#lg1", { opacity: 0 }); tl.set("#lg1", { opacity: 1 }, 8.85);
      S([lp1, lp2], { attr: { "stroke-dasharray": 64 } });
      draw(lp1, 8.9, .6, 64); draw(lp2, 9.25, .3, 64);
      const ov = document.createElementNS(NS, "svg");
      ov.setAttribute("class", "lay"); cam1.appendChild(ov);
      const spark = (x, y, t) => { for (let i = 0; i < 6; i++) { const a = (200 + i * 28) * Math.PI / 180, l = mk("line", { stroke: "#e3b04b", "stroke-width": 4, "stroke-linecap": "round" }, ov);
        S(l, { opacity: 0 });
        tl.fromTo(l, { attr: { x1: x + Math.cos(a) * 8, y1: y + Math.sin(a) * 8, x2: x + Math.cos(a) * 12, y2: y + Math.sin(a) * 12 }, opacity: 1 }, { attr: { x1: x + Math.cos(a) * 34, y1: y + Math.sin(a) * 34, x2: x + Math.cos(a) * 52, y2: y + Math.sin(a) * 52 }, opacity: 0, duration: .28, ease: "power2.out", immediateRender: false }, t); } };
      const L = splitChars("#lg1 .l1"), xs = [491, 551, 627, 728];
      S(L, { opacity: 0, transformOrigin: "50% 100%" });
      L.forEach((c, i) => {
        const t = 9.2 + i * .17;
        tl.set(c, { opacity: 1 }, t);
        tl.fromTo(c, { y: -420, rotation: i % 2 ? 16 : -16 }, { y: 0, rotation: 0, duration: .3, ease: "power3.in", immediateRender: false }, t);
        tl.fromTo(c, { scaleX: 1.18, scaleY: .78 }, { scaleX: 1, scaleY: 1, duration: .22, ease: "back.out(3)", immediateRender: false }, t + .3);
        puff(xs[i], 322, t + .3, 5, 46); spark(xs[i], 318, t + .3);
      });
      shake(cam1, 9.72, .5);
      kType(splitChars("#lg1 .l2"), 9.95, { st: .025 });
      // adesivo cai e é pregado
      const dr = $("#dr1");
      S(dr, { opacity: 0, y: -320, rotation: -12 });
      tl.fromTo(dr, { opacity: 0, y: -320, rotation: -12 }, { opacity: 1, y: 0, rotation: -3, duration: .3, ease: "power3.in", immediateRender: false }, 12.85);
      [[262, 1585, 13.0], [818, 1556, 13.12], [266, 1660, 13.24], [822, 1632, 13.36]].forEach(([x, y, t]) => {
        const n = mk("circle", { cx: x, cy: y, r: 8, fill: "#e9e4d8", stroke: "#5b625e", "stroke-width": 3 }, ov);
        S(n, { attr: { transform: ts(x, y, 0) } }); TR(n, ts(x, y, 2.4), ts(x, y, 1), .14, "power3.in", t);
        spark(x, y, t + .14); shake(cam1, t + .14, .35);
      });
    }),
  },
  C: {
    name: "Placa de obra pintada",
    desc: "Uma placa de obra sobe de trás do telhado e um rolo passa pintando o logo nela, da esquerda para a direita. O \"Done right.\" também é pintado por um rolo.",
    code: fn(() => {
      const lg = $("#lg1"), dr = $("#dr1");
      // placa com dois postes, atrás da casa
      const pl = document.createElement("div");
      Object.assign(pl.style, { position: "absolute", left: "0px", top: "0px", width: "1080px", height: "1920px" });
      pl.innerHTML = '<div style="position:absolute;left:250px;top:400px;width:22px;height:300px;background:#8b4a20;border-radius:4px"></div>' +
        '<div style="position:absolute;left:808px;top:400px;width:22px;height:300px;background:#8b4a20;border-radius:4px"></div>' +
        '<div style="position:absolute;left:180px;top:178px;width:720px;height:232px;background:#2e4a40;border:10px solid #a45a2a;border-radius:20px;box-shadow:0 18px 40px rgba(0,0,0,.35)"></div>';
      cam1.insertBefore(pl, $("#hw1"));
      S(pl, { y: 760, opacity: 0 }); tl.set(pl, { opacity: 1 }, 8.78);
      tl.fromTo(pl, { y: 760 }, { y: 0, duration: .45, ease: "back.out(1.4)", immediateRender: false }, 8.78);
      // rolo que pinta
      const roller = (top, h) => {
        const r = document.createElement("div");
        Object.assign(r.style, { position: "absolute", left: "0px", top: top + "px", width: "40px", height: h + "px", borderRadius: "20px", background: "linear-gradient(90deg,#c8743e,#a45a2a)", boxShadow: "0 8px 18px rgba(0,0,0,.35)" });
        r.innerHTML = '<div style="position:absolute;left:36px;top:' + (h / 2 - 5) + 'px;width:60px;height:10px;background:#1f302b;border-radius:5px"></div><div style="position:absolute;left:90px;top:' + (h / 2 - 5) + 'px;width:10px;height:90px;background:#1f302b;border-radius:5px"></div>';
        cam1.appendChild(r); return r; };
      const r1 = roller(196, 200);
      S(lg, { opacity: 0, clipPath: "inset(-20% 100% -20% 0%)" }); tl.set(lg, { opacity: 1 }, 9.1);
      tl.fromTo(lg, { clipPath: "inset(-20% 100% -20% 0%)" }, { clipPath: "inset(-20% 0% -20% 0%)", duration: .85, ease: "power1.inOut", immediateRender: false }, 9.1);
      S(r1, { x: 0, opacity: 0 }); tl.set(r1, { opacity: 1 }, 9.1);
      tl.fromTo(r1, { x: 0 }, { x: 1040, duration: .85, ease: "power1.inOut", immediateRender: false }, 9.1);
      tl.set(r1, { opacity: 0 }, 9.95);
      tl.fromTo(lg, { scale: 1 }, { scale: 1.04, duration: .12, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, 9.95);
      // Done right pintado
      const r2 = roller(1548, 140);
      S(dr, { opacity: 0, rotation: -3, clipPath: "inset(-20% 100% -20% 0%)" }); tl.set(dr, { opacity: 1 }, 12.85);
      tl.fromTo(dr, { clipPath: "inset(-20% 100% -20% 0%)" }, { clipPath: "inset(-20% 0% -20% 0%)", duration: .35, ease: "power1.inOut", immediateRender: false }, 12.85);
      S(r2, { x: 200, opacity: 0 }); tl.set(r2, { opacity: 1 }, 12.85);
      tl.fromTo(r2, { x: 200 }, { x: 880, duration: .35, ease: "power1.inOut", immediateRender: false }, 12.85);
      tl.set(r2, { opacity: 0 }, 13.2);
      tl.fromTo(dr, { scale: 1 }, { scale: 1.08, duration: .12, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, 13.2);
    }),
  },
  D: {
    name: "Trena mede e marca",
    desc: "Uma trena atravessa a linha do logo e as letras saltam conforme a fita passa; ela recolhe com um tranco. O \"Done right.\" se digita e o check se desenha, como item de lista.",
    code: fn(() => {
      const lg = $("#lg1"), dr = $("#dr1");
      S(lg, { opacity: 0 }); tl.set(lg, { opacity: 1 }, 8.9);
      const box = document.createElement("div");
      Object.assign(box.style, { position: "absolute", left: "70px", top: "262px", width: "120px", height: "120px", borderRadius: "28px", background: "#a45a2a", boxShadow: "0 10px 24px rgba(0,0,0,.35)" });
      box.innerHTML = '<div style="position:absolute;left:30px;top:30px;width:60px;height:60px;border-radius:50%;background:#f3f4f1"></div><div style="position:absolute;left:50px;top:50px;width:20px;height:20px;border-radius:50%;background:#1f302b"></div>';
      const tp = document.createElement("div");
      Object.assign(tp.style, { position: "absolute", left: "186px", top: "396px", width: "700px", height: "30px", transformOrigin: "0 50%", background: "repeating-linear-gradient(90deg,#18211e 0 3px,#e3b04b 3px 22px)", borderRadius: "3px" });
      tp.innerHTML = '<div style="position:absolute;right:-8px;top:-8px;width:12px;height:46px;background:#1f302b;border-radius:3px"></div>';
      cam1.appendChild(tp); cam1.appendChild(box);
      S(box, { x: -340 }); tl.fromTo(box, { x: -340 }, { x: 0, duration: .35, ease: "back.out(1.6)", immediateRender: false }, 8.75);
      S(tp, { scaleX: 0 });
      tl.fromTo(tp, { scaleX: 0 }, { scaleX: 1, duration: .7, ease: "power2.out", immediateRender: false }, 9.0);
      const at = x => 9.0 + .7 * (1 - Math.sqrt(Math.max(0, 1 - (x - 186) / 700)));
      const lp1 = $("#lg1 .p1"), lp2 = $("#lg1 .p2");
      S([lp1, lp2], { attr: { "stroke-dasharray": 64 } });
      draw(lp1, at(240), .35, 64); draw(lp2, at(330), .2, 64);
      const L = splitChars("#lg1 .l1"), xs = [491, 551, 627, 728];
      L.forEach((c, i) => { S(c, { opacity: 0, y: 70 }); tl.fromTo(c, { opacity: 0, y: 70, scale: .6 }, { opacity: 1, y: 0, scale: 1, duration: .3, ease: "back.out(2.6)", immediateRender: false }, at(xs[i])); });
      kRise(H("#lg1 .l2"), 10.1, { st: .02, y: 20 });
      tl.fromTo(tp, { scaleX: 1 }, { scaleX: 0, duration: .2, ease: "power3.in", immediateRender: false }, 10.0);
      tl.fromTo(box, { rotation: 0 }, { rotation: -14, duration: .06, yoyo: true, repeat: 3, ease: "sine.inOut", immediateRender: false }, 10.2);
      tl.fromTo(box, { x: 0 }, { x: -360, duration: .3, ease: "power3.in", immediateRender: false }, 10.5);
      // Done right como item de lista
      S(dr, { opacity: 0, scale: .6, rotation: -3 });
      tl.fromTo(dr, { opacity: 0, scale: .6 }, { opacity: 1, scale: 1, duration: .3, ease: "back.out(2.4)", immediateRender: false }, 12.9);
      kType(splitChars("#dr1"), 13.05, { st: .045 });
      const ck = dr.querySelector("path"); ck.setAttribute("pathLength", "1");
      S(ck, { attr: { "stroke-dasharray": 1, "stroke-dashoffset": 1 } });
      draw(ck, 13.55, .25, 1, "power2.out");
      tl.fromTo(dr, { scale: 1 }, { scale: 1.08, duration: .12, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, 13.8);
    }),
  },
};

export const LOOPS = [
  { label: "logo chegando", from: 8.4, to: 10.8 },
  { label: "\"Done right.\"", from: 12.4, to: 14.4 },
  { label: "cena 3 inteira", from: 8.4, to: 14.6 },
];

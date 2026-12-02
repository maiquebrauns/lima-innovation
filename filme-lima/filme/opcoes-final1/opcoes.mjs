// /comparar · cena 9 (final): logo + telefone.
// Tempos no código (1x): fundo 39,05 · logo 39,4 · LIMA 39,95 · telefone 41,05 / 42,45 / 43,75 · selo e botão 44,05 · fim 46,5.
import { readFileSync } from "node:fs";
const fn = f => { const s = f.toString(); return s.slice(s.indexOf("{") + 1, s.lastIndexOf("}")); };
const html = readFileSync(new URL("../index.html", import.meta.url), "utf8");
const ARM = html.match(/const ARM = '([^']*)';/)[1];

export const PREFIXO = "final1";
export const TITULO = "Final · logo e telefone";
export const SUB = "Mesmo logo, mesmo número digitado junto com a fala, mesmo selo e botão Call now. Muda o cenário em volta.";
export const START = "/* ===== CENA 9 ===== */";
export const END = "/* ===== fim da cena 9 ===== */";
export const ATUAL = { name: "Como está hoje", desc: "Fundo verde escuro com grade; logo, número, selo e botão aparecem e ficam parados." };

export const COMMON = fn(() => {
  tl.fromTo("#ov5", { opacity: 0 }, { opacity: 1, duration: .35, ease: "power1.inOut", immediateRender: false }, 39.05);
  tl.fromTo("#gr5", { y: 0 }, { y: -120, duration: 7.4, ease: "none", immediateRender: false }, 39.1);
  const lp5 = $("#lg5 .p1"), lq5 = $("#lg5 .p2");
  S("#pc5", { opacity: 0 }); tl.set("#pc5", { opacity: 1 }, 39.3);
  S([lp5, lq5], { attr: { "stroke-dasharray": 64 } });
  draw(lp5, 39.4, .65, 64); draw(lq5, 39.8, .3, 64);
  sl("#lg5 .l1", 39.95, { st: .05 });
  kRise(H("#lg5 .l2"), 40.25, { st: .02, y: 20 });
  pop("#ph5", 41.0, .35);
  tl.fromTo("#ph5", { rotation: 0 }, { rotation: 14, duration: .06, yoyo: true, repeat: 5, ease: "sine.inOut", immediateRender: false }, 41.35);
  kType(splitChars("#n51"), 41.05, { st: .07 });
  kType(splitChars("#n52"), 42.45, { st: .07 });
  kType(splitChars("#n53"), 43.75, { st: .07 });
  kRise(H("#e5"), 44.05, { st: .012, y: 24 });
  pop("#bt5", 44.05, .45);
  tl.fromTo("#bt5", { scale: 1 }, { scale: 1.06, duration: .3, yoyo: true, repeat: 5, ease: "sine.inOut", immediateRender: false }, 44.55);
  const ov5 = $("#ov5"), pc5 = $("#pc5"), row5 = $("#num5").parentNode;
  let r9 = 9091; const R9 = () => (r9 = (r9 * 16807) % 2147483647) / 2147483647;
  const svgIn = (par, before) => { const s = document.createElementNS(NS, "svg"); s.setAttribute("class", "lay"); par.insertBefore(s, before || null); return s; };
  const fillTo = (el, a, b, t, d) => tl.fromTo(el, { attr: { fill: a } }, { attr: { fill: b }, duration: d || .3, ease: "power1.inOut", immediateRender: false }, t);
});

export const OPTIONS = {
  A: {
    name: "O bairro à noite, casa acesa",
    desc: "Fecha como o filme começou: noite no bairro, com estrelas, lua e morros. A casa nova fica embaixo, e as janelas e a luz da varanda acendem quando o telefone toca. Uma estrela cadente passa no Call now.",
    code: fn(() => {
      S("#gr5", { opacity: 0 });
      const sk = svgIn(ov5);
      for (let i = 0; i < 60; i++) { const s = mk("circle", { cx: R9() * 1080, cy: 40 + R9() * 1500, r: 1.5 + R9() * 2.5, fill: "#f3f4f1" }, sk);
        S(s, { opacity: .2 }); tl.fromTo(s, { opacity: .2 }, { opacity: .9, duration: .5 + R9() * .7, yoyo: true, repeat: 7, ease: "sine.inOut", immediateRender: false }, 39.1 + R9() * .8); }
      mk("path", { d: "M900 150 A52 52 0 1 0 900 254 A36 52 0 1 1 900 150 Z", fill: "#ece8dc" }, sk);
      const range = (pts, base) => "M-40 " + base + " " + pts.map(p => "L" + p[0] + " " + p[1]).join(" ") + " L1120 " + base + " Z";
      mk("path", { d: range([[0, 1700], [160, 1640], [300, 1690], [460, 1620], [640, 1680], [800, 1630], [960, 1690], [1080, 1650]], 1930), fill: "#22362f" }, sk);
      mk("path", { d: range([[0, 1780], [200, 1740], [380, 1775], [560, 1735], [760, 1770], [940, 1740], [1080, 1760]], 1930), fill: "#2a4038" }, sk);
      mk("rect", { x: -10, y: 1850, width: 1100, height: 80, fill: "#15221d" }, sk);
      // vizinhos com janelas acesas
      [[80, 1760, .55], [890, 1755, .5]].forEach(([x, y, s]) => { const g = mk("g", { transform: `translate(${x} ${y}) scale(${s})` }, sk);
        mk("polygon", { points: "0,40 70,-20 140,40", fill: "#1c2b26" }, g); mk("rect", { x: 10, y: 40, width: 120, height: 90, fill: "#2b3e37" }, g);
        mk("rect", { x: 28, y: 62, width: 28, height: 28, fill: "#f6d27a" }, g); mk("rect", { x: 82, y: 62, width: 28, height: 28, fill: "#f6d27a" }, g); });
      // a casa nova, pequena, no pé da tela
      const hz = mk("g", { transform: "translate(540 1850) scale(.42) translate(-480 -1300)" }, sk);
      mk("rect", { x: 640, y: 690, width: 50, height: 130, fill: "#7a4a33" }, hz);
      mk("polygon", { points: "168,918 480,642 792,918", fill: "#1f302b" }, hz);
      mk("rect", { x: 220, y: 905, width: 520, height: 395, fill: "#c9cec9" }, hz);
      const wins = [[270, 960], [570, 960]].map(([x, y]) => { mk("rect", { x: x - 6, y: y - 6, width: 132, height: 132, fill: "#1f302b" }, hz); return mk("rect", { x: x + 8, y: y + 8, width: 104, height: 104, fill: "#3b4a52" }, hz); });
      mk("rect", { x: 414, y: 1104, width: 112, height: 196, fill: "#1f302b" }, hz); mk("rect", { x: 422, y: 1112, width: 96, height: 188, fill: "#a45a2a" }, hz);
      const glow = mk("circle", { cx: 560, cy: 1080, r: 90, fill: "#f6d27a", opacity: 0 }, hz);
      const lamp = mk("circle", { cx: 560, cy: 1080, r: 14, fill: "#5b625e" }, hz);
      wins.forEach((w, k) => fillTo(w, "#3b4a52", "#f6d27a", 41.12 + k * .1, .15));
      fillTo(lamp, "#5b625e", "#fff6d8", 41.3, .1);
      tl.fromTo(glow, { opacity: 0 }, { opacity: .35, duration: .2, immediateRender: false }, 41.3);
      // estrela cadente
      const sh = mk("path", { d: "M0 0 L-180 70", stroke: "#fff6d8", "stroke-width": 5, "stroke-linecap": "round", opacity: 0 }, sk);
      S(sh, { attr: { transform: "translate(980 90)" } });
      tl.fromTo(sh, { opacity: 0 }, { opacity: 1, duration: .08, immediateRender: false }, 44.15);
      TR(sh, "translate(980 90)", "translate(260 370)", .55, "power1.in", 44.15);
      tl.fromTo(sh, { opacity: 1 }, { opacity: 0, duration: .15, immediateRender: false }, 44.6);
    }),
  },
  B: {
    name: "Planta azul com carimbo",
    desc: "O final vira uma folha de planta azul, igual às do passo 2: moldura branca, cotas em volta do logo e carimbo de folha embaixo (PROJECT: YOUR HOME · SHEET A-5). O Call now vira um carimbo dourado.",
    code: fn(() => {
      S("#ov5", { background: "#1d4f7a" });
      Object.assign($("#gr5").style, { backgroundImage: "linear-gradient(rgba(207,227,242,.16) 2px,transparent 2px),linear-gradient(90deg,rgba(207,227,242,.16) 2px,transparent 2px)" });
      Object.assign($("#lg5 .mk").style, { stroke: "#f3cb88" });
      const bp = svgIn(ov5);
      const L = (d, t, dur, w) => { const p = mk("path", { d: d, fill: "none", stroke: "#e8f3fb", "stroke-width": w || 4, "stroke-linecap": "round", pathLength: 1, "stroke-dasharray": 1 }, bp); draw(p, t, dur, 1, "power1.inOut"); return p; };
      L("M40 40 H1040 V1880 H40 Z", 39.15, .6, 5);
      L("M60 60 H1020 V1860 H60 Z", 39.25, .6, 2);
      // cotas em volta do logo
      L("M300 470 H780 M300 452 V488 M780 452 V488", 40.0, .35, 3);
      L("M230 540 V960 M212 540 H248 M212 960 H248", 40.1, .35, 3);
      const tx = (x, y, s, f, rot, t) => { const e = mk("text", { x: x, y: y, "text-anchor": "middle", fill: "#e8f3fb", "font-family": "Archivo", "font-weight": 700, "font-size": f, transform: rot ? `rotate(-90 ${x} ${y})` : "" }, bp); e.textContent = s; fadeIn(e, t, .3); return e; };
      tx(540, 455, "16'-0\"", 28, 0, 40.3); tx(210, 750, "12'-6\"", 28, 1, 40.35);
      // carimbo da folha
      L("M60 1700 H1020 M420 1700 V1860 M760 1700 V1860", 40.4, .4, 3);
      tx(240, 1760, "PROJECT", 22, 0, 40.6); tx(240, 1810, "YOUR HOME", 34, 0, 40.65);
      tx(590, 1760, "SHEET", 22, 0, 40.7); tx(590, 1810, "A-5", 34, 0, 40.75);
      tx(890, 1760, "DATE", 22, 0, 40.8); tx(890, 1810, "TODAY", 34, 0, 40.85);
      // botão vira carimbo
      Object.assign($("#bt5").style, { background: "transparent", color: "#f3cb88", border: "8px solid #f3cb88", boxShadow: "none", lineHeight: "120px" });
      S("#bt5", { rotation: -4 });
    }),
  },
  C: {
    name: "Cartão de visita na mesa",
    desc: "Continua na mesa de madeira da oferta: a mesma mão coloca um cartão de visita creme da Lima na mesa. Logo, número, selo e Call now aparecem impressos no cartão.",
    code: fn(() => {
      S("#gr5", { opacity: 0 });
      const wd = svgIn(ov5, $("#gr5"));
      for (let i = 0; i < 13; i++) { mk("rect", { x: 0, y: i * 150, width: 1080, height: 150, fill: i % 2 ? "#8b5a36" : "#966240" }, wd); mk("line", { x1: 0, y1: i * 150, x2: 1080, y2: i * 150, stroke: "#6e4428", "stroke-width": 3 }, wd);
        for (let k = 0; k < 3; k++) { const y = i * 150 + 30 + k * 40; mk("path", { d: "M0 " + y + " C 300 " + (y - 12) + ", 600 " + (y + 14) + ", 1080 " + (y - 6), fill: "none", stroke: "#7a4c2e", "stroke-width": 2, opacity: .5 }, wd); } }
      const mug = mk("g", {}, wd);
      mk("circle", { cx: 990, cy: 230, r: 80, fill: "#e9e4d8" }, mug); mk("circle", { cx: 990, cy: 230, r: 62, fill: "#4a2c1a" }, mug);
      mk("rect", { x: 1060, y: 214, width: 50, height: 32, rx: 14, fill: "#e9e4d8" }, mug);
      // cartão creme atrás do conteúdo
      const card = document.createElement("div");
      Object.assign(card.style, { position: "absolute", left: "80px", top: "430px", width: "920px", height: "1250px", borderRadius: "28px", background: "#f4f1e8", boxShadow: "0 30px 60px rgba(0,0,0,.45)", border: "3px solid #2e4a40" });
      card.innerHTML = '<div style="position:absolute;left:24px;right:24px;top:24px;bottom:24px;border:2px solid rgba(46,74,64,.35);border-radius:18px"></div>';
      const hb = document.createElement("div"); Object.assign(hb.style, { position: "absolute", left: "80px", top: "430px", width: "920px", height: "1250px", pointerEvents: "none" });
      hb.innerHTML = '<svg viewBox="0 0 520 520" style="position:absolute;left:820px;top:485px;width:520px;height:520px;overflow:visible">__ARM__</svg>';
      const ov = $("#ov5"); ov.appendChild(card); ov.appendChild(hb);
      const from = { x: 1150, y: 260, rotation: 16 }, to = { x: 0, y: 0, rotation: -1.5 };
      S([card, hb], from);
      tl.fromTo([card, hb], from, Object.assign({ duration: .4, ease: "power3.out", immediateRender: false }, to), 39.0);
      tl.fromTo(hb, { x: 0, y: 0, rotation: -1.5 }, { x: 900, y: 600, rotation: 8, duration: .32, ease: "power2.in", immediateRender: false }, 39.45);
      S("#pc5", { rotation: -1.5 });
      // texto impresso: tinta escura no papel
      Object.assign($("#lg5 .l1").style, { color: "#18211e" }); Object.assign($("#lg5 .l2").style, { color: "#5b625e" });
      Object.assign($("#lg5 .mk").style, { stroke: "#a45a2a" });
      S("#num5", { color: "#18211e" }); S("#e5", { color: "#5b625e" });
    }).replace("__ARM__", ARM),
  },
  D: {
    name: "Celular ligando",
    desc: "O logo sobe e um celular entra de baixo; o número é digitado na tela junto com a fala, e o Call now vira o botão verde de ligar, com ondas de chamada.",
    code: fn(() => {
      S("#lg5", { y: -330, scale: .72 });
      const ph = document.createElement("div");
      Object.assign(ph.style, { position: "absolute", left: "220px", top: "640px", width: "640px", height: "1220px", borderRadius: "78px", background: "#0e1714", boxShadow: "0 40px 80px rgba(0,0,0,.5)", border: "4px solid #3d544b" });
      ph.innerHTML = '<div style="position:absolute;left:22px;right:22px;top:22px;bottom:22px;border-radius:58px;background:linear-gradient(180deg,#263d35,#1a2b25)"></div>' +
        '<div style="position:absolute;left:250px;top:44px;width:140px;height:34px;border-radius:17px;background:#0e1714"></div>' +
        '<div style="position:absolute;left:0;right:0;top:150px;text-align:center;font:700 34px/1 var(--f);color:#b9c0bb;letter-spacing:.06em">Lima Innovations</div>' +
        '<div style="position:absolute;left:0;right:0;top:200px;text-align:center;font:600 26px/1 var(--f);color:#7f8a85;letter-spacing:.2em">MOBILE</div>';
      pc5.insertBefore(ph, pc5.firstChild);
      S(ph, { y: 1300 });
      tl.fromTo(ph, { y: 1300 }, { y: 0, duration: .5, ease: "back.out(1.2)", immediateRender: false }, 40.5);
      S(row5, { y: -170, scale: .6 });
      S("#e5", { y: -30, scale: .8 });
      Object.assign($("#bt5").style, { background: "#3fa45b", boxShadow: "0 18px 50px rgba(63,164,91,.45)" });
      S("#bt5", { y: 60 });
      // ondas de chamada saindo do botão
      const wv = svgIn(pc5);
      for (let k = 0; k < 6; k++) { const c = mk("rect", { x: 540 - 170, y: 1598 - 68, width: 340, height: 136, rx: 68, fill: "none", stroke: "#3fa45b", "stroke-width": 5 }, wv);
        S(c, { opacity: 0, transformOrigin: "540px 1598px" });
        tl.fromTo(c, { scale: 1, opacity: .8, transformOrigin: "540px 1598px" }, { scale: 1.5, opacity: 0, duration: .7, ease: "power2.out", immediateRender: false }, 44.5 + k * .3); }
    }),
  },
};

export const LOOPS = [
  { label: "final inteiro", from: 35.2, to: 42.27 },
  { label: "telefone + Call now", from: 37.0, to: 42.27 },
];

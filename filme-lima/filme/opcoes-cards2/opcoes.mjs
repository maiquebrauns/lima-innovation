// /comparar · passo 2 na mesa: base = opção C da rodada mesa2 (rajada de vento limpa a mesa + folhas de desenho creme).
// Só muda como as 3 folhas chegam na mesa. Chegada de cada uma perto de 20,3 / 21,95 / 22,5 (código).
import { COMMON as C0, OPTIONS as O0 } from "../opcoes-mesa2/opcoes.mjs";
const fn = f => { const s = f.toString(); return s.slice(s.indexOf("{") + 1, s.lastIndexOf("}")); };
const baseC = O0.C.code.replace("place(0); place(1); place(2);", "");
if (baseC === O0.C.code) throw new Error("não achei as chamadas place() na opção C");

export const PREFIXO = "cards2";
export const TITULO = "Passo 2 · como as folhas chegam na mesa";
export const SUB = "Vento limpando a mesa e folhas creme iguais em todas (opção C). Muda só a animação das folhas entrando.";
export const START = "/* ===== CENA 5 ===== */";
export const END = "/* ===== fim da cena 5 ===== */";
export const ATUAL = { name: "Como está hoje no filme", desc: "Ainda sem a mesa no passo 2 (fundo verde e polaroids)." };
export const COMMON = C0 + "\n" + baseC;

export const OPTIONS = {
  A: {
    name: "Arremessadas deslizando",
    desc: "Cada folha é jogada de fora da tela, gira e desliza pela madeira até parar no lugar, com uma balançadinha no fim.",
    code: fn(() => {
      P.forEach((p, i) => { const [x, y, r] = POS[i], sx = i % 2 ? 1350 : -1350, sr = r + (i % 2 ? 150 : -150), t = TIN[i] - .2;
        S(p, { x: sx, y: y + 650, rotation: sr, opacity: 1 });
        tl.fromTo(p, { x: sx, y: y + 650, rotation: sr }, { x: x, y: y, rotation: r, duration: .62, ease: "power4.out", immediateRender: false }, t);
        tl.fromTo(p, { rotation: r }, { rotation: r + (i % 2 ? -2.5 : 2.5), duration: .1, yoyo: true, repeat: 1, ease: "sine.inOut", immediateRender: false }, t + .55); });
    }),
  },
  B: {
    name: "Distribuídas como cartas",
    desc: "Um monte de folhas viradas aparece embaixo; cada uma é distribuída virando no ar (mostra o verso verde com o símbolo da Lima e depois a foto) e cai no lugar.",
    code: fn(() => {
      P.forEach((p, i) => { const [x, y, r] = POS[i], t = TIN[i] - .15;
        const cv = document.createElement("div");
        Object.assign(cv.style, { position: "absolute", inset: "0", background: "#2e4a40", border: "10px solid #f4f1e8", display: "flex", alignItems: "center", justifyContent: "center" });
        cv.innerHTML = '<svg viewBox="0 0 40 32" style="width:220px;height:176px;fill:none;stroke:#c8743e;stroke-width:2.6;stroke-linecap:round;stroke-linejoin:round"><path d="M4 26L16 8L24 18L30 10L38 26"/><path d="M12 26L16 20L20 26"/></svg>';
        $(p).appendChild(cv);
        S(p, { transformPerspective: 1600, x: (i - 1) * 8, y: 860 - i * 10, rotation: 0, rotationY: 180, scale: .85, opacity: 0 });
        tl.fromTo(p, { opacity: 0, y: 1100 - i * 10 }, { opacity: 1, y: 860 - i * 10, duration: .3, ease: "back.out(1.6)", immediateRender: false }, 20.05 + i * .06);
        tl.fromTo(p, { x: (i - 1) * 8, y: 860 - i * 10, rotation: 0, rotationY: 180, scale: .85 }, { x: x, y: y, rotation: r, rotationY: 0, scale: 1, duration: .5, ease: "power3.out", immediateRender: false }, t);
        S(cv, { opacity: 1 }); tl.set(cv, { opacity: 0 }, t + .2); });
    }),
  },
  C: {
    name: "Caem como papel",
    desc: "As folhas descem do alto balançando de um lado para o outro como papel no ar, e assentam na mesa com um quique leve.",
    code: fn(() => {
      P.forEach((p, i) => { const [x, y, r] = POS[i], land = TIN[i] + .1, t0 = Math.max(20.08, land - .9), n = 4, seg = (land - t0) / n;
        let px = x + 160, py = y - 1300, pr = r + 20;
        S(p, { x: px, y: py, rotation: pr, opacity: 1 });
        for (let k = 1; k <= n; k++) { const last = k === n, nx = last ? x : x + (k % 2 ? -140 : 140) * (1 - k / n), ny = y - 1300 * (1 - k / n), nr = last ? r : r + (k % 2 ? -18 : 18);
          tl.fromTo(p, { x: px, y: py, rotation: pr }, { x: nx, y: ny, rotation: nr, duration: seg, ease: last ? "power2.in" : "sine.inOut", immediateRender: false }, t0 + (k - 1) * seg);
          px = nx; py = ny; pr = nr; }
        tl.fromTo(p, { y: y }, { y: y - 14, duration: .1, yoyo: true, repeat: 1, ease: "power2.out", immediateRender: false }, land); });
    }),
  },
  D: {
    name: "Batem e levam tachinha",
    desc: "Cada folha bate na mesa vindo de perto da câmera, com um tranco; logo depois uma tachinha cedar cai e prende a folha no lugar.",
    code: fn(() => {
      P.forEach((p, i) => { const [x, y, r] = POS[i], t = TIN[i];
        S(p, { x: x, y: y, rotation: r - 16, scale: 2.3, opacity: 0 });
        tl.fromTo(p, { rotation: r - 16, scale: 2.3, opacity: 0 }, { rotation: r, scale: 1, opacity: 1, duration: .24, ease: "power3.in", immediateRender: false }, t - .1);
        shake("#cam3", t + .14, .9);
        const cx = 540 + x - Math.sin(r * Math.PI / 180) * 290, cy = 470 + y + 34;
        const pin = mk("g", {}, top3);
        mk("ellipse", { cx: 6, cy: 10, rx: 20, ry: 12, fill: "rgba(0,0,0,.3)" }, pin);
        mk("circle", { cx: 0, cy: 0, r: 20, fill: "#a45a2a" }, pin); mk("circle", { cx: -6, cy: -6, r: 7, fill: "#e0915a" }, pin);
        S(pin, { attr: { transform: "translate(" + cx + " " + cy + ") scale(0)" } });
        TR(pin, "translate(" + cx + " " + cy + ") scale(3)", "translate(" + cx + " " + cy + ") scale(1)", .14, "power3.in", t + .22);
        tl.fromTo(p, { rotation: r }, { rotation: r + 1.5, duration: .07, yoyo: true, repeat: 1, ease: "sine.inOut", immediateRender: false }, t + .36); });
    }),
  },
};

export const LOOPS = [
  { label: "folhas chegando", from: 18.0, to: 21.2 },
  { label: "limpeza + passo 2", from: 16.8, to: 24.0 },
];

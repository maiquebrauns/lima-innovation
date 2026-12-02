// Gera as tags <audio> dos efeitos a partir da lista abaixo (tempos do código, 1x) e grava em index.html
// entre <!-- EFEITOS --> e <!-- fim dos efeitos -->. start = evento/VEL - peak_at. Rode: node assets/audio/sfx/encaixar.mjs
import fs from "fs";
const VEL = 1.1, dir = new URL(".", import.meta.url), root = new URL("../../../", dir);
const prep = JSON.parse(fs.readFileSync(new URL("_prep.json", dir)));
const PEAK = { "martelo-a": .086, "martelo-b": .085, "martelo-c": .091 };
const DUR = { "martelo-a": .42, "martelo-b": .42, "martelo-c": .42 };
const pk = s => PEAK[s] ?? prep[s].peak_at, du = s => DUR[s] ?? prep[s].dur;
// falas (tempo real) para baixar o efeito a 65% quando toca junto
const VO = [[0.273, 4.808], [5.636, 1.883], [8.091, 4.667], [13.455, 4.16], [18.273, 5.102], [24.091, 5.167], [29.818, 3.274], [33.636, 1.608], [35.818, 4.959]];
// [evento em tempo de código, som, volume, o que acontece na tela]
const EV = [
  [0, "vento", .3, "vento da cena 1 (some quando a casa é refeita)"],
  [1.95, "madeira-estala", .3, "tábua de siding descasca"],
  [2.45, "fumaca", 0.25, "tábua solta com fumaça"],
  [2.87, "tabua-cai", .38, "tábua bate no chão"],
  [2.9, "fumaca", 0.30, "fumaça da tábua no chão"],
  [3.75, "madeira-estala", .35, "deck racha"],
  [4.05, "madeira-estala", .45, "última perna quebra e tomba"],
  [4.4, "deck-desaba", .42, "deck bate no chão"],
  [4.43, "fumaca", 0.35, "fumaça do deck"],
  [6.25, "impacto", .5, "casa treme: Your home deserves better"],
  [9.5, "martelo-a", .35, "letra L cai"], [9.67, "martelo-a", .37, "letra I cai"], [9.84, "martelo-a", .39, "letra M cai"], [10.01, "martelo-a", .42, "letra A cai"],
  [10.05, "whoosh", .25, "martelo entra"],
  [10.45, "martelo-b", .45, "martelo na janela"], [10.7, "martelo-c", .5, "martelo na janela (encaixa)"],
  [11.05, "martelo-b", .45, "martelo na porta"], [11.3, "martelo-c", .5, "martelo na porta (gira)"],
  [12.45, "tabua-cai", .3, "tábuas do deck novo pousam"],
  [12.55, "martelo-b", .45, "martelo no deck"], [12.85, "martelo-c", .5, "martelo no deck (DONE)"],
  [13.14, "martelo-a", .3, "prego 1"], [13.26, "martelo-a", .3, "prego 2"], [13.38, "martelo-a", .32, "prego 3"], [13.5, "martelo-a", .34, "prego 4"],
  [14.2, "whoosh", .5, "câmera mergulha: saída da cena 3"],
  [14.6, "papel", .45, "folha desliza na mesa"],
  [15.0, "lapis-risca", .35, "lápis desenha a casa na folha", "ini"],
  [16.95, "trena", .2, "trena abre e estica 40 ft"],
  [17.2, "whoosh", .3, "prancheta sobe"],
  [17.7, "lapis-check", .35, "lápis marca o check 1 (YOUR QUOTE)"], [18.0, "lapis-check", .35, "lápis marca o check 2"], [18.3, "lapis-check", .38, "lápis marca o check 3"],
  [18.55, "carimbo", .65, "carimbo FREE"],
  [19.38, "whoosh", .55, "folha, prancheta e texto saem juntos"],
  [19.95, "whoosh", .3, "mão traz a folha 1"], [20.3, "papel", .5, "folha 1 na mesa"],
  [21.6, "whoosh", .3, "mão traz a folha 2"], [21.95, "papel", .5, "folha 2 na mesa"],
  [22.15, "whoosh", .3, "mão traz a folha 3"], [22.5, "papel", .5, "folha 3 na mesa"],
  [25.88, "whoosh", .4, "wipe: saída da cena 5"],
  [27.15, "carimbo", .65, "selo SINCE 2000"],
  [27.95, "sinos-sobem", .4, "casinhas cinzas enchem o mapa"],
  [28.75, "sino", .36, "Loveland (home base)"], [29.15, "sino-b", .36, "Greeley"], [29.45, "sino-c", .36, "Longmont"],
  [29.75, "sino-d", .36, "Denver"], [30.05, "sino-b", .36, "Fort Collins"], [30.2, "whoosh", .18, "rota acende pela I-25"], [31.0, "sino-d", .4, "Colorado Springs"],
  [32.25, "whoosh", .5, "zoom no mapa: saída da cena 6"],
  [32.75, "neve", .4, "neve cai no telhado (SNOW)", "ini"],
  [33.75, "chuva", .4, "chuva lava a neve (RAIN)", "ini"],
  [34.85, "passaros", .4, "sol nasce e passarinhos cruzam (SUN)", "ini"],
  [35.1, "impacto", .32, "placa BUILT TO LAST crava no chão"],
  [35.1, "tabua-cai", .32, "madeira da placa"],
  [35.13, "fumaca", 0.30, "poeira da placa"],
  [36.45, "whoosh", .45, "mesa sobe: saída da cena 7"],
  [36.7, "whoosh", .3, "mão traz a prancheta"],
  [37.1, "papel", .45, "prancheta na mesa"],
  [37.35, "carimbo", .7, "carimbo FREE da oferta"],
  [39.0, "whoosh", .45, "saída da cena 8"],
  [44.05, "impacto", .3, "botão Call now"],
  [44.15, "whoosh", .25, "estrela cadente"],
];
// todos os efeitos 25% mais baixos (pedido de 01/12)
const GERAL = .75;
const busy = {}; // faixas 20, 21, 22... abertas conforme os efeitos se sobrepõem
const cues = [];
const tags = EV.map(([tc, s, v, tela, modo], n) => {
  const ev = tc / VEL, start = Math.max(0, modo === "ini" ? ev : ev - pk(s)), end = start + du(s);
  const voz = VO.some(([a, d]) => ev >= a && ev <= a + d);
  const vol = +(v * GERAL * (voz && s !== "vento" ? .65 : 1)).toFixed(3);
  let tr = 20; while (busy[tr] !== undefined && busy[tr] > start + 1e-3) tr++; busy[tr] = end;
  const id = "sfx" + String(n + 1).padStart(2, "0");
  cues.push({ n: n + 1, pico: +ev.toFixed(3), start: +start.toFixed(3), som: s, vol, faixa: tr, tela });
  return `<!-- ${tela} --><audio id="${id}" class="clip" src="assets/audio/sfx/${s}.wav" data-start="${start.toFixed(3)}" data-duration="${du(s)}" data-track-index="${tr}" data-volume="${vol}"></audio>`;
});
fs.writeFileSync(new URL("_cues.json", dir), JSON.stringify(cues, null, 1));
const f = new URL("index.html", root); let h = fs.readFileSync(f, "utf8");
const A = "<!-- EFEITOS -->", B = "<!-- fim dos efeitos -->", block = A + "\n" + tags.join("\n") + "\n" + B;
if (h.includes(A)) { const i = h.indexOf(A), j = h.indexOf(B) + B.length; h = h.slice(0, i) + block + h.slice(j); }
else h = h.replace(/(<!-- S9 · telefone -->.*\n)/, "$1" + block + "\n");
fs.writeFileSync(f, h); console.log(tags.length + " efeitos encaixados");

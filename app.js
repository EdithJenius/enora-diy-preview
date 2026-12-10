"use strict";
const woo = window.ENORA_WOO || null;
const { stones, policies } = window.ENORA_DATA;
const colors = [
  "ピンク系",
  "ホワイト系",
  "イエロー系",
  "ブルー系",
  "グリーン系",
  "ブラック系",
  "パープル系",
  "レッド系",
];
const shades = [
  "#dc93a8",
  "#d8d1c6",
  "#dca54d",
  "#78aebd",
  "#80a68a",
  "#5c535f",
  "#a38ab9",
  "#aa6670",
];
const washes = [
  "#f1dcda",
  "#eee8dc",
  "#f3e5c9",
  "#dee8e9",
  "#e1e9dd",
  "#e0dbdd",
  "#e9e1ed",
  "#eedcdd",
];
const threads = [
  ["白", "#fff"],
  ["ライトピンク", "#edb6ca"],
  ["パープル", "#a082bd"],
  ["スカイブルー", "#99cde7"],
  ["レモンイエロー", "#fae48c"],
  ["グラスグリーン", "#8fbc79"],
  ["ブラック", "#3e3941"],
  ["レッド", "#bd5159"],
  ["ロイヤルブルー", "#466abb"],
];
const meanings = [
  "守護",
  "恋愛運",
  "金運",
  "癒し",
  "人間関係",
  "仕事運",
  "浄化・調和",
  "勇気・自信",
  "直感・知性",
  "幸運",
];
const questions = [
  [
    "最近の気持ちに一番近いものは？",
    [
      "少し疲れている",
      "不安を感じる",
      "前向きな気持ち",
      "新しいことに挑戦したい",
      "穏やかに過ごしたい",
    ],
  ],
  [
    "今、あなたが一番気になっていることは？",
    ["恋愛", "仕事", "お金", "人間関係", "将来", "自分自身"],
  ],
  ["今、一番大切にしたい願いは？", meanings],
  [
    "今の自分に必要だと感じるものは？",
    ["安心感", "愛情", "自信", "行動力", "心の余裕", "新しいチャンス"],
  ],
  ["今、直感で惹かれる色は？", colors],
];
const secondary = [[3, 0, 9, 7, 6], [1, 5, 2, 4, 8, 3], [], [0, 1, 7, 5, 3, 9]];
const icons = {
  bag: '<path d="M4 7.5h16l-1 13H5z"/><path d="M8.5 8V6a3.5 3.5 0 0 1 7 0v2"/>',
  menu: '<path d="M3 6h18M3 12h18M3 18h18"/>',
  arrow: '<path d="M3 12h17m-6-6 6 6-6 6"/>',
};
const icon = (k) =>
  `<svg class="icon" aria-hidden="true" viewBox="0 0 24 24">${icons[k]}</svg>`;
const e = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );
const yen = (n) => "¥" + n.toLocaleString("ja-JP"),
  stage = document.querySelector("#app");
const tagList = (s) => meanings.filter((m) => s.tags.includes(m));
const nameShape = (i) =>
  shades[Math.max(0, colors.indexOf(stones[i].colors[0]))];
const price = (i, mm) => ({ 6: 140, 8: 210, 10: 300 })[mm] + (i % 5) * 35;
const beadPrice = (b) => b.unitPrice ?? price(b.id, b.mm);
const total = (beads) => beads.reduce((v,b) => v + beadPrice(b),0);
const length = (beads) => beads.reduce((v, b) => v + (b.threadLength ?? b.mm), 0) / 10;
const navs = [
  ["home", "ホーム"],
  ["studio", "DIY工房"],
  ["catalog", "天然石図鑑"],
  ["shop", "完成品"],
  ["quiz", "エネルギー診断"],
];
function read(key, def) {
  try {
    return JSON.parse(localStorage.getItem((woo ? "enora-woo-" : "enora-preview-") + key)) ?? def;
  } catch {
    return def;
  }
}
function write(key, v) {
  try {
    localStorage.setItem((woo ? "enora-woo-" : "enora-preview-") + key, JSON.stringify(v));
  } catch {}
}
let design = read("design", { beads: [], thread: 0, wrist: 16 }),
  cart = read("cart", []),
  slide = 0,
  menu = false,
  selected = -1,
  designUndo = [],
  size = 8,
  filter = "",
  meaning = "",
  quiz = 0,
  answers = [],
  gift = false,
  region = "other",
  discount = false,
  sound = window.EnoraSound?.preference(read("sound",true)) ?? read("sound",true);
function mainPage() {
  const route = location.hash.slice(1).split("/")[0];
  if (route === "catalog") return "studio";
  return route || "home";
}
const button = (action, label, style = "mini", extra = "") =>
  `<button type="button" class="${style}" data-act="${action}" ${extra}>${label}</button>`;
const cta = (url, txt, style = "primary") =>
  `<a class="${style}" href="#${url}">${txt} ${icon("arrow")}</a>`;
const brand =
  '<img class="brandLogo" src="images/wordmark.png" alt="ENORA-DIY">';
const dot = (id, style = "") =>
  `<i class="orb" style="--stone:${nameShape(id)};${style}"></i>`;
function say(s) {
  document.querySelector("#announce").textContent = s;
}
function snapshot() {
  designUndo.push(structuredClone(design));
  if (designUndo.length > 50) designUndo.shift();
}
function go(route) {
  if (location.hash === "#" + route) render();
  else location.hash = route;
}
function opts(items, chosen, empty) {
  return (
    (empty ? `<option value="">${empty}</option>` : "") +
    items
      .map(
        (v) =>
          `<option value="${e(v)}" ${v === chosen ? "selected" : ""}>${e(v)}</option>`,
      )
      .join("")
  );
}
function recommendations() {
  const target = meanings[answers[2]],
    c = colors[answers[4]],
    extras = [0, 1, 3].map((i) => meanings[secondary[i][answers[i]]]);
  return (woo ? woo.materials.filter(s=>!s.group) : stones)
    .map((s, id) => ({
      s,
      id,
      score:
        Number(s.colors.includes(c)) * 4 + extras.filter((t) => tagList(s).includes(t)).length,
    }))
    .filter(({ s }) => tagList(s).includes(target))
    .sort((a, b) => b.score - a.score || a.id - b.id)
    .slice(0, 3);
}
function shippingFee(destination, discountedSubtotal) {
  return destination === "okinawa" && discountedSubtotal <= 20000 ? 2000 : 0;
}
function render() {
  const routes = {
    home: RefHome.home,
    popular: RefHome.popular,
    studio: RefStudio.studio,
    quiz: RefStudio.quiz,
    zodiac: RefStudio.quiz,
    elements: RefStudio.quiz,
    birthday: RefStudio.birthday,
    "size-guide": RefStudio.sizeGuide,
    shop: RefShop.shop,
    product: RefShop.product,
    cart: RefShop.cart,
    checkout: RefShop.checkout,
    ...window.RefPages?.routes,
  };
  const key = mainPage();
  if (["quiz","zodiac","elements"].includes(key) && document.body.dataset.page !== key) RefStudio.resetQuiz();
  if (woo) {
    const native = {shop:woo.shop,cart:woo.cart,checkout:woo.checkout,account:woo.account,login:woo.account,register:woo.account,forgot:woo.account,blog:woo.blog,tracking:woo.tracking};
    if (key === "policy" || key === "contact") {
      const slug = key === "contact" ? key : location.hash.split("/")[1];
      if (Object.hasOwn(woo.policies || {}, slug)) { location.replace(woo.policies[slug]); return; }
    }
    if (native[key]) {location.replace(native[key]);return;}
    if (["birthday","product","post"].includes(key)) {location.replace("index.html"+location.hash);return;}
  }
  const draw = Object.hasOwn(routes, key) ? routes[key] : routes.home;
  document.body.dataset.page = key;
  stage.innerHTML =
    RefHome.header(key) +
    '<main id="main">' +
    draw() +
    "</main>" +
    RefHome.footer(key);
  RefHome.afterRender(key);
  document.title =
    (stage.querySelector("main h1, main h2")?.textContent?.trim() ||
      "天然石のブレスレット工房") + "｜ENORA-DIY";
}
const dialog = document.querySelector("#info");
dialog.querySelector(".close").onclick = () => dialog.close();
function show(html) {
  document.querySelector("#infoBody").innerHTML = html;
  dialog.showModal();
}
function add(i) {
  snapshot();
  design.beads.push({ id: i, mm: size });
  selected = design.beads.length - 1;
  write("design", design);
  say(stones[i].name + "を追加しました");
  playBeadSound();
}
let beadAudio;
function playBeadSound() {
  if(!sound)return;
  const Audio=window.AudioContext || window.webkitAudioContext;
  if(!Audio)return;
  try {
    beadAudio ??= new Audio();
    const context=beadAudio;
    const strike=()=>{
      const start=context.currentTime;
      const filter=context.createBiquadFilter();
      filter.type="lowpass";
      filter.frequency.value=4500;
      filter.connect(context.destination);
      const strength=0.6;
      const layers=[
        ["triangle",2500+800*Math.random(),0.4*strength,0.02,0.03],
        ["sine",700+300*Math.random(),0.7*strength,0.08,0.10]
      ];
      for(const [wave,frequency,volume,decay,end] of layers){
        const tone=context.createOscillator(), gain=context.createGain();
        tone.type=wave;
        tone.frequency.setValueAtTime(frequency,start);
        gain.gain.setValueAtTime(volume,start);
        gain.gain.exponentialRampToValueAtTime(0.001,start+decay);
        tone.connect(gain).connect(filter);
        tone.start(start);tone.stop(start+end);
        tone.onended=()=>{tone.disconnect();gain.disconnect();if(wave==="sine")filter.disconnect();};
      }
    };
    if(context.state==="running")strike();else context.resume().then(strike).catch(()=>{});
  } catch {}
}
function pageModules() {
  return [window.RefHome, window.RefStudio, window.RefShop, window.RefPages];
}
document.addEventListener("click", (ev) => {
  const el = ev.target.closest("[data-act]");
  if (el)
    pageModules().some((module) => module?.click?.(el.dataset.act, el, ev));
});
document.addEventListener("change", (ev) => {
  const el = ev.target;
  if (el.dataset.field)
    pageModules().some((module) => module?.change?.(el.dataset.field, el));
});
window.addEventListener("hashchange", () => {
  if (dialog.open) dialog.close();
  render();
  window.scrollTo({ top: 0, behavior: "instant" });
});
document.addEventListener("DOMContentLoaded", render, { once: true });

if (woo?.activityMode === "real") {
  async function reportStudioVisit() {
    if (document.hidden || !["studio","quiz","zodiac","elements","size-guide"].includes(mainPage())) return;
    let visitor=localStorage.getItem("enora-visitor");
    if(!visitor){visitor=crypto.randomUUID();localStorage.setItem("enora-visitor",visitor);}
    try {const response=await fetch(woo.ajax,{method:"POST",body:new URLSearchParams({action:"enora_ping",nonce:woo.nonce,visitor})});
      const result=await response.json();if(result.success)woo.activity=result.data;
    } catch {}
  }
  window.addEventListener("hashchange",reportStudioVisit);
  document.addEventListener("visibilitychange",reportStudioVisit);
  reportStudioVisit();setInterval(reportStudioVisit,60000);
}

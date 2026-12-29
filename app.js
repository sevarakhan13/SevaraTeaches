// ---------- holat (brauzerda saqlanadi) ----------
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem("st_" + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem("st_" + k, JSON.stringify(v)); } catch {} }
};

let lang = store.get("lang", "uz");
let level = store.get("level", "beginner");
let known = store.get("known", {});   // { "beginner:apple": true }
let wi = 0;                            // joriy kartochka

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const t = () => UI[lang];
// { uz, ru, en } obyektidan joriy tildagisini oladi; oddiy matn bo'lsa o'zini qaytaradi
const L = (v) => (v && typeof v === "object" ? v[lang] ?? v.uz : v);

// So'z tarjimasi: o'zbek → o'zbekcha, rus → ruscha, ingliz → ikkalasi
function wordTr([, uz, ru]) {
  return lang === "uz" ? uz : lang === "ru" ? ru : `${uz} · ${ru}`;
}
// Misol tarjimasi: [en, uz, ru]
function exTr([, uz, ru]) {
  return lang === "uz" ? uz : lang === "ru" ? ru : `${uz} · ${ru}`;
}

// ---------- navigatsiya ----------
function go(page) {
  document.querySelectorAll(".page").forEach((p) => p.classList.toggle("active", p.id === page));
  document.querySelectorAll(".tabs button").forEach((b) => b.classList.toggle("active", b.dataset.go === page));
  if (page === "quiz") startQuiz();
  window.scrollTo(0, 0);
}
document.addEventListener("click", (e) => {
  const g = e.target.closest("[data-go]");
  if (g) { e.preventDefault(); go(g.dataset.go); return; }
  const l = e.target.closest("[data-lang]");
  if (l) setLang(l.dataset.lang);
});

// ---------- til ----------
let switching = false;
const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

async function setLang(v) {
  if (!UI[v] || v === lang) return;
  lang = v;
  store.set("lang", lang);
  movePill();                                   // pill darhol siljiy boshlaydi
  if (switching) return;                        // tez-tez bosilsa: oxirgi tanlangan til ko'rsatiladi
  switching = true;
  let shown;
  do {
    if (!reduceMotion) {
      document.body.classList.remove("lang-in");
      document.body.classList.add("lang-out");    // 1) matnlar sekin yo'qoladi
      await wait(320);
    }
    shown = lang;
    renderAll();                                  // 2) yangi tilga almashtiriladi (eng oxirgi tanlov)
    if (qs.length) renderQ();
    if (!reduceMotion) {
      document.body.classList.add("lang-in");
      document.body.classList.remove("lang-out"); // 3) matnlar sekin qaytib chiqadi
      await wait(450);
      document.body.classList.remove("lang-in");
    }
  } while (shown !== lang);                       // animatsiya paytida boshqa til tanlangan bo'lsa, unga ham o'tadi
  switching = false;
}

// Tanlangan til tugmasi ostidagi "pill"ni joyiga siljitadi
function movePill() {
  const btn = document.querySelector(`#langSwitch button[data-lang="${lang}"]`);
  const pill = $("langPill");
  if (!btn || !pill) return;
  pill.style.width = btn.offsetWidth + "px";
  pill.style.transform = `translateX(${btn.offsetLeft}px)`;
  document.querySelectorAll("#langSwitch button").forEach((b) => b.classList.toggle("active", b === btn));
}
window.addEventListener("resize", movePill);

function renderStatic() {
  document.documentElement.lang = lang;
  document.querySelectorAll("[data-t]").forEach((el) => {
    const v = t()[el.dataset.t];
    if (typeof v === "string") el.textContent = v;
  });
  movePill();
}

// ---------- daraja ----------
$("levelSelect").value = level;
$("levelSelect").addEventListener("change", (e) => {
  level = e.target.value;
  store.set("level", level);
  wi = 0;
  qs = [];
  renderAll();
});

function renderAll() {
  renderStatic();
  ["wordsLevel", "grammarLevel", "quizLevel"].forEach((id) => ($(id).textContent = LEVELS[level]));
  renderWord();
  renderWordList();
  renderLessons();
  renderStat();
}

function renderStat() {
  const total = WORDS[level].length;
  const k = WORDS[level].filter((w) => known[level + ":" + w[0]]).length;
  const best = store.get("best_" + level, null);
  $("homeStat").textContent =
    `${LEVELS[level]}: ${t().learned(k, total)}` + (best !== null ? ` · ${t().best_score(best)}` : "");
}

// ---------- lug'at ----------
function renderWord() {
  const list = WORDS[level];
  const w = list[wi];
  const isKnown = !!known[level + ":" + w[0]];
  $("fWord").textContent = w[0];
  $("fEx").textContent = w[3];
  // yangi so'zga o'tganda tarjima animatsiyasiz yashirinadi (javob ko'rinib qolmasligi uchun)
  $("fTr").style.transition = "none";
  $("flash").classList.remove("open");
  $("fTr").textContent = wordTr(w);
  void $("fTr").offsetWidth;
  $("fTr").style.transition = "";
  $("flash").classList.toggle("known", isKnown);
  $("wCount").textContent = `${wi + 1} / ${list.length}`;
  $("knowW").textContent = isKnown ? t().unknow : t().know;
}

function renderWordList() {
  $("wordList").innerHTML = WORDS[level]
    .map((w) =>
      `<tr><td class="${known[level + ":" + w[0]] ? "ok" : ""}">${esc(w[0])}</td><td>${esc(wordTr(w))}</td><td class="hint">${esc(w[3])}</td></tr>`)
    .join("");
}

function say(text) {
  if (!("speechSynthesis" in window)) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  u.lang = "en-US";
  u.rate = 0.85;
  speechSynthesis.speak(u);
}

$("flash").addEventListener("click", () => $("flash").classList.toggle("open"));
$("prevW").addEventListener("click", () => { wi = (wi - 1 + WORDS[level].length) % WORDS[level].length; renderWord(); });
$("nextW").addEventListener("click", () => { wi = (wi + 1) % WORDS[level].length; renderWord(); });
$("sayW").addEventListener("click", () => say(WORDS[level][wi][0]));
$("knowW").addEventListener("click", () => {
  const key = level + ":" + WORDS[level][wi][0];
  if (known[key]) delete known[key]; else known[key] = true;
  store.set("known", known);
  renderWord();
  renderWordList();
  renderStat();
});

// ---------- grammatika ----------
function renderLessons() {
  const open = [...document.querySelectorAll("#lessons details")].map((d) => d.open);
  $("lessons").innerHTML = LESSONS[level]
    .map((l, i) => `
      <details ${(open.length ? open[i] : i === 0) ? "open" : ""}>
        <summary>${esc(l.title)}</summary>
        <p>${L(l.text)}</p>
        <div class="ex">${l.examples.map((ex) => `<div>${esc(ex[0])}</div><div class="tr">${esc(exTr(ex))}</div>`).join("")}</div>
      </details>`)
    .join("");
}

// ---------- test ----------
let qs = [], qi = 0, score = 0, picked = null;

function shuffle(a) {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

function startQuiz() {
  qs = shuffle(QUIZ[level]);
  qi = 0;
  score = 0;
  picked = null;
  renderQ();
}

function renderQ() {
  if (qi >= qs.length) return renderResult(false);
  const [q, opts, right, why] = qs[qi];
  $("quizBox").innerHTML = `
    <div class="q">
      <div class="q-top"><span>${t().question(qi + 1, qs.length)}</span><span>${t().correct_cnt(score)}</span></div>
      <div class="bar"><i style="width:${(qi / qs.length) * 100}%"></i></div>
      <div class="q-text">${esc(L(q))}</div>
      <div class="opts">${opts.map((o, i) => `<button data-i="${i}">${esc(o)}</button>`).join("")}</div>
      <div id="qAfter"></div>
    </div>`;
  const btns = $("quizBox").querySelectorAll(".opts button");
  if (picked !== null) return showAnswer(btns, right, why);
  btns.forEach((b) => b.addEventListener("click", () => {
    picked = +b.dataset.i;
    if (picked === right) score++;
    renderQ();
  }));
}

function showAnswer(btns, right, why) {
  btns.forEach((b) => (b.disabled = true));
  btns[right].classList.add("right");
  if (picked !== right) btns[picked].classList.add("wrong");
  $("qAfter").innerHTML = `
    <div class="explain">${picked === right ? t().right : t().wrong} ${esc(L(why))}</div>
    <div class="q-next"><button class="btn primary" id="qNext">${qi + 1 < qs.length ? t().next_q : t().see_result}</button></div>`;
  $("qNext").addEventListener("click", () => { qi++; picked = null; renderQ(); });
}

function renderResult() {
  const best = Math.max(score, store.get("best_" + level, 0));
  store.set("best_" + level, best);
  renderStat();
  const m = t().msgs;
  const msg = score >= 9 ? m[3] : score >= 7 ? m[2] : score >= 5 ? m[1] : m[0];
  $("quizBox").innerHTML = `
    <div class="q result">
      <div class="score">${score} / ${qs.length}</div>
      <p>${msg}</p>
      <p class="hint">${t().best(best, qs.length)}</p>
      <button class="btn primary" id="qAgain">${t().again}</button>
    </div>`;
  $("qAgain").addEventListener("click", startQuiz);
}

renderAll();

// ---------- holat (brauzerda saqlanadi) ----------
const store = {
  get(k, d) { try { return JSON.parse(localStorage.getItem("st_" + k)) ?? d; } catch { return d; } },
  set(k, v) { try { localStorage.setItem("st_" + k, JSON.stringify(v)); } catch {} }
};

let level = store.get("level", "beginner");
let known = store.get("known", {});   // { "beginner:apple": true }
let wi = 0;                            // joriy kartochka

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

// ---------- navigatsiya ----------
function go(page) {
  document.querySelectorAll(".page").forEach((p) => p.classList.toggle("active", p.id === page));
  document.querySelectorAll(".tabs button").forEach((b) => b.classList.toggle("active", b.dataset.go === page));
  if (page === "quiz") startQuiz();
  window.scrollTo(0, 0);
}
document.addEventListener("click", (e) => {
  const t = e.target.closest("[data-go]");
  if (t) { e.preventDefault(); go(t.dataset.go); }
});

// ---------- daraja ----------
$("levelSelect").value = level;
$("levelSelect").addEventListener("change", (e) => {
  level = e.target.value;
  store.set("level", level);
  wi = 0;
  renderAll();
});

function renderAll() {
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
    `${LEVELS[level]}: ${k} / ${total} so'z o'rganildi` + (best !== null ? ` · eng yaxshi test natijasi: ${best} / 10` : "");
}

// ---------- lug'at ----------
function renderWord() {
  const list = WORDS[level];
  const [w, tr, ex] = list[wi];
  $("fWord").textContent = w;
  $("fEx").textContent = ex;
  $("fTr").textContent = tr;
  $("flash").classList.remove("open");
  $("flash").classList.toggle("known", !!known[level + ":" + w]);
  $("wCount").textContent = `${wi + 1} / ${list.length}`;
  $("knowW").textContent = known[level + ":" + w] ? "↺ Qayta o'rganish" : "✓ Bilaman";
}

function renderWordList() {
  $("wordList").innerHTML = WORDS[level]
    .map(([w, tr, ex]) =>
      `<tr><td class="${known[level + ":" + w] ? "ok" : ""}">${esc(w)}</td><td>${esc(tr)}</td><td class="hint">${esc(ex)}</td></tr>`)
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
  $("lessons").innerHTML = LESSONS[level]
    .map((l, i) => `
      <details ${i === 0 ? "open" : ""}>
        <summary>${esc(l.title)}</summary>
        <p>${l.text}</p>
        <div class="ex">${l.examples.map(([en, uz]) => `<div>${esc(en)}</div><div class="tr">${esc(uz)}</div>`).join("")}</div>
      </details>`)
    .join("");
}

// ---------- test ----------
let qs = [], qi = 0, score = 0;

function shuffle(a) {
  a = a.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

function startQuiz() {
  qs = shuffle(QUIZ[level]);
  qi = 0;
  score = 0;
  renderQ();
}

function renderQ() {
  if (qi >= qs.length) return renderResult();
  const [q, opts, right] = qs[qi];
  $("quizBox").innerHTML = `
    <div class="q">
      <div class="q-top"><span>Savol ${qi + 1} / ${qs.length}</span><span>To'g'ri: ${score}</span></div>
      <div class="bar"><i style="width:${(qi / qs.length) * 100}%"></i></div>
      <div class="q-text">${esc(q)}</div>
      <div class="opts">${opts.map((o, i) => `<button data-i="${i}">${esc(o)}</button>`).join("")}</div>
      <div id="qAfter"></div>
    </div>`;
  $("quizBox").querySelectorAll(".opts button").forEach((b) =>
    b.addEventListener("click", () => answer(+b.dataset.i, right)));
}

function answer(i, right) {
  const btns = $("quizBox").querySelectorAll(".opts button");
  btns.forEach((b) => (b.disabled = true));
  btns[right].classList.add("right");
  if (i === right) score++; else btns[i].classList.add("wrong");
  $("qAfter").innerHTML = `
    <div class="explain">${i === right ? "✅ To'g'ri!" : "❌ Noto'g'ri."} ${esc(qs[qi][3])}</div>
    <div class="q-next"><button class="btn primary" id="qNext">${qi + 1 < qs.length ? "Keyingi savol →" : "Natijani ko'rish"}</button></div>`;
  $("qNext").addEventListener("click", () => { qi++; renderQ(); });
}

function renderResult() {
  const best = Math.max(score, store.get("best_" + level, 0));
  store.set("best_" + level, best);
  renderStat();
  const msg = score >= 9 ? "Ajoyib! 🌟" : score >= 7 ? "Juda yaxshi! 👏" : score >= 5 ? "Yomon emas, davom eting! 💪" : "Grammatika bo'limini yana bir ko'rib chiqing 📘";
  $("quizBox").innerHTML = `
    <div class="q result">
      <div class="score">${score} / ${qs.length}</div>
      <p>${msg}</p>
      <p class="hint">Eng yaxshi natijangiz: ${best} / ${qs.length}</p>
      <button class="btn primary" id="qAgain">Qaytadan boshlash</button>
    </div>`;
  $("qAgain").addEventListener("click", startQuiz);
}

renderAll();

/**
 * app.js
 * JP Driver's License Exam System
 * Main Application Logic
 */

// ═══════════════════════════════════════════
// STATE
// ═══════════════════════════════════════════
const state = {
  lang: localStorage.getItem("jpe_lang") || "th",
  theme: localStorage.getItem("jpe_theme") || "dark",
  currentScreen: "loading",

  // Exam state
  category: null,
  questions: [],
  currentIdx: 0,
  answers: [],      // { chosen: number|null, correct: boolean }
  startTime: null,
  elapsed: 0,
  timerInterval: null,
  examTimeLimit: 0, // seconds (0 = no limit)

  // Stats
  history: JSON.parse(localStorage.getItem("jpe_history") || "[]"),
};

// ═══════════════════════════════════════════
// SCREEN MANAGER
// ═══════════════════════════════════════════
function showScreen(id) {
  document.querySelectorAll(".screen").forEach(s => s.classList.remove("active"));
  const el = document.getElementById(`screen-${id}`);
  el.classList.add("active");
  state.currentScreen = id;
  el.scrollTop = 0;
}

// ═══════════════════════════════════════════
// I18N
// ═══════════════════════════════════════════
function t(key) {
  return I18N[state.lang]?.[key] || I18N["th"][key] || key;
}

function applyI18n() {
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    el.textContent = t(key);
  });
  // Update lang flag
  const flag = document.getElementById("langFlag");
  if (flag) flag.textContent = t("langFlag");
}

// ═══════════════════════════════════════════
// THEME
// ═══════════════════════════════════════════
function applyTheme() {
  document.documentElement.setAttribute("data-theme", state.theme);
}

// ═══════════════════════════════════════════
// SOUND EFFECTS (Web Audio API - lightweight)
// ═══════════════════════════════════════════
let audioCtx = null;
function getAudio() {
  if (!audioCtx) audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  return audioCtx;
}

function playTone(freq, duration, type = "sine", vol = 0.1) {
  try {
    const ctx = getAudio();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(vol, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch (e) {}
}

function sfxCorrect() {
  playTone(523, 0.15, "sine", 0.08);
  setTimeout(() => playTone(659, 0.15, "sine", 0.08), 100);
  setTimeout(() => playTone(784, 0.2, "sine", 0.08), 200);
}

function sfxWrong() {
  playTone(220, 0.3, "sawtooth", 0.06);
}

function sfxClick() {
  playTone(880, 0.05, "sine", 0.04);
}

function sfxComplete() {
  [523, 587, 659, 698, 784].forEach((f, i) => {
    setTimeout(() => playTone(f, 0.2, "sine", 0.07), i * 80);
  });
}

// ═══════════════════════════════════════════
// LOADING SCREEN
// ═══════════════════════════════════════════
function runLoadingScreen() {
  const bar = document.getElementById("loadingBar");
  const pct = document.getElementById("loadingPct");
  let progress = 0;

  const interval = setInterval(() => {
    progress += Math.random() * 18 + 5;
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);
      setTimeout(() => {
        initHome();
        showScreen("home");
      }, 400);
    }
    bar.style.width = progress + "%";
    pct.textContent = Math.floor(progress) + "%";
  }, 120);
}

// ═══════════════════════════════════════════
// HOME SCREEN
// ═══════════════════════════════════════════
function initHome() {
  applyI18n();
  applyTheme();

  // Count questions
  const signsCount = QUESTIONS.signs.length;
  const safetyCount = QUESTIONS.safety.length;
  const totalCount = signsCount + safetyCount + 10;

  document.getElementById("statTotal").textContent = totalCount;
  document.getElementById("countSigns").textContent = `${signsCount} ข้อ`;
  document.getElementById("countSafety").textContent = `${safetyCount} ข้อ`;

  // Best score & attempts
  if (state.history.length > 0) {
    const best = Math.max(...state.history.map(h => h.pct));
    document.getElementById("statBest").textContent = best + "%";
    document.getElementById("statAttempts").textContent = state.history.length;
  }

  renderScoreHistory();
}

function renderScoreHistory() {
  const list = document.getElementById("scoreList");
  const section = document.getElementById("recentSection");

  if (state.history.length === 0) {
    list.innerHTML = `<div class="empty-history">${t("noScores")}</div>`;
    return;
  }

  const recent = [...state.history].reverse().slice(0, 5);
  list.innerHTML = recent.map(h => {
    const passClass = h.pct >= 70 ? "pass" : "fail";
    const catLabels = t("catLabel");
    return `
      <div class="score-item score-item--${passClass}">
        <div class="score-left">
          <span class="score-cat">${catLabels?.[h.cat] || h.cat}</span>
          <span class="score-date">${h.date}</span>
        </div>
        <div class="score-right">
          <span class="score-pct">${h.pct}%</span>
          <span class="score-verdict ${passClass}">${h.pct >= 70 ? t("pass") : t("fail")}</span>
        </div>
      </div>
    `;
  }).join("");
}

// ═══════════════════════════════════════════
// START EXAM
// ═══════════════════════════════════════════
function startExam(category) {
  sfxClick();
  state.category = category;

  // Get questions and shuffle
  let pool = [...QUESTIONS[category]];
  pool = shuffle(pool);

  // Limit
  const limits = { signs: 10, safety: 10, full: 50 };
  state.questions = pool.slice(0, limits[category] || 10);
  state.currentIdx = 0;
  state.answers = state.questions.map(() => ({ chosen: null, correct: false }));
  state.startTime = Date.now();

  // Timer
  const timeLimits = { signs: 0, safety: 0, full: 30 * 60 };
  state.examTimeLimit = timeLimits[category] || 0;
  state.elapsed = 0;
  clearInterval(state.timerInterval);

  if (state.examTimeLimit > 0) {
    state.timerInterval = setInterval(() => {
      state.elapsed = Math.floor((Date.now() - state.startTime) / 1000);
      const remaining = state.examTimeLimit - state.elapsed;
      if (remaining <= 0) {
        clearInterval(state.timerInterval);
        endExam();
        return;
      }
      updateTimer(remaining);
    }, 1000);
  } else {
    state.timerInterval = setInterval(() => {
      state.elapsed = Math.floor((Date.now() - state.startTime) / 1000);
      updateTimer(state.elapsed);
    }, 1000);
  }

  // Setup exam header
  const catLabels = t("catLabel");
  document.getElementById("examCatLabel").textContent = catLabels?.[category] || category;
  document.getElementById("liveScore").textContent = "0";
  document.getElementById("liveTot").textContent = state.questions.length;

  renderQuestion();
  showScreen("exam");
}

function updateTimer(seconds) {
  const m = Math.floor(seconds / 60).toString().padStart(2, "0");
  const s = (seconds % 60).toString().padStart(2, "0");
  const el = document.getElementById("timerDisplay");
  if (el) el.textContent = `${m}:${s}`;
}

// ═══════════════════════════════════════════
// RENDER QUESTION
// ═══════════════════════════════════════════
function renderQuestion() {
  const q = state.questions[state.currentIdx];
  const ans = state.answers[state.currentIdx];
  const lang = state.lang;

  // Question num + text
  document.getElementById("qNum").textContent = `Q.${String(state.currentIdx + 1).padStart(2, "0")}`;
  document.getElementById("qText").textContent = q.question[lang] || q.question.th;

  // Choices
  const choicesList = document.getElementById("choicesList");
  const choices = q.choices[lang] || q.choices.th;

  choicesList.innerHTML = choices.map((c, i) => {
    let cls = "choice-btn";
    if (ans.chosen !== null) {
      if (i === q.answer) cls += " choice-correct";
      else if (i === ans.chosen && i !== q.answer) cls += " choice-wrong";
      else cls += " choice-disabled";
    }
    return `<button class="${cls}" data-idx="${i}" ${ans.chosen !== null ? "disabled" : ""}>${c}</button>`;
  }).join("");

  // Explanation
  const expPanel = document.getElementById("explanationPanel");
  if (ans.chosen !== null) {
    expPanel.classList.add("visible");
    document.getElementById("expIcon").textContent = ans.correct ? "✓" : "✗";
    document.getElementById("expIcon").className = `exp-icon ${ans.correct ? "correct" : "wrong"}`;
    document.getElementById("expText").textContent = q.explanation[lang] || q.explanation.th;
  } else {
    expPanel.classList.remove("visible");
  }

  // Progress
  const pct = ((state.currentIdx + 1) / state.questions.length) * 100;
  document.getElementById("progressFill").style.width = pct + "%";
  document.getElementById("progressLabel").textContent = `${state.currentIdx + 1} / ${state.questions.length}`;

  // Nav buttons
  document.getElementById("btnPrev").disabled = state.currentIdx === 0;

  const isLast = state.currentIdx === state.questions.length - 1;
  const nextBtn = document.getElementById("btnNext");
  if (isLast && ans.chosen !== null) {
    nextBtn.innerHTML = `<span>${t("submitExam")}</span>`;
    nextBtn.classList.add("btn-submit");
  } else {
    nextBtn.innerHTML = `<span>${t("next")}</span><svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><polyline points="9,18 15,12 9,6"/></svg>`;
    nextBtn.classList.remove("btn-submit");
  }

  // Live score
  const correctCount = state.answers.filter(a => a.correct).length;
  document.getElementById("liveScore").textContent = correctCount;

  // Dot nav
  renderDotNav();

  // Animate card
  const card = document.getElementById("questionCard");
  card.classList.remove("card-enter");
  void card.offsetWidth; // reflow
  card.classList.add("card-enter");
}

function renderDotNav() {
  const dots = document.getElementById("dotNav");
  const total = state.questions.length;
  const maxDots = 10;

  if (total > maxDots) {
    dots.innerHTML = `<span class="dot-count">${state.currentIdx + 1}/${total}</span>`;
    return;
  }

  dots.innerHTML = state.answers.map((a, i) => {
    let cls = "dot";
    if (i === state.currentIdx) cls += " dot-current";
    else if (a.chosen !== null) cls += a.correct ? " dot-correct" : " dot-wrong";
    return `<span class="${cls}" data-i="${i}"></span>`;
  }).join("");
}

// ═══════════════════════════════════════════
// ANSWER HANDLING
// ═══════════════════════════════════════════
function handleAnswer(chosenIdx) {
  const q = state.questions[state.currentIdx];
  const isCorrect = chosenIdx === q.answer;

  state.answers[state.currentIdx] = { chosen: chosenIdx, correct: isCorrect };

  if (isCorrect) sfxCorrect();
  else sfxWrong();

  renderQuestion();

  // Auto-advance after 1.5s for non-last questions
  const isLast = state.currentIdx === state.questions.length - 1;
  if (!isLast) {
    setTimeout(() => {
      if (state.answers[state.currentIdx].chosen !== null &&
          state.currentIdx < state.questions.length - 1) {
        state.currentIdx++;
        renderQuestion();
      }
    }, 1500);
  }
}

// ═══════════════════════════════════════════
// END EXAM
// ═══════════════════════════════════════════
function endExam() {
  clearInterval(state.timerInterval);
  sfxComplete();

  const correct = state.answers.filter(a => a.correct).length;
  const total = state.questions.length;
  const pct = Math.round((correct / total) * 100);
  const elapsed = Math.floor((Date.now() - state.startTime) / 1000);
  const pass = pct >= 70;

  // Save to history
  const now = new Date();
  const dateStr = `${now.getFullYear()}/${String(now.getMonth()+1).padStart(2,"0")}/${String(now.getDate()).padStart(2,"0")}`;
  state.history.push({ cat: state.category, pct, correct, total, elapsed, date: dateStr, pass });
  if (state.history.length > 20) state.history.shift();
  localStorage.setItem("jpe_history", JSON.stringify(state.history));

  // Rank
  let rank;
  if (pct >= 95) rank = t("rankS");
  else if (pct >= 85) rank = t("rankA");
  else if (pct >= 75) rank = t("rankB");
  else if (pct >= 65) rank = t("rankC");
  else rank = t("rankD");

  // Best score
  const allPcts = state.history.map(h => h.pct);
  const best = Math.max(...allPcts);

  // Render result
  document.getElementById("resultPct").textContent = pct + "%";
  document.getElementById("resultVerdict").textContent = pass ? t("pass") : t("fail");
  document.getElementById("resultVerdict").className = `result-verdict ${pass ? "pass" : "fail"}`;
  document.getElementById("resultRank").textContent = rank;
  document.getElementById("rsCorrect").textContent = correct;
  document.getElementById("rsWrong").textContent = total - correct;
  document.getElementById("rsTime").textContent = formatTime(elapsed);
  document.getElementById("rsBest").textContent = best + "%";

  // Animate ring
  const ring = document.getElementById("ringProg");
  const circumference = 326.73;
  const offset = circumference - (circumference * pct / 100);
  setTimeout(() => {
    ring.style.transition = "stroke-dashoffset 1.5s ease";
    ring.style.strokeDashoffset = offset;
    ring.style.stroke = pass ? "var(--neon-blue)" : "var(--neon-red)";
  }, 200);

  showScreen("result");
}

function formatTime(seconds) {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${m}:${String(s).padStart(2, "0")}`;
}

// ═══════════════════════════════════════════
// REVIEW
// ═══════════════════════════════════════════
function showReview() {
  const list = document.getElementById("reviewList");
  const lang = state.lang;

  list.innerHTML = state.questions.map((q, i) => {
    const ans = state.answers[i];
    const choices = q.choices[lang] || q.choices.th;
    const correct = ans.correct;

    return `
      <div class="review-item ${correct ? "review-correct" : "review-wrong"}">
        <div class="review-q-header">
          <span class="review-num">Q.${String(i+1).padStart(2,"0")}</span>
          <span class="review-badge ${correct ? "badge-correct" : "badge-wrong"}">${correct ? "✓" : "✗"}</span>
        </div>
        <p class="review-q-text">${q.question[lang] || q.question.th}</p>
        <div class="review-choices">
          ${choices.map((c, ci) => {
            let cls = "review-choice";
            if (ci === q.answer) cls += " rc-correct";
            if (ci === ans.chosen && ci !== q.answer) cls += " rc-wrong";
            return `<div class="${cls}">${c}</div>`;
          }).join("")}
        </div>
        <div class="review-exp">
          <span class="review-exp-label">${t("explanation")}:</span>
          ${q.explanation[lang] || q.explanation.th}
        </div>
      </div>
    `;
  }).join("");

  showScreen("review");
}

// ═══════════════════════════════════════════
// UTILITY
// ═══════════════════════════════════════════
function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

// ═══════════════════════════════════════════
// EVENT LISTENERS
// ═══════════════════════════════════════════
document.addEventListener("DOMContentLoaded", () => {

  // Loading
  runLoadingScreen();

  // ─── Home Events ───
  document.getElementById("btnTheme").addEventListener("click", () => {
    sfxClick();
    state.theme = state.theme === "dark" ? "light" : "dark";
    localStorage.setItem("jpe_theme", state.theme);
    applyTheme();
  });

  document.getElementById("btnLang").addEventListener("click", () => {
    sfxClick();
    document.getElementById("langModal").classList.add("active");
  });

  document.getElementById("langModalClose").addEventListener("click", () => {
    document.getElementById("langModal").classList.remove("active");
  });

  document.getElementById("langModal").addEventListener("click", (e) => {
    if (e.target.id === "langModal") document.getElementById("langModal").classList.remove("active");
  });

  document.querySelectorAll(".lang-opt").forEach(btn => {
    btn.addEventListener("click", () => {
      sfxClick();
      state.lang = btn.dataset.lang;
      localStorage.setItem("jpe_lang", state.lang);
      document.getElementById("langModal").classList.remove("active");
      applyI18n();
      renderScoreHistory();
    });
  });

  document.querySelectorAll(".cat-card").forEach(card => {
    card.addEventListener("click", () => {
      const cat = card.dataset.cat;
      startExam(cat);
    });
  });

  // ─── Exam Events ───
  document.getElementById("btnBack").addEventListener("click", () => {
    sfxClick();
    clearInterval(state.timerInterval);
    showScreen("home");
    initHome();
  });

  document.getElementById("btnPrev").addEventListener("click", () => {
    if (state.currentIdx > 0) {
      sfxClick();
      state.currentIdx--;
      renderQuestion();
    }
  });

  document.getElementById("btnNext").addEventListener("click", () => {
    sfxClick();
    const isLast = state.currentIdx === state.questions.length - 1;
    const answered = state.answers[state.currentIdx].chosen !== null;

    if (isLast && answered) {
      endExam();
    } else if (!isLast) {
      state.currentIdx++;
      renderQuestion();
    }
  });

  // Choice clicks (event delegation)
  document.getElementById("choicesList").addEventListener("click", (e) => {
    const btn = e.target.closest(".choice-btn");
    if (!btn || btn.disabled) return;
    handleAnswer(parseInt(btn.dataset.idx));
  });

  // Dot nav clicks
  document.getElementById("dotNav").addEventListener("click", (e) => {
    const dot = e.target.closest("[data-i]");
    if (!dot) return;
    sfxClick();
    state.currentIdx = parseInt(dot.dataset.i);
    renderQuestion();
  });

  // ─── Result Events ───
  document.getElementById("btnReview").addEventListener("click", () => {
    sfxClick();
    showReview();
  });

  document.getElementById("btnRetry").addEventListener("click", () => {
    sfxClick();
    startExam(state.category);
  });

  document.getElementById("btnHome").addEventListener("click", () => {
    sfxClick();
    showScreen("home");
    initHome();
  });

  // ─── Review Events ───
  document.getElementById("btnBackReview").addEventListener("click", () => {
    sfxClick();
    showScreen("result");
  });

});

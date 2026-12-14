// ============================================================================
// TrigMaster 11 — Exercise 10.2 Pro Offline App Engine
// Path in GitHub repo: www/app.js
// Features: 4-Tab Nav, Step-by-Step Micro-Steps, ASTC Quadrant Lab, Speed Quiz,
//           3-Star Rating, XP & Ranks, Confetti, Web Audio SFX, Dark Mode, Bookmarks
// ============================================================================

(function () {
  "use strict";

  const STORAGE_KEY = "trigmaster11_ex10_2_pro_v1";
  const LETTERS = ["A", "B", "C", "D"];

  const RANKS = [
    { minXp: 0, title: "Trig Explorer", avatar: "🌱" },
    { minXp: 150, title: "Angle Apprentice", avatar: "📐" },
    { minXp: 350, title: "Quadrant Navigator", avatar: "🧭" },
    { minXp: 600, title: "Identity Master", avatar: "🏅" },
    { minXp: 900, title: "Allied Legend", avatar: "👑" }
  ];

  const DEFAULT_STATE = {
    theme: "light",
    sound: true,
    xp: 0,
    streak: 0,
    bestQuiz: 0,
    bookmarks: [],
    solved: {} // { qId: { stars: 1..3, bestHits: n } }
  };

  let state = loadState();
  let activeTab = "practice";
  let activeFilter = "all";
  let currentQIndex = null;
  let currentStepIndex = 0;
  let firstTryHits = 0;
  let stepHadWrong = false;
  let isTransitioning = false;

  // Lab state
  let labFn = "sin";
  let labForm = "90-t";

  // Quiz state
  let quizItems = [];
  let quizIdx = 0;
  let quizScore = 0;
  let quizTimer = null;
  let quizSecondsLeft = 20;
  let quizLocked = false;

  // Web Audio Context (lazy initialized)
  let audioCtx = null;

  // ================= DOM REFS =================
  const el = function (id) { return document.getElementById(id); };

  const btnBack = el("btn-back");
  const brandLogo = el("brand-logo");
  const headerTitle = el("header-title");
  const headerSubtitle = el("header-subtitle");
  const headerXp = el("header-xp");
  const btnSound = el("btn-sound");
  const btnTheme = el("btn-theme");
  const bottomNav = el("bottom-nav");

  const tabPractice = el("tab-practice");
  const tabLab = el("tab-lab");
  const tabFormulas = el("tab-formulas");
  const tabStats = el("tab-stats");
  const viewQuestion = el("view-question");
  const viewQuiz = el("view-quiz");

  const heroRankTitle = el("hero-rank-title");
  const heroRingFill = el("hero-ring-fill");
  const heroPct = el("hero-pct");
  const metricSolved = el("metric-solved");
  const metricStars = el("metric-stars");
  const metricStreak = el("metric-streak");
  const speedSubtitle = el("speed-subtitle");
  const btnOpenQuiz = el("btn-open-quiz");
  const filterBar = el("filter-bar");
  const questionListEl = el("question-list");

  const stepDots = el("step-dots");
  const stepCounter = el("step-counter");
  const practiceBadge = el("practice-badge");
  const practiceDiff = el("practice-diff");
  const practiceTopic = el("practice-topic");
  const btnBookmarkQ = el("btn-bookmark-q");
  const problemText = el("problem-text");
  const btnTrick = el("btn-trick");
  const trickBox = el("trick-box");
  const notebookSection = el("notebook-section");
  const notebookList = el("notebook-list");
  const activeStepCard = el("active-step-card");
  const stepTitle = el("step-title");
  const stepPrompt = el("step-prompt");
  const optionsList = el("options-list");
  const feedbackBox = el("feedback-box");
  const btnHint = el("btn-hint");
  const hintBox = el("hint-box");
  const completeCard = el("complete-card");
  const completeStars = el("complete-stars");
  const completeStats = el("complete-stats");
  const xpEarnedBadge = el("xp-earned-badge");
  const finalAnswerText = el("final-answer-text");
  const bookNoteBox = el("book-note-box");
  const btnRetryQ = el("btn-retry-q");
  const btnNextQ = el("btn-next-q");

  const quizActive = el("quiz-active");
  const quizResult = el("quiz-result");
  const quizProgress = el("quiz-progress");
  const quizScoreLive = el("quiz-score-live");
  const quizTimerText = el("quiz-timer-text");
  const quizTimerFill = el("quiz-timer-fill");
  const quizQuestionText = el("quiz-question-text");
  const quizOptions = el("quiz-options");
  const quizFeedback = el("quiz-feedback");
  const quizResultIcon = el("quiz-result-icon");
  const quizResultSummary = el("quiz-result-summary");
  const quizXpBadge = el("quiz-xp-badge");
  const btnQuizExit = el("btn-quiz-exit");
  const btnQuizAgain = el("btn-quiz-again");

  const labModeAllied = el("lab-mode-allied");
  const labModeDegree = el("lab-mode-degree");
  const labPanelAllied = el("lab-panel-allied");
  const labPanelDegree = el("lab-panel-degree");
  const labFuncChips = el("lab-func-chips");
  const labFormChips = el("lab-form-chips");
  const labAlliedEq = el("lab-allied-eq");
  const labAlliedExplain = el("lab-allied-explain");
  const degreeInput = el("degree-input");
  const degreePresets = el("degree-presets");
  const labDegSummary = el("lab-deg-summary");
  const labDegValues = el("lab-deg-values");
  const angleRay = el("angle-ray");
  const angleDot = el("angle-dot");

  const formulaList = el("formula-list");

  const statsAvatar = el("stats-avatar");
  const statsRank = el("stats-rank");
  const statsLevelSub = el("stats-level-sub");
  const statsXpBar = el("stats-xp-bar");
  const statsNextLevel = el("stats-next-level");
  const statCompleted = el("stat-completed");
  const statStars = el("stat-stars");
  const statQuizBest = el("stat-quiz-best");
  const statSaved = el("stat-saved");
  const masteryList = el("mastery-list");
  const badgesGrid = el("badges-grid");
  const btnResetAll = el("btn-reset-all");
  const confettiCanvas = el("confetti-canvas");

  // ================= PERSISTENCE =================
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return Object.assign({}, DEFAULT_STATE, { bookmarks: [], solved: {} });
      const parsed = JSON.parse(raw);
      return Object.assign({}, DEFAULT_STATE, parsed, {
        bookmarks: Array.isArray(parsed.bookmarks) ? parsed.bookmarks : [],
        solved: parsed.solved && typeof parsed.solved === "object" ? parsed.solved : {}
      });
    } catch (e) {
      return Object.assign({}, DEFAULT_STATE, { bookmarks: [], solved: {} });
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {}
  }

  // ================= SOUND EFFECTS (100% OFFLINE WEB AUDIO) =================
  function playTone(type) {
    if (!state.sound) return;
    try {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return;
      if (!audioCtx) audioCtx = new AC();
      if (audioCtx.state === "suspended") audioCtx.resume();

      const now = audioCtx.currentTime;
      if (type === "correct") {
        beep(587.33, now, 0.09, "sine", 0.14);
        beep(880.0, now + 0.08, 0.14, "sine", 0.14);
      } else if (type === "wrong") {
        beep(210, now, 0.18, "sawtooth", 0.08);
        if (navigator.vibrate) navigator.vibrate(70);
      } else if (type === "win") {
        beep(523.25, now, 0.1, "triangle", 0.16);
        beep(659.25, now + 0.1, 0.1, "triangle", 0.16);
        beep(783.99, now + 0.2, 0.12, "triangle", 0.16);
        beep(1046.5, now + 0.32, 0.25, "triangle", 0.18);
        if (navigator.vibrate) navigator.vibrate([40, 40, 80]);
      }
    } catch (e) {}
  }

  function beep(freq, start, dur, wave, vol) {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = wave;
    osc.frequency.setValueAtTime(freq, start);
    gain.gain.setValueAtTime(vol, start);
    gain.gain.exponentialRampToValueAtTime(0.001, start + dur);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(start);
    osc.stop(start + dur);
  }

  // ================= CONFETTI CELEBRATION =================
  function fireConfetti() {
    const canvas = confettiCanvas;
    canvas.classList.remove("hidden");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const colors = ["#F59E0B", "#2563EB", "#22C55E", "#EC4899", "#A855F7", "#FACC15"];
    const pieces = [];
    for (let i = 0; i < 85; i++) {
      pieces.push({
        x: Math.random() * canvas.width,
        y: -20 - Math.random() * 140,
        r: 4 + Math.random() * 6,
        vx: (Math.random() - 0.5) * 4.5,
        vy: 3 + Math.random() * 4.5,
        rot: Math.random() * 360,
        vrot: (Math.random() - 0.5) * 10,
        color: colors[i % colors.length]
      });
    }

    let frame = 0;
    function tick() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      pieces.forEach(function (p) {
        p.x += p.vx;
        p.y += p.vy;
        p.rot += p.vrot;
        ctx.save();
        ctx.translate(p.x, p.y);
        ctx.rotate((p.rot * Math.PI) / 180);
        ctx.fillStyle = p.color;
        ctx.fillRect(-p.r / 2, -p.r / 2, p.r, p.r * 0.65);
        ctx.restore();
      });
      frame++;
      if (frame < 105) {
        requestAnimationFrame(tick);
      } else {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        canvas.classList.add("hidden");
      }
    }
    requestAnimationFrame(tick);
  }

  // ================= KATEX RENDERING =================
  function renderMathIn(node) {
    if (!node) return;
    if (typeof window.renderMathInElement === "function") {
      try {
        window.renderMathInElement(node, {
          delimiters: [
            { left: "$$", right: "$$", display: true },
            { left: "$", right: "$", display: false }
          ],
          throwOnError: false
        });
      } catch (e) {}
    }
  }

  function ensureKatexLoaded(onReady) {
    if (typeof window.renderMathInElement === "function") {
      onReady();
      return;
    }
    const s1 = document.createElement("script");
    s1.src = "https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/katex.min.js";
    s1.onload = function () {
      const s2 = document.createElement("script");
      s2.src = "https://cdn.jsdelivr.net/npm/katex@0.16.11/dist/contrib/auto-render.min.js";
      s2.onload = onReady;
      s2.onerror = onReady;
      document.head.appendChild(s2);
    };
    s1.onerror = onReady;
    document.head.appendChild(s1);
  }

  // ================= THEME & SOUND UI =================
  function applyThemeAndSound() {
    document.documentElement.setAttribute("data-theme", state.theme);
    btnTheme.textContent = state.theme === "dark" ? "☀️" : "🌙";
    btnSound.textContent = state.sound ? "🔊" : "🔇";
    headerXp.textContent = String(state.xp);
  }

  function getRankInfo(xp) {
    let idx = 0;
    for (let i = 0; i < RANKS.length; i++) {
      if (xp >= RANKS[i].minXp) idx = i;
    }
    const curr = RANKS[idx];
    const next = RANKS[idx + 1] || null;
    return { level: idx + 1, curr: curr, next: next };
  }

  // ================= NAVIGATION =================
  function hideAllViews() {
    tabPractice.classList.add("hidden");
    tabLab.classList.add("hidden");
    tabFormulas.classList.add("hidden");
    tabStats.classList.add("hidden");
    viewQuestion.classList.add("hidden");
    viewQuiz.classList.add("hidden");
  }

  function switchTab(tabName) {
    stopQuizTimer();
    activeTab = tabName;
    currentQIndex = null;
    hideAllViews();

    btnBack.classList.add("hidden");
    brandLogo.classList.remove("hidden");
    bottomNav.classList.remove("hidden");

    headerTitle.textContent = "TrigMaster 11";
    headerSubtitle.textContent = "Exercise 10.2 • Allied Angles";

    document.querySelectorAll(".nav-item").forEach(function (b) {
      b.classList.toggle("active", b.dataset.tab === tabName);
    });

    if (tabName === "practice") {
      tabPractice.classList.remove("hidden");
      renderHome();
    } else if (tabName === "lab") {
      tabLab.classList.remove("hidden");
      updateAlliedLab();
    } else if (tabName === "formulas") {
      tabFormulas.classList.remove("hidden");
      renderMathIn(tabFormulas);
    } else if (tabName === "stats") {
      tabStats.classList.remove("hidden");
      renderStats();
    }

    window.scrollTo({ top: 0, behavior: "instant" });
  }

  // ================= PRACTICE HOME =================
  function renderHome() {
    const qs = window.EX_10_2.questions;
    const total = qs.length;
    let solvedCount = 0;
    let totalStars = 0;

    qs.forEach(function (q) {
      if (state.solved[q.id]) {
        solvedCount++;
        totalStars += state.solved[q.id].stars || 0;
      }
    });

    const pct = total ? Math.round((solvedCount / total) * 100) : 0;
    const circ = 163.36;
    heroRingFill.style.strokeDashoffset = String(circ - (circ * pct) / 100);
    heroPct.textContent = pct + "%";

    const rankInfo = getRankInfo(state.xp);
    heroRankTitle.textContent = rankInfo.curr.avatar + " " + rankInfo.curr.title;
    metricSolved.textContent = solvedCount + "/" + total;
    metricStars.textContent = totalStars + "/" + (total * 3) + " ★";
    metricStreak.textContent = state.streak + " 🔥";
    headerXp.textContent = String(state.xp);

    speedSubtitle.textContent =
      state.bestQuiz > 0
        ? "10 rapid-fire MCQs • Your Best: " + state.bestQuiz + "/10"
        : "10 rapid-fire MCQs • Beat your high score!";

    // Filter questions
    const filtered = qs.filter(function (q) {
      if (activeFilter === "all") return true;
      if (activeFilter === "unsolved") return !state.solved[q.id];
      if (activeFilter === "saved") return state.bookmarks.indexOf(q.id) !== -1;
      return q.category === activeFilter;
    });

    questionListEl.innerHTML = "";
    if (!filtered.length) {
      questionListEl.innerHTML =
        '<div class="empty-state">Is filter mein abhi koi sawal nahi hai!</div>';
      return;
    }

    filtered.forEach(function (q) {
      const realIndex = qs.indexOf(q);
      const info = state.solved[q.id];
      const isSolved = Boolean(info);
      const isSaved = state.bookmarks.indexOf(q.id) !== -1;
      const diffCls =
        q.difficulty === "Easy"
          ? "diff-easy"
          : q.difficulty === "Medium"
          ? "diff-medium"
          : "diff-exam";

      const starsHtml = isSolved
        ? "★".repeat(info.stars) + "☆".repeat(3 - info.stars)
        : "☆☆☆";

      const card = document.createElement("div");
      card.className = "q-card" + (isSolved ? " solved" : "");
      card.innerHTML =
        '<div class="q-card-top">' +
          '<div class="q-badges-row">' +
            '<span class="badge">' + escapeHtml(q.number) + "</span>" +
            '<span class="diff-chip ' + diffCls + '">' + escapeHtml(q.difficulty) + "</span>" +
          "</div>" +
          '<button class="bookmark-btn ' + (isSaved ? "saved" : "") + '" type="button" aria-label="Bookmark">' +
            (isSaved ? "★" : "☆") +
          "</button>" +
        "</div>" +
        '<div class="q-preview">' + escapeHtml(q.problem) + "</div>" +
        '<div class="q-card-bottom">' +
          "<span>" + q.steps.length + " Micro-Steps • " + escapeHtml(q.topic) + "</span>" +
          '<span class="stars-inline">' + starsHtml + "</span>" +
        "</div>";

      const bmBtn = card.querySelector(".bookmark-btn");
      bmBtn.addEventListener("click", function (ev) {
        ev.stopPropagation();
        toggleBookmark(q.id);
        renderHome();
      });

      card.addEventListener("click", function () {
        openQuestion(realIndex, true);
      });

      questionListEl.appendChild(card);
    });

    renderMathIn(questionListEl);
  }

  function toggleBookmark(qId) {
    const i = state.bookmarks.indexOf(qId);
    if (i === -1) state.bookmarks.push(qId);
    else state.bookmarks.splice(i, 1);
    saveState();
  }

  // ================= STEP-BY-STEP QUESTION PRACTICE =================
  function openQuestion(index, pushHistory) {
    const q = window.EX_10_2.questions[index];
    if (!q) return;

    currentQIndex = index;
    currentStepIndex = 0;
    firstTryHits = 0;
    stepHadWrong = false;
    isTransitioning = false;

    hideAllViews();
    viewQuestion.classList.remove("hidden");
    bottomNav.classList.add("hidden");
    brandLogo.classList.add("hidden");
    btnBack.classList.remove("hidden");

    headerTitle.textContent = q.title;
    headerSubtitle.textContent = q.number + " • Step-by-Step Practice";

    practiceBadge.textContent = q.number;
    practiceDiff.textContent = q.difficulty;
    practiceDiff.className =
      "diff-chip " +
      (q.difficulty === "Easy"
        ? "diff-easy"
        : q.difficulty === "Medium"
        ? "diff-medium"
        : "diff-exam");

    practiceTopic.textContent = q.topic;
    problemText.textContent = q.problem;
    renderMathIn(practiceTopic);
    renderMathIn(problemText);

    updateQuestionBookmarkBtn(q.id);

    trickBox.textContent = q.easyTrick;
    trickBox.classList.add("hidden");
    btnTrick.textContent = "💡 Easy Trick Dekhein";
    renderMathIn(trickBox);

    notebookList.innerHTML = "";
    notebookSection.classList.add("hidden");

    completeCard.classList.add("hidden");
    activeStepCard.classList.remove("hidden");

    renderCurrentStep();
    window.scrollTo({ top: 0, behavior: "instant" });

    if (pushHistory && window.history && window.history.pushState) {
      window.history.pushState({ mode: "question", index: index }, "");
    }
  }

  function updateQuestionBookmarkBtn(qId) {
    const saved = state.bookmarks.indexOf(qId) !== -1;
    btnBookmarkQ.textContent = saved ? "★" : "☆";
    btnBookmarkQ.classList.toggle("saved", saved);
  }

  function renderStepDots(total, activeIdx, allDone) {
    stepDots.innerHTML = "";
    for (let i = 0; i < total; i++) {
      const d = document.createElement("div");
      d.className =
        "step-dot" + (allDone || i < activeIdx ? " done" : i === activeIdx ? " active" : "");
      stepDots.appendChild(d);
    }
  }

  function renderCurrentStep() {
    const q = window.EX_10_2.questions[currentQIndex];
    const step = q.steps[currentStepIndex];

    stepHadWrong = false;
    isTransitioning = false;

    renderStepDots(q.steps.length, currentStepIndex, false);
    stepCounter.textContent = "Step " + (currentStepIndex + 1) + " / " + q.steps.length;

    stepTitle.textContent = step.stepTitle;
    stepPrompt.textContent = step.prompt;
    hintBox.textContent = step.hint;
    hintBox.classList.add("hidden");
    btnHint.textContent = "💡 Hint Chahiye?";

    feedbackBox.classList.add("hidden");
    feedbackBox.className = "feedback-box hidden";
    feedbackBox.textContent = "";

    optionsList.innerHTML = "";
    step.options.forEach(function (optLatex, optIdx) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.innerHTML =
        '<span class="option-letter">' + LETTERS[optIdx] + "</span>" +
        '<span class="option-content">' + escapeHtml(optLatex) + "</span>";
      btn.addEventListener("click", function () {
        handleStepOption(btn, optIdx);
      });
      optionsList.appendChild(btn);
    });

    renderMathIn(activeStepCard);
  }

  function handleStepOption(btn, optIdx) {
    if (isTransitioning) return;
    const q = window.EX_10_2.questions[currentQIndex];
    const step = q.steps[currentStepIndex];

    if (optIdx === step.correct) {
      isTransitioning = true;
      if (!stepHadWrong) firstTryHits++;

      btn.classList.add("correct");
      playTone("correct");

      feedbackBox.className = "feedback-box success";
      feedbackBox.textContent = "✓ Bilkul Sahi! Agla step unlock ho raha hai...";
      feedbackBox.classList.remove("hidden");

      appendToNotebook(step.stepTitle, step.solvedLine);

      setTimeout(function () {
        if (currentStepIndex + 1 < q.steps.length) {
          currentStepIndex++;
          renderCurrentStep();
          activeStepCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
        } else {
          finishQuestion();
        }
      }, 620);
    } else {
      stepHadWrong = true;
      playTone("wrong");
      btn.classList.remove("wrong");
      void btn.offsetWidth;
      btn.classList.add("wrong");

      feedbackBox.className = "feedback-box error";
      feedbackBox.textContent = "✕ " + step.wrongFeedback;
      feedbackBox.classList.remove("hidden");
      renderMathIn(feedbackBox);
    }
  }

  function appendToNotebook(title, solvedLine) {
    notebookSection.classList.remove("hidden");
    const item = document.createElement("div");
    item.className = "notebook-item";
    item.innerHTML =
      '<div class="notebook-step-name">✓ ' + escapeHtml(title) + "</div>" +
      '<div class="notebook-math">' + escapeHtml(solvedLine) + "</div>";
    notebookList.appendChild(item);
    renderMathIn(item);
  }

  function finishQuestion() {
    const q = window.EX_10_2.questions[currentQIndex];
    const totalSteps = q.steps.length;
    const ratio = firstTryHits / totalSteps;
    const earnedStars = ratio === 1 ? 3 : ratio >= 0.65 ? 2 : 1;

    const alreadySolved = Boolean(state.solved[q.id]);
    const xpGain = alreadySolved ? 10 : earnedStars * 15;

    state.xp += xpGain;
    state.streak += 1;

    const prev = state.solved[q.id];
    state.solved[q.id] = {
      stars: prev ? Math.max(prev.stars, earnedStars) : earnedStars,
      bestHits: prev ? Math.max(prev.bestHits, firstTryHits) : firstTryHits
    };
    saveState();
    headerXp.textContent = String(state.xp);

    renderStepDots(totalSteps, totalSteps, true);
    stepCounter.textContent = "Completed ✓";

    activeStepCard.classList.add("hidden");
    completeCard.classList.remove("hidden");

    completeStars.textContent = "★".repeat(earnedStars) + "☆".repeat(3 - earnedStars);
    completeStats.textContent =
      "First-Try Accuracy: " + firstTryHits + " / " + totalSteps + " steps";
    xpEarnedBadge.textContent = "+" + xpGain + " XP Earned!";
    finalAnswerText.textContent = q.finalAnswer;
    renderMathIn(finalAnswerText);

    if (q.bookNote) {
      bookNoteBox.textContent = "⚠️ " + q.bookNote;
      bookNoteBox.classList.remove("hidden");
      renderMathIn(bookNoteBox);
    } else {
      bookNoteBox.classList.add("hidden");
    }

    btnNextQ.textContent =
      currentQIndex + 1 < window.EX_10_2.questions.length ? "Agla Sawal →" : "All Done! Home ✓";

    playTone("win");
    fireConfetti();
    completeCard.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }

  // ================= SPEED QUIZ MODE =================
  function startSpeedQuiz() {
    const pool = window.EX_10_2.speedQuiz.slice();
    for (let i = pool.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      const tmp = pool[i];
      pool[i] = pool[j];
      pool[j] = tmp;
    }
    quizItems = pool.slice(0, 10);
    quizIdx = 0;
    quizScore = 0;

    hideAllViews();
    viewQuiz.classList.remove("hidden");
    quizActive.classList.remove("hidden");
    quizResult.classList.add("hidden");
    bottomNav.classList.add("hidden");
    brandLogo.classList.add("hidden");
    btnBack.classList.remove("hidden");

    headerTitle.textContent = "⚡ Exam Speed Quiz";
    headerSubtitle.textContent = "20 seconds per question";

    renderQuizQuestion();
    window.scrollTo({ top: 0, behavior: "instant" });

    if (window.history && window.history.pushState) {
      window.history.pushState({ mode: "quiz" }, "");
    }
  }

  function stopQuizTimer() {
    if (quizTimer) {
      clearInterval(quizTimer);
      quizTimer = null;
    }
  }

  function renderQuizQuestion() {
    stopQuizTimer();
    quizLocked = false;
    quizSecondsLeft = 20;

    const item = quizItems[quizIdx];
    quizProgress.textContent = "Q " + (quizIdx + 1) + " / " + quizItems.length;
    quizScoreLive.textContent = "Score: " + quizScore;
    quizTimerText.textContent = "⏱ 20s";
    quizTimerFill.style.width = "100%";

    quizQuestionText.textContent = item.q;
    quizFeedback.classList.add("hidden");
    quizOptions.innerHTML = "";

    item.options.forEach(function (opt, idx) {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "option-btn";
      btn.innerHTML =
        '<span class="option-letter">' + LETTERS[idx] + "</span>" +
        '<span class="option-content">' + escapeHtml(opt) + "</span>";
      btn.addEventListener("click", function () {
        handleQuizAnswer(btn, idx);
      });
      quizOptions.appendChild(btn);
    });

    renderMathIn(quizActive);

    quizTimer = setInterval(function () {
      quizSecondsLeft--;
      quizTimerText.textContent = "⏱ " + quizSecondsLeft + "s";
      quizTimerFill.style.width = Math.max(0, (quizSecondsLeft / 20) * 100) + "%";
      if (quizSecondsLeft <= 0) {
        stopQuizTimer();
        handleQuizTimeout();
      }
    }, 1000);
  }

  function handleQuizAnswer(clickedBtn, idx) {
    if (quizLocked) return;
    quizLocked = true;
    stopQuizTimer();

    const item = quizItems[quizIdx];
    const allBtns = quizOptions.querySelectorAll(".option-btn");
    allBtns[item.correct].classList.add("correct");

    if (idx === item.correct) {
      quizScore++;
      playTone("correct");
      quizFeedback.className = "feedback-box success";
      quizFeedback.textContent = "✓ Sahi Jawab! +1 Point";
    } else {
      clickedBtn.classList.add("wrong");
      playTone("wrong");
      quizFeedback.className = "feedback-box error";
      quizFeedback.textContent = "✕ Ghalat! Sahi jawab green mein highlight hai.";
    }
    quizFeedback.classList.remove("hidden");
    quizScoreLive.textContent = "Score: " + quizScore;

    setTimeout(nextQuizStep, 1000);
  }

  function handleQuizTimeout() {
    if (quizLocked) return;
    quizLocked = true;
    const item = quizItems[quizIdx];
    const allBtns = quizOptions.querySelectorAll(".option-btn");
    if (allBtns[item.correct]) allBtns[item.correct].classList.add("correct");
    playTone("wrong");
    quizFeedback.className = "feedback-box error";
    quizFeedback.textContent = "⏱ Time Up! Sahi jawab green mein dekhein.";
    quizFeedback.classList.remove("hidden");
    setTimeout(nextQuizStep, 1100);
  }

  function nextQuizStep() {
    if (quizIdx + 1 < quizItems.length) {
      quizIdx++;
      renderQuizQuestion();
    } else {
      finishSpeedQuiz();
    }
  }

  function finishSpeedQuiz() {
    stopQuizTimer();
    quizActive.classList.add("hidden");
    quizResult.classList.remove("hidden");

    const xpGain = quizScore * 8;
    state.xp += xpGain;
    if (quizScore > state.bestQuiz) state.bestQuiz = quizScore;
    saveState();
    headerXp.textContent = String(state.xp);

    quizResultIcon.textContent = quizScore >= 8 ? "🏆" : quizScore >= 5 ? "🌟" : "💪";
    quizResultSummary.textContent =
      "Aap ka Score: " + quizScore + " / " + quizItems.length + " (High Score: " + state.bestQuiz + "/10)";
    quizXpBadge.textContent = "+" + xpGain + " XP Earned!";

    if (quizScore >= 7) {
      playTone("win");
      fireConfetti();
    }
  }

  // ================= INTERACTIVE ASTC & ALLIED ANGLE LAB =================
  const CORATIO = {
    sin: "cos",
    cos: "sin",
    tan: "cot",
    cot: "tan",
    sec: "cosec",
    cosec: "sec"
  };

  const FORM_META = {
    "90-t": { label: "90^\\circ - \\theta", quad: 1, odd: true, degVis: 55 },
    "90+t": { label: "90^\\circ + \\theta", quad: 2, odd: true, degVis: 125 },
    "180-t": { label: "180^\\circ - \\theta", quad: 2, odd: false, degVis: 145 },
    "180+t": { label: "180^\\circ + \\theta", quad: 3, odd: false, degVis: 215 },
    "270-t": { label: "270^\\circ - \\theta", quad: 3, odd: true, degVis: 235 },
    "270+t": { label: "270^\\circ + \\theta", quad: 4, odd: true, degVis: 305 },
    "360-t": { label: "360^\\circ - \\theta", quad: 4, odd: false, degVis: 325 },
    "360+t": { label: "360^\\circ + \\theta", quad: 1, odd: false, degVis: 35 },
    "-t": { label: "-\\theta", quad: 4, odd: false, degVis: 325 }
  };

  function isPositiveInQuad(fn, quad) {
    if (quad === 1) return true;
    if (quad === 2) return fn === "sin" || fn === "cosec";
    if (quad === 3) return fn === "tan" || fn === "cot";
    if (quad === 4) return fn === "cos" || fn === "sec";
    return true;
  }

  function formatFnLatex(fn) {
    return fn === "cosec" ? "\\operatorname{cosec}" : "\\" + fn;
  }

  function updateSvgQuadrant(quad, degAngle) {
    for (let q = 1; q <= 4; q++) {
      const r = el("q-rect-" + q);
      if (r) r.classList.toggle("active-q", q === quad);
    }
    const rad = (degAngle * Math.PI) / 180;
    const cx = 130;
    const cy = 130;
    const len = 88;
    const x2 = cx + len * Math.cos(rad);
    const y2 = cy - len * Math.sin(rad);
    angleRay.setAttribute("x2", x2.toFixed(1));
    angleRay.setAttribute("y2", y2.toFixed(1));
    angleDot.setAttribute("cx", x2.toFixed(1));
    angleDot.setAttribute("cy", y2.toFixed(1));
  }

  function updateAlliedLab() {
    const meta = FORM_META[labForm];
    const pos = isPositiveInQuad(labFn, meta.quad);
    const outFn = meta.odd ? CORATIO[labFn] : labFn;
    const signStr = pos ? "" : "-";

    updateSvgQuadrant(meta.quad, meta.degVis);

    labAlliedEq.textContent =
      "$" + formatFnLatex(labFn) + "(" + meta.label + ") = " + signStr + formatFnLatex(outFn) + "\\theta$";

    const quadNames = ["", "I (All +)", "II (sin/cosec +)", "III (tan/cot +)", "IV (cos/sec +)"];
    const changeRule = meta.odd
      ? "Odd multiple of 90° → Ratio co-ratio mein badlega (" + labFn + " → " + outFn + ")."
      : "Even multiple of 90° → Ratio same rahega (" + labFn + ").";
    const signRule =
      "Quadrant " + quadNames[meta.quad] + " mein " + labFn + " " + (pos ? "POSITIVE (+)" : "NEGATIVE (−)") + " hota hai.";

    labAlliedExplain.textContent = signRule + " " + changeRule;
    renderMathIn(labAlliedEq);
  }

  function updateDegreeLab() {
    const raw = parseFloat(degreeInput.value);
    const deg = isNaN(raw) ? 0 : raw;
    let norm = ((deg % 360) + 360) % 360;
    const turns = Math.trunc(deg / 360);

    let quad = 1;
    if (norm > 0 && norm < 90) quad = 1;
    else if (norm > 90 && norm < 180) quad = 2;
    else if (norm > 180 && norm < 270) quad = 3;
    else if (norm > 270 && norm < 360) quad = 4;
    else quad = norm === 0 ? 1 : norm === 90 ? 1 : norm === 180 ? 2 : 3;

    updateSvgQuadrant(quad, norm);

    const refAngle =
      norm <= 90 ? norm : norm <= 180 ? 180 - norm : norm <= 270 ? norm - 180 : 360 - norm;

    labDegSummary.textContent =
      deg + "° = " + turns + "×360° + " + (deg - turns * 360) + "°  •  Coterminal: " + norm + "° (Q-" + quad + ", Ref: " + refAngle + "°)";

    const rad = (deg * Math.PI) / 180;
    const s = Math.sin(rad);
    const c = Math.cos(rad);
    const t = Math.abs(c) < 1e-10 ? "∞" : (s / c).toFixed(3);
    const fmt = function (v) { return Math.abs(v) < 1e-10 ? "0" : v.toFixed(3); };

    labDegValues.innerHTML =
      '<div class="deg-val-tile"><div class="fn">sin(' + deg + '°)</div><div class="val">' + fmt(s) + "</div></div>" +
      '<div class="deg-val-tile"><div class="fn">cos(' + deg + '°)</div><div class="val">' + fmt(c) + "</div></div>" +
      '<div class="deg-val-tile"><div class="fn">tan(' + deg + '°)</div><div class="val">' + t + "</div></div>";
  }

  // ================= FORMULAS TAB =================
  function buildFormulaTab() {
    formulaList.innerHTML = "";
    window.EX_10_2.formulas.forEach(function (f) {
      const card = document.createElement("div");
      card.className = "formula-item";
      card.innerHTML =
        '<div class="formula-cat">' + escapeHtml(f.category) + "</div>" +
        '<div class="formula-name">' + escapeHtml(f.name) + "</div>" +
        '<div class="formula-math">' + escapeHtml(f.formula) + "</div>";
      formulaList.appendChild(card);
    });
    renderMathIn(tabFormulas);
  }

  // ================= STATS & ACHIEVEMENTS TAB =================
  function renderStats() {
    const qs = window.EX_10_2.questions;
    const total = qs.length;
    let done = 0;
    let stars = 0;
    let perfectCount = 0;

    qs.forEach(function (q) {
      if (state.solved[q.id]) {
        done++;
        stars += state.solved[q.id].stars || 0;
        if (state.solved[q.id].stars === 3) perfectCount++;
      }
    });

    const rankInfo = getRankInfo(state.xp);
    statsAvatar.textContent = rankInfo.curr.avatar;
    statsRank.textContent = rankInfo.curr.title;
    statsLevelSub.textContent = "Level " + rankInfo.level + " • " + state.xp + " XP";

    if (rankInfo.next) {
      const span = rankInfo.next.minXp - rankInfo.curr.minXp;
      const into = state.xp - rankInfo.curr.minXp;
      const pct = Math.min(100, Math.round((into / span) * 100));
      statsXpBar.style.width = pct + "%";
      statsNextLevel.textContent = "Next rank (" + rankInfo.next.title + ") at " + rankInfo.next.minXp + " XP";
    } else {
      statsXpBar.style.width = "100%";
      statsNextLevel.textContent = "Maximum Rank Unlocked! 👑";
    }

    statCompleted.textContent = done + "/" + total;
    statStars.textContent = stars + "/" + (total * 3);
    statQuizBest.textContent = state.bestQuiz + "/10";
    statSaved.textContent = String(state.bookmarks.length);

    // Topic-wise Mastery
    const cats = [
      { key: "allied", label: "Allied Angles (Q.1)" },
      { key: "evaluate", label: "Evaluations (Q.3)" },
      { key: "proof", label: "Identities & Proofs (Q.2, 4, 6, 7)" },
      { key: "rsin", label: "r sin(θ + φ) Form (Q.5)" }
    ];

    masteryList.innerHTML = "";
    cats.forEach(function (c) {
      const items = qs.filter(function (q) { return q.category === c.key; });
      const solved = items.filter(function (q) { return Boolean(state.solved[q.id]); }).length;
      const pct = items.length ? Math.round((solved / items.length) * 100) : 0;

      const row = document.createElement("div");
      row.className = "mastery-row";
      row.innerHTML =
        '<div class="mastery-top"><span>' + escapeHtml(c.label) + "</span><span>" + solved + "/" + items.length + "</span></div>" +
        '<div class="mastery-track"><div class="mastery-fill" style="width:' + pct + '%;"></div></div>';
      masteryList.appendChild(row);
    });

    // Achievements
    const achievements = [
      { ico: "🚀", name: "First Step", desc: "Solve 1 question", ok: done >= 1 },
      { ico: "⭐", name: "Perfectionist", desc: "Get 3★ on 5 parts", ok: perfectCount >= 5 },
      { ico: "⚡", name: "Speed Demon", desc: "Score 8+/10 in Quiz", ok: state.bestQuiz >= 8 },
      { ico: "👑", name: "Ex 10.2 Champion", desc: "Solve all 20 parts", ok: done >= total }
    ];

    badgesGrid.innerHTML = "";
    achievements.forEach(function (a) {
      const div = document.createElement("div");
      div.className = "ach-item" + (a.ok ? " unlocked" : "");
      div.innerHTML =
        '<div class="ach-ico">' + a.ico + "</div>" +
        '<div class="ach-name">' + a.name + "</div>" +
        '<div class="ach-desc">' + a.desc + "</div>";
      badgesGrid.appendChild(div);
    });
  }

  // ================= HELPERS & EVENT BINDING =================
  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  // Bottom Nav clicks
  document.querySelectorAll(".nav-item").forEach(function (btn) {
    btn.addEventListener("click", function () {
      switchTab(btn.dataset.tab);
    });
  });

  // Top bar buttons
  btnBack.addEventListener("click", function () {
    switchTab("practice");
  });

  btnTheme.addEventListener("click", function () {
    state.theme = state.theme === "dark" ? "light" : "dark";
    saveState();
    applyThemeAndSound();
  });

  btnSound.addEventListener("click", function () {
    state.sound = !state.sound;
    saveState();
    applyThemeAndSound();
    if (state.sound) playTone("correct");
  });

  // Filter chips
  filterBar.addEventListener("click", function (ev) {
    const chip = ev.target.closest(".filter-chip");
    if (!chip) return;
    activeFilter = chip.dataset.filter;
    filterBar.querySelectorAll(".filter-chip").forEach(function (c) {
      c.classList.toggle("active", c === chip);
    });
    renderHome();
  });

  // Question practice buttons
  btnBookmarkQ.addEventListener("click", function () {
    if (currentQIndex === null) return;
    const q = window.EX_10_2.questions[currentQIndex];
    toggleBookmark(q.id);
    updateQuestionBookmarkBtn(q.id);
  });

  btnTrick.addEventListener("click", function () {
    const hidden = trickBox.classList.toggle("hidden");
    btnTrick.textContent = hidden ? "💡 Easy Trick Dekhein" : "💡 Easy Trick Chhupayein";
    if (!hidden) renderMathIn(trickBox);
  });

  btnHint.addEventListener("click", function () {
    const hidden = hintBox.classList.toggle("hidden");
    btnHint.textContent = hidden ? "💡 Hint Chahiye?" : "💡 Hint Chhupayein";
    if (!hidden) renderMathIn(hintBox);
  });

  btnRetryQ.addEventListener("click", function () {
    if (currentQIndex !== null) openQuestion(currentQIndex, false);
  });

  btnNextQ.addEventListener("click", function () {
    if (currentQIndex + 1 < window.EX_10_2.questions.length) {
      openQuestion(currentQIndex + 1, false);
    } else {
      switchTab("practice");
    }
  });

  // Speed Quiz buttons
  btnOpenQuiz.addEventListener("click", startSpeedQuiz);
  btnQuizExit.addEventListener("click", function () { switchTab("practice"); });
  btnQuizAgain.addEventListener("click", startSpeedQuiz);

  // ASTC Lab controls
  labModeAllied.addEventListener("click", function () {
    labModeAllied.classList.add("active");
    labModeDegree.classList.remove("active");
    labPanelAllied.classList.remove("hidden");
    labPanelDegree.classList.add("hidden");
    updateAlliedLab();
  });

  labModeDegree.addEventListener("click", function () {
    labModeDegree.classList.add("active");
    labModeAllied.classList.remove("active");
    labPanelDegree.classList.remove("hidden");
    labPanelAllied.classList.add("hidden");
    updateDegreeLab();
  });

  labFuncChips.addEventListener("click", function (ev) {
    const btn = ev.target.closest(".lab-chip");
    if (!btn) return;
    labFn = btn.dataset.fn;
    labFuncChips.querySelectorAll(".lab-chip").forEach(function (c) {
      c.classList.toggle("active", c === btn);
    });
    updateAlliedLab();
  });

  labFormChips.addEventListener("click", function (ev) {
    const btn = ev.target.closest(".lab-chip");
    if (!btn) return;
    labForm = btn.dataset.form;
    labFormChips.querySelectorAll(".lab-chip").forEach(function (c) {
      c.classList.toggle("active", c === btn);
    });
    updateAlliedLab();
  });

  degreeInput.addEventListener("input", updateDegreeLab);

  degreePresets.addEventListener("click", function (ev) {
    const btn = ev.target.closest(".lab-chip");
    if (!btn) return;
    degreeInput.value = btn.dataset.deg;
    updateDegreeLab();
  });

  // Reset Progress
  btnResetAll.addEventListener("click", function () {
    if (confirm("Kya aap apna saara XP, Stars, aur Progress reset karna chahte hain?")) {
      const keepTheme = state.theme;
      const keepSound = state.sound;
      state = Object.assign({}, DEFAULT_STATE, {
        theme: keepTheme,
        sound: keepSound,
        bookmarks: [],
        solved: {}
      });
      saveState();
      applyThemeAndSound();
      renderStats();
    }
  });

  // Android Hardware Back Button
  window.addEventListener("popstate", function () {
    if (!viewQuestion.classList.contains("hidden") || !viewQuiz.classList.contains("hidden")) {
      switchTab("practice");
    }
  });

  // ================= INIT =================
  function init() {
    applyThemeAndSound();
    if (!window.EX_10_2) {
      questionListEl.innerHTML =
        '<div class="empty-state">Error: <code>data/ex10_2.js</code> file nahi mili. Check karein ke path <code>www/data/ex10_2.js</code> sahi hai.</div>';
      return;
    }
    ensureKatexLoaded(function () {
      buildFormulaTab();
      updateAlliedLab();
      switchTab("practice");
    });
  }

  init();
})();

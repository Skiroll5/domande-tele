(() => {
  const STORAGE_KEY = "ftlc_quiz_state_v1";
  const QUESTIONS = window.QUIZ_QUESTIONS || [];
  const QUESTION_BY_ID = new Map(QUESTIONS.map((q) => [q.id, q]));

  // --- Persistence ---
  function defaultPersistedState() {
    return {
      statsById: {}, // { [id]: { attempts, correct, wrong, lastWrongAt, wrongChoices: { [text]: count } } }
      mistakeHistory: [] // [{ id, timestamp, chosen, expected }]
    };
  }

  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return defaultPersistedState();
      const parsed = JSON.parse(raw);
      return {
        statsById: parsed && typeof parsed.statsById === "object" && parsed.statsById ? parsed.statsById : {},
        mistakeHistory: Array.isArray(parsed && parsed.mistakeHistory) ? parsed.mistakeHistory : []
      };
    } catch {
      return defaultPersistedState();
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(persisted));
    } catch {
      // Ignore storage quota errors gracefully
    }
  }

  let persisted = loadState();

  // --- Runtime Session State ---
  let activeTab = "quiz";
  let quizMode = "all"; // "all" | "mistakes"
  let deck = []; // shuffled array of { question, shuffledOptions }
  let currentIndex = 0;
  let answeredCurrent = false;
  let recallRevealed = false;
  let sessionCorrect = 0;
  let sessionWrong = 0;
  let sessionMistakes = [];

  // --- Helpers ---
  function shuffle(array) {
    const copy = array.slice();
    for (let i = copy.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [copy[i], copy[j]] = [copy[j], copy[i]];
    }
    return copy;
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function formatDateTime(ts) {
    try {
      return new Intl.DateTimeFormat("it-IT", {
        day: "2-digit",
        month: "short",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit"
      }).format(new Date(ts));
    } catch {
      return new Date(ts).toLocaleString();
    }
  }

  function getQuestionStats(id) {
    return persisted.statsById[id] || {
      attempts: 0,
      correct: 0,
      wrong: 0,
      lastWrongAt: null,
      wrongChoices: {}
    };
  }

  function getQuestionsWithErrors() {
    return QUESTIONS
      .map((q) => ({ question: q, stats: getQuestionStats(q.id) }))
      .filter((entry) => entry.stats.wrong > 0)
      .sort((a, b) => {
        if (b.stats.wrong !== a.stats.wrong) return b.stats.wrong - a.stats.wrong;
        const rateA = a.stats.attempts ? a.stats.wrong / a.stats.attempts : 0;
        const rateB = b.stats.attempts ? b.stats.wrong / b.stats.attempts : 0;
        if (rateB !== rateA) return rateB - rateA;
        return (b.stats.lastWrongAt || 0) - (a.stats.lastWrongAt || 0);
      });
  }

  function recordResult(question, isCorrect, chosenText) {
    const prev = getQuestionStats(question.id);
    const next = {
      attempts: prev.attempts + 1,
      correct: prev.correct + (isCorrect ? 1 : 0),
      wrong: prev.wrong + (isCorrect ? 0 : 1),
      lastWrongAt: isCorrect ? prev.lastWrongAt : Date.now(),
      wrongChoices: { ...(prev.wrongChoices || {}) }
    };

    const expectedText =
      question.type === "mcq"
        ? question.options[question.correctIndex]
        : question.expectedAnswer;

    if (!isCorrect) {
      const label = chosenText && chosenText.trim() ? chosenText.trim() : "(Nessuna risposta / Non ricordata)";
      next.wrongChoices[label] = (next.wrongChoices[label] || 0) + 1;
      persisted.mistakeHistory.unshift({
        id: question.id,
        timestamp: Date.now(),
        chosen: label,
        expected: expectedText
      });
      // Cap history at 500 entries to keep localStorage fast
      if (persisted.mistakeHistory.length > 500) {
        persisted.mistakeHistory.length = 500;
      }
      sessionWrong += 1;
      sessionMistakes.push({
        question,
        chosen: label,
        expected: expectedText
      });
    } else {
      sessionCorrect += 1;
    }

    persisted.statsById[question.id] = next;
    saveState();
    updateGlobalStats();
  }

  // --- DOM Refs ---
  const elTotalAttempts = document.getElementById("stat-total-attempts");
  const elAccuracy = document.getElementById("stat-accuracy");
  const elTotalErrors = document.getElementById("stat-total-errors");
  const elBadgeMostWrong = document.getElementById("badge-most-wrong");
  const elBadgeHistory = document.getElementById("badge-history");
  const elMistakesCountInline = document.getElementById("mistakes-count-inline");
  const elModeAll = document.getElementById("mode-all");
  const elModeMistakes = document.getElementById("mode-mistakes");
  const elBtnReshuffle = document.getElementById("btn-reshuffle");
  const elProgressLabel = document.getElementById("progress-label");
  const elSessionOk = document.getElementById("session-ok");
  const elSessionErr = document.getElementById("session-err");
  const elProgressFill = document.getElementById("progress-fill");
  const elProgressBarWrap = document.getElementById("progress-bar-wrap");
  const elQuizCard = document.getElementById("quiz-card");
  const elMostWrongList = document.getElementById("most-wrong-list");
  const elHistoryList = document.getElementById("history-list");
  const elBtnPracticeMistakes = document.getElementById("btn-practice-mistakes");
  const elBtnResetHistory = document.getElementById("btn-reset-history");
  const elResetConfirmBar = document.getElementById("reset-confirm-bar");
  const elBtnConfirmReset = document.getElementById("btn-confirm-reset");
  const elBtnCancelReset = document.getElementById("btn-cancel-reset");

  const tabButtons = Array.from(document.querySelectorAll(".tab-btn"));
  const tabPanels = {
    quiz: document.getElementById("panel-quiz"),
    "most-wrong": document.getElementById("panel-most-wrong"),
    history: document.getElementById("panel-history")
  };

  // --- Deck Management ---
  function buildDeck(mode) {
    let source = QUESTIONS;
    if (mode === "mistakes") {
      source = getQuestionsWithErrors().map((e) => e.question);
    }
    return shuffle(source).map((q) => {
      if (q.type === "mcq") {
        const indexedOptions = q.options.map((text, idx) => ({
          text,
          isCorrect: idx === q.correctIndex
        }));
        return { question: q, shuffledOptions: shuffle(indexedOptions) };
      }
      return { question: q, shuffledOptions: [] };
    });
  }

  function startSession(mode) {
    quizMode = mode;
    deck = buildDeck(mode);
    currentIndex = 0;
    answeredCurrent = false;
    recallRevealed = false;
    sessionCorrect = 0;
    sessionWrong = 0;
    sessionMistakes = [];

    elModeAll.classList.toggle("is-active", mode === "all");
    elModeMistakes.classList.toggle("is-active", mode === "mistakes");
    renderQuiz();
  }

  // --- Rendering ---
  function updateGlobalStats() {
    let totalAttempts = 0;
    let totalCorrect = 0;
    let totalErrors = 0;

    for (const q of QUESTIONS) {
      const s = getQuestionStats(q.id);
      totalAttempts += s.attempts;
      totalCorrect += s.correct;
      totalErrors += s.wrong;
    }

    elTotalAttempts.textContent = String(totalAttempts);
    elTotalErrors.textContent = String(totalErrors);
    elAccuracy.textContent =
      totalAttempts > 0 ? `${Math.round((totalCorrect / totalAttempts) * 100)}%` : "—";

    const wrongQuestionsCount = getQuestionsWithErrors().length;
    elMistakesCountInline.textContent = String(wrongQuestionsCount);
    elModeMistakes.disabled = wrongQuestionsCount === 0;
    elBtnPracticeMistakes.disabled = wrongQuestionsCount === 0;

    if (wrongQuestionsCount > 0) {
      elBadgeMostWrong.hidden = false;
      elBadgeMostWrong.textContent = String(wrongQuestionsCount);
    } else {
      elBadgeMostWrong.hidden = true;
    }

    const historyCount = persisted.mistakeHistory.length;
    if (historyCount > 0) {
      elBadgeHistory.hidden = false;
      elBadgeHistory.textContent = String(historyCount);
    } else {
      elBadgeHistory.hidden = true;
    }

    elBtnResetHistory.disabled = totalAttempts === 0 && historyCount === 0;
  }

  function updateProgress() {
    const total = deck.length;
    const shown = Math.min(currentIndex + 1, total);
    const completed = currentIndex + (answeredCurrent ? 1 : 0);

    elSessionOk.textContent = `${sessionCorrect} ${sessionCorrect === 1 ? "giusta" : "giuste"}`;
    elSessionErr.textContent = `${sessionWrong} ${sessionWrong === 1 ? "sbagliata" : "sbagliate"}`;

    if (total === 0) {
      elProgressLabel.textContent = "Nessuna domanda selezionata";
      elProgressFill.style.width = "0%";
      elProgressBarWrap.setAttribute("aria-valuemax", "0");
      elProgressBarWrap.setAttribute("aria-valuenow", "0");
      return;
    }

    if (currentIndex >= total) {
      elProgressLabel.textContent = `Sessione completata (${total} di ${total})`;
      elProgressFill.style.width = "100%";
      elProgressBarWrap.setAttribute("aria-valuemax", String(total));
      elProgressBarWrap.setAttribute("aria-valuenow", String(total));
      return;
    }

    elProgressLabel.textContent = `Domanda ${shown} di ${total}`;
    const pct = Math.round((completed / total) * 100);
    elProgressFill.style.width = `${pct}%`;
    elProgressBarWrap.setAttribute("aria-valuemax", String(total));
    elProgressBarWrap.setAttribute("aria-valuenow", String(completed));
  }

  function renderQuiz() {
    updateProgress();

    if (deck.length === 0) {
      elQuizCard.innerHTML = `
        <div class="empty-state">
          <h3>Nessuna domanda con errori</h3>
          <p>Non hai ancora sbagliato nessuna domanda. Inizia con tutte le 32 domande in ordine casuale!</p>
          <div class="summary-actions">
            <button type="button" class="btn btn-primary" id="btn-fallback-all">Avvia quiz completo</button>
          </div>
        </div>
      `;
      const btn = document.getElementById("btn-fallback-all");
      if (btn) btn.addEventListener("click", () => startSession("all"));
      return;
    }

    if (currentIndex >= deck.length) {
      renderSummary();
      return;
    }

    const item = deck[currentIndex];
    const q = item.question;
    const stats = getQuestionStats(q.id);

    const pastErrorBadge =
      stats.wrong > 0
        ? `<span class="tag tag--err">Sbagliata ${stats.wrong} ${stats.wrong === 1 ? "volta" : "volte"} in passato</span>`
        : "";

    const typeBadge =
      q.type === "recall"
        ? `<span class="tag tag--warn">Verifica aperta</span>`
        : "";

    let bodyHtml = "";
    if (q.type === "mcq") {
      bodyHtml = `
        <div class="options-list" role="group" aria-label="Opzioni di risposta">
          ${item.shuffledOptions
            .map(
              (opt, idx) => `
            <button type="button" class="option-btn" data-opt-index="${idx}">
              <span class="option-key">${idx + 1}</span>
              <span class="option-text">${escapeHtml(opt.text)}</span>
              <span class="option-status" aria-hidden="true"></span>
            </button>
          `
            )
            .join("")}
        </div>
      `;
    } else {
      bodyHtml = `
        <div class="recall-box">
          <label for="recall-input" class="stat-label">Prova a scrivere o pensare la risposta, poi verifica:</label>
          <input id="recall-input" class="recall-input" type="text" placeholder="Scrivi la tua risposta (opzionale)..." autocomplete="off" />
          <div>
            <button type="button" class="btn btn-primary" id="btn-reveal-recall">Mostra soluzione</button>
          </div>
          <div id="recall-reveal-area" hidden></div>
        </div>
      `;
    }

    elQuizCard.innerHTML = `
      <div class="question-meta">
        <span class="tag">${escapeHtml(q.topic)}</span>
        <span class="tag tag--neutral">Domanda #${q.id}</span>
        ${typeBadge}
        ${pastErrorBadge}
      </div>
      <h2 class="question-text">${escapeHtml(q.question)}</h2>
      <p class="question-sessions">Appelli: ${escapeHtml(q.sessions)}</p>
      ${bodyHtml}
      <div id="feedback-area"></div>
      <div class="card-footer" id="card-footer" hidden>
        <button type="button" class="btn btn-primary" id="btn-next-question">
          ${currentIndex === deck.length - 1 ? "Vedi riepilogo" : "Prossima domanda →"}
        </button>
      </div>
    `;

    if (q.type === "mcq") {
      elQuizCard.querySelectorAll(".option-btn").forEach((btn) => {
        btn.addEventListener("click", () => {
          const idx = Number(btn.getAttribute("data-opt-index"));
          handleMcqAnswer(idx);
        });
      });
    } else {
      const revealBtn = document.getElementById("btn-reveal-recall");
      if (revealBtn) {
        revealBtn.addEventListener("click", handleRecallReveal);
      }
    }

    const nextBtn = document.getElementById("btn-next-question");
    if (nextBtn) {
      nextBtn.addEventListener("click", goToNextQuestion);
    }
  }

  function handleMcqAnswer(selectedIndex) {
    if (answeredCurrent) return;
    answeredCurrent = true;

    const item = deck[currentIndex];
    const q = item.question;
    const chosenOpt = item.shuffledOptions[selectedIndex];
    const isCorrect = Boolean(chosenOpt && chosenOpt.isCorrect);

    recordResult(q, isCorrect, chosenOpt ? chosenOpt.text : "");
    updateProgress();

    const buttons = elQuizCard.querySelectorAll(".option-btn");
    buttons.forEach((btn, idx) => {
      btn.disabled = true;
      const opt = item.shuffledOptions[idx];
      const statusEl = btn.querySelector(".option-status");
      if (opt.isCorrect) {
        btn.classList.add("is-correct");
        statusEl.textContent = "✓ Corretta";
      } else if (idx === selectedIndex) {
        btn.classList.add("is-wrong");
        statusEl.textContent = "✗ Sbagliata";
      }
    });

    showFeedback(isCorrect, q.explanation);
  }

  function handleRecallReveal() {
    if (recallRevealed || answeredCurrent) return;
    recallRevealed = true;

    const item = deck[currentIndex];
    const q = item.question;
    const revealBtn = document.getElementById("btn-reveal-recall");
    const revealArea = document.getElementById("recall-reveal-area");
    if (revealBtn) revealBtn.hidden = true;

    revealArea.hidden = false;
    revealArea.innerHTML = `
      <div class="recall-answer-reveal">
        <p class="recall-answer-label">Soluzione corretta</p>
        <p class="recall-answer-value">${escapeHtml(q.expectedAnswer)}</p>
      </div>
      <div class="self-grade-row">
        <button type="button" class="btn btn-ok" id="btn-recall-ok">✓ L'ho saputa</button>
        <button type="button" class="btn btn-danger" id="btn-recall-err">✗ L'ho sbagliata</button>
      </div>
    `;

    document.getElementById("btn-recall-ok").addEventListener("click", () => handleRecallGrade(true));
    document.getElementById("btn-recall-err").addEventListener("click", () => handleRecallGrade(false));
  }

  function handleRecallGrade(isCorrect) {
    if (answeredCurrent) return;
    answeredCurrent = true;

    const item = deck[currentIndex];
    const q = item.question;
    const inputEl = document.getElementById("recall-input");
    const userText = inputEl ? inputEl.value : "";
    if (inputEl) inputEl.disabled = true;

    const okBtn = document.getElementById("btn-recall-ok");
    const errBtn = document.getElementById("btn-recall-err");
    if (okBtn) okBtn.disabled = true;
    if (errBtn) errBtn.disabled = true;

    recordResult(q, isCorrect, userText);
    updateProgress();
    showFeedback(isCorrect, q.explanation);
  }

  function showFeedback(isCorrect, explanation) {
    const feedbackArea = document.getElementById("feedback-area");
    const footer = document.getElementById("card-footer");

    feedbackArea.innerHTML = `
      <div class="feedback-box ${isCorrect ? "feedback-box--ok" : "feedback-box--err"}">
        <p class="feedback-title">${isCorrect ? "✓ Risposta corretta" : "✗ Risposta sbagliata — salvata nello storico"}</p>
        <p class="feedback-explanation">${escapeHtml(explanation)}</p>
      </div>
    `;
    footer.hidden = false;
    const nextBtn = document.getElementById("btn-next-question");
    if (nextBtn) nextBtn.focus();
  }

  function goToNextQuestion() {
    if (!answeredCurrent) return;
    currentIndex += 1;
    answeredCurrent = false;
    recallRevealed = false;
    renderQuiz();
  }

  function renderSummary() {
    const total = deck.length;
    const pct = total > 0 ? Math.round((sessionCorrect / total) * 100) : 0;
    const hasMistakesInSession = sessionMistakes.length > 0;
    const totalWrongQuestions = getQuestionsWithErrors().length;

    const mistakesHtml = hasMistakesInSession
      ? `
        <div class="summary-mistakes">
          <h3>Errori di questa sessione (${sessionMistakes.length})</h3>
          <div class="stack-list">
            ${sessionMistakes
              .map(
                (m) => `
              <div class="card item-card">
                <p class="item-question">#${m.question.id} · ${escapeHtml(m.question.question)}</p>
                <div class="answer-compare">
                  <div class="answer-line answer-line--wrong"><strong>Tua risposta:</strong> ${escapeHtml(m.chosen)}</div>
                  <div class="answer-line answer-line--correct"><strong>Corretta:</strong> ${escapeHtml(m.expected)}</div>
                </div>
                <p class="item-explanation">${escapeHtml(m.question.explanation)}</p>
              </div>
            `
              )
              .join("")}
          </div>
        </div>
      `
      : `<p class="empty-state">Nessun errore in questa sessione. Ottimo lavoro!</p>`;

    elQuizCard.innerHTML = `
      <div class="summary-header">
        <p class="eyebrow">Sessione terminata</p>
        <p class="summary-score-big">${sessionCorrect} / ${total} (${pct}%)</p>
        <p class="section-subtitle">Ogni nuovo tentativo rimescola sia l'ordine delle domande sia l'ordine delle opzioni.</p>
        <div class="summary-actions">
          <button type="button" class="btn btn-primary" id="btn-summary-restart-all">Ricomincia tutte (ordine casuale)</button>
          ${
            totalWrongQuestions > 0
              ? `<button type="button" class="btn btn-danger-outline" id="btn-summary-mistakes">Ripassa le ${totalWrongQuestions} con errori</button>`
              : ""
          }
        </div>
      </div>
      ${mistakesHtml}
    `;

    document.getElementById("btn-summary-restart-all").addEventListener("click", () => startSession("all"));
    const btnMistakes = document.getElementById("btn-summary-mistakes");
    if (btnMistakes) {
      btnMistakes.addEventListener("click", () => startSession("mistakes"));
    }
  }

  function renderMostWrong() {
    const entries = getQuestionsWithErrors();
    if (entries.length === 0) {
      elMostWrongList.innerHTML = `
        <div class="card empty-state">
          <h3>Nessun errore registrato</h3>
          <p>Quando sbaglierai una domanda, apparirà qui in classifica con il conteggio degli errori.</p>
        </div>
      `;
      return;
    }

    elMostWrongList.innerHTML = entries
      .map(({ question: q, stats }, rank) => {
        const expected = q.type === "mcq" ? q.options[q.correctIndex] : q.expectedAnswer;
        const accuracyPct = stats.attempts > 0 ? Math.round((stats.correct / stats.attempts) * 100) : 0;

        // Most frequent wrong answer
        let topWrongChoice = "";
        let topWrongCount = 0;
        for (const [choice, count] of Object.entries(stats.wrongChoices || {})) {
          if (count > topWrongCount) {
            topWrongCount = count;
            topWrongChoice = choice;
          }
        }

        return `
          <article class="card item-card">
            <div class="item-card-top">
              <div>
                <span class="tag tag--err">#${rank + 1} · ${stats.wrong} ${stats.wrong === 1 ? "errore" : "errori"}</span>
                <span class="tag tag--neutral">${accuracyPct}% corrette (${stats.correct}/${stats.attempts})</span>
                <span class="tag">${escapeHtml(q.topic)}</span>
              </div>
              <span class="item-time">Domanda #${q.id}</span>
            </div>
            <p class="item-question">${escapeHtml(q.question)}</p>
            <div class="answer-compare">
              ${
                topWrongChoice
                  ? `<div class="answer-line answer-line--wrong"><strong>Errore più frequente${topWrongCount > 1 ? ` (${topWrongCount}×)` : ""}:</strong> ${escapeHtml(topWrongChoice)}</div>`
                  : ""
              }
              <div class="answer-line answer-line--correct"><strong>Risposta corretta:</strong> ${escapeHtml(expected)}</div>
            </div>
            <p class="item-explanation">${escapeHtml(q.explanation)}</p>
          </article>
        `;
      })
      .join("");
  }

  function renderHistory() {
    const items = persisted.mistakeHistory;
    if (items.length === 0) {
      elHistoryList.innerHTML = `
        <div class="card empty-state">
          <h3>Storico errori vuoto</h3>
          <p>Ogni risposta sbagliata verrà salvata automaticamente nel tuo browser con data, risposta data e spiegazione.</p>
        </div>
      `;
      return;
    }

    elHistoryList.innerHTML = items
      .map((entry) => {
        const q = QUESTION_BY_ID.get(entry.id);
        const questionText = q ? q.question : `Domanda #${entry.id}`;
        const topic = q ? q.topic : "";
        const explanation = q ? q.explanation : "";

        return `
          <article class="card item-card">
            <div class="item-card-top">
              <div>
                ${topic ? `<span class="tag">${escapeHtml(topic)}</span>` : ""}
                <span class="tag tag--neutral">Domanda #${entry.id}</span>
              </div>
              <span class="item-time">${escapeHtml(formatDateTime(entry.timestamp))}</span>
            </div>
            <p class="item-question">${escapeHtml(questionText)}</p>
            <div class="answer-compare">
              <div class="answer-line answer-line--wrong"><strong>Avevi risposto:</strong> ${escapeHtml(entry.chosen)}</div>
              <div class="answer-line answer-line--correct"><strong>Corretta:</strong> ${escapeHtml(entry.expected)}</div>
            </div>
            ${explanation ? `<p class="item-explanation">${escapeHtml(explanation)}</p>` : ""}
          </article>
        `;
      })
      .join("");
  }

  // --- Tabs ---
  function switchTab(tabName) {
    activeTab = tabName;
    tabButtons.forEach((btn) => {
      const isTarget = btn.getAttribute("data-tab") === tabName;
      btn.classList.toggle("is-active", isTarget);
      btn.setAttribute("aria-selected", String(isTarget));
    });

    Object.entries(tabPanels).forEach(([name, panel]) => {
      panel.hidden = name !== tabName;
    });

    if (tabName === "most-wrong") renderMostWrong();
    if (tabName === "history") {
      elResetConfirmBar.hidden = true;
      renderHistory();
    }
  }

  tabButtons.forEach((btn) => {
    btn.addEventListener("click", () => switchTab(btn.getAttribute("data-tab")));
  });

  // --- Controls ---
  elModeAll.addEventListener("click", () => startSession("all"));
  elModeMistakes.addEventListener("click", () => {
    if (!elModeMistakes.disabled) startSession("mistakes");
  });
  elBtnReshuffle.addEventListener("click", () => startSession(quizMode));

  elBtnPracticeMistakes.addEventListener("click", () => {
    switchTab("quiz");
    startSession("mistakes");
  });

  elBtnResetHistory.addEventListener("click", () => {
    elResetConfirmBar.hidden = false;
  });

  elBtnCancelReset.addEventListener("click", () => {
    elResetConfirmBar.hidden = true;
  });

  elBtnConfirmReset.addEventListener("click", () => {
    persisted = defaultPersistedState();
    saveState();
    elResetConfirmBar.hidden = true;
    updateGlobalStats();
    renderHistory();
    renderMostWrong();
    if (quizMode === "mistakes") {
      startSession("all");
    } else {
      renderQuiz();
    }
  });

  // --- Keyboard shortcuts ---
  document.addEventListener("keydown", (e) => {
    if (activeTab !== "quiz") return;
    const tag = document.activeElement && document.activeElement.tagName;
    if (tag === "INPUT" || tag === "TEXTAREA") {
      if (e.key === "Enter" && !recallRevealed) {
        e.preventDefault();
        handleRecallReveal();
      }
      return;
    }

    if (currentIndex >= deck.length) return;
    const current = deck[currentIndex];

    if (!answeredCurrent && current.question.type === "mcq") {
      const num = Number(e.key);
      if (num >= 1 && num <= current.shuffledOptions.length) {
        e.preventDefault();
        handleMcqAnswer(num - 1);
      }
    } else if (answeredCurrent && (e.key === "Enter" || e.key === "ArrowRight")) {
      e.preventDefault();
      goToNextQuestion();
    }
  });

  // --- Init ---
  updateGlobalStats();
  startSession("all");
})();

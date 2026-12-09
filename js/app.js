// =========================================================================
// LUISS Study Hub — Core Application State, Persistence & Quiz Controller
// =========================================================================

const THEME_STORAGE_KEY = "luiss_study_hub_theme";
const ACTIVE_SUBJECT_KEY = "luiss_study_hub_active_subject";

let state = {
    activeSubjectId: "dbm",
    mode: "practice",          // 'practice' | 'exam24' | 'fulldeck'
    answers: {},               // { [questionId]: originalOptionIndex (0..3) }
    streak: 0,
    shuffleQuestions: false,
    shuffleOptions: false,
    optionOrders: {},          // { [questionId]: [0, 1, 2, 3] }
    filterTopic: "ALL",
    filterDifficulty: "ALL",
    filterStatus: "ALL",
    filterSearch: "",
    currentIndex: 0,
    deckPage: 0,
    subsetIds: null,           // Array of IDs when retrying missed questions
    examSimIds: [],            // Array of 24 IDs for Exam Simulation
    examSimAnswers: {},        // { [questionId]: originalOptionIndex }
    examSimSubmitted: false,
    activeList: []             // Computed array of question objects currently in view
};

function getCurrentSubject() {
    return SUBJECTS.find(s => s.id === state.activeSubjectId) || SUBJECTS[0];
}

function getActiveQuestions() {
    return getCurrentSubject().questions;
}

function getActiveTopics() {
    const qs = getActiveQuestions();
    const unique = [];
    qs.forEach(q => {
        if (!unique.includes(q.topic)) unique.push(q.topic);
    });
    return unique;
}

// =========================================================================
// DARK MODE MANAGEMENT
// =========================================================================
function toggleDarkMode() {
    const html = document.documentElement;
    const willBeDark = !html.classList.contains("dark");
    if (willBeDark) {
        html.classList.add("dark");
    } else {
        html.classList.remove("dark");
    }
    try {
        localStorage.setItem(THEME_STORAGE_KEY, willBeDark ? "dark" : "light");
    } catch (e) {}
    showToast(willBeDark ? "Dark mode enabled" : "Light mode enabled");
}

// =========================================================================
// SUBJECT SELECTION & HUB MANAGEMENT
// =========================================================================
function toggleSubjectDropdown(e) {
    if (e) e.stopPropagation();
    const menu = document.getElementById("subjectDropdownMenu");
    const btn = document.getElementById("subjectDropdownBtn");
    const isHidden = menu.classList.contains("hidden");
    if (isHidden) {
        renderSubjectMenus();
        menu.classList.remove("hidden");
        btn.setAttribute("aria-expanded", "true");
    } else {
        closeSubjectDropdown();
    }
}

function closeSubjectDropdown() {
    const menu = document.getElementById("subjectDropdownMenu");
    const btn = document.getElementById("subjectDropdownBtn");
    if (menu) menu.classList.add("hidden");
    if (btn) btn.setAttribute("aria-expanded", "false");
}

function openSubjectModal() {
    closeSubjectDropdown();
    renderSubjectMenus();
    document.getElementById("subjectModal").classList.remove("hidden");
}

function closeSubjectModal() {
    document.getElementById("subjectModal").classList.add("hidden");
}

function getSubjectProgressStats(subj) {
    if (subj.status !== "available" || !subj.questions.length) {
        return { answered: 0, correct: 0, total: 0, pct: 0 };
    }
    let ansMap = {};
    if (subj.id === state.activeSubjectId) {
        ansMap = state.answers;
    } else {
        try {
            const raw = localStorage.getItem(subj.storageKey);
            if (raw) ansMap = JSON.parse(raw).answers || {};
        } catch (e) {}
    }
    let answered = 0;
    let correct = 0;
   subj.questions.forEach(q => {
     const ans = ansMap[q.id];
     if (ans !== undefined) {
         answered++;
         const isRight = typeof ans === "object" ? ans.status === "correct" : ans === q.answer;
         if (isRight) correct++;
     }
 });
    const total = subj.questions.length;
    const pct = total > 0 ? Math.round((answered / total) * 100) : 0;
    return { answered, correct, total, pct };
}

function selectSubject(subjectId) {
    const target = SUBJECTS.find(s => s.id === subjectId);
    if (!target) return;

    if (target.status !== "available") {
        showToast(`${target.shortTitle} is coming soon!`);
        return;
    }

    closeSubjectDropdown();
    closeSubjectModal();

    if (target.id === state.activeSubjectId) {
        showToast(`Studying ${target.fullTitle}`);
        return;
    }

    state.activeSubjectId = target.id;
    try {
        localStorage.setItem(ACTIVE_SUBJECT_KEY, target.id);
    } catch (e) {}

    state.answers = {};
    state.streak = 0;
    state.optionOrders = {};
    state.subsetIds = null;
    state.examSimIds = [];
    state.examSimAnswers = {};
    state.examSimSubmitted = false;
    state.currentIndex = 0;
    state.deckPage = 0;
if (target.id === "math_uni" && state.mode !== "practice") {
    state.mode = "practice";
}
    loadSavedState();
    syncSubjectHeaderUI();
    resetFilters();
    showToast(`Switched to ${target.shortTitle}`);
}

function syncSubjectHeaderUI() {
    const subj = getCurrentSubject();
    const total = subj.questions.length;
    document.getElementById("headerSubjectTitle").textContent = subj.shortTitle;
    document.getElementById("headerSubjectSubtitle").textContent = subj.subtitle;
    document.getElementById("headerSubjectBadge").textContent = `${total} Questions`;
    document.getElementById("resetModalSubjectName").textContent = subj.shortTitle;
    document.title = `LUISS Study Hub — ${subj.fullTitle} (${total} Questions)`;

    const topics = getActiveTopics();
    const topicSelect = document.getElementById("filterTopic");
    topicSelect.innerHTML = `<option value="ALL">All Topics (${total} Questions)</option>` +
        topics.map((t, idx) => {
            const count = subj.questions.filter(q => q.topic === t).length;
            return `<option value="${escapeHtml(t)}">${idx + 1}. ${escapeHtml(t)} (${count})</option>`;
        }).join("");
}

// =========================================================================
// PERSISTENCE (localStorage) & UTILITIES
// =========================================================================
function loadSavedState() {
    try {
        const savedSubjId = localStorage.getItem(ACTIVE_SUBJECT_KEY);
        if (savedSubjId && SUBJECTS.some(s => s.id === savedSubjId && s.status === "available")) {
            state.activeSubjectId = savedSubjId;
        }
    } catch (e) {}

    try {
        const raw = localStorage.getItem(getCurrentSubject().storageKey);
        if (!raw) return;
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") {
            state.answers = parsed.answers || {};
            state.streak = Number(parsed.streak) || 0;
            state.shuffleQuestions = Boolean(parsed.shuffleQuestions);
            state.shuffleOptions = Boolean(parsed.shuffleOptions);
            state.optionOrders = parsed.optionOrders || {};
        }
    } catch (e) {
        console.warn("Could not load saved state:", e);
    }
}

function saveState() {
    try {
        const payload = {
            answers: state.answers,
            streak: state.streak,
            shuffleQuestions: state.shuffleQuestions,
            shuffleOptions: state.shuffleOptions,
            optionOrders: state.optionOrders
        };
        localStorage.setItem(getCurrentSubject().storageKey, JSON.stringify(payload));
    } catch (e) {
        console.warn("Could not persist state:", e);
    }
}

let toastTimer = null;
function showToast(message) {
    const el = document.getElementById("toast");
    const txt = document.getElementById("toastText");
    txt.textContent = message;
    el.classList.remove("translate-y-20", "opacity-0");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
        el.classList.add("translate-y-20", "opacity-0");
    }, 2400);
}

function shuffleArray(arr) {
    const copy = [...arr];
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
        .replace(/'/g, "&#039;");
}

function getOptionOrder(qId) {
    if (!state.shuffleOptions) {
        return [0, 1, 2, 3];
    }
    if (!state.optionOrders[qId]) {
        state.optionOrders[qId] = shuffleArray([0, 1, 2, 3]);
        saveState();
    }
    return state.optionOrders[qId];
}

// =========================================================================
// FILTERING & ACTIVE LIST COMPUTATION
// =========================================================================
function rebuildActiveList(preserveCurrentId = false) {
    const allQuestions = getActiveQuestions();
    const prevId = preserveCurrentId && state.activeList[state.currentIndex]
        ? state.activeList[state.currentIndex].id
        : null;

    if (state.mode === "exam24") {
        if (state.examSimIds.length !== 24) {
            drawRandom24Exam();
        }
        const mapById = new Map(allQuestions.map(q => [q.id, q]));
        state.activeList = state.examSimIds.map(id => mapById.get(id)).filter(Boolean);
    } else {
        let pool = [...allQuestions];

        if (Array.isArray(state.subsetIds) && state.subsetIds.length > 0) {
            const set = new Set(state.subsetIds);
            pool = pool.filter(q => set.has(q.id));
        }

        if (state.filterTopic !== "ALL") {
            pool = pool.filter(q => q.topic === state.filterTopic);
        }

        if (state.filterDifficulty !== "ALL") {
            pool = pool.filter(q => q.difficulty === state.filterDifficulty);
        }

        if (state.filterStatus === "UNANSWERED") {
            pool = pool.filter(q => state.answers[q.id] === undefined);
       } else if (state.filterStatus === "MISSED") {
       pool = pool.filter(q => {
           const ans = state.answers[q.id];
           if (ans === undefined) return false;
           return typeof ans === "object" ? ans.status === "incorrect" : ans !== q.answer;
       });
   }

        const query = state.filterSearch.trim().toLowerCase();
        if (query.length > 0) {
            pool = pool.filter(q => {
             const inQ = (q.question || q.prompt || "").toLowerCase().includes(query);
             const inTopic = (q.topic || "").toLowerCase().includes(query);
             const inExp = (q.explanation || q.referenceSolution || "").toLowerCase().includes(query);
             const inOpts = Array.isArray(q.options) && q.options.some(opt => opt.toLowerCase().includes(query));
             return inQ || inTopic || inExp || inOpts;
         });
        }

        if (state.shuffleQuestions) {
            pool = shuffleArray(pool);
        }

        state.activeList = pool;
    }

    if (prevId !== null) {
        const foundIdx = state.activeList.findIndex(q => q.id === prevId);
        state.currentIndex = foundIdx >= 0 ? foundIdx : 0;
    } else {
        state.currentIndex = 0;
    }
    state.deckPage = 0;
}

function applyFilters() {
    state.filterTopic = document.getElementById("filterTopic").value;
    state.filterDifficulty = document.getElementById("filterDifficulty").value;
    state.filterStatus = document.getElementById("filterStatus").value;
    state.filterSearch = document.getElementById("filterSearch").value;

    const clearBtn = document.getElementById("clearSearchBtn");
    if (state.filterSearch.trim().length > 0) {
        clearBtn.classList.remove("hidden");
    } else {
        clearBtn.classList.add("hidden");
    }

    rebuildActiveList(false);
    renderAll();
}

function clearSearch() {
    document.getElementById("filterSearch").value = "";
    applyFilters();
}

function resetFilters() {
    document.getElementById("filterTopic").value = "ALL";
    document.getElementById("filterDifficulty").value = "ALL";
    document.getElementById("filterStatus").value = "ALL";
    document.getElementById("filterSearch").value = "";
    state.subsetIds = null;
    applyFilters();
}

// =========================================================================
// MODE SWITCHING & EXAM SIMULATION
// =========================================================================
function switchMode(newMode) {
        if (state.activeSubjectId === "math_uni" && newMode !== "practice") {
    showToast("Exam Sim & Full Deck are for MCQ subjects only");
    return;
}
    state.mode = newMode;

    ["practice", "exam24", "fulldeck"].forEach(m => {
        const btn = document.getElementById(`modeBtn-${m}`);
        if (m === newMode) {
            btn.className = "px-3 py-1.5 rounded-lg text-xs font-bold transition-all bg-white dark:bg-slate-900 text-indigo-700 dark:text-indigo-300 shadow-xs cursor-pointer";
        } else {
            btn.className = "px-3 py-1.5 rounded-lg text-xs font-bold transition-all text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white cursor-pointer";
        }
    });

    const filterBar = document.getElementById("filterBarSection");
    const modeStripText = document.getElementById("modeStripText");
    const examSimSidebarBox = document.getElementById("examSimSidebarBox");

    document.getElementById("examResultsScreen").classList.add("hidden");
    document.getElementById("quizWorkspace").classList.remove("hidden");

    if (newMode === "practice") {
        filterBar.classList.remove("hidden");
        examSimSidebarBox.classList.add("hidden");
        modeStripText.innerHTML = "<strong>Practice Mode:</strong> Immediate feedback &amp; explanation upon clicking an option. Filter by topic, difficulty, or keyword below.";
        rebuildActiveList(false);
    } else if (newMode === "exam24") {
        filterBar.classList.add("hidden");
        examSimSidebarBox.classList.remove("hidden");
        modeStripText.innerHTML = "<strong>24-Question Exam Sim:</strong> Simulates the official 24-question LUISS exam. Answers are graded together upon submission.";
        if (state.examSimIds.length !== 24) {
            startNewExamSim(true);
            return;
        }
        rebuildActiveList(false);
    } else if (newMode === "fulldeck") {
        filterBar.classList.remove("hidden");
        examSimSidebarBox.classList.add("hidden");
        modeStripText.innerHTML = "<strong>Full Deck Mode:</strong> Browse and answer questions in continuous multi-card pages (25 per page) with instant feedback.";
        rebuildActiveList(false);
    }

    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function drawRandom24Exam() {
    const allQuestions = getActiveQuestions();
    const topics = getActiveTopics();
    const perTopic = Math.max(1, Math.floor(24 / topics.length));
    let selected = [];
    topics.forEach(t => {
        const topicPool = allQuestions.filter(q => q.topic === t);
        selected = selected.concat(shuffleArray(topicPool).slice(0, perTopic));
    });
    state.examSimIds = shuffleArray(selected).slice(0, 24).map(q => q.id);
}

function startNewExamSim(silent = false) {
    drawRandom24Exam();
    state.examSimAnswers = {};
    state.examSimSubmitted = false;
    state.currentIndex = 0;

    document.getElementById("examResultsScreen").classList.add("hidden");
    document.getElementById("quizWorkspace").classList.remove("hidden");

    rebuildActiveList(false);
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (!silent) showToast("Drew 24 new exam questions");
}

function submitExamSimulation() {
    state.examSimSubmitted = true;

    const total = state.activeList.length;
    let correctCount = 0;
    const missedItems = [];

    state.activeList.forEach((q, idx) => {
        const chosen = state.examSimAnswers[q.id];
        if (chosen === q.answer) {
            correctCount++;
        } else {
            missedItems.push({ q, chosen, num: idx + 1 });
        }
    });

    const pct = Math.round((correctCount / total) * 100);
    const italianGrade = Math.round((correctCount / total) * 30);

    document.getElementById("simScoreVal").textContent = `${correctCount}/${total}`;
    document.getElementById("simPctVal").textContent = `${pct}%`;
    document.getElementById("simItalianGrade").textContent = `${italianGrade}/30`;

    const headline = document.getElementById("simResultHeadline");
    const subline = document.getElementById("simResultSubline");
    if (italianGrade >= 28) {
        headline.textContent = "Distinction Performance!";
        subline.textContent = "Outstanding mastery across the exam syllabus.";
    } else if (italianGrade >= 18) {
        headline.textContent = "Exam Passed!";
        subline.textContent = "Solid result. Review the missed concepts below to push toward 30/30.";
    } else {
        headline.textContent = "Below Passing Threshold (< 18/30)";
        subline.textContent = "Study the explanations below and practice weak topics before retaking.";
    }

    const reviewList = document.getElementById("simMissedReviewList");
    if (missedItems.length === 0) {
        reviewList.innerHTML = `
            <div class="bg-emerald-50 dark:bg-emerald-950/50 border border-emerald-200 dark:border-emerald-800 rounded-2xl p-6 text-center">
                <h3 class="text-base font-extrabold text-emerald-900 dark:text-emerald-200">Flawless ${total}/${total} Score!</h3>
                <p class="text-xs sm:text-sm text-emerald-700 dark:text-emerald-300 mt-1">Every single question in this simulation was answered accurately.</p>
            </div>
        `;
    } else {
        const letters = ["A", "B", "C", "D"];
        reviewList.innerHTML = `
            <h3 class="text-base font-extrabold text-slate-900 dark:text-white px-1">
                Missed &amp; Skipped Questions Breakdown (${missedItems.length})
            </h3>
        ` + missedItems.map(({ q, chosen, num }) => {
            const userStr = chosen !== undefined
                ? `<strong>${letters[chosen]}:</strong> ${escapeHtml(q.options[chosen])}`
                : `<span class="italic text-slate-500 dark:text-slate-400">Skipped (No option selected)</span>`;
            const rightStr = `<strong>${letters[q.answer]}:</strong> ${escapeHtml(q.options[q.answer])}`;

            return `
                <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-xs space-y-3">
                    <div class="flex flex-wrap items-center justify-between gap-2">
                        <span class="text-xs font-bold px-2.5 py-0.5 rounded-lg bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
                            Exam Q${num} (Bank #${q.id}) · ${escapeHtml(q.topic)}
                        </span>
                        <span class="text-xs font-bold px-2.5 py-0.5 rounded-full ${chosen !== undefined ? "bg-rose-50 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300" : "bg-amber-50 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300"}">
                            ${chosen !== undefined ? "Incorrect" : "Unanswered"}
                        </span>
                    </div>
                    <p class="text-sm font-bold text-slate-900 dark:text-white">${escapeHtml(q.question)}</p>
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-2.5 text-xs">
                        <div class="p-3 rounded-xl bg-rose-50/80 dark:bg-rose-950/40 border border-rose-200 dark:border-rose-800/70 text-rose-950 dark:text-rose-200">
                            <div class="font-bold uppercase text-[10px] text-rose-700 dark:text-rose-400 mb-0.5">Your Answer</div>
                            <div>${userStr}</div>
                        </div>
                        <div class="p-3 rounded-xl bg-emerald-50/80 dark:bg-emerald-950/40 border border-emerald-200 dark:border-emerald-800/70 text-emerald-950 dark:text-emerald-200">
                            <div class="font-bold uppercase text-[10px] text-emerald-700 dark:text-emerald-400 mb-0.5">Correct Answer</div>
                            <div>${rightStr}</div>
                        </div>
                    </div>
                    <div class="p-3 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/70 text-xs text-slate-800 dark:text-slate-200">
                        <strong class="text-indigo-950 dark:text-indigo-300">Explanation:</strong> ${escapeHtml(q.explanation)}
                    </div>
                </div>
            `;
        }).join("");
    }

    document.getElementById("quizWorkspace").classList.add("hidden");
    document.getElementById("examResultsScreen").classList.remove("hidden");
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function inspectSubmittedExam() {
    document.getElementById("examResultsScreen").classList.add("hidden");
    document.getElementById("quizWorkspace").classList.remove("hidden");
    state.currentIndex = 0;
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

// =========================================================================
// SHUFFLE & RETRY MISSED CONTROLS
// =========================================================================
function toggleShuffleQuestions() {
    state.shuffleQuestions = !state.shuffleQuestions;
    saveState();
    rebuildActiveList(false);
    renderAll();
    showToast(state.shuffleQuestions ? "Question order shuffled" : "Original question order restored");
}

function toggleShuffleOptions() {
    state.shuffleOptions = !state.shuffleOptions;
    if (state.shuffleOptions) {
        state.optionOrders = {};
    }
    saveState();
    renderAll();
    showToast(state.shuffleOptions ? "Answer choices shuffled (A–D)" : "Original option order restored");
}

function startRetryMissed() {
    const allQuestions = getActiveQuestions();
    const missed = allQuestions.filter(q => {
    const ans = state.answers[q.id];
        if (ans === undefined) return false;
        return typeof ans === "object" ? ans.status === "incorrect" : ans !== q.answer;
});
    if (missed.length === 0) {
        showToast("No missed questions to retry yet!");
        return;
    }

    missed.forEach(q => {
        delete state.answers[q.id];
    });
    saveState();

    state.subsetIds = missed.map(q => q.id);
    if (state.mode === "exam24") {
        switchMode("practice");
        return;
    }
    rebuildActiveList(false);
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
    showToast(`Practicing ${missed.length} previously missed question${missed.length > 1 ? "s" : ""}`);
}

function exitSubsetMode() {
    state.subsetIds = null;
    rebuildActiveList(false);
    renderAll();
    showToast(`Returned to full ${getActiveQuestions().length}-question bank`);
}

// =========================================================================
// ANSWERING & NAVIGATION LOGIC
// =========================================================================
function handleOptionClick(questionId, originalOptionIdx) {
    if (state.mode === "exam24") {
        if (state.examSimSubmitted) return;
        state.examSimAnswers[questionId] = originalOptionIdx;
        renderAll();
        return;
    }

    if (state.answers[questionId] !== undefined) return;

    const qObj = getActiveQuestions().find(q => q.id === questionId);
    if (!qObj) return;

    state.answers[questionId] = originalOptionIdx;
    if (originalOptionIdx === qObj.answer) {
        state.streak += 1;
    } else {
        state.streak = 0;
    }

    saveState();
    renderAll();
}

function stepQuestion(delta) {
    const nextIdx = state.currentIndex + delta;
    if (nextIdx >= 0 && nextIdx < state.activeList.length) {
        state.currentIndex = nextIdx;
        renderAll();
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
}

function jumpToIndex(idx) {
    if (idx < 0 || idx >= state.activeList.length) return;
    state.currentIndex = idx;

    if (state.mode === "fulldeck") {
        const pageSize = 25;
        state.deckPage = Math.floor(idx / pageSize);
        renderAll();
        const targetEl = document.getElementById(`card-q-${state.activeList[idx].id}`);
        if (targetEl) targetEl.scrollIntoView({ behavior: "smooth", block: "center" });
    } else {
        renderAll();
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
}

function changeDeckPage(delta) {
    const pageSize = 25;
    const totalPages = Math.max(1, Math.ceil(state.activeList.length / pageSize));
    const nextPage = state.deckPage + delta;
    if (nextPage >= 0 && nextPage < totalPages) {
        state.deckPage = nextPage;
        state.currentIndex = nextPage * pageSize;
        renderAll();
        window.scrollTo({ top: 0, behavior: "smooth" });
    }
}

// Reset Modal
function openResetModal() {
    document.getElementById("resetModal").classList.remove("hidden");
}

function closeResetModal() {
    document.getElementById("resetModal").classList.add("hidden");
}

function confirmResetAll() {
    state.answers = {};
    state.streak = 0;
    state.optionOrders = {};
    state.subsetIds = null;
    state.examSimAnswers = {};
    state.examSimSubmitted = false;
    localStorage.removeItem(getCurrentSubject().storageKey);
    closeResetModal();
    resetFilters();
    showToast("All saved progress cleared");
}

// =========================================================================
// GLOBAL CLICK & KEYBOARD LISTENERS
// =========================================================================
document.addEventListener("click", (e) => {
    const wrapper = document.getElementById("subjectDropdownWrapper");
    if (wrapper && !wrapper.contains(e.target)) {
        closeSubjectDropdown();
    }
});

document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") {
        closeSubjectDropdown();
        closeSubjectModal();
        closeResetModal();
        return;
    }
   if (["INPUT", "SELECT", "TEXTAREA", "MATH-FIELD"].includes(document.activeElement.tagName)) return;
    if (!document.getElementById("resetModal").classList.contains("hidden")) return;
    if (!document.getElementById("subjectModal").classList.contains("hidden")) return;
    if (!document.getElementById("examResultsScreen").classList.contains("hidden")) return;
    if (state.mode === "fulldeck") return;

    if (e.key === "ArrowRight") {
        stepQuestion(1);
    } else if (e.key === "ArrowLeft") {
        stepQuestion(-1);
    } else if (["1", "2", "3", "4", "a", "b", "c", "d", "A", "B", "C", "D"].includes(e.key)) {
        const keyMap = { "1": 0, "2": 1, "3": 2, "4": 3, "a": 0, "b": 1, "c": 2, "d": 3 };
        const displaySlot = keyMap[e.key.toLowerCase()];
        const currentQ = state.activeList[state.currentIndex];
        if (currentQ && displaySlot !== undefined) {
            const order = getOptionOrder(currentQ.id);
            handleOptionClick(currentQ.id, order[displaySlot]);
        }
    }
});

// Boot Application
window.addEventListener("DOMContentLoaded", () => {
    loadSavedState();
    syncSubjectHeaderUI();
    renderSubjectMenus();
    rebuildActiveList(false);
    renderAll();
});

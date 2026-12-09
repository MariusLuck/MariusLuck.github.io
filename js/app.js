// =========================================================================
// LUISS Study Hub — Core Application State, Persistence & Quiz Controller
// =========================================================================

const THEME_STORAGE_KEY = "luiss_study_hub_theme";
const ACTIVE_SUBJECT_KEY = "luiss_study_hub_active_subject";

const MATH_TOPICS_ORDER = [
    "Sets, Logic & Mathematical Induction",
    "Functions & Sequences",
    "Limits & Continuity (Single Variable)",
    "Differential Calculus & Differentiability",
    "Higher-Order Derivatives & Function Graphs",
    "Integration & Improper Integrals",
    "Linear Systems & Gaussian Elimination",
    "Vectors, 2D/3D Geometry, Matrices & Determinants",
    "Vector Spaces, Linear Independence, Bases & Coordinates",
    "Linear Transformations"
];

let state = {
    activeSubjectId: "dbm",
    mode: "practice",          // 'practice' | 'exam24' | 'fulldeck'
    answers: {},               // { [questionId]: number | { studentWork, hintsUsed, status } }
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
    examSimIds: [],            // Array of 24 IDs for DBM Exam Simulation
    examSimAnswers: {},        // { [questionId]: number | { studentWork, studentImage, status, summary, stepDiagnosis, nextStepNudge } }
    examSimSubmitted: false,
    mathExamScope: "partial",  // 'partial' (Q1-Q3 + P4-P7[A/B]) | 'full' (+ Q8-Q9 + P10-P11[A/B])
    mathExamSlots: [],         // [{ slotNum, label, hasChoice, choices: [qA, qB?], selectedChoice: 0 }]
    isGradingExam: false,
    activeList: []             // Computed array of question objects currently in view
};

function isMathSubject() {
    return state.activeSubjectId === "math_uni";
}

function getCurrentSubject() {
    return SUBJECTS.find(s => s.id === state.activeSubjectId) || SUBJECTS[0];
}

function getActiveQuestions() {
    return getCurrentSubject().questions;
}

function getActiveTopics() {
    const qs = getActiveQuestions();
    const present = new Set(qs.map(q => q.topic));
    if (isMathSubject()) {
        const ordered = MATH_TOPICS_ORDER.filter(t => present.has(t));
        qs.forEach(q => {
            if (!ordered.includes(q.topic)) ordered.push(q.topic);
        });
        return ordered;
    }
    const unique = [];
    qs.forEach(q => {
        if (!unique.includes(q.topic)) unique.push(q.topic);
    });
    return unique;
}

function isQuestionAttempted(q, ans) {
    if (ans === undefined || ans === null) return false;
    if (typeof ans === "object") {
        return Boolean(
            (ans.status && ans.status !== "unanswered") ||
            (ans.studentWork && ans.studentWork.trim()) ||
            (ans.studentImage && ans.studentImage.base64)
        );
    }
    return true;
}

function isQuestionCorrect(q, ans) {
    if (ans === undefined || ans === null) return false;
    if (typeof ans === "object") return ans.status === "correct";
    return ans === q.answer;
}

function isQuestionMissed(q, ans) {
    if (ans === undefined || ans === null) return false;
    if (typeof ans === "object") return ans.status === "incorrect" || ans.status === "partial";
    return ans !== q.answer;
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
        if (isQuestionAttempted(q, ans)) {
            answered++;
            if (isQuestionCorrect(q, ans)) correct++;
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
    state.mathExamSlots = [];
    state.examSimAnswers = {};
    state.examSimSubmitted = false;
    state.currentIndex = 0;
    state.deckPage = 0;

    loadSavedState();
    syncSubjectHeaderUI();
    switchMode("practice");
    resetFilters();
    showToast(`Switched to ${target.shortTitle}`);
}

function syncSubjectHeaderUI() {
    const subj = getCurrentSubject();
    const total = subj.questions.length;
    const isMath = isMathSubject();

    document.getElementById("headerSubjectTitle").textContent = subj.shortTitle;
    document.getElementById("headerSubjectSubtitle").textContent = subj.subtitle;
    document.getElementById("headerSubjectBadge").textContent = isMath ? `${total} Problems` : `${total} Questions`;
    document.getElementById("resetModalSubjectName").textContent = subj.shortTitle;
    document.title = `LUISS Study Hub — ${subj.fullTitle} (${total} ${isMath ? "Problems" : "Questions"})`;

    // Update Exam Sim tab label & Shuffle Opts visibility
    document.getElementById("modeBtn-exam24").textContent = isMath ? "Math Exam Sim" : "24-Question Exam Sim";
    const btnShuffleOpt = document.getElementById("btnShuffleOpt");
    if (btnShuffleOpt) {
        btnShuffleOpt.classList.toggle("hidden", isMath);
    }

    const topics = getActiveTopics();
    const topicSelect = document.getElementById("filterTopic");
    topicSelect.innerHTML = `<option value="ALL">All Topics (${total} ${isMath ? "Problems" : "Questions"})</option>` +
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
    }, 2600);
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
        if (isMathSubject()) {
            if (!state.mathExamSlots.length) {
                drawMathExam();
            }
            state.activeList = state.mathExamSlots.map(slot => slot.choices[slot.selectedChoice || 0]);
        } else {
            if (state.examSimIds.length !== 24) {
                drawRandom24Exam();
            }
            const mapById = new Map(allQuestions.map(q => [q.id, q]));
            state.activeList = state.examSimIds.map(id => mapById.get(id)).filter(Boolean);
        }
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
            pool = pool.filter(q => !isQuestionAttempted(q, state.answers[q.id]));
        } else if (state.filterStatus === "MISSED") {
            pool = pool.filter(q => isQuestionMissed(q, state.answers[q.id]));
        }

        const query = state.filterSearch.trim().toLowerCase();
        if (query.length > 0) {
            pool = pool.filter(q => {
                const inQ = (q.question || q.prompt || "").toLowerCase().includes(query);
                const inTopic = (q.topic || "").toLowerCase().includes(query);
                const inSubtopic = (q.subtopic || "").toLowerCase().includes(query);
                const inExp = (q.explanation || q.referenceSolution || "").toLowerCase().includes(query);
                const inOpts = Array.isArray(q.options) && q.options.some(opt => opt.toLowerCase().includes(query));
                return inQ || inTopic || inSubtopic || inExp || inOpts;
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
    } else if (!preserveCurrentId) {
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
// MODE SWITCHING & EXAM SIMULATION (DBM 24-Q + MATH PARTIAL / FULL EXAM)
// =========================================================================
function setMathExamScope(scope) {
    if (!isMathSubject()) return;
    state.mathExamScope = scope === "full" ? "full" : "partial";
    startNewExamSim(false);
}

function selectMathExamChoice(slotIdx, choiceIdx) {
    if (!isMathSubject() || !state.mathExamSlots[slotIdx]) return;
    if (choiceIdx < 0 || choiceIdx >= state.mathExamSlots[slotIdx].choices.length) return;
    state.mathExamSlots[slotIdx].selectedChoice = choiceIdx;
    rebuildActiveList(true);
    state.currentIndex = slotIdx;
    renderAll();
}

function switchMode(newMode) {
    state.mode = newMode;
    const isMath = isMathSubject();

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
    const mathScopeBar = document.getElementById("mathExamScopeBar");
    const shortcutsHint = document.getElementById("modeShortcutsHint");
    const examSimSidebarBox = document.getElementById("examSimSidebarBox");

    document.getElementById("examResultsScreen").classList.add("hidden");
    document.getElementById("quizWorkspace").classList.remove("hidden");

    if (mathScopeBar) {
        mathScopeBar.classList.toggle("hidden", !(isMath && newMode === "exam24"));
    }
    if (shortcutsHint) {
        shortcutsHint.classList.toggle("hidden", isMath);
    }

    if (newMode === "practice") {
        filterBar.classList.remove("hidden");
        examSimSidebarBox.classList.add("hidden");
        modeStripText.innerHTML = isMath
            ? "<strong>Practice Mode:</strong> Solve step by step with the WYSIWYG math box or upload a photo of your paper, reveal progressive hints, and check with the AI Tutor."
            : "<strong>Practice Mode:</strong> Immediate feedback &amp; explanation upon clicking an option. Filter by topic, difficulty, or keyword below.";
        rebuildActiveList(false);
    } else if (newMode === "exam24") {
        filterBar.classList.add("hidden");
        examSimSidebarBox.classList.remove("hidden");
        if (isMath) {
            modeStripText.innerHTML = "<strong>LUISS Math Exam Sim:</strong> Authentic exam layout with Theory (Q) &amp; Problem (P + A/B Choice) slots. Graded together on the 30-point scale.";
            if (!state.mathExamSlots.length) {
                startNewExamSim(true);
                return;
            }
        } else {
            modeStripText.innerHTML = "<strong>24-Question Exam Sim:</strong> Simulates the official 24-question LUISS exam. Answers are graded together upon submission.";
            if (state.examSimIds.length !== 24) {
                startNewExamSim(true);
                return;
            }
        }
        rebuildActiveList(false);
    } else if (newMode === "fulldeck") {
        filterBar.classList.remove("hidden");
        examSimSidebarBox.classList.add("hidden");
        modeStripText.innerHTML = isMath
            ? "<strong>Full Deck Mode:</strong> Browse and solve problems in continuous multi-card pages (10 per page) with live AI grading."
            : "<strong>Full Deck Mode:</strong> Browse and answer questions in continuous multi-card pages (25 per page) with instant feedback.";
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

function drawMathExam() {
    const allQuestions = getActiveQuestions();
    const theoryQs = shuffleArray(allQuestions.filter(q => q.examType === "theory"));
    const problemQs = shuffleArray(allQuestions.filter(q => q.examType !== "theory"));

    const usedIds = new Set();
    const pickUnique = (primaryPool, fallbackPool) => {
        let candidate = primaryPool.find(q => !usedIds.has(q.id));
        if (!candidate) candidate = fallbackPool.find(q => !usedIds.has(q.id));
        if (!candidate) candidate = primaryPool[0] || fallbackPool[0];
        if (candidate) usedIds.add(candidate.id);
        return candidate;
    };

    const slots = [
        { slotNum: 1, code: "Q1", label: "Q1 · Theory", hasChoice: false, choices: [pickUnique(theoryQs, allQuestions)], selectedChoice: 0 },
        { slotNum: 2, code: "Q2", label: "Q2 · Theory", hasChoice: false, choices: [pickUnique(theoryQs, allQuestions)], selectedChoice: 0 },
        { slotNum: 3, code: "Q3", label: "Q3 · Theory", hasChoice: false, choices: [pickUnique(theoryQs, allQuestions)], selectedChoice: 0 },
        { slotNum: 4, code: "P4", label: "P4 · Problem", hasChoice: false, choices: [pickUnique(problemQs, allQuestions)], selectedChoice: 0 },
        { slotNum: 5, code: "P5", label: "P5 · Problem", hasChoice: false, choices: [pickUnique(problemQs, allQuestions)], selectedChoice: 0 },
        { slotNum: 6, code: "P6", label: "P6 · Problem", hasChoice: false, choices: [pickUnique(problemQs, allQuestions)], selectedChoice: 0 },
        {
            slotNum: 7,
            code: "P7",
            label: "P7 · Problem (Choice A or B)",
            hasChoice: true,
            choices: [pickUnique(problemQs, allQuestions), pickUnique(problemQs, allQuestions)].filter(Boolean),
            selectedChoice: 0
        }
    ];

    if (state.mathExamScope === "full") {
        slots.push(
            { slotNum: 8, code: "Q8", label: "Q8 · Theory", hasChoice: false, choices: [pickUnique(theoryQs, allQuestions)], selectedChoice: 0 },
            { slotNum: 9, code: "Q9", label: "Q9 · Theory", hasChoice: false, choices: [pickUnique(theoryQs, allQuestions)], selectedChoice: 0 },
            { slotNum: 10, code: "P10", label: "P10 · Problem", hasChoice: false, choices: [pickUnique(problemQs, allQuestions)], selectedChoice: 0 },
            {
                slotNum: 11,
                code: "P11",
                label: "P11 · Problem (Choice A or B)",
                hasChoice: true,
                choices: [pickUnique(problemQs, allQuestions), pickUnique(problemQs, allQuestions)].filter(Boolean),
                selectedChoice: 0
            }
        );
    }

    state.mathExamSlots = slots;
}

function startNewExamSim(silent = false) {
    const isMath = isMathSubject();
    if (isMath) {
        drawMathExam();
    } else {
        drawRandom24Exam();
    }
    state.examSimAnswers = {};
    state.examSimSubmitted = false;
    state.currentIndex = 0;

    document.getElementById("examResultsScreen").classList.add("hidden");
    document.getElementById("quizWorkspace").classList.remove("hidden");

    rebuildActiveList(false);
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
    if (!silent) {
        if (isMath) {
            const label = state.mathExamScope === "full" ? "Full Math Exam (Q1–P11)" : "Partial Math Exam (Q1–P7)";
            showToast(`Generated new ${label}`);
        } else {
            showToast("Drew 24 new exam questions");
        }
    }
}

async function submitMathExamSimulation() {
    if (state.isGradingExam) return;
    state.isGradingExam = true;
    renderAll();

    const slots = state.mathExamSlots;
    const totalSlots = slots.length;
    let earnedPoints = 0;
    const slotResults = [];

    for (let i = 0; i < totalSlots; i++) {
        const slot = slots[i];
        const chosenChoiceIdx = slot.selectedChoice || 0;
        const q = slot.choices[chosenChoiceIdx];
        const ans = state.examSimAnswers[q.id] || {};
        const hasText = Boolean(ans.studentWork && ans.studentWork.trim());
        const hasImage = Boolean(ans.studentImage && ans.studentImage.base64);

        const sidebarBtn = document.getElementById("btnSidebarSubmitSim");
        const bottomBtn = document.getElementById("btnSubmitExamSim");
        if (sidebarBtn) sidebarBtn.textContent = `Grading ${slot.code} (${i + 1}/${totalSlots})...`;
        if (bottomBtn) bottomBtn.textContent = `Grading ${slot.code} (${i + 1}/${totalSlots})...`;

        if (!hasText && !hasImage) {
            const unansObj = {
                ...ans,
                status: "unanswered",
                summary: "No written or uploaded solution was submitted for this exam slot."
            };
            state.examSimAnswers[q.id] = unansObj;
            slotResults.push({ slot, q, ans: unansObj, points: 0 });
            continue;
        }

        try {
            const feedback = await MathGrader.gradeSubmission({
                question: q,
                studentWork: ans.studentWork || "",
                studentImage: hasImage ? { mimeType: ans.studentImage.mimeType, base64: ans.studentImage.base64 } : null,
                hintsUsed: 0
            });
            const pts = feedback.status === "correct" ? 1 : (feedback.status === "partial" ? 0.5 : 0);
            earnedPoints += pts;

            const gradedObj = {
                ...ans,
                status: feedback.status || "incorrect",
                summary: feedback.summary || "",
                stepDiagnosis: feedback.stepDiagnosis || "",
                nextStepNudge: feedback.nextStepNudge || ""
            };
            state.examSimAnswers[q.id] = gradedObj;

            // Sync into persistent practice mastery
            state.answers[q.id] = {
                studentWork: ans.studentWork || "",
                hintsUsed: 0,
                status: gradedObj.status
            };
            slotResults.push({ slot, q, ans: gradedObj, points: pts });
        } catch (err) {
            const errObj = {
                ...ans,
                status: "incorrect",
                summary: `Grading error: ${err.message}`
            };
            state.examSimAnswers[q.id] = errObj;
            slotResults.push({ slot, q, ans: errObj, points: 0 });
        }
    }

    saveState();
    state.isGradingExam = false;
    state.examSimSubmitted = true;

    const pct = Math.round((earnedPoints / totalSlots) * 100);
    const raw30 = (earnedPoints / totalSlots) * 31;
    const italianGrade = raw30 >= 30.5 ? "30L" : `${Math.round(raw30)}/30`;
    const numericGrade = Math.round(raw30);

    const scopeLabel = state.mathExamScope === "full" ? "Full Math Exam (Q1–P11)" : "Partial Math Exam (Q1–P7)";
    document.getElementById("simResultBadge").textContent = `${scopeLabel} Results`;
    document.getElementById("simScoreVal").textContent = `${earnedPoints}/${totalSlots}`;
    document.getElementById("simPctVal").textContent = `${pct}%`;
    document.getElementById("simItalianGrade").textContent = italianGrade;

    const headline = document.getElementById("simResultHeadline");
    const subline = document.getElementById("simResultSubline");
    if (numericGrade >= 28) {
        headline.textContent = "Distinction Performance!";
        subline.textContent = "Outstanding mathematical rigor across theory and problem-solving.";
    } else if (numericGrade >= 18) {
        headline.textContent = "Exam Passed!";
        subline.textContent = "Solid result. Inspect the AI step-by-step diagnosis below to push toward 30L.";
    } else {
        headline.textContent = "Below Passing Threshold (< 18/30)";
        subline.textContent = "Review the step-by-step diagnoses and reference solutions below before retaking.";
    }

    const reviewList = document.getElementById("simMissedReviewList");
    reviewList.innerHTML = `
        <h3 class="text-base font-extrabold text-slate-900 dark:text-white px-1">
            Slot-by-Slot AI Diagnostic Breakdown (${totalSlots} Exam Slots)
        </h3>
    ` + slotResults.map(({ slot, q, ans, points }) => {
        const badgeMap = {
            correct: "bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border-emerald-200 dark:border-emerald-800/70",
            partial: "bg-amber-50 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300 border-amber-200 dark:border-amber-800/70",
            incorrect: "bg-rose-50 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300 border-rose-200 dark:border-rose-800/70",
            unanswered: "bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 border-slate-200 dark:border-slate-700"
        };
        const statusCls = badgeMap[ans.status] || badgeMap.incorrect;
        const choiceTag = slot.hasChoice ? ` · Option ${slot.selectedChoice === 1 ? "B" : "A"}` : "";

        const workPreview = ans.studentWork && ans.studentWork.trim()
            ? `<div class="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200 dark:border-slate-700 text-xs overflow-x-auto">
                   <div class="font-bold uppercase text-[10px] text-slate-500 mb-1">Your Submitted Work</div>
                   <div>$$${ans.studentWork}$$</div>
               </div>`
            : (ans.studentImage ? `<div class="text-xs italic text-indigo-600 dark:text-indigo-400">Handwritten photo submitted for grading.</div>` : "");

        return `
            <div class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 shadow-xs space-y-3">
                <div class="flex flex-wrap items-center justify-between gap-2">
                    <span class="text-xs font-extrabold px-2.5 py-0.5 rounded-lg bg-slate-900 dark:bg-indigo-600 text-white">
                        ${escapeHtml(slot.label)}${choiceTag} · ${escapeHtml(q.topic)}
                    </span>
                    <span class="text-xs font-bold px-2.5 py-0.5 rounded-full border ${statusCls}">
                        ${ans.status.toUpperCase()} (${points} / 1 pt)
                    </span>
                </div>
                <div class="text-sm font-medium text-slate-900 dark:text-white leading-relaxed">${q.prompt}</div>
                ${workPreview}
                <div class="p-3.5 rounded-xl bg-indigo-50/70 dark:bg-indigo-950/40 border border-indigo-100 dark:border-indigo-900/70 text-xs space-y-1.5 text-slate-800 dark:text-slate-200">
                    <div><strong class="text-indigo-950 dark:text-indigo-300">AI Tutor Assessment:</strong> ${escapeHtml(ans.summary)}</div>
                    ${ans.stepDiagnosis ? `<div><strong>Step Diagnosis:</strong> ${ans.stepDiagnosis}</div>` : ""}
                </div>
                <div class="p-3.5 rounded-xl bg-emerald-50/60 dark:bg-emerald-950/30 border border-emerald-200/80 dark:border-emerald-800/60 text-xs text-slate-800 dark:text-slate-200">
                    <strong class="text-emerald-900 dark:text-emerald-300">Reference Solution:</strong> ${q.referenceSolution}
                </div>
            </div>
        `;
    }).join("");

    if (typeof renderMathInElement === "function") {
        renderMathInElement(reviewList, {
            delimiters: [
                { left: "$$", right: "$$", display: true },
                { left: "$", right: "$", display: false }
            ],
            throwOnError: false
        });
    }

    document.getElementById("quizWorkspace").classList.add("hidden");
    document.getElementById("examResultsScreen").classList.remove("hidden");
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
}

function submitExamSimulation() {
    if (isMathSubject()) {
        submitMathExamSimulation();
        return;
    }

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

    document.getElementById("simResultBadge").textContent = "24-Question Exam Simulation Results";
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
    const missed = allQuestions.filter(q => isQuestionMissed(q, state.answers[q.id]));
    if (missed.length === 0) {
        showToast("No missed questions to retry yet!");
        return;
    }

    if (isMathSubject() && typeof state.answers[q.id] === "object") {
    delete state.answers[q.id].status;
    delete state.answers[q.id].summary;
    delete state.answers[q.id].stepDiagnosis;
    delete state.answers[q.id].nextStepNudge;
}
    saveState();

    state.subsetIds = missed.map(q => q.id);
    if (state.mode === "exam24") {
        switchMode("practice");
        return;
    }
    rebuildActiveList(false);
    renderAll();
    window.scrollTo({ top: 0, behavior: "smooth" });
    showToast(`Practicing ${missed.length} previously missed item${missed.length > 1 ? "s" : ""}`);
}

function exitSubsetMode() {
    state.subsetIds = null;
    rebuildActiveList(false);
    renderAll();
    showToast(`Returned to full ${getActiveQuestions().length}-item bank`);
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
        const pageSize = isMathSubject() ? 10 : 25;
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
    const pageSize = isMathSubject() ? 10 : 25;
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
    state.mathExamSlots = [];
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
    } else if (!isMathSubject() && ["1", "2", "3", "4", "a", "b", "c", "d", "A", "B", "C", "D"].includes(e.key)) {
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

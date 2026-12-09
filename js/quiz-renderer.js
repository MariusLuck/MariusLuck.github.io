// =========================================================================
// LUISS Study Hub — UI & Question Rendering Engine
// =========================================================================
// Put this at the top of your existing question-rendering function
function renderSubjectMenus() {
    // 1. Top Header Quick Dropdown List
    const dropdownList = document.getElementById("subjectDropdownList");
    dropdownList.innerHTML = SUBJECTS.map(subj => {
        const isActive = subj.id === state.activeSubjectId;
        const isAvailable = subj.status === "available";
        const stats = getSubjectProgressStats(subj);

        if (!isAvailable) {
            return `
                <button type="button" onclick="selectSubject('${subj.id}')"
                    class="w-full px-3.5 py-2.5 text-left flex items-center justify-between gap-2 opacity-60 hover:bg-slate-50 dark:hover:bg-slate-800/60 transition-colors cursor-pointer">
                    <div class="min-w-0">
                        <div class="text-xs font-bold text-slate-700 dark:text-slate-300 truncate">${escapeHtml(subj.shortTitle)}</div>
                        <div class="text-[11px] text-slate-400 dark:text-slate-500 truncate">${escapeHtml(subj.subtitle)}</div>
                    </div>
                    <span class="px-2 py-0.5 rounded-full text-[10px] font-bold bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400 shrink-0">
                        Coming Soon
                    </span>
                </button>
            `;
        }

        return `
            <button type="button" onclick="selectSubject('${subj.id}')"
                class="w-full px-3.5 py-2.5 text-left flex items-center justify-between gap-2 ${isActive ? "bg-indigo-50/80 dark:bg-indigo-950/60" : "hover:bg-slate-50 dark:hover:bg-slate-800"} transition-colors cursor-pointer">
                <div class="min-w-0">
                    <div class="flex items-center gap-1.5">
                        <span class="text-xs font-extrabold ${isActive ? "text-indigo-700 dark:text-indigo-300" : "text-slate-900 dark:text-white"} truncate">
                            ${escapeHtml(subj.shortTitle)}
                        </span>
                        ${isActive ? `<span class="w-1.5 h-1.5 rounded-full bg-indigo-600 dark:bg-indigo-400 shrink-0"></span>` : ""}
                    </div>
                    <div class="text-[11px] text-slate-500 dark:text-slate-400 truncate">
                        ${stats.answered}/${stats.total} answered · ${subj.questions.length} Qs
                    </div>
                </div>
                <span class="px-2 py-0.5 rounded-full text-[10px] font-extrabold bg-emerald-50 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 border border-emerald-200/70 dark:border-emerald-800/70 shrink-0">
                    Active
                </span>
            </button>
        `;
    }).join("");

    // 2. Full Subject Hub Modal Cards
    const catalogGrid = document.getElementById("subjectCatalogGrid");
    catalogGrid.innerHTML = SUBJECTS.map(subj => {
        const isActive = subj.id === state.activeSubjectId;
        const isAvailable = subj.status === "available";
        const stats = getSubjectProgressStats(subj);

        if (!isAvailable) {
            return `
                <div class="rounded-2xl border border-dashed border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-slate-800/30 p-5 flex flex-col justify-between opacity-75">
                    <div>
                        <div class="flex items-center justify-between gap-2 mb-2.5">
                            <span class="px-2.5 py-1 rounded-lg text-xs font-extrabold bg-slate-200/80 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                                ${escapeHtml(subj.code)}
                            </span>
                            <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-slate-200/70 dark:bg-slate-800 text-slate-600 dark:text-slate-400">
                                Coming Soon
                            </span>
                        </div>
                        <h3 class="text-sm font-extrabold text-slate-800 dark:text-slate-200">${escapeHtml(subj.fullTitle)}</h3>
                        <p class="text-xs text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">${escapeHtml(subj.description)}</p>
                    </div>
                    <div class="mt-4 pt-3 border-t border-slate-200/60 dark:border-slate-800 flex items-center justify-between">
                        <span class="text-[11px] font-semibold text-slate-400 dark:text-slate-500">${escapeHtml(subj.metaLabel || "Question bank in preparation")}</span>
                        <button type="button" onclick="selectSubject('${subj.id}')"
                            class="px-3 py-1.5 rounded-xl text-xs font-bold bg-slate-200/70 dark:bg-slate-800 text-slate-500 dark:text-slate-400 cursor-pointer">
                            Locked
                        </button>
                    </div>
                </div>
            `;
        }

        return `
            <div class="rounded-2xl border-2 ${isActive ? "border-indigo-600 dark:border-indigo-500 bg-indigo-50/30 dark:bg-indigo-950/25" : "border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-800/50"} p-5 flex flex-col justify-between shadow-xs transition-all">
                <div>
                    <div class="flex items-center justify-between gap-2 mb-2.5">
                        <span class="px-2.5 py-1 rounded-lg text-xs font-extrabold bg-slate-900 dark:bg-indigo-600 text-white">
                            ${escapeHtml(subj.code)}
                        </span>
                        <span class="px-2.5 py-0.5 rounded-full text-[11px] font-bold bg-emerald-50 dark:bg-emerald-950/80 text-emerald-700 dark:text-emerald-300 border border-emerald-200/80 dark:border-emerald-800/70">
                            ${isActive ? "Currently Studying" : "Available"}
                        </span>
                    </div>
                    <h3 class="text-sm sm:text-base font-extrabold text-slate-900 dark:text-white">${escapeHtml(subj.fullTitle)}</h3>
                    <p class="text-xs text-slate-600 dark:text-slate-300 mt-1 leading-relaxed">${escapeHtml(subj.description)}</p>

                    <!-- Progress Bar inside Card -->
                    <div class="mt-3.5">
                        <div class="flex items-center justify-between text-[11px] font-bold text-slate-600 dark:text-slate-300 mb-1">
                            <span>Progress: ${stats.answered} / ${stats.total}</span>
                            <span class="text-indigo-600 dark:text-indigo-400">${stats.pct}%</span>
                        </div>
                        <div class="w-full h-1.5 bg-slate-200/80 dark:bg-slate-700 rounded-full overflow-hidden">
                            <div class="h-full bg-indigo-600 dark:bg-indigo-500 rounded-full transition-all duration-300" style="width: ${stats.pct}%"></div>
                        </div>
                    </div>
                </div>

                <div class="mt-4 pt-3 border-t border-slate-200/70 dark:border-slate-700/70 flex items-center justify-between">
                    <span class="text-[11px] font-bold text-slate-500 dark:text-slate-400">${escapeHtml(subj.metaLabel || `${stats.total} Questions`)}</span>
                    <button type="button" onclick="selectSubject('${subj.id}')"
                        class="px-4 py-1.5 rounded-xl text-xs font-bold bg-indigo-600 hover:bg-indigo-700 text-white shadow-2xs transition-colors cursor-pointer">
                        ${isActive ? "Continue Studying →" : "Select Subject →"}
                    </button>
                </div>
            </div>
        `;
    }).join("");
}

function renderQuestionCard(q, positionNum, totalCount) {
    const isExam = state.mode === "exam24";
    const chosenOriginalIdx = isExam ? state.examSimAnswers[q.id] : state.answers[q.id];
    const hasAnswered = chosenOriginalIdx !== undefined;
    const showFeedback = isExam ? state.examSimSubmitted : hasAnswered;
    const isCorrect = chosenOriginalIdx === q.answer;

    const optionOrder = getOptionOrder(q.id);
    const displayLetters = ["A", "B", "C", "D"];

    const diffBadge = q.difficulty === "Hard"
        ? `<span class="px-2 py-0.5 rounded-md text-[11px] font-bold bg-purple-50 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300 border border-purple-200/70 dark:border-purple-800/70">Hard</span>`
        : `<span class="px-2 py-0.5 rounded-md text-[11px] font-bold bg-sky-50 dark:bg-sky-950/70 text-sky-700 dark:text-sky-300 border border-sky-200/70 dark:border-sky-800/70">Medium</span>`;

    let statusPill = "";
    if (showFeedback) {
        if (!hasAnswered) {
            statusPill = `<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-50 dark:bg-amber-950/70 text-amber-700 dark:text-amber-300 border border-amber-200 dark:border-amber-800/70">Skipped</span>`;
        } else if (isCorrect) {
            statusPill = `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-emerald-50 dark:bg-emerald-950/70 text-emerald-700 dark:text-emerald-300 border border-emerald-200 dark:border-emerald-800/70">✓ Correct</span>`;
        } else {
            statusPill = `<span class="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold bg-rose-50 dark:bg-rose-950/70 text-rose-700 dark:text-rose-300 border border-rose-200 dark:border-rose-800/70">✕ Incorrect</span>`;
        }
    } else if (hasAnswered) {
        const chosenDisplayPos = optionOrder.indexOf(chosenOriginalIdx);
        statusPill = `<span class="px-2.5 py-0.5 rounded-full text-xs font-bold bg-indigo-50 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 border border-indigo-200 dark:border-indigo-800/70">Selected ${displayLetters[chosenDisplayPos]}</span>`;
    }

    const optionsHtml = optionOrder.map((origIdx, displayIdx) => {
        const letter = displayLetters[displayIdx];
        const optionText = q.options[origIdx];
        const isSelected = chosenOriginalIdx === origIdx;
        const isRight = q.answer === origIdx;

        let btnClass = "w-full text-left p-3.5 sm:p-4 rounded-xl border-2 transition-all duration-150 flex items-start gap-3 ";
        let badgeClass = "w-7 h-7 rounded-lg flex items-center justify-center text-xs font-extrabold shrink-0 mt-0.5 transition-colors ";
        let iconHtml = "";

        if (showFeedback) {
            btnClass += "cursor-default ";
            if (isRight) {
                btnClass += "bg-emerald-50/90 dark:bg-emerald-950/50 border-emerald-500 text-emerald-950 dark:text-emerald-100 shadow-2xs";
                badgeClass += "bg-emerald-600 text-white";
                iconHtml = `<span class="ml-auto text-emerald-600 dark:text-emerald-400 font-extrabold text-sm shrink-0 mt-1">✓</span>`;
            } else if (isSelected && !isRight) {
                btnClass += "bg-rose-50/90 dark:bg-rose-950/50 border-rose-500 text-rose-950 dark:text-rose-100";
                badgeClass += "bg-rose-600 text-white";
                iconHtml = `<span class="ml-auto text-rose-600 dark:text-rose-400 font-extrabold text-sm shrink-0 mt-1">✕</span>`;
            } else {
                btnClass += "bg-white dark:bg-slate-900/60 border-slate-200/70 dark:border-slate-800 text-slate-500 dark:text-slate-400 opacity-75";
                badgeClass += "bg-slate-100 dark:bg-slate-800 text-slate-500 dark:text-slate-400";
            }
        } else {
            btnClass += "cursor-pointer ";
            if (isSelected) {
                btnClass += "bg-indigo-50/80 dark:bg-indigo-950/60 border-indigo-600 dark:border-indigo-500 text-indigo-950 dark:text-indigo-100 shadow-2xs";
                badgeClass += "bg-indigo-600 text-white";
            } else {
                btnClass += "bg-white dark:bg-slate-800/40 border-slate-200 dark:border-slate-700/80 hover:border-indigo-300 dark:hover:border-indigo-500/70 hover:bg-slate-50/80 dark:hover:bg-slate-800 text-slate-800 dark:text-slate-200";
                badgeClass += "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 group-hover:bg-indigo-100 dark:group-hover:bg-indigo-900/70 group-hover:text-indigo-700 dark:group-hover:text-indigo-300";
            }
        }

        return `
            <button type="button" onclick="handleOptionClick(${q.id}, ${origIdx})" class="group ${btnClass}" ${showFeedback ? "disabled" : ""}>
                <span class="${badgeClass}">${letter}</span>
                <span class="text-xs sm:text-sm font-medium leading-relaxed">${escapeHtml(optionText)}</span>
                ${iconHtml}
            </button>
        `;
    }).join("");

    const correctDisplayLetter = displayLetters[optionOrder.indexOf(q.answer)];
    const explanationBlock = showFeedback ? `
        <div class="mt-4 p-4 rounded-xl bg-slate-50 dark:bg-slate-800/80 border border-slate-200/90 dark:border-slate-700/80 text-xs sm:text-sm text-slate-700 dark:text-slate-200 leading-relaxed animate-card">
            <span class="font-extrabold text-slate-900 dark:text-white">Explanation (Correct: ${correctDisplayLetter}): </span>
            <span>${escapeHtml(q.explanation)}</span>
        </div>
    ` : "";

    return `
        <article id="card-q-${q.id}" class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xs animate-card transition-colors">
            <div class="flex flex-wrap items-center justify-between gap-2 mb-3.5">
                <div class="flex flex-wrap items-center gap-1.5">
                    <span class="px-2.5 py-0.5 rounded-lg text-xs font-extrabold bg-slate-900 dark:bg-indigo-600 text-white">
                        ${positionNum} / ${totalCount}
                    </span>
                    <span class="px-2.5 py-0.5 rounded-md text-[11px] font-bold bg-indigo-50 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300">
                        ${escapeHtml(q.topic)}
                    </span>
                    ${diffBadge}
                    <span class="text-[11px] font-medium text-slate-400 dark:text-slate-500">#${q.id}</span>
                </div>
                ${statusPill}
            </div>

            <h2 class="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-snug mb-4">
                ${escapeHtml(q.question)}
            </h2>

            <div class="space-y-2.5">
                ${optionsHtml}
            </div>

            ${explanationBlock}
        </article>
    `;
}

function renderAll() {
    const allQuestions = getActiveQuestions();
    const topics = getActiveTopics();
    const isMath = isMathSubject();

    // 1. Global Header Metrics
    const totalBank = allQuestions.length;
    let answeredBank = 0;
    let correctBank = 0;
    let missedBank = 0;

    allQuestions.forEach(q => {
        const ans = state.answers[q.id];
        if (isQuestionAttempted(q, ans)) {
            answeredBank++;
            if (isQuestionCorrect(q, ans)) correctBank++;
            else if (isQuestionMissed(q, ans)) missedBank++;
        }
    });

    document.getElementById("statAnswered").textContent = `${answeredBank} / ${totalBank}`;
    document.getElementById("statAccuracy").textContent = answeredBank > 0
        ? `${Math.round((correctBank / answeredBank) * 100)}%`
        : "—";
    document.getElementById("statStreak").textContent = `${state.streak}`;
    document.getElementById("statMissed").textContent = `${missedBank}`;
    document.getElementById("topMissedCount").textContent = `${missedBank}`;

  // Shuffle Button States (null-safe)
    const btnSQ = document.getElementById("btnShuffleQ");
    const lblSQ = document.getElementById("shuffleQLabel");
    if (btnSQ && lblSQ) {
        if (state.shuffleQuestions) {
            btnSQ.className = "inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold border border-indigo-300 dark:border-indigo-700 bg-indigo-50 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 transition-all cursor-pointer";
            lblSQ.textContent = "On";
            lblSQ.className = "font-bold text-indigo-700 dark:text-indigo-300";
        } else {
            btnSQ.className = "inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all cursor-pointer";
            lblSQ.textContent = "Off";
            lblSQ.className = "font-bold text-slate-500 dark:text-slate-400";
        }
    }

    const btnSO = document.getElementById("btnShuffleOpt");
    const lblSO = document.getElementById("shuffleOptLabel");
    if (btnSO && lblSO) {
        if (state.shuffleOptions) {
            btnSO.className = "inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold border border-indigo-300 dark:border-indigo-700 bg-indigo-50 dark:bg-indigo-950/80 text-indigo-700 dark:text-indigo-300 transition-all cursor-pointer";
            lblSO.textContent = "On";
            lblSO.className = "font-bold text-indigo-700 dark:text-indigo-300";
        } else {
            btnSO.className = "inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-semibold border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700 transition-all cursor-pointer";
            lblSO.textContent = "Off";
            lblSO.className = "font-bold text-slate-500 dark:text-slate-400";
        }
    }

    // Math Partial vs Full Exam Toggle Styling
    if (isMath && state.mode === "exam24") {
        ["partial", "full"].forEach(sc => {
            const b = document.getElementById(`scopeBtn-${sc}`);
            if (!b) return;
            b.className = state.mathExamScope === sc
                ? "px-2.5 py-1 rounded-md text-[11px] font-bold bg-indigo-600 text-white transition-all cursor-pointer"
                : "px-2.5 py-1 rounded-md text-[11px] font-bold text-slate-600 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-all cursor-pointer";
        });
    }

    // Subset Banner Visibility
    const subsetBanner = document.getElementById("subsetBanner");
    if (state.mode !== "exam24" && Array.isArray(state.subsetIds) && state.subsetIds.length > 0) {
        subsetBanner.classList.remove("hidden");
        document.getElementById("subsetBannerTitle").textContent = "Retry Missed Session Active:";
        document.getElementById("subsetBannerDesc").textContent = `Showing ${state.activeList.length} missed item(s).`;
    } else {
        subsetBanner.classList.add("hidden");
    }

    // 2. Render Active Questions
    const renderArea = document.getElementById("questionRenderArea");
    const emptyState = document.getElementById("emptyFilterState");
    const singleBottomNav = document.getElementById("singleBottomNav");
    const fullDeckPagination = document.getElementById("fullDeckPagination");

    const listLen = state.activeList.length;

    if (listLen === 0) {
        emptyState.classList.remove("hidden");
        renderArea.innerHTML = "";
        singleBottomNav.classList.add("hidden");
        fullDeckPagination.classList.add("hidden");
    } else {
        emptyState.classList.add("hidden");

        if (state.mode === "fulldeck") {
            singleBottomNav.classList.add("hidden");
            fullDeckPagination.classList.remove("hidden");

            const pageSize = isMath ? 10 : 25;
            const totalPages = Math.ceil(listLen / pageSize);
            if (state.deckPage >= totalPages) state.deckPage = 0;

            const start = state.deckPage * pageSize;
            const slice = state.activeList.slice(start, start + pageSize);

            if (isMath) {
                renderArea.innerHTML = slice.map(q =>
                    `<article id="card-q-${q.id}" class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xs animate-card"></article>`
                ).join("");

                slice.forEach((q, i) => {
                    const cardEl = document.getElementById(`card-q-${q.id}`);
                    window.renderMathQuestion(
                        cardEl,
                        q,
                        state.answers[q.id] || {},
                        (questionId, updatedData) => {
                            const prevCorrect = isQuestionCorrect(q, state.answers[questionId]);
                            state.answers[questionId] = {
                                ...(state.answers[questionId] || {}),
                                ...updatedData
                            };
                            if (updatedData.status === "correct" && !prevCorrect) state.streak += 1;
                            else if (updatedData.status === "incorrect") state.streak = 0;
                            saveState();
                            renderAll();
                        },
                        { positionLabel: `${start + i + 1} / ${listLen}` }
                    );
                });
            } else {
                renderArea.innerHTML = slice
                    .map((q, i) => renderQuestionCard(q, start + i + 1, listLen))
                    .join("");
            }

            document.getElementById("deckPageLabel").textContent = `Page ${state.deckPage + 1} of ${totalPages} (${listLen} ${isMath ? "problems" : "questions"})`;
            document.getElementById("btnPagePrev").disabled = state.deckPage === 0;
            document.getElementById("btnPageNext").disabled = state.deckPage >= totalPages - 1;
        } else {
            fullDeckPagination.classList.add("hidden");
            singleBottomNav.classList.remove("hidden");

            if (state.currentIndex >= listLen) state.currentIndex = 0;
            const currentQ = state.activeList[state.currentIndex];

            if (isMath) {
                const isExam = state.mode === "exam24";
                const examSlot = isExam ? state.mathExamSlots[state.currentIndex] : null;
                const savedObj = isExam
                    ? (state.examSimAnswers[currentQ.id] || {})
                    : (state.answers[currentQ.id] || {});

                renderArea.innerHTML = `<article id="card-q-${currentQ.id}" class="bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xs animate-card"></article>`;
                window.renderMathQuestion(
                    renderArea.firstElementChild,
                    currentQ,
                    savedObj,
                    (questionId, updatedData) => {
                        if (isExam) {
                            state.examSimAnswers[questionId] = {
                                ...(state.examSimAnswers[questionId] || {}),
                                ...updatedData
                            };
                            // Update sidebar answered badge without re-mounting the active <math-field>
                            const navAns = state.activeList.filter(item => isQuestionAttempted(item, state.examSimAnswers[item.id])).length;
                            document.getElementById("navCountBadge").textContent = `${navAns} / ${listLen}`;
                            document.getElementById("examSimAnsweredPill").textContent = `${navAns} / ${listLen}`;
                        } else {
                            const prevCorrect = isQuestionCorrect(currentQ, state.answers[questionId]);
                            state.answers[questionId] = {
                                ...(state.answers[questionId] || {}),
                                ...updatedData
                            };
                            if (updatedData.status === "correct" && !prevCorrect) state.streak += 1;
                            else if (updatedData.status === "incorrect") state.streak = 0;
                            saveState();
                            if (updatedData.status) {
                                renderAll();
                            }
                        }
                    },
                    {
                        examMode: isExam,
                        examSlot,
                        slotIndex: state.currentIndex,
                        examSubmitted: state.examSimSubmitted,
                        positionLabel: isExam && examSlot ? examSlot.code : `${state.currentIndex + 1} / ${listLen}`
                    }
                );
            } else {
                renderArea.innerHTML = renderQuestionCard(currentQ, state.currentIndex + 1, listLen);
            }

            document.getElementById("btnPrev").disabled = state.currentIndex === 0;
            const slotMeta = isMath && state.mode === "exam24" && state.mathExamSlots[state.currentIndex]
                ? ` (${state.mathExamSlots[state.currentIndex].label})`
                : "";
            document.getElementById("stepCounterLabel").textContent = `Question ${state.currentIndex + 1} of ${listLen}${slotMeta}`;

            const btnNext = document.getElementById("btnNext");
            const btnSubmitExam = document.getElementById("btnSubmitExamSim");

            if (state.mode === "exam24" && state.currentIndex === listLen - 1 && !state.examSimSubmitted) {
                btnNext.classList.add("hidden");
                btnSubmitExam.classList.remove("hidden");
                btnSubmitExam.disabled = state.isGradingExam;
                btnSubmitExam.innerHTML = isMath
                    ? `<span>${state.isGradingExam ? "Grading Exam..." : `Submit ${state.mathExamScope === "full" ? "Full" : "Partial"} Exam`}</span>`
                    : `<span>Submit 24-Q Exam</span><svg class="w-4 h-4" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" d="M5 13l4 4L19 7"/></svg>`;
            } else {
                btnNext.classList.remove("hidden");
                btnNext.disabled = state.currentIndex >= listLen - 1;
                btnSubmitExam.classList.add("hidden");
            }
        }
    }

    // 3. Render Sidebar Navigator & Topic Mastery Bars
    const isExam = state.mode === "exam24";
    const navAnswered = state.activeList.filter(q =>
        isQuestionAttempted(q, isExam ? state.examSimAnswers[q.id] : state.answers[q.id])
    ).length;

    document.getElementById("navCountBadge").textContent = `${navAnswered} / ${listLen}`;
    if (isExam) {
        const titleEl = document.getElementById("examSimSidebarTitle");
        const newBtnEl = document.getElementById("btnSidebarNewSim");
        const subBtnEl = document.getElementById("btnSidebarSubmitSim");
        if (titleEl) {
            titleEl.textContent = isMath
                ? (state.mathExamScope === "full" ? "Full Math Exam (Q1–P11)" : "Partial Math Exam (Q1–P7)")
                : "24-Question Exam Sim";
        }
        if (newBtnEl) {
            newBtnEl.textContent = isMath
                ? `Draw New ${state.mathExamScope === "full" ? "Full" : "Partial"} Exam`
                : "Draw New Random 24 Questions";
        }
        if (subBtnEl) {
            subBtnEl.disabled = state.isGradingExam;
            subBtnEl.textContent = state.isGradingExam ? "Grading with AI Tutor..." : "Grade & View Exam Score";
        }
        document.getElementById("examSimAnsweredPill").textContent = `${navAnswered} / ${listLen}`;
    }

    const navGrid = document.getElementById("navigatorGrid");
    navGrid.innerHTML = state.activeList.map((q, idx) => {
        const chosen = isExam ? state.examSimAnswers[q.id] : state.answers[q.id];
        const isMathObj = chosen !== null && typeof chosen === "object";
        const hasAns = isQuestionAttempted(q, chosen);
        const reveal = isExam
            ? state.examSimSubmitted
            : (isMathObj ? Boolean(chosen.status) : hasAns);
        const isCorrect = isQuestionCorrect(q, chosen);
        const isPartial = isMathObj && chosen.status === "partial";
        const isCurrent = state.mode !== "fulldeck" && idx === state.currentIndex;

        let cls = "h-8 rounded-lg text-[11px] font-bold transition-all flex items-center justify-center cursor-pointer ";
        if (reveal) {
            if (!hasAns) {
                cls += "bg-amber-100 dark:bg-amber-950/80 text-amber-800 dark:text-amber-300 border border-amber-300 dark:border-amber-700 ";
            } else if (isCorrect) {
                cls += "bg-emerald-500 text-white ";
            } else if (isPartial) {
                cls += "bg-amber-500 text-white ";
            } else {
                cls += "bg-rose-500 text-white ";
            }
        } else if (hasAns) {
            cls += "bg-indigo-600 text-white ";
        } else {
            cls += "bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700 border border-slate-200/80 dark:border-slate-700 ";
        }

        if (isCurrent) {
            cls += "ring-2 ring-offset-1 dark:ring-offset-slate-900 ring-indigo-600 dark:ring-indigo-400 ";
        }

        const pillLabel = isMath && isExam && state.mathExamSlots[idx]
            ? state.mathExamSlots[idx].code
            : `${idx + 1}`;

        return `
            <button type="button" onclick="jumpToIndex(${idx})" class="${cls}" title="Item ${idx + 1} (${q.id})">
                ${pillLabel}
            </button>
        `;
    }).join("");

    // Topic Mastery Progress Bars
    const topicBarsEl = document.getElementById("topicMasteryBars");
    topicBarsEl.innerHTML = `<div class="text-[11px] font-extrabold uppercase tracking-wider text-slate-400 dark:text-slate-500">Curriculum Coverage</div>` +
        topics.map(topic => {
            const topicQs = allQuestions.filter(q => q.topic === topic);
            const topicCorrect = topicQs.filter(q => isQuestionCorrect(q, state.answers[q.id])).length;
            const pct = topicQs.length > 0 ? Math.round((topicCorrect / topicQs.length) * 100) : 0;
            return `
                <div>
                    <div class="flex items-center justify-between text-[11px] font-semibold text-slate-700 dark:text-slate-300 mb-1">
                        <span class="truncate pr-2">${escapeHtml(topic)}</span>
                        <span class="text-slate-500 dark:text-slate-400 shrink-0">${topicCorrect}/${topicQs.length}</span>
                    </div>
                    <div class="w-full h-1.5 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                        <div class="h-full bg-indigo-600 dark:bg-indigo-500 rounded-full transition-all duration-300" style="width: ${pct}%"></div>
                    </div>
                </div>
            `;
        }).join("");
}

window.renderMathQuestion = function (container, question, savedState = {}, onSaveProgress = () => {}, options = {}) {
  const uid = String(question.id).replace(/[^a-zA-Z0-9_-]/g, "_");
  const isExam = Boolean(options.examMode);
  const examSubmitted = Boolean(options.examSubmitted);
  const examSlot = options.examSlot || null;
  let revealedHints = savedState.hintsUsed || 0;
  let uploadedImage = savedState.studentImage || null;

  const choiceBarHtml = (isExam && examSlot && examSlot.hasChoice && examSlot.choices.length > 1)
    ? `<div class="p-3 rounded-xl bg-amber-50/90 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800/70 flex flex-wrap items-center justify-between gap-2">
         <span class="text-xs font-bold text-amber-900 dark:text-amber-200">
           ${escapeHtml(examSlot.label)} — Choose ONE problem variant to solve:
         </span>
         <div class="inline-flex p-0.5 rounded-lg bg-white dark:bg-slate-900 border border-amber-300 dark:border-amber-700">
           <button type="button" onclick="selectMathExamChoice(${options.slotIndex}, 0)"
             class="px-3 py-1 rounded-md text-xs font-extrabold transition-colors cursor-pointer ${examSlot.selectedChoice === 0 ? "bg-indigo-600 text-white" : "text-slate-600 dark:text-slate-300"}">
             Option A
           </button>
           <button type="button" onclick="selectMathExamChoice(${options.slotIndex}, 1)"
             class="px-3 py-1 rounded-md text-xs font-extrabold transition-colors cursor-pointer ${examSlot.selectedChoice === 1 ? "bg-indigo-600 text-white" : "text-slate-600 dark:text-slate-300"}">
             Option B
           </button>
         </div>
       </div>`
    : "";

  const examBannerHtml = isExam
    ? `<div class="px-3 py-2 rounded-xl bg-slate-100 dark:bg-slate-800/90 border border-slate-200 dark:border-slate-700 flex items-center justify-between text-xs">
         <span class="font-extrabold text-slate-800 dark:text-slate-200">${escapeHtml(examSlot ? examSlot.label : "Exam Question")}</span>
         <span class="text-slate-500 dark:text-slate-400">${examSubmitted ? "Exam Graded" : "Hints & solutions locked during exam"}</span>
       </div>`
    : "";

  container.innerHTML = `
    <div class="space-y-5">
      ${examBannerHtml}
      ${choiceBarHtml}

      <div class="flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500 dark:text-slate-400">
        <div class="flex flex-wrap items-center gap-2">
          ${options.positionLabel ? `<span class="px-2 py-0.5 rounded-md text-[11px] font-extrabold bg-slate-900 dark:bg-indigo-600 text-white">${escapeHtml(options.positionLabel)}</span>` : ""}
          <span class="font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-400">
            ${escapeHtml(question.topic)} • ${escapeHtml(question.subtopic || "")}
          </span>
        </div>
        <div class="flex items-center gap-1.5">
          ${question.examType === "theory" ? `<span class="px-2 py-0.5 rounded bg-purple-50 dark:bg-purple-950/70 text-purple-700 dark:text-purple-300 font-semibold">Theory</span>` : ""}
          <span class="px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-700 font-semibold">${escapeHtml(question.difficulty)}</span>
        </div>
      </div>

      <div id="math-prompt-${uid}" class="text-base leading-relaxed text-slate-900 dark:text-slate-100">
        ${question.prompt}
      </div>

      <!-- Progressive Hints & Keypad Controls -->
      <div class="space-y-2">
        <div class="flex flex-wrap items-center gap-2">
          ${(!isExam || examSubmitted) ? `
            <button id="btn-reveal-hint-${uid}" type="button"
              class="px-3 py-1.5 text-xs font-medium rounded-lg border border-amber-400/60 bg-amber-50 text-amber-800 hover:bg-amber-100 dark:bg-amber-900/30 dark:text-amber-300 dark:hover:bg-amber-900/50 transition cursor-pointer">
              Reveal Hint (${revealedHints}/${question.hints.length})
            </button>
          ` : ""}
          <button id="btn-toggle-keypad-${uid}" type="button"
            class="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 transition cursor-pointer">
            Toggle Math Keypad
          </button>
          <button id="btn-math-newline-${uid}" type="button"
            class="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 transition cursor-pointer">
            + New Line
          </button>
          <button id="btn-upload-photo-${uid}" type="button"
            class="px-3 py-1.5 text-xs font-medium rounded-lg border border-indigo-300 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 dark:border-indigo-700/70 dark:bg-indigo-950/50 dark:text-indigo-300 dark:hover:bg-indigo-900/50 transition cursor-pointer">
            Upload Photo of Work
          </button>
          <input id="math-photo-input-${uid}" type="file" accept="image/*" class="hidden" />
        </div>
        <div id="hints-list-${uid}" class="space-y-1.5"></div>
      </div>

      <!-- Collapsible Math Keypad -->
      <div id="math-keypad-slot-${uid}" class="hidden"></div>

      <!-- Handwritten Photo Preview -->
      <div id="math-photo-preview-card-${uid}" class="${uploadedImage ? "" : "hidden"} p-3 rounded-xl border border-indigo-200 bg-indigo-50/40 dark:border-indigo-800/60 dark:bg-indigo-950/20">
        <div class="flex items-center justify-between gap-2 mb-2">
          <span id="math-photo-filename-${uid}" class="text-xs font-medium text-indigo-700 dark:text-indigo-300 truncate">
            ${uploadedImage ? `Attached: ${escapeHtml(uploadedImage.fileName || "Handwritten work")}` : "Handwritten work attached"}
          </span>
          <button id="btn-remove-photo-${uid}" type="button"
            class="px-2.5 py-1 text-xs font-medium rounded-lg text-rose-600 hover:bg-rose-100 dark:text-rose-400 dark:hover:bg-rose-950/50 transition cursor-pointer">
            Remove Photo
          </button>
        </div>
        <img id="math-photo-preview-img-${uid}" src="${uploadedImage ? uploadedImage.dataUrl : ""}" alt="Uploaded handwritten math work"
          class="max-h-72 w-auto rounded-lg border border-slate-200 dark:border-slate-700 object-contain" />
      </div>

      <!-- Single Desmos-style WYSIWYG Math Box -->
      <div>
        <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
          <label for="math-work-input-${uid}" class="text-xs font-medium text-slate-600 dark:text-slate-400">
            Your Work (type math here, or upload/paste a photo of your paper above)
          </label>
          <span class="text-[11px] text-slate-400 dark:text-slate-500">
            Press Enter for next step
          </span>
        </div>
        <math-field id="math-work-input-${uid}" class="luiss-math-editor"></math-field>
      </div>

      <!-- Actions -->
      ${(!isExam || examSubmitted) ? `
        <div class="flex flex-wrap items-center gap-3">
          ${!isExam ? `
            <button id="btn-grade-math-${uid}" type="button"
              class="px-4 py-2 text-sm font-semibold rounded-xl bg-indigo-600 text-white hover:bg-indigo-500 disabled:opacity-50 transition cursor-pointer">
              Check Work with AI Tutor
            </button>
          ` : ""}
          <button id="btn-show-solution-${uid}" type="button"
            class="px-4 py-2 text-sm font-medium rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-800 transition cursor-pointer">
            Show Reference Solution
          </button>
        </div>
      ` : ""}

      <div id="math-feedback-slot-${uid}"></div>
      <div id="math-solution-slot-${uid}" class="${(isExam && examSubmitted) ? "" : "hidden"} p-4 rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/70 text-sm">
        <p class="font-semibold text-xs uppercase tracking-wider text-slate-500 mb-1">Reference Solution</p>
        <div>${question.referenceSolution}</div>
      </div>
    </div>
  `;

  const renderMath = (el) => {
    if (typeof renderMathInElement === "function" && el) {
      renderMathInElement(el, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false
      });
    }
  };

  renderMath(document.getElementById(`math-prompt-${uid}`));
  if (isExam && examSubmitted) {
    renderMath(document.getElementById(`math-solution-slot-${uid}`));
    if (savedState.status && savedState.summary) {
      MathGrader.renderFeedback(`math-feedback-slot-${uid}`, savedState);
    }
  }
  MathKeyboard.render(`math-keypad-slot-${uid}`, `math-work-input-${uid}`);

  const inputEl = document.getElementById(`math-work-input-${uid}`);

  const initMathField = () => {
    inputEl.mathVirtualKeyboardPolicy = "manual";
    inputEl.smartMode = true;
    inputEl.value = savedState.studentWork || "";
  };

  if (window.customElements && customElements.get("math-field")) {
    initMathField();
  } else if (window.customElements) {
    customElements.whenDefined("math-field").then(initMathField);
  }

  inputEl.addEventListener("click", () => inputEl.focus());

  const saveWork = () => {
    onSaveProgress(question.id, {
      studentWork: inputEl.value,
      studentImage: uploadedImage,
      hintsUsed: revealedHints
    });
  };

  inputEl.addEventListener("input", saveWork);

  inputEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      if (typeof inputEl.executeCommand === "function") {
        inputEl.executeCommand("addRowAfter");
      }
    }
  });

  document.getElementById(`btn-math-newline-${uid}`).addEventListener("click", () => {
    inputEl.focus();
    if (typeof inputEl.executeCommand === "function") {
      inputEl.executeCommand("addRowAfter");
    }
  });

  function processImageFile(file) {
    if (!file || !file.type.startsWith("image/")) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const MAX_DIM = 1600;
        let { width, height } = img;
        if (width > MAX_DIM || height > MAX_DIM) {
          if (width > height) {
            height = Math.round((height * MAX_DIM) / width);
            width = MAX_DIM;
          } else {
            width = Math.round((width * MAX_DIM) / height);
            height = MAX_DIM;
          }
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);

        const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
        const base64 = dataUrl.split(",")[1];

        uploadedImage = {
          mimeType: "image/jpeg",
          base64,
          dataUrl,
          fileName: file.name || "Pasted image"
        };

        document.getElementById(`math-photo-preview-img-${uid}`).src = dataUrl;
        document.getElementById(`math-photo-filename-${uid}`).textContent = `Attached: ${uploadedImage.fileName}`;
        document.getElementById(`math-photo-preview-card-${uid}`).classList.remove("hidden");
        saveWork();
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  const photoInput = document.getElementById(`math-photo-input-${uid}`);
  document.getElementById(`btn-upload-photo-${uid}`).addEventListener("click", () => photoInput.click());

  photoInput.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) processImageFile(file);
  });

  document.getElementById(`btn-remove-photo-${uid}`).addEventListener("click", () => {
    uploadedImage = null;
    photoInput.value = "";
    document.getElementById(`math-photo-preview-img-${uid}`).src = "";
    document.getElementById(`math-photo-preview-card-${uid}`).classList.add("hidden");
    saveWork();
  });

  container.addEventListener("paste", (e) => {
    const items = e.clipboardData && e.clipboardData.items;
    if (!items) return;
    for (const item of items) {
      if (item.type.startsWith("image/")) {
        e.preventDefault();
        processImageFile(item.getAsFile());
        break;
      }
    }
  });

  const hintBtn = document.getElementById(`btn-reveal-hint-${uid}`);
  if (hintBtn) {
    const renderHints = () => {
      const hintsList = document.getElementById(`hints-list-${uid}`);
      hintsList.innerHTML = question.hints
        .slice(0, revealedHints)
        .map(
          (h, i) => `
          <div class="p-2.5 text-xs rounded-lg bg-amber-50/70 border border-amber-200 text-slate-800 dark:bg-amber-950/30 dark:border-amber-800/60 dark:text-slate-200">
            <strong>Hint ${i + 1}:</strong> ${h}
          </div>`
        )
        .join("");
      renderMath(hintsList);

      hintBtn.textContent = `Reveal Hint (${revealedHints}/${question.hints.length})`;
      hintBtn.disabled = revealedHints >= question.hints.length;
    };

    renderHints();

    hintBtn.addEventListener("click", () => {
      if (revealedHints < question.hints.length) {
        revealedHints++;
        renderHints();
        saveWork();
      }
    });
  }

  document.getElementById(`btn-toggle-keypad-${uid}`).addEventListener("click", () => {
    document.getElementById(`math-keypad-slot-${uid}`).classList.toggle("hidden");
  });

  const showSolBtn = document.getElementById(`btn-show-solution-${uid}`);
  if (showSolBtn) {
    showSolBtn.addEventListener("click", () => {
      const solSlot = document.getElementById(`math-solution-slot-${uid}`);
      solSlot.classList.toggle("hidden");
      renderMath(solSlot);
    });
  }

  const gradeBtn = document.getElementById(`btn-grade-math-${uid}`);
  if (gradeBtn) {
    gradeBtn.addEventListener("click", async (e) => {
      const btn = e.currentTarget;
      btn.disabled = true;
      btn.textContent = uploadedImage ? "Reading photo & analyzing..." : "Analyzing steps...";
      try {
        const result = await MathGrader.gradeSubmission({
          question,
          studentWork: inputEl.value,
          studentImage: uploadedImage
            ? { mimeType: uploadedImage.mimeType, base64: uploadedImage.base64 }
            : null,
          hintsUsed: revealedHints
        });
        MathGrader.renderFeedback(`math-feedback-slot-${uid}`, result);
        onSaveProgress(question.id, {
          studentWork: inputEl.value,
          hintsUsed: revealedHints,
          status: result.status
        });
      } catch (err) {
        document.getElementById(`math-feedback-slot-${uid}`).innerHTML = `
          <p class="mt-3 text-xs text-rose-600 dark:text-rose-400">${err.message}</p>
        `;
      } finally {
        btn.disabled = false;
        btn.textContent = "Check Work with AI Tutor";
      }
    });
  }
};
window.renderMathQuestion = function (container, question, savedState = {}, onSaveProgress = () => {}) {
  let revealedHints = savedState.hintsUsed || 0;
  let uploadedImage = null; // { mimeType, base64, dataUrl, fileName }

  container.innerHTML = `
    <div class="space-y-5">
      <div class="flex items-center justify-between text-xs text-slate-500 dark:text-slate-400">
        <span class="font-semibold uppercase tracking-wide text-indigo-600 dark:text-indigo-400">
          ${question.topic} • ${question.subtopic}
        </span>
        <span class="px-2 py-0.5 rounded bg-slate-200 dark:bg-slate-700">${question.difficulty}</span>
      </div>

      <div id="math-prompt" class="text-base leading-relaxed text-slate-900 dark:text-slate-100">
        ${question.prompt}
      </div>

      <!-- Progressive Hints & Keypad Controls -->
      <div class="space-y-2">
        <div class="flex flex-wrap items-center gap-2">
          <button id="btn-reveal-hint" type="button"
            class="px-3 py-1.5 text-xs font-medium rounded-lg border border-amber-400/60 bg-amber-50 text-amber-800 hover:bg-amber-100 dark:bg-amber-900/30 dark:text-amber-300 dark:hover:bg-amber-900/50 transition">
            Reveal Hint (${revealedHints}/${question.hints.length})
          </button>
          <button id="btn-toggle-keypad" type="button"
            class="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 transition">
            Toggle Math Keypad
          </button>
          <button id="btn-math-newline" type="button"
            class="px-3 py-1.5 text-xs font-medium rounded-lg border border-slate-300 bg-white text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:bg-slate-800 dark:text-slate-200 transition">
            + New Line
          </button>
          <button id="btn-upload-photo" type="button"
            class="px-3 py-1.5 text-xs font-medium rounded-lg border border-indigo-300 bg-indigo-50 text-indigo-700 hover:bg-indigo-100 dark:border-indigo-700/70 dark:bg-indigo-950/50 dark:text-indigo-300 dark:hover:bg-indigo-900/50 transition">
            Upload Photo of Work
          </button>
          <input id="math-photo-input" type="file" accept="image/*" class="hidden" />
        </div>
        <div id="hints-list" class="space-y-1.5"></div>
      </div>

      <!-- Collapsible Math Keypad -->
      <div id="math-keypad-slot" class="hidden"></div>

      <!-- Handwritten Photo Preview (shown when a photo is attached) -->
      <div id="math-photo-preview-card" class="hidden p-3 rounded-xl border border-indigo-200 bg-indigo-50/40 dark:border-indigo-800/60 dark:bg-indigo-950/20">
        <div class="flex items-center justify-between gap-2 mb-2">
          <span id="math-photo-filename" class="text-xs font-medium text-indigo-700 dark:text-indigo-300 truncate">
            Handwritten work attached
          </span>
          <button id="btn-remove-photo" type="button"
            class="px-2.5 py-1 text-xs font-medium rounded-lg text-rose-600 hover:bg-rose-100 dark:text-rose-400 dark:hover:bg-rose-950/50 transition">
            Remove Photo
          </button>
        </div>
        <img id="math-photo-preview-img" alt="Uploaded handwritten math work"
          class="max-h-72 w-auto rounded-lg border border-slate-200 dark:border-slate-700 object-contain" />
      </div>

      <!-- Single Desmos-style WYSIWYG Math Box -->
      <div>
        <div class="flex flex-wrap items-center justify-between gap-2 mb-1.5">
          <label for="math-work-input" class="text-xs font-medium text-slate-600 dark:text-slate-400">
            Your Work (type math here, or upload/paste a photo of your paper above)
          </label>
          <span class="text-[11px] text-slate-400 dark:text-slate-500">
            Press Enter for next step
          </span>
        </div>
        <math-field id="math-work-input" class="luiss-math-editor"></math-field>
      </div>

      <!-- Actions -->
      <div class="flex flex-wrap items-center gap-3">
        <button id="btn-grade-math" type="button"
          class="px-4 py-2 text-sm font-semibold rounded-xl bg-indigo-600 text-white hover:bg-indigo-500 disabled:opacity-50 transition">
          Check Work with AI Tutor
        </button>
        <button id="btn-show-solution" type="button"
          class="px-4 py-2 text-sm font-medium rounded-xl border border-slate-300 text-slate-700 hover:bg-slate-100 dark:border-slate-600 dark:text-slate-300 dark:hover:bg-slate-800 transition">
          Show Reference Solution
        </button>
      </div>

      <div id="math-feedback-slot"></div>
      <div id="math-solution-slot" class="hidden p-4 rounded-xl border border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-800/70 text-sm">
        <p class="font-semibold text-xs uppercase tracking-wider text-slate-500 mb-1">Reference Solution</p>
        <div>${question.referenceSolution}</div>
      </div>
    </div>
  `;

  const renderMath = (el) => {
    if (typeof renderMathInElement === "function" && el) {
      renderMathInElement(el, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ],
        throwOnError: false
      });
    }
  };

  renderMath(document.getElementById("math-prompt"));
  MathKeyboard.render("math-keypad-slot", "math-work-input");

  const inputEl = document.getElementById("math-work-input");

  const initMathField = () => {
    inputEl.mathVirtualKeyboardPolicy = "manual";
    inputEl.smartMode = true;
    inputEl.value = savedState.studentWork || "";
  };

  if (window.customElements && customElements.get("math-field")) {
    initMathField();
  } else if (window.customElements) {
    customElements.whenDefined("math-field").then(initMathField);
  }

  inputEl.addEventListener("click", () => {
    inputEl.focus();
  });

  const saveWork = () => {
    onSaveProgress(question.id, { studentWork: inputEl.value, hintsUsed: revealedHints });
  };

  inputEl.addEventListener("input", saveWork);

  inputEl.addEventListener("keydown", (e) => {
    if (e.key === "Enter" && !e.shiftKey && !e.ctrlKey && !e.metaKey && !e.altKey) {
      e.preventDefault();
      if (typeof inputEl.executeCommand === "function") {
        inputEl.executeCommand("addRowAfter");
      }
    }
  });

  document.getElementById("btn-math-newline").addEventListener("click", () => {
    inputEl.focus();
    if (typeof inputEl.executeCommand === "function") {
      inputEl.executeCommand("addRowAfter");
    }
  });

  // Resize and compress uploaded/pasted image so phone photos send fast
  function processImageFile(file) {
    if (!file || !file.type.startsWith("image/")) return;

    const reader = new FileReader();
    reader.onload = (ev) => {
      const img = new Image();
      img.onload = () => {
        const MAX_DIM = 1600;
        let { width, height } = img;
        if (width > MAX_DIM || height > MAX_DIM) {
          if (width > height) {
            height = Math.round((height * MAX_DIM) / width);
            width = MAX_DIM;
          } else {
            width = Math.round((width * MAX_DIM) / height);
            height = MAX_DIM;
          }
        }

        const canvas = document.createElement("canvas");
        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, width, height);
        ctx.drawImage(img, 0, 0, width, height);

        const dataUrl = canvas.toDataURL("image/jpeg", 0.85);
        const base64 = dataUrl.split(",")[1];

        uploadedImage = {
          mimeType: "image/jpeg",
          base64,
          dataUrl,
          fileName: file.name || "Pasted image"
        };

        document.getElementById("math-photo-preview-img").src = dataUrl;
        document.getElementById("math-photo-filename").textContent = `Attached: ${uploadedImage.fileName}`;
        document.getElementById("math-photo-preview-card").classList.remove("hidden");
      };
      img.src = ev.target.result;
    };
    reader.readAsDataURL(file);
  }

  const photoInput = document.getElementById("math-photo-input");
  document.getElementById("btn-upload-photo").addEventListener("click", () => {
    photoInput.click();
  });

  photoInput.addEventListener("change", (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) processImageFile(file);
  });

  document.getElementById("btn-remove-photo").addEventListener("click", () => {
    uploadedImage = null;
    photoInput.value = "";
    document.getElementById("math-photo-preview-img").src = "";
    document.getElementById("math-photo-preview-card").classList.add("hidden");
  });

  // Allow Ctrl+V / Cmd+V pasting of screenshots or copied photos
  container.addEventListener("paste", (e) => {
    const items = e.clipboardData && e.clipboardData.items;
    if (!items) return;
    for (const item of items) {
      if (item.type.startsWith("image/")) {
        e.preventDefault();
        processImageFile(item.getAsFile());
        break;
      }
    }
  });

  const renderHints = () => {
    const hintsList = document.getElementById("hints-list");
    hintsList.innerHTML = question.hints
      .slice(0, revealedHints)
      .map(
        (h, i) => `
        <div class="p-2.5 text-xs rounded-lg bg-amber-50/70 border border-amber-200 text-slate-800 dark:bg-amber-950/30 dark:border-amber-800/60 dark:text-slate-200">
          <strong>Hint ${i + 1}:</strong> ${h}
        </div>`
      )
      .join("");
    renderMath(hintsList);

    const btn = document.getElementById("btn-reveal-hint");
    btn.textContent = `Reveal Hint (${revealedHints}/${question.hints.length})`;
    btn.disabled = revealedHints >= question.hints.length;
  };

  renderHints();

  document.getElementById("btn-reveal-hint").addEventListener("click", () => {
    if (revealedHints < question.hints.length) {
      revealedHints++;
      renderHints();
      saveWork();
    }
  });

  document.getElementById("btn-toggle-keypad").addEventListener("click", () => {
    document.getElementById("math-keypad-slot").classList.toggle("hidden");
  });

  document.getElementById("btn-show-solution").addEventListener("click", () => {
    const solSlot = document.getElementById("math-solution-slot");
    solSlot.classList.toggle("hidden");
    renderMath(solSlot);
  });

  document.getElementById("btn-grade-math").addEventListener("click", async (e) => {
    const btn = e.currentTarget;
    btn.disabled = true;
    btn.textContent = uploadedImage ? "Reading photo & analyzing..." : "Analyzing steps...";
    try {
      const result = await MathGrader.gradeSubmission({
        question,
        studentWork: inputEl.value,
        studentImage: uploadedImage
          ? { mimeType: uploadedImage.mimeType, base64: uploadedImage.base64 }
          : null,
        hintsUsed: revealedHints
      });
      MathGrader.renderFeedback("math-feedback-slot", result);
      onSaveProgress(question.id, {
        studentWork: inputEl.value,
        hintsUsed: revealedHints,
        status: result.status
      });
    } catch (err) {
      document.getElementById("math-feedback-slot").innerHTML = `
        <p class="mt-3 text-xs text-rose-600 dark:text-rose-400">${err.message}</p>
      `;
    } finally {
      btn.disabled = false;
      btn.textContent = "Check Work with AI Tutor";
    }
  });
};

  

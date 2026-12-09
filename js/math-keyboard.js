window.MathKeyboard = (() => {
  const KEY_GROUPS = {
    "Calc & Algebra": [
      { label: "a/b", latex: "\\frac{#?}{#?}" },
      { label: "√x", latex: "\\sqrt{#?}" },
      { label: "xⁿ", latex: "^{#?}" },
      { label: "xₙ", latex: "_{#?}" },
      { label: "∫", latex: "\\int_{#?}^{#?} #? \\, dx" },
      { label: "d/dx", latex: "\\frac{d}{dx}\\left(#?\\right)" },
      { label: "lim", latex: "\\lim_{x \\to #?} #?" },
      { label: "∑", latex: "\\sum_{i=#?}^{#?} #?" }
    ],
    "Linear Algebra": [
      { label: "2×2 Mat", latex: "\\begin{bmatrix} #? & #? \\\\ #? & #? \\end{bmatrix}" },
      { label: "3×3 Mat", latex: "\\begin{bmatrix} #? & #? & #? \\\\ #? & #? & #? \\\\ #? & #? & #? \\end{bmatrix}" },
      { label: "2×1 Vec", latex: "\\begin{bmatrix} #? \\\\ #? \\end{bmatrix}" },
      { label: "3×1 Vec", latex: "\\begin{bmatrix} #? \\\\ #? \\\\ #? \\end{bmatrix}" },
      { label: "det", latex: "\\det\\left(#?\\right)" },
      { label: "Aᵀ", latex: "^{T}" },
      { label: "A⁻¹", latex: "^{-1}" },
      { label: "v⃗", latex: "\\vec{#?}" }
    ],
    "Symbols": [
      { label: "λ", latex: "\\lambda" },
      { label: "θ", latex: "\\theta" },
      { label: "∞", latex: "\\infty" },
      { label: "≤", latex: "\\le " },
      { label: "≥", latex: "\\ge " },
      { label: "≠", latex: "\\neq " },
      { label: "±", latex: "\\pm " },
      { label: "⇒", latex: "\\implies " }
    ]
  };

  let activeTab = "Calc & Algebra";

  function insertIntoMathField(mathField, latex) {
    if (!mathField) return;
    mathField.focus();
    if (typeof mathField.insert === "function") {
      mathField.insert(latex, { selectionMode: "placeholder" });
    } else {
      mathField.value = (mathField.value || "") + latex;
    }
    mathField.dispatchEvent(new Event("input", { bubbles: true }));
  }

  function render(containerId, targetFieldId) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const tabsHtml = Object.keys(KEY_GROUPS)
      .map(
        (tab) => `
        <button type="button" data-mk-tab="${tab}"
          class="px-2.5 py-1 text-xs font-medium rounded-md transition ${
            tab === activeTab
              ? "bg-indigo-600 text-white"
              : "bg-slate-200 text-slate-700 hover:bg-slate-300 dark:bg-slate-700 dark:text-slate-300 dark:hover:bg-slate-600"
          }">
          ${tab}
        </button>`
      )
      .join("");

    const keysHtml = KEY_GROUPS[activeTab]
      .map(
        (key, idx) => `
        <button type="button" data-mk-idx="${idx}"
          class="px-2.5 py-1.5 text-xs font-mono rounded border border-slate-300 bg-white text-slate-800 hover:bg-indigo-50 active:scale-95 transition dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700">
          ${key.label}
        </button>`
      )
      .join("");

    container.innerHTML = `
      <div class="p-3 rounded-lg border border-slate-200 bg-slate-50 dark:border-slate-700 dark:bg-slate-900/80 space-y-2">
        <div class="flex flex-wrap items-center justify-between gap-2">
          <div class="flex flex-wrap gap-1.5">${tabsHtml}</div>
          <span class="text-[11px] text-slate-500 dark:text-slate-400">Tip: Press <kbd class="px-1 py-0.5 rounded bg-slate-200 dark:bg-slate-700">Tab</kbd> to jump between slots</span>
        </div>
        <div class="grid grid-cols-4 sm:grid-cols-8 gap-1.5">${keysHtml}</div>
      </div>
    `;

    container.querySelectorAll("[data-mk-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTab = btn.dataset.mkTab;
        render(containerId, targetFieldId);
      });
    });

    container.querySelectorAll("[data-mk-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const keyObj = KEY_GROUPS[activeTab][Number(btn.dataset.mkIdx)];
        const mathField = document.getElementById(targetFieldId);
        insertIntoMathField(mathField, keyObj.latex);
      });
    });
  }

  return { render };
})();

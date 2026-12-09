window.MathKeyboard = (() => {
  const KEY_GROUPS = {
    "Calc & Algebra": [
      { label: "a/b", latex: "\\frac{}{}", offset: 6 },
      { label: "√x", latex: "\\sqrt{}", offset: 6 },
      { label: "xⁿ", latex: "^{}", offset: 2 },
      { label: "xₙ", latex: "_{}", offset: 2 },
      { label: "∫", latex: "\\int_{}^{} ", offset: 6 },
      { label: "d/dx", latex: "\\frac{d}{dx}", offset: 12 },
      { label: "lim", latex: "\\lim_{x \\to }", offset: 12 },
      { label: "∑", latex: "\\sum_{i=1}^{n} ", offset: 15 }
    ],
    "Linear Algebra": [
      { label: "2×2 Mat", latex: "\\begin{bmatrix}  &  \\\\  &  \\end{bmatrix}", offset: 16 },
      { label: "2×1 Vec", latex: "\\begin{bmatrix}  \\\\  \\end{bmatrix}", offset: 16 },
      { label: "det", latex: "\\det()", offset: 5 },
      { label: "Aᵀ", latex: "^{T}", offset: 4 },
      { label: "A⁻¹", latex: "^{-1}", offset: 5 },
      { label: "v⃗", latex: "\\vec{}", offset: 5 },
      { label: "·", latex: " \\cdot ", offset: 7 },
      { label: "ℝⁿ", latex: "\\mathbb{R}^{}", offset: 12 }
    ],
    "Symbols": [
      { label: "λ", latex: "\\lambda", offset: 7 },
      { label: "θ", latex: "\\theta", offset: 6 },
      { label: "∞", latex: "\\infty", offset: 6 },
      { label: "≤", latex: "\\le ", offset: 4 },
      { label: "≥", latex: "\\ge ", offset: 4 },
      { label: "≠", latex: "\\neq ", offset: 5 },
      { label: "±", latex: "\\pm ", offset: 4 },
      { label: "⇒", latex: "\\implies ", offset: 9 }
    ]
  };

  let activeTab = "Calc & Algebra";

  function insertAtCursor(textarea, latex, cursorOffset) {
    if (!textarea) return;
    const start = textarea.selectionStart;
    const end = textarea.selectionEnd;
    const text = textarea.value;

    textarea.value = text.slice(0, start) + latex + text.slice(end);
    const newPos = start + (cursorOffset ?? latex.length);
    textarea.focus();
    textarea.setSelectionRange(newPos, newPos);
    textarea.dispatchEvent(new Event("input", { bubbles: true }));
  }

  function render(containerId, targetTextareaId) {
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
        <div class="flex flex-wrap gap-1.5">${tabsHtml}</div>
        <div class="grid grid-cols-4 sm:grid-cols-8 gap-1.5">${keysHtml}</div>
      </div>
    `;

    container.querySelectorAll("[data-mk-tab]").forEach((btn) => {
      btn.addEventListener("click", () => {
        activeTab = btn.dataset.mkTab;
        render(containerId, targetTextareaId);
      });
    });

    container.querySelectorAll("[data-mk-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        const keyObj = KEY_GROUPS[activeTab][Number(btn.dataset.mkIdx)];
        const textarea = document.getElementById(targetTextareaId);
        insertAtCursor(textarea, keyObj.latex, keyObj.offset);
      });
    });
  }

  return { render };
})();

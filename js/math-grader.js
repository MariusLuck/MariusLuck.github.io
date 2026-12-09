window.MathGrader = (() => {
  // Replace with your deployed Cloudflare Worker URL
  const WORKER_URL = "https://luiss-math-proxy.<your-subdomain>.workers.dev";

  async function gradeSubmission({ question, studentWork, hintsUsed = 0 }) {
    if (!studentWork || !studentWork.trim()) {
      throw new Error("Please write your steps or final answer before submitting.");
    }

    const response = await fetch(WORKER_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        prompt: question.prompt,
        referenceSolution: question.referenceSolution,
        rubric: question.rubric,
        studentWork: studentWork.trim(),
        hintsUsed
      })
    });

    if (!response.ok) {
      const errText = await response.text();
      throw new Error(`Grading proxy error (${response.status}): ${errText}`);
    }

    return await response.json();
  }

  function renderFeedback(containerId, feedback) {
    const container = document.getElementById(containerId);
    if (!container) return;

    const badgeStyles = {
      correct: "bg-emerald-100 text-emerald-800 border-emerald-300 dark:bg-emerald-900/40 dark:text-emerald-300 dark:border-emerald-700",
      partial: "bg-amber-100 text-amber-800 border-amber-300 dark:bg-amber-900/40 dark:text-amber-300 dark:border-amber-700",
      incorrect: "bg-rose-100 text-rose-800 border-rose-300 dark:bg-rose-900/40 dark:text-rose-300 dark:border-rose-700"
    };

    const status = feedback.status || "partial";
    const style = badgeStyles[status] || badgeStyles.partial;

    container.innerHTML = `
      <div class="mt-4 p-4 rounded-xl border ${style} space-y-3">
        <div class="flex items-center justify-between">
          <span class="text-xs font-bold uppercase tracking-wider">${status}</span>
          <span class="text-xs opacity-75">AI Diagnostic Review</span>
        </div>
        <p class="text-sm font-medium">${feedback.summary || ""}</p>
        ${
          feedback.stepDiagnosis
            ? `<div class="text-sm space-y-1">
                 <p class="font-semibold text-xs uppercase opacity-80">Step-by-Step Diagnosis</p>
                 <div class="math-render leading-relaxed">${feedback.stepDiagnosis}</div>
               </div>`
            : ""
        }
        ${
          feedback.nextStepNudge
            ? `<div class="text-sm pt-2 border-t border-current/15">
                 <span class="font-semibold">Next Step: </span>
                 <span class="math-render">${feedback.nextStepNudge}</span>
               </div>`
            : ""
        }
      </div>
    `;

    // Trigger KaTeX auto-render on the newly injected feedback
    if (typeof renderMathInElement === "function") {
      renderMathInElement(container, {
        delimiters: [
          { left: "$$", right: "$$", display: true },
          { left: "$", right: "$", display: false }
        ]
      });
    }
  }

  return { gradeSubmission, renderFeedback };
})();

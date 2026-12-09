window.MATH_BANK = [
  {
    id: "math-t01-01",
    topic: "Sets, Logic & Functions",
    subtopic: "Injectivity, Surjectivity & Inverse Functions",
    difficulty: "Medium",
    examType: "theory",
    prompt: "Define what it means for a function $f: A \\to B$ to be **bijective**, and prove whether $f: \\mathbb{R} \\setminus \\{2\\} \\to \\mathbb{R} \\setminus \\{3\\}$ defined by $f(x) = \\frac{3x + 1}{x - 2}$ is bijective by finding its inverse.",
    hints: [
      "Recall that $f$ is bijective if and only if it is both injective ($f(x_1) = f(x_2) \\implies x_1 = x_2$) and surjective ($\\forall y \\in B, \\exists x \\in A : f(x) = y$).",
      "Solve $y = \\frac{3x + 1}{x - 2}$ for $x$ in terms of $y$: $y(x - 2) = 3x + 1 \\implies x(y - 3) = 2y + 1$.",
      "Check why $y = 3$ is excluded from the codomain and verify $f(f^{-1}(y)) = y$."
    ],
    referenceSolution: "A function $f: A \\to B$ is **bijective** if it is both injective (one-to-one) and surjective (onto). Setting $y = \\frac{3x+1}{x-2}$ gives $xy - 2y = 3x + 1 \\implies x(y - 3) = 2y + 1 \\implies x = \\frac{2y + 1}{y - 3}$. Since $y \\neq 3$, every $y \\in \\mathbb{R} \\setminus \\{3\\}$ has a unique pre-image $x \\in \\mathbb{R} \\setminus \\{2\\}$ (note $\\frac{2y+1}{y-3} = 2 \\iff 2y+1 = 2y-6$, impossible). Hence $f$ is bijective with $f^{-1}(x) = \\frac{2x + 1}{x - 3}$.",
    rubric: "Award full credit if both definitions (injective + surjective) are stated and the inverse formula is derived accurately."
  },
  {
    id: "math-t04-01",
    topic: "Integration & Differential Equations",
    subtopic: "Integration by Parts",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Evaluate the definite integral: $$\\int_0^1 x e^{2x} \\, dx$$",
    hints: [
      "Use integration by parts: $\\int u \\, dv = uv - \\int v \\, du$.",
      "Choose $u = x$ (so $du = dx$) and $dv = e^{2x} \\, dx$ (so $v = \\frac{1}{2}e^{2x}$).",
      "Evaluate $\\left[\\frac{1}{2}x e^{2x} - \\frac{1}{4}e^{2x}\\right]_0^1$ carefully at the lower limit $x = 0$."
    ],
    referenceSolution: "$\\left[\\frac{1}{2}x e^{2x}\\right]_0^1 - \\int_0^1 \\frac{1}{2}e^{2x}\\,dx = \\frac{1}{2}e^2 - \\left[\\frac{1}{4}e^{2x}\\right]_0^1 = \\frac{1}{2}e^2 - \\left(\\frac{1}{4}e^2 - \\frac{1}{4}\\right) = \\frac{e^2 + 1}{4}$.",
    rubric: "Check that the student did not forget the $-\\frac{1}{4}e^0 = -\\frac{1}{4}$ term when evaluating at $x=0$."
  },
  {
    id: "math-t09-01",
    topic: "Determinants, Eigenvalues & Diagonalization",
    subtopic: "Eigenvalues & Eigenvectors",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Find the eigenvalues of the matrix $$A = \\begin{bmatrix} 4 & 1 \\\\ 2 & 3 \\end{bmatrix}$$ and determine a corresponding eigenvector for the larger eigenvalue.",
    hints: [
      "Set up the characteristic equation $\\det(A - \\lambda I) = 0$.",
      "Expand $(4 - \\lambda)(3 - \\lambda) - (1)(2) = 0$ to solve the quadratic for $\\lambda_1$ and $\\lambda_2$.",
      "For the larger eigenvalue $\\lambda = 5$, solve $(A - 5I)\\mathbf{v} = \\mathbf{0}$, which gives $-v_1 + v_2 = 0$."
    ],
    referenceSolution: "Characteristic polynomial: $\\lambda^2 - 7\\lambda + 10 = (\\lambda - 5)(\\lambda - 2) = 0$, so $\\lambda_1 = 5, \\lambda_2 = 2$. For $\\lambda_1 = 5$: $(A - 5I)\\mathbf{v} = \\begin{bmatrix} -1 & 1 \\\\ 2 & -2 \\end{bmatrix}\\begin{bmatrix} v_1 \\\\ v_2 \\end{bmatrix} = \\mathbf{0} \\implies \\mathbf{v} = t\\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix}$ ($t \\neq 0$).",
    rubric: "Award partial credit if eigenvalues 5 and 2 are found correctly even if the eigenvector has a sign error. Accept any non-zero scalar multiple of [1, 1]^T."
  }
];

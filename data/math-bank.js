window.MATH_BANK = [
  {
    id: "math-la-01",
    topic: "Linear Algebra",
    subtopic: "Eigenvalues & Eigenvectors",
    difficulty: "Medium",
    prompt: "Find the eigenvalues of the matrix $$A = \\begin{bmatrix} 4 & 1 \\\\ 2 & 3 \\end{bmatrix}$$ and determine a corresponding eigenvector for the larger eigenvalue.",
    hints: [
      "Set up the characteristic equation $\\det(A - \\lambda I) = 0$.",
      "Expand $(4 - \\lambda)(3 - \\lambda) - (1)(2) = 0$ to solve the quadratic for $\\lambda_1$ and $\\lambda_2$.",
      "For the larger eigenvalue $\\lambda = 5$, solve $(A - 5I)\\mathbf{v} = \\mathbf{0}$, which gives $-v_1 + v_2 = 0$."
    ],
    referenceSolution: "Characteristic polynomial: $\\lambda^2 - 7\\lambda + 10 = (\\lambda - 5)(\\lambda - 2) = 0$, so $\\lambda_1 = 5, \\lambda_2 = 2$. For $\\lambda_1 = 5$: $(A - 5I)\\mathbf{v} = \\begin{bmatrix} -1 & 1 \\\\ 2 & -2 \\end{bmatrix}\\begin{bmatrix} v_1 \\\\ v_2 \\end{bmatrix} = \\mathbf{0} \\implies \\mathbf{v} = t\\begin{bmatrix} 1 \\\\ 1 \\end{bmatrix}$ ($t \\neq 0$).",
    rubric: "Award partial credit if eigenvalues 5 and 2 are found correctly even if the eigenvector has a sign error. Accept any non-zero scalar multiple of [1, 1]^T."
  },
  {
    id: "math-calc-01",
    topic: "Calculus",
    subtopic: "Integration by Parts",
    difficulty: "Easy",
    prompt: "Evaluate the definite integral: $$\\int_0^1 x e^{2x} \\, dx$$",
    hints: [
      "Use integration by parts: $\\int u \\, dv = uv - \\int v \\, du$.",
      "Choose $u = x$ (so $du = dx$) and $dv = e^{2x} \\, dx$ (so $v = \\frac{1}{2}e^{2x}$).",
      "Evaluate $\\left[\\frac{1}{2}x e^{2x} - \\frac{1}{4}e^{2x}\\right]_0^1$ carefully at the lower limit $x = 0$."
    ],
    referenceSolution: "$\\left[\\frac{1}{2}x e^{2x}\\right]_0^1 - \\int_0^1 \\frac{1}{2}e^{2x}\\,dx = \\frac{1}{2}e^2 - \\left[\\frac{1}{4}e^{2x}\\right]_0^1 = \\frac{1}{2}e^2 - \\left(\\frac{1}{4}e^2 - \\frac{1}{4}\\right) = \\frac{e^2 + 1}{4}$.",
    rubric: "Check that the student did not forget the $-\\frac{1}{4}e^0 = -\\frac{1}{4}$ term when evaluating at $x=0$."
  }
];

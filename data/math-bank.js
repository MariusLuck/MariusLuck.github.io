window.MATH_BANK = [
  // =========================================================================
  // TOPIC 1: Sets, Logic & Mathematical Induction (30 Problems)
  // =========================================================================
  {
    id: "math-t01-01",
    topic: "Sets, Logic & Mathematical Induction",
    subtopic: "Propositional Logic & Truth Tables",
    difficulty: "Easy",
    examType: "theory",
    prompt: "State the truth table for the material implication $P \\implies Q$ and write both its **contrapositive** and its **negation** in logically equivalent form without using $\\implies$.",
    hints: [
      "An implication $P \\implies Q$ is false in only one row of its truth table.",
      "The contrapositive reverses and negates both statements: $\\neg Q \\implies \\neg P$.",
      "Recall that $P \\implies Q \\equiv \\neg P \\lor Q$; apply De Morgan's Law to negate it."
    ],
    referenceSolution: "Truth values of $P \\implies Q$: $(T,T)\\mapsto T$, $(T,F)\\mapsto F$, $(F,T)\\mapsto T$, $(F,F)\\mapsto T$. **Contrapositive:** $\\neg Q \\implies \\neg P$ (which is equivalent to $Q \\lor \\neg P$). **Negation:** $\\neg(P \\implies Q) \\equiv P \\land \\neg Q$.",
    rubric: "Award full credit if the single false case (T implies F) is identified, the contrapositive is written as not-Q implies not-P (or Q or not-P), and the negation is P and not-Q."
  },
  {
    id: "math-t01-02",
    topic: "Sets, Logic & Mathematical Induction",
    subtopic: "Quantifiers & Negation",
    difficulty: "Easy",
    examType: "theory",
    prompt: "Write the formal negation of the quantified statement: $$\\forall \\varepsilon > 0,\\; \\exists \\delta > 0 : \\forall x \\in \\mathbb{R},\\; (0 < |x - x_0| < \\delta \\implies |f(x) - L| < \\varepsilon)$$",
    hints: [
      "Flip every $\\forall$ to $\\exists$ and every $\\exists$ to $\\forall$ from left to right.",
      "Keep the domain conditions $\\varepsilon > 0$, $\\delta > 0$, and $x \\in \\mathbb{R}$ intact.",
      "Negate the inner implication $A \\implies B$ as $A \\land \\neg B$."
    ],
    referenceSolution: "$$\\exists \\varepsilon > 0 : \\forall \\delta > 0,\\; \\exists x \\in \\mathbb{R} : 0 < |x - x_0| < \\delta \\land |f(x) - L| \\ge \\varepsilon$$",
    rubric: "Check that all three quantifiers are flipped in order and that the final inequality is negated to >= epsilon rather than an implication."
  },
  {
    id: "math-t01-03",
    topic: "Sets, Logic & Mathematical Induction",
    subtopic: "Set Operations & De Morgan's Laws",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Let $U = \\{1, 2, 3, 4, 5, 6, 7, 8\\}$, $A = \\{1, 2, 4, 5\\}$, $B = \\{2, 3, 5, 6\\}$, and $C = \\{4, 5, 6, 7\\}$. Compute $(A \\cup B)^c \\cap C$ and verify De Morgan's Law $(A \\cup B)^c = A^c \\cap B^c$.",
    hints: [
      "First find $A \\cup B$, then take its complement inside $U = \\{1,\\dots,8\\}$.",
      "Intersect that complement with $C = \\{4, 5, 6, 7\\}$.",
      "Compute $A^c$ and $B^c$ separately and check that their intersection equals $(A \\cup B)^c$."
    ],
    referenceSolution: "$A \\cup B = \\{1, 2, 3, 4, 5, 6\\}$, so $(A \\cup B)^c = \\{7, 8\\}$. Intersecting with $C$ gives $(A \\cup B)^c \\cap C = \\{7\\}$. Also $A^c = \\{3, 6, 7, 8\\}$ and $B^c = \\{1, 4, 7, 8\\}$, so $A^c \\cap B^c = \\{7, 8\\} = (A \\cup B)^c$.",
    rubric: "Award full credit for both {7} and explicit verification that A^c intersect B^c = {7, 8}."
  },
  {
    id: "math-t01-04",
    topic: "Sets, Logic & Mathematical Induction",
    subtopic: "Cardinality & Inclusion-Exclusion",
    difficulty: "Easy",
    examType: "problem",
    prompt: "In a class of $120$ LUISS students, $75$ study Python, $58$ study Calculus, and $22$ study neither. How many students study **both** Python and Calculus, and how many study **only** Python?",
    hints: [
      "First find $|P \\cup C|$ by subtracting those who study neither from $120$.",
      "Use the Inclusion-Exclusion Principle: $|P \\cup C| = |P| + |C| - |P \\cap C|$.",
      "Students studying only Python equals $|P| - |P \\cap C|$."
    ],
    referenceSolution: "$|P \\cup C| = 120 - 22 = 98$. By Inclusion-Exclusion, $98 = 75 + 58 - |P \\cap C| \\implies |P \\cap C| = 133 - 98 = 35$. Students studying only Python: $75 - 35 = 40$.",
    rubric: "Both 35 (both) and 40 (only Python) must be clearly stated."
  },
  {
    id: "math-t01-05",
    topic: "Sets, Logic & Mathematical Induction",
    subtopic: "Power Sets",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Let $S = \\{\\emptyset, \\{1\\}, 2\\}$. Determine $|S|$, list all elements of the power set $\\mathcal{P}(S)$, and find $|\\mathcal{P}(\\mathcal{P}(S))|$.",
    hints: [
      "Count the top-level comma-separated elements inside $S$.",
      "A set of cardinality $n$ has a power set of cardinality $2^n$.",
      "Apply the $2^n$ rule twice to get $|\\mathcal{P}(\\mathcal{P}(S))|$."
    ],
    referenceSolution: "$|S| = 3$. $\\mathcal{P}(S) = \\{\\emptyset, \\{\\emptyset\\}, \\{\\{1\\}\\}, \\{2\\}, \\{\\emptyset, \\{1\\}\\}, \\{\\emptyset, 2\\}, \\{\\{1\\}, 2\\}, S\\}$, which has $2^3 = 8$ elements. Therefore, $|\\mathcal{P}(\\mathcal{P}(S))| = 2^8 = 256$.",
    rubric: "Verify all 8 subsets of S are listed accurately without confusing empty set and {empty set}."
  },
  {
    id: "math-t01-06",
    topic: "Sets, Logic & Mathematical Induction",
    subtopic: "Number Sets & Supremum/Infimum",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Consider the set $A = \\left\\{ \\frac{2n - 1}{n + 1} : n \\in \\mathbb{N},\\; n \\ge 1 \\right\\}$. Find $\\inf(A)$, $\\sup(A)$, $\\min(A)$, and $\\max(A)$ if they exist.",
    hints: [
      "Rewrite the general term as $a_n = \\frac{2(n + 1) - 3}{n + 1} = 2 - \\frac{3}{n + 1}$.",
      "Determine whether $a_n$ is strictly increasing or decreasing for $n \\ge 1$.",
      "The minimum occurs at $n = 1$; check if the supremum $2$ is ever attained by any $n \\in \\mathbb{N}$."
    ],
    referenceSolution: "Since $a_n = 2 - \\frac{3}{n+1}$ is strictly increasing for $n \\ge 1$, its smallest value is at $n=1$: $a_1 = \\frac{1}{2}$, so $\\min(A) = \\inf(A) = \\frac{1}{2}$. As $n \\to \\infty$, $a_n \\to 2$ from below, so $\\sup(A) = 2$, while $\\max(A)$ **does not exist** because $2 - \\frac{3}{n+1} < 2$ for all $n$.",
    rubric: "Full marks require all four answers: inf = min = 1/2, sup = 2, and max does not exist."
  },
  {
    id: "math-t01-07",
    topic: "Sets, Logic & Mathematical Induction",
    subtopic: "Supremum & Infimum of Intervals/Unions",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Let $B = \\left\\{ x \\in \\mathbb{R} : x^2 - 5x + 6 < 0 \\right\\} \\cup \\{4\\}$. Find $\\inf(B)$, $\\sup(B)$, $\\min(B)$, and $\\max(B)$.",
    hints: [
      "Factor $x^2 - 5x + 6 = (x - 2)(x - 3) < 0$ to write $B$ in interval notation.",
      "The set is $(2, 3) \\cup \\{4\\}$.",
      "Check whether the greatest lower bound and least upper bound belong to $B$."
    ],
    referenceSolution: "$x^2 - 5x + 6 < 0 \\iff x \\in (2, 3)$, so $B = (2, 3) \\cup \\{4\\}$. Thus $\\inf(B) = 2$, $\\min(B)$ does not exist (since $2 \\notin B$), and $\\sup(B) = \\max(B) = 4$ (since $4 \\in B$).",
    rubric: "Award full credit if min(B) is noted as non-existent while max(B) = 4."
  },
  {
    id: "math-t01-08",
    topic: "Sets, Logic & Mathematical Induction",
    subtopic: "Mathematical Induction (Summation)",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Prove by mathematical induction that for all integers $n \\ge 1$: $$\\sum_{k=1}^{n} (2k - 1) = n^2$$",
    hints: [
      "Base case: verify $n = 1$ on both sides.",
      "Inductive hypothesis: assume $\\sum_{k=1}^{m} (2k - 1) = m^2$ for some $m \\ge 1$.",
      "Add the $(m+1)$-th term $(2(m+1) - 1) = 2m + 1$ to $m^2$ and factor."
    ],
    referenceSolution: "**Base case ($n=1$):** LHS $= 2(1)-1 = 1 = 1^2 =$ RHS. **Inductive step:** Assume $\\sum_{k=1}^m (2k-1) = m^2$. Then $\\sum_{k=1}^{m+1} (2k-1) = m^2 + (2m + 1) = (m + 1)^2$. By the Principle of Mathematical Induction, the identity holds for all $n \\ge 1$.",
    rubric: "Must explicitly state base case, inductive hypothesis, and algebraic step to (m+1)^2."
  },
  {
    id: "math-t01-09",
    topic: "Sets, Logic & Mathematical Induction",
    subtopic: "Mathematical Induction (Sum of Squares)",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Prove by mathematical induction that for all integers $n \\ge 1$: $$\\sum_{k=1}^{n} k^2 = \\frac{n(n + 1)(2n + 1)}{6}$$",
    hints: [
      "Verify $n = 1$: $\\frac{1 \\cdot 2 \\cdot 3}{6} = 1$.",
      "In the inductive step, compute $\\frac{m(m+1)(2m+1)}{6} + (m+1)^2$.",
      "Factor out $\\frac{m+1}{6}$ from both terms and factor the remaining quadratic $2m^2 + 7m + 6$."
    ],
    referenceSolution: "**Base case ($n=1$):** $1^2 = 1 = \\frac{1\\cdot 2\\cdot 3}{6}$. **Inductive step:** Assume true for $m$. For $m+1$: $\\frac{m(m+1)(2m+1)}{6} + (m+1)^2 = \\frac{m+1}{6}[m(2m+1) + 6(m+1)] = \\frac{m+1}{6}(2m^2 + 7m + 6) = \\frac{(m+1)(m+2)(2m+3)}{6}$. Q.E.D.",
    rubric: "Check clean factorization of 2m^2 + 7m + 6 = (m+2)(2m+3)."
  },
  {
    id: "math-t01-10",
    topic: "Sets, Logic & Mathematical Induction",
    subtopic: "Mathematical Induction (Geometric Sum)",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Prove by mathematical induction that for all integers $n \\ge 0$: $$\\sum_{k=0}^{n} 3^k = \\frac{3^{n+1} - 1}{2}$$",
    hints: [
      "Start with base case $n = 0$: $3^0 = 1$ and $\\frac{3^1 - 1}{2} = 1$.",
      "Assume $\\sum_{k=0}^m 3^k = \\frac{3^{m+1} - 1}{2}$.",
      "Add $3^{m+1} = \\frac{2 \\cdot 3^{m+1}}{2}$ and combine numerators."
    ],
    referenceSolution: "**Base case ($n=0$):** $3^0 = 1 = \\frac{3^1 - 1}{2}$. **Inductive step:** $\\sum_{k=0}^{m+1} 3^k = \\frac{3^{m+1}-1}{2} + 3^{m+1} = \\frac{3^{m+1} - 1 + 2\\cdot 3^{m+1}}{2} = \\frac{3\\cdot 3^{m+1} - 1}{2} = \\frac{3^{m+2} - 1}{2}$.",
    rubric: "Base case n=0 and algebraic combination 3^(m+1) + 2*3^(m+1) = 3^(m+2) required."
  },
  {
    id: "math-t01-11",
    topic: "Sets, Logic & Mathematical Induction",
    subtopic: "Mathematical Induction (Divisibility)",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Prove by mathematical induction that $7^n - 2^n$ is divisible by $5$ for every integer $n \\ge 1$.",
    hints: [
      "Base case $n = 1$: $7^1 - 2^1 = 5$, which is divisible by $5$.",
      "Assume $7^m - 2^m = 5k$ for some integer $k$.",
      "Rewrite $7^{m+1} - 2^{m+1} = 7 \\cdot 7^m - 2 \\cdot 2^m = 7(7^m - 2^m) + 5 \\cdot 2^m$."
    ],
    referenceSolution: "**Base case ($n=1$):** $7^1 - 2^1 = 5$, divisible by $5$. **Inductive step:** Suppose $7^m - 2^m = 5k$ ($k \\in \\mathbb{Z}$). Then $7^{m+1} - 2^{m+1} = 7\\cdot 7^m - 2\\cdot 2^m = 7(7^m - 2^m) + 5\\cdot 2^m = 7(5k) + 5\\cdot 2^m = 5(7k + 2^m)$, which is a multiple of $5$.",
    rubric: "Full credit requires expressing 7^(m+1) - 2^(m+1) explicitly as 5 times an integer."
  },
  {
    id: "math-t01-12",
    topic: "Sets, Logic & Mathematical Induction",
    subtopic: "Mathematical Induction (Divisibility)",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Prove by mathematical induction that $n^3 + 2n$ is divisible by $3$ for all integers $n \\ge 1$.",
    hints: [
      "Base case $n = 1$: $1^3 + 2(1) = 3$.",
      "Expand $(m + 1)^3 + 2(m + 1) = m^3 + 3m^2 + 3m + 1 + 2m + 2$.",
      "Group $(m^3 + 2m)$ separately from $3(m^2 + m + 1)$."
    ],
    referenceSolution: "**Base case ($n=1$):** $1 + 2 = 3$, divisible by $3$. **Inductive step:** Assume $m^3 + 2m = 3k$. Then $(m+1)^3 + 2(m+1) = (m^3 + 3m^2 + 3m + 1) + (2m + 2) = (m^3 + 2m) + 3(m^2 + m + 1) = 3(k + m^2 + m + 1)$, divisible by $3$.",
    rubric: "Must show binomial expansion of (m+1)^3 and factor out 3."
  },
  {
    id: "math-t01-13",
    topic: "Sets, Logic & Mathematical Induction",
    subtopic: "Mathematical Induction (Inequality)",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Prove by mathematical induction that $2^n > n^2$ for all integers $n \\ge 5$.",
    hints: [
      "Verify the base case $n = 5$: $2^5 = 32 > 25 = 5^2$.",
      "In the inductive step ($m \\ge 5$), $2^{m+1} = 2 \\cdot 2^m > 2m^2$.",
      "Show that $2m^2 > (m + 1)^2$ for all $m \\ge 5$ by rewriting $m^2 - 2m - 1 = (m - 1)^2 - 2 > 0$."
    ],
    referenceSolution: "**Base case ($n=5$):** $2^5 = 32 > 25 = 5^2$. **Inductive step:** Assume $2^m > m^2$ for some $m \\ge 5$. Then $2^{m+1} = 2 \\cdot 2^m > 2m^2$. Since $m \\ge 5$, $m^2 - 2m - 1 = (m-1)^2 - 2 \\ge 14 > 0$, so $2m^2 > m^2 + 2m + 1 = (m+1)^2$. Thus $2^{m+1} > (m+1)^2$.",
    rubric: "Award full credit if base case n=5 is checked and 2m^2 > (m+1)^2 is justified for m >= 5."
  },
  {
    id: "math-t01-14",
    topic: "Sets, Logic & Mathematical Induction",
    subtopic: "Bernoulli's Inequality",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Let $x > -1$ be a real number. Prove **Bernoulli's Inequality** by mathematical induction: $$(1 + x)^n \\ge 1 + nx \\quad \\text{for all } n \\in \\mathbb{N},\\; n \\ge 1$$",
    hints: [
      "Base case $n = 1$: $(1 + x)^1 = 1 + 1\\cdot x$.",
      "Notice that since $x > -1$, we have $1 + x > 0$, so multiplying an inequality by $(1 + x)$ preserves its direction.",
      "Expand $(1 + mx)(1 + x) = 1 + (m+1)x + mx^2$ and use $mx^2 \\ge 0$."
    ],
    referenceSolution: "**Base case ($n=1$):** $(1+x)^1 = 1 + x \\ge 1 + x$. **Inductive step:** Assume $(1+x)^m \\ge 1 + mx$. Since $1 + x > 0$, multiplying both sides by $(1+x)$ yields $(1+x)^{m+1} \\ge (1 + mx)(1 + x) = 1 + (m+1)x + mx^2 \\ge 1 + (m+1)x$ because $mx^2 \\ge 0$.",
    rubric: "Explicitly mention why 1 + x > 0 preserves the inequality sign and why mx^2 >= 0."
  },
  {
    id: "math-t01-15",
    topic: "Sets, Logic & Mathematical Induction",
    subtopic: "Binomial Theorem & Combinatorics",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Find the coefficient of $x^4$ in the expansion of $\\left(2x - \\frac{1}{x}\\right)^6$.",
    hints: [
      "Use the Binomial Theorem: $(a + b)^6 = \\sum_{k=0}^6 \\binom{6}{k} a^{6-k} b^k$.",
      "The power of $x$ in the $k$-th term is $x^{6-k} \\cdot x^{-k} = x^{6 - 2k}$.",
      "Set $6 - 2k = 4$ to find $k = 1$, then evaluate $\\binom{6}{1} 2^5 (-1)^1$."
    ],
    referenceSolution: "The general term is $\\binom{6}{k} (2x)^{6-k} (-x^{-1})^k = \\binom{6}{k} 2^{6-k} (-1)^k x^{6-2k}$. Setting $6 - 2k = 4$ gives $k = 1$. The coefficient is $\\binom{6}{1} \\cdot 2^5 \\cdot (-1)^1 = 6 \\cdot 32 \\cdot (-1) = -192$.",
    rubric: "Final answer -192 with correct sign and binomial coefficient."
  },
  {
    id: "math-t01-16",
    topic: "Sets, Logic & Mathematical Induction",
    subtopic: "Proof by Contradiction",
    difficulty: "Medium",
    examType: "theory",
    prompt: "Prove by contradiction that $\\sqrt{3}$ is irrational.",
    hints: [
      "Suppose $\\sqrt{3} = \\frac{p}{q}$ where $p, q \\in \\mathbb{Z}$, $q \\neq 0$, and $\\gcd(p, q) = 1$.",
      "Square both sides to get $p^2 = 3q^2$, which implies $3 \\mid p^2$ and hence $3 \\mid p$.",
      "Substitute $p = 3k$ back to deduce $3 \\mid q$, contradicting $\\gcd(p, q) = 1$."
    ],
    referenceSolution: "Assume for contradiction that $\\sqrt{3} = \\frac{p}{q}$ in lowest terms ($\\gcd(p,q)=1$). Then $p^2 = 3q^2$, so $3$ divides $p^2$. Since $3$ is prime, $3$ divides $p$, so $p = 3k$ for some $k \\in \\mathbb{Z}$. Substituting gives $9k^2 = 3q^2 \\implies q^2 = 3k^2$, so $3$ also divides $q$. This contradicts $\\gcd(p,q) = 1$. Hence $\\sqrt{3} \\notin \\mathbb{Q}$.",
    rubric: "Must establish coprime setup, divisibility of p by 3, divisibility of q by 3, and explicit contradiction."
  },
  {
    id: "math-t01-17",
    topic: "Sets, Logic & Mathematical Induction",
    subtopic: "Direct & Contrapositive Proof",
    difficulty: "Easy",
    examType: "theory",
    prompt: "Let $n \\in \\mathbb{Z}$. Prove by **contrapositive** that if $n^2 + 4n + 5$ is even, then $n$ is odd.",
    hints: [
      "State the contrapositive: if $n$ is even, then $n^2 + 4n + 5$ is odd.",
      "Let $n = 2k$ for some integer $k \\in \\mathbb{Z}$.",
      "Substitute $n = 2k$ into $n^2 + 4n + 5$ and write the result in the form $2M + 1$."
    ],
    referenceSolution: "**Contrapositive:** If $n$ is even, then $n^2 + 4n + 5$ is odd. Let $n = 2k$ ($k \\in \\mathbb{Z}$). Then $n^2 + 4n + 5 = (2k)^2 + 4(2k) + 5 = 4k^2 + 8k + 4 + 1 = 2(2k^2 + 4k + 2) + 1$, which is odd. Since the contrapositive is true, the original implication holds.",
    rubric: "Award full credit if contrapositive is stated first and expression is factored as 2M + 1."
  },
  {
    id: "math-t01-18",
    topic: "Sets, Logic & Mathematical Induction",
    subtopic: "Set Identities & Proofs",
    difficulty: "Medium",
    examType: "theory",
    prompt: "Prove using element-chasing that for any three sets $A, B, C$: $$A \\setminus (B \\cup C) = (A \\setminus B) \\cap (A \\setminus C)$$",
    hints: [
      "Take an arbitrary element $x$ and show $x \\in A \\setminus (B \\cup C) \\iff x \\in (A \\setminus B) \\cap (A \\setminus C)$.",
      "Recall $x \\notin (B \\cup C) \\iff (x \\notin B) \\land (x \\notin C)$.",
      "Use idempotence $P \\equiv P \\land P$ for $x \\in A$."
    ],
    referenceSolution: "For any $x$: $x \\in A \\setminus (B \\cup C) \\iff (x \\in A) \\land \\neg(x \\in B \\lor x \\in C) \\iff (x \\in A) \\land (x \\notin B) \\land (x \\notin C) \\iff (x \\in A \\land x \\notin B) \\land (x \\in A \\land x \\notin C) \\iff x \\in (A \\setminus B) \\cap (A \\setminus C)$.",
    rubric: "Double inclusion or chain of logical equivalences must justify negating union into conjunction."
  },
  {
    id: "math-t01-19",
    topic: "Sets, Logic & Mathematical Induction",
    subtopic: "Symmetric Difference",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Define the symmetric difference $A \\triangle B = (A \\setminus B) \\cup (B \\setminus A)$. If $A = [1, 5)$ and $B = (3, 7]$, express $A \\triangle B$ as a union of intervals and find its Lebesgue measure (total length).",
    hints: [
      "Compute $A \\setminus B = [1, 5) \\setminus (3, 7]$, paying careful attention to endpoints $3$ and $5$.",
      "Compute $B \\setminus A = (3, 7] \\setminus [1, 5)$.",
      "Take their union and sum the lengths of the two disjoint intervals."
    ],
    referenceSolution: "$A \\setminus B = [1, 3]$ (since $3 \\notin B$) and $B \\setminus A = [5, 7]$ (since $5 \\notin A$). Thus $A \\triangle B = [1, 3] \\cup [5, 7]$. Total length $= (3 - 1) + (7 - 5) = 2 + 2 = 4$.",
    rubric: "Check closed brackets at 3 and 5 and total length 4."
  },
  {
    id: "math-t01-20",
    topic: "Sets, Logic & Mathematical Induction",
    subtopic: "Absolute Value & Triangle Inequality",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Solve the inequality in $\\mathbb{R}$: $$|2x - 3| + |x + 1| \\le 6$$",
    hints: [
      "Identify the critical points where the expressions inside the absolute values vanish: $x = -1$ and $x = \\frac{3}{2}$.",
      "Split $\\mathbb{R}$ into three intervals: $x < -1$, $-1 \\le x < \\frac{3}{2}$, and $x \\ge \\frac{3}{2}$.",
      "Solve the resulting linear inequality on each interval and take the union of valid solutions."
    ],
    referenceSolution: "1) For $x < -1$: $-(2x-3) - (x+1) \\le 6 \\implies -3x + 2 \\le 6 \\implies x \\ge -\\frac{4}{3}$, giving $[-\\frac{4}{3}, -1)$. 2) For $-1 \\le x < \\frac{3}{2}$: $-(2x-3) + (x+1) \\le 6 \\implies -x + 4 \\le 6 \\implies x \\ge -2$, giving $[-1, \\frac{3}{2})$. 3) For $x \\ge \\frac{3}{2}$: $(2x-3) + (x+1) \\le 6 \\implies 3x - 2 \\le 6 \\implies x \\le \\frac{8}{3}$, giving $[\\frac{3}{2}, \\frac{8}{3}]$. Union: $\\left[-\\frac{4}{3}, \\frac{8}{3}\\right]$.",
    rubric: "All three cases must be analyzed; final interval [-4/3, 8/3]."
  },
  {
    id: "math-t01-21",
    topic: "Sets, Logic & Mathematical Induction",
    subtopic: "Completeness Axiom of Real Numbers",
    difficulty: "Hard",
    examType: "theory",
    prompt: "State the **Completeness Axiom** of $\\mathbb{R}$ and use it to prove the **Archimedean Property**: for every $x \\in \\mathbb{R}$, there exists $n \\in \\mathbb{N}$ such that $n > x$.",
    hints: [
      "Completeness Axiom: Every non-empty subset of $\\mathbb{R}$ that is bounded above has a least upper bound (supremum) in $\\mathbb{R}$.",
      "Suppose for contradiction that $\\mathbb{N}$ is bounded above by some $x \\in \\mathbb{R}$.",
      "Let $s = \\sup(\\mathbb{N})$. Since $s - 1 < s$, there exists $m \\in \\mathbb{N}$ with $m > s - 1$, so $m + 1 > s$."
    ],
    referenceSolution: "**Completeness Axiom:** Every non-empty subset $S \\subset \\mathbb{R}$ bounded above admits a supremum $\\sup(S) \\in \\mathbb{R}$. **Proof of Archimedean Property:** Suppose $\\mathbb{N}$ is bounded above. Since $\\mathbb{N} \\neq \\emptyset$, $s = \\sup(\\mathbb{N})$ exists in $\\mathbb{R}$. Because $s - 1$ is not an upper bound of $\\mathbb{N}$, there exists $m \\in \\mathbb{N}$ with $m > s - 1$. Then $m + 1 \\in \\mathbb{N}$ satisfies $m + 1 > s$, contradicting that $s$ is an upper bound of $\\mathbb{N}$.",
    rubric: "Award full credit for accurate statement of Completeness and the s - 1 < m contradiction."
  },
  {
    id: "math-t01-22",
    topic: "Sets, Logic & Mathematical Induction",
    subtopic: "Mathematical Induction (Product Formula)",
    difficulty: "Hard",
    examType: "problem",
    prompt: "Prove by mathematical induction that for all integers $n \\ge 2$: $$\\prod_{k=2}^{n} \\left(1 - \\frac{1}{k^2}\\right) = \\frac{n + 1}{2n}$$",
    hints: [
      "Base case $n = 2$: $1 - \\frac{1}{4} = \\frac{3}{4} = \\frac{2 + 1}{2(2)}$.",
      "In the inductive step, multiply $\\frac{m + 1}{2m}$ by $\\left(1 - \\frac{1}{(m + 1)^2}\\right)$.",
      "Factor $(m + 1)^2 - 1 = m(m + 2)$ and cancel common factors."
    ],
    referenceSolution: "**Base case ($n=2$):** $1 - \\frac{1}{2^2} = \\frac{3}{4} = \\frac{2+1}{2\\cdot 2}$. **Inductive step:** Assume true for $m \\ge 2$. Then $\\prod_{k=2}^{m+1} \\left(1 - \\frac{1}{k^2}\\right) = \\frac{m+1}{2m} \\cdot \\frac{(m+1)^2 - 1}{(m+1)^2} = \\frac{m+1}{2m} \\cdot \\frac{m(m+2)}{(m+1)^2} = \\frac{m+2}{2(m+1)}$.",
    rubric: "Verify base case n=2 and algebraic simplification to (m+2)/(2(m+1))."
  },
  {
    id: "math-t01-23",
    topic: "Sets, Logic & Mathematical Induction",
    subtopic: "Mathematical Induction (Harmonic Inequality)",
    difficulty: "Hard",
    examType: "problem",
    prompt: "Prove by mathematical induction that for all integers $n \\ge 1$: $$1 + \\frac{1}{2} + \\frac{1}{3} + \\dots + \\frac{1}{2^n} \\ge 1 + \\frac{n}{2}$$",
    hints: [
      "Base case $n = 1$: $1 + \\frac{1}{2} = \\frac{3}{2} \\ge 1 + \\frac{1}{2}$.",
      "In going from $m$ to $m + 1$, you add $2^m$ new terms: $\\frac{1}{2^m + 1} + \\dots + \\frac{1}{2^{m+1}}$.",
      "Each of those $2^m$ terms is greater than or equal to the smallest term $\\frac{1}{2^{m+1}}$."
    ],
    referenceSolution: "**Base case ($n=1$):** $1 + \\frac{1}{2} = \\frac{3}{2} \\ge 1 + \\frac{1}{2}$. **Inductive step:** Assume $H_{2^m} \\ge 1 + \\frac{m}{2}$. Then $H_{2^{m+1}} = H_{2^m} + \\sum_{k=2^m + 1}^{2^{m+1}} \\frac{1}{k} \\ge \\left(1 + \\frac{m}{2}\\right) + 2^m \\cdot \\frac{1}{2^{m+1}} = 1 + \\frac{m}{2} + \\frac{1}{2} = 1 + \\frac{m+1}{2}$.",
    rubric: "Must bound the 2^m added terms below by 2^m * (1 / 2^(m+1)) = 1/2."
  },
  {
    id: "math-t01-24",
    topic: "Sets, Logic & Mathematical Induction",
    subtopic: "Strong Induction",
    difficulty: "Hard",
    examType: "problem",
    prompt: "A sequence is defined by $a_1 = 1$, $a_2 = 3$, and $a_n = 2a_{n-1} - a_{n-2}$ for all $n \\ge 3$. Conjecture a closed formula for $a_n$ and prove it using **strong mathematical induction**.",
    hints: [
      "Compute $a_3 = 2(3) - 1 = 5$ and $a_4 = 2(5) - 3 = 7$ to spot the linear pattern.",
      "Conjecture $a_n = 2n - 1$ for all $n \\ge 1$.",
      "Verify both base cases $n = 1$ and $n = 2$, then substitute $a_{m-1} = 2m - 3$ and $a_{m-2} = 2m - 5$."
    ],
    referenceSolution: "**Conjecture:** $a_n = 2n - 1$. **Base cases:** $a_1 = 2(1)-1 = 1$ and $a_2 = 2(2)-1 = 3$. **Inductive step:** Let $m \\ge 3$ and assume $a_k = 2k - 1$ for all $1 \\le k < m$. Then $a_m = 2a_{m-1} - a_{m-2} = 2(2(m-1) - 1) - (2(m-2) - 1) = (4m - 6) - (2m - 5) = 2m - 1$.",
    rubric: "Both base cases n=1 and n=2 must be checked because the recurrence has order 2."
  },
  {
    id: "math-t01-25",
    topic: "Sets, Logic & Mathematical Induction",
    subtopic: "Equivalence Relations",
    difficulty: "Medium",
    examType: "theory",
    prompt: "Define the relation $\\sim$ on $\\mathbb{Z}$ by $a \\sim b \\iff 4 \\mid (a - b)$. Prove that $\\sim$ is an **equivalence relation** and list its distinct equivalence classes.",
    hints: [
      "Verify the three properties: reflexivity ($a \\sim a$), symmetry ($a \\sim b \\implies b \\sim a$), and transitivity ($a \\sim b \\land b \\sim c \\implies a \\sim c$).",
      "Use the Division Algorithm: every integer $a$ leaves remainder $0, 1, 2,$ or $3$ when divided by $4$.",
      "Write the four equivalence classes $[0], [1], [2], [3]$."
    ],
    referenceSolution: "1) **Reflexive:** $a - a = 0 = 4 \\cdot 0$, so $a \\sim a$. 2) **Symmetric:** If $a - b = 4k$, then $b - a = 4(-k)$, so $b \\sim a$. 3) **Transitive:** If $a - b = 4k$ and $b - c = 4m$, then $a - c = 4(k + m)$, so $a \\sim c$. There are $4$ equivalence classes: $[0] = 4\\mathbb{Z}$, $[1] = 4\\mathbb{Z}+1$, $[2] = 4\\mathbb{Z}+2$, and $[3] = 4\\mathbb{Z}+3$.",
    rubric: "All three axioms must be proven and all 4 equivalence classes identified."
  },
  {
    id: "math-t01-26",
    topic: "Sets, Logic & Mathematical Induction",
    subtopic: "Cartesian Products",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Let $A = \\{1, 2\\}$ and $B = \\{x, y, z\\}$. Determine $|(A \\times B) \\cup (B \\times A)|$ and explain why $A \\times B$ and $B \\times A$ are disjoint.",
    hints: [
      "The first coordinate of any pair in $A \\times B$ is a number in $\\{1, 2\\}$, whereas in $B \\times A$ it is a letter in $\\{x, y, z\\}$.",
      "Since $A \\cap B = \\emptyset$, $(A \\times B) \\cap (B \\times A) = \\emptyset$.",
      "Compute $|A \\times B| + |B \\times A|$."
    ],
    referenceSolution: "Since $A \\cap B = \\emptyset$, no ordered pair $(u, v)$ can satisfy both $u \\in A$ and $u \\in B$, so $(A \\times B) \\cap (B \\times A) = \\emptyset$. Hence $|(A \\times B) \\cup (B \\times A)| = |A||B| + |B||A| = 6 + 6 = 12$.",
    rubric: "Must justify disjointness via A intersect B = empty set and obtain 12."
  },
  {
    id: "math-t01-27",
    topic: "Sets, Logic & Mathematical Induction",
    subtopic: "Rational & Irrational Numbers",
    difficulty: "Medium",
    examType: "theory",
    prompt: "Prove that the sum of a rational number $r \\in \\mathbb{Q}$ and an irrational number $x \\in \\mathbb{R} \\setminus \\mathbb{Q}$ is always irrational.",
    hints: [
      "Proceed by contradiction: suppose $s = r + x$ is rational ($s \\in \\mathbb{Q}$).",
      "Solve for $x = s - r$.",
      "Use the fact that $\\mathbb{Q}$ is closed under subtraction to reach a contradiction."
    ],
    referenceSolution: "Suppose $r \\in \\mathbb{Q}$ and $x \\notin \\mathbb{Q}$, and assume for contradiction that $s = r + x \\in \\mathbb{Q}$. Then $x = s - r$. Since the difference of two rational numbers is rational, $x \\in \\mathbb{Q}$, contradicting $x \\notin \\mathbb{Q}$. Thus $r + x$ is irrational.",
    rubric: "Clean contradiction using closure of Q under subtraction."
  },
  {
    id: "math-t01-28",
    topic: "Sets, Logic & Mathematical Induction",
    subtopic: "Supremum & Infimum Characterization",
    difficulty: "Hard",
    examType: "theory",
    prompt: "State the **$\\varepsilon$-characterization of the supremum** of a bounded non-empty set $S \\subset \\mathbb{R}$, and apply it to prove rigorously that $\\sup\\left\\{ 1 - \\frac{1}{n} : n \\in \\mathbb{N},\\; n \\ge 1 \\right\\} = 1$.",
    hints: [
      "$M = \\sup(S) \\iff$ (i) $\\forall x \\in S,\\; x \\le M$, and (ii) $\\forall \\varepsilon > 0,\\; \\exists x \\in S : x > M - \\varepsilon$.",
      "Condition (i): for all $n \\ge 1$, $1 - \\frac{1}{n} < 1$.",
      "Condition (ii): given $\\varepsilon > 0$, choose $n > \\frac{1}{\\varepsilon}$ by the Archimedean Property."
    ],
    referenceSolution: "$M = \\sup(S)$ iff $M$ is an upper bound of $S$ and $\\forall \\varepsilon > 0,\\; \\exists x \\in S$ such that $x > M - \\varepsilon$. For $S = \\{1 - 1/n\\}$: (i) Clearly $1 - \\frac{1}{n} \\le 1$ for all $n \\ge 1$. (ii) Given $\\varepsilon > 0$, by the Archimedean Property there exists $n \\in \\mathbb{N}$ with $n > \\frac{1}{\\varepsilon}$, i.e., $\\frac{1}{n} < \\varepsilon \\implies 1 - \\frac{1}{n} > 1 - \\varepsilon$. Thus $\\sup(S) = 1$.",
    rubric: "Both upper bound property and epsilon-witness existence must be verified."
  },
  {
    id: "math-t01-29",
    topic: "Sets, Logic & Mathematical Induction",
    subtopic: "Logical Equivalence & Tautologies",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Using logical equivalences (not truth tables), simplify the compound proposition: $$\\neg(P \\lor (\\neg P \\land Q))$$",
    hints: [
      "Apply De Morgan's Law to the outer negation first: $\\neg(A \\lor B) \\equiv \\neg A \\land \\neg B$.",
      "Apply De Morgan's Law again to $\\neg(\\neg P \\land Q)$.",
      "Use the Distributive Law and the Identity Law ($\\neg P \\land P \\equiv \\text{False}$)."
    ],
    referenceSolution: "$\\neg(P \\lor (\\neg P \\land Q)) \\equiv \\neg P \\land \\neg(\\neg P \\land Q) \\equiv \\neg P \\land (P \\lor \\neg Q) \\equiv (\\neg P \\land P) \\lor (\\neg P \\land \\neg Q) \\equiv \\text{False} \\lor (\\neg P \\land \\neg Q) \\equiv \\neg P \\land \\neg Q$.",
    rubric: "Final simplified form not-P and not-Q derived via algebraic equivalence laws."
  },
  {
    id: "math-t01-30",
    topic: "Sets, Logic & Mathematical Induction",
    subtopic: "Mathematical Induction (Fibonacci Bound)",
    difficulty: "Hard",
    examType: "problem",
    prompt: "The Fibonacci sequence is defined by $F_1 = 1$, $F_2 = 1$, and $F_n = F_{n-1} + F_{n-2}$ for $n \\ge 3$. Prove by strong induction that $F_n < 2^n$ for all $n \\ge 1$.",
    hints: [
      "Check both base cases $n = 1$ ($1 < 2$) and $n = 2$ ($1 < 4$).",
      "For $m \\ge 3$, $F_m = F_{m-1} + F_{m-2} < 2^{m-1} + 2^{m-2}$.",
      "Bound $2^{m-1} + 2^{m-2} < 2^{m-1} + 2^{m-1} = 2^m$."
    ],
    referenceSolution: "**Base cases:** $F_1 = 1 < 2^1 = 2$ and $F_2 = 1 < 2^2 = 4$. **Inductive step:** Let $m \\ge 3$ and assume $F_k < 2^k$ for all $1 \\le k < m$. Then $F_m = F_{m-1} + F_{m-2} < 2^{m-1} + 2^{m-2} < 2^{m-1} + 2^{m-1} = 2 \\cdot 2^{m-1} = 2^m$.",
    rubric: "Both base cases and the inequality 2^(m-2) < 2^(m-1) must be shown."
  },

  // =========================================================================
  // TOPIC 2: Functions & Sequences (30 Problems)
  // =========================================================================
  {
    id: "math-t02-01",
    topic: "Functions & Sequences",
    subtopic: "Natural Domain of Real Functions",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Find the largest real domain $D \\subseteq \\mathbb{R}$ of the function: $$f(x) = \\frac{\\sqrt{x + 3}}{\\ln(5 - x)}$$",
    hints: [
      "The square root requires $x + 3 \\ge 0$.",
      "The natural logarithm requires $5 - x > 0$.",
      "The denominator cannot be zero: $\\ln(5 - x) \\neq 0 \\iff 5 - x \\neq 1$."
    ],
    referenceSolution: "We require: (1) $x + 3 \\ge 0 \\implies x \\ge -3$; (2) $5 - x > 0 \\implies x < 5$; (3) $\\ln(5 - x) \\neq 0 \\implies 5 - x \\neq 1 \\implies x \\neq 4$. Combining gives $D = [-3, 4) \\cup (4, 5)$.",
    rubric: "Must include closed endpoint at -3, open at 5, and exclude x = 4."
  },
  {
    id: "math-t02-02",
    topic: "Functions & Sequences",
    subtopic: "Natural Domain (Trigonometric & Exponential)",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Determine the natural domain of: $$g(x) = \\sqrt{e^{2x} - 3e^x + 2}$$",
    hints: [
      "Set $t = e^x > 0$ and solve $t^2 - 3t + 2 \\ge 0$.",
      "Factor $(t - 1)(t - 2) \\ge 0 \\implies t \\le 1$ or $t \\ge 2$.",
      "Translate back to $x$ using $e^x \\le 1 \\iff x \\le 0$ and $e^x \\ge 2 \\iff x \\ge \\ln 2$."
    ],
    referenceSolution: "Let $t = e^x$. We need $t^2 - 3t + 2 = (t - 1)(t - 2) \\ge 0$, which holds for $t \\le 1$ or $t \\ge 2$. Since $e^x > 0$ always, $e^x \\le 1 \\iff x \\le 0$ and $e^x \\ge 2 \\iff x \\ge \\ln 2$. Thus $D = (-\\infty, 0] \\cup [\\ln 2, +\\infty)$.",
    rubric: "Final domain (-inf, 0] U [ln 2, +inf) with closed brackets at 0 and ln 2."
  },
  {
    id: "math-t02-03",
    topic: "Functions & Sequences",
    subtopic: "Injectivity, Surjectivity & Bijectivity",
    difficulty: "Easy",
    examType: "theory",
    prompt: "Define **injective**, **surjective**, and **bijective** functions $f: A \\to B$. Determine whether $f: \\mathbb{R} \\to \\mathbb{R}$ given by $f(x) = x^3 + 2x$ is bijective (you may use monotonicity).",
    hints: [
      "Injective: $f(x_1) = f(x_2) \\implies x_1 = x_2$. Surjective: $\\forall y \\in B, \\exists x \\in A : f(x) = y$.",
      "Compute $f'(x) = 3x^2 + 2 > 0$ for all $x \\in \\mathbb{R}$, so $f$ is strictly increasing.",
      "Check the limits of $f(x)$ as $x \\to \\pm\\infty$ and apply the Intermediate Value Theorem."
    ],
    referenceSolution: "$f$ is **injective** if $f(x_1)=f(x_2) \\implies x_1=x_2$; **surjective** if $f(A)=B$; **bijective** if both hold. Since $f'(x) = 3x^2 + 2 \\ge 2 > 0$ on $\\mathbb{R}$, $f$ is strictly increasing and therefore injective. Because $f$ is continuous with $\\lim_{x\\to -\\infty} f(x) = -\\infty$ and $\\lim_{x\\to +\\infty} f(x) = +\\infty$, by IVT $f(\\mathbb{R}) = \\mathbb{R}$ (surjective). Hence $f$ is bijective.",
    rubric: "Award full credit for accurate definitions and justification of both injectivity and surjectivity."
  },
  {
    id: "math-t02-04",
    topic: "Functions & Sequences",
    subtopic: "Inverse Functions",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Find the inverse function $f^{-1}$ and specify its domain and codomain for: $$f: [1, +\\infty) \\to [0, +\\infty), \\qquad f(x) = \\sqrt{x^2 - 1}$$",
    hints: [
      "Set $y = \\sqrt{x^2 - 1}$ with $y \\ge 0$ and $x \\ge 1$.",
      "Square both sides: $y^2 = x^2 - 1 \\implies x^2 = y^2 + 1$.",
      "Select the positive square root because $x \\in [1, +\\infty)$."
    ],
    referenceSolution: "For $y \\in [0, +\\infty)$, $y = \\sqrt{x^2 - 1} \\iff y^2 = x^2 - 1 \\iff x = \\pm\\sqrt{y^2 + 1}$. Since $x \\ge 1$, we select the positive root $x = \\sqrt{y^2 + 1}$. Thus $f^{-1}: [0, +\\infty) \\to [1, +\\infty)$ is given by $f^{-1}(x) = \\sqrt{x^2 + 1}$.",
    rubric: "Domain [0, +inf), codomain [1, +inf), and formula sqrt(x^2 + 1) required."
  },
  {
    id: "math-t02-05",
    topic: "Functions & Sequences",
    subtopic: "Function Composition",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Let $f(x) = \\ln(x - 1)$ and $g(x) = x^2 + 1$. Find the explicit formulas and natural domains of $f \\circ g$ and $g \\circ f$.",
    hints: [
      "For $(f \\circ g)(x) = f(g(x))$, require $x \\in \\text{Dom}(g)$ and $g(x) \\in \\text{Dom}(f) = (1, +\\infty)$.",
      "$g(x) > 1 \\iff x^2 + 1 > 1 \\iff x^2 > 0$.",
      "For $(g \\circ f)(x) = g(f(x))$, require $x \\in \\text{Dom}(f) = (1, +\\infty)$."
    ],
    referenceSolution: "1) $(f \\circ g)(x) = \\ln((x^2 + 1) - 1) = \\ln(x^2) = 2\\ln|x|$, defined where $x^2 > 0$, i.e., $\\text{Dom}(f \\circ g) = \\mathbb{R} \\setminus \\{0\\}$. 2) $(g \\circ f)(x) = (\\ln(x - 1))^2 + 1$, defined where $x - 1 > 0$, i.e., $\\text{Dom}(g \\circ f) = (1, +\\infty)$.",
    rubric: "Both formulas and both domains (R \\ {0} and (1, +inf)) must be accurate."
  },
  {
    id: "math-t02-06",
    topic: "Functions & Sequences",
    subtopic: "Even, Odd & Periodic Functions",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Determine whether each function is even, odd, or neither: (a) $f(x) = \\ln\\left(\\frac{1 + x}{1 - x}\\right)$ on $(-1, 1)$, and (b) $g(x) = x^2 \\sin(x) + x^3$.",
    hints: [
      "Compute $f(-x) = \\ln\\left(\\frac{1 - x}{1 + x}\\right) = \\ln\\left(\\left(\\frac{1 + x}{1 - x}\\right)^{-1}\\right)$.",
      "For $g(-x)$, recall $\\sin(-x) = -\\sin(x)$ and $(-x)^3 = -x^3$.",
      "A function is odd if $h(-x) = -h(x)$ on a symmetric domain."
    ],
    referenceSolution: "(a) The domain $(-1, 1)$ is symmetric, and $f(-x) = \\ln\\left(\\frac{1 - x}{1 + x}\\right) = -\\ln\\left(\\frac{1 + x}{1 - x}\\right) = -f(x)$, so $f$ is **odd**. (b) $g(-x) = (-x)^2\\sin(-x) + (-x)^3 = -x^2\\sin(x) - x^3 = -g(x)$, so $g$ is also **odd**.",
    rubric: "Both functions must be proven odd using f(-x) = -f(x)."
  },
  {
    id: "math-t02-07",
    topic: "Functions & Sequences",
    subtopic: "Limit of a Sequence (Definition)",
    difficulty: "Medium",
    examType: "theory",
    prompt: "State the formal $\\varepsilon$-$N$ definition of $\\lim_{n \\to \\infty} a_n = L$, and use it directly to prove that $\\lim_{n \\to \\infty} \\frac{3n + 1}{2n - 1} = \\frac{3}{2}$.",
    hints: [
      "Definition: $\\forall \\varepsilon > 0,\\; \\exists N \\in \\mathbb{N} : \\forall n > N,\\; |a_n - L| < \\varepsilon$.",
      "Simplify $\\left|\\frac{3n + 1}{2n - 1} - \\frac{3}{2}\\right| = \\left|\\frac{6n + 2 - 6n + 3}{2(2n - 1)}\\right| = \\frac{5}{2(2n - 1)}$ for $n \\ge 1$.",
      "Solve $\\frac{5}{4n - 2} < \\varepsilon$ for $n$."
    ],
    referenceSolution: "**Definition:** $\\forall \\varepsilon > 0,\\; \\exists N \\in \\mathbb{N} : \\forall n > N,\\; |a_n - L| < \\varepsilon$. **Proof:** For $n \\ge 1$, $\\left|\\frac{3n+1}{2n-1} - \\frac{3}{2}\\right| = \\frac{5}{4n - 2}$. Given $\\varepsilon > 0$, choose $N = \\left\\lceil \\frac{5}{4\\varepsilon} + \\frac{1}{2} \\right\\rceil$. Then for all $n > N$, $4n - 2 > \\frac{5}{\\varepsilon}$, hence $\\frac{5}{4n - 2} < \\varepsilon$.",
    rubric: "Must state the epsilon-N definition and exhibit an explicit threshold N(epsilon)."
  },
  {
    id: "math-t02-08",
    topic: "Functions & Sequences",
    subtopic: "Sequence Limits (Rational & Radical)",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Evaluate the limit of the sequence: $$\\lim_{n \\to \\infty} \\left(\\sqrt{n^2 + 5n} - n\\right)$$",
    hints: [
      "This is an $\\infty - \\infty$ indeterminate form; multiply and divide by the conjugate $\\sqrt{n^2 + 5n} + n$.",
      "The numerator simplifies to $(n^2 + 5n) - n^2 = 5n$.",
      "Factor $n$ out of the denominator: $\\sqrt{n^2 + 5n} + n = n\\left(\\sqrt{1 + \\frac{5}{n}} + 1\\right)$."
    ],
    referenceSolution: "$$\\lim_{n \\to \\infty} \\frac{(n^2 + 5n) - n^2}{\\sqrt{n^2 + 5n} + n} = \\lim_{n \\to \\infty} \\frac{5n}{n\\left(\\sqrt{1 + 5/n} + 1\\right)} = \\frac{5}{1 + 1} = \\frac{5}{2}$$",
    rubric: "Final value 5/2 obtained via conjugate rationalization."
  },
  {
    id: "math-t02-09",
    topic: "Functions & Sequences",
    subtopic: "Sequence Limits (Exponential Dominance)",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Compute the limit: $$\\lim_{n \\to \\infty} \\frac{4^{n+1} - 3^n + n^5}{2^{2n} + 5^n}$$",
    hints: [
      "Note that $2^{2n} = (2^2)^n = 4^n$.",
      "Identify the fastest-growing exponential base in the denominator: $5^n$.",
      "Divide numerator and denominator by $5^n$."
    ],
    referenceSolution: "Rewrite $4^{n+1} = 4 \\cdot 4^n$ and $2^{2n} = 4^n$. Dividing numerator and denominator by $5^n$: $$\\lim_{n \\to \\infty} \\frac{4(4/5)^n - (3/5)^n + n^5/5^n}{(4/5)^n + 1} = \\frac{0 - 0 + 0}{0 + 1} = 0$$",
    rubric: "Must recognize 2^(2n) = 4^n and evaluate limit to 0."
  },
  {
    id: "math-t02-10",
    topic: "Functions & Sequences",
    subtopic: "Sequence Limits (Squeeze Theorem)",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Use the **Squeeze Theorem** to compute: $$\\lim_{n \\to \\infty} \\frac{n + (-1)^n \\sin(n^2)}{3n + 2}$$",
    hints: [
      "Bound $(-1)^n \\sin(n^2)$ between $-1$ and $1$ for all $n \\ge 1$.",
      "Write $\\frac{n - 1}{3n + 2} \\le \\frac{n + (-1)^n \\sin(n^2)}{3n + 2} \\le \\frac{n + 1}{3n + 2}$.",
      "Compute the limits of the lower and upper bounding sequences as $n \\to \\infty$."
    ],
    referenceSolution: "Since $-1 \\le (-1)^n \\sin(n^2) \\le 1$ and $3n + 2 > 0$, we have $\\frac{n - 1}{3n + 2} \\le a_n \\le \\frac{n + 1}{3n + 2}$. Both bounding sequences converge to $\\frac{1}{3}$ as $n \\to \\infty$. By the Squeeze Theorem, $\\lim_{n \\to \\infty} a_n = \\frac{1}{3}$.",
    rubric: "Explicit two-sided inequality and limit 1/3 required."
  },
  {
    id: "math-t02-11",
    topic: "Functions & Sequences",
    subtopic: "Squeeze Theorem (n-th Roots)",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Compute the limit: $$\\lim_{n \\to \\infty} \\left(2^n + 3^n + 7^n\\right)^{1/n}$$",
    hints: [
      "Factor out the dominant term $7^n$ inside the parentheses: $7^n\\left((2/7)^n + (3/7)^n + 1\\right)$.",
      "Take the $n$-th root: $7 \\cdot \\left((2/7)^n + (3/7)^n + 1\\right)^{1/n}$.",
      "Bound $1 < (2/7)^n + (3/7)^n + 1 < 3$ and use $\\lim_{n \\to \\infty} 3^{1/n} = 1$."
    ],
    referenceSolution: "$$a_n = 7 \\left(\\left(\\frac{2}{7}\\right)^n + \\left(\\frac{3}{7}\\right)^n + 1\\right)^{1/n}$$ Since $7 \\cdot 1^{1/n} \\le a_n \\le 7 \\cdot 3^{1/n}$ and $\\lim_{n\\to\\infty} 3^{1/n} = 1$, by the Squeeze Theorem $\\lim_{n\\to\\infty} a_n = 7$.",
    rubric: "Final answer 7 justified via factoring 7^n or Squeeze Theorem."
  },
  {
    id: "math-t02-12",
    topic: "Functions & Sequences",
    subtopic: "The Number e in Sequences",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Evaluate the limit: $$\\lim_{n \\to \\infty} \\left(\\frac{n + 3}{n - 2}\\right)^{2n + 1}$$",
    hints: [
      "Rewrite $\\frac{n + 3}{n - 2} = 1 + \\frac{5}{n - 2}$.",
      "Recall that if $u_n \\to 0$ and $u_n \\neq 0$, then $(1 + u_n)^{1/u_n} \\to e$.",
      "Write the exponent $2n + 1$ as $\\frac{n - 2}{5} \\cdot \\frac{5(2n + 1)}{n - 2}$ and take the limit of the outer exponent."
    ],
    referenceSolution: "$$\\lim_{n \\to \\infty} \\left(1 + \\frac{5}{n - 2}\\right)^{2n + 1} = \\lim_{n \\to \\infty} \\left[\\left(1 + \\frac{5}{n - 2}\\right)^{\\frac{n - 2}{5}}\\right]^{\\frac{10n + 5}{n - 2}} = e^{10}$$",
    rubric: "Final answer e^10 with clear algebraic manipulation of the exponent."
  },
  {
    id: "math-t02-13",
    topic: "Functions & Sequences",
    subtopic: "Ratio Test for Sequences",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Determine the limit of the sequence $a_n = \\frac{n!}{n^n}$ as $n \\to \\infty$.",
    hints: [
      "Expand $a_n = \\frac{1}{n} \\cdot \\frac{2}{n} \\cdot \\frac{3}{n} \\cdots \\frac{n}{n}$.",
      "Notice that every factor $\\frac{k}{n} \\le 1$ for $2 \\le k \\le n$.",
      "Therefore $0 < a_n \\le \\frac{1}{n}$, and apply the Squeeze Theorem (or use the Ratio Test $\\lim_{n\\to\\infty} \\frac{a_{n+1}}{a_n} = \\frac{1}{e} < 1$)."
    ],
    referenceSolution: "For all $n \\ge 1$, $0 < \\frac{n!}{n^n} = \\frac{1}{n} \\cdot \\frac{2}{n} \\cdots \\frac{n}{n} \\le \\frac{1}{n} \\cdot 1 \\cdots 1 = \\frac{1}{n}$. Since $\\lim_{n\\to\\infty} \\frac{1}{n} = 0$, by the Squeeze Theorem $\\lim_{n\\to\\infty} \\frac{n!}{n^n} = 0$.",
    rubric: "Award full credit for either the Squeeze Theorem proof or the Ratio Test (limit of ratio = 1/e < 1)."
  },
  {
    id: "math-t02-14",
    topic: "Functions & Sequences",
    subtopic: "Monotone Convergence Theorem",
    difficulty: "Hard",
    examType: "theory",
    prompt: "State the **Monotone Convergence Theorem** for real sequences and apply it to prove that the recursively defined sequence $a_1 = \\sqrt{2}$, $a_{n+1} = \\sqrt{2 + a_n}$ converges, then find its limit.",
    hints: [
      "Theorem: Every bounded, monotone sequence of real numbers converges.",
      "Use induction to prove $0 < a_n < 2$ for all $n \\ge 1$ and $a_{n+1} > a_n$ (strictly increasing).",
      "Once $L = \\lim_{n\\to\\infty} a_n$ is known to exist, pass to the limit in $a_{n+1} = \\sqrt{2 + a_n}$ to solve $L = \\sqrt{2 + L}$."
    ],
    referenceSolution: "**Monotone Convergence Theorem:** Any bounded monotone sequence in $\\mathbb{R}$ converges. **Boundedness:** $a_1 = \\sqrt{2} < 2$; if $a_m < 2$, then $a_{m+1} = \\sqrt{2 + a_m} < \\sqrt{4} = 2$. **Monotonicity:** $a_{n+1}^2 - a_n^2 = 2 + a_n - a_n^2 = (2 - a_n)(1 + a_n) > 0$ since $0 < a_n < 2$, so $a_{n+1} > a_n$. By MCT, $L = \\lim a_n$ exists with $\\sqrt{2} \\le L \\le 2$. Taking limits gives $L = \\sqrt{2 + L} \\implies L^2 - L - 2 = 0 \\implies L = 2$ (rejecting $L = -1 < 0$).",
    rubric: "Must prove BOTH boundedness and monotonicity before solving L = sqrt(2 + L) to get L = 2."
  },
  {
    id: "math-t02-15",
    topic: "Functions & Sequences",
    subtopic: "Recursive Sequences (Decreasing)",
    difficulty: "Hard",
    examType: "problem",
    prompt: "Consider the sequence $x_1 = 3$ and $x_{n+1} = \\frac{1}{2}\\left(x_n + \\frac{2}{x_n}\\right)$ for $n \\ge 1$. Show that $x_n \\ge \\sqrt{2}$ for all $n \\ge 1$, prove that $(x_n)$ is decreasing, and find $\\lim_{n \\to \\infty} x_n$.",
    hints: [
      "Apply the AM-GM inequality to $x_n > 0$ and $\\frac{2}{x_n} > 0$: $\\frac{1}{2}\\left(x_n + \\frac{2}{x_n}\\right) \\ge \\sqrt{x_n \\cdot \\frac{2}{x_n}} = \\sqrt{2}$.",
      "Compute $x_{n+1} - x_n = \\frac{2 - x_n^2}{2x_n} \\le 0$ since $x_n \\ge \\sqrt{2}$.",
      "By Monotone Convergence, $L$ exists and satisfies $L = \\frac{1}{2}(L + 2/L)$."
    ],
    referenceSolution: "Clearly $x_n > 0$ for all $n$. For $n \\ge 1$, $x_{n+1} - \\sqrt{2} = \\frac{x_n^2 - 2\\sqrt{2}x_n + 2}{2x_n} = \\frac{(x_n - \\sqrt{2})^2}{2x_n} \\ge 0$, so $x_n \\ge \\sqrt{2}$ for all $n \\ge 1$. Moreover, $x_{n+1} - x_n = \\frac{2 - x_n^2}{2x_n} \\le 0$, so $(x_n)$ is decreasing and bounded below by $\\sqrt{2}$. By MCT, $L = \\lim x_n \\ge \\sqrt{2}$ exists and solves $L = \\frac{1}{2}(L + 2/L) \\implies L^2 = 2 \\implies L = \\sqrt{2}$.",
    rubric: "Must justify lower bound sqrt(2), decreasing behavior, and limit L = sqrt(2)."
  },
  {
    id: "math-t02-16",
    topic: "Functions & Sequences",
    subtopic: "Subsequences & Bolzano-Weierstrass",
    difficulty: "Medium",
    examType: "theory",
    prompt: "State the **Bolzano-Weierstrass Theorem** and exhibit two subsequences of $a_n = (-1)^n \\frac{n}{n + 1}$ that converge to different limits, proving that $(a_n)$ diverges.",
    hints: [
      "Bolzano-Weierstrass: Every bounded sequence in $\\mathbb{R}$ admits at least one convergent subsequence.",
      "Examine the even-indexed subsequence $a_{2k}$ and the odd-indexed subsequence $a_{2k+1}$.",
      "If a sequence converges to $L$, every subsequence must also converge to $L$."
    ],
    referenceSolution: "**Bolzano-Weierstrass Theorem:** Every bounded sequence of real numbers contains a convergent subsequence. For $a_n = (-1)^n \\frac{n}{n+1}$: the even subsequence $a_{2k} = \\frac{2k}{2k+1} \\to 1$, while the odd subsequence $a_{2k+1} = -\\frac{2k+1}{2k+2} \\to -1$. Since two subsequences have distinct limits ($1 \\neq -1$), $(a_n)$ diverges.",
    rubric: "Accurate statement of Bolzano-Weierstrass plus limits +1 and -1 for even/odd subsequences."
  },
  {
    id: "math-t02-17",
    topic: "Functions & Sequences",
    subtopic: "Piecewise Functions & Image",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Let $f: \\mathbb{R} \\to \\mathbb{R}$ be defined by $$f(x) = \\begin{cases} 2x + 1 & \\text{if } x < 1 \\\\ x^2 - 2x + 4 & \\text{if } x \\ge 1 \\end{cases}$$ Find $f(0)$, $f(1)$, the image $f(\\mathbb{R})$, and all solutions to $f(x) = 3$.",
    hints: [
      "For $x < 1$, $2x + 1$ takes all values in $(-\\infty, 3)$.",
      "For $x \\ge 1$, complete the square: $x^2 - 2x + 4 = (x - 1)^2 + 3$, whose minimum on $[1, +\\infty)$ is $3$ at $x = 1$.",
      "Take the union of the images of both branches."
    ],
    referenceSolution: "$f(0) = 1$, $f(1) = 1 - 2 + 4 = 3$. For $x < 1$, $f((-\\infty, 1)) = (-\\infty, 3)$. For $x \\ge 1$, $f(x) = (x - 1)^2 + 3$ maps $[1, +\\infty)$ onto $[3, +\\infty)$. Thus $f(\\mathbb{R}) = (-\\infty, 3) \\cup [3, +\\infty) = \\mathbb{R}$. Solving $f(x) = 3$: no solution for $x < 1$ (since $2x + 1 = 3 \\implies x = 1 \\notin (-\\infty, 1)$), and for $x \\ge 1$, $(x-1)^2 + 3 = 3 \\implies x = 1$.",
    rubric: "Check f(0)=1, f(1)=3, image = R, and unique solution x=1."
  },
  {
    id: "math-t02-18",
    topic: "Functions & Sequences",
    subtopic: "Inverse Trigonometric Functions",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Find the exact value of $\\cos\\left(\\arcsin\\left(\\frac{3}{5}\\right) + \\arctan\\left(\\frac{5}{12}\\right)\\right)$ and determine the domain of $h(x) = \\arcsin(2x - 1)$.",
    hints: [
      "Let $\\alpha = \\arcsin(3/5) \\in [0, \\pi/2]$ and $\\beta = \\arctan(5/12) \\in [0, \\pi/2]$.",
      "Draw right triangles to get $\\cos\\alpha = 4/5$, $\\sin\\beta = 5/13$, and $\\cos\\beta = 12/13$.",
      "Use $\\cos(\\alpha + \\beta) = \\cos\\alpha\\cos\\beta - \\sin\\alpha\\sin\\beta$, and require $-1 \\le 2x - 1 \\le 1$ for $h(x)$."
    ],
    referenceSolution: "With $\\sin\\alpha = 3/5, \\cos\\alpha = 4/5$ and $\\sin\\beta = 5/13, \\cos\\beta = 12/13$: $\\cos(\\alpha + \\beta) = \\frac{4}{5}\\cdot\\frac{12}{13} - \\frac{3}{5}\\cdot\\frac{5}{13} = \\frac{48 - 15}{65} = \\frac{33}{65}$. For $h(x) = \\arcsin(2x - 1)$, $-1 \\le 2x - 1 \\le 1 \\iff 0 \\le x \\le 1$, so $\\text{Dom}(h) = [0, 1]$.",
    rubric: "Exact fraction 33/65 and domain [0, 1] required."
  },
  {
    id: "math-t02-19",
    topic: "Functions & Sequences",
    subtopic: "Logarithmic & Exponential Equations",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Solve the equation for $x \\in \\mathbb{R}$: $$\\log_2(x - 1) + \\log_2(x + 2) = 2$$",
    hints: [
      "First impose the domain condition: $x - 1 > 0$ and $x + 2 > 0$, so $x > 1$.",
      "Combine the logarithms: $\\log_2((x - 1)(x + 2)) = 2 \\implies (x - 1)(x + 2) = 2^2 = 4$.",
      "Solve the quadratic and discard any root not satisfying $x > 1$."
    ],
    referenceSolution: "Domain: $x > 1$. Equation becomes $(x - 1)(x + 2) = 4 \\implies x^2 + x - 6 = 0 \\implies (x + 3)(x - 2) = 0$. Since $x > 1$, we reject $x = -3$ and keep the unique solution $x = 2$.",
    rubric: "Must reject extraneous root x = -3 and keep x = 2."
  },
  {
    id: "math-t02-20",
    topic: "Functions & Sequences",
    subtopic: "Sequence Limits (Factorials & Powers)",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Evaluate the limit: $$\\lim_{n \\to \\infty} \\frac{(2n)!}{(n!)^2 \\cdot 4^n}$$",
    hints: [
      "Consider the ratio $\\frac{a_{n+1}}{a_n}$ where $a_n = \\frac{(2n)!}{(n!)^2 4^n} > 0$.",
      "Simplify $\\frac{a_{n+1}}{a_n} = \\frac{(2n + 2)(2n + 1)}{4(n + 1)^2} = \\frac{2n + 1}{2n + 2} < 1$, which shows $(a_n)$ is decreasing.",
      "Alternatively, note $\\frac{(2n)!}{(n!)^2} = \\binom{2n}{n}$ and check $\\lim_{n\\to\\infty} a_n$ via Wallis's product or bounding $\\binom{2n}{n} \\le \\frac{4^n}{\\sqrt{2n+1}}$."
    ],
    referenceSolution: "Notice $a_n = \\frac{1 \\cdot 3 \\cdot 5 \\cdots (2n - 1)}{2 \\cdot 4 \\cdot 6 \\cdots (2n)}$. Since $\\frac{2k - 1}{2k} < \\frac{2k}{2k + 1}$ for all $k \\ge 1$, we have $a_n^2 = \\prod_{k=1}^n \\left(\\frac{2k-1}{2k}\\right)^2 < \\prod_{k=1}^n \\frac{2k-1}{2k} \\cdot \\frac{2k}{2k+1} = \\frac{1}{2n + 1}$. Thus $0 < a_n < \\frac{1}{\\sqrt{2n + 1}} \\to 0$, so $\\lim_{n\\to\\infty} a_n = 0$.",
    rubric: "Final limit 0 with valid bounding argument (e.g., a_n < 1/sqrt(2n+1))."
  },
  {
    id: "math-t02-21",
    topic: "Functions & Sequences",
    subtopic: "Telescoping Sequences & Sums",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Compute the limit of the sequence of partial sums: $$S_n = \\sum_{k=1}^{n} \\frac{1}{k(k + 2)}$$",
    hints: [
      "Use partial fractions: $\\frac{1}{k(k + 2)} = \\frac{1}{2}\\left(\\frac{1}{k} - \\frac{1}{k + 2}\\right)$.",
      "Write out the first few terms to observe telescoping cancellation every two steps.",
      "Simplify $S_n = \\frac{1}{2}\\left(1 + \\frac{1}{2} - \\frac{1}{n + 1} - \\frac{1}{n + 2}\\right)$ and let $n \\to \\infty$."
    ],
    referenceSolution: "$$S_n = \\frac{1}{2}\\sum_{k=1}^n \\left(\\frac{1}{k} - \\frac{1}{k+2}\\right) = \\frac{1}{2}\\left(1 + \\frac{1}{2} - \\frac{1}{n+1} - \\frac{1}{n+2}\\right) \\xrightarrow{n\\to\\infty} \\frac{1}{2}\\left(\\frac{3}{2}\\right) = \\frac{3}{4}$$",
    rubric: "Explicit telescoping expression for S_n and final limit 3/4."
  },
  {
    id: "math-t02-22",
    topic: "Functions & Sequences",
    subtopic: "Asymptotic Hierarchy of Sequences",
    difficulty: "Easy",
    examType: "theory",
    prompt: "Order the following sequences from slowest to fastest growth as $n \\to \\infty$ (i.e., $a_n = o(b_n)$): $$n!, \\quad (\\ln n)^{10}, \\quad n^n, \\quad 3^n, \\quad n^{100}$$ Justify why $\\lim_{n \\to \\infty} \\frac{3^n}{n!} = 0$.",
    hints: [
      "Recall the standard hierarchy: logarithmic $\\ll$ polynomial $\\ll$ exponential $\\ll$ factorial $\\ll$ super-exponential ($n^n$).",
      "For $n > 6$, $\\frac{3^n}{n!} = \\frac{3}{1}\\cdot\\frac{3}{2}\\cdots\\frac{3}{6} \\cdot \\frac{3}{7}\\cdots\\frac{3}{n} \\le \\frac{3^6}{6!} \\left(\\frac{3}{7}\\right)^{n-6}$."
    ],
    referenceSolution: "Order from slowest to fastest: $(\\ln n)^{10} \\ll n^{100} \\ll 3^n \\ll n! \\ll n^n$. **Justification:** For $n > 6$, $0 < \\frac{3^n}{n!} = \\frac{3^6}{6!} \\cdot \\frac{3}{7} \\cdot \\frac{3}{8} \\cdots \\frac{3}{n} \\le \\frac{729}{720} \\left(\\frac{3}{7}\\right)^{n-6} \\to 0$ as $n \\to \\infty$.",
    rubric: "Correct ordering of all 5 sequences plus valid squeeze/ratio proof that 3^n / n! -> 0."
  },
  {
    id: "math-t02-23",
    topic: "Functions & Sequences",
    subtopic: "Cauchy Sequences",
    difficulty: "Hard",
    examType: "theory",
    prompt: "Define a **Cauchy sequence** in $\\mathbb{R}$ and prove directly from the definition (without using convergence) that $a_n = \\sum_{k=1}^{n} \\frac{1}{2^k}$ is a Cauchy sequence.",
    hints: [
      "Definition: $\\forall \\varepsilon > 0,\\; \\exists N \\in \\mathbb{N} : \\forall m, n > N,\\; |a_m - a_n| < \\varepsilon$.",
      "Assume without loss of generality $m > n > N$, so $|a_m - a_n| = \\sum_{k=n+1}^{m} \\frac{1}{2^k} < \\sum_{k=n+1}^{\\infty} \\frac{1}{2^k} = \\frac{1}{2^n}$.",
      "Choose $N$ large enough so that $\\frac{1}{2^N} < \\varepsilon$."
    ],
    referenceSolution: "**Definition:** $(a_n)$ is Cauchy if $\\forall \\varepsilon > 0,\\; \\exists N \\in \\mathbb{N} : \\forall m, n > N,\\; |a_m - a_n| < \\varepsilon$. **Proof:** For $m > n > N$, $|a_m - a_n| = \\frac{1}{2^{n+1}} + \\dots + \\frac{1}{2^m} = \\frac{1}{2^n}\\left(1 - \\frac{1}{2^{m-n}}\\right) < \\frac{1}{2^n} < \\frac{1}{2^N}$. Given $\\varepsilon > 0$, choose $N \\in \\mathbb{N}$ with $2^N > 1/\\varepsilon$; then $|a_m - a_n| < \\varepsilon$ for all $m, n > N$.",
    rubric: "Must state Cauchy definition with two indices m, n > N and bound |a_m - a_n| < 1/2^n."
  },
  {
    id: "math-t02-24",
    topic: "Functions & Sequences",
    subtopic: "Sequence Limits with Logarithms",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Compute the limit: $$\\lim_{n \\to \\infty} \\left[ n \\ln\\left(\\frac{2n + 5}{2n - 1}\\right) \\right]$$",
    hints: [
      "Bring $n$ inside the logarithm as an exponent: $\\ln\\left(\\left(\\frac{2n + 5}{2n - 1}\\right)^n\\right)$.",
      "Rewrite $\\frac{2n + 5}{2n - 1} = 1 + \\frac{6}{2n - 1}$.",
      "Evaluate the inner $e$-type limit and use continuity of $\\ln$."
    ],
    referenceSolution: "$$\\lim_{n \\to \\infty} \\ln\\left(\\left(1 + \\frac{6}{2n - 1}\\right)^n\\right) = \\ln\\left(\\lim_{n \\to \\infty} \\left[\\left(1 + \\frac{6}{2n - 1}\\right)^{\\frac{2n - 1}{6}}\\right]^{\\frac{6n}{2n - 1}}\\right) = \\ln(e^3) = 3$$",
    rubric: "Final answer 3 with clear reduction to ln(e^3)."
  },
  {
    id: "math-t02-25",
    topic: "Functions & Sequences",
    subtopic: "Monotonicity of Functions",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Using the definition of monotonicity (without derivatives), prove that $f(x) = \\frac{2x - 1}{x + 3}$ is strictly increasing on $(-3, +\\infty)$.",
    hints: [
      "Take any $x_1, x_2 \\in (-3, +\\infty)$ with $x_1 < x_2$.",
      "Compute $f(x_2) - f(x_1) = \\frac{2x_2 - 1}{x_2 + 3} - \\frac{2x_1 - 1}{x_1 + 3}$ over a common denominator.",
      "Check the signs of the numerator $7(x_2 - x_1)$ and denominator $(x_2 + 3)(x_1 + 3)$."
    ],
    referenceSolution: "Let $-3 < x_1 < x_2$. Then $$f(x_2) - f(x_1) = \\frac{(2x_2 - 1)(x_1 + 3) - (2x_1 - 1)(x_2 + 3)}{(x_2 + 3)(x_1 + 3)} = \\frac{7(x_2 - x_1)}{(x_2 + 3)(x_1 + 3)}$$ Since $x_2 - x_1 > 0$, $x_1 + 3 > 0$, and $x_2 + 3 > 0$, we have $f(x_2) > f(x_1)$, so $f$ is strictly increasing on $(-3, +\\infty)$.",
    rubric: "Must use algebraic difference f(x_2) - f(x_1) > 0 rather than derivatives."
  },
  {
    id: "math-t02-26",
    topic: "Functions & Sequences",
    subtopic: "Hyperbolic Functions",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Recall $\\cosh(x) = \\frac{e^x + e^{-x}}{2}$ and $\\sinh(x) = \\frac{e^x - e^{-x}}{2}$. Prove the identity $\\cosh^2(x) - \\sinh^2(x) = 1$ and solve $\\cosh(x) = \\frac{5}{4}$ for $x \\in \\mathbb{R}$.",
    hints: [
      "Expand $\\left(\\frac{e^x + e^{-x}}{2}\\right)^2 - \\left(\\frac{e^x - e^{-x}}{2}\\right)^2$.",
      "To solve $\\frac{e^x + e^{-x}}{2} = \\frac{5}{4}$, set $t = e^x > 0$ to obtain $2t^2 - 5t + 2 = 0$.",
      "Solve for $t$ and take $x = \\ln t$."
    ],
    referenceSolution: "1) $\\cosh^2(x) - \\sinh^2(x) = \\frac{e^{2x} + 2 + e^{-2x}}{4} - \\frac{e^{2x} - 2 + e^{-2x}}{4} = \\frac{4}{4} = 1$. 2) Setting $t = e^x$: $\\frac{t + t^{-1}}{2} = \\frac{5}{4} \\implies 2t^2 - 5t + 2 = 0 \\implies (2t - 1)(t - 2) = 0 \\implies t \\in \\{\\frac{1}{2}, 2\\}$, so $x = \\pm\\ln 2$.",
    rubric: "Both the identity proof and both solutions x = +ln 2 and x = -ln 2 are required."
  },
  {
    id: "math-t02-27",
    topic: "Functions & Sequences",
    subtopic: "Cesàro Mean Theorem",
    difficulty: "Hard",
    examType: "problem",
    prompt: "Suppose $\\lim_{n \\to \\infty} a_n = L \\in \\mathbb{R}$. Use **Cesàro's Mean Theorem** ($\\lim_{n \\to \\infty} \\frac{a_1 + a_2 + \\dots + a_n}{n} = L$) to evaluate: $$\\lim_{n \\to \\infty} \\frac{1 + \\sqrt{2} + \\sqrt[3]{3} + \\dots + \\sqrt[n]{n}}{n}$$",
    hints: [
      "Identify $a_k = k^{1/k}$ for $k \\ge 1$.",
      "Recall that $\\lim_{k \\to \\infty} k^{1/k} = \\lim_{k \\to \\infty} e^{\\frac{\\ln k}{k}} = e^0 = 1$.",
      "Apply Cesàro's Mean Theorem directly to $(a_k)$."
    ],
    referenceSolution: "Let $a_k = k^{1/k}$. Since $\\lim_{k \\to \\infty} \\frac{\\ln k}{k} = 0$, by continuity of the exponential function we have $\\lim_{k \\to \\infty} a_k = e^0 = 1$. By Cesàro's Mean Theorem, the arithmetic means $\\frac{1}{n}\\sum_{k=1}^n k^{1/k}$ converge to the same limit, namely $1$.",
    rubric: "Must establish lim k^(1/k) = 1 and invoke Cesaro's theorem to conclude 1."
  },
  {
    id: "math-t02-28",
    topic: "Functions & Sequences",
    subtopic: "Geometric & Algebraic Sequences",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Evaluate the limit: $$\\lim_{n \\to \\infty} \\frac{1 + 2 + 3 + \\dots + n}{n^2 + 3n + 1}$$",
    hints: [
      "Replace the numerator with Gauss's summation formula $\\sum_{k=1}^n k = \\frac{n(n + 1)}{2}$.",
      "Divide numerator and denominator by $n^2$."
    ],
    referenceSolution: "$$\\lim_{n \\to \\infty} \\frac{\\frac{n(n + 1)}{2}}{n^2 + 3n + 1} = \\lim_{n \\to \\infty} \\frac{n^2 + n}{2n^2 + 6n + 2} = \\frac{1}{2}$$",
    rubric: "Final answer 1/2."
  },
  {
    id: "math-t02-29",
    topic: "Functions & Sequences",
    subtopic: "Fixed-Point Iteration & Contraction",
    difficulty: "Hard",
    examType: "problem",
    prompt: "Consider the sequence $a_1 = 0$ and $a_{n+1} = \\frac{1}{4}\\cos(a_n) + 1$ for $n \\ge 1$. Prove that $|a_{n+1} - a_n| \\le \\frac{1}{4}|a_n - a_{n-1}|$ for all $n \\ge 2$, deduce that $(a_n)$ converges, and show its limit $L$ satisfies $L \\in \\left[\\frac{3}{4}, \\frac{5}{4}\\right]$.",
    hints: [
      "By the Mean Value Theorem applied to $\\cos(x)$, $|\\cos(x) - \\cos(y)| \\le |x - y|$ for all $x, y \\in \\mathbb{R}$.",
      "Iterate the contraction bound: $|a_{n+1} - a_n| \\le \\left(\\frac{1}{4}\\right)^{n-1} |a_2 - a_1|$, which implies $(a_n)$ is Cauchy.",
      "Since $-1 \\le \\cos(a_n) \\le 1$, we have $\\frac{3}{4} \\le a_{n+1} \\le \\frac{5}{4}$ for all $n \\ge 1$."
    ],
    referenceSolution: "By MVT, $|a_{n+1} - a_n| = \\frac{1}{4}|\\cos(a_n) - \\cos(a_{n-1})| \\le \\frac{1}{4}|a_n - a_{n-1}|$. Inductively, $|a_{n+1} - a_n| \\le 4^{-(n-1)}|a_2 - a_1|$. For $m > n$, $|a_m - a_n| \\le \\sum_{k=n}^{m-1} 4^{-(k-1)}|a_2 - a_1| \\to 0$, so $(a_n)$ is Cauchy and converges to $L \\in \\mathbb{R}$. Since $-1 \\le \\cos(a_n) \\le 1$, $\\frac{3}{4} \\le a_{n+1} \\le \\frac{5}{4}$, hence $L \\in [\\frac{3}{4}, \\frac{5}{4}]$.",
    rubric: "Must justify the 1/4 Lipschitz contraction, Cauchy convergence, and interval [3/4, 5/4]."
  },
  {
    id: "math-t02-30",
    topic: "Functions & Sequences",
    subtopic: "Limit of Sequences with Trigonometric Functions",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Compute the limit: $$\\lim_{n \\to \\infty} \\left[ n^2 \\left(1 - \\cos\\left(\\frac{3}{n}\\right)\\right) \\right]$$",
    hints: [
      "Use the half-angle identity $1 - \\cos(\\theta) = 2\\sin^2(\\theta/2)$ with $\\theta = \\frac{3}{n}$.",
      "Rewrite $n^2 \\cdot 2\\sin^2\\left(\\frac{3}{2n}\\right) = 2 \\cdot \\frac{9}{4} \\left(\\frac{\\sin(3/(2n))}{3/(2n)}\\right)^2$.",
      "Apply $\\lim_{u \\to 0} \\frac{\\sin u}{u} = 1$."
    ],
    referenceSolution: "$$\\lim_{n \\to \\infty} n^2 \\cdot 2\\sin^2\\left(\\frac{3}{2n}\\right) = \\lim_{n \\to \\infty} \\frac{9}{2} \\left(\\frac{\\sin\\left(\\frac{3}{2n}\\right)}{\\frac{3}{2n}}\\right)^2 = \\frac{9}{2} \\cdot 1^2 = \\frac{9}{2}$$",
    rubric: "Final answer 9/2 with valid trigonometric limit reduction."
  },
  // =========================================================================
  // TOPIC 3: Limits & Continuity (Single Variable) (30 Problems)
  // =========================================================================
  {
    id: "math-t03-01",
    topic: "Limits & Continuity (Single Variable)",
    subtopic: "Formal Definition of Function Limit",
    difficulty: "Easy",
    examType: "theory",
    prompt: "State the formal $\\varepsilon$-$\\delta$ definition of $\\lim_{x \\to x_0} f(x) = L$, and use it directly to prove that $\\lim_{x \\to 2} (4x - 7) = 1$.",
    hints: [
      "Definition: $\\forall \\varepsilon > 0,\\; \\exists \\delta > 0 : \\forall x \\in D,\\; (0 < |x - x_0| < \\delta \\implies |f(x) - L| < \\varepsilon)$.",
      "Simplify $|(4x - 7) - 1| = |4x - 8| = 4|x - 2|$.",
      "Choose $\\delta = \\frac{\\varepsilon}{4}$ so that $0 < |x - 2| < \\delta \\implies 4|x - 2| < \\varepsilon$."
    ],
    referenceSolution: "**Definition:** $\\forall \\varepsilon > 0,\\; \\exists \\delta > 0 : \\forall x \\in D,\\; 0 < |x - x_0| < \\delta \\implies |f(x) - L| < \\varepsilon$. **Proof:** Given $\\varepsilon > 0$, choose $\\delta = \\frac{\\varepsilon}{4} > 0$. Whenever $0 < |x - 2| < \\delta$, we have $|(4x - 7) - 1| = 4|x - 2| < 4 \\cdot \\frac{\\varepsilon}{4} = \\varepsilon$.",
    rubric: "Must state the epsilon-delta definition accurately and exhibit delta = epsilon / 4."
  },
  {
    id: "math-t03-02",
    topic: "Limits & Continuity (Single Variable)",
    subtopic: "Epsilon-Delta Proof (Nonlinear)",
    difficulty: "Medium",
    examType: "theory",
    prompt: "Prove directly from the $\\varepsilon$-$\\delta$ definition that $\\lim_{x \\to 3} x^2 = 9$.",
    hints: [
      "Factor $|x^2 - 9| = |x + 3| \\cdot |x - 3|$.",
      "First restrict $\\delta \\le 1$ so that $|x - 3| < 1 \\implies 2 < x < 4 \\implies |x + 3| < 7$.",
      "Then $|x^2 - 9| < 7|x - 3| < \\varepsilon$ holds by choosing $\\delta = \\min\\left(1, \\frac{\\varepsilon}{7}\\right)$."
    ],
    referenceSolution: "Given $\\varepsilon > 0$, set $\\delta = \\min\\left(1, \\frac{\\varepsilon}{7}\\right)$. If $0 < |x - 3| < \\delta$, then $|x - 3| < 1 \\implies 2 < x < 4 \\implies 5 < x + 3 < 7$, so $|x + 3| < 7$. Therefore, $|x^2 - 9| = |x + 3||x - 3| < 7 \\cdot \\frac{\\varepsilon}{7} = \\varepsilon$.",
    rubric: "Must bound |x + 3| using an initial delta cap (such as delta <= 1) and choose delta = min(1, epsilon/7)."
  },
  {
    id: "math-t03-03",
    topic: "Limits & Continuity (Single Variable)",
    subtopic: "Rational Limits (0/0 Indeterminate Form)",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Evaluate the limit: $$\\lim_{x \\to 2} \\frac{x^3 - 8}{x^2 - 5x + 6}$$",
    hints: [
      "Verify that direct substitution yields $\\frac{0}{0}$.",
      "Factor the numerator as a difference of cubes: $x^3 - 8 = (x - 2)(x^2 + 2x + 4)$.",
      "Factor the denominator $x^2 - 5x + 6 = (x - 2)(x - 3)$ and cancel $(x - 2)$."
    ],
    referenceSolution: "$$\\lim_{x \\to 2} \\frac{(x - 2)(x^2 + 2x + 4)}{(x - 2)(x - 3)} = \\lim_{x \\to 2} \\frac{x^2 + 2x + 4}{x - 3} = \\frac{4 + 4 + 4}{2 - 3} = -12$$",
    rubric: "Final answer -12 obtained by factoring and canceling (x - 2)."
  },
  {
    id: "math-t03-04",
    topic: "Limits & Continuity (Single Variable)",
    subtopic: "Limits at Infinity with Radicals",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Compute the limit as $x \\to -\\infty$: $$\\lim_{x \\to -\\infty} \\frac{\\sqrt{4x^2 + 3x}}{2x - 1}$$",
    hints: [
      "Factor $x^2$ out of the square root: $\\sqrt{x^2(4 + 3/x)} = |x|\\sqrt{4 + 3/x}$.",
      "Since $x \\to -\\infty$, we have $x < 0$, so $|x| = -x$.",
      "Cancel $x$ from numerator and denominator before taking $x \\to -\\infty$."
    ],
    referenceSolution: "For $x < 0$, $\\sqrt{4x^2 + 3x} = |x|\\sqrt{4 + \\frac{3}{x}} = -x\\sqrt{4 + \\frac{3}{x}}$. Dividing numerator and denominator by $x$: $$\\lim_{x \\to -\\infty} \\frac{-x\\sqrt{4 + 3/x}}{x(2 - 1/x)} = \\frac{-\\sqrt{4}}{2} = -1$$",
    rubric: "Must use |x| = -x for x < 0 to obtain -1 (not +1)."
  },
  {
    id: "math-t03-05",
    topic: "Limits & Continuity (Single Variable)",
    subtopic: "Double Conjugate Rationalization",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Evaluate the limit: $$\\lim_{x \\to 4} \\frac{\\sqrt{2x + 1} - 3}{\\sqrt{x} - 2}$$",
    hints: [
      "Multiply numerator and denominator by both conjugates: $(\\sqrt{2x + 1} + 3)$ and $(\\sqrt{x} + 2)$.",
      "Simplify $(\\sqrt{2x + 1} - 3)(\\sqrt{2x + 1} + 3) = 2x - 8 = 2(x - 4)$.",
      "Simplify $(\\sqrt{x} - 2)(\\sqrt{x} + 2) = x - 4$ and cancel $(x - 4)$."
    ],
    referenceSolution: "$$\\lim_{x \\to 4} \\frac{(2x + 1 - 9)(\\sqrt{x} + 2)}{(x - 4)(\\sqrt{2x + 1} + 3)} = \\lim_{x \\to 4} \\frac{2(x - 4)(\\sqrt{x} + 2)}{(x - 4)(\\sqrt{2x + 1} + 3)} = \\frac{2(2 + 2)}{3 + 3} = \\frac{8}{6} = \\frac{4}{3}$$",
    rubric: "Final value 4/3 with clear algebraic simplification."
  },
  {
    id: "math-t03-06",
    topic: "Limits & Continuity (Single Variable)",
    subtopic: "Fundamental Trigonometric Limits",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Evaluate the limit: $$\\lim_{x \\to 0} \\frac{\\sin(5x)}{\\tan(3x)}$$",
    hints: [
      "Rewrite $\\tan(3x) = \\frac{\\sin(3x)}{\\cos(3x)}$.",
      "Multiply and divide by $5x$ and $3x$ to use $\\lim_{u \\to 0} \\frac{\\sin u}{u} = 1$."
    ],
    referenceSolution: "$$\\lim_{x \\to 0} \\frac{\\sin(5x)}{5x} \\cdot \\frac{3x}{\\sin(3x)} \\cdot \\frac{5}{3} \\cos(3x) = 1 \\cdot 1 \\cdot \\frac{5}{3} \\cdot 1 = \\frac{5}{3}$$",
    rubric: "Final answer 5/3."
  },
  {
    id: "math-t03-07",
    topic: "Limits & Continuity (Single Variable)",
    subtopic: "Trigonometric Limits (Cosine Identity)",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Compute the limit: $$\\lim_{x \\to 0} \\frac{1 - \\cos(4x)}{x \\sin(2x)}$$",
    hints: [
      "Use the half-angle formula $1 - \\cos(4x) = 2\\sin^2(2x)$ (or multiply by $1 + \\cos(4x)$).",
      "Cancel one factor of $\\sin(2x)$ between numerator and denominator.",
      "Apply $\\lim_{x \\to 0} \\frac{\\sin(2x)}{2x} = 1$."
    ],
    referenceSolution: "$$\\lim_{x \\to 0} \\frac{2\\sin^2(2x)}{x \\sin(2x)} = \\lim_{x \\to 0} \\frac{2\\sin(2x)}{x} = \\lim_{x \\to 0} 4 \\cdot \\frac{\\sin(2x)}{2x} = 4$$",
    rubric: "Final value 4 with valid trigonometric identity reduction."
  },
  {
    id: "math-t03-08",
    topic: "Limits & Continuity (Single Variable)",
    subtopic: "Trigonometric Limits via Substitution",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Evaluate the limit by substituting $t = x - \\frac{\\pi}{2}$: $$\\lim_{x \\to \\pi/2} \\frac{\\cos x}{x - \\pi/2}$$",
    hints: [
      "Set $t = x - \\frac{\\pi}{2}$, so $x = t + \\frac{\\pi}{2}$ and $t \\to 0$ as $x \\to \\frac{\\pi}{2}$.",
      "Use the co-function identity $\\cos\\left(t + \\frac{\\pi}{2}\\right) = -\\sin t$."
    ],
    referenceSolution: "Let $t = x - \\frac{\\pi}{2}$. As $x \\to \\frac{\\pi}{2}$, $t \\to 0$ and $\\cos\\left(t + \\frac{\\pi}{2}\\right) = -\\sin t$. Hence $$\\lim_{t \\to 0} \\frac{-\\sin t}{t} = -1$$",
    rubric: "Final answer -1 with explicit shift t = x - pi/2."
  },
  {
    id: "math-t03-09",
    topic: "Limits & Continuity (Single Variable)",
    subtopic: "Exponential & Logarithmic Notable Limits",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Compute the limit: $$\\lim_{x \\to 0} \\frac{e^{3x} - 1}{\\ln(1 + 5x)}$$",
    hints: [
      "Recall $\\lim_{u \\to 0} \\frac{e^u - 1}{u} = 1$ and $\\lim_{v \\to 0} \\frac{\\ln(1 + v)}{v} = 1$.",
      "Divide numerator and denominator by $x$, then adjust constants $3$ and $5$."
    ],
    referenceSolution: "$$\\lim_{x \\to 0} \\frac{\\frac{e^{3x} - 1}{3x} \\cdot 3}{\\frac{\\ln(1 + 5x)}{5x} \\cdot 5} = \\frac{1 \\cdot 3}{1 \\cdot 5} = \\frac{3}{5}$$",
    rubric: "Final answer 3/5."
  },
  {
    id: "math-t03-10",
    topic: "Limits & Continuity (Single Variable)",
    subtopic: "The Number e (1^infinity Form)",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Evaluate the limit: $$\\lim_{x \\to +\\infty} \\left(\\frac{x^2 + 3x}{x^2 - x}\\right)^{2x}$$",
    hints: [
      "Divide numerator and denominator by $x$ (valid for $x > 0$): $\\frac{x + 3}{x - 1} = 1 + \\frac{4}{x - 1}$.",
      "Write $\\left(1 + \\frac{4}{x - 1}\\right)^{2x} = \\left[\\left(1 + \\frac{4}{x - 1}\\right)^{\\frac{x - 1}{4}}\\right]^{\\frac{8x}{x - 1}}$."
    ],
    referenceSolution: "$$\\lim_{x \\to +\\infty} \\left(1 + \\frac{4}{x - 1}\\right)^{2x} = \\lim_{x \\to +\\infty} \\left[\\left(1 + \\frac{4}{x - 1}\\right)^{\\frac{x - 1}{4}}\\right]^{\\frac{8x}{x - 1}} = e^8$$",
    rubric: "Final answer e^8 with clear algebraic reduction."
  },
  {
    id: "math-t03-11",
    topic: "Limits & Continuity (Single Variable)",
    subtopic: "Exponential Rewrite f(x)^g(x)",
    difficulty: "Hard",
    examType: "problem",
    prompt: "Compute the limit: $$\\lim_{x \\to 0} (\\cos x)^{1/x^2}$$",
    hints: [
      "Rewrite $(\\cos x)^{1/x^2} = \\exp\\left(\\frac{\\ln(\\cos x)}{x^2}\\right)$.",
      "Write $\\ln(\\cos x) = \\ln(1 + (\\cos x - 1))$ and use $\\lim_{u \\to 0} \\frac{\\ln(1 + u)}{u} = 1$ with $u = \\cos x - 1$.",
      "Use $\\lim_{x \\to 0} \\frac{\\cos x - 1}{x^2} = -\\frac{1}{2}$."
    ],
    referenceSolution: "$$\\lim_{x \\to 0} \\frac{\\ln(1 + (\\cos x - 1))}{\\cos x - 1} \\cdot \\frac{\\cos x - 1}{x^2} = 1 \\cdot \\left(-\\frac{1}{2}\\right) = -\\frac{1}{2}$$ By continuity of $\\exp$, the limit is $e^{-1/2} = \\frac{1}{\\sqrt{e}}$.",
    rubric: "Final answer e^(-1/2) (or 1/sqrt(e))."
  },
  {
    id: "math-t03-12",
    topic: "Limits & Continuity (Single Variable)",
    subtopic: "Logarithmic Growth vs Power Functions",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Evaluate the one-sided limit: $$\\lim_{x \\to 0^+} x^2 \\ln x$$",
    hints: [
      "Substitute $x = e^{-t}$ so that as $x \\to 0^+$, $t \\to +\\infty$.",
      "The expression becomes $-t e^{-2t} = -\\frac{t}{e^{2t}}$."
    ],
    referenceSolution: "Setting $x = e^{-t}$ ($t \\to +\\infty$ as $x \\to 0^+$): $$\\lim_{t \\to +\\infty} e^{-2t} (-t) = -\\lim_{t \\to +\\infty} \\frac{t}{e^{2t}} = 0$$",
    rubric: "Final answer 0 justified via substitution or L'Hopital's Rule."
  },
  {
    id: "math-t03-13",
    topic: "Limits & Continuity (Single Variable)",
    subtopic: "Squeeze Theorem for Functions",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Use the **Squeeze Theorem** to prove that $\\lim_{x \\to 0} x^2 \\cos\\left(\\frac{1}{x^3}\\right) = 0$.",
    hints: [
      "For all $x \\neq 0$, $-1 \\le \\cos\\left(\\frac{1}{x^3}\\right) \\le 1$.",
      "Multiply through by $x^2 \\ge 0$ to obtain $-x^2 \\le x^2 \\cos\\left(\\frac{1}{x^3}\\right) \\le x^2$."
    ],
    referenceSolution: "For all $x \\neq 0$, $-1 \\le \\cos(1/x^3) \\le 1$. Multiplying by $x^2 > 0$ gives $-x^2 \\le x^2 \\cos(1/x^3) \\le x^2$. Since $\\lim_{x \\to 0} (-x^2) = \\lim_{x \\to 0} x^2 = 0$, the Squeeze Theorem implies $\\lim_{x \\to 0} x^2 \\cos(1/x^3) = 0$.",
    rubric: "Must explicitly state the two-sided inequality -x^2 <= f(x) <= x^2 and invoke Squeeze Theorem."
  },
  {
    id: "math-t03-14",
    topic: "Limits & Continuity (Single Variable)",
    subtopic: "One-Sided Limits & Vertical Asymptotes",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Compute the one-sided limits of $f(x) = \\frac{x + 2}{x^2 - 9}$ as $x \\to 3^-$ and $x \\to 3^+$, and state the equation of the vertical asymptote at $x = 3$.",
    hints: [
      "Factor the denominator as $(x - 3)(x + 3)$.",
      "As $x \\to 3$, the numerator approaches $5 > 0$ and $(x + 3) \\to 6 > 0$, while $(x - 3)$ is negative for $x < 3$ and positive for $x > 3$."
    ],
    referenceSolution: "For $x \\to 3^-$, $x - 3 \\to 0^-$ while $\\frac{x+2}{x+3} \\to \\frac{5}{6} > 0$, so $\\lim_{x \\to 3^-} f(x) = -\\infty$. For $x \\to 3^+$, $x - 3 \\to 0^+$, so $\\lim_{x \\to 3^+} f(x) = +\\infty$. Thus $x = 3$ is a vertical asymptote.",
    rubric: "Must obtain -infinity from the left, +infinity from the right, and vertical asymptote x = 3."
  },
  {
    id: "math-t03-15",
    topic: "Limits & Continuity (Single Variable)",
    subtopic: "Horizontal & Oblique Asymptotes",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Find all vertical, horizontal, and oblique (slant) asymptotes of the rational function: $$f(x) = \\frac{2x^2 - 3x + 4}{x - 1}$$",
    hints: [
      "Check the root of the denominator $x = 1$ for a vertical asymptote.",
      "Since $\\deg(\\text{num}) = \\deg(\\text{den}) + 1$, there is no horizontal asymptote, but there is an oblique asymptote $y = mx + q$.",
      "Perform polynomial long division of $2x^2 - 3x + 4$ by $x - 1$ (or compute $m = \\lim_{x\\to\\pm\\infty} f(x)/x$ and $q = \\lim_{x\\to\\pm\\infty} (f(x) - mx)$)."
    ],
    referenceSolution: "1) **Vertical asymptote:** $\\lim_{x \\to 1^\\pm} f(x) = \\pm\\infty$, so $x = 1$. 2) **Horizontal asymptote:** None, since $\\lim_{x\\to\\pm\\infty} f(x) = \\pm\\infty$. 3) **Oblique asymptote:** Polynomial division gives $f(x) = 2x - 1 + \\frac{3}{x - 1}$. Since $\\lim_{x\\to\\pm\\infty} \\frac{3}{x - 1} = 0$, the oblique asymptote is $y = 2x - 1$.",
    rubric: "Vertical asymptote x = 1, no horizontal asymptote, and oblique asymptote y = 2x - 1."
  },
  {
    id: "math-t03-16",
    topic: "Limits & Continuity (Single Variable)",
    subtopic: "Asymptotes of Irrational Functions",
    difficulty: "Hard",
    examType: "problem",
    prompt: "Find the oblique asymptotes of $f(x) = \\sqrt{x^2 + 4x + 1}$ as $x \\to +\\infty$ and as $x \\to -\\infty$.",
    hints: [
      "Complete the square inside the radical: $\\sqrt{(x + 2)^2 - 3}$.",
      "For $x \\to +\\infty$, $m = \\lim_{x\\to+\\infty} \\frac{f(x)}{x} = 1$ and $q = \\lim_{x\\to+\\infty} (\\sqrt{x^2 + 4x + 1} - x)$.",
      "For $x \\to -\\infty$, remember $\\sqrt{x^2} = -x$, so $m = -1$ and $q = \\lim_{x\\to-\\infty} (\\sqrt{x^2 + 4x + 1} + x)$."
    ],
    referenceSolution: "**As $x \\to +\\infty$:** $m_+ = \\lim_{x\\to+\\infty} \\frac{\\sqrt{x^2+4x+1}}{x} = 1$, and $q_+ = \\lim_{x\\to+\\infty} \\frac{4x + 1}{\\sqrt{x^2+4x+1} + x} = 2$, giving $y = x + 2$. **As $x \\to -\\infty$:** $m_- = \\lim_{x\\to-\\infty} \\frac{-x\\sqrt{1 + 4/x + 1/x^2}}{x} = -1$, and $q_- = \\lim_{x\\to-\\infty} \\frac{4x + 1}{\\sqrt{x^2+4x+1} - x} = \\frac{4}{-2} = -2$, giving $y = -x - 2$.",
    rubric: "Both distinct oblique asymptotes y = x + 2 (as x -> +inf) and y = -x - 2 (as x -> -inf) required."
  },
  {
    id: "math-t03-17",
    topic: "Limits & Continuity (Single Variable)",
    subtopic: "Continuity & Types of Discontinuities",
    difficulty: "Easy",
    examType: "theory",
    prompt: "Define what it means for a function $f: D \\to \\mathbb{R}$ to be **continuous at an interior point** $x_0 \\in D$, and classify the three types of discontinuities (removable, jump, and essential/second kind).",
    hints: [
      "Continuity requires $x_0 \\in D$, $\\lim_{x \\to x_0} f(x)$ exists finitely, and equals $f(x_0)$.",
      "Distinguish cases where left/right limits exist and are equal vs unequal vs infinite/non-existent."
    ],
    referenceSolution: "$f$ is **continuous at $x_0 \\in D$** if $\\lim_{x \\to x_0} f(x) = f(x_0)$. **Discontinuities:** (1) **Removable:** $\\lim_{x \\to x_0} f(x) = L \\in \\mathbb{R}$ exists finitely, but $L \\neq f(x_0)$ (or $x_0 \\notin D$). (2) **Jump (First Kind):** Both one-sided limits $\\lim_{x\\to x_0^-} f(x)$ and $\\lim_{x\\to x_0^+} f(x)$ exist finitely, but are unequal. (3) **Essential (Second Kind):** At least one one-sided limit is $\\pm\\infty$ or does not exist.",
    rubric: "Must state the continuity condition and accurately distinguish all three discontinuity types."
  },
  {
    id: "math-t03-18",
    topic: "Limits & Continuity (Single Variable)",
    subtopic: "Piecewise Continuity (Single Parameter)",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Determine the value of $k \\in \\mathbb{R}$ such that the function below is continuous on $\\mathbb{R}$: $$f(x) = \\begin{cases} \\dfrac{\\sin(3x)}{x} + k & \\text{if } x < 0 \\\\[6pt] e^{2x} + 4 & \\text{if } x \\ge 0 \\end{cases}$$",
    hints: [
      "For $x < 0$ and $x > 0$, $f$ is composed of elementary continuous functions.",
      "Compute $\\lim_{x \\to 0^-} f(x) = 3 + k$ and $f(0) = \\lim_{x \\to 0^+} f(x) = 5$, then equate them."
    ],
    referenceSolution: "We have $\\lim_{x \\to 0^-} f(x) = \\lim_{x \\to 0^-} \\left(\\frac{\\sin(3x)}{x} + k\\right) = 3 + k$, and $\\lim_{x \\to 0^+} f(x) = f(0) = e^0 + 4 = 5$. Setting $3 + k = 5$ gives $k = 2$.",
    rubric: "Final value k = 2."
  },
  {
    id: "math-t03-19",
    topic: "Limits & Continuity (Single Variable)",
    subtopic: "Piecewise Continuity (Two Parameters)",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Find all real values of $a$ and $b$ that make $f$ continuous everywhere on $\\mathbb{R}$: $$f(x) = \\begin{cases} x + 2a & \\text{if } x < -1 \\\\ ax^2 + b & \\text{if } -1 \\le x \\le 2 \\\\ 3x - b & \\text{if } x > 2 \\end{cases}$$",
    hints: [
      "Impose continuity at $x = -1$: $\\lim_{x \\to -1^-} f(x) = f(-1) \\implies -1 + 2a = a + b$.",
      "Impose continuity at $x = 2$: $f(2) = \\lim_{x \\to 2^+} f(x) \\implies 4a + b = 6 - b$.",
      "Solve the resulting $2 \\times 2$ linear system for $a$ and $b$."
    ],
    referenceSolution: "Continuity at $x = -1$: $-1 + 2a = a + b \\implies a - b = 1$. Continuity at $x = 2$: $4a + b = 6 - b \\implies 4a + 2b = 6 \\implies 2a + b = 3$. Adding the two equations gives $3a = 4 \\implies a = \\frac{4}{3}$, and $b = a - 1 = \\frac{1}{3}$.",
    rubric: "Both a = 4/3 and b = 1/3 required."
  },
  {
    id: "math-t03-20",
    topic: "Limits & Continuity (Single Variable)",
    subtopic: "Classifying Discontinuities",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Find all points of discontinuity of $f(x) = \\frac{|x - 2|}{x^2 - 4}$ and classify each one.",
    hints: [
      "Factor the denominator: $x^2 - 4 = (x - 2)(x + 2)$, so the domain is $\\mathbb{R} \\setminus \\{-2, 2\\}$.",
      "At $x = 2$, compute the left-hand limit ($x < 2 \\implies |x - 2| = -(x - 2)$) and right-hand limit ($x > 2 \\implies |x - 2| = x - 2$).",
      "At $x = -2$, evaluate the one-sided limits."
    ],
    referenceSolution: "The domain is $\\mathbb{R} \\setminus \\{-2, 2\\}$. At $x = 2$: $\\lim_{x \\to 2^-} \\frac{-(x - 2)}{(x - 2)(x + 2)} = -\\frac{1}{4}$ and $\\lim_{x \\to 2^+} \\frac{x - 2}{(x - 2)(x + 2)} = +\\frac{1}{4}$, so $x = 2$ is a **jump discontinuity**. At $x = -2$: $\\lim_{x \\to -2^\\pm} f(x) = \\mp\\infty$, so $x = -2$ is an **essential (infinite) discontinuity**.",
    rubric: "Must classify x = 2 as a jump discontinuity (limits -1/4 and +1/4) and x = -2 as an essential/infinite discontinuity."
  },
  {
    id: "math-t03-21",
    topic: "Limits & Continuity (Single Variable)",
    subtopic: "Intermediate Value & Bolzano's Theorem",
    difficulty: "Medium",
    examType: "theory",
    prompt: "State **Bolzano's Theorem (Zeroes Theorem)** and prove that the equation $x^3 + 3x - 2 = 0$ admits a **unique** real solution in $(0, 1)$.",
    hints: [
      "Bolzano's Theorem: If $f$ is continuous on $[a, b]$ and $f(a) \\cdot f(b) < 0$, then $\\exists c \\in (a, b)$ with $f(c) = 0$.",
      "Let $f(x) = x^3 + 3x - 2$. Check $f(0) = -2 < 0$ and $f(1) = 2 > 0$.",
      "For uniqueness, show $f$ is strictly increasing ($f'(x) = 3x^2 + 3 > 0$)."
    ],
    referenceSolution: "**Bolzano's Theorem:** If $f \\in C([a, b])$ and $f(a)f(b) < 0$, there exists $c \\in (a, b)$ such that $f(c) = 0$. **Proof:** Let $f(x) = x^3 + 3x - 2$, which is continuous on $[0, 1]$. Since $f(0) = -2 < 0$ and $f(1) = 2 > 0$, Bolzano's Theorem guarantees at least one root $c \\in (0, 1)$. Moreover, $f'(x) = 3x^2 + 3 > 0$ for all $x \\in \\mathbb{R}$, so $f$ is strictly increasing and the root is unique.",
    rubric: "Must prove BOTH existence (continuity + opposite signs at 0 and 1) and uniqueness (strict monotonicity)."
  },
  {
    id: "math-t03-22",
    topic: "Limits & Continuity (Single Variable)",
    subtopic: "Fixed Point Theorem via IVT",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Let $f: [0, 1] \\to [0, 1]$ be a continuous function. Prove that there exists at least one point $c \\in [0, 1]$ such that $f(c) = c$.",
    hints: [
      "Define the auxiliary function $g(x) = f(x) - x$ on $[0, 1]$.",
      "Notice $g$ is continuous on $[0, 1]$ and evaluate $g(0) = f(0) \\ge 0$ and $g(1) = f(1) - 1 \\le 0$.",
      "Handle the endpoint cases $g(0) = 0$ or $g(1) = 0$, and apply Bolzano's Theorem otherwise."
    ],
    referenceSolution: "Consider $g(x) = f(x) - x$, which is continuous on $[0, 1]$. Since $f([0, 1]) \\subseteq [0, 1]$, we have $g(0) = f(0) - 0 \\ge 0$ and $g(1) = f(1) - 1 \\le 0$. If $g(0) = 0$ or $g(1) = 0$, then $c = 0$ or $c = 1$ is a fixed point. Otherwise $g(0) > 0 > g(1)$, so by Bolzano's Theorem there exists $c \\in (0, 1)$ with $g(c) = 0$, i.e., $f(c) = c$.",
    rubric: "Must define g(x) = f(x) - x, check signs at 0 and 1 (including equality cases), and invoke IVT/Bolzano."
  },
  {
    id: "math-t03-23",
    topic: "Limits & Continuity (Single Variable)",
    subtopic: "Weierstrass Extreme Value Theorem",
    difficulty: "Hard",
    examType: "theory",
    prompt: "State the **Weierstrass Extreme Value Theorem** and construct explicit counterexamples showing that a continuous function $f: D \\to \\mathbb{R}$ may fail to attain a global maximum if: (a) $D$ is bounded but not closed, or (b) $D$ is closed but not bounded.",
    hints: [
      "Weierstrass Theorem: Every continuous real-valued function on a non-empty closed and bounded interval $[a, b]$ attains both an absolute maximum and an absolute minimum on $[a, b]$.",
      "For (a), try $f(x) = x$ on $D = (0, 1)$.",
      "For (b), try $f(x) = \\arctan(x)$ or $f(x) = \\frac{x^2}{x^2 + 1}$ on $D = \\mathbb{R}$."
    ],
    referenceSolution: "**Weierstrass Theorem:** If $f: [a, b] \\to \\mathbb{R}$ is continuous on a closed bounded interval $[a, b]$, then there exist $x_m, x_M \\in [a, b]$ such that $f(x_m) \\le f(x) \\le f(x_M)$ for all $x \\in [a, b]$. **Counterexamples:** (a) $f(x) = x$ on $D = (0, 1)$ is continuous and bounded above by $1$, yet $\\sup f = 1$ is never attained. (b) $f(x) = \\frac{x^2}{x^2 + 1}$ on $D = \\mathbb{R}$ (closed, unbounded) satisfies $f(x) < 1$ with $\\lim_{x\\to\\infty} f(x) = 1$, so it attains no global maximum.",
    rubric: "Accurate statement of Weierstrass Theorem plus valid counterexamples for both non-closed and unbounded domains."
  },
  {
    id: "math-t03-24",
    topic: "Limits & Continuity (Single Variable)",
    subtopic: "Uniform Continuity & Heine-Cantor Theorem",
    difficulty: "Hard",
    examType: "theory",
    prompt: "Define **uniform continuity** of $f: I \\to \\mathbb{R}$, state the **Heine-Cantor Theorem**, and prove that $f(x) = x^2$ is **not** uniformly continuous on $[0, +\\infty)$.",
    hints: [
      "Uniform continuity: $\\forall \\varepsilon > 0,\\; \\exists \\delta > 0 : \\forall x, y \\in I,\\; (|x - y| < \\delta \\implies |f(x) - f(y)| < \\varepsilon)$.",
      "Heine-Cantor: Every continuous function on a closed bounded interval $[a, b]$ is uniformly continuous on $[a, b]$.",
      "To negate uniform continuity for $x^2$, take $x_n = n + \\frac{1}{n}$ and $y_n = n$ so $|x_n - y_n| = \\frac{1}{n} \\to 0$ while $x_n^2 - y_n^2 = 2 + \\frac{1}{n^2} > 2$."
    ],
    referenceSolution: "**Uniform Continuity:** $\\forall \\varepsilon > 0,\\; \\exists \\delta > 0 : \\forall x, y \\in I,\\; |x - y| < \\delta \\implies |f(x) - f(y)| < \\varepsilon$. **Heine-Cantor Theorem:** Any function continuous on a compact interval $[a, b]$ is uniformly continuous there. **Counterexample for $x^2$:** Choose $\\varepsilon = 1$. For any $\\delta > 0$, pick $n \\in \\mathbb{N}$ with $\\frac{1}{n} < \\delta$, and set $x = n + \\frac{1}{n}, y = n$. Then $|x - y| = \\frac{1}{n} < \\delta$, yet $|x^2 - y^2| = 2 + \\frac{1}{n^2} > 1 = \\varepsilon$.",
    rubric: "Must state uniform continuity, Heine-Cantor, and exhibit sequences x_n, y_n with |x_n - y_n| -> 0 and |x_n^2 - y_n^2| >= c > 0."
  },
  {
    id: "math-t03-25",
    topic: "Limits & Continuity (Single Variable)",
    subtopic: "Lipschitz & Uniform Continuity",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Prove that $f(x) = \\sqrt{x^2 + 1}$ is uniformly continuous on $\\mathbb{R}$ by showing it is Lipschitz continuous with constant $L = 1$.",
    hints: [
      "Rationalize $|\\sqrt{x^2 + 1} - \\sqrt{y^2 + 1}| = \\frac{|x^2 - y^2|}{\\sqrt{x^2 + 1} + \\sqrt{y^2 + 1}}$.",
      "Use $|x^2 - y^2| = |x - y||x + y| \\le |x - y|(|x| + |y|)$ and note $|x| < \\sqrt{x^2 + 1}$, $|y| < \\sqrt{y^2 + 1}$."
    ],
    referenceSolution: "For any $x, y \\in \\mathbb{R}$, $$|f(x) - f(y)| = \\frac{|x^2 - y^2|}{\\sqrt{x^2 + 1} + \\sqrt{y^2 + 1}} \\le \\frac{(|x| + |y|)|x - y|}{\\sqrt{x^2 + 1} + \\sqrt{y^2 + 1}} < |x - y|$$ since $|x| < \\sqrt{x^2 + 1}$ and $|y| < \\sqrt{y^2 + 1}$. Given $\\varepsilon > 0$, choosing $\\delta = \\varepsilon$ yields $|f(x) - f(y)| < \\varepsilon$ whenever $|x - y| < \\delta$.",
    rubric: "Must establish |f(x) - f(y)| <= |x - y| and deduce delta = epsilon."
  },
  {
    id: "math-t03-26",
    topic: "Limits & Continuity (Single Variable)",
    subtopic: "General Exponential Limits",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Evaluate the limit: $$\\lim_{x \\to 0} \\frac{5^x - 3^x}{x}$$",
    hints: [
      "Add and subtract $1$ in the numerator: $(5^x - 1) - (3^x - 1)$.",
      "Use the standard limit $\\lim_{x \\to 0} \\frac{a^x - 1}{x} = \\ln a$ for $a > 0$."
    ],
    referenceSolution: "$$\\lim_{x \\to 0} \\left(\\frac{5^x - 1}{x} - \\frac{3^x - 1}{x}\\right) = \\ln 5 - \\ln 3 = \\ln\\left(\\frac{5}{3}\\right)$$",
    rubric: "Final answer ln(5) - ln(3) or ln(5/3)."
  },
  {
    id: "math-t03-27",
    topic: "Limits & Continuity (Single Variable)",
    subtopic: "Composite Notable Limits",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Compute the limit: $$\\lim_{x \\to 0} \\frac{\\sqrt{1 + \\sin x} - 1}{x}$$",
    hints: [
      "Multiply numerator and denominator by the conjugate $\\sqrt{1 + \\sin x} + 1$.",
      "The numerator becomes $(1 + \\sin x) - 1 = \\sin x$."
    ],
    referenceSolution: "$$\\lim_{x \\to 0} \\frac{(1 + \\sin x) - 1}{x(\\sqrt{1 + \\sin x} + 1)} = \\lim_{x \\to 0} \\frac{\\sin x}{x} \\cdot \\frac{1}{\\sqrt{1 + \\sin x} + 1} = 1 \\cdot \\frac{1}{2} = \\frac{1}{2}$$",
    rubric: "Final answer 1/2."
  },
  {
    id: "math-t03-28",
    topic: "Limits & Continuity (Single Variable)",
    subtopic: "Determining Parameters from a Limit",
    difficulty: "Hard",
    examType: "problem",
    prompt: "Find all real constants $a, b \\in \\mathbb{R}$ such that: $$\\lim_{x \\to 0} \\frac{\\sqrt{ax + b} - 2}{x} = 1$$",
    hints: [
      "Since the denominator approaches $0$ and the limit is finite, the numerator must also approach $0$ as $x \\to 0$: $\\sqrt{b} - 2 = 0$.",
      "Substitute $b = 4$, rationalize $\\frac{\\sqrt{ax + 4} - 2}{x} = \\frac{a}{\\sqrt{ax + 4} + 2}$, and set the limit equal to $1$."
    ],
    referenceSolution: "For the limit to be finite as $x \\to 0$, we need $\\lim_{x \\to 0} (\\sqrt{ax + b} - 2) = 0 \\implies \\sqrt{b} = 2 \\implies b = 4$. With $b = 4$: $$\\lim_{x \\to 0} \\frac{\\sqrt{ax + 4} - 2}{x} = \\lim_{x \\to 0} \\frac{ax}{x(\\sqrt{ax + 4} + 2)} = \\frac{a}{4}$$ Setting $\\frac{a}{4} = 1$ yields $a = 4$. Thus $(a, b) = (4, 4)$.",
    rubric: "Both a = 4 and b = 4 must be derived."
  },
  {
    id: "math-t03-29",
    topic: "Limits & Continuity (Single Variable)",
    subtopic: "Domain & Intervals of Continuity",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Determine the largest subset of $\\mathbb{R}$ on which the function below is continuous: $$f(x) = \\frac{1}{\\sqrt{x^2 - 4} - 1}$$",
    hints: [
      "As a composition and quotient of elementary functions, $f$ is continuous on its entire natural domain.",
      "Require $x^2 - 4 \\ge 0$ (so $|x| \\ge 2$) AND $\\sqrt{x^2 - 4} \\neq 1$ (so $x^2 - 4 \\neq 1 \\iff x \\neq \\pm\\sqrt{5}$)."
    ],
    referenceSolution: "We require $x^2 - 4 \\ge 0 \\iff x \\in (-\\infty, -2] \\cup [2, +\\infty)$, and $\\sqrt{x^2 - 4} \\neq 1 \\iff x^2 \\neq 5 \\iff x \\neq \\pm\\sqrt{5}$. Thus $f$ is continuous on $(-\\infty, -\\sqrt{5}) \\cup (-\\sqrt{5}, -2] \\cup [2, \\sqrt{5}) \\cup (\\sqrt{5}, +\\infty)$.",
    rubric: "Must include closed endpoints at +/-2 and exclude +/-sqrt(5)."
  },
  {
    id: "math-t03-30",
    topic: "Limits & Continuity (Single Variable)",
    subtopic: "Sequential Characterization of Limits (Heine's Theorem)",
    difficulty: "Hard",
    examType: "theory",
    prompt: "State **Heine's Theorem** (sequential characterization of function limits) and apply it to prove that $\\lim_{x \\to 0} \\sin\\left(\\frac{1}{x}\\right)$ does not exist.",
    hints: [
      "Heine's Theorem: $\\lim_{x \\to x_0} f(x) = L$ if and only if for every sequence $(x_n)$ in $D \\setminus \\{x_0\\}$ converging to $x_0$, $\\lim_{n\\to\\infty} f(x_n) = L$.",
      "Construct two sequences $x_n \\to 0$ and $y_n \\to 0$ where $\\sin(1/x_n) = 0$ and $\\sin(1/y_n) = 1$."
    ],
    referenceSolution: "**Heine's Theorem:** $\\lim_{x \\to x_0} f(x) = L \\iff \\forall (x_n) \\subset D \\setminus \\{x_0\\}$ with $x_n \\to x_0$, we have $f(x_n) \\to L$. **Proof:** Choose $x_n = \\frac{1}{n\\pi} \\to 0$ and $y_n = \\frac{1}{\\frac{\\pi}{2} + 2n\\pi} \\to 0$. Then $\\sin(1/x_n) = \\sin(n\\pi) = 0 \\to 0$, whereas $\\sin(1/y_n) = \\sin(\\pi/2 + 2n\\pi) = 1 \\to 1$. Since $0 \\neq 1$, the limit does not exist.",
    rubric: "Accurate statement of Heine's Theorem plus two sequences approaching 0 yielding different limits."
  },

  // =========================================================================
  // TOPIC 4: Differential Calculus & Differentiability (30 Problems)
  // =========================================================================
  {
    id: "math-t04-01",
    topic: "Differential Calculus & Differentiability",
    subtopic: "Definition of Derivative",
    difficulty: "Easy",
    examType: "theory",
    prompt: "Define the derivative $f'(x_0)$ of a function $f$ at an interior point $x_0$, and compute $f'(2)$ directly from the limit definition for $f(x) = \\frac{1}{x}$.",
    hints: [
      "Write $f'(x_0) = \\lim_{h \\to 0} \\frac{f(x_0 + h) - f(x_0)}{h}$.",
      "Simplify $\\frac{\\frac{1}{2 + h} - \\frac{1}{2}}{h} = \\frac{-h}{2h(2 + h)} = -\\frac{1}{2(2 + h)}$ for $h \\neq 0$."
    ],
    referenceSolution: "**Definition:** $f'(x_0) = \\lim_{h \\to 0} \\frac{f(x_0 + h) - f(x_0)}{h}$ provided this finite limit exists. **Computation:** $$f'(2) = \\lim_{h \\to 0} \\frac{\\frac{1}{2 + h} - \\frac{1}{2}}{h} = \\lim_{h \\to 0} \\frac{2 - (2 + h)}{2h(2 + h)} = \\lim_{h \\to 0} \\frac{-1}{2(2 + h)} = -\\frac{1}{4}$$",
    rubric: "Must state difference quotient limit definition and compute -1/4 via limit (not power rule alone)."
  },
  {
    id: "math-t04-02",
    topic: "Differential Calculus & Differentiability",
    subtopic: "Differentiability Implies Continuity",
    difficulty: "Medium",
    examType: "theory",
    prompt: "Prove that if $f: (a, b) \\to \\mathbb{R}$ is **differentiable** at $x_0 \\in (a, b)$, then $f$ is **continuous** at $x_0$. Give a counterexample showing the converse is false.",
    hints: [
      "Write $f(x) - f(x_0) = \\frac{f(x) - f(x_0)}{x - x_0} \\cdot (x - x_0)$ for $x \\neq x_0$.",
      "Take the limit as $x \\to x_0$ using the Product Law for limits.",
      "For the converse, examine $f(x) = |x|$ at $x_0 = 0$."
    ],
    referenceSolution: "For $x \\neq x_0$, $f(x) - f(x_0) = \\frac{f(x) - f(x_0)}{x - x_0} (x - x_0)$. Taking $x \\to x_0$ gives $\\lim_{x \\to x_0} (f(x) - f(x_0)) = f'(x_0) \\cdot 0 = 0$, so $\\lim_{x \\to x_0} f(x) = f(x_0)$, i.e., $f$ is continuous at $x_0$. **Counterexample:** $f(x) = |x|$ is continuous at $x_0 = 0$, but $f'_-(0) = -1 \\neq 1 = f'_+(0)$, so it is not differentiable at $0$.",
    rubric: "Full proof of lim(f(x) - f(x_0)) = 0 plus valid counterexample such as |x| at 0."
  },
  {
    id: "math-t04-03",
    topic: "Differential Calculus & Differentiability",
    subtopic: "Product & Quotient Rules",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Differentiate and simplify for $x > 0, x \\neq 1$: $$f(x) = \\frac{x^2 e^x}{\\ln x}$$",
    hints: [
      "Apply the Quotient Rule $\\left(\\frac{u}{v}\\right)' = \\frac{u'v - uv'}{v^2}$ with $u = x^2 e^x$ and $v = \\ln x$.",
      "Use the Product Rule to get $u' = (2x + x^2)e^x$."
    ],
    referenceSolution: "$$f'(x) = \\frac{(2x + x^2)e^x \\ln x - x^2 e^x \\cdot \\frac{1}{x}}{(\\ln x)^2} = \\frac{x e^x \\left[(x + 2)\\ln x - 1\\right]}{(\\ln x)^2}$$",
    rubric: "Correct application of both Product and Quotient rules."
  },
  {
    id: "math-t04-04",
    topic: "Differential Calculus & Differentiability",
    subtopic: "Chain Rule",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Compute the first derivative of: $$g(x) = \\ln\\left(\\cos(3x^2 + 1)\\right)$$",
    hints: [
      "Apply the Chain Rule from outside in: $(\\ln u)' = \\frac{u'}{u}$ with $u = \\cos(3x^2 + 1)$.",
      "Remember $(\\cos v)' = -\\sin(v) \\cdot v'$."
    ],
    referenceSolution: "$$g'(x) = \\frac{1}{\\cos(3x^2 + 1)} \\cdot \\left(-\\sin(3x^2 + 1)\\right) \\cdot (6x) = -6x \\tan(3x^2 + 1)$$",
    rubric: "Final expression -6x tan(3x^2 + 1) (or equivalent quotient with -6x sin/cos)."
  },
  {
    id: "math-t04-05",
    topic: "Differential Calculus & Differentiability",
    subtopic: "Logarithmic Differentiation (f(x)^g(x))",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Find the derivative $\\frac{dy}{dx}$ for $x > 0$ of: $$y = x^{\\sin x}$$",
    hints: [
      "Write $y = e^{\\sin x \\ln x}$ (or take $\\ln y = \\sin x \\ln x$ and differentiate implicitly).",
      "Apply the Product Rule to $\\sin x \\ln x$: $\\cos x \\ln x + \\frac{\\sin x}{x}$."
    ],
    referenceSolution: "Taking natural logarithms gives $\\ln y = \\sin x \\ln x$. Differentiating with respect to $x$: $$\\frac{y'}{y} = \\cos x \\ln x + \\frac{\\sin x}{x} \\implies y' = x^{\\sin x}\\left(\\cos x \\ln x + \\frac{\\sin x}{x}\\right)$$",
    rubric: "Must include both terms cos(x)ln(x) and sin(x)/x multiplied by x^(sin x)."
  },
  {
    id: "math-t04-06",
    topic: "Differential Calculus & Differentiability",
    subtopic: "Logarithmic Differentiation (Products & Powers)",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Use **logarithmic differentiation** to find $f'(x)$ for $x > \\frac{1}{2}$: $$f(x) = \\frac{(x^2 + 1)^3 \\sqrt{2x - 1}}{(3x + 4)^5}$$",
    hints: [
      "Take $\\ln f(x) = 3\\ln(x^2 + 1) + \\frac{1}{2}\\ln(2x - 1) - 5\\ln(3x + 4)$.",
      "Differentiate term by term using $(\\ln u)' = \\frac{u'}{u}$, then multiply by $f(x)$."
    ],
    referenceSolution: "$\\ln f(x) = 3\\ln(x^2+1) + \\frac{1}{2}\\ln(2x-1) - 5\\ln(3x+4)$. Differentiating gives $\\frac{f'(x)}{f(x)} = \\frac{6x}{x^2+1} + \\frac{1}{2x-1} - \\frac{15}{3x+4}$. Hence $$f'(x) = \\frac{(x^2 + 1)^3 \\sqrt{2x - 1}}{(3x + 4)^5} \\left(\\frac{6x}{x^2+1} + \\frac{1}{2x-1} - \\frac{15}{3x+4}\\right)$$",
    rubric: "All three logarithmic derivative terms with exact coefficients 6x, 1, and -15 required."
  },
  {
    id: "math-t04-07",
    topic: "Differential Calculus & Differentiability",
    subtopic: "Tangent & Normal Lines",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Find the equations of the **tangent line** and **normal line** to the graph of $f(x) = x^3 - 3x + 2$ at $x_0 = 2$.",
    hints: [
      "Compute $f(2) = 8 - 6 + 2 = 4$ and $f'(x) = 3x^2 - 3$, so $f'(2) = 9$.",
      "The normal slope is the negative reciprocal $-\\frac{1}{f'(2)}$."
    ],
    referenceSolution: "$f(2) = 4$ and $f'(2) = 3(2)^2 - 3 = 9$. **Tangent line:** $y - 4 = 9(x - 2) \\implies y = 9x - 14$. **Normal line:** $y - 4 = -\\frac{1}{9}(x - 2) \\implies y = -\\frac{1}{9}x + \\frac{38}{9}$.",
    rubric: "Both tangent line y = 9x - 14 and normal line y = -x/9 + 38/9 required."
  },
  {
    id: "math-t04-08",
    topic: "Differential Calculus & Differentiability",
    subtopic: "Tangent Lines from an External Point",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Find the equations of all tangent lines to the parabola $y = x^2 + 1$ that pass through the external point $(0, -3)$.",
    hints: [
      "Let $(a, a^2 + 1)$ be the point of tangency. The tangent line there is $y - (a^2 + 1) = 2a(x - a)$.",
      "Substitute $(x, y) = (0, -3)$ to solve for $a$."
    ],
    referenceSolution: "At tangency point $(a, a^2 + 1)$, the slope is $2a$, giving tangent line $y = 2ax - a^2 + 1$. Requiring it to pass through $(0, -3)$: $-3 = 0 - a^2 + 1 \\implies a^2 = 4 \\implies a = \\pm 2$. The two tangent lines are $y = 4x - 3$ and $y = -4x - 3$.",
    rubric: "Both tangent lines y = 4x - 3 and y = -4x - 3 must be found."
  },
  {
    id: "math-t04-09",
    topic: "Differential Calculus & Differentiability",
    subtopic: "Derivative of Inverse Function",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Let $f(x) = x^5 + 2x^3 + x - 1$. Explain why $f$ is invertible on $\\mathbb{R}$ and compute $(f^{-1})'(3)$.",
    hints: [
      "Compute $f'(x) = 5x^4 + 6x^2 + 1 \\ge 1 > 0$ for all $x \\in \\mathbb{R}$.",
      "Find $x_0$ by inspection such that $f(x_0) = 3$ (try $x_0 = 1$).",
      "Apply $(f^{-1})'(y_0) = \\frac{1}{f'(x_0)}$."
    ],
    referenceSolution: "Since $f'(x) = 5x^4 + 6x^2 + 1 \\ge 1 > 0$ on $\\mathbb{R}$, $f$ is strictly increasing and continuous with $\\lim_{x\\to\\pm\\infty} f(x) = \\pm\\infty$, hence bijective. By inspection, $f(1) = 1 + 2 + 1 - 1 = 3$, so $f^{-1}(3) = 1$. By the Inverse Function Derivative Theorem, $(f^{-1})'(3) = \\frac{1}{f'(1)} = \\frac{1}{5 + 6 + 1} = \\frac{1}{12}$.",
    rubric: "Must justify invertibility, identify f(1) = 3, and compute 1/12."
  },
  {
    id: "math-t04-10",
    topic: "Differential Calculus & Differentiability",
    subtopic: "Derivatives of Inverse Trigonometric Functions",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Differentiate $h(x) = \\arctan\\left(\\frac{1 + x}{1 - x}\\right)$ for $x \\neq 1$ and simplify completely.",
    hints: [
      "Use $(\\arctan u)' = \\frac{u'}{1 + u^2}$ with $u = \\frac{1 + x}{1 - x}$.",
      "Compute $u' = \\frac{(1)(1 - x) - (1 + x)(-1)}{(1 - x)^2} = \\frac{2}{(1 - x)^2}$."
    ],
    referenceSolution: "$$h'(x) = \\frac{\\frac{2}{(1 - x)^2}}{1 + \\left(\\frac{1 + x}{1 - x}\\right)^2} = \\frac{2}{(1 - x)^2 + (1 + x)^2} = \\frac{2}{2 + 2x^2} = \\frac{1}{1 + x^2}$$",
    rubric: "Final simplified derivative 1 / (1 + x^2) for x != 1."
  },
  {
    id: "math-t04-11",
    topic: "Differential Calculus & Differentiability",
    subtopic: "Implicit Differentiation",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Find the slope $\\frac{dy}{dx}$ of the Folium of Descartes $x^3 + y^3 - 3xy = 3$ at the point $(1, 2)$.",
    hints: [
      "Differentiate both sides with respect to $x$, treating $y = y(x)$: $3x^2 + 3y^2 y' - 3(y + xy') = 0$.",
      "Substitute $x = 1$ and $y = 2$ and solve for $y'$."
    ],
    referenceSolution: "Differentiating implicitly: $3x^2 + 3y^2 y' - 3y - 3xy' = 0 \\implies y'(y^2 - x) = y - x^2 \\implies \\frac{dy}{dx} = \\frac{y - x^2}{y^2 - x}$. At $(1, 2)$: $\\frac{dy}{dx} = \\frac{2 - 1}{4 - 1} = \\frac{1}{3}$.",
    rubric: "Correct implicit differentiation and slope 1/3 at (1, 2)."
  },
  {
    id: "math-t04-12",
    topic: "Differential Calculus & Differentiability",
    subtopic: "Differentiability of Piecewise Functions",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Determine $a, b \\in \\mathbb{R}$ so that $f$ is differentiable everywhere on $\\mathbb{R}$: $$f(x) = \\begin{cases} ax + b & \\text{if } x \\le 1 \\\\ x^2 + 3x - 1 & \\text{if } x > 1 \\end{cases}$$",
    hints: [
      "Differentiability at $x = 1$ first requires continuity: $\\lim_{x \\to 1^-} f(x) = \\lim_{x \\to 1^+} f(x) \\implies a + b = 3$.",
      "Next equate the left and right derivatives at $x = 1$: $f'_-(1) = a$ and $f'_+(1) = 2(1) + 3 = 5$."
    ],
    referenceSolution: "1) **Continuity at $x=1$:** $a(1) + b = 1^2 + 3(1) - 1 \\implies a + b = 3$. 2) **Equal one-sided derivatives at $x=1$:** $f'_-(1) = a$ and $f'_+(1) = \\lim_{x\\to 1^+} (2x + 3) = 5$, so $a = 5$. Substituting back gives $b = 3 - 5 = -2$.",
    rubric: "Both a = 5 and b = -2 must be obtained using continuity and one-sided derivatives."
  },
  {
    id: "math-t04-13",
    topic: "Differential Calculus & Differentiability",
    subtopic: "Points of Non-Differentiability",
    difficulty: "Hard",
    examType: "problem",
    prompt: "Find all points of non-differentiability of $f(x) = |x^2 - 4|$ and $g(x) = \\sqrt[3]{x - 1}$, and classify each as an **angular point**, **cusp**, or **vertical tangent**.",
    hints: [
      "For $f(x) = |x^2 - 4|$, check the roots $x = -2$ and $x = 2$ by computing left and right derivatives.",
      "For $g(x) = (x - 1)^{1/3}$, compute $\\lim_{x \\to 1^-} g'(x)$ and $\\lim_{x \\to 1^+} g'(x)$."
    ],
    referenceSolution: "1) For $f(x) = |x^2 - 4|$: at $x = 2$, $f'_-(2) = -4$ and $f'_+(2) = +4$ (finite and unequal $\\implies$ **angular point**). At $x = -2$, $f'_-(-2) = -4$ and $f'_+(-2) = +4$ (**angular point**). 2) For $g(x) = (x - 1)^{1/3}$: $g'(x) = \\frac{1}{3(x - 1)^{2/3}}$ for $x \\neq 1$. Since $\\lim_{x \\to 1^-} g'(x) = +\\infty$ and $\\lim_{x \\to 1^+} g'(x) = +\\infty$ (same infinite sign), $x = 1$ is a **vertical tangent inflection point**.",
    rubric: "Must classify x = +/-2 as angular points (distinct finite slopes +/-4) and x = 1 as a vertical tangent."
  },
  {
    id: "math-t04-14",
    topic: "Differential Calculus & Differentiability",
    subtopic: "Fermat's Interior Extremum Theorem",
    difficulty: "Medium",
    examType: "theory",
    prompt: "State and prove **Fermat's Interior Extremum Theorem**.",
    hints: [
      "Statement: If $f: (a, b) \\to \\mathbb{R}$ attains a local extremum at $x_0 \\in (a, b)$ and is differentiable at $x_0$, then $f'(x_0) = 0$.",
      "Assume without loss of generality $x_0$ is a local maximum: $f(x_0 + h) - f(x_0) \\le 0$ for $|h|$ small.",
      "Examine the sign of $\\frac{f(x_0 + h) - f(x_0)}{h}$ as $h \\to 0^+$ (gives $f'(x_0) \\le 0$) and as $h \\to 0^-$ (gives $f'(x_0) \\ge 0$)."
    ],
    referenceSolution: "**Theorem:** If $f: (a, b) \\to \\mathbb{R}$ has a local maximum or minimum at $x_0 \\in (a, b)$ and $f$ is differentiable at $x_0$, then $f'(x_0) = 0$. **Proof:** Assume $x_0$ is a local maximum, so $f(x_0 + h) - f(x_0) \\le 0$ for small $h$. For $h > 0$, $\\frac{f(x_0+h)-f(x_0)}{h} \\le 0 \\implies f'_+(x_0) \\le 0$. For $h < 0$, $\\frac{f(x_0+h)-f(x_0)}{h} \\ge 0 \\implies f'_-(x_0) \\ge 0$. Since $f$ is differentiable at $x_0$, $0 \\le f'_-(x_0) = f'(x_0) = f'_+(x_0) \\le 0$, hence $f'(x_0) = 0$.",
    rubric: "Proof must analyze both one-sided difference quotients h -> 0+ and h -> 0-."
  },
  {
    id: "math-t04-15",
    topic: "Differential Calculus & Differentiability",
    subtopic: "Rolle's Theorem",
    difficulty: "Medium",
    examType: "theory",
    prompt: "State **Rolle's Theorem** (listing all hypotheses). Verify that $f(x) = x^3 - 4x$ satisfies the hypotheses on $[-2, 2]$ and find all $c \\in (-2, 2)$ guaranteed by the theorem.",
    hints: [
      "Hypotheses: (1) $f$ continuous on $[a, b]$, (2) $f$ differentiable on $(a, b)$, (3) $f(a) = f(b)$.",
      "Check $f(-2) = f(2) = 0$ and solve $f'(c) = 3c^2 - 4 = 0$ inside $(-2, 2)$."
    ],
    referenceSolution: "**Rolle's Theorem:** If $f$ is continuous on $[a, b]$, differentiable on $(a, b)$, and $f(a) = f(b)$, then $\\exists c \\in (a, b)$ such that $f'(c) = 0$. **Application:** As a polynomial, $f(x) = x^3 - 4x$ is continuous on $[-2, 2]$ and differentiable on $(-2, 2)$, with $f(-2) = -8 + 8 = 0 = 8 - 8 = f(2)$. Solving $f'(c) = 3c^2 - 4 = 0$ gives $c = \\pm\\frac{2}{\\sqrt{3}} \\in (-2, 2)$.",
    rubric: "All three hypotheses of Rolle's Theorem plus both points c = +/- 2/sqrt(3) required."
  },
  {
    id: "math-t04-16",
    topic: "Differential Calculus & Differentiability",
    subtopic: "Lagrange's Mean Value Theorem",
    difficulty: "Medium",
    examType: "theory",
    prompt: "State **Lagrange's Mean Value Theorem** and apply it to $f(x) = \\ln x$ on $[1, e]$ to find the exact value of $c \\in (1, e)$.",
    hints: [
      "MVT: If $f \\in C([a, b])$ and $f$ is differentiable on $(a, b)$, then $\\exists c \\in (a, b)$ such that $f'(c) = \\frac{f(b) - f(a)}{b - a}$.",
      "Solve $\\frac{1}{c} = \\frac{\\ln e - \\ln 1}{e - 1} = \\frac{1}{e - 1}$."
    ],
    referenceSolution: "**Lagrange's MVT:** If $f$ is continuous on $[a, b]$ and differentiable on $(a, b)$, there exists $c \\in (a, b)$ such that $f'(c) = \\frac{f(b) - f(a)}{b - a}$. **Application:** $f(x) = \\ln x$ satisfies the hypotheses on $[1, e]$, so $\\frac{1}{c} = \\frac{\\ln e - \\ln 1}{e - 1} = \\frac{1}{e - 1} \\implies c = e - 1 \\in (1, e)$.",
    rubric: "Accurate theorem statement and c = e - 1."
  },
  {
    id: "math-t04-17",
    topic: "Differential Calculus & Differentiability",
    subtopic: "Proving Inequalities via MVT",
    difficulty: "Hard",
    examType: "problem",
    prompt: "Using **Lagrange's Mean Value Theorem**, prove that for all $x > 0$: $$\\frac{x}{1 + x} < \\ln(1 + x) < x$$",
    hints: [
      "Fix $x > 0$ and apply MVT to $f(t) = \\ln(1 + t)$ on the interval $[0, x]$.",
      "There exists $c \\in (0, x)$ such that $\\frac{\\ln(1 + x) - \\ln 1}{x - 0} = f'(c) = \\frac{1}{1 + c}$.",
      "Since $0 < c < x$, bound $1 < 1 + c < 1 + x$ and take reciprocals."
    ],
    referenceSolution: "Fix $x > 0$ and apply Lagrange's MVT to $f(t) = \\ln(1 + t)$ on $[0, x]$. There exists $c \\in (0, x)$ such that $\\frac{\\ln(1 + x) - 0}{x} = \\frac{1}{1 + c}$. Because $0 < c < x$, we have $1 < 1 + c < 1 + x$, hence $\\frac{1}{1 + x} < \\frac{1}{1 + c} < 1$. Multiplying through by $x > 0$ gives $\\frac{x}{1 + x} < \\ln(1 + x) < x$.",
    rubric: "Must apply MVT to ln(1+t) on [0, x] and bound 1/(1+c) using 0 < c < x."
  },
  {
    id: "math-t04-18",
    topic: "Differential Calculus & Differentiability",
    subtopic: "Zero-Derivative Corollary of MVT",
    difficulty: "Hard",
    examType: "problem",
    prompt: "Prove using derivatives that for all $x \\ge 1$: $$2\\arctan(x) + \\arcsin\\left(\\frac{2x}{1 + x^2}\\right) = \\pi$$",
    hints: [
      "Define $F(x) = 2\\arctan(x) + \\arcsin\\left(\\frac{2x}{1 + x^2}\\right)$ for $x > 1$.",
      "Differentiate $F(x)$ and note $\\sqrt{1 - \\left(\\frac{2x}{1 + x^2}\\right)^2} = \\frac{|x^2 - 1|}{1 + x^2} = \\frac{x^2 - 1}{1 + x^2}$ for $x > 1$.",
      "Conclude $F'(x) = 0$ on $(1, +\\infty)$, so $F(x) = F(1)$ by continuity."
    ],
    referenceSolution: "For $x > 1$, $F'(x) = \\frac{2}{1 + x^2} + \\frac{1}{\\sqrt{1 - \\frac{4x^2}{(1+x^2)^2}}} \\cdot \\frac{2(1 + x^2) - 4x^2}{(1 + x^2)^2} = \\frac{2}{1 + x^2} + \\frac{1 + x^2}{x^2 - 1} \\cdot \\frac{2(1 - x^2)}{(1 + x^2)^2} = \\frac{2}{1 + x^2} - \\frac{2}{1 + x^2} = 0$. Since $F$ is continuous on $[1, +\\infty)$ and constant on $(1, +\\infty)$, $F(x) = F(1) = 2\\left(\\frac{\\pi}{4}\\right) + \\arcsin(1) = \\frac{\\pi}{2} + \\frac{\\pi}{2} = \\pi$.",
    rubric: "Must show F'(x) = 0 for x > 1 (using sqrt((x^2-1)^2) = x^2 - 1) and evaluate F(1) = pi."
  },
  {
    id: "math-t04-19",
    topic: "Differential Calculus & Differentiability",
    subtopic: "Cauchy's Mean Value Theorem",
    difficulty: "Medium",
    examType: "theory",
    prompt: "State **Cauchy's Mean Value Theorem** and show how setting $g(x) = x$ recovers Lagrange's Mean Value Theorem.",
    hints: [
      "Include the non-vanishing hypothesis $g'(x) \\neq 0$ on $(a, b)$ so $g(b) \\neq g(a)$.",
      "Write $\\frac{f(b) - f(a)}{g(b) - g(a)} = \\frac{f'(c)}{g'(c)}$."
    ],
    referenceSolution: "**Cauchy's MVT:** Let $f, g$ be continuous on $[a, b]$ and differentiable on $(a, b)$ with $g'(x) \\neq 0$ for all $x \\in (a, b)$. Then there exists $c \\in (a, b)$ such that $$\\frac{f(b) - f(a)}{g(b) - g(a)} = \\frac{f'(c)}{g'(c)}$$ Setting $g(x) = x$ gives $g'(x) = 1 \\neq 0$ and $g(b) - g(a) = b - a$, reducing directly to $\\frac{f(b) - f(a)}{b - a} = f'(c)$.",
    rubric: "Accurate statement including g'(x) != 0 and explicit reduction to Lagrange's MVT."
  },
  {
    id: "math-t04-20",
    topic: "Differential Calculus & Differentiability",
    subtopic: "L'Hôpital's Rule (Repeated Application)",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Use **L'Hôpital's Rule** to evaluate: $$\\lim_{x \\to 0} \\frac{e^x - e^{-x} - 2x}{x - \\sin x}$$",
    hints: [
      "Verify the $\\frac{0}{0}$ form at $x = 0$.",
      "Apply L'Hôpital's Rule three times until the denominator becomes $\\cos x \\to 1$."
    ],
    referenceSolution: "$$\\lim_{x \\to 0} \\frac{e^x - e^{-x} - 2x}{x - \\sin x} \\stackrel{\\text{H}}{=} \\lim_{x \\to 0} \\frac{e^x + e^{-x} - 2}{1 - \\cos x} \\stackrel{\\text{H}}{=} \\lim_{x \\to 0} \\frac{e^x - e^{-x}}{\\sin x} \\stackrel{\\text{H}}{=} \\lim_{x \\to 0} \\frac{e^x + e^{-x}}{\\cos x} = \\frac{1 + 1}{1} = 2$$",
    rubric: "Final answer 2 with valid sequential L'Hopital steps."
  },
  {
    id: "math-t04-21",
    topic: "Differential Calculus & Differentiability",
    subtopic: "L'Hôpital's Rule (0 * infinity Form)",
    difficulty: "Medium",
    examType: "problem",
    prompt: "For any fixed constant $\\alpha > 0$, evaluate using L'Hôpital's Rule: $$\\lim_{x \\to 0^+} x^\\alpha \\ln x$$",
    hints: [
      "Rewrite the $0 \\cdot (-\\infty)$ product as an $\\frac{\\infty}{\\infty}$ quotient: $\\frac{\\ln x}{x^{-\\alpha}}$.",
      "Differentiate numerator and denominator with respect to $x$."
    ],
    referenceSolution: "$$\\lim_{x \\to 0^+} \\frac{\\ln x}{x^{-\\alpha}} \\stackrel{\\text{H}}{=} \\lim_{x \\to 0^+} \\frac{1/x}{-\\alpha x^{-\\alpha - 1}} = \\lim_{x \\to 0^+} \\left(-\\frac{x^\\alpha}{\\alpha}\\right) = 0 \\quad (\\text{since } \\alpha > 0)$$",
    rubric: "Must rewrite as ln(x) / x^(-alpha) and obtain 0."
  },
  {
    id: "math-t04-22",
    topic: "Differential Calculus & Differentiability",
    subtopic: "L'Hôpital's Rule (0^0 Indeterminate Form)",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Evaluate the limit: $$\\lim_{x \\to 0^+} x^{\\sin x}$$",
    hints: [
      "Write $x^{\\sin x} = e^{\\sin x \\ln x}$ and evaluate $\\lim_{x \\to 0^+} \\frac{\\ln x}{\\csc x}$ via L'Hôpital's Rule."
    ],
    referenceSolution: "$$\\lim_{x \\to 0^+} \\sin x \\ln x = \\lim_{x \\to 0^+} \\frac{\\ln x}{1/\\sin x} \\stackrel{\\text{H}}{=} \\lim_{x \\to 0^+} \\frac{1/x}{-\\cos x / \\sin^2 x} = -\\lim_{x \\to 0^+} \\frac{\\sin x}{x} \\cdot \\frac{\\sin x}{\\cos x} = -1 \\cdot 0 = 0$$ Hence $\\lim_{x \\to 0^+} x^{\\sin x} = e^0 = 1$.",
    rubric: "Final answer 1 (not 0 — must exponentiate e^0 = 1)."
  },
  {
    id: "math-t04-23",
    topic: "Differential Calculus & Differentiability",
    subtopic: "L'Hôpital's Rule (infinity^0 Form)",
    difficulty: "Hard",
    examType: "problem",
    prompt: "Compute the limit: $$\\lim_{x \\to +\\infty} \\left(x^2 + e^x\\right)^{1/x}$$",
    hints: [
      "Rewrite as $\\exp\\left(\\frac{\\ln(x^2 + e^x)}{x}\\right)$ and apply L'Hôpital's Rule to the $\\frac{\\infty}{\\infty}$ exponent.",
      "Divide numerator and denominator of $\\frac{2x + e^x}{x^2 + e^x}$ by $e^x$."
    ],
    referenceSolution: "$$\\lim_{x \\to +\\infty} \\frac{\\ln(x^2 + e^x)}{x} \\stackrel{\\text{H}}{=} \\lim_{x \\to +\\infty} \\frac{2x + e^x}{x^2 + e^x} = \\lim_{x \\to +\\infty} \\frac{2x e^{-x} + 1}{x^2 e^{-x} + 1} = 1$$ Therefore, $\\lim_{x \\to +\\infty} (x^2 + e^x)^{1/x} = e^1 = e$.",
    rubric: "Final answer e."
  },
  {
    id: "math-t04-24",
    topic: "Differential Calculus & Differentiability",
    subtopic: "Monotonicity & Local Extrema",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Find all intervals of monotonicity and all local maxima and minima of $f(x) = x^2 e^{-x}$ on $\\mathbb{R}$.",
    hints: [
      "Compute $f'(x) = 2x e^{-x} - x^2 e^{-x} = x(2 - x)e^{-x}$.",
      "Since $e^{-x} > 0$ everywhere, the sign of $f'(x)$ is determined solely by $x(2 - x)$."
    ],
    referenceSolution: "$f'(x) = x(2 - x)e^{-x}$. Critical points: $x = 0$ and $x = 2$. Sign of $f'(x)$: negative on $(-\\infty, 0)$, positive on $(0, 2)$, negative on $(2, +\\infty)$. Thus $f$ is **strictly decreasing** on $(-\\infty, 0]$ and $[2, +\\infty)$, and **strictly increasing** on $[0, 2]$. It has a **local minimum** at $(0, 0)$ and a **local maximum** at $(2, 4e^{-2})$.",
    rubric: "Intervals of monotonicity plus local min (0, 0) and local max (2, 4/e^2) required."
  },
  {
    id: "math-t04-25",
    topic: "Differential Calculus & Differentiability",
    subtopic: "Global Extrema on Closed Intervals",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Find the **global maximum** and **global minimum** values of $f(x) = x - 2\\sin x$ on the closed interval $[0, \\pi]$.",
    hints: [
      "By Weierstrass's Theorem, evaluate $f$ at the endpoints $0, \\pi$ and at any interior critical points where $f'(x) = 1 - 2\\cos x = 0$.",
      "Solve $\\cos x = \\frac{1}{2}$ in $(0, \\pi)$ to get $x = \\frac{\\pi}{3}$."
    ],
    referenceSolution: "$f'(x) = 1 - 2\\cos x = 0 \\iff \\cos x = \\frac{1}{2} \\iff x = \\frac{\\pi}{3} \\in (0, \\pi)$. Evaluate candidates: $f(0) = 0$, $f(\\pi/3) = \\frac{\\pi}{3} - \\sqrt{3} \\approx -0.685 < 0$, and $f(\\pi) = \\pi \\approx 3.142$. Thus the **global minimum** is $\\frac{\\pi}{3} - \\sqrt{3}$ (at $x = \\frac{\\pi}{3}$) and the **global maximum** is $\\pi$ (at $x = \\pi$).",
    rubric: "Both global minimum pi/3 - sqrt(3) and global maximum pi required."
  },
  {
    id: "math-t04-26",
    topic: "Differential Calculus & Differentiability",
    subtopic: "Applied Optimization",
    difficulty: "Hard",
    examType: "problem",
    prompt: "Find the radius $r$ and height $h$ of the right circular cylinder of **maximum volume** that can be inscribed inside a sphere of fixed radius $R > 0$.",
    hints: [
      "By the Pythagorean theorem from the center of the sphere, $r^2 + \\left(\\frac{h}{2}\\right)^2 = R^2$, so $r^2 = R^2 - \\frac{h^2}{4}$.",
      "Express volume purely in terms of $h \\in (0, 2R)$: $V(h) = \\pi \\left(R^2 - \\frac{h^2}{4}\\right)h$.",
      "Differentiate $V(h)$ with respect to $h$ and set $V'(h) = 0$."
    ],
    referenceSolution: "Relating radius and height via $r^2 + (h/2)^2 = R^2$ gives $V(h) = \\pi\\left(R^2 h - \\frac{h^3}{4}\\right)$ for $h \\in (0, 2R)$. Differentiating: $V'(h) = \\pi\\left(R^2 - \\frac{3h^2}{4}\\right) = 0 \\implies h = \\frac{2R}{\\sqrt{3}}$. Since $V''(h) = -\\frac{3\\pi h}{2} < 0$, this is a global maximum. Then $r = \\sqrt{R^2 - \\frac{R^2}{3}} = R\\sqrt{\\frac{2}{3}}$.",
    rubric: "Both optimal dimensions h = 2R/sqrt(3) and r = R*sqrt(2/3) required."
  },
  {
    id: "math-t04-27",
    topic: "Differential Calculus & Differentiability",
    subtopic: "Related Rates",
    difficulty: "Medium",
    examType: "problem",
    prompt: "A $5\\text{ m}$ ladder rests against a vertical wall. If the bottom of the ladder slides away from the wall along horizontal ground at $0.6\\text{ m/s}$, how fast is the top of the ladder sliding down the wall when the bottom is $3\\text{ m}$ from the wall?",
    hints: [
      "Write $x(t)^2 + y(t)^2 = 25$ and differentiate implicitly with respect to $t$: $2x\\frac{dx}{dt} + 2y\\frac{dy}{dt} = 0$.",
      "When $x = 3$, find $y = \\sqrt{25 - 9} = 4$ and substitute $\\frac{dx}{dt} = 0.6$."
    ],
    referenceSolution: "From $x^2 + y^2 = 25$, differentiating with respect to $t$ yields $x\\frac{dx}{dt} + y\\frac{dy}{dt} = 0$. When $x = 3$, $y = 4$, so $3(0.6) + 4\\frac{dy}{dt} = 0 \\implies \\frac{dy}{dt} = -\\frac{1.8}{4} = -0.45\\text{ m/s}$ (sliding down at $0.45\\text{ m/s}$).",
    rubric: "Rate -0.45 m/s (or 0.45 m/s downward)."
  },
  {
    id: "math-t04-28",
    topic: "Differential Calculus & Differentiability",
    subtopic: "Counting Roots via Calculus",
    difficulty: "Hard",
    examType: "problem",
    prompt: "Determine the exact number of real solutions to the equation $e^x = 3x$ on $\\mathbb{R}$, justifying your answer using monotonicity and the Intermediate Value Theorem.",
    hints: [
      "Define $f(x) = e^x - 3x$. Note $f'(x) = e^x - 3$, which vanishes only at $x = \\ln 3$.",
      "Find the global minimum $f(\\ln 3) = 3 - 3\\ln 3 = 3(1 - \\ln 3) < 0$ (since $e < 3$).",
      "Check limits as $x \\to -\\infty$ and $x \\to +\\infty$ to count roots on $(-\\infty, \\ln 3)$ and $(\\ln 3, +\\infty)$."
    ],
    referenceSolution: "Let $f(x) = e^x - 3x$. Then $f'(x) = e^x - 3$, so $f$ is strictly decreasing on $(-\\infty, \\ln 3]$ and strictly increasing on $[\\ln 3, +\\infty)$. Its global minimum is $f(\\ln 3) = 3 - 3\\ln 3 < 0$ (as $\\ln 3 > 1$). Since $\\lim_{x\\to -\\infty} f(x) = +\\infty$ and $\\lim_{x\\to +\\infty} f(x) = +\\infty$, by IVT and strict monotonicity on each branch, $f(x) = 0$ has **exactly $2$ real roots** (one in $(-\\infty, \\ln 3)$ and one in $(\\ln 3, +\\infty)$).",
    rubric: "Must establish global minimum f(ln 3) < 0, strict monotonicity on both sides, and conclude exactly 2 roots."
  },
  {
    id: "math-t04-29",
    topic: "Differential Calculus & Differentiability",
    subtopic: "Derivative Discontinuity Example",
    difficulty: "Hard",
    examType: "theory",
    prompt: "Consider the function $$f(x) = \\begin{cases} x^2 \\sin\\left(\\dfrac{1}{x}\\right) & \\text{if } x \\neq 0 \\\\[6pt] 0 & \\text{if } x = 0 \\end{cases}$$ Prove that $f$ is differentiable at $x = 0$, compute $f'(x)$ for all $x \\in \\mathbb{R}$, and show that $f'$ is **not continuous** at $x = 0$.",
    hints: [
      "Compute $f'(0) = \\lim_{h \\to 0} \\frac{h^2 \\sin(1/h) - 0}{h} = \\lim_{h \\to 0} h \\sin(1/h) = 0$ via Squeeze Theorem.",
      "For $x \\neq 0$, use the Product and Chain rules to find $f'(x) = 2x\\sin(1/x) - \\cos(1/x)$.",
      "Observe that $\\cos(1/x)$ oscillates between $-1$ and $1$ as $x \\to 0$."
    ],
    referenceSolution: "At $x = 0$: $f'(0) = \\lim_{h \\to 0} h \\sin(1/h) = 0$ by the Squeeze Theorem ($-|h| \\le h\\sin(1/h) \\le |h|$). For $x \\neq 0$: $f'(x) = 2x\\sin(1/x) + x^2\\cos(1/x)\\left(-\\frac{1}{x^2}\\right) = 2x\\sin(1/x) - \\cos(1/x)$. As $x \\to 0$, $2x\\sin(1/x) \\to 0$ while $\\cos(1/x)$ oscillates without limit, so $\\lim_{x \\to 0} f'(x)$ does not exist and $f'$ is discontinuous at $0$.",
    rubric: "Must compute f'(0) = 0 via difference quotient, derive f'(x) for x != 0, and justify non-existence of lim f'(x)."
  },
  {
    id: "math-t04-30",
    topic: "Differential Calculus & Differentiability",
    subtopic: "Linear Approximation & Differentials",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Use the first-order linear approximation $f(x_0 + \\Delta x) \\approx f(x_0) + f'(x_0)\\Delta x$ to approximate $\\sqrt[3]{8.12}$.",
    hints: [
      "Choose $f(x) = x^{1/3}$, $x_0 = 8$, and $\\Delta x = 0.12$.",
      "Compute $f(8) = 2$ and $f'(8) = \\frac{1}{3 \\cdot 8^{2/3}} = \\frac{1}{12}$."
    ],
    referenceSolution: "Let $f(x) = x^{1/3}$ with $x_0 = 8$ and $\\Delta x = 0.12$. Since $f(8) = 2$ and $f'(8) = \\frac{1}{3(8)^{2/3}} = \\frac{1}{12}$, we obtain: $$\\sqrt[3]{8.12} \\approx 2 + \\frac{1}{12}(0.12) = 2 + 0.01 = 2.01$$",
    rubric: "Exact linear approximation 2.01 with f(8) = 2 and f'(8) = 1/12."
  },
  // =========================================================================
  // TOPIC 5: Higher-Order Derivatives & Function Graphs (30 Problems)
  // =========================================================================
  {
    id: "math-t05-01",
    topic: "Higher-Order Derivatives & Function Graphs",
    subtopic: "Convexity, Concavity & Second Derivative Criterion",
    difficulty: "Easy",
    examType: "theory",
    prompt: "Define what it means for a function $f: I \\to \\mathbb{R}$ to be **convex** on an interval $I$ using the secant/chord inequality, and state the **Second Derivative Criterion** for convexity and strict convexity when $f$ is twice differentiable on $(a, b)$.",
    hints: [
      "Chord inequality: for all $x_1, x_2 \\in I$ and all $t \\in [0, 1]$, $f((1 - t)x_1 + t x_2) \\le (1 - t)f(x_1) + t f(x_2)$.",
      "Relate convexity to the sign of $f''(x)$ on $(a, b)$, noting that $f''(x) > 0$ on $(a, b)$ is sufficient (though not strictly necessary, e.g., $x^4$) for strict convexity."
    ],
    referenceSolution: "**Definition:** $f: I \\to \\mathbb{R}$ is **convex** on $I$ if for all $x_1, x_2 \\in I$ and $t \\in [0, 1]$, $f((1 - t)x_1 + tx_2) \\le (1 - t)f(x_1) + tf(x_2)$ (strictly convex if strict inequality holds for $x_1 \\neq x_2$ and $t \\in (0, 1)$). **Second Derivative Criterion:** If $f$ is twice differentiable on $(a, b)$, then $f$ is convex on $(a, b)$ if and only if $f''(x) \\ge 0$ for all $x \\in (a, b)$. Moreover, if $f''(x) > 0$ for all $x \\in (a, b)$, then $f$ is **strictly convex** on $(a, b)$.",
    rubric: "Must state the chord inequality definition and both f''(x) >= 0 (iff convex) and f''(x) > 0 (sufficient for strict convexity)."
  },
  {
    id: "math-t05-02",
    topic: "Higher-Order Derivatives & Function Graphs",
    subtopic: "Higher-Order Derivatives & Pattern Recognition",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Compute $f''(x)$ and $f'''(x)$ for $f(x) = x e^{2x}$, and write a general formula for the $n$-th derivative $f^{(n)}(x)$ for any integer $n \\ge 1$.",
    hints: [
      "Differentiate step by step: $f'(x) = (2x + 1)e^{2x}$ and $f''(x) = (4x + 4)e^{2x}$.",
      "Factor out $2^{n-1}$ from the polynomial factor of $f^{(n)}(x)$."
    ],
    referenceSolution: "$f'(x) = (2x + 1)e^{2x}$, $f''(x) = 2e^{2x} + 2(2x + 1)e^{2x} = (4x + 4)e^{2x} = 2(2x + 2)e^{2x}$, and $f'''(x) = 4e^{2x} + 2(4x + 4)e^{2x} = (8x + 12)e^{2x} = 4(2x + 3)e^{2x}$. By induction, the $n$-th derivative is: $$f^{(n)}(x) = 2^{n-1}(2x + n)e^{2x}$$",
    rubric: "Accurate f''(x), f'''(x), and general formula 2^(n-1)(2x + n)e^(2x)."
  },
  {
    id: "math-t05-03",
    topic: "Higher-Order Derivatives & Function Graphs",
    subtopic: "Leibniz's Rule for Higher Derivatives",
    difficulty: "Medium",
    examType: "problem",
    prompt: "State **Leibniz's Rule** for the $n$-th derivative of a product $(fg)^{(n)}(x)$ and apply it to compute $h^{(4)}(x)$ where $h(x) = x^2 \\sin(2x)$.",
    hints: [
      "Leibniz's Rule: $(fg)^{(n)}(x) = \\sum_{k=0}^{n} \\binom{n}{k} f^{(k)}(x) g^{(n-k)}(x)$.",
      "Set $f(x) = x^2$ so $f^{(k)}(x) = 0$ for all $k \\ge 3$, leaving only $k = 0, 1, 2$."
    ],
    referenceSolution: "**Leibniz's Rule:** $(fg)^{(n)}(x) = \\sum_{k=0}^n \\binom{n}{k} f^{(k)}(x) g^{(n-k)}(x)$. Setting $f(x) = x^2$ and $g(x) = \\sin(2x)$: $$h^{(4)}(x) = \\binom{4}{0} x^2 (16\\sin 2x) + \\binom{4}{1}(2x)(-8\\cos 2x) + \\binom{4}{2}(2)(-4\\sin 2x)$$ Simplifying gives $h^{(4)}(x) = (16x^2 - 48)\\sin(2x) - 64x\\cos(2x)$.",
    rubric: "Formula for Leibniz's Rule plus simplified expression (16x^2 - 48)sin(2x) - 64x cos(2x)."
  },
  {
    id: "math-t05-04",
    topic: "Higher-Order Derivatives & Function Graphs",
    subtopic: "Intervals of Convexity & Inflection Points",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Determine the intervals of convexity and concavity and find the coordinates of all inflection points of $f(x) = x^4 - 6x^2 + 5$.",
    hints: [
      "Compute $f'(x) = 4x^3 - 12x$ and $f''(x) = 12x^2 - 12 = 12(x - 1)(x + 1)$.",
      "Check where $f''(x)$ changes sign and evaluate $f(\\pm 1)$."
    ],
    referenceSolution: "$f''(x) = 12(x^2 - 1) = 12(x - 1)(x + 1)$. Sign of $f''(x)$: positive on $(-\\infty, -1)$ and $(1, +\\infty)$, negative on $(-1, 1)$. Hence $f$ is **convex** on $(-\\infty, -1]$ and $[1, +\\infty)$, and **concave** on $[-1, 1]$. Since $f''$ changes sign at $x = \\pm 1$, the inflection points are $(-1, 0)$ and $(1, 0)$.",
    rubric: "Intervals of convexity/concavity and both inflection points (-1, 0) and (1, 0) required."
  },
  {
    id: "math-t05-05",
    topic: "Higher-Order Derivatives & Function Graphs",
    subtopic: "Inflection Points of Logarithmic Functions",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Find the intervals of convexity and concavity and all inflection points of $f(x) = \\ln(x^2 + 1)$.",
    hints: [
      "Compute $f'(x) = \\frac{2x}{x^2 + 1}$ and apply the Quotient Rule to get $f''(x) = \\frac{2(1 - x^2)}{(x^2 + 1)^2}$.",
      "The denominator $(x^2 + 1)^2$ is strictly positive everywhere."
    ],
    referenceSolution: "$f'(x) = \\frac{2x}{x^2 + 1}$ and $f''(x) = \\frac{2(x^2 + 1) - 2x(2x)}{(x^2 + 1)^2} = \\frac{2(1 - x^2)}{(x^2 + 1)^2}$. Thus $f''(x) > 0$ on $(-1, 1)$ (**convex**) and $f''(x) < 0$ on $(-\\infty, -1) \\cup (1, +\\infty)$ (**concave**). The inflection points are $(-1, \\ln 2)$ and $(1, \\ln 2)$.",
    rubric: "Both inflection points (-1, ln 2) and (1, ln 2) plus correct intervals of concavity."
  },
  {
    id: "math-t05-06",
    topic: "Higher-Order Derivatives & Function Graphs",
    subtopic: "Second Derivative Test & Inconclusive Case",
    difficulty: "Easy",
    examType: "theory",
    prompt: "State the **Second Derivative Test** for classifying a stationary point $x_0$ (where $f'(x_0) = 0$), and provide three concrete polynomial examples at $x_0 = 0$ showing that when $f''(0) = 0$, the point may be a local minimum, a local maximum, or a saddle (inflection) point.",
    hints: [
      "If $f'(x_0) = 0$ and $f''(x_0) > 0$, then $x_0$ is a strict local minimum; if $f''(x_0) < 0$, it is a strict local maximum.",
      "Compare $f_1(x) = x^4$, $f_2(x) = -x^4$, and $f_3(x) = x^3$ at $x_0 = 0$."
    ],
    referenceSolution: "**Second Derivative Test:** Let $f$ be twice differentiable near $x_0$ with $f'(x_0) = 0$. If $f''(x_0) > 0$, $x_0$ is a strict local minimum; if $f''(x_0) < 0$, $x_0$ is a strict local maximum; if $f''(x_0) = 0$, the test is inconclusive. **Examples at $x_0 = 0$ (all have $f'(0)=f''(0)=0$):** (1) $f_1(x) = x^4$ has a strict local minimum; (2) $f_2(x) = -x^4$ has a strict local maximum; (3) $f_3(x) = x^3$ has an inflection point (neither max nor min).",
    rubric: "Accurate statement of test plus three valid examples for min, max, and inflection when f''(0) = 0."
  },
  {
    id: "math-t05-07",
    topic: "Higher-Order Derivatives & Function Graphs",
    subtopic: "Higher-Order Derivative Test",
    difficulty: "Medium",
    examType: "problem",
    prompt: "State the **General Higher-Order Derivative Test** at a critical point $x_0$, and use it to classify $x_0 = 1$ for both $f(x) = (x - 1)^4 + 3$ and $g(x) = (x - 1)^5 + 3$.",
    hints: [
      "Suppose $f'(x_0) = \\dots = f^{(n-1)}(x_0) = 0$ and $f^{(n)}(x_0) \\neq 0$.",
      "If $n$ is even, $f^{(n)}(x_0) > 0$ gives a local minimum and $f^{(n)}(x_0) < 0$ gives a local maximum; if $n$ is odd, $x_0$ is an inflection point."
    ],
    referenceSolution: "**Test:** If $f^{(k)}(x_0) = 0$ for $1 \\le k < n$ and $f^{(n)}(x_0) \\neq 0$, then for $n$ even $x_0$ is a strict local minimum ($f^{(n)}(x_0) > 0$) or maximum ($f^{(n)}(x_0) < 0$), while for $n$ odd $x_0$ is a horizontal inflection point. For $f(x) = (x-1)^4 + 3$: $f'(1)=f''(1)=f'''(1)=0$ and $f^{(4)}(1) = 24 > 0$ ($n=4$ even $\\implies$ **strict local minimum**). For $g(x) = (x-1)^5 + 3$: $g^{(k)}(1)=0$ for $1 \\le k \\le 4$ and $g^{(5)}(1) = 120 \\neq 0$ ($n=5$ odd $\\implies$ **inflection point**).",
    rubric: "Must distinguish even vs odd order n and compute f^(4)(1) = 24 and g^(5)(1) = 120."
  },
  {
    id: "math-t05-08",
    topic: "Higher-Order Derivatives & Function Graphs",
    subtopic: "Parameter Determination from Curve Properties",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Determine the real constants $a, b, c$ such that the cubic $f(x) = x^3 + ax^2 + bx + c$ passes through $(0, 4)$, has an inflection point at $x = 1$, and attains a local maximum at $x = -1$.",
    hints: [
      "Use $f(0) = 4$ to find $c$, $f''(1) = 0$ to find $a$, and $f'(-1) = 0$ to find $b$.",
      "Verify $f''(-1) < 0$ to confirm that $x = -1$ is indeed a local maximum."
    ],
    referenceSolution: "1) $f(0) = 4 \\implies c = 4$. 2) $f''(x) = 6x + 2a$; setting $f''(1) = 6 + 2a = 0$ gives $a = -3$. 3) $f'(x) = 3x^2 - 6x + b$; setting $f'(-1) = 3 + 6 + b = 0$ gives $b = -9$. Check: $f''(-1) = -6 - 6 = -12 < 0$, confirming a local maximum at $x = -1$. Thus $(a, b, c) = (-3, -9, 4)$.",
    rubric: "Values a = -3, b = -9, c = 4 and verification of local max condition."
  },
  {
    id: "math-t05-09",
    topic: "Higher-Order Derivatives & Function Graphs",
    subtopic: "Complete Curve Sketching (Rational Function)",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Perform a complete study of the graph of $f(x) = \\frac{x^2}{x - 1}$: specify its domain, asymptotes, intervals of monotonicity, local extrema, and intervals of convexity/concavity.",
    hints: [
      "Rewrite $f(x) = x + 1 + \\frac{1}{x - 1}$ to spot the vertical and oblique asymptotes immediately.",
      "Compute $f'(x) = \\frac{x(x - 2)}{(x - 1)^2}$ and $f''(x) = \\frac{2}{(x - 1)^3}$."
    ],
    referenceSolution: "**Domain:** $\\mathbb{R} \\setminus \\{1\\}$. **Asymptotes:** Vertical $x = 1$ ($\\lim_{x\\to 1^\\pm} f(x) = \\pm\\infty$); oblique $y = x + 1$ as $x \\to \\pm\\infty$. **Monotonicity & Extrema:** $f'(x) = \\frac{x(x - 2)}{(x - 1)^2}$, so $f$ is increasing on $(-\\infty, 0]$ and $[2, +\\infty)$, decreasing on $[0, 1)$ and $(1, 2]$, with a **local maximum** at $(0, 0)$ and a **local minimum** at $(2, 4)$. **Concavity:** $f''(x) = \\frac{2}{(x - 1)^3}$, so $f$ is **concave** on $(-\\infty, 1)$ and **convex** on $(1, +\\infty)$ (no inflection points).",
    rubric: "Must include asymptotes (x=1, y=x+1), extrema ((0,0) max, (2,4) min), and concavity intervals."
  },
  {
    id: "math-t05-10",
    topic: "Higher-Order Derivatives & Function Graphs",
    subtopic: "Complete Curve Sketching (Gaussian-Type Function)",
    difficulty: "Hard",
    examType: "problem",
    prompt: "Analyze the graph of $f(x) = x e^{-x^2/2}$ on $\\mathbb{R}$: find its symmetry, horizontal asymptotes, local and global extrema, and all inflection points.",
    hints: [
      "Notice $f(-x) = -f(x)$ (odd function) and $\\lim_{x \\to \\pm\\infty} x e^{-x^2/2} = 0$.",
      "Compute $f'(x) = (1 - x^2)e^{-x^2/2}$ and $f''(x) = x(x^2 - 3)e^{-x^2/2}$."
    ],
    referenceSolution: "**Symmetry & Asymptotes:** $f$ is **odd** on $\\mathbb{R}$ with horizontal asymptote $y = 0$ as $x \\to \\pm\\infty$. **Extrema:** $f'(x) = (1 - x^2)e^{-x^2/2}$ gives a **global minimum** at $(-1, -e^{-1/2})$ and a **global maximum** at $(1, e^{-1/2})$. **Concavity & Inflections:** $f''(x) = x(x^2 - 3)e^{-x^2/2}$ yields three inflection points: $(-\\sqrt{3}, -\\sqrt{3}e^{-3/2})$, $(0, 0)$, and $(\\sqrt{3}, \\sqrt{3}e^{-3/2})$.",
    rubric: "Horizontal asymptote y=0, extrema at x = +/-1, and all three inflection points at x = 0, +/-sqrt(3)."
  },
  {
    id: "math-t05-11",
    topic: "Higher-Order Derivatives & Function Graphs",
    subtopic: "Complete Curve Sketching (Logarithmic Product)",
    difficulty: "Hard",
    examType: "problem",
    prompt: "Study the graph of $f(x) = x \\ln x$ on $(0, +\\infty)$: find its limits at the boundary points $0^+$ and $+\\infty$, check for asymptotes, and determine its global minimum and convexity.",
    hints: [
      "Use L'Hôpital's Rule for $\\lim_{x \\to 0^+} x \\ln x = 0$ and compute $\\lim_{x \\to +\\infty} \\frac{f(x)}{x} = +\\infty$.",
      "Compute $f'(x) = \\ln x + 1$ and $f''(x) = \\frac{1}{x}$."
    ],
    referenceSolution: "**Boundary Limits & Asymptotes:** $\\lim_{x \\to 0^+} x\\ln x = 0$ (extendable continuously to $0$), and $\\lim_{x \\to +\\infty} x\\ln x = +\\infty$ with $\\lim_{x\\to+\\infty} \\frac{x\\ln x}{x} = +\\infty$, so there are **no asymptotes**. **Monotonicity & Extrema:** $f'(x) = \\ln x + 1 = 0 \\iff x = e^{-1}$; $f$ decreases on $(0, e^{-1}]$ and increases on $[e^{-1}, +\\infty)$, attaining a **global minimum** at $(e^{-1}, -e^{-1})$. **Convexity:** $f''(x) = \\frac{1}{x} > 0$ on $(0, +\\infty)$, so $f$ is **strictly convex** everywhere.",
    rubric: "Must include limit 0 at 0+, no asymptotes, global min (1/e, -1/e), and strict convexity."
  },
  {
    id: "math-t05-12",
    topic: "Higher-Order Derivatives & Function Graphs",
    subtopic: "Complete Curve Sketching (Logarithmic Quotient)",
    difficulty: "Hard",
    examType: "problem",
    prompt: "Analyze the graph of $f(x) = \\frac{\\ln x}{x}$ on $(0, +\\infty)$: determine all asymptotes, the global maximum, intervals of concavity, and the inflection point.",
    hints: [
      "Check $x \\to 0^+$ (vertical asymptote $x = 0$) and $x \\to +\\infty$ (horizontal asymptote $y = 0$).",
      "Compute $f'(x) = \\frac{1 - \\ln x}{x^2}$ and $f''(x) = \\frac{2\\ln x - 3}{x^3}$."
    ],
    referenceSolution: "**Asymptotes:** Vertical asymptote $x = 0$ ($\\lim_{x\\to 0^+} f(x) = -\\infty$) and horizontal asymptote $y = 0$ ($\\lim_{x\\to+\\infty} f(x) = 0$). **Extrema:** $f'(x) = \\frac{1 - \\ln x}{x^2} = 0 \\iff x = e$, giving a **global maximum** at $(e, e^{-1})$. **Concavity & Inflection:** $f''(x) = \\frac{2\\ln x - 3}{x^3}$, so $f$ is **concave** on $(0, e^{3/2}]$, **convex** on $[e^{3/2}, +\\infty)$, and has an **inflection point** at $\\left(e^{3/2}, \\frac{3}{2}e^{-3/2}\\right)$.",
    rubric: "Asymptotes x=0, y=0; global max (e, 1/e); inflection point (e^(3/2), 3/(2e^(3/2)))."
  },
  {
    id: "math-t05-13",
    topic: "Higher-Order Derivatives & Function Graphs",
    subtopic: "Curve Sketching with Cusps & Vertical Tangents",
    difficulty: "Hard",
    examType: "problem",
    prompt: "Study $f(x) = \\sqrt[3]{x^2(x - 3)}$ on $\\mathbb{R}$: find its oblique asymptote, locate its local extrema, and classify the points of non-differentiability at $x = 0$ and $x = 3$.",
    hints: [
      "Write $f(x) = x\\left(1 - \\frac{3}{x}\\right)^{1/3}$ to find $m = 1$ and $q = \\lim_{x\\to\\pm\\infty} (f(x) - x) = -1$.",
      "Differentiate $f(x) = x^{2/3}(x - 3)^{1/3}$ to obtain $f'(x) = \\frac{x - 2}{x^{1/3}(x - 3)^{2/3}}$ and inspect one-sided limits of $f'(x)$ at $0$ and $3$."
    ],
    referenceSolution: "**Oblique Asymptote:** $y = x - 1$ as $x \\to \\pm\\infty$. **Derivative:** $f'(x) = \\frac{x - 2}{x^{1/3}(x - 3)^{2/3}}$ for $x \\neq 0, 3$. Sign of $f'(x)$: positive on $(-\\infty, 0)$, negative on $(0, 2)$, positive on $(2, 3)$ and $(3, +\\infty)$. Thus $(0, 0)$ is a **local maximum** with $\\lim_{x\\to 0^-} f'(x) = +\\infty$ and $\\lim_{x\\to 0^+} f'(x) = -\\infty$ (**cusp**); $(2, -\\sqrt[3]{4})$ is a **local minimum**; and $(3, 0)$ is an inflection point with $\\lim_{x\\to 3^\\pm} f'(x) = +\\infty$ (**vertical tangent**).",
    rubric: "Must identify asymptote y = x - 1, cusp at (0, 0), local min at (2, -cbrt(4)), and vertical tangent at (3, 0)."
  },
  {
    id: "math-t05-14",
    topic: "Higher-Order Derivatives & Function Graphs",
    subtopic: "Convexity Inequalities",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Prove that $f(x) = e^x$ is strictly convex on $\\mathbb{R}$, and use the definition of strict convexity to prove that for all distinct real numbers $a \\neq b$: $$e^{\\frac{a + b}{2}} < \\frac{e^a + e^b}{2}$$",
    hints: [
      "Show $f''(x) = e^x > 0$ for all $x \\in \\mathbb{R}$.",
      "Apply the strict convexity inequality $f((1 - t)a + tb) < (1 - t)f(a) + tf(b)$ with $t = \\frac{1}{2}$."
    ],
    referenceSolution: "Since $f''(x) = e^x > 0$ for all $x \\in \\mathbb{R}$, $f(x) = e^x$ is strictly convex on $\\mathbb{R}$. Setting $t = \\frac{1}{2} \\in (0, 1)$ in the strict convexity inequality for $a \\neq b$ yields: $$f\\left(\\frac{1}{2}a + \\frac{1}{2}b\\right) < \\frac{1}{2}f(a) + \\frac{1}{2}f(b) \\implies e^{\\frac{a + b}{2}} < \\frac{e^a + e^b}{2}$$",
    rubric: "Must justify strict convexity via f''(x) = e^x > 0 and set t = 1/2."
  },
  {
    id: "math-t05-15",
    topic: "Higher-Order Derivatives & Function Graphs",
    subtopic: "Concavity & Weighted AM-GM Inequality",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Using the concavity of $f(x) = \\ln x$ on $(0, +\\infty)$, prove the two-variable **Weighted AM-GM Inequality**: for any $x, y > 0$ and any $\\lambda \\in (0, 1)$, $$x^\\lambda y^{1 - \\lambda} \\le \\lambda x + (1 - \\lambda)y$$",
    hints: [
      "Compute $f''(x) = -\\frac{1}{x^2} < 0$ on $(0, +\\infty)$, so $\\ln x$ is concave.",
      "Apply $\\ln(\\lambda x + (1 - \\lambda)y) \\ge \\lambda \\ln x + (1 - \\lambda)\\ln y$ and exponentiate both sides."
    ],
    referenceSolution: "For $f(x) = \\ln x$ on $(0, +\\infty)$, $f''(x) = -\\frac{1}{x^2} < 0$, so $f$ is concave. Hence for all $x, y > 0$ and $\\lambda \\in (0, 1)$: $$\\ln\\big(\\lambda x + (1 - \\lambda)y\\big) \\ge \\lambda \\ln x + (1 - \\lambda)\\ln y = \\ln\\left(x^\\lambda y^{1 - \\lambda}\\right)$$ Since $\\exp$ is strictly increasing, exponentiating both sides gives $\\lambda x + (1 - \\lambda)y \\ge x^\\lambda y^{1 - \\lambda}$.",
    rubric: "Must verify f''(x) = -1/x^2 < 0, invoke concavity of ln, and exponentiate."
  },
  {
    id: "math-t05-16",
    topic: "Higher-Order Derivatives & Function Graphs",
    subtopic: "n-th Derivative of Rational Functions",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Find a closed formula for the $n$-th derivative $f^{(n)}(x)$ ($n \\ge 1$) of $f(x) = \\frac{1}{1 - 2x}$ for $x \\neq \\frac{1}{2}$.",
    hints: [
      "Differentiate $f(x) = (1 - 2x)^{-1}$ three times using the Chain Rule (each derivative multiplies by $-2$ and the negative exponent).",
      "Notice the signs cancel: $(-1)(-2) = +2$ at every step."
    ],
    referenceSolution: "$f'(x) = 2(1 - 2x)^{-2}$, $f''(x) = 2^2 \\cdot 2!(1 - 2x)^{-3}$, $f'''(x) = 2^3 \\cdot 3!(1 - 2x)^{-4}$. By induction: $$f^{(n)}(x) = \\frac{2^n \\cdot n!}{(1 - 2x)^{n+1}}$$",
    rubric: "Final formula (2^n * n!) / (1 - 2x)^(n+1)."
  },
  {
    id: "math-t05-17",
    topic: "Higher-Order Derivatives & Function Graphs",
    subtopic: "n-th Derivative via Partial Fractions",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Use partial fractions to find the $n$-th derivative $f^{(n)}(x)$ ($n \\ge 1$) of $f(x) = \\frac{x}{x^2 - 1}$ for $x \\neq \\pm 1$.",
    hints: [
      "Decompose $\\frac{x}{x^2 - 1} = \\frac{1}{2}\\left(\\frac{1}{x - 1} + \\frac{1}{x + 1}\\right)$.",
      "Use $\\frac{d^n}{dx^n}\\left[(x - a)^{-1}\\right] = \\frac{(-1)^n n!}{(x - a)^{n+1}}$."
    ],
    referenceSolution: "Writing $f(x) = \\frac{1}{2}\\left((x - 1)^{-1} + (x + 1)^{-1}\\right)$ and differentiating $n$ times gives: $$f^{(n)}(x) = \\frac{(-1)^n n!}{2}\\left[\\frac{1}{(x - 1)^{n+1}} + \\frac{1}{(x + 1)^{n+1}}\\right]$$",
    rubric: "Partial fraction decomposition plus accurate n-th derivative formula."
  },
  {
    id: "math-t05-18",
    topic: "Higher-Order Derivatives & Function Graphs",
    subtopic: "Inflection Points of Trigonometric Functions",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Find all interior inflection points and intervals of convexity/concavity of $f(x) = x + 2\\sin x$ on $[0, 2\\pi]$.",
    hints: [
      "Compute $f''(x) = -2\\sin x$ and analyze its sign on $(0, \\pi)$ and $(\\pi, 2\\pi)$."
    ],
    referenceSolution: "$f'(x) = 1 + 2\\cos x$ and $f''(x) = -2\\sin x$. On $(0, \\pi)$, $\\sin x > 0 \\implies f''(x) < 0$ (**concave**); on $(\\pi, 2\\pi)$, $\\sin x < 0 \\implies f''(x) > 0$ (**convex**). The unique interior inflection point is $(\\pi, \\pi)$.",
    rubric: "Concave on [0, pi], convex on [pi, 2pi], inflection point (pi, pi)."
  },
  {
    id: "math-t05-19",
    topic: "Higher-Order Derivatives & Function Graphs",
    subtopic: "Tangent Line Support Property of Convex Functions",
    difficulty: "Medium",
    examType: "theory",
    prompt: "Prove that if $f: (a, b) \\to \\mathbb{R}$ is twice differentiable with $f''(x) \\ge 0$ on $(a, b)$, then the graph of $f$ lies on or above every tangent line: $$f(x) \\ge f(x_0) + f'(x_0)(x - x_0) \\quad \\forall x, x_0 \\in (a, b)$$",
    hints: [
      "Fix $x_0 \\in (a, b)$ and take $x > x_0$ (the case $x < x_0$ is analogous). Apply Lagrange's MVT to $f$ on $[x_0, x]$ to get $c \\in (x_0, x)$ with $f(x) - f(x_0) = f'(c)(x - x_0)$.",
      "Since $f'' \\ge 0$, $f'$ is non-decreasing, so $f'(c) \\ge f'(x_0)$."
    ],
    referenceSolution: "If $x = x_0$, equality holds trivially. Suppose $x > x_0$. By Lagrange's MVT on $[x_0, x]$, there exists $c \\in (x_0, x)$ such that $f(x) - f(x_0) = f'(c)(x - x_0)$. Since $f'' \\ge 0$ on $(a, b)$, $f'$ is non-decreasing, so $c > x_0 \\implies f'(c) \\ge f'(x_0)$. Multiplying by $x - x_0 > 0$ yields $f(x) - f(x_0) \\ge f'(x_0)(x - x_0)$. Similarly, if $x < x_0$, MVT gives $c \\in (x, x_0)$ with $f'(c) \\le f'(x_0)$ and $x - x_0 < 0$, so $f'(c)(x - x_0) \\ge f'(x_0)(x - x_0)$.",
    rubric: "Must use MVT and monotonicity of f' (from f'' >= 0) for both x > x_0 and x < x_0."
  },
  {
    id: "math-t05-20",
    topic: "Higher-Order Derivatives & Function Graphs",
    subtopic: "Root Counting via Local Extrema",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Determine all values of the real parameter $k \\in \\mathbb{R}$ for which the cubic equation $x^3 - 3x + k = 0$ admits **three distinct real solutions**.",
    hints: [
      "Let $f(x) = x^3 - 3x + k$ and find its local maximum at $x = -1$ and local minimum at $x = 1$.",
      "A cubic with positive leading coefficient has three distinct real roots iff $f(\\text{local max}) > 0$ and $f(\\text{local min}) < 0$."
    ],
    referenceSolution: "$f'(x) = 3x^2 - 3 = 0 \\iff x = \\pm 1$. $f(-1) = 2 + k$ is a local maximum and $f(1) = -2 + k$ is a local minimum. Since $\\lim_{x\\to -\\infty} f(x) = -\\infty$ and $\\lim_{x\\to +\\infty} f(x) = +\\infty$, $f$ has three distinct real roots if and only if $f(-1) > 0$ and $f(1) < 0$, i.e., $2 + k > 0$ and $-2 + k < 0 \\iff k \\in (-2, 2)$.",
    rubric: "Final interval k in (-2, 2) justified via local max > 0 and local min < 0."
  },
  {
    id: "math-t05-21",
    topic: "Higher-Order Derivatives & Function Graphs",
    subtopic: "Complete Curve Sketching (Essential Singularity)",
    difficulty: "Hard",
    examType: "problem",
    prompt: "Analyze the graph of $f(x) = e^{-1/x}$ on $\\mathbb{R} \\setminus \\{0\\}$: find all one-sided limits at $0$ and $\\pm\\infty$, determine monotonicity, and find all intervals of convexity/concavity and inflection points.",
    hints: [
      "Evaluate $\\lim_{x \\to 0^-} e^{-1/x} = +\\infty$ and $\\lim_{x \\to 0^+} e^{-1/x} = 0$.",
      "Compute $f'(x) = \\frac{1}{x^2}e^{-1/x}$ and $f''(x) = \\frac{1 - 2x}{x^4}e^{-1/x}$."
    ],
    referenceSolution: "**Limits & Asymptotes:** $\\lim_{x\\to 0^-} f(x) = +\\infty$ (left vertical asymptote $x = 0$), $\\lim_{x\\to 0^+} f(x) = 0$, and $\\lim_{x\\to \\pm\\infty} f(x) = 1$ (horizontal asymptote $y = 1$). **Monotonicity:** $f'(x) = \\frac{1}{x^2}e^{-1/x} > 0$ for all $x \\neq 0$, so $f$ is strictly increasing on $(-\\infty, 0)$ and on $(0, +\\infty)$ (no extrema). **Concavity & Inflection:** $f''(x) = \\frac{1 - 2x}{x^4}e^{-1/x}$, so $f$ is **convex** on $(-\\infty, 0)$ and $(0, 1/2]$, **concave** on $[1/2, +\\infty)$, and has a unique inflection point at $\\left(\\frac{1}{2}, e^{-2}\\right)$.",
    rubric: "Must include one-sided limits at 0, horizontal asymptote y=1, strict monotonicity, and inflection point (1/2, e^(-2))."
  },
  {
    id: "math-t05-22",
    topic: "Higher-Order Derivatives & Function Graphs",
    subtopic: "Complete Curve Sketching (Inverse Trig + Linear)",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Study the graph of $f(x) = \\arctan(x) - \\frac{x}{2}$ on $\\mathbb{R}$: find its oblique asymptotes as $x \\to +\\infty$ and $x \\to -\\infty$, local extrema, and inflection point.",
    hints: [
      "Use $\\lim_{x \\to +\\infty} \\arctan x = \\frac{\\pi}{2}$ and $\\lim_{x \\to -\\infty} \\arctan x = -\\frac{\\pi}{2}$.",
      "Compute $f'(x) = \\frac{1}{1 + x^2} - \\frac{1}{2}$ and $f''(x) = -\\frac{2x}{(1 + x^2)^2}$."
    ],
    referenceSolution: "**Asymptotes:** As $x \\to +\\infty$, $f(x) - (-\\frac{1}{2}x) = \\arctan x \\to \\frac{\\pi}{2}$, giving oblique asymptote $y = -\\frac{1}{2}x + \\frac{\\pi}{2}$; as $x \\to -\\infty$, $y = -\\frac{1}{2}x - \\frac{\\pi}{2}$. **Extrema:** $f'(x) = \\frac{1 - x^2}{2(1 + x^2)} = 0 \\iff x = \\pm 1$; **local minimum** at $\\left(-1, -\\frac{\\pi}{4} + \\frac{1}{2}\\right)$ and **local maximum** at $\\left(1, \\frac{\\pi}{4} - \\frac{1}{2}\\right)$. **Inflection:** $f''(x) = -\\frac{2x}{(1 + x^2)^2}$ changes sign at $(0, 0)$ (convex for $x < 0$, concave for $x > 0$).",
    rubric: "Both oblique asymptotes, both local extrema at x = +/-1, and inflection point (0, 0)."
  },
  {
    id: "math-t05-23",
    topic: "Higher-Order Derivatives & Function Graphs",
    subtopic: "Recovering a Function from Second Derivative",
    difficulty: "Easy",
    examType: "problem",
    prompt: "A function $f: \\mathbb{R} \\to \\mathbb{R}$ satisfies $f''(x) = 12x - 6$, $f'(1) = 4$, and $f(0) = 2$. Find the explicit formula for $f(x)$ and determine whether $f$ has any local extrema.",
    hints: [
      "Integrate $f''(x)$ twice and apply the initial conditions $f'(1) = 4$ and $f(0) = 2$.",
      "Check the discriminant of the quadratic $f'(x) = 0$."
    ],
    referenceSolution: "Integrating gives $f'(x) = 6x^2 - 6x + C_1$. Using $f'(1) = 4 \\implies 6 - 6 + C_1 = 4 \\implies C_1 = 4$. Integrating again gives $f(x) = 2x^3 - 3x^2 + 4x + C_2$, and $f(0) = 2 \\implies C_2 = 2$, so $f(x) = 2x^3 - 3x^2 + 4x + 2$. Since $f'(x) = 6x^2 - 6x + 4$ has discriminant $\\Delta = (-6)^2 - 4(6)(4) = -60 < 0$, $f'(x) > 0$ for all $x \\in \\mathbb{R}$, so $f$ has **no local extrema**.",
    rubric: "Explicit cubic 2x^3 - 3x^2 + 4x + 2 and proof of no local extrema."
  },
  {
    id: "math-t05-24",
    topic: "Higher-Order Derivatives & Function Graphs",
    subtopic: "Even Rational Function & Non-Existence of Inflections",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Analyze $f(x) = \\frac{x^2 + 1}{x^2 - 4}$: determine its symmetry, all asymptotes, local extrema, and intervals of convexity/concavity.",
    hints: [
      "Rewrite $f(x) = 1 + \\frac{5}{x^2 - 4}$ to simplify differentiation.",
      "Compute $f'(x) = -\\frac{10x}{(x^2 - 4)^2}$ and $f''(x) = \\frac{10(3x^2 + 4)}{(x^2 - 4)^3}$."
    ],
    referenceSolution: "**Domain & Symmetry:** $D = \\mathbb{R} \\setminus \\{-2, 2\\}$, and $f(-x) = f(x)$ (**even**). **Asymptotes:** Vertical $x = -2$ and $x = 2$; horizontal $y = 1$. **Extrema:** $f'(x) = -\\frac{10x}{(x^2 - 4)^2} = 0 \\iff x = 0$, giving a **local maximum** at $\\left(0, -\\frac{1}{4}\\right)$. **Concavity:** $f''(x) = \\frac{10(3x^2 + 4)}{(x^2 - 4)^3}$; since $3x^2 + 4 > 0$, $f$ is **convex** on $(-\\infty, -2) \\cup (2, +\\infty)$ and **concave** on $(-2, 2)$, with **no inflection points**.",
    rubric: "Asymptotes (x = +/-2, y = 1), local max (0, -1/4), and correct concavity intervals with no inflections."
  },
  {
    id: "math-t05-25",
    topic: "Higher-Order Derivatives & Function Graphs",
    subtopic: "Jordan's Inequality via Concavity",
    difficulty: "Hard",
    examType: "problem",
    prompt: "Using the concavity of $f(x) = \\sin x$ on $\\left[0, \\frac{\\pi}{2}\\right]$ and its tangent line at $x = 0$, prove **Jordan's Inequality**: $$\\frac{2}{\\pi} x < \\sin x < x \\quad \\text{for all } x \\in \\left(0, \\frac{\\pi}{2}\\right)$$",
    hints: [
      "Show $f''(x) = -\\sin x < 0$ on $(0, \\pi/2)$, so $f$ is strictly concave on $[0, \\pi/2]$.",
      "The chord connecting $(0, 0)$ and $(\\pi/2, 1)$ has equation $y = \\frac{2}{\\pi}x$, which lies strictly below the concave graph on $(0, \\pi/2)$, while the tangent line at $x = 0$ is $y = x$, which lies strictly above it."
    ],
    referenceSolution: "On $(0, \\pi/2)$, $f''(x) = -\\sin x < 0$, so $f(x) = \\sin x$ is strictly concave on $[0, \\pi/2]$. 1) Writing $x = (1 - t)\\cdot 0 + t\\cdot\\frac{\\pi}{2}$ with $t = \\frac{2x}{\\pi} \\in (0, 1)$, strict concavity gives $\\sin x > (1 - t)\\sin 0 + t\\sin(\\pi/2) = \\frac{2}{\\pi}x$. 2) Because $f'' < 0$, the graph lies strictly below its tangent line at $x = 0$ ($y = \\sin 0 + (\\cos 0)x = x$), so $\\sin x < x$ for all $x \\in (0, \\pi/2)$.",
    rubric: "Both bounds (chord from below and tangent from above) must be proved using strict concavity of sin(x)."
  },
  {
    id: "math-t05-26",
    topic: "Higher-Order Derivatives & Function Graphs",
    subtopic: "n-th Derivatives of Sine & Logarithm",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Find compact closed-form expressions for the $n$-th derivatives ($n \\ge 1$) of: (a) $f(x) = \\sin(3x)$ on $\\mathbb{R}$, and (b) $g(x) = \\ln(x + 1)$ on $(-1, +\\infty)$.",
    hints: [
      "Use $\\cos(\\theta) = \\sin\\left(\\theta + \\frac{\\pi}{2}\\right)$ to express each derivative of $\\sin(3x)$ as a phase-shifted sine.",
      "For $g(x) = \\ln(x + 1)$, compute $g'(x) = (x + 1)^{-1}$, $g''(x) = -(x + 1)^{-2}$, $g'''(x) = 2!(x + 1)^{-3}$."
    ],
    referenceSolution: "(a) Each differentiation multiplies by $3$ and shifts the phase by $+\\frac{\\pi}{2}$: $$f^{(n)}(x) = 3^n \\sin\\left(3x + \\frac{n\\pi}{2}\\right)$$ (b) $g'(x) = (x+1)^{-1}$, $g''(x) = -1!(x+1)^{-2}$, $g'''(x) = 2!(x+1)^{-3}$, giving: $$g^{(n)}(x) = \\frac{(-1)^{n-1} (n - 1)!}{(x + 1)^n} \\quad (n \\ge 1)$$",
    rubric: "Both closed formulas 3^n sin(3x + n*pi/2) and (-1)^(n-1)(n-1)! / (x+1)^n required."
  },
  {
    id: "math-t05-27",
    topic: "Higher-Order Derivatives & Function Graphs",
    subtopic: "Complete Curve Sketching (Log-Exponential Composition)",
    difficulty: "Hard",
    examType: "problem",
    prompt: "Study the graph of $f(x) = \\ln(e^{2x} - 3e^x + 2)$: determine its domain, all vertical/horizontal/oblique asymptotes, intervals of monotonicity, and prove that $f$ is **strictly concave** on each connected component of its domain.",
    hints: [
      "Factor $e^{2x} - 3e^x + 2 = (e^x - 1)(e^x - 2) > 0$ to find $D = (-\\infty, 0) \\cup (\\ln 2, +\\infty)$.",
      "As $x \\to +\\infty$, factor out $e^{2x}$ inside $\\ln$ to find the oblique asymptote $y = 2x$.",
      "Compute $f''(x) = \\frac{e^x(-3e^{2x} + 8e^x - 6)}{(e^{2x} - 3e^x + 2)^2}$ and check the discriminant of $-3t^2 + 8t - 6$."
    ],
    referenceSolution: "**Domain:** $(e^x - 1)(e^x - 2) > 0 \\iff D = (-\\infty, 0) \\cup (\\ln 2, +\\infty)$. **Asymptotes:** Vertical $x = 0$ ($x \\to 0^-$) and $x = \\ln 2$ ($x \\to (\\ln 2)^+$); horizontal $y = \\ln 2$ as $x \\to -\\infty$; oblique $y = 2x$ as $x \\to +\\infty$ since $f(x) - 2x = \\ln(1 - 3e^{-x} + 2e^{-2x}) \\to 0$. **Monotonicity:** $f'(x) = \\frac{e^x(2e^x - 3)}{(e^x - 1)(e^x - 2)}$, strictly decreasing on $(-\\infty, 0)$ and strictly increasing on $(\\ln 2, +\\infty)$. **Concavity:** $f''(x) = \\frac{e^x(-3e^{2x} + 8e^x - 6)}{(e^{2x} - 3e^x + 2)^2} < 0$ everywhere on $D$ since $\\Delta = 64 - 72 = -8 < 0$, so $f$ is strictly concave on both intervals.",
    rubric: "Domain, all 4 asymptotes (x=0, x=ln 2, y=ln 2, y=2x), monotonicity, and proof that f''(x) < 0."
  },
  {
    id: "math-t05-28",
    topic: "Higher-Order Derivatives & Function Graphs",
    subtopic: "Horizontal Tangents & Classification",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Find all points on the curve $y = x^4 - 2x^3 + 2$ where the tangent line is horizontal, and classify each point as a local minimum, local maximum, or inflection point.",
    hints: [
      "Solve $y' = 4x^3 - 6x^2 = 2x^2(2x - 3) = 0$.",
      "Evaluate $y''(3/2)$ and $y'''(0)$."
    ],
    referenceSolution: "$y' = 2x^2(2x - 3) = 0 \\iff x = 0$ or $x = \\frac{3}{2}$. At $x = \\frac{3}{2}$: $y''(3/2) = 12(9/4) - 12(3/2) = 9 > 0$, so $\\left(\\frac{3}{2}, \\frac{5}{16}\\right)$ is a **local minimum**. At $x = 0$: $y''(0) = 0$ and $y'''(0) = -12 \\neq 0$, so $(0, 2)$ is a **horizontal inflection point**.",
    rubric: "Both points (3/2, 5/16) (local min) and (0, 2) (horizontal inflection) required."
  },
  {
    id: "math-t05-29",
    topic: "Higher-Order Derivatives & Function Graphs",
    subtopic: "Global Extrema & Inflection Points of Algebraic Curves",
    difficulty: "Medium",
    examType: "problem",
    prompt: "For $f(x) = \\frac{x}{x^2 + 1}$ on $\\mathbb{R}$, find its global maximum, global minimum, and the exact coordinates of all three inflection points.",
    hints: [
      "Compute $f'(x) = \\frac{1 - x^2}{(x^2 + 1)^2}$ and note $\\lim_{x\\to\\pm\\infty} f(x) = 0$.",
      "Compute $f''(x) = \\frac{2x(x^2 - 3)}{(x^2 + 1)^3}$."
    ],
    referenceSolution: "$f'(x) = \\frac{1 - x^2}{(x^2 + 1)^2}$ gives a **global minimum** at $\\left(-1, -\\frac{1}{2}\\right)$ and a **global maximum** at $\\left(1, \\frac{1}{2}\\right)$. Differentiating again yields $f''(x) = \\frac{2x(x^2 - 3)}{(x^2 + 1)^3}$, which changes sign at $x = -\\sqrt{3}, 0, \\sqrt{3}$. The three inflection points are $\\left(-\\sqrt{3}, -\\frac{\\sqrt{3}}{4}\\right)$, $(0, 0)$, and $\\left(\\sqrt{3}, \\frac{\\sqrt{3}}{4}\\right)$.",
    rubric: "Global min (-1, -1/2), global max (1, 1/2), and all three inflection points required."
  },
  {
    id: "math-t05-30",
    topic: "Higher-Order Derivatives & Function Graphs",
    subtopic: "Bounded Convex Functions on R",
    difficulty: "Hard",
    examType: "theory",
    prompt: "Prove that if $f: \\mathbb{R} \\to \\mathbb{R}$ is twice differentiable, **convex** ($f''(x) \\ge 0$ for all $x \\in \\mathbb{R}$), and **bounded above** ($\\exists M \\in \\mathbb{R} : f(x) \\le M$ for all $x \\in \\mathbb{R}$), then $f$ must be a **constant function**.",
    hints: [
      "Suppose for contradiction that $f$ is not constant, so there exists $x_0 \\in \\mathbb{R}$ with $f'(x_0) \\neq 0$.",
      "Use the tangent support inequality $f(x) \\ge f(x_0) + f'(x_0)(x - x_0)$ and let $x \\to +\\infty$ (if $f'(x_0) > 0$) or $x \\to -\\infty$ (if $f'(x_0) < 0$)."
    ],
    referenceSolution: "Suppose for contradiction that $f$ is not constant; then $\\exists x_0 \\in \\mathbb{R}$ with $f'(x_0) \\neq 0$. Because $f'' \\ge 0$ on $\\mathbb{R}$, $f(x) \\ge f(x_0) + f'(x_0)(x - x_0)$ for all $x \\in \\mathbb{R}$. If $f'(x_0) > 0$, taking $x \\to +\\infty$ gives $\\lim_{x\\to+\\infty} f(x) = +\\infty$; if $f'(x_0) < 0$, taking $x \\to -\\infty$ gives $\\lim_{x\\to-\\infty} f(x) = +\\infty$. Both contradict $f(x) \\le M$. Thus $f'(x) = 0$ for all $x \\in \\mathbb{R}$, so $f$ is constant.",
    rubric: "Must use convexity support line and contradiction with upper boundedness as x -> +/-infinity."
  },

  // =========================================================================
  // TOPIC 6: Integration & Improper Integrals (30 Problems)
  // =========================================================================
  {
    id: "math-t06-01",
    topic: "Integration & Improper Integrals",
    subtopic: "Fundamental Theorem of Calculus",
    difficulty: "Easy",
    examType: "theory",
    prompt: "State both parts of the **Fundamental Theorem of Calculus** for a continuous function $f: [a, b] \\to \\mathbb{R}$, and compute $F'(x)$ for $x > 0$ where $$F(x) = \\int_{2}^{x^2} \\frac{\\sin t}{t} \\, dt$$",
    hints: [
      "Part 1: $G(x) = \\int_a^x f(t)\\,dt$ is differentiable on $(a, b)$ with $G'(x) = f(x)$. Part 2: If $H' = f$, then $\\int_a^b f(t)\\,dt = H(b) - H(a)$.",
      "Apply the Chain Rule to $F(x) = G(x^2)$."
    ],
    referenceSolution: "**Part 1:** If $f \\in C([a, b])$, then $G(x) = \\int_a^x f(t)\\,dt$ is differentiable with $G'(x) = f(x)$. **Part 2:** For any antiderivative $H$ of $f$, $\\int_a^b f(t)\\,dt = H(b) - H(a)$. **Derivative:** By the Chain Rule, $$F'(x) = \\frac{\\sin(x^2)}{x^2} \\cdot (2x) = \\frac{2\\sin(x^2)}{x}$$",
    rubric: "Both parts of FTC accurately stated plus F'(x) = 2 sin(x^2) / x."
  },
  {
    id: "math-t06-02",
    topic: "Integration & Improper Integrals",
    subtopic: "Basic Antiderivatives",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Evaluate the indefinite integral on $(0, +\\infty)$: $$\\int \\left(3x^2 - \\frac{4}{x} + \\frac{2}{\\sqrt{x}} + 5e^{-2x}\\right) dx$$",
    hints: [
      "Rewrite $\\frac{2}{\\sqrt{x}} = 2x^{-1/2}$ and integrate term by term."
    ],
    referenceSolution: "$$x^3 - 4\\ln x + 4\\sqrt{x} - \\frac{5}{2}e^{-2x} + C$$",
    rubric: "All four terms integrated accurately plus + C."
  },
  {
    id: "math-t06-03",
    topic: "Integration & Improper Integrals",
    subtopic: "Integration by Substitution",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Evaluate the definite integral: $$\\int_{0}^{\\pi/4} \\tan(x) \\sec^2(x) \\, dx$$",
    hints: [
      "Substitute $u = \\tan x$, so $du = \\sec^2 x \\, dx$, and change the integration limits from $x \\in [0, \\pi/4]$ to $u \\in [0, 1]$."
    ],
    referenceSolution: "With $u = \\tan x$ and $du = \\sec^2 x \\, dx$: $$\\int_0^1 u \\, du = \\left[\\frac{u^2}{2}\\right]_0^1 = \\frac{1}{2}$$",
    rubric: "Final answer 1/2."
  },
  {
    id: "math-t06-04",
    topic: "Integration & Improper Integrals",
    subtopic: "Logarithmic Substitution",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Compute the definite integral: $$\\int_{1}^{e} \\frac{(\\ln x)^3}{x} \\, dx$$",
    hints: [
      "Let $u = \\ln x$, so $du = \\frac{1}{x} \\, dx$, with limits $u(1) = 0$ and $u(e) = 1$."
    ],
    referenceSolution: "Setting $u = \\ln x$, $du = \\frac{dx}{x}$: $$\\int_0^1 u^3 \\, du = \\left[\\frac{u^4}{4}\\right]_0^1 = \\frac{1}{4}$$",
    rubric: "Final answer 1/4."
  },
  {
    id: "math-t06-05",
    topic: "Integration & Improper Integrals",
    subtopic: "Integration by Parts (Polynomial * Log)",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Evaluate using integration by parts: $$\\int_{1}^{e} x^2 \\ln x \\, dx$$",
    hints: [
      "Choose $u = \\ln x$ ($du = \\frac{1}{x}\\,dx$) and $dv = x^2\\,dx$ ($v = \\frac{x^3}{3}$)."
    ],
    referenceSolution: "$$\\left[\\frac{x^3}{3}\\ln x\\right]_1^e - \\int_1^e \\frac{x^3}{3} \\cdot \\frac{1}{x}\\,dx = \\frac{e^3}{3} - \\left[\\frac{x^3}{9}\\right]_1^e = \\frac{e^3}{3} - \\frac{e^3 - 1}{9} = \\frac{2e^3 + 1}{9}$$",
    rubric: "Final value (2e^3 + 1)/9."
  },
  {
    id: "math-t06-06",
    topic: "Integration & Improper Integrals",
    subtopic: "Integration by Parts (Inverse Trig)",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Find the indefinite integral: $$\\int \\arctan(x) \\, dx$$",
    hints: [
      "Apply integration by parts with $u = \\arctan(x)$ and $dv = 1 \\, dx$.",
      "Use a $u$-substitution on $\\int \\frac{x}{1 + x^2} \\, dx$."
    ],
    referenceSolution: "With $u = \\arctan x$ ($du = \\frac{dx}{1 + x^2}$) and $dv = dx$ ($v = x$): $$\\int \\arctan x \\, dx = x\\arctan x - \\int \\frac{x}{1 + x^2}\\,dx = x\\arctan x - \\frac{1}{2}\\ln(1 + x^2) + C$$",
    rubric: "Both x arctan(x) and -1/2 ln(1 + x^2) + C required."
  },
  {
    id: "math-t06-07",
    topic: "Integration & Improper Integrals",
    subtopic: "Cyclic Integration by Parts",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Evaluate the indefinite integral: $$\\int e^{2x} \\cos(3x) \\, dx$$",
    hints: [
      "Integrate by parts twice to return to a multiple of the original integral $I = \\int e^{2x}\\cos(3x)\\,dx$.",
      "Solve the resulting linear equation $\\frac{13}{4}I = \\dots$ for $I$."
    ],
    referenceSolution: "Let $I = \\int e^{2x}\\cos(3x)\\,dx$. Integrating by parts twice: $$I = \\frac{1}{2}e^{2x}\\cos(3x) + \\frac{3}{2}\\left(\\frac{1}{2}e^{2x}\\sin(3x) - \\frac{3}{2}I\\right) = \\frac{1}{2}e^{2x}\\cos(3x) + \\frac{3}{4}e^{2x}\\sin(3x) - \\frac{9}{4}I$$ Solving $\\frac{13}{4}I = \\frac{e^{2x}}{4}(2\\cos 3x + 3\\sin 3x)$ gives: $$I = \\frac{e^{2x}}{13}(2\\cos 3x + 3\\sin 3x) + C$$",
    rubric: "Final antiderivative (e^(2x)/13)(2 cos 3x + 3 sin 3x) + C."
  },
  {
    id: "math-t06-08",
    topic: "Integration & Improper Integrals",
    subtopic: "Partial Fractions (Distinct Linear Factors)",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Evaluate using partial fraction decomposition: $$\\int \\frac{5x - 1}{x^2 - x - 2} \\, dx$$",
    hints: [
      "Factor $x^2 - x - 2 = (x - 2)(x + 1)$ and write $\\frac{5x - 1}{(x - 2)(x + 1)} = \\frac{A}{x - 2} + \\frac{B}{x + 1}$."
    ],
    referenceSolution: "Setting $5x - 1 = A(x + 1) + B(x - 2)$: at $x = 2$, $9 = 3A \\implies A = 3$; at $x = -1$, $-6 = -3B \\implies B = 2$. Hence: $$\\int \\left(\\frac{3}{x - 2} + \\frac{2}{x + 1}\\right) dx = 3\\ln|x - 2| + 2\\ln|x + 1| + C$$",
    rubric: "Partial fraction coefficients A = 3, B = 2 and final logarithmic integral."
  },
  {
    id: "math-t06-09",
    topic: "Integration & Improper Integrals",
    subtopic: "Rational Integrals (Polynomial Division & Irreducible Quadratic)",
    difficulty: "Hard",
    examType: "problem",
    prompt: "Compute the indefinite integral: $$\\int \\frac{x^3 + 2x + 1}{x^2 + 1} \\, dx$$",
    hints: [
      "Since $\\deg(\\text{num}) \\ge \\deg(\\text{den})$, perform polynomial division first: $x^3 + 2x + 1 = x(x^2 + 1) + (x + 1)$.",
      "Split $\\frac{x + 1}{x^2 + 1} = \\frac{x}{x^2 + 1} + \\frac{1}{x^2 + 1}$."
    ],
    referenceSolution: "$$\\int \\left(x + \\frac{x}{x^2 + 1} + \\frac{1}{x^2 + 1}\\right) dx = \\frac{1}{2}x^2 + \\frac{1}{2}\\ln(x^2 + 1) + \\arctan(x) + C$$",
    rubric: "All three terms (1/2 x^2, 1/2 ln(x^2 + 1), arctan x) + C required."
  },
  {
    id: "math-t06-10",
    topic: "Integration & Improper Integrals",
    subtopic: "Partial Fractions (Repeated Linear Factor)",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Evaluate the indefinite integral: $$\\int \\frac{2x + 3}{(x - 1)^2} \\, dx$$",
    hints: [
      "Rewrite the numerator as $2(x - 1) + 5$ and divide term by term by $(x - 1)^2$."
    ],
    referenceSolution: "$$\\int \\left(\\frac{2}{x - 1} + \\frac{5}{(x - 1)^2}\\right) dx = 2\\ln|x - 1| - \\frac{5}{x - 1} + C$$",
    rubric: "Both 2 ln|x - 1| and -5/(x - 1) + C required."
  },
  {
    id: "math-t06-11",
    topic: "Integration & Improper Integrals",
    subtopic: "Trigonometric Powers",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Evaluate the definite integral: $$\\int_{0}^{\\pi/2} \\sin^3(x) \\cos^2(x) \\, dx$$",
    hints: [
      "Save one $\\sin x$ factor for $du$ and convert $\\sin^2 x = 1 - \\cos^2 x$, then substitute $u = \\cos x$."
    ],
    referenceSolution: "Let $u = \\cos x$ ($du = -\\sin x\\,dx$): $$\\int_{0}^{\\pi/2} (1 - \\cos^2 x)\\cos^2 x \\sin x\\,dx = \\int_0^1 (u^2 - u^4)\\,du = \\left[\\frac{u^3}{3} - \\frac{u^5}{5}\\right]_0^1 = \\frac{1}{3} - \\frac{1}{5} = \\frac{2}{15}$$",
    rubric: "Final answer 2/15."
  },
  {
    id: "math-t06-12",
    topic: "Integration & Improper Integrals",
    subtopic: "Rationalizing Substitution",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Compute the definite integral: $$\\int_{0}^{3} \\frac{x}{\\sqrt{x + 1}} \\, dx$$",
    hints: [
      "Substitute $t = \\sqrt{x + 1}$, so $x = t^2 - 1$ and $dx = 2t \\, dt$, with $t$ running from $1$ to $2$."
    ],
    referenceSolution: "Setting $t = \\sqrt{x + 1}$ ($x = t^2 - 1$, $dx = 2t\\,dt$): $$\\int_1^2 \\frac{t^2 - 1}{t} \\cdot 2t\\,dt = 2\\int_1^2 (t^2 - 1)\\,dt = 2\\left[\\frac{t^3}{3} - t\\right]_1^2 = 2\\left(\\frac{2}{3} - \\left(-\\frac{2}{3}\\right)\\right) = \\frac{8}{3}$$",
    rubric: "Final value 8/3."
  },
  {
    id: "math-t06-13",
    topic: "Integration & Improper Integrals",
    subtopic: "Trigonometric Substitution",
    difficulty: "Hard",
    examType: "problem",
    prompt: "Use a trigonometric substitution to evaluate: $$\\int_{0}^{2} \\sqrt{4 - x^2} \\, dx$$",
    hints: [
      "Set $x = 2\\sin\\theta$ with $\\theta \\in [0, \\pi/2]$, so $\\sqrt{4 - x^2} = 2\\cos\\theta$ and $dx = 2\\cos\\theta \\, d\\theta$.",
      "Use the half-angle identity $\\cos^2\\theta = \\frac{1 + \\cos(2\\theta)}{2}$."
    ],
    referenceSolution: "With $x = 2\\sin\\theta$ ($dx = 2\\cos\\theta\\,d\\theta$, $\\theta \\in [0, \\pi/2]$): $$\\int_0^{\pi/2} 4\\cos^2\\theta\\,d\\theta = 2\\int_0^{\pi/2} (1 + \\cos 2\\theta)\\,d\\theta = 2\\left[\\theta + \\frac{1}{2}\\sin 2\\theta\\right]_0^{\pi/2} = \\pi$$",
    rubric: "Final value pi derived via trigonometric substitution (not geometric area formula alone)."
  },
  {
    id: "math-t06-14",
    topic: "Integration & Improper Integrals",
    subtopic: "Completing the Square in Integrals",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Evaluate the indefinite integral: $$\\int \\frac{1}{x^2 + 4x + 13} \\, dx$$",
    hints: [
      "Complete the square in the denominator: $x^2 + 4x + 13 = (x + 2)^2 + 3^2$.",
      "Recall $\\int \\frac{du}{u^2 + a^2} = \\frac{1}{a}\\arctan\\left(\\frac{u}{a}\\right) + C$."
    ],
    referenceSolution: "$$\\int \\frac{dx}{(x + 2)^2 + 9} = \\frac{1}{3}\\arctan\\left(\\frac{x + 2}{3}\\right) + C$$",
    rubric: "Exact result (1/3) arctan((x + 2)/3) + C."
  },
  {
    id: "math-t06-15",
    topic: "Integration & Improper Integrals",
    subtopic: "Area Between Curves",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Find the total area of the bounded planar region enclosed by the two parabolas $y = x^2 - 2x$ and $y = 4 - x^2$.",
    hints: [
      "Find the intersection points by solving $x^2 - 2x = 4 - x^2$.",
      "Integrate $(\\text{upper curve}) - (\\text{lower curve}) = (4 - x^2) - (x^2 - 2x)$ between the intersection points."
    ],
    referenceSolution: "Intersections: $x^2 - 2x = 4 - x^2 \\iff 2(x - 2)(x + 1) = 0 \\iff x = -1, 2$. On $[-1, 2]$, $4 - x^2 \\ge x^2 - 2x$, so: $$\\text{Area} = \\int_{-1}^2 (-2x^2 + 2x + 4)\\,dx = \\left[-\\frac{2}{3}x^3 + x^2 + 4x\\right]_{-1}^2 = \\frac{20}{3} - \\left(-\\frac{7}{3}\\right) = 9$$",
    rubric: "Intersection limits -1 and 2 plus final area 9."
  },
  {
    id: "math-t06-16",
    topic: "Integration & Improper Integrals",
    subtopic: "Mean Value Theorem for Integrals",
    difficulty: "Easy",
    examType: "theory",
    prompt: "State the **Mean Value Theorem for Integrals** and compute the integral average value of $f(x) = \\sin x$ on $[0, \\pi]$.",
    hints: [
      "If $f$ is continuous on $[a, b]$, there exists $c \\in [a, b]$ such that $\\int_a^b f(x)\\,dx = f(c)(b - a)$.",
      "Compute $\\frac{1}{\\pi - 0}\\int_0^\\pi \\sin x \\, dx$."
    ],
    referenceSolution: "**Theorem:** If $f: [a, b] \\to \\mathbb{R}$ is continuous, there exists $c \\in [a, b]$ such that $f(c) = \\frac{1}{b - a}\\int_a^b f(x)\\,dx$. **Average value:** $$\\frac{1}{\\pi}\\int_0^\\pi \\sin x\\,dx = \\frac{1}{\\pi}\\big[-\\cos x\\big]_0^\\pi = \\frac{2}{\\pi}$$",
    rubric: "Accurate statement of theorem and average value 2/pi."
  },
  {
    id: "math-t06-17",
    topic: "Integration & Improper Integrals",
    subtopic: "Limits of Integral Functions",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Evaluate the limit: $$\\lim_{x \\to 0} \\frac{\\displaystyle\\int_{0}^{x} \\sin(t^2) \\, dt}{x^3}$$",
    hints: [
      "Verify the $\\frac{0}{0}$ indeterminate form at $x = 0$ and apply L'Hôpital's Rule together with the Fundamental Theorem of Calculus."
    ],
    referenceSolution: "Since both numerator and denominator tend to $0$ as $x \\to 0$, L'Hôpital's Rule and the Fundamental Theorem of Calculus give: $$\\lim_{x \\to 0} \\frac{\\sin(x^2)}{3x^2} = \\frac{1}{3} \\lim_{x \\to 0} \\frac{\\sin(x^2)}{x^2} = \\frac{1}{3}$$",
    rubric: "Final limit 1/3 justified via L'Hopital + FTC."
  },
  {
    id: "math-t06-18",
    topic: "Integration & Improper Integrals",
    subtopic: "Symmetry in Definite Integrals",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Use even/odd symmetry properties to evaluate: $$\\int_{-\\pi/2}^{\\pi/2} \\left(x^3 \\cos x + \\sin^2 x\\right) dx$$",
    hints: [
      "Split into two integrals on the symmetric interval $[-\\pi/2, \\pi/2]$: $x^3 \\cos x$ is odd while $\\sin^2 x$ is even."
    ],
    referenceSolution: "Since $x^3 \\cos x$ is odd, $\\int_{-\\pi/2}^{\\pi/2} x^3 \\cos x\\,dx = 0$. Since $\\sin^2 x$ is even: $$\\int_{-\\pi/2}^{\\pi/2} \\sin^2 x\\,dx = 2\\int_0^{\\pi/2} \\frac{1 - \\cos 2x}{2}\\,dx = \\left[x - \\frac{1}{2}\\sin 2x\\right]_0^{\\pi/2} = \\frac{\\pi}{2}$$",
    rubric: "Final value pi/2 with explicit use of odd/even symmetry."
  },
  {
    id: "math-t06-19",
    topic: "Integration & Improper Integrals",
    subtopic: "Improper Integrals of the First Kind (p-Integrals)",
    difficulty: "Easy",
    examType: "theory",
    prompt: "Define the improper integral $\\int_a^{+\\infty} f(x) \\, dx$ for a locally integrable function $f: [a, +\\infty) \\to \\mathbb{R}$, and prove for which values of $p \\in \\mathbb{R}$ the $p$-integral $\\int_1^{+\\infty} \\frac{1}{x^p} \\, dx$ converges.",
    hints: [
      "Definition: $\\int_a^{+\\infty} f(x)\\,dx = \\lim_{b \\to +\\infty} \\int_a^b f(x)\\,dx$ when this finite limit exists.",
      "Split into $p = 1$ (logarithm) and $p \\neq 1$ (power rule)."
    ],
    referenceSolution: "**Definition:** $\\int_a^{+\\infty} f(x)\\,dx := \\lim_{b \\to +\\infty} \\int_a^b f(x)\\,dx$. **Convergence of $\\int_1^{+\\infty} x^{-p}\\,dx$:** For $p = 1$, $\\lim_{b\\to+\\infty} [\\ln x]_1^b = +\\infty$ (diverges). For $p \\neq 1$, $\\lim_{b\\to+\\infty} \\left[\\frac{x^{1-p}}{1-p}\\right]_1^b = \\lim_{b\\to+\\infty} \\frac{b^{1-p} - 1}{1 - p}$, which is finite if and only if $1 - p < 0 \\iff p > 1$ (with value $\\frac{1}{p - 1}$).",
    rubric: "Definition as limit b -> +inf, separate p = 1 case, and conclusion p > 1."
  },
  {
    id: "math-t06-20",
    topic: "Integration & Improper Integrals",
    subtopic: "Improper Integrals of the Second Kind",
    difficulty: "Easy",
    examType: "theory",
    prompt: "Define the improper integral $\\int_a^b f(x) \\, dx$ when $f$ is continuous on $(a, b]$ and unbounded as $x \\to a^+$, and determine for which $p \\in \\mathbb{R}$ the integral $\\int_0^1 \\frac{1}{x^p} \\, dx$ converges.",
    hints: [
      "Definition: $\\int_a^b f(x)\\,dx = \\lim_{\\varepsilon \\to 0^+} \\int_{a + \\varepsilon}^b f(x)\\,dx$.",
      "Check $p = 1$ and $p \\neq 1$ as $\\varepsilon \\to 0^+$."
    ],
    referenceSolution: "**Definition:** $\\int_a^b f(x)\\,dx := \\lim_{\\varepsilon \\to 0^+} \\int_{a+\\varepsilon}^b f(x)\\,dx$. **Convergence of $\\int_0^1 x^{-p}\\,dx$:** For $p = 1$, $\\lim_{\\varepsilon \\to 0^+} (-\\ln \\varepsilon) = +\\infty$ (diverges). For $p \\neq 1$, $\\lim_{\\varepsilon \\to 0^+} \\frac{1 - \\varepsilon^{1-p}}{1 - p}$ converges finitely if and only if $1 - p > 0 \\iff p < 1$ (with value $\\frac{1}{1 - p}$).",
    rubric: "Definition via right-hand limit at a+ and conclusion p < 1."
  },
  {
    id: "math-t06-21",
    topic: "Integration & Improper Integrals",
    subtopic: "Evaluating Type I Improper Integrals",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Determine whether the improper integral converges, and if so compute its exact value: $$\\int_{0}^{+\\infty} x e^{-3x} \\, dx$$",
    hints: [
      "Compute $\\int_0^b x e^{-3x} \\, dx$ via integration by parts and let $b \\to +\\infty$."
    ],
    referenceSolution: "$$\\int_0^b x e^{-3x}\\,dx = \\left[-\\frac{1}{3}x e^{-3x} - \\frac{1}{9}e^{-3x}\\right]_0^b = -\\frac{b}{3e^{3b}} - \\frac{1}{9e^{3b}} + \\frac{1}{9}$$ Letting $b \\to +\\infty$ (using $\\lim_{b\\to+\\infty} b e^{-3b} = 0$), the integral **converges** to $\\frac{1}{9}$.",
    rubric: "Must explicitly take limit b -> +inf and obtain 1/9."
  },
  {
    id: "math-t06-22",
    topic: "Integration & Improper Integrals",
    subtopic: "Doubly Infinite Improper Integrals",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Evaluate the doubly infinite improper integral: $$\\int_{-\\infty}^{+\\infty} \\frac{1}{x^2 + 4x + 8} \\, dx$$",
    hints: [
      "Split at $x = 0$ into $\\int_{-\\infty}^0$ and $\\int_0^{+\\infty}$ and complete the square: $x^2 + 4x + 8 = (x + 2)^2 + 4$."
    ],
    referenceSolution: "Splitting at $x = 0$ and completing the square: $$\\lim_{a\\to -\\infty} \\left[\\frac{1}{2}\\arctan\\left(\\frac{x+2}{2}\\right)\\right]_a^0 + \\lim_{b\\to +\\infty} \\left[\\frac{1}{2}\\arctan\\left(\\frac{x+2}{2}\\right)\\right]_0^b = \\frac{1}{2}\\left(\\frac{\\pi}{4} + \\frac{\\pi}{2}\\right) + \\frac{1}{2}\\left(\\frac{\\pi}{2} - \\frac{\\pi}{4}\\right) = \\frac{\\pi}{2}$$",
    rubric: "Final value pi/2 with proper splitting at an interior point."
  },
  {
    id: "math-t06-23",
    topic: "Integration & Improper Integrals",
    subtopic: "Evaluating Type II Improper Integrals",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Determine whether the improper integral converges and compute its value: $$\\int_{0}^{4} \\frac{1}{\\sqrt{4 - x}} \\, dx$$",
    hints: [
      "Note the vertical asymptote at $x = 4^-$ and evaluate $\\lim_{b \\to 4^-} \\int_0^b (4 - x)^{-1/2} \\, dx$."
    ],
    referenceSolution: "$$\\lim_{b \\to 4^-} \\int_0^b (4 - x)^{-1/2}\\,dx = \\lim_{b \\to 4^-} \\left[-2\\sqrt{4 - x}\\right]_0^b = \\lim_{b \\to 4^-} (-2\\sqrt{4 - b} + 4) = 4$$ The integral **converges** to $4$.",
    rubric: "Limit b -> 4- and final value 4 required."
  },
  {
    id: "math-t06-24",
    topic: "Integration & Improper Integrals",
    subtopic: "Improper Integrals with Interior Singularities",
    difficulty: "Hard",
    examType: "problem",
    prompt: "Determine whether the improper integral converges, and if so evaluate it: $$\\int_{-1}^{8} \\frac{1}{\\sqrt[3]{x}} \\, dx$$",
    hints: [
      "The integrand is unbounded at $x = 0 \\in (-1, 8)$, so split into $\\lim_{\\varepsilon \\to 0^-} \\int_{-1}^{\\varepsilon} x^{-1/3}\\,dx + \\lim_{\\delta \\to 0^+} \\int_{\\delta}^{8} x^{-1/3}\\,dx$."
    ],
    referenceSolution: "Splitting at the interior singularity $x = 0$: $$\\lim_{\\varepsilon \\to 0^-} \\left[\\frac{3}{2}x^{2/3}\\right]_{-1}^{\\varepsilon} + \\lim_{\\delta \\to 0^+} \\left[\\frac{3}{2}x^{2/3}\\right]_{\\delta}^{8} = \\left(0 - \\frac{3}{2}\\right) + \\left(\\frac{3}{2}(4) - 0\\right) = -\\frac{3}{2} + 6 = \\frac{9}{2}$$ Both one-sided limits exist finitely, so the integral **converges** to $\\frac{9}{2}$.",
    rubric: "Must split at x = 0 into two independent limits and obtain 9/2."
  },
  {
    id: "math-t06-25",
    topic: "Integration & Improper Integrals",
    subtopic: "Bertrand-Type Logarithmic Improper Integrals",
    difficulty: "Hard",
    examType: "problem",
    prompt: "Evaluate $\\int_{e}^{+\\infty} \\frac{1}{x(\\ln x)^2} \\, dx$, and determine whether $\\int_{e}^{+\\infty} \\frac{1}{x\\ln x} \\, dx$ converges or diverges.",
    hints: [
      "Substitute $u = \\ln x$, $du = \\frac{1}{x} \\, dx$ in both integrals."
    ],
    referenceSolution: "1) With $u = \\ln x$: $\\int_e^{+\\infty} \\frac{dx}{x(\\ln x)^2} = \\lim_{b\\to+\\infty} \\left[-\\frac{1}{\\ln x}\\right]_e^b = \\lim_{b\\to+\\infty} \\left(1 - \\frac{1}{\\ln b}\\right) = 1$ (**converges** to $1$). 2) $\\int_e^{+\\infty} \\frac{dx}{x\\ln x} = \\lim_{b\\to+\\infty} \\big[\\ln(\\ln x)\\big]_e^b = \\lim_{b\\to+\\infty} \\ln(\\ln b) = +\\infty$ (**diverges**).",
    rubric: "First integral = 1 (convergent), second integral = +inf (divergent)."
  },
  {
    id: "math-t06-26",
    topic: "Integration & Improper Integrals",
    subtopic: "Direct Comparison Test for Improper Integrals",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Use the **Direct Comparison Test** to determine whether the improper integral converges or diverges: $$\\int_{1}^{+\\infty} \\frac{2 + \\sin x}{x^2 + 1} \\, dx$$",
    hints: [
      "Notice the integrand is strictly positive since $2 + \\sin x \\ge 1 > 0$.",
      "Bound $0 < \\frac{2 + \\sin x}{x^2 + 1} \\le \\frac{3}{x^2}$ for all $x \\ge 1$."
    ],
    referenceSolution: "For all $x \\ge 1$, $2 + \\sin x \\ge 1 > 0$, so the integrand is positive and satisfies $$0 < \\frac{2 + \\sin x}{x^2 + 1} \\le \\frac{3}{x^2}$$ Because $\\int_1^{+\\infty} \\frac{3}{x^2}\\,dx = 3 < +\\infty$ (convergent $p$-integral with $p = 2 > 1$), the given integral **converges** by the Direct Comparison Test.",
    rubric: "Must verify positivity of integrand and exhibit convergent upper bound such as 3/x^2."
  },
  {
    id: "math-t06-27",
    topic: "Integration & Improper Integrals",
    subtopic: "Asymptotic Comparison Test (at Infinity)",
    difficulty: "Hard",
    examType: "problem",
    prompt: "Use the **Asymptotic (Limit) Comparison Test** to determine whether the following integral converges or diverges: $$\\int_{1}^{+\\infty} \\frac{\\sqrt{x} + 1}{x^2 + 3x + 5} \\, dx$$",
    hints: [
      "As $x \\to +\\infty$, compare the positive integrand $f(x)$ with $g(x) = \\frac{\\sqrt{x}}{x^2} = \\frac{1}{x^{3/2}}$."
    ],
    referenceSolution: "Both $f(x) = \\frac{\\sqrt{x} + 1}{x^2 + 3x + 5}$ and $g(x) = \\frac{1}{x^{3/2}}$ are strictly positive on $[1, +\\infty)$, and $$\\lim_{x \\to +\\infty} \\frac{f(x)}{g(x)} = \\lim_{x \\to +\\infty} \\frac{x^2 + x^{3/2}}{x^2 + 3x + 5} = 1 \\in (0, +\\infty)$$ Since $\\int_1^{+\\infty} \\frac{1}{x^{3/2}}\\,dx$ converges ($p = \\frac{3}{2} > 1$), the given integral **converges** by the Limit Comparison Test.",
    rubric: "Asymptotic comparison with 1/x^(3/2), limit = 1, and p = 3/2 > 1 required."
  },
  {
    id: "math-t06-28",
    topic: "Integration & Improper Integrals",
    subtopic: "Asymptotic Comparison Test (Near Singularity)",
    difficulty: "Hard",
    examType: "problem",
    prompt: "Determine whether the improper integral converges or diverges using asymptotic comparison near $x = 0^+$: $$\\int_{0}^{1} \\frac{1}{\\sqrt{\\sin x}} \\, dx$$",
    hints: [
      "As $x \\to 0^+$, $\\sin x \\sim x$, so compare $f(x) = \\frac{1}{\\sqrt{\\sin x}}$ with $g(x) = \\frac{1}{\\sqrt{x}} = \\frac{1}{x^{1/2}}$."
    ],
    referenceSolution: "On $(0, 1]$, both $f(x) = \\frac{1}{\\sqrt{\\sin x}}$ and $g(x) = \\frac{1}{x^{1/2}}$ are positive, and $$\\lim_{x \\to 0^+} \\frac{f(x)}{g(x)} = \\lim_{x \\to 0^+} \\sqrt{\\frac{x}{\\sin x}} = 1 \\in (0, +\\infty)$$ Since $\\int_0^1 \\frac{1}{x^{1/2}}\\,dx$ converges ($p = \\frac{1}{2} < 1$), the given integral **converges**.",
    rubric: "Asymptotic comparison with 1/sqrt(x) near 0+ and p = 1/2 < 1 required."
  },
  {
    id: "math-t06-29",
    topic: "Integration & Improper Integrals",
    subtopic: "Parametric Improper Integrals",
    difficulty: "Hard",
    examType: "problem",
    prompt: "Find all real values of $\\alpha \\in \\mathbb{R}$ for which the doubly improper integral converges: $$\\int_{0}^{+\\infty} \\frac{x^\\alpha}{1 + x^3} \\, dx$$",
    hints: [
      "Split into $\\int_0^1 \\frac{x^\\alpha}{1 + x^3}\\,dx + \\int_1^{+\\infty} \\frac{x^\\alpha}{1 + x^3}\\,dx$.",
      "Near $x = 0^+$, the integrand behaves like $\\frac{1}{x^{-\\alpha}}$; as $x \\to +\\infty$, it behaves like $\\frac{1}{x^{3 - \\alpha}}$."
    ],
    referenceSolution: "Split at $x = 1$: (1) Near $x = 0^+$, $\\frac{x^\\alpha}{1 + x^3} \\sim x^\\alpha = \\frac{1}{x^{-\\alpha}}$, which converges iff $-\\alpha < 1 \\iff \\alpha > -1$. (2) As $x \\to +\\infty$, $\\frac{x^\\alpha}{1 + x^3} \\sim \\frac{x^\\alpha}{x^3} = \\frac{1}{x^{3 - \\alpha}}$, which converges iff $3 - \\alpha > 1 \\iff \\alpha < 2$. Combining both conditions gives $\\alpha \\in (-1, 2)$.",
    rubric: "Must analyze both endpoints 0+ (alpha > -1) and +inf (alpha < 2) to get (-1, 2)."
  },
  {
    id: "math-t06-30",
    topic: "Integration & Improper Integrals",
    subtopic: "Exponential-Radical Substitution",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Evaluate the definite integral: $$\\int_{0}^{\\ln 2} \\sqrt{e^x - 1} \\, dx$$",
    hints: [
      "Substitute $u = \\sqrt{e^x - 1}$, so $e^x = u^2 + 1$ and $dx = \\frac{2u}{u^2 + 1} \\, du$.",
      "Divide $2u^2$ by $u^2 + 1$: $\\frac{2u^2}{u^2 + 1} = 2 - \\frac{2}{u^2 + 1}$."
    ],
    referenceSolution: "Let $u = \\sqrt{e^x - 1}$, giving $u^2 = e^x - 1 \\implies dx = \\frac{2u}{u^2 + 1}\\,du$, with $u(0) = 0$ and $u(\\ln 2) = 1$: $$\\int_0^1 \\frac{2u^2}{u^2 + 1}\\,du = 2\\int_0^1 \\left(1 - \\frac{1}{u^2 + 1}\\right) du = 2\\big[u - \\arctan u\\big]_0^1 = 2\\left(1 - \\frac{\\pi}{4}\\right) = 2 - \\frac{\\pi}{2}$$",
    rubric: "Final exact value 2 - pi/2."
  },
  // =========================================================================
  // TOPIC 7: Linear Systems & Gaussian Elimination (30 Problems)
  // =========================================================================
  {
    id: "math-t07-01",
    topic: "Linear Systems & Gaussian Elimination",
    subtopic: "Rouché-Capelli Theorem",
    difficulty: "Easy",
    examType: "theory",
    prompt: "State the **Rouché-Capelli Theorem** for a linear system $A\\mathbf{x} = \\mathbf{b}$ of $m$ equations in $n$ unknowns, detailing all three cases (inconsistent, unique solution, infinitely many solutions) in terms of $\\operatorname{rank}(A)$, $\\operatorname{rank}([A \\mid \\mathbf{b}])$, and $n$.",
    hints: [
      "Compare $\\operatorname{rank}(A)$ with the rank of the augmented matrix $\\operatorname{rank}([A \\mid \\mathbf{b}])$.",
      "When the system is consistent, the number of free parameters equals $n - \\operatorname{rank}(A)$."
    ],
    referenceSolution: "**Rouché-Capelli Theorem:** A linear system $A\\mathbf{x} = \\mathbf{b}$ ($A \\in \\mathbb{R}^{m \\times n}$) is **consistent** (has at least one solution) if and only if $\\operatorname{rank}(A) = \\operatorname{rank}([A \\mid \\mathbf{b}])$. Specifically: (1) If $\\operatorname{rank}(A) < \\operatorname{rank}([A \\mid \\mathbf{b}])$, the system is **inconsistent** (no solutions). (2) If $\\operatorname{rank}(A) = \\operatorname{rank}([A \\mid \\mathbf{b}]) = n$, the system has a **unique solution**. (3) If $\\operatorname{rank}(A) = \\operatorname{rank}([A \\mid \\mathbf{b}]) = r < n$, the system admits $\\infty^{n - r}$ solutions (depending on $n - r$ free parameters).",
    rubric: "All three rank conditions (inconsistent, unique, infinitely many with n - r free variables) must be stated accurately."
  },
  {
    id: "math-t07-02",
    topic: "Linear Systems & Gaussian Elimination",
    subtopic: "Elementary Row Operations & RREF",
    difficulty: "Easy",
    examType: "theory",
    prompt: "List the three **elementary row operations** on an augmented matrix and explain why they do not alter the solution set of a linear system. Define **Reduced Row Echelon Form (RREF)**.",
    hints: [
      "The three operations are: (1) swapping two rows, (2) multiplying a row by a nonzero scalar $c \\neq 0$, (3) adding a multiple of one row to another row.",
      "Each elementary row operation is reversible by an inverse elementary row operation."
    ],
    referenceSolution: "**Elementary Row Operations:** (1) Swap $R_i \\leftrightarrow R_j$; (2) Scale $R_i \\leftarrow c R_i$ ($c \\neq 0$); (3) Replace $R_i \\leftarrow R_i + k R_j$ ($i \\neq j$). Because each operation corresponds to left-multiplication by an invertible elementary matrix (or is algebraically reversible), the solution set is preserved. **RREF:** A matrix is in RREF if: (a) all zero rows are at the bottom; (b) the leading nonzero entry (pivot) of each nonzero row is $1$; (c) each pivot is strictly to the right of the pivot in the row above; and (d) each pivot is the only nonzero entry in its column.",
    rubric: "Must list all 3 row operations (noting c != 0), justify equivalence, and state all 4 RREF conditions."
  },
  {
    id: "math-t07-03",
    topic: "Linear Systems & Gaussian Elimination",
    subtopic: "Gaussian Elimination (3x3 Unique Solution)",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Use Gaussian elimination to solve the linear system: $$\\begin{cases} x + 2y - z = 3 \\\\ 2x + 5y + z = 11 \\\\ -x + y + 4z = 6 \\end{cases}$$",
    hints: [
      "Eliminate $x$ from Rows 2 and 3 using $R_2 \\leftarrow R_2 - 2R_1$ and $R_3 \\leftarrow R_3 + R_1$.",
      "Use the new Row 2 to eliminate $y$ from Row 3, then back-substitute."
    ],
    referenceSolution: "Augmented matrix reduction: $\\begin{bmatrix} 1 & 2 & -1 & 3 \\\\ 2 & 5 & 1 & 11 \\\\ -1 & 1 & 4 & 6 \\end{bmatrix} \\xrightarrow{\\substack{R_2 - 2R_1 \\\\ R_3 + R_1}} \\begin{bmatrix} 1 & 2 & -1 & 3 \\\\ 0 & 1 & 3 & 5 \\\\ 0 & 3 & 3 & 9 \\end{bmatrix} \\xrightarrow{R_3 - 3R_2} \\begin{bmatrix} 1 & 2 & -1 & 3 \\\\ 0 & 1 & 3 & 5 \\\\ 0 & 0 & -6 & -6 \\end{bmatrix}$. Back-substituting gives $z = 1$, $y = 5 - 3(1) = 2$, and $x = 3 - 2(2) + 1 = 0$. Unique solution: $(x, y, z) = (0, 2, 1)$.",
    rubric: "Unique solution (0, 2, 1) obtained via row reduction."
  },
  {
    id: "math-t07-04",
    topic: "Linear Systems & Gaussian Elimination",
    subtopic: "Infinitely Many Solutions & Parametric Form",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Find the Reduced Row Echelon Form (RREF) of the augmented matrix and write the general solution in parametric vector form: $$\\begin{cases} x_1 + 2x_2 - x_3 + 3x_4 = 4 \\\\ 2x_1 + 4x_2 - x_3 + 5x_4 = 7 \\\\ -x_1 - 2x_2 + 2x_3 - 4x_4 = -5 \\end{cases}$$",
    hints: [
      "Notice $x_2$ and $x_4$ will be non-pivot (free) variables after row reduction.",
      "Express the pivot variables $x_1$ and $x_3$ in terms of parameters $s = x_2$ and $t = x_4$."
    ],
    referenceSolution: "Row reducing: $\\begin{bmatrix} 1 & 2 & -1 & 3 & 4 \\\\ 2 & 4 & -1 & 5 & 7 \\\\ -1 & -2 & 2 & -4 & -5 \\end{bmatrix} \\to \\begin{bmatrix} 1 & 2 & -1 & 3 & 4 \\\\ 0 & 0 & 1 & -1 & -1 \\\\ 0 & 0 & 1 & -1 & -1 \\end{bmatrix} \\xrightarrow{\\text{RREF}} \\begin{bmatrix} 1 & 2 & 0 & 2 & 3 \\\\ 0 & 0 & 1 & -1 & -1 \\\\ 0 & 0 & 0 & 0 & 0 \\end{bmatrix}$. Setting $x_2 = s, x_4 = t \\in \\mathbb{R}$, we get $x_1 = 3 - 2s - 2t$ and $x_3 = -1 + t$, so: $$\\mathbf{x} = \\begin{bmatrix} 3 \\\\ 0 \\\\ -1 \\\\ 0 \\end{bmatrix} + s\\begin{bmatrix} -2 \\\\ 1 \\\\ 0 \\\\ 0 \\end{bmatrix} + t\\begin{bmatrix} -2 \\\\ 0 \\\\ 1 \\\\ 1 \\end{bmatrix}, \\quad s, t \\in \\mathbb{R}$$",
    rubric: "Accurate RREF and parametric vector solution with two free parameters."
  },
  {
    id: "math-t07-05",
    topic: "Linear Systems & Gaussian Elimination",
    subtopic: "Inconsistent Linear Systems",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Determine whether the following system is consistent or inconsistent using Gaussian elimination and the Rouché-Capelli Theorem: $$\\begin{cases} x - y + 2z = 4 \\\\ 2x + y - z = 1 \\\\ 4x - y + 3z = 10 \\end{cases}$$",
    hints: [
      "Notice that $2R_1 + R_2$ has the exact same left-hand side as $R_3$."
    ],
    referenceSolution: "Applying $R_2 \\leftarrow R_2 - 2R_1$ and $R_3 \\leftarrow R_3 - 4R_1$, then $R_3 \\leftarrow R_3 - R_2$: $$\\begin{bmatrix} 1 & -1 & 2 & 4 \\\\ 0 & 3 & -5 & -7 \\\\ 0 & 3 & -5 & -6 \\end{bmatrix} \\to \\begin{bmatrix} 1 & -1 & 2 & 4 \\\\ 0 & 3 & -5 & -7 \\\\ 0 & 0 & 0 & 1 \\end{bmatrix}$$ Since $\\operatorname{rank}(A) = 2 < 3 = \\operatorname{rank}([A \\mid \\mathbf{b}])$, the system is **inconsistent** (no solutions).",
    rubric: "Must exhibit the inconsistent row [0 0 0 | 1] and cite rank(A) = 2 < rank([A|b]) = 3."
  },
  {
    id: "math-t07-06",
    topic: "Linear Systems & Gaussian Elimination",
    subtopic: "Linear System with One Parameter",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Discuss the existence and number of solutions of the linear system as a function of the real parameter $k \\in \\mathbb{R}$, and find the solutions whenever the system is consistent: $$\\begin{cases} x + y + kz = 1 \\\\ x + ky + z = 1 \\\\ kx + y + z = 1 \\end{cases}$$",
    hints: [
      "Compute $\\det(A) = (k + 2)(k - 1)^2$ (or row reduce by subtracting $R_1$ from $R_2$ and $R_3$).",
      "Analyze separately the critical values $k = 1$ and $k = -2$, and the generic case $k \\notin \\{1, -2\\}$."
    ],
    referenceSolution: "We have $\\det(A) = 1(k^2 - 1) - 1(1 - k) + k(1 - k^2) = (k - 1)^2(k + 2)$. **Case 1 ($k \\neq 1, k \\neq -2$):** $\\operatorname{rank}(A) = 3$, unique solution by symmetry: $x = y = z = \\frac{1}{k + 2}$. **Case 2 ($k = 1$):** All three equations reduce to $x + y + z = 1$, so $\\operatorname{rank}(A) = \\operatorname{rank}([A \\mid \\mathbf{b}]) = 1$, giving $\\infty^2$ solutions $(1 - s - t, s, t)$ for $s, t \\in \\mathbb{R}$. **Case 3 ($k = -2$):** Summing all three equations gives $0 = 3$, so $\\operatorname{rank}(A) = 2 < 3 = \\operatorname{rank}([A \\mid \\mathbf{b}])$ (**inconsistent**).",
    rubric: "All three cases (k != 1,-2; k = 1; k = -2) and explicit formulas for consistent cases required."
  },
  {
    id: "math-t07-07",
    topic: "Linear Systems & Gaussian Elimination",
    subtopic: "Linear System with Two Parameters",
    difficulty: "Hard",
    examType: "problem",
    prompt: "Determine for which values of $a, b \\in \\mathbb{R}$ the following linear system has (i) no solution, (ii) a unique solution, and (iii) infinitely many solutions: $$\\begin{cases} x + 2y - z = 2 \\\\ 2x + 5y + z = 5 \\\\ x + 3y + az = b \\end{cases}$$",
    hints: [
      "Perform $R_2 \\leftarrow R_2 - 2R_1$ and $R_3 \\leftarrow R_3 - R_1$, then $R_3 \\leftarrow R_3 - R_2$."
    ],
    referenceSolution: "Row reduction: $\\begin{bmatrix} 1 & 2 & -1 & 2 \\\\ 0 & 1 & 3 & 1 \\\\ 0 & 1 & a + 1 & b - 2 \\end{bmatrix} \\xrightarrow{R_3 - R_2} \\begin{bmatrix} 1 & 2 & -1 & 2 \\\\ 0 & 1 & 3 & 1 \\\\ 0 & 0 & a - 2 & b - 3 \\end{bmatrix}$. (i) **No solution:** $a = 2$ and $b \\neq 3$ ($\\operatorname{rank}(A) = 2 < 3 = \\operatorname{rank}([A \\mid \\mathbf{b}])$). (ii) **Unique solution:** $a \\neq 2$ and any $b \\in \\mathbb{R}$ ($\\operatorname{rank}(A) = \\operatorname{rank}([A \\mid \\mathbf{b}]) = 3$). (iii) **Infinitely many solutions:** $a = 2$ and $b = 3$ ($\\operatorname{rank}(A) = \\operatorname{rank}([A \\mid \\mathbf{b}]) = 2 < 3$, giving $\\infty^1$ solutions).",
    rubric: "All three regimes in terms of a = 2 vs a != 2 and b = 3 vs b != 3 required."
  },
  {
    id: "math-t07-08",
    topic: "Linear Systems & Gaussian Elimination",
    subtopic: "Homogeneous Linear Systems & Null Space",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Solve the homogeneous linear system $A\\mathbf{x} = \\mathbf{0}$ and find a basis for its solution space: $$\\begin{cases} x_1 - 2x_2 + 3x_3 - x_4 = 0 \\\\ 2x_1 - 4x_2 + 7x_3 + x_4 = 0 \\\\ 3x_1 - 6x_2 + 10x_3 = 0 \\end{cases}$$",
    hints: [
      "Notice $R_3 = R_1 + R_2$, so the third equation is redundant.",
      "Reduce to RREF to identify the two free variables $x_2$ and $x_4$."
    ],
    referenceSolution: "Row reducing: $\\begin{bmatrix} 1 & -2 & 3 & -1 \\\\ 2 & -4 & 7 & 1 \\\\ 3 & -6 & 10 & 0 \\end{bmatrix} \\to \\begin{bmatrix} 1 & -2 & 3 & -1 \\\\ 0 & 0 & 1 & 3 \\\\ 0 & 0 & 0 & 0 \\end{bmatrix} \\xrightarrow{\\text{RREF}} \\begin{bmatrix} 1 & -2 & 0 & -10 \\\\ 0 & 0 & 1 & 3 \\\\ 0 & 0 & 0 & 0 \\end{bmatrix}$. Setting $x_2 = s, x_4 = t$: $\\mathbf{x} = s(2, 1, 0, 0)^T + t(10, 0, -3, 1)^T$. A basis of $\\ker(A)$ is $\\{(2, 1, 0, 0)^T,\\; (10, 0, -3, 1)^T\\}$.",
    rubric: "Parametric solution and two linearly independent basis vectors required."
  },
  {
    id: "math-t07-09",
    topic: "Linear Systems & Gaussian Elimination",
    subtopic: "Structure of General Solution of Ax = b",
    difficulty: "Medium",
    examType: "theory",
    prompt: "Prove that if $\\mathbf{x}_p$ is a particular solution of the consistent non-homogeneous linear system $A\\mathbf{x} = \\mathbf{b}$, then every solution $\\mathbf{x}$ of $A\\mathbf{x} = \\mathbf{b}$ can be written as $\\mathbf{x} = \\mathbf{x}_p + \\mathbf{x}_h$, where $\\mathbf{x}_h \\in \\ker(A)$ satisfies $A\\mathbf{x}_h = \\mathbf{0}$.",
    hints: [
      "Verify both directions: (1) if $A\\mathbf{x}_h = \\mathbf{0}$, compute $A(\\mathbf{x}_p + \\mathbf{x}_h)$; (2) if $A\\mathbf{x} = \\mathbf{b}$, set $\\mathbf{x}_h = \\mathbf{x} - \\mathbf{x}_p$ and compute $A\\mathbf{x}_h$."
    ],
    referenceSolution: "(1) If $\\mathbf{x}_h \\in \\ker(A)$, then by linearity of matrix multiplication, $A(\\mathbf{x}_p + \\mathbf{x}_h) = A\\mathbf{x}_p + A\\mathbf{x}_h = \\mathbf{b} + \\mathbf{0} = \\mathbf{b}$, so $\\mathbf{x}_p + \\mathbf{x}_h$ solves $A\\mathbf{x} = \\mathbf{b}$. (2) Conversely, if $A\\mathbf{x} = \\mathbf{b}$, define $\\mathbf{x}_h := \\mathbf{x} - \\mathbf{x}_p$. Then $A\\mathbf{x}_h = A\\mathbf{x} - A\\mathbf{x}_p = \\mathbf{b} - \\mathbf{b} = \\mathbf{0}$, so $\\mathbf{x}_h \\in \\ker(A)$ and $\\mathbf{x} = \\mathbf{x}_p + \\mathbf{x}_h$.",
    rubric: "Both inclusions must be proven using linearity of matrix-vector multiplication."
  },
  {
    id: "math-t07-10",
    topic: "Linear Systems & Gaussian Elimination",
    subtopic: "Cramer's Rule",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Use **Cramer's Rule** to solve the $3 \\times 3$ linear system: $$\\begin{cases} 2x + y - z = 1 \\\\ x - y + 2z = 3 \\\\ 3x + 2y + z = 4 \\end{cases}$$",
    hints: [
      "Compute $\\det(A)$ first to confirm $\\det(A) \\neq 0$.",
      "Replace the 1st, 2nd, and 3rd columns of $A$ by $\\mathbf{b} = (1, 3, 4)^T$ to compute $\\det(A_x), \\det(A_y), \\det(A_z)$."
    ],
    referenceSolution: "$\\det(A) = \\det\\begin{bmatrix} 2 & 1 & -1 \\\\ 1 & -1 & 2 \\\\ 3 & 2 & 1 \\end{bmatrix} = 2(-1 - 4) - 1(1 - 6) - 1(2 + 3) = -10 + 5 - 5 = -10 \\neq 0$. Next, $\\det(A_x) = \\det\\begin{bmatrix} 1 & 1 & -1 \\\\ 3 & -1 & 2 \\\\ 4 & 2 & 1 \\end{bmatrix} = -5$, $\\det(A_y) = \\det\\begin{bmatrix} 2 & 1 & -1 \\\\ 1 & 3 & 2 \\\\ 3 & 4 & 1 \\end{bmatrix} = -10$, and $\\det(A_z) = \\det\\begin{bmatrix} 2 & 1 & 1 \\\\ 1 & -1 & 3 \\\\ 3 & 2 & 4 \\end{bmatrix} = -10$. Thus $x = \\frac{-5}{-10} = \\frac{1}{2}$, $y = \\frac{-10}{-10} = 1$, $z = \\frac{-10}{-10} = 1$.",
    rubric: "Determinants det(A) = -10, det(A_x) = -5, det(A_y) = -10, det(A_z) = -10 and solution (1/2, 1, 1)."
  },
  {
    id: "math-t07-11",
    topic: "Linear Systems & Gaussian Elimination",
    subtopic: "Gauss-Jordan Matrix Inversion",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Use **Gauss-Jordan elimination** on $[A \\mid I_3]$ to find the inverse $A^{-1}$ of: $$A = \\begin{bmatrix} 1 & 2 & 1 \\\\ 2 & 5 & 3 \\\\ 1 & 0 & 1 \\end{bmatrix}$$",
    hints: [
      "Augment $A$ with $I_3$ on the right and apply elementary row operations until the left $3 \\times 3$ block becomes $I_3$."
    ],
    referenceSolution: "$\\left[\\begin{array}{ccc|ccc} 1 & 2 & 1 & 1 & 0 & 0 \\\\ 2 & 5 & 3 & 0 & 1 & 0 \\\\ 1 & 0 & 1 & 0 & 0 & 1 \\end{array}\\right] \\to \\left[\\begin{array}{ccc|ccc} 1 & 2 & 1 & 1 & 0 & 0 \\\\ 0 & 1 & 1 & -2 & 1 & 0 \\\\ 0 & -2 & 0 & -1 & 0 & 1 \\end{array}\\right] \\to \\left[\\begin{array}{ccc|ccc} 1 & 0 & 0 & 5/2 & -1 & 1/2 \\\\ 0 & 1 & 0 & 1/2 & 0 & -1/2 \\\\ 0 & 0 & 1 & -5/2 & 1 & 1/2 \\end{array}\\right]$. Thus $A^{-1} = \\frac{1}{2}\\begin{bmatrix} 5 & -2 & 1 \\\\ 1 & 0 & -1 \\\\ -5 & 2 & 1 \\end{bmatrix}$.",
    rubric: "Exact inverse matrix verified by AA^(-1) = I_3."
  },
  {
    id: "math-t07-12",
    topic: "Linear Systems & Gaussian Elimination",
    subtopic: "Overdetermined Systems (4 Equations, 3 Unknowns)",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Find the value of $k \\in \\mathbb{R}$ for which the overdetermined system is consistent, and find its unique solution: $$\\begin{cases} x + y - z = 2 \\\\ 2x - y + z = 1 \\\\ x + 2y + z = 7 \\\\ 3x + y + 2z = k \\end{cases}$$",
    hints: [
      "Solve the first three equations for $(x, y, z)$, then substitute into the fourth equation $3x + y + 2z = k$."
    ],
    referenceSolution: "Adding Equations 1 and 2 gives $3x = 3 \\implies x = 1$. Substituting $x = 1$ into Equations 1 and 3 gives $y - z = 1$ and $2y + z = 6 \\implies 3y = 7 \\implies y = \\frac{7}{3}$ and $z = \\frac{4}{3}$. Plugging $(1, \\frac{7}{3}, \\frac{4}{3})$ into the 4th equation yields $k = 3(1) + \\frac{7}{3} + 2\\left(\\frac{4}{3}\\right) = 3 + 5 = 8$.",
    rubric: "Unique solution (1, 7/3, 4/3) and k = 8."
  },
  {
    id: "math-t07-13",
    topic: "Linear Systems & Gaussian Elimination",
    subtopic: "Rank of Parametric Matrices",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Determine $\\operatorname{rank}(M_t)$ for all real values of the parameter $t \\in \\mathbb{R}$: $$M_t = \\begin{bmatrix} 1 & t & 1 & 2 \\\\ 2 & 2t & 3 & 5 \\\\ 1 & t & 2 & t + 1 \\end{bmatrix}$$",
    hints: [
      "Apply $R_2 \\leftarrow R_2 - 2R_1$ and $R_3 \\leftarrow R_3 - R_1$, then $R_3 \\leftarrow R_3 - R_2$."
    ],
    referenceSolution: "$M_t \\xrightarrow{\\substack{R_2 - 2R_1 \\\\ R_3 - R_1}} \\begin{bmatrix} 1 & t & 1 & 2 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 1 & t - 1 \\end{bmatrix} \\xrightarrow{R_3 - R_2} \\begin{bmatrix} 1 & t & 1 & 2 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 0 & t - 2 \\end{bmatrix}$. If $t = 2$, the third row is zero and $\\operatorname{rank}(M_2) = 2$; if $t \\neq 2$, there are three nonzero pivots and $\\operatorname{rank}(M_t) = 3$.",
    rubric: "Must distinguish t = 2 (rank 2) and t != 2 (rank 3)."
  },
  {
    id: "math-t07-14",
    topic: "Linear Systems & Gaussian Elimination",
    subtopic: "Homogeneous Systems with More Unknowns than Equations",
    difficulty: "Easy",
    examType: "theory",
    prompt: "Prove that every homogeneous linear system $A\\mathbf{x} = \\mathbf{0}$ with $m$ equations and $n$ unknowns where $m < n$ must admit infinitely many non-trivial solutions.",
    hints: [
      "Use the bound $\\operatorname{rank}(A) \\le \\min(m, n) = m < n$ together with the Rouché-Capelli Theorem."
    ],
    referenceSolution: "Since $A$ has $m$ rows, $\\operatorname{rank}(A) \\le m$. Given $m < n$, we have $r = \\operatorname{rank}(A) < n$. Because a homogeneous system is always consistent ($\\mathbf{x} = \\mathbf{0}$ is a solution), the Rouché-Capelli Theorem implies the solution space has dimension $n - r \\ge n - m \\ge 1$, hence contains infinitely many non-zero vectors.",
    rubric: "Must cite rank(A) <= m < n and deduce n - rank(A) >= 1 free parameters."
  },
  {
    id: "math-t07-15",
    topic: "Linear Systems & Gaussian Elimination",
    subtopic: "Polynomial Interpolation via Linear Systems",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Find the unique quadratic polynomial $p(x) = a x^2 + b x + c$ whose graph passes through the points $(-1, 6)$, $(1, 2)$, and $(2, 9)$ by setting up and solving a $3 \\times 3$ linear system.",
    hints: [
      "Substitute $x = -1, 1, 2$ into $p(x) = ax^2 + bx + c$ to form three linear equations in $(a, b, c)$."
    ],
    referenceSolution: "System: $\\begin{cases} a - b + c = 6 \\\\ a + b + c = 2 \\\\ 4a + 2b + c = 9 \\end{cases}$. Subtracting Eq. 1 from Eq. 2 gives $2b = -4 \\implies b = -2$. Then $a + c = 4$, and Eq. 3 becomes $4a - 4 + c = 9 \\implies 4a + c = 13$. Subtracting gives $3a = 9 \\implies a = 3$ and $c = 1$. Thus $p(x) = 3x^2 - 2x + 1$.",
    rubric: "Explicit polynomial p(x) = 3x^2 - 2x + 1."
  },
  {
    id: "math-t07-16",
    topic: "Linear Systems & Gaussian Elimination",
    subtopic: "Parametric Homogeneous System",
    difficulty: "Hard",
    examType: "problem",
    prompt: "Find all values of $k \\in \\mathbb{R}$ for which the homogeneous system below has non-trivial solutions, and compute a basis of the solution space for each such $k$: $$\\begin{cases} (k - 1)x + 2y + z = 0 \\\\ x + (k - 2)y + z = 0 \\\\ x + 2y + (k - 1)z = 0 \\end{cases}$$",
    hints: [
      "Compute the determinant of the coefficient matrix (notice subtracting $R_3$ from $R_1$ immediately factors out $k - 2$).",
      "The critical values are $k = 2$ and $k = 0$."
    ],
    referenceSolution: "Row/determinant expansion: $R_1 - R_3$ gives $(k - 2)(x - z) = 0$. Computing $\\det(A) = k(k - 2)^2 = 0 \\iff k \\in \\{0, 2\\}$. **For $k = 0$:** System reduces to $x = z$ and $y = 0$, giving 1D solution space $\\operatorname{span}\\{(1, 0, 1)^T\\}$. **For $k = 2$:** All three equations become $x + 2y + z = 0$, giving 2D solution space $\\operatorname{span}\\{(-2, 1, 0)^T,\\; (-1, 0, 1)^T\\}$.",
    rubric: "Must identify both k = 0 (1D basis) and k = 2 (2D basis)."
  },
  {
    id: "math-t07-17",
    topic: "Linear Systems & Gaussian Elimination",
    subtopic: "LU Factorization",
    difficulty: "Hard",
    examType: "problem",
    prompt: "Find an $LU$ factorization ($L$ unit lower triangular, $U$ upper triangular) of $A = \\begin{bmatrix} 2 & 1 & -1 \\\\ 4 & 4 & 1 \\\\ -2 & 3 & 9 \\end{bmatrix}$ and use it to solve $A\\mathbf{x} = \\begin{bmatrix} 1 \\\\ 7 \\\\ 13 \\end{bmatrix}$ via forward and backward substitution.",
    hints: [
      "Record the row multipliers $m_{21} = 2$, $m_{31} = -1$, and $m_{32} = 2$ in the subdiagonal entries of $L$.",
      "First solve $L\\mathbf{y} = \\mathbf{b}$, then solve $U\\mathbf{x} = \\mathbf{y}$."
    ],
    referenceSolution: "Elimination steps: $R_2 \\leftarrow R_2 - 2R_1$, $R_3 \\leftarrow R_3 - (-1)R_1$, then $R_3 \\leftarrow R_3 - 2R_2$, yielding $$L = \\begin{bmatrix} 1 & 0 & 0 \\\\ 2 & 1 & 0 \\\\ -1 & 2 & 1 \\end{bmatrix}, \\qquad U = \\begin{bmatrix} 2 & 1 & -1 \\\\ 0 & 2 & 3 \\\\ 0 & 0 & 2 \\end{bmatrix}$$ Forward substitution $L\\mathbf{y} = (1, 7, 13)^T$ gives $y_1 = 1$, $y_2 = 5$, $y_3 = 4$. Backward substitution $U\\mathbf{x} = (1, 5, 4)^T$ gives $z = 2$, $y = -\\frac{1}{2}$, $x = \\frac{7}{4}$.",
    rubric: "Correct L, U matrices, intermediate vector y = (1, 5, 4)^T, and final solution (7/4, -1/2, 2)^T."
  },
  {
    id: "math-t07-18",
    topic: "Linear Systems & Gaussian Elimination",
    subtopic: "Consistency Conditions on Right-Hand Side",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Find the explicit linear condition(s) on $(b_1, b_2, b_3) \\in \\mathbb{R}^3$ for the following system to be consistent: $$\\begin{cases} x_1 + 2x_2 - x_3 + x_4 = b_1 \\\\ 2x_1 + 4x_2 - x_3 + 3x_4 = b_2 \\\\ 3x_1 + 6x_2 - 2x_3 + 4x_4 = b_3 \\end{cases}$$",
    hints: [
      "Observe that $R_1 + R_2$ equals $R_3$ on the left-hand side."
    ],
    referenceSolution: "Row reducing $[A \\mid \\mathbf{b}]$ via $R_2 \\leftarrow R_2 - 2R_1$, $R_3 \\leftarrow R_3 - 3R_1$, and $R_3 \\leftarrow R_3 - R_2$ gives last row $[0\\; 0\\; 0\\; 0 \\mid b_3 - b_1 - b_2]$. By the Rouché-Capelli Theorem, the system is consistent if and only if $b_3 - b_1 - b_2 = 0$, i.e., $b_1 + b_2 = b_3$.",
    rubric: "Condition b_1 + b_2 = b_3 required."
  },
  {
    id: "math-t07-19",
    topic: "Linear Systems & Gaussian Elimination",
    subtopic: "Intersection of Three Planes in R^3",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Find the parametric equations of the line of intersection of the three planes in $\\mathbb{R}^3$: $$\\Pi_1: x + y + z = 4, \\qquad \\Pi_2: 2x - y + 3z = 5, \\qquad \\Pi_3: 4x + y + 5z = 13$$",
    hints: [
      "Set up the $3 \\times 3$ system and reduce to RREF; let $z = t \\in \\mathbb{R}$ be the free parameter."
    ],
    referenceSolution: "Row reducing: $\\begin{bmatrix} 1 & 1 & 1 & 4 \\\\ 2 & -1 & 3 & 5 \\\\ 4 & 1 & 5 & 13 \\end{bmatrix} \\to \\begin{bmatrix} 1 & 1 & 1 & 4 \\\\ 0 & -3 & 1 & -3 \\\\ 0 & -3 & 1 & -3 \\end{bmatrix} \\xrightarrow{\\text{RREF}} \\begin{bmatrix} 1 & 0 & 4/3 & 3 \\\\ 0 & 1 & -1/3 & 1 \\\\ 0 & 0 & 0 & 0 \\end{bmatrix}$. Setting $z = 3t$ ($t \\in \\mathbb{R}$) avoids fractions: $(x, y, z) = (3, 1, 0) + t(-4, 1, 3)$.",
    rubric: "Valid parametric equation of the line (equivalent parameterizations accepted)."
  },
  {
    id: "math-t07-20",
    topic: "Linear Systems & Gaussian Elimination",
    subtopic: "Rank & Invertibility Equivalence",
    difficulty: "Easy",
    examType: "theory",
    prompt: "Let $A \\in \\mathbb{R}^{n \\times n}$ be a square matrix. State four equivalent conditions for $A$ to be invertible in terms of $\\operatorname{rank}(A)$, $\\det(A)$, the homogeneous system $A\\mathbf{x} = \\mathbf{0}$, and the RREF of $A$.",
    hints: [
      "Connect $\\operatorname{rank}(A) = n$, $\\det(A) \\neq 0$, trivial null space, and $\\operatorname{RREF}(A) = I_n$."
    ],
    referenceSolution: "For $A \\in \\mathbb{R}^{n \\times n}$, $A$ is invertible if and only if: (1) $\\operatorname{rank}(A) = n$; (2) $\\det(A) \\neq 0$; (3) the homogeneous system $A\\mathbf{x} = \\mathbf{0}$ has only the trivial solution $\\mathbf{x} = \\mathbf{0}$; and (4) $\\operatorname{RREF}(A) = I_n$.",
    rubric: "All four equivalences accurately stated."
  },
  {
    id: "math-t07-21",
    topic: "Linear Systems & Gaussian Elimination",
    subtopic: "Network Flow Linear System",
    difficulty: "Medium",
    examType: "problem",
    prompt: "A directed traffic network has four intersections $A, B, C, D$. Flows enter at $A$ ($100\\text{ cars/h}$) and exit at $C$ ($60\\text{ cars/h}$) and $D$ ($40\\text{ cars/h}$). Internal directed roads carry flows $x_1$ ($A \\to B$), $x_2$ ($A \\to D$), $x_3$ ($B \\to C$), and $x_4$ ($D \\to C$) with $x_i \\ge 0$. Set up the flow-conservation system (inflow = outflow at each node) and find all valid traffic flows.",
    hints: [
      "Node $A$: $x_1 + x_2 = 100$. Node $B$: $x_1 = x_3$. Node $D$: $x_2 = x_4$. Node $C$: $x_3 + x_4 = 60$? Check total inflow = total outflow ($100 = 60 + 40$)!"
    ],
    referenceSolution: "Conservation at each node: $A: x_1 + x_2 = 100$; $B: x_1 - x_3 = 0$; $D: x_2 - x_4 = 0$; $C: x_3 + x_4 = 60 + 40 = 100$. The 4th equation is the sum of the first three. Letting $x_4 = t$, we obtain $(x_1, x_2, x_3, x_4) = (100 - t,\\; t,\\; 100 - t,\\; t)$ with $0 \\le t \\le 100$ (from $x_i \\ge 0$).",
    rubric: "General flow solution (100 - t, t, 100 - t, t) with non-negativity bounds 0 <= t <= 100."
  },
  {
    id: "math-t07-22",
    topic: "Linear Systems & Gaussian Elimination",
    subtopic: "Complex-Valued Linear System",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Solve the $2 \\times 2$ complex linear system for $(z_1, z_2) \\in \\mathbb{C}^2$: $$\\begin{cases} (1 + i)z_1 + 2z_2 = 3 + i \\\\ i z_1 + (1 - i)z_2 = 2 \\end{cases}$$",
    hints: [
      "Multiply the first equation by $(1 - i)$ (note $(1 + i)(1 - i) = 2$) or use Cramer's Rule over $\\mathbb{C}$."
    ],
    referenceSolution: "$\\det(A) = (1 + i)(1 - i) - 2i = 2 - 2i$. Using Cramer's Rule: $\\det(A_1) = (3 + i)(1 - i) - 4 = (4 - 2i) - 4 = -2i$, so $z_1 = \\frac{-2i}{2 - 2i} = \\frac{-i(1 + i)}{2} = \\frac{1 - i}{2}$. Next, $\\det(A_2) = (1 + i)(2) - i(3 + i) = 2 + 2i - 3i + 1 = 3 - i$, so $z_2 = \\frac{3 - i}{2 - 2i} = \\frac{(3 - i)(1 + i)}{4} = \\frac{4 + 2i}{4} = 1 + \\frac{1}{2}i$.",
    rubric: "Both z_1 = (1 - i)/2 and z_2 = 1 + i/2 required."
  },
  {
    id: "math-t07-23",
    topic: "Linear Systems & Gaussian Elimination",
    subtopic: "Elementary Matrices",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Let $A = \\begin{bmatrix} 1 & -2 & 3 \\\\ 4 & 0 & 5 \\\\ -1 & 2 & 1 \\end{bmatrix}$. Write down the $3 \\times 3$ elementary matrices $E_1$ and $E_2$ corresponding to $R_2 \\leftarrow R_2 - 4R_1$ and $R_3 \\leftarrow R_3 + R_1$, compute $E_2 E_1 A$, and state $(E_2 E_1)^{-1}$.",
    hints: [
      "Apply each row operation to $I_3$ to construct $E_1$ and $E_2$.",
      "Remember $(E_2 E_1)^{-1} = E_1^{-1} E_2^{-1}$."
    ],
    referenceSolution: "$$E_1 = \\begin{bmatrix} 1 & 0 & 0 \\\\ -4 & 1 & 0 \\\\ 0 & 0 & 1 \\end{bmatrix}, \\quad E_2 = \\begin{bmatrix} 1 & 0 & 0 \\\\ 0 & 1 & 0 \\\\ 1 & 0 & 1 \\end{bmatrix}, \\quad E_2 E_1 A = \\begin{bmatrix} 1 & -2 & 3 \\\\ 0 & 8 & -7 \\\\ 0 & 0 & 4 \\end{bmatrix}$$ And $(E_2 E_1)^{-1} = E_1^{-1} E_2^{-1} = \\begin{bmatrix} 1 & 0 & 0 \\\\ 4 & 1 & 0 \\\\ -1 & 0 & 1 \\end{bmatrix}$.",
    rubric: "Accurate E_1, E_2, upper triangular product E_2 E_1 A, and inverse."
  },
  {
    id: "math-t07-24",
    topic: "Linear Systems & Gaussian Elimination",
    subtopic: "Uniqueness of RREF",
    difficulty: "Hard",
    examType: "theory",
    prompt: "Explain why if two matrices $A, B \\in \\mathbb{R}^{m \\times n}$ are **row-equivalent** ($B = PA$ for some invertible matrix $P \\in \\mathbb{R}^{m \\times m}$), then $\\ker(A) = \\ker(B)$ and $\\operatorname{rank}(A) = \\operatorname{rank}(B)$.",
    hints: [
      "Show $A\\mathbf{x} = \\mathbf{0} \\iff PA\\mathbf{x} = \\mathbf{0}$ using invertibility of $P$, then apply the Rank-Nullity Theorem."
    ],
    referenceSolution: "If $A\\mathbf{x} = \\mathbf{0}$, then $B\\mathbf{x} = PA\\mathbf{x} = P\\mathbf{0} = \\mathbf{0}$. Conversely, if $B\\mathbf{x} = \\mathbf{0}$, multiplying on the left by $P^{-1}$ gives $A\\mathbf{x} = P^{-1}B\\mathbf{x} = \\mathbf{0}$. Thus $\\ker(A) = \\ker(B)$, so $\\dim\\ker(A) = \\dim\\ker(B)$. By the Rank-Nullity Theorem, $\\operatorname{rank}(A) = n - \\dim\\ker(A) = n - \\dim\\ker(B) = \\operatorname{rank}(B)$.",
    rubric: "Must prove double inclusion ker(A) = ker(B) via P and P^(-1) and deduce equal ranks."
  },
  {
    id: "math-t07-25",
    topic: "Linear Systems & Gaussian Elimination",
    subtopic: "Solving Matrix Equations AX = B",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Solve the matrix equation $AX = B$ for $X \\in \\mathbb{R}^{2 \\times 2}$ using simultaneous Gauss-Jordan elimination on $[A \\mid B]$, where $A = \\begin{bmatrix} 3 & 5 \\\\ 2 & 4 \\end{bmatrix}$ and $B = \\begin{bmatrix} 1 & 7 \\\\ 2 & 6 \\end{bmatrix}$.",
    hints: [
      "Reduce $[A \\mid B]$ to $[I_2 \\mid A^{-1}B]$."
    ],
    referenceSolution: "$\\left[\\begin{array}{cc|cc} 3 & 5 & 1 & 7 \\\\ 2 & 4 & 2 & 6 \\end{array}\\right] \\xrightarrow{R_1 - R_2} \\left[\\begin{array}{cc|cc} 1 & 1 & -1 & 1 \\\\ 2 & 4 & 2 & 6 \\end{array}\\right] \\xrightarrow{R_2 - 2R_1} \\left[\\begin{array}{cc|cc} 1 & 1 & -1 & 1 \\\\ 0 & 2 & 4 & 4 \\end{array}\\right] \\to \\left[\\begin{array}{cc|cc} 1 & 0 & -3 & -1 \\\\ 0 & 1 & 2 & 2 \\end{array}\\right]$. Thus $X = \\begin{bmatrix} -3 & -1 \\\\ 2 & 2 \\end{bmatrix}$.",
    rubric: "Exact matrix X = [[-3, -1], [2, 2]]."
  },
  {
    id: "math-t07-26",
    topic: "Linear Systems & Gaussian Elimination",
    subtopic: "Rational Parameter Linear System",
    difficulty: "Hard",
    examType: "problem",
    prompt: "Analyze the linear system for all $m \\in \\mathbb{R}$: $$\\begin{cases} mx + y + z = m \\\\ x + my + z = m^2 \\\\ x + y + mz = m^3 \\end{cases}$$",
    hints: [
      "Compute $\\det(A) = (m - 1)^2(m + 2)$ and test $m = 1$, $m = -2$, and $m \\notin \\{1, -2\\}$."
    ],
    referenceSolution: "$\\det(A) = (m - 1)^2(m + 2)$. **Case 1 ($m = 1$):** All three equations reduce to $x + y + z = 1$, giving $\\infty^2$ solutions $(1 - s - t, s, t)$. **Case 2 ($m = -2$):** Summing the three equations gives $0 = -2 + 4 - 8 = -6 \\neq 0$, so **no solution**. **Case 3 ($m \\neq 1, -2$):** Unique solution via Cramer's rule / elimination: $x = \\frac{-m^3 - m^2 + m}{m + 2}$? Let's simplify cleanly: summing gives $(m+2)(x+y+z) = m(1 + m + m^2)$, while subtracting $x + y + z = \\frac{m(m^2+m+1)}{m+2}$ from each equation $(m-1)x = m - (x+y+z)$ gives: $$x = \\frac{m(1 - m)}{m + 2}, \\quad y = \\frac{m(m^2 + m - 1)}{m + 2}, \\quad z = \\frac{m(m^3 + m^2 - m - 1)}{m + 2} = \\frac{m(m - 1)(m + 1)^2}{m + 2}$$",
    rubric: "Must analyze m = 1 (infinitely many), m = -2 (inconsistent), and m != 1, -2 (unique solution)."
  },
  {
    id: "math-t07-27",
    topic: "Linear Systems & Gaussian Elimination",
    subtopic: "Pivot Columns & Column Space Basis",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Given $A = \\begin{bmatrix} 1 & 2 & 3 & 1 & 4 \\\\ 2 & 4 & 7 & 3 & 9 \\\\ -1 & -2 & -2 & 0 & -3 \\end{bmatrix}$, reduce $A$ to echelon form to find $\\operatorname{rank}(A)$ and select a subset of columns of $A$ forming a basis of $\\operatorname{Col}(A)$.",
    hints: [
      "Always pick the pivot columns from the **original** matrix $A$, not from its RREF."
    ],
    referenceSolution: "$A \\xrightarrow{\\substack{R_2 - 2R_1 \\\\ R_3 + R_1}} \\begin{bmatrix} 1 & 2 & 3 & 1 & 4 \\\\ 0 & 0 & 1 & 1 & 1 \\\\ 0 & 0 & 1 & 1 & 1 \\end{bmatrix} \\xrightarrow{R_3 - R_2} \\begin{bmatrix} 1 & 2 & 3 & 1 & 4 \\\\ 0 & 0 & 1 & 1 & 1 \\\\ 0 & 0 & 0 & 0 & 0 \\end{bmatrix}$. The pivots are in columns $1$ and $3$, so $\\operatorname{rank}(A) = 2$ and a basis of $\\operatorname{Col}(A)$ is $\\left\\{ \\begin{bmatrix} 1 \\\\ 2 \\\\ -1 \\end{bmatrix},\\; \\begin{bmatrix} 3 \\\\ 7 \\\\ -2 \\end{bmatrix} \\right\\}$.",
    rubric: "Rank = 2 and original columns 1 and 3 chosen as basis."
  },
  {
    id: "math-t07-28",
    topic: "Linear Systems & Gaussian Elimination",
    subtopic: "Consistent System with Two Particular Solutions",
    difficulty: "Easy",
    examType: "theory",
    prompt: "Suppose $\\mathbf{u}$ and $\\mathbf{v}$ are two distinct solutions of the linear system $A\\mathbf{x} = \\mathbf{b}$. Prove that for every scalar $\\lambda \\in \\mathbb{R}$, the affine combination $\\mathbf{w} = (1 - \\lambda)\\mathbf{u} + \\lambda\\mathbf{v}$ is also a solution of $A\\mathbf{x} = \\mathbf{b}$.",
    hints: [
      "Compute $A\\big((1 - \\lambda)\\mathbf{u} + \\lambda\\mathbf{v}\\big)$ using linearity and $A\\mathbf{u} = A\\mathbf{v} = \\mathbf{b}$."
    ],
    referenceSolution: "$$A\\big((1 - \\lambda)\\mathbf{u} + \\lambda\\mathbf{v}\\big) = (1 - \\lambda)A\\mathbf{u} + \\lambda A\\mathbf{v} = (1 - \\lambda)\\mathbf{b} + \\lambda\\mathbf{b} = (1 - \\lambda + \\lambda)\\mathbf{b} = \\mathbf{b}$$ Hence $\\mathbf{w}$ solves $A\\mathbf{x} = \\mathbf{b}$ for all $\\lambda \\in \\mathbb{R}$ (which also proves a consistent system over $\\mathbb{R}$ cannot have finitely many solutions $> 1$).",
    rubric: "Clean algebraic proof using linearity of A."
  },
  {
    id: "math-t07-29",
    topic: "Linear Systems & Gaussian Elimination",
    subtopic: "Underdetermined System with Constraint",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Find all solutions $(x, y, z) \\in \\mathbb{R}^3$ of $\\begin{cases} x + y + z = 6 \\\\ 2x - y + 3z = 9 \\end{cases}$ that also satisfy $x^2 + y^2 + z^2 = 14$.",
    hints: [
      "First solve the linear system parametrically in terms of $z = t$: $x = 5 - \\frac{4}{3}t$, $y = 1 + \\frac{1}{3}t$.",
      "Substitute into $x^2 + y^2 + z^2 = 14$ to obtain a quadratic in $t$."
    ],
    referenceSolution: "Linear reduction gives $x = 5 - \\frac{4}{3}t$ and $y = 1 + \\frac{1}{3}t$ ($z = t$). Substituting into $x^2 + y^2 + z^2 = 14$: $$\\left(5 - \\frac{4}{3}t\\right)^2 + \\left(1 + \\frac{1}{3}t\\right)^2 + t^2 = 14 \\implies \\frac{26}{9}t^2 - \\frac{38}{3}t + 12 = 0 \\implies 13t^2 - 57t + 54 = 0$$ Factoring $(t - 3)(13t - 18) = 0$ gives $t = 3 \\implies (1, 2, 3)$ and $t = \\frac{18}{13} \\implies \\left(\\frac{41}{13}, \\frac{19}{13}, \\frac{18}{13}\\right)$.",
    rubric: "Both solutions (1, 2, 3) and (41/13, 19/13, 18/13) required."
  },
  {
    id: "math-t07-30",
    topic: "Linear Systems & Gaussian Elimination",
    subtopic: "Rank Inequalities",
    difficulty: "Hard",
    examType: "theory",
    prompt: "Prove that for any two matrices $A \\in \\mathbb{R}^{m \\times n}$ and $B \\in \\mathbb{R}^{n \\times p}$, $\\operatorname{rank}(AB) \\le \\min\\big(\\operatorname{rank}(A),\\; \\operatorname{rank}(B)\\big)$.",
    hints: [
      "Show $\\operatorname{Col}(AB) \\subseteq \\operatorname{Col}(A)$ (every column of $AB$ is a linear combination of columns of $A$) to get $\\operatorname{rank}(AB) \\le \\operatorname{rank}(A)$.",
      "Apply the same argument to $(AB)^T = B^T A^T$ and use $\\operatorname{rank}(M^T) = \\operatorname{rank}(M)$."
    ],
    referenceSolution: "1) Every column of $AB$ has the form $A\\mathbf{b}_j$, which lies in the column space $\\operatorname{Col}(A)$. Hence $\\operatorname{Col}(AB) \\subseteq \\operatorname{Col}(A)$, giving $\\operatorname{rank}(AB) = \\dim\\operatorname{Col}(AB) \\le \\dim\\operatorname{Col}(A) = \\operatorname{rank}(A)$. 2) Similarly, $\\operatorname{rank}(AB) = \\operatorname{rank}((AB)^T) = \\operatorname{rank}(B^T A^T) \\le \\operatorname{rank}(B^T) = \\operatorname{rank}(B)$. Combining both bounds yields $\\operatorname{rank}(AB) \\le \\min(\\operatorname{rank}(A), \\operatorname{rank}(B))$.",
    rubric: "Both inequalities rank(AB) <= rank(A) and rank(AB) <= rank(B) must be proved."
  },

  // =========================================================================
  // TOPIC 8: Vectors, 2D/3D Geometry, Matrices & Determinants (30 Problems)
  // =========================================================================
  {
    id: "math-t08-01",
    topic: "Vectors, 2D/3D Geometry, Matrices & Determinants",
    subtopic: "Dot Product, Norm & Angle Between Vectors",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Let $\\mathbf{u} = (2, -1, 2)$ and $\\mathbf{v} = (1, 2, -2)$ in $\\mathbb{R}^3$. Compute $\\mathbf{u} \\cdot \\mathbf{v}$, $\\|\\mathbf{u}\\|$, $\\|\\mathbf{v}\\|$, the angle $\\theta$ between $\\mathbf{u}$ and $\\mathbf{v}$, and the orthogonal projection $\\operatorname{proj}_{\\mathbf{v}}(\\mathbf{u})$.",
    hints: [
      "Recall $\\cos\\theta = \\frac{\\mathbf{u} \\cdot \\mathbf{v}}{\\|\\mathbf{u}\\|\\|\\mathbf{v}\\|}$ and $\\operatorname{proj}_{\\mathbf{v}}(\\mathbf{u}) = \\frac{\\mathbf{u} \\cdot \\mathbf{v}}{\\|\\mathbf{v}\\|^2}\\mathbf{v}$."
    ],
    referenceSolution: "$\\mathbf{u} \\cdot \\mathbf{v} = 2(1) + (-1)(2) + 2(-2) = -4$. Norms: $\\|\\mathbf{u}\\| = \\sqrt{4 + 1 + 4} = 3$ and $\\|\\mathbf{v}\\| = \\sqrt{1 + 4 + 4} = 3$. Angle: $\\cos\\theta = \\frac{-4}{9} \\implies \\theta = \\arccos\\left(-\\frac{4}{9}\\right)$. Projection: $\\operatorname{proj}_{\\mathbf{v}}(\\mathbf{u}) = \\frac{-4}{9}(1, 2, -2) = \\left(-\\frac{4}{9}, -\\frac{8}{9}, \\frac{8}{9}\\right)$.",
    rubric: "Dot product -4, norms 3 and 3, angle arccos(-4/9), and projection vector required."
  },
  {
    id: "math-t08-02",
    topic: "Vectors, 2D/3D Geometry, Matrices & Determinants",
    subtopic: "Cross Product & Area of Triangle/Parallelogram",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Find the area of the triangle in $\\mathbb{R}^3$ with vertices $P(1, 0, 2)$, $Q(3, -1, 4)$, and $R(2, 2, 1)$, and find a unit vector perpendicular to the plane containing $P, Q, R$.",
    hints: [
      "Form $\\overrightarrow{PQ} = Q - P$ and $\\overrightarrow{PR} = R - P$, compute $\\overrightarrow{PQ} \\times \\overrightarrow{PR}$, and take $\\text{Area} = \\frac{1}{2}\\|\\overrightarrow{PQ} \\times \\overrightarrow{PR}\\|$."
    ],
    referenceSolution: "$\\overrightarrow{PQ} = (2, -1, 2)$ and $\\overrightarrow{PR} = (1, 2, -1)$. Cross product: $$\\overrightarrow{PQ} \\times \\overrightarrow{PR} = \\det\\begin{bmatrix} \\mathbf{i} & \\mathbf{j} & \\mathbf{k} \\\\ 2 & -1 & 2 \\\\ 1 & 2 & -1 \\end{bmatrix} = (-3, 4, 5)$$ Norm: $\\|(-3, 4, 5)\\| = \\sqrt{9 + 16 + 25} = \\sqrt{50} = 5\\sqrt{2}$. Triangle area $= \\frac{5\\sqrt{2}}{2}$, and a unit normal vector is $\\pm\\frac{1}{5\\sqrt{2}}(-3, 4, 5)$.",
    rubric: "Cross product (-3, 4, 5), triangle area 5*sqrt(2)/2, and normalized normal vector required."
  },
  {
    id: "math-t08-03",
    topic: "Vectors, 2D/3D Geometry, Matrices & Determinants",
    subtopic: "Scalar Triple Product & Volume",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Compute the volume of the parallelepiped spanned by $\\mathbf{a} = (1, 2, -1)$, $\\mathbf{b} = (3, 0, 2)$, and $\\mathbf{c} = (-1, 4, 1)$, and determine whether the three vectors are coplanar.",
    hints: [
      "Volume equals $|\\det([\\mathbf{a}\\; \\mathbf{b}\\; \\mathbf{c}])| = |\\mathbf{a} \\cdot (\\mathbf{b} \\times \\mathbf{c})|$."
    ],
    referenceSolution: "$$\\det\\begin{bmatrix} 1 & 2 & -1 \\\\ 3 & 0 & 2 \\\\ -1 & 4 & 1 \\end{bmatrix} = 1(0 - 8) - 2(3 + 2) - 1(12 - 0) = -8 - 10 - 12 = -30$$ The volume is $|-30| = 30 \\neq 0$, so the vectors are **not coplanar** (they are linearly independent).",
    rubric: "Volume 30 and conclusion that vectors are non-coplanar."
  },
  {
    id: "math-t08-04",
    topic: "Vectors, 2D/3D Geometry, Matrices & Determinants",
    subtopic: "Equations of Planes in R^3",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Find the Cartesian equation $ax + by + cz = d$ of the plane passing through $A(2, -1, 3)$ that is perpendicular to the line $r: \\begin{cases} x = 1 + 4t \\\\ y = -2t \\\\ z = 5 + 3t \\end{cases}$ ($t \\in \\mathbb{R}$).",
    hints: [
      "The direction vector $\\mathbf{d} = (4, -2, 3)$ of the line serves directly as the normal vector $\\mathbf{n}$ of the plane."
    ],
    referenceSolution: "Normal vector $\\mathbf{n} = (4, -2, 3)$. Using $\\mathbf{n} \\cdot (\\mathbf{x} - A) = 0$: $$4(x - 2) - 2(y + 1) + 3(z - 3) = 0 \\implies 4x - 2y + 3z = 19$$",
    rubric: "Exact Cartesian plane equation 4x - 2y + 3z = 19."
  },
  {
    id: "math-t08-05",
    topic: "Vectors, 2D/3D Geometry, Matrices & Determinants",
    subtopic: "Skew, Parallel & Intersecting Lines in R^3",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Determine whether the two lines in $\\mathbb{R}^3$ are parallel, intersecting, or skew, and compute the shortest distance between them: $$L_1: \\mathbf{r}_1(t) = (1, 0, -1) + t(2, 1, -1), \\qquad L_2: \\mathbf{r}_2(s) = (0, 2, 1) + s(1, -1, 2)$$",
    hints: [
      "Check if direction vectors $\\mathbf{d}_1 = (2, 1, -1)$ and $\\mathbf{d}_2 = (1, -1, 2)$ are parallel.",
      "Solve $\\mathbf{r}_1(t) = \\mathbf{r}_2(s)$ to test for intersection; if inconsistent, compute $d(L_1, L_2) = \\frac{|(\\mathbf{P}_2 - \\mathbf{P}_1) \\cdot (\\mathbf{d}_1 \\times \\mathbf{d}_2)|}{\\|\\mathbf{d}_1 \\times \\mathbf{d}_2\\|}$."
    ],
    referenceSolution: "1) $\\mathbf{d}_1 = (2, 1, -1)$ and $\\mathbf{d}_2 = (1, -1, 2)$ are not scalar multiples (not parallel). 2) Equating coordinates: $1 + 2t = s$, $t = 2 - s$, $-1 - t = 1 + 2s$. From the first two, $t = \\frac{1}{3}, s = \\frac{5}{3}$, which fails the third ($-\\frac{4}{3} \\neq \\frac{13}{3}$). Thus $L_1$ and $L_2$ are **skew**. 3) $\\mathbf{d}_1 \\times \\mathbf{d}_2 = (1, -5, -3)$ with norm $\\sqrt{35}$, and $\\mathbf{P}_2 - \\mathbf{P}_1 = (-1, 2, 2)$, so: $$d(L_1, L_2) = \\frac{|(-1)(1) + 2(-5) + 2(-3)|}{\\sqrt{35}} = \\frac{17}{\\sqrt{35}}$$",
    rubric: "Must prove lines are skew and compute shortest distance 17 / sqrt(35)."
  },
  {
    id: "math-t08-06",
    topic: "Vectors, 2D/3D Geometry, Matrices & Determinants",
    subtopic: "Point-to-Plane Distance & Orthogonal Projection",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Find the perpendicular distance from the point $P(3, -2, 5)$ to the plane $\\Pi: 2x - y + 2z - 7 = 0$, and find the coordinates of the orthogonal projection $H$ of $P$ onto $\\Pi$.",
    hints: [
      "Distance formula: $d(P, \\Pi) = \\frac{|2(3) - (-2) + 2(5) - 7|}{\\sqrt{2^2 + (-1)^2 + 2^2}}$.",
      "Write the line through $P$ parallel to $\\mathbf{n} = (2, -1, 2)$: $H = (3 + 2t, -2 - t, 5 + 2t)$ and plug into $\\Pi$."
    ],
    referenceSolution: "Distance: $d(P, \\Pi) = \\frac{|6 + 2 + 10 - 7|}{\\sqrt{4 + 1 + 4}} = \\frac{11}{3}$. For the projection $H = (3 + 2t, -2 - t, 5 + 2t) \\in \\Pi$: $2(3 + 2t) - (-2 - t) + 2(5 + 2t) - 7 = 0 \\implies 9t + 11 = 0 \\implies t = -\\frac{11}{9}$. Thus $H = \\left(\\frac{5}{9}, -\\frac{7}{9}, \\frac{23}{9}\\right)$.",
    rubric: "Distance 11/3 and projection point (5/9, -7/9, 23/9) required."
  },
  {
    id: "math-t08-07",
    topic: "Vectors, 2D/3D Geometry, Matrices & Determinants",
    subtopic: "2D Line Geometry (Distance & Angle)",
    difficulty: "Easy",
    examType: "problem",
    prompt: "In $\\mathbb{R}^2$, find the distance between the parallel lines $L_1: 3x - 4y + 5 = 0$ and $L_2: 6x - 8y - 15 = 0$, and find the equation of the line through $(2, 1)$ perpendicular to $L_1$.",
    hints: [
      "Normalize $L_2$ by dividing by $2$: $3x - 4y - \\frac{15}{2} = 0$, then apply $\\frac{|c_1 - c_2|}{\\sqrt{a^2 + b^2}}$."
    ],
    referenceSolution: "Rewriting $L_2$ as $3x - 4y - \\frac{15}{2} = 0$, the distance between the parallel lines is $d = \\frac{|5 - (-15/2)|}{\\sqrt{3^2 + (-4)^2}} = \\frac{25/2}{5} = \\frac{5}{2}$. A line perpendicular to $3x - 4y + 5 = 0$ has normal $(4, 3)$, so through $(2, 1)$ it is $4(x - 2) + 3(y - 1) = 0 \\implies 4x + 3y = 11$.",
    rubric: "Distance 5/2 and perpendicular line 4x + 3y = 11."
  },
  {
    id: "math-t08-08",
    topic: "Vectors, 2D/3D Geometry, Matrices & Determinants",
    subtopic: "Matrix Multiplication & Non-Commutativity",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Let $A = \\begin{bmatrix} 1 & 2 \\\\ -1 & 3 \\end{bmatrix}$ and $B = \\begin{bmatrix} 2 & -1 \\\\ 0 & 4 \\end{bmatrix}$. Compute $AB$, $BA$, $(AB)^T$, and verify that $(AB)^T = B^T A^T$.",
    hints: [
      "Multiply row-by-column carefully and check that $AB \\neq BA$."
    ],
    referenceSolution: "$AB = \\begin{bmatrix} 2 & 7 \\\\ -2 & 13 \\end{bmatrix}$ and $BA = \\begin{bmatrix} 3 & 1 \\\\ -4 & 12 \\end{bmatrix}$ ($AB \\neq BA$). Transpose: $(AB)^T = \\begin{bmatrix} 2 & -2 \\\\ 7 & 13 \\end{bmatrix}$, while $B^T A^T = \\begin{bmatrix} 2 & 0 \\\\ -1 & 4 \\end{bmatrix}\\begin{bmatrix} 1 & -1 \\\\ 2 & 3 \\end{bmatrix} = \\begin{bmatrix} 2 & -2 \\\\ 7 & 13 \\end{bmatrix}$.",
    rubric: "Accurate AB, BA, and verification of (AB)^T = B^T A^T."
  },
  {
    id: "math-t08-09",
    topic: "Vectors, 2D/3D Geometry, Matrices & Determinants",
    subtopic: "Symmetric & Skew-Symmetric Matrix Decomposition",
    difficulty: "Medium",
    examType: "theory",
    prompt: "Prove that every square matrix $A \\in \\mathbb{R}^{n \\times n}$ can be written **uniquely** as the sum $A = S + K$, where $S$ is symmetric ($S^T = S$) and $K$ is skew-symmetric ($K^T = -K$). Decompose $A = \\begin{bmatrix} 2 & 5 \\\\ -1 & 4 \\end{bmatrix}$ accordingly.",
    hints: [
      "Take transposes of $A = S + K$ to get $A^T = S - K$, then solve for $S$ and $K$."
    ],
    referenceSolution: "**Uniqueness:** If $A = S + K$ with $S^T = S$ and $K^T = -K$, then $A^T = S^T + K^T = S - K$. Adding and subtracting yields $S = \\frac{1}{2}(A + A^T)$ and $K = \\frac{1}{2}(A - A^T)$. **Existence:** Clearly $S^T = \\frac{1}{2}(A^T + A) = S$, $K^T = \\frac{1}{2}(A^T - A) = -K$, and $S + K = A$. For $A = \\begin{bmatrix} 2 & 5 \\\\ -1 & 4 \\end{bmatrix}$: $S = \\begin{bmatrix} 2 & 2 \\\\ 2 & 4 \\end{bmatrix}$ and $K = \\begin{bmatrix} 0 & 3 \\\\ -3 & 0 \\end{bmatrix}$.",
    rubric: "Both proof of uniqueness/existence and explicit decomposition for the 2x2 matrix required."
  },
  {
    id: "math-t08-10",
    topic: "Vectors, 2D/3D Geometry, Matrices & Determinants",
    subtopic: "Properties of Determinants",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Let $A, B \\in \\mathbb{R}^{4 \\times 4}$ be $4 \\times 4$ matrices with $\\det(A) = 3$ and $\\det(B) = -2$. Compute: (a) $\\det(2A)$, (b) $\\det(A^3 B^{-1})$, and (c) $\\det((A^T B)^2)$.",
    hints: [
      "Remember that for an $n \\times n$ matrix $A$, $\\det(cA) = c^n \\det(A)$ (here $n = 4$!)."
    ],
    referenceSolution: "(a) $\\det(2A) = 2^4 \\det(A) = 16 \\cdot 3 = 48$. (b) $\\det(A^3 B^{-1}) = (\\det A)^3 (\\det B)^{-1} = \\frac{27}{-2} = -\\frac{27}{2}$. (c) $\\det((A^T B)^2) = (\\det(A^T)\\det(B))^2 = (3 \\cdot (-2))^2 = 36$.",
    rubric: "Answers 48, -27/2, and 36 (checking 2^4 factor in part a)."
  },
  {
    id: "math-t08-11",
    topic: "Vectors, 2D/3D Geometry, Matrices & Determinants",
    subtopic: "Laplace Expansion & Row Reduction for 4x4 Determinants",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Compute the determinant of the $4 \\times 4$ matrix using row/column operations and Laplace cofactor expansion: $$D = \\det\\begin{bmatrix} 2 & 1 & 0 & 3 \\\\ 1 & 3 & 2 & 1 \\\\ 0 & 2 & 0 & 4 \\\\ 3 & 1 & 1 & 2 \\end{bmatrix}$$",
    hints: [
      "Column 3 has two zeros! Eliminate the $2$ in position $(2, 3)$ using $R_2 \\leftarrow R_2 - 2R_4$, then expand along Column 3."
    ],
    referenceSolution: "Applying $R_2 \\leftarrow R_2 - 2R_4$: $$D = \\det\\begin{bmatrix} 2 & 1 & 0 & 3 \\\\ -5 & 1 & 0 & -3 \\\\ 0 & 2 & 0 & 4 \\\\ 3 & 1 & 1 & 2 \\end{bmatrix} = (-1)^{4+3}(1)\\det\\begin{bmatrix} 2 & 1 & 3 \\\\ -5 & 1 & -3 \\\\ 0 & 2 & 4 \\end{bmatrix}$$ Expanding the $3 \\times 3$ determinant along Row 3: $-\\left[-2(-6 + 15) + 4(2 + 5)\\right] = -(-18 + 28) = -10$.",
    rubric: "Final determinant -10 with clear cofactor/row-reduction steps."
  },
  {
    id: "math-t08-12",
    topic: "Vectors, 2D/3D Geometry, Matrices & Determinants",
    subtopic: "Vandermonde Determinant",
    difficulty: "Hard",
    examType: "problem",
    prompt: "Prove by row/column operations that the $3 \\times 3$ **Vandermonde determinant** equals: $$\\det\\begin{bmatrix} 1 & a & a^2 \\\\ 1 & b & b^2 \\\\ 1 & c & c^2 \\end{bmatrix} = (b - a)(c - a)(c - b)$$",
    hints: [
      "Subtract Row 1 from Row 2 ($R_2 \\leftarrow R_2 - R_1$) and Row 1 from Row 3 ($R_3 \\leftarrow R_3 - R_1$), then factor $(b - a)$ out of Row 2 and $(c - a)$ out of Row 3."
    ],
    referenceSolution: "$$\\det\\begin{bmatrix} 1 & a & a^2 \\\\ 0 & b - a & b^2 - a^2 \\\\ 0 & c - a & c^2 - a^2 \\end{bmatrix} = (b - a)(c - a)\\det\\begin{bmatrix} 1 & a & a^2 \\\\ 0 & 1 & b + a \\\\ 0 & 1 & c + a \\end{bmatrix} = (b - a)(c - a)\\big[(c + a) - (b + a)\\big] = (b - a)(c - a)(c - b)$$",
    rubric: "Clean algebraic derivation of (b - a)(c - a)(c - b)."
  },
  {
    id: "math-t08-13",
    topic: "Vectors, 2D/3D Geometry, Matrices & Determinants",
    subtopic: "Adjugate Matrix & Inverse via Cofactors",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Compute $\\det(A)$, the cofactor matrix $C$, the adjugate $\\operatorname{adj}(A) = C^T$, and $A^{-1}$ for: $$A = \\begin{bmatrix} 1 & 0 & 2 \\\\ 2 & -1 & 3 \\\\ 4 & 1 & 8 \\end{bmatrix}$$",
    hints: [
      "Remember the checkerboard sign pattern $(-1)^{i+j}$ when forming cofactors $C_{ij}$ and transpose $C$ to obtain $\\operatorname{adj}(A)$."
    ],
    referenceSolution: "$\\det(A) = 1(-8 - 3) + 2(2 + 4) = -11 + 12 = 1$. Cofactor matrix: $C = \\begin{bmatrix} -11 & -4 & 6 \\\\ 2 & 0 & -1 \\\\ 2 & 1 & -1 \\end{bmatrix}$. Transposing gives $\\operatorname{adj}(A) = C^T = \\begin{bmatrix} -11 & 2 & 2 \\\\ -4 & 0 & 1 \\\\ 6 & -1 & -1 \\end{bmatrix}$. Since $\\det(A) = 1$, $A^{-1} = \\operatorname{adj}(A)$.",
    rubric: "det(A) = 1 and exact adjugate/inverse matrix required."
  },
  {
    id: "math-t08-14",
    topic: "Vectors, 2D/3D Geometry, Matrices & Determinants",
    subtopic: "Orthogonal Matrices",
    difficulty: "Medium",
    examType: "theory",
    prompt: "Define an **orthogonal matrix** $Q \\in \\mathbb{R}^{n \\times n}$, prove that $\\det(Q) = \\pm 1$, and prove that orthogonal matrices preserve the Euclidean norm ($\\|Q\\mathbf{x}\\| = \\|\\mathbf{x}\\|$ for all $\\mathbf{x} \\in \\mathbb{R}^n$).",
    hints: [
      "Definition: $Q^T Q = Q Q^T = I_n$ (equivalently $Q^{-1} = Q^T$).",
      "Take determinants of $Q^T Q = I_n$, and write $\\|Q\\mathbf{x}\\|^2 = (Q\\mathbf{x})^T (Q\\mathbf{x}) = \\mathbf{x}^T Q^T Q \\mathbf{x}$."
    ],
    referenceSolution: "**Definition:** $Q \\in \\mathbb{R}^{n \\times n}$ is **orthogonal** if $Q^T Q = I_n$ (i.e., $Q^{-1} = Q^T$). **Determinant:** $1 = \\det(I_n) = \\det(Q^T Q) = \\det(Q^T)\\det(Q) = (\\det Q)^2 \\implies \\det(Q) = \\pm 1$. **Norm preservation:** For any $\\mathbf{x} \\in \\mathbb{R}^n$, $\\|Q\\mathbf{x}\\|^2 = (Q\\mathbf{x})^T(Q\\mathbf{x}) = \\mathbf{x}^T Q^T Q \\mathbf{x} = \\mathbf{x}^T I_n \\mathbf{x} = \\|\\mathbf{x}\\|^2$, so $\\|Q\\mathbf{x}\\| = \\|\\mathbf{x}\\|$.",
    rubric: "Definition, proof that (det Q)^2 = 1, and norm preservation proof required."
  },
  {
    id: "math-t08-15",
    topic: "Vectors, 2D/3D Geometry, Matrices & Determinants",
    subtopic: "2D Rotation Matrices",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Write down the $2 \\times 2$ counter-clockwise rotation matrix $R(\\theta)$, verify that $R(\\theta)$ is orthogonal with $\\det R(\\theta) = 1$, and compute the image of $\\mathbf{v} = (2, -2)^T$ under a counter-clockwise rotation by $\\theta = \\frac{\\pi}{3}$.",
    hints: [
      "$R(\\theta) = \\begin{bmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{bmatrix}$."
    ],
    referenceSolution: "$R(\\theta) = \\begin{bmatrix} \\cos\\theta & -\\sin\\theta \\\\ \\sin\\theta & \\cos\\theta \\end{bmatrix}$. Clearly $R(\\theta)^T R(\\theta) = \\begin{bmatrix} \\cos^2\\theta + \\sin^2\\theta & 0 \\\\ 0 & \\sin^2\\theta + \\cos^2\\theta \\end{bmatrix} = I_2$ and $\\det R(\\theta) = \\cos^2\\theta + \\sin^2\\theta = 1$. For $\\theta = \\frac{\\pi}{3}$: $$R(\\pi/3)\\begin{bmatrix} 2 \\\\ -2 \\end{bmatrix} = \\begin{bmatrix} 1/2 & -\\sqrt{3}/2 \\\\ \\sqrt{3}/2 & 1/2 \\end{bmatrix}\\begin{bmatrix} 2 \\\\ -2 \\end{bmatrix} = \\begin{bmatrix} 1 + \\sqrt{3} \\\\ \\sqrt{3} - 1 \\end{bmatrix}$$",
    rubric: "Rotation matrix, orthogonality check, and image vector (1 + sqrt(3), sqrt(3) - 1)^T."
  },
  {
    id: "math-t08-16",
    topic: "Vectors, 2D/3D Geometry, Matrices & Determinants",
    subtopic: "Matrix Powers & Nilpotent Matrices",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Let $N = \\begin{bmatrix} 0 & 2 & -1 \\\\ 0 & 0 & 3 \\\\ 0 & 0 & 0 \\end{bmatrix}$. Compute $N^2$ and $N^3$, and use the identity $(I_3 - N)(I_3 + N + N^2) = I_3 - N^3$ to find the exact inverse of $A = I_3 - N = \\begin{bmatrix} 1 & -2 & 1 \\\\ 0 & 1 & -3 \\\\ 0 & 0 & 1 \\end{bmatrix}$.",
    hints: [
      "Compute $N^2$ and verify $N^3 = O$ (nilpotent of index 3), so $(I_3 - N)^{-1} = I_3 + N + N^2$."
    ],
    referenceSolution: "$N^2 = \\begin{bmatrix} 0 & 0 & 6 \\\\ 0 & 0 & 0 \\\\ 0 & 0 & 0 \\end{bmatrix}$ and $N^3 = O$. Since $(I_3 - N)(I_3 + N + N^2) = I_3 - N^3 = I_3$, we have: $$(I_3 - N)^{-1} = I_3 + N + N^2 = \\begin{bmatrix} 1 & 2 & 5 \\\\ 0 & 1 & 3 \\\\ 0 & 0 & 1 \\end{bmatrix}$$",
    rubric: "N^2, N^3 = O, and inverse [[1, 2, 5], [0, 1, 3], [0, 0, 1]] required."
  },
  {
    id: "math-t08-17",
    topic: "Vectors, 2D/3D Geometry, Matrices & Determinants",
    subtopic: "Cauchy-Schwarz & Triangle Inequalities in R^n",
    difficulty: "Medium",
    examType: "theory",
    prompt: "State the **Cauchy-Schwarz Inequality** in $\\mathbb{R}^n$ and use it to prove the **Triangle Inequality** $\\|\\mathbf{u} + \\mathbf{v}\\| \\le \\|\\mathbf{u}\\| + \\|\\mathbf{v}\\|$.",
    hints: [
      "Cauchy-Schwarz: $|\\mathbf{u} \\cdot \\mathbf{v}| \\le \\|\\mathbf{u}\\|\\|\\mathbf{v}\\|$.",
      "Expand $\\|\\mathbf{u} + \\mathbf{v}\\|^2 = (\\mathbf{u} + \\mathbf{v}) \\cdot (\\mathbf{u} + \\mathbf{v}) = \\|\\mathbf{u}\\|^2 + 2(\\mathbf{u} \\cdot \\mathbf{v}) + \\|\\mathbf{v}\\|^2$."
    ],
    referenceSolution: "**Cauchy-Schwarz:** $|\\mathbf{u} \\cdot \\mathbf{v}| \\le \\|\\mathbf{u}\\|\\|\\mathbf{v}\\|$ for all $\\mathbf{u}, \\mathbf{v} \\in \\mathbb{R}^n$. **Proof of Triangle Inequality:** $$\\|\\mathbf{u} + \\mathbf{v}\\|^2 = \\|\\mathbf{u}\\|^2 + 2(\\mathbf{u} \\cdot \\mathbf{v}) + \\|\\mathbf{v}\\|^2 \\le \\|\\mathbf{u}\\|^2 + 2|\\mathbf{u} \\cdot \\mathbf{v}| + \\|\\mathbf{v}\\|^2 \\le \\|\\mathbf{u}\\|^2 + 2\\|\\mathbf{u}\\|\\|\\mathbf{v}\\| + \\|\\mathbf{v}\\|^2 = (\\|\\mathbf{u}\\| + \\|\\mathbf{v}\\|)^2$$ Taking non-negative square roots yields $\\|\\mathbf{u} + \\mathbf{v}\\| \\le \\|\\mathbf{u}\\| + \\|\\mathbf{v}\\|$.",
    rubric: "Statement of Cauchy-Schwarz plus expansion of ||u + v||^2 required."
  },
  {
    id: "math-t08-18",
    topic: "Vectors, 2D/3D Geometry, Matrices & Determinants",
    subtopic: "Skew-Symmetric Odd-Order Determinants",
    difficulty: "Hard",
    examType: "theory",
    prompt: "Prove that if $A \\in \\mathbb{R}^{n \\times n}$ is **skew-symmetric** ($A^T = -A$) and $n$ is **odd**, then $\\det(A) = 0$.",
    hints: [
      "Use $\\det(A) = \\det(A^T) = \\det(-A) = (-1)^n \\det(A)$."
    ],
    referenceSolution: "Since $A^T = -A$ and $\\det(A^T) = \\det(A)$, we have $\\det(A) = \\det(A^T) = \\det(-A) = (-1)^n \\det(A)$. Because $n$ is odd, $(-1)^n = -1$, so $\\det(A) = -\\det(A) \\implies 2\\det(A) = 0 \\implies \\det(A) = 0$.",
    rubric: "Must use both det(A^T) = det(A) and det(-A) = (-1)^n det(A) with n odd."
  },
  {
    id: "math-t08-19",
    topic: "Vectors, 2D/3D Geometry, Matrices & Determinants",
    subtopic: "Trace of Matrices",
    difficulty: "Easy",
    examType: "theory",
    prompt: "Define the **trace** $\\operatorname{tr}(A)$ of a square matrix $A \\in \\mathbb{R}^{n \\times n}$, prove the cyclic property $\\operatorname{tr}(AB) = \\operatorname{tr}(BA)$, and show why the matrix equation $AB - BA = I_n$ has no solutions in $\\mathbb{R}^{n \\times n}$.",
    hints: [
      "Expand $\\operatorname{tr}(AB) = \\sum_{i=1}^n (AB)_{ii} = \\sum_{i=1}^n \\sum_{k=1}^n a_{ik} b_{ki}$ and swap the order of summation."
    ],
    referenceSolution: "**Definition:** $\\operatorname{tr}(A) = \\sum_{i=1}^n a_{ii}$. **Cyclic Property:** $\\operatorname{tr}(AB) = \\sum_{i=1}^n \\sum_{k=1}^n a_{ik} b_{ki} = \\sum_{k=1}^n \\sum_{i=1}^n b_{ki} a_{ik} = \\operatorname{tr}(BA)$. If $AB - BA = I_n$, taking traces gives $\\operatorname{tr}(AB) - \\operatorname{tr}(BA) = \\operatorname{tr}(I_n) \\implies 0 = n$, a contradiction for $n \\ge 1$.",
    rubric: "Index proof of tr(AB) = tr(BA) and contradiction 0 = n required."
  },
  {
    id: "math-t08-20",
    topic: "Vectors, 2D/3D Geometry, Matrices & Determinants",
    subtopic: "Determinant of Block Triangular Matrices",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Compute the determinant of the $4 \\times 4$ block-triangular matrix: $$M = \\begin{bmatrix} 3 & 1 & 7 & -4 \\\\ 2 & 5 & 9 & 11 \\\\ 0 & 0 & 4 & -2 \\\\ 0 & 0 & 1 & 6 \\end{bmatrix}$$",
    hints: [
      "For a block-triangular matrix $\\begin{bmatrix} A & B \\\\ O & D \\end{bmatrix}$, $\\det(M) = \\det(A)\\det(D)$."
    ],
    referenceSolution: "Since the bottom-left $2 \\times 2$ block is zero, $\\det(M) = \\det\\begin{bmatrix} 3 & 1 \\\\ 2 & 5 \\end{bmatrix} \\cdot \\det\\begin{bmatrix} 4 & -2 \\\\ 1 & 6 \\end{bmatrix} = (15 - 2)(24 - (-2)) = 13 \\cdot 26 = 338$.",
    rubric: "Final value 338."
  },
  {
    id: "math-t08-21",
    topic: "Vectors, 2D/3D Geometry, Matrices & Determinants",
    subtopic: "Angle Between Two Planes & Line of Intersection",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Find the acute angle $\\theta$ between the two planes $\\Pi_1: x + y - z = 2$ and $\\Pi_2: 2x - y + z = 5$, and find a direction vector of their line of intersection.",
    hints: [
      "The angle between two planes equals the acute angle between their normal vectors $\\mathbf{n}_1 = (1, 1, -1)$ and $\\mathbf{n}_2 = (2, -1, 1)$.",
      "The direction vector of the line of intersection is $\\mathbf{n}_1 \\times \\mathbf{n}_2$."
    ],
    referenceSolution: "$\\mathbf{n}_1 = (1, 1, -1)$ and $\\mathbf{n}_2 = (2, -1, 1)$. Angle: $\\cos\\theta = \\frac{|\\mathbf{n}_1 \\cdot \\mathbf{n}_2|}{\\|\\mathbf{n}_1\\|\\|\\mathbf{n}_2\\|} = \\frac{|2 - 1 - 1|}{\\sqrt{3}\\sqrt{6}} = 0 \\implies \\theta = \\frac{\\pi}{2}$ (the planes are orthogonal). Direction vector of intersection line: $\\mathbf{n}_1 \\times \\mathbf{n}_2 = (0, -3, -3)$ (or $(0, 1, 1)$).",
    rubric: "Acute angle pi/2 and direction vector parallel to (0, 1, 1) required."
  },
  {
    id: "math-t08-22",
    topic: "Vectors, 2D/3D Geometry, Matrices & Determinants",
    subtopic: "Plane Containing a Line and a Point",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Find the Cartesian equation of the plane containing the point $P(1, 2, -1)$ and the line $L: \\mathbf{r}(t) = (2, 0, 1) + t(1, -1, 2)$.",
    hints: [
      "Pick $Q(2, 0, 1) \\in L$, form $\\overrightarrow{PQ} = (1, -2, 2)$, and take the cross product $\\overrightarrow{PQ} \\times \\mathbf{d}$ where $\\mathbf{d} = (1, -1, 2)$."
    ],
    referenceSolution: "Since $P \\notin L$, the vectors $\\overrightarrow{PQ} = (1, -2, 2)$ and $\\mathbf{d} = (1, -1, 2)$ span the plane. Normal vector: $\\mathbf{n} = \\overrightarrow{PQ} \\times \\mathbf{d} = (-2, 0, 1)$. Plane equation through $P(1, 2, -1)$: $-2(x - 1) + 0(y - 2) + 1(z + 1) = 0 \\implies 2x - z = 3$.",
    rubric: "Plane equation 2x - z = 3 (or -2x + z = -3)."
  },
  {
    id: "math-t08-23",
    topic: "Vectors, 2D/3D Geometry, Matrices & Determinants",
    subtopic: "Kronecker-Capelli / Rank via Minors (Bordering Theorem)",
    difficulty: "Hard",
    examType: "problem",
    prompt: "Use the **Method of Minors (Bordering Theorem)** to find the rank of: $$A = \\begin{bmatrix} 1 & 2 & -1 & 3 \\\\ 2 & 4 & -2 & 6 \\\\ 1 & 3 & 0 & 4 \\end{bmatrix}$$",
    hints: [
      "Find a nonzero $2 \\times 2$ minor (e.g., rows $1, 3$ and columns $1, 2$) and border it to check all $3 \\times 3$ minors."
    ],
    referenceSolution: "Notice $R_2 = 2R_1$, so every $3 \\times 3$ submatrix has two proportional rows and therefore determinant $0$ (hence $\\operatorname{rank}(A) \\le 2$). Meanwhile, the $2 \\times 2$ minor from rows $1, 3$ and columns $1, 2$ is $\\det\\begin{bmatrix} 1 & 2 \\\\ 1 & 3 \\end{bmatrix} = 3 - 2 = 1 \\neq 0$. Thus $\\operatorname{rank}(A) = 2$.",
    rubric: "Must exhibit a nonzero 2x2 minor and justify why all 3x3 minors vanish."
  },
  {
    id: "math-t08-24",
    topic: "Vectors, 2D/3D Geometry, Matrices & Determinants",
    subtopic: "Matrix Polynomials & Inverse from Cayley-Hamilton Relation",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Let $A = \\begin{bmatrix} 2 & 1 \\\\ 3 & 4 \\end{bmatrix}$. Compute $A^2 - 6A + 5I_2$, and use the resulting identity to express $A^{-1}$ as a linear combination of $A$ and $I_2$.",
    hints: [
      "Verify $A^2 - 6A + 5I_2 = O$, rearrange to $A(6I_2 - A) = 5I_2$, and divide by $5$."
    ],
    referenceSolution: "$A^2 = \\begin{bmatrix} 7 & 6 \\\\ 18 & 19 \\end{bmatrix}$, so $A^2 - 6A + 5I_2 = \\begin{bmatrix} 7 - 12 + 5 & 6 - 6 + 0 \\\\ 18 - 18 + 0 & 19 - 24 + 5 \\end{bmatrix} = \\begin{bmatrix} 0 & 0 \\\\ 0 & 0 \\end{bmatrix}$. Rearranging gives $A(6I_2 - A) = 5I_2$, hence: $$A^{-1} = \\frac{1}{5}(6I_2 - A) = \\frac{1}{5}\\begin{bmatrix} 4 & -1 \\\\ -3 & 1 \\end{bmatrix}$$",
    rubric: "Verification of A^2 - 6A + 5I = O and exact inverse matrix required."
  },
  {
    id: "math-t08-25",
    topic: "Vectors, 2D/3D Geometry, Matrices & Determinants",
    subtopic: "Idempotent & Projection Matrices",
    difficulty: "Medium",
    examType: "theory",
    prompt: "A square matrix $P \\in \\mathbb{R}^{n \\times n}$ is called **idempotent** if $P^2 = P$. Prove that: (a) $I_n - P$ is also idempotent; and (b) if $P$ is idempotent and invertible, then $P = I_n$.",
    hints: [
      "For (a), expand $(I_n - P)^2 = I_n - 2P + P^2$. For (b), multiply $P^2 = P$ on the left by $P^{-1}$."
    ],
    referenceSolution: "(a) $(I_n - P)^2 = I_n^2 - 2P + P^2 = I_n - 2P + P = I_n - P$, so $I_n - P$ is idempotent. (b) If $P$ is invertible, multiplying $P^2 = P$ on the left by $P^{-1}$ gives $P^{-1}P^2 = P^{-1}P \\implies P = I_n$.",
    rubric: "Both parts (a) and (b) cleanly proven."
  },
  {
    id: "math-t08-26",
    topic: "Vectors, 2D/3D Geometry, Matrices & Determinants",
    subtopic: "Determinants with Parameters",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Find all real values of $x \\in \\mathbb{R}$ for which the matrix $A(x)$ is singular (non-invertible): $$A(x) = \\begin{bmatrix} x + 1 & 2 & 3 \\\\ 2 & x + 1 & 3 \\\\ 2 & 2 & x + 2 \\end{bmatrix}$$",
    hints: [
      "Add Columns 2 and 3 into Column 1 ($C_1 \\leftarrow C_1 + C_2 + C_3$) to factor out $(x + 6)$ immediately."
    ],
    referenceSolution: "Adding $C_2 + C_3$ to $C_1$: $$\\det A(x) = \\det\\begin{bmatrix} x + 6 & 2 & 3 \\\\ x + 6 & x + 1 & 3 \\\\ x + 6 & 2 & x + 2 \\end{bmatrix} = (x + 6)\\det\\begin{bmatrix} 1 & 2 & 3 \\\\ 1 & x + 1 & 3 \\\\ 1 & 2 & x + 2 \\end{bmatrix}$$ Subtracting $R_1$ from $R_2$ and $R_3$ gives $(x + 6)(x - 1)(x - 1) = (x + 6)(x - 1)^2$. Thus $A(x)$ is singular iff $x = -6$ or $x = 1$.",
    rubric: "Both roots x = -6 and x = 1 required."
  },
  {
    id: "math-t08-27",
    topic: "Vectors, 2D/3D Geometry, Matrices & Determinants",
    subtopic: "Line-Plane Intersection & Angle",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Find the point of intersection between the line $L: \\begin{cases} x = 2 + t \\\\ y = 1 - 2t \\\\ z = 3t \\end{cases}$ and the plane $\\Pi: 3x + 2y - z = 12$, and compute $\\sin\\phi$ where $\\phi$ is the angle between $L$ and $\\Pi$.",
    hints: [
      "Substitute $x(t), y(t), z(t)$ into $\\Pi$ to find $t$.",
      "For a line with direction $\\mathbf{d}$ and a plane with normal $\\mathbf{n}$, $\\sin\\phi = \\frac{|\\mathbf{d} \\cdot \\mathbf{n}|}{\\|\\mathbf{d}\\|\\|\\mathbf{n}\\|}$."
    ],
    referenceSolution: "Substituting into $\\Pi$: $3(2 + t) + 2(1 - 2t) - 3t = 12 \\implies 8 - 4t = 12 \\implies t = -1$. Intersection point: $(1, 3, -3)$. With $\\mathbf{d} = (1, -2, 3)$ and $\\mathbf{n} = (3, 2, -1)$: $$\\sin\\phi = \\frac{|1(3) + (-2)(2) + 3(-1)|}{\\sqrt{14}\\sqrt{14}} = \\frac{|-4|}{14} = \\frac{2}{7}$$",
    rubric: "Intersection point (1, 3, -3) and sin(phi) = 2/7 required."
  },
  {
    id: "math-t08-28",
    topic: "Vectors, 2D/3D Geometry, Matrices & Determinants",
    subtopic: "Sheaf of Planes (Fascio di Piani)",
    difficulty: "Hard",
    examType: "problem",
    prompt: "Find the Cartesian equation of the plane that contains the line of intersection of $\\Pi_1: x + 2y - z - 3 = 0$ and $\\Pi_2: 2x - y + 3z - 1 = 0$ and passes through the point $A(1, 1, 2)$.",
    hints: [
      "Use the linear pencil (sheaf) of planes $\\lambda(x + 2y - z - 3) + \\mu(2x - y + 3z - 1) = 0$ and plug in $A(1, 1, 2)$."
    ],
    referenceSolution: "Any plane containing $\\Pi_1 \\cap \\Pi_2$ has the form $\\lambda(x + 2y - z - 3) + \\mu(2x - y + 3z - 1) = 0$. Substituting $A(1, 1, 2)$: $\\lambda(1 + 2 - 2 - 3) + \\mu(2 - 1 + 6 - 1) = 0 \\implies -2\\lambda + 6\\mu = 0 \\implies \\lambda = 3\\mu$. Choosing $\\mu = 1, \\lambda = 3$ yields: $$3(x + 2y - z - 3) + (2x - y + 3z - 1) = 0 \\implies 5x + 5y - 10 = 0 \\implies x + y = 2$$",
    rubric: "Final plane equation x + y = 2."
  },
  {
    id: "math-t08-29",
    topic: "Vectors, 2D/3D Geometry, Matrices & Determinants",
    subtopic: "Invertibility of Matrix Sums (I + AB)",
    difficulty: "Hard",
    examType: "theory",
    prompt: "Let $A \\in \\mathbb{R}^{m \\times n}$ and $B \\in \\mathbb{R}^{n \\times m}$. Prove that if $I_m + AB$ is invertible, then $I_n + BA$ is also invertible, and express $(I_n + BA)^{-1}$ explicitly in terms of $A$, $B$, and $(I_m + AB)^{-1}$.",
    hints: [
      "Try an ansatz of the form $(I_n + BA)^{-1} = I_n - B(I_m + AB)^{-1}A$ and multiply it on the left and right by $(I_n + BA)$."
    ],
    referenceSolution: "Let $M = I_n - B(I_m + AB)^{-1}A$. Multiplying on the left by $(I_n + BA)$: $$(I_n + BA)\\big(I_n - B(I_m + AB)^{-1}A\\big) = I_n + BA - (B + BAB)(I_m + AB)^{-1}A = I_n + BA - B(I_m + AB)(I_m + AB)^{-1}A = I_n + BA - BA = I_n$$ Similarly, multiplying on the right gives $I_n$, so $(I_n + BA)^{-1} = I_n - B(I_m + AB)^{-1}A$.",
    rubric: "Explicit Woodburry/push-through inverse formula and algebraic verification required."
  },
  {
    id: "math-t08-30",
    topic: "Vectors, 2D/3D Geometry, Matrices & Determinants",
    subtopic: "Matrix Powers via Diagonal-Like Decomposition",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Let $A = \\begin{bmatrix} 1 & 3 \\\\ 0 & 2 \\end{bmatrix}$. Compute $A^2$, $A^3$, conjecture a closed formula for $A^n$ ($n \\ge 1$), and prove it by mathematical induction.",
    hints: [
      "Compute $A^2 = \\begin{bmatrix} 1 & 9 \\\\ 0 & 4 \\end{bmatrix}$ and $A^3 = \\begin{bmatrix} 1 & 21 \\\\ 0 & 8 \\end{bmatrix}$, noticing $9 = 3(2^2 - 1)$ and $21 = 3(2^3 - 1)$."
    ],
    referenceSolution: "**Conjecture:** $A^n = \\begin{bmatrix} 1 & 3(2^n - 1) \\\\ 0 & 2^n \\end{bmatrix}$. **Base case ($n=1$):** $\\begin{bmatrix} 1 & 3(2^1 - 1) \\\\ 0 & 2^1 \\end{bmatrix} = \\begin{bmatrix} 1 & 3 \\\\ 0 & 2 \\end{bmatrix} = A$. **Inductive step:** Assume true for $m$; then $$A^{m+1} = \\begin{bmatrix} 1 & 3(2^m - 1) \\\\ 0 & 2^m \\end{bmatrix}\\begin{bmatrix} 1 & 3 \\\\ 0 & 2 \\end{bmatrix} = \\begin{bmatrix} 1 & 3 + 6(2^m - 1) \\\\ 0 & 2^{m+1} \\end{bmatrix} = \\begin{bmatrix} 1 & 3(2^{m+1} - 1) \\\\ 0 & 2^{m+1} \\end{bmatrix}$$",
    rubric: "Closed formula for A^n and complete induction proof required."
  },
  // =========================================================================
  // TOPIC 9: Vector Spaces, Linear Independence, Bases & Coordinates (30 Problems)
  // =========================================================================
  {
    id: "math-t09-01",
    topic: "Vector Spaces, Linear Independence, Bases & Coordinates",
    subtopic: "Subspace Criterion",
    difficulty: "Easy",
    examType: "theory",
    prompt: "State the **Subspace Criterion** for a non-empty subset $W$ of a real vector space $V$, and test whether $W = \\{(x, y, z) \\in \\mathbb{R}^3 : x + 2y - z = 0\\}$ is a subspace of $\\mathbb{R}^3$.",
    hints: [
      "A non-empty subset $W \\subseteq V$ is a subspace iff it is closed under vector addition and scalar multiplication (equivalently, $\\mathbf{0} \\in W$ and $\\alpha\\mathbf{u} + \\beta\\mathbf{v} \\in W$ for all $\\mathbf{u}, \\mathbf{v} \\in W$ and $\\alpha, \\beta \\in \\mathbb{R}$)."
    ],
    referenceSolution: "**Subspace Criterion:** $W \\neq \\emptyset$ is a subspace of $V$ iff $\\forall \\mathbf{u}, \\mathbf{v} \\in W$ and $\\forall c \\in \\mathbb{R}$, both $\\mathbf{u} + \\mathbf{v} \\in W$ and $c\\mathbf{u} \\in W$. **Test:** $(0, 0, 0) \\in W$ since $0 + 0 - 0 = 0$. Let $\\mathbf{u} = (x_1, y_1, z_1), \\mathbf{v} = (x_2, y_2, z_2) \\in W$ and $c \\in \\mathbb{R}$. Then $(x_1 + x_2) + 2(y_1 + y_2) - (z_1 + z_2) = (x_1 + 2y_1 - z_1) + (x_2 + 2y_2 - z_2) = 0 + 0 = 0$, and $(cx_1) + 2(cy_1) - (cz_1) = c(x_1 + 2y_1 - z_1) = 0$. Thus $W$ is a subspace of $\\mathbb{R}^3$.",
    rubric: "Accurate subspace criterion plus verification of closure under addition and scalar multiplication."
  },
  {
    id: "math-t09-02",
    topic: "Vector Spaces, Linear Independence, Bases & Coordinates",
    subtopic: "Testing Non-Subspaces",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Determine which of the following subsets of $\\mathbb{R}^3$ are subspaces of $\\mathbb{R}^3$, and provide explicit counterexamples for those that fail: (a) $S_1 = \\{(x, y, z) : x + y + z = 1\\}$, (b) $S_2 = \\{(x, y, z) : x \\ge 0,\\; y \\ge 0,\\; z \\ge 0\\}$, and (c) $S_3 = \\{(x, y, z) : x - 3y = 0,\\; y + 2z = 0\\}$.",
    hints: [
      "Check $\\mathbf{0} \\in S_1$ for (a), and test scalar multiplication by $c = -1$ for (b)."
    ],
    referenceSolution: "(a) $S_1$ is **not** a subspace because $(0, 0, 0) \\notin S_1$ ($0 + 0 + 0 \\neq 1$). (b) $S_2$ is **not** a subspace because $(1, 1, 1) \\in S_2$ while $(-1)(1, 1, 1) = (-1, -1, -1) \\notin S_2$ (fails closure under scalar multiplication). (c) $S_3$ **is** a subspace (the solution space of a homogeneous linear system, closed under linear combinations).",
    rubric: "Correct classification of all three sets with explicit counterexamples for S_1 and S_2."
  },
  {
    id: "math-t09-03",
    topic: "Vector Spaces, Linear Independence, Bases & Coordinates",
    subtopic: "Span & Membership Testing",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Let $\\mathbf{v}_1 = (1, 2, -1)$, $\\mathbf{v}_2 = (2, 1, 1)$, and $\\mathbf{v}_3 = (0, 3, -3)$ in $\\mathbb{R}^3$. Determine whether $\\mathbf{w} = (3, 3, 1)$ belongs to $\\operatorname{span}\\{\\mathbf{v}_1, \\mathbf{v}_2, \\mathbf{v}_3\\}$.",
    hints: [
      "Notice $\\mathbf{v}_3 = 2\\mathbf{v}_1 - \\mathbf{v}_2$, so $\\mathbf{v}_3$ is redundant.",
      "Solve $c_1(1, 2, -1) + c_2(2, 1, 1) = (3, 3, 1)$."
    ],
    referenceSolution: "Solve $c_1 + 2c_2 = 3$, $2c_1 + c_2 = 3$, and $-c_1 + c_2 = 1$. From the first two equations: $c_1 = 1, c_2 = 1$. Checking the third equation: $-1 + 1 = 0 \\neq 1$ (inconsistent). Therefore, $\\mathbf{w} \\notin \\operatorname{span}\\{\\mathbf{v}_1, \\mathbf{v}_2, \\mathbf{v}_3\\}$.",
    rubric: "Must show inconsistency in the third component and conclude w is not in the span."
  },
  {
    id: "math-t09-04",
    topic: "Vector Spaces, Linear Independence, Bases & Coordinates",
    subtopic: "Linear Independence vs Dependence",
    difficulty: "Easy",
    examType: "theory",
    prompt: "Define **linear independence** of a set of vectors $\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\}$ in a vector space $V$, and test whether $\\mathbf{u}_1 = (1, -1, 2)$, $\\mathbf{u}_2 = (2, 0, 1)$, and $\\mathbf{u}_3 = (1, 1, -1)$ are linearly independent in $\\mathbb{R}^3$.",
    hints: [
      "Linear independence means $c_1\\mathbf{v}_1 + \\dots + c_k\\mathbf{v}_k = \\mathbf{0} \\implies c_1 = \\dots = c_k = 0$.",
      "Compute $\\det[\\mathbf{u}_1\\; \\mathbf{u}_2\\; \\mathbf{u}_3]$."
    ],
    referenceSolution: "**Definition:** $\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\}$ is linearly independent if $\\sum_{i=1}^k c_i\\mathbf{v}_i = \\mathbf{0}$ implies $c_1 = \\dots = c_k = 0$. **Test:** $$\\det\\begin{bmatrix} 1 & 2 & 1 \\\\ -1 & 0 & 1 \\\\ 2 & 1 & -1 \\end{bmatrix} = 1(0 - 1) - 2(1 - 2) + 1(-1 - 0) = -1 + 2 - 1 = 0$$ Since the determinant is $0$, the three vectors are **linearly dependent** (indeed, $\\mathbf{u}_3 = 2\\mathbf{u}_2 - 3\\mathbf{u}_1$).",
    rubric: "Accurate definition, determinant = 0, and conclusion of linear dependence."
  },
  {
    id: "math-t09-05",
    topic: "Vector Spaces, Linear Independence, Bases & Coordinates",
    subtopic: "Linear Independence with a Parameter",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Find all real values of $k \\in \\mathbb{R}$ for which the three vectors $\\mathbf{v}_1 = (1, k, 1)$, $\\mathbf{v}_2 = (k, 1, 1)$, and $\\mathbf{v}_3 = (1, 1, k)$ form a **basis** of $\\mathbb{R}^3$.",
    hints: [
      "Three vectors in $\\mathbb{R}^3$ form a basis iff they are linearly independent, i.e., $\\det[\\mathbf{v}_1\\; \\mathbf{v}_2\\; \\mathbf{v}_3] \\neq 0$."
    ],
    referenceSolution: "Compute the determinant: $$\\det\\begin{bmatrix} 1 & k & 1 \\\\ k & 1 & 1 \\\\ 1 & 1 & k \\end{bmatrix} = 1(k - 1) - k(k^2 - 1) + 1(k - 1) = (k - 1)\\big[1 - k(k + 1) + 1\\big] = (k - 1)(2 - k - k^2) = -(k - 1)^2(k + 2)$$ They form a basis of $\\mathbb{R}^3$ if and only if $\\det \\neq 0$, i.e., for all $k \\in \\mathbb{R} \\setminus \\{-2, 1\\}$.",
    rubric: "Factored determinant -(k - 1)^2(k + 2) and condition k != -2, 1."
  },
  {
    id: "math-t09-06",
    topic: "Vector Spaces, Linear Independence, Bases & Coordinates",
    subtopic: "Basis & Dimension of a Subspace",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Let $W = \\{(x_1, x_2, x_3, x_4) \\in \\mathbb{R}^4 : x_1 + x_2 - x_3 = 0 \\text{ and } 2x_2 + x_3 - x_4 = 0\\}$. Find a **basis** of $W$ and state $\\dim(W)$.",
    hints: [
      "Choose $x_2 = s$ and $x_3 = t$ as free parameters, express $x_1$ and $x_4$ in terms of $s$ and $t$, and split into two basis vectors."
    ],
    referenceSolution: "From the equations: $x_1 = x_3 - x_2$ and $x_4 = 2x_2 + x_3$. Setting $x_2 = s$ and $x_3 = t$: $$(x_1, x_2, x_3, x_4) = s(-1, 1, 0, 2) + t(1, 0, 1, 1)$$ Since $(-1, 1, 0, 2)$ and $(1, 0, 1, 1)$ are linearly independent and span $W$, a basis is $\\{(-1, 1, 0, 2)^T,\\; (1, 0, 1, 1)^T\\}$ and $\\dim(W) = 2$.",
    rubric: "Two linearly independent basis vectors and dim(W) = 2."
  },
  {
    id: "math-t09-07",
    topic: "Vector Spaces, Linear Independence, Bases & Coordinates",
    subtopic: "Vector Space of Polynomials P_2(R)",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Show that $\\mathcal{B} = \\{p_1(x), p_2(x), p_3(x)\\}$ is a basis of $\\mathbb{P}_2(\\mathbb{R})$ (polynomials of degree $\\le 2$), where $p_1(x) = 1 + x$, $p_2(x) = 1 - x$, and $p_3(x) = 1 + x + x^2$. Then find the **coordinate vector** $[q]_{\\mathcal{B}}$ of $q(x) = 4 + 3x + 2x^2$.",
    hints: [
      "Express $q(x) = c_1(1 + x) + c_2(1 - x) + c_3(1 + x + x^2)$ and match coefficients of $1, x, x^2$."
    ],
    referenceSolution: "Matching coefficients of $x^2$, $x$, and $1$ in $c_1(1 + x) + c_2(1 - x) + c_3(1 + x + x^2) = 4 + 3x + 2x^2$: (1) $c_3 = 2$; (2) $c_1 - c_2 + c_3 = 3 \\implies c_1 - c_2 = 1$; (3) $c_1 + c_2 + c_3 = 4 \\implies c_1 + c_2 = 2$. Solving gives $c_2 = \\frac{1}{2}$, $c_1 = \\frac{3}{2}$, and $c_3 = 2$. Since the system has a unique solution for every $q \\in \\mathbb{P}_2(\\mathbb{R})$, $\\mathcal{B}$ is a basis and $[q]_{\\mathcal{B}} = \\left(\\frac{3}{2}, \\frac{1}{2}, 2\\right)^T$.",
    rubric: "Basis justification and exact coordinate vector (3/2, 1/2, 2)^T."
  },
  {
    id: "math-t09-08",
    topic: "Vector Spaces, Linear Independence, Bases & Coordinates",
    subtopic: "Change-of-Basis Matrix",
    difficulty: "Medium",
    examType: "problem",
    prompt: "In $\\mathbb{R}^2$, let $\\mathcal{E} = \\{\\mathbf{e}_1, \\mathbf{e}_2\\}$ be the standard basis and let $\\mathcal{B} = \\{\\mathbf{b}_1, \\mathbf{b}_2\\}$ where $\\mathbf{b}_1 = (2, 1)^T$ and $\\mathbf{b}_2 = (3, 2)^T$. Find the change-of-basis matrix $P_{\\mathcal{E} \\leftarrow \\mathcal{B}}$ (such that $[\mathbf{x}]_{\\mathcal{E}} = P_{\\mathcal{E} \\leftarrow \\mathcal{B}} [\mathbf{x}]_{\\mathcal{B}}$) and its inverse $P_{\\mathcal{B} \\leftarrow \\mathcal{E}}$, then compute $[\mathbf{v}]_{\\mathcal{B}}$ for $\\mathbf{v} = (7, 4)^T$.",
    hints: [
      "The columns of $P_{\\mathcal{E} \\leftarrow \\mathcal{B}}$ are simply $\\mathbf{b}_1$ and $\\mathbf{b}_2$."
    ],
    referenceSolution: "$$P_{\\mathcal{E} \\leftarrow \\mathcal{B}} = \\begin{bmatrix} 2 & 3 \\\\ 1 & 2 \\end{bmatrix}, \\qquad P_{\\mathcal{B} \\leftarrow \\mathcal{E}} = P_{\\mathcal{E} \\leftarrow \\mathcal{B}}^{-1} = \\begin{bmatrix} 2 & -3 \\\\ -1 & 2 \\end{bmatrix}$$ For $\\mathbf{v} = (7, 4)^T$: $$[\\mathbf{v}]_{\\mathcal{B}} = \\begin{bmatrix} 2 & -3 \\\\ -1 & 2 \\end{bmatrix}\\begin{bmatrix} 7 \\\\ 4 \\end{bmatrix} = \\begin{bmatrix} 2 \\\\ 1 \\end{bmatrix}$$ (indeed $2\\mathbf{b}_1 + 1\\mathbf{b}_2 = (4 + 3, 2 + 2)^T = (7, 4)^T$).",
    rubric: "Both transition matrices and coordinate vector (2, 1)^T."
  },
  {
    id: "math-t09-09",
    topic: "Vector Spaces, Linear Independence, Bases & Coordinates",
    subtopic: "Sum & Intersection of Subspaces (Grassmann's Formula)",
    difficulty: "Hard",
    examType: "theory",
    prompt: "State **Grassmann's Dimension Formula** for two subspaces $U, W$ of a finite-dimensional vector space $V$, and verify it explicitly in $\\mathbb{R}^3$ for $U = \\{(x, y, z) : x + y + z = 0\\}$ and $W = \\{(x, y, z) : x - y = 0\\}$.",
    hints: [
      "Grassmann's Formula: $\\dim(U + W) = \\dim(U) + \\dim(W) - \\dim(U \\cap W)$.",
      "Find $\\dim(U) = 2$, $\\dim(W) = 2$, and find $U \\cap W$ by solving $x + y + z = 0$ and $x - y = 0$."
    ],
    referenceSolution: "**Grassmann's Formula:** $\\dim(U + W) = \\dim(U) + \\dim(W) - \\dim(U \\cap W)$. **Verification:** $\\dim(U) = 2$ (basis $\\{(-1, 1, 0)^T, (-1, 0, 1)^T\\}$) and $\\dim(W) = 2$ (basis $\\{(1, 1, 0)^T, (0, 0, 1)^T\\}$). For $U \\cap W$: $x = y$ and $z = -2x$, giving 1D space $\\operatorname{span}\\{(1, 1, -2)^T\\}$, so $\\dim(U \\cap W) = 1$. Since $U + W \\subseteq \\mathbb{R}^3$ has $\\dim(U + W) \\le 3$ and $\\dim(U + W) \\ge \\dim(U) = 2$ with $(1, 1, 0)^T \\notin U$, $\\dim(U + W) = 3$. Checking: $3 = 2 + 2 - 1$.",
    rubric: "Accurate Grassmann formula plus dimensions dim(U)=2, dim(W)=2, dim(U cap W)=1, dim(U+W)=3."
  },
  {
    id: "math-t09-10",
    topic: "Vector Spaces, Linear Independence, Bases & Coordinates",
    subtopic: "Direct Sum of Subspaces",
    difficulty: "Medium",
    examType: "theory",
    prompt: "Define the **direct sum** $V = U \\oplus W$ of two subspaces $U, W \\subseteq V$, and prove that $U \\oplus W = V$ holds if and only if $U + W = V$ and $U \\cap W = \\{\\mathbf{0}\\}$.",
    hints: [
      "Direct sum means every $\\mathbf{v} \\in V$ decomposes **uniquely** as $\\mathbf{v} = \\mathbf{u} + \\mathbf{w}$ with $\\mathbf{u} \\in U$ and $\\mathbf{w} \\in W$."
    ],
    referenceSolution: "$V = U \\oplus W$ means every $\\mathbf{v} \\in V$ has a **unique** representation $\\mathbf{v} = \\mathbf{u} + \\mathbf{w}$ with $\\mathbf{u} \\in U, \\mathbf{w} \\in W$. **($\\implies$)** Existence of decomposition means $U + W = V$. If $\\mathbf{x} \\in U \\cap W$, then $\\mathbf{x} = \\mathbf{x} + \\mathbf{0} = \\mathbf{0} + \\mathbf{x}$ gives two representations of $\\mathbf{x}$, so by uniqueness $\\mathbf{x} = \\mathbf{0}$. **($\\Longleftarrow$)** Suppose $U + W = V$ and $U \\cap W = \\{\\mathbf{0}\\}$. If $\\mathbf{u}_1 + \\mathbf{w}_1 = \\mathbf{u}_2 + \\mathbf{w}_2$ with $\\mathbf{u}_i \\in U, \\mathbf{w}_i \\in W$, then $\\mathbf{u}_1 - \\mathbf{u}_2 = \\mathbf{w}_2 - \\mathbf{w}_1 \\in U \\cap W = \\{\\mathbf{0}\\}$, forcing $\\mathbf{u}_1 = \\mathbf{u}_2$ and $\\mathbf{w}_1 = \\mathbf{w}_2$.",
    rubric: "Definition of unique decomposition and proof of both directions using U cap W = {0}."
  },
  {
    id: "math-t09-11",
    topic: "Vector Spaces, Linear Independence, Bases & Coordinates",
    subtopic: "Row Space, Column Space & Null Space Dimensions",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Let $A = \\begin{bmatrix} 1 & 2 & 0 & 1 \\\\ 2 & 4 & 1 & 3 \\\\ 3 & 6 & 1 & 4 \\end{bmatrix}$. Find bases and dimensions of $\\operatorname{Row}(A)$, $\\operatorname{Col}(A)$, and $\\ker(A)$.",
    hints: [
      "Notice $R_3 = R_1 + R_2$, and reduce $A$ to RREF to read off $\\operatorname{Row}(A)$, pivot columns of $A$ for $\\operatorname{Col}(A)$, and null space vectors for $\\ker(A)$."
    ],
    referenceSolution: "$A \\to \\begin{bmatrix} 1 & 2 & 0 & 1 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 0 & 0 \\end{bmatrix}$ (already in RREF). **Row space:** basis $\\{(1, 2, 0, 1), (0, 0, 1, 1)\\}$, $\\dim\\operatorname{Row}(A) = 2$. **Column space:** pivot columns $1$ and $3$ of $A$ give basis $\\{(1, 2, 3)^T, (0, 1, 1)^T\\}$, $\\dim\\operatorname{Col}(A) = 2$. **Null space:** $x_1 = -2x_2 - x_4$ and $x_3 = -x_4$, so basis is $\{(-2, 1, 0, 0)^T, (-1, 0, -1, 1)^T\}$, $\\dim\\ker(A) = 2$.",
    rubric: "Bases and dimension 2 for all three subspaces: Row(A), Col(A), and ker(A)."
  },
  {
    id: "math-t09-12",
    topic: "Vector Spaces, Linear Independence, Bases & Coordinates",
    subtopic: "Extending & Extracting a Basis",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Consider the set of four vectors in $\\mathbb{R}^4$: $\\mathbf{v}_1 = (1, 1, 0, 0)^T$, $\\mathbf{v}_2 = (0, 1, 1, 0)^T$, $\\mathbf{v}_3 = (1, 2, 1, 0)^T$, and $\\mathbf{v}_4 = (0, 0, 1, 1)^T$. Determine whether $\\{\\mathbf{v}_1, \\mathbf{v}_2, \\mathbf{v}_3, \\mathbf{v}_4\\}$ is a basis of $\\mathbb{R}^4$; if not, extract a basis of their span and extend it to a basis of $\\mathbb{R}^4$.",
    hints: [
      "Notice $\\mathbf{v}_3 = \\mathbf{v}_1 + \\mathbf{v}_2$, so $\\mathbf{v}_3$ is a linear combination of $\\mathbf{v}_1$ and $\\mathbf{v}_2$."
    ],
    referenceSolution: "Since $\\mathbf{v}_3 = \\mathbf{v}_1 + \\mathbf{v}_2$, the four vectors are linearly dependent and hence **not** a basis of $\\mathbb{R}^4$. Dropping $\\mathbf{v}_3$, $\\{\\mathbf{v}_1, \\mathbf{v}_2, \\mathbf{v}_4\\}$ is linearly independent and spans the same 3D subspace. Extending to a basis of $\\mathbb{R}^4$ with $\\mathbf{e}_1 = (1, 0, 0, 0)^T$ (since its 1st coordinate is independent of $\\mathbf{v}_2, \\mathbf{v}_4$ and $e_3 - e_2$ is not spanned): $\\{\\mathbf{v}_1, \\mathbf{v}_2, \\mathbf{v}_4, (1, 0, 0, 0)^T\\}$ is a basis of $\\mathbb{R}^4$ (verified since $\\det\\begin{bmatrix} 1 & 0 & 0 & 1 \\\\ 1 & 1 & 0 & 0 \\\\ 0 & 1 & 1 & 0 \\\\ 0 & 0 & 1 & 0 \\end{bmatrix}$? Wait: row 4 is $(0,0,1,0)$, so let's pick $\\mathbf{e}_4 = (0, 0, 0, 1)^T$: $\\det\\begin{bmatrix} 1 & 0 & 0 & 0 \\\\ 1 & 1 & 0 & 0 \\\\ 0 & 1 & 1 & 0 \\\\ 0 & 0 & 1 & 1 \\end{bmatrix} = 1 \\neq 0$!).",
    rubric: "Must identify v_3 = v_1 + v_2 and provide a valid 4-vector basis of R^4."
  },
  {
    id: "math-t09-13",
    topic: "Vector Spaces, Linear Independence, Bases & Coordinates",
    subtopic: "Matrices as a Vector Space M_{2x2}(R)",
    difficulty: "Easy",
    examType: "problem",
    prompt: "In the vector space $\\mathbb{R}^{2 \\times 2}$ (dimension $4$), determine whether the three matrices $A_1 = \\begin{bmatrix} 1 & 1 \\\\ 0 & 0 \\end{bmatrix}$, $A_2 = \\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix}$, and $A_3 = \\begin{bmatrix} 1 & 0 \\\\ -1 & 0 \\end{bmatrix}$ are linearly independent.",
    hints: [
      "Compute $A_1 - A_2$ and compare with $A_3$."
    ],
    referenceSolution: "Notice that $$A_1 - A_2 = \\begin{bmatrix} 1 & 1 \\\\ 0 & 0 \\end{bmatrix} - \\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix} = \\begin{bmatrix} 1 & 0 \\\\ -1 & 0 \\end{bmatrix} = A_3$$ Thus $A_1 - A_2 - A_3 = O$ with non-zero coefficients $(1, -1, -1)$, so the three matrices are **linearly dependent**.",
    rubric: "Explicit linear relation A_1 - A_2 - A_3 = O and conclusion of linear dependence."
  },
  {
    id: "math-t09-14",
    topic: "Vector Spaces, Linear Independence, Bases & Coordinates",
    subtopic: "Coordinate Vectors in R^3",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Find the coordinate vector $[\\mathbf{x}]_{\\mathcal{B}}$ of $\\mathbf{x} = (5, 3, -2)^T$ with respect to the basis $\\mathcal{B} = \\{(1, 1, 0)^T, (0, 1, 1)^T, (1, 0, 1)^T\\}$ of $\\mathbb{R}^3$.",
    hints: [
      "Solve $c_1(1, 1, 0)^T + c_2(0, 1, 1)^T + c_3(1, 0, 1)^T = (5, 3, -2)^T$."
    ],
    referenceSolution: "System: $c_1 + c_3 = 5$, $c_1 + c_2 = 3$, $c_2 + c_3 = -2$. Adding all three equations gives $2(c_1 + c_2 + c_3) = 6 \\implies c_1 + c_2 + c_3 = 3$. Subtracting each equation from this sum: $c_2 = -2$, $c_3 = 0$, and $c_1 = 5$. Thus $[\\mathbf{x}]_{\\mathcal{B}} = (5, -2, 0)^T$.",
    rubric: "Exact coordinate vector (5, -2, 0)^T."
  },
  {
    id: "math-t09-15",
    topic: "Vector Spaces, Linear Independence, Bases & Coordinates",
    subtopic: "Linear Independence of Functions",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Prove that the functions $f_1(x) = 1$, $f_2(x) = e^x$, and $f_3(x) = e^{-x}$ are **linearly independent** in the vector space of real-valued functions on $\\mathbb{R}$.",
    hints: [
      "Assume $c_1 + c_2 e^x + c_3 e^{-x} = 0$ for all $x \\in \\mathbb{R}$, and evaluate at multiple values of $x$ (e.g., $x = 0$, $x = 1$, $x = -1$) or differentiate twice."
    ],
    referenceSolution: "Suppose $c_1 + c_2 e^x + c_3 e^{-x} = 0$ for all $x \\in \\mathbb{R}$. Evaluating at $x = 0$ gives $c_1 + c_2 + c_3 = 0$. Differentiating with respect to $x$ gives $c_2 e^x - c_3 e^{-x} = 0$ (at $x = 0$: $c_2 - c_3 = 0 \implies c_3 = c_2$). Differentiating a second time gives $c_2 e^x + c_3 e^{-x} = 0$ (at $x = 0$: $c_2 + c_3 = 0$). Hence $c_2 = c_3 = 0$, and substituting back gives $c_1 = 0$. Thus $\{1, e^x, e^{-x}\}$ is linearly independent.",
    rubric: "Must prove c_1 = c_2 = c_3 = 0 rigorously (via differentiation or evaluation at distinct points)."
  },
  {
    id: "math-t09-16",
    topic: "Vector Spaces, Linear Independence, Bases & Coordinates",
    subtopic: "Steinitz Exchange / Basis Size Theorem",
    difficulty: "Hard",
    examType: "theory",
    prompt: "Prove that if a vector space $V$ admits a basis of $n$ vectors, then any set of $m > n$ vectors in $V$ is **linearly dependent**.",
    hints: [
      "Write each of the $m$ vectors in terms of the $n$-vector basis $\\{\\mathbf{b}_1, \\dots, \\mathbf{b}_n\\}$, forming an $n \\times m$ coefficient matrix with $n < m$."
    ],
    referenceSolution: "Let $\\mathcal{B} = \\{\\mathbf{b}_1, \\dots, \\mathbf{b}_n\\}$ be a basis of $V$, and let $\\mathbf{w}_1, \\dots, \\mathbf{w}_m \\in V$ with $m > n$. Express each $\\mathbf{w}_j = \\sum_{i=1}^n a_{ij}\\mathbf{b}_i$. A linear combination $\\sum_{j=1}^m c_j\\mathbf{w}_j = \\mathbf{0}$ holds iff $\\sum_{j=1}^m c_j a_{ij} = 0$ for all $i = 1, \\dots, n$. This is a homogeneous linear system of $n$ equations in $m$ unknowns with $n < m$, so it admits a non-trivial solution $(c_1, \\dots, c_m) \\neq \\mathbf{0}$. Hence $\\{\\mathbf{w}_1, \\dots, \\mathbf{w}_m\\}$ is linearly dependent.",
    rubric: "Must translate vector dependence into a homogeneous system with n < m and invoke non-trivial solutions."
  },
  {
    id: "math-t09-17",
    topic: "Vector Spaces, Linear Independence, Bases & Coordinates",
    subtopic: "Subspace Generated by a Set & Idempotence of Span",
    difficulty: "Easy",
    examType: "theory",
    prompt: "Prove that for any subset $S \\subseteq V$ of a vector space $V$, $\\operatorname{span}(S)$ is the **smallest subspace** of $V$ containing $S$ (i.e., $\\operatorname{span}(S)$ is a subspace containing $S$, and if $W$ is any subspace with $S \\subseteq W$, then $\\operatorname{span}(S) \\subseteq W$).",
    hints: [
      "Every subspace $W$ containing $S$ must be closed under finite linear combinations."
    ],
    referenceSolution: "If $S = \\emptyset$, $\\operatorname{span}(\\emptyset) = \\{\\mathbf{0}\\}$ is a subspace contained in every subspace. If $S \\neq \\emptyset$, $\\operatorname{span}(S)$ is closed under addition and scalar multiplication by definition of linear combinations, and every $\\mathbf{s} \\in S$ equals $1\\cdot\\mathbf{s} \\in \\operatorname{span}(S)$. Now let $W$ be any subspace with $S \\subseteq W$. Since $W$ is closed under addition and scalar multiplication, by induction $W$ contains every finite linear combination $\\sum_{i=1}^k c_i\\mathbf{s}_i$ ($\\mathbf{s}_i \\in S$). Thus $\\operatorname{span}(S) \\subseteq W$.",
    rubric: "Must prove both that span(S) contains S and is contained in every subspace containing S."
  },
  {
    id: "math-t09-18",
    topic: "Vector Spaces, Linear Independence, Bases & Coordinates",
    subtopic: "Intersection of Subspaces",
    difficulty: "Easy",
    examType: "theory",
    prompt: "Prove that the intersection $U \\cap W$ of two subspaces $U$ and $W$ of a vector space $V$ is always a subspace of $V$, whereas the union $U \\cup W$ is a subspace if and only if $U \\subseteq W$ or $W \\subseteq U$.",
    hints: [
      "For $U \\cap W$, check closure under $\\mathbf{u} + \\mathbf{v}$ and $c\\mathbf{u}$ using membership in both $U$ and $W$.",
      "For $U \\cup W$, prove ($\\Longleftarrow$) trivially and ($\\implies$) by contradiction if $\\mathbf{u} \\in U \\setminus W$ and $\\mathbf{w} \\in W \\setminus U$, considering $\\mathbf{u} + \\mathbf{w}$."
    ],
    referenceSolution: "**Intersection:** Both $U$ and $W$ contain $\\mathbf{0}$, so $\\mathbf{0} \\in U \\cap W$. If $\\mathbf{x}, \\mathbf{y} \\in U \\cap W$ and $c \\in \\mathbb{R}$, then $\\mathbf{x} + \\mathbf{y}$ and $c\\mathbf{x}$ lie in $U$ (since $U$ is a subspace) and in $W$ (since $W$ is a subspace), so they lie in $U \\cap W$. **Union:** Clearly $U \\subseteq W$ or $W \\subseteq U$ makes $U \\cup W$ equal to $W$ or $U$, which is a subspace. Conversely, suppose $U \\cup W$ is a subspace and neither $U \\subseteq W$ nor $W \\subseteq U$; pick $\\mathbf{u} \\in U \\setminus W$ and $\\mathbf{w} \\in W \\setminus U$. Since $\\mathbf{u} + \\mathbf{w} \\in U \\cup W$, either $\\mathbf{u} + \\mathbf{w} \\in U \\implies \\mathbf{w} = (\\mathbf{u} + \\mathbf{w}) - \\mathbf{u} \\in U$ (contradiction) or $\\mathbf{u} + \\mathbf{w} \\in W \\implies \\mathbf{u} = (\\mathbf{u} + \\mathbf{w}) - \\mathbf{w} \\in W$ (contradiction).",
    rubric: "Proof of subspace property for intersection plus both directions for union."
  },
  {
    id: "math-t09-19",
    topic: "Vector Spaces, Linear Independence, Bases & Coordinates",
    subtopic: "Symmetric Matrices Subspace",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Let $\\operatorname{Sym}_2(\\mathbb{R}) = \\{A \\in \\mathbb{R}^{2 \\times 2} : A^T = A\\}$. Prove $\\operatorname{Sym}_2(\\mathbb{R})$ is a subspace of $\\mathbb{R}^{2 \\times 2}$, write down an explicit basis, and state its dimension.",
    hints: [
      "Use $(A + B)^T = A^T + B^T$ and $(cA)^T = cA^T$."
    ],
    referenceSolution: "Since $(A + B)^T = A^T + B^T = A + B$ and $(cA)^T = cA^T = cA$ for $A, B \\in \\operatorname{Sym}_2(\\mathbb{R})$ and $c \\in \\mathbb{R}$, $\\operatorname{Sym}_2(\\mathbb{R})$ is a subspace. Every symmetric $2 \\times 2$ matrix has the form $\\begin{bmatrix} a & b \\\\ b & c \\end{bmatrix} = a\\begin{bmatrix} 1 & 0 \\\\ 0 & 0 \\end{bmatrix} + b\\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix} + c\\begin{bmatrix} 0 & 0 \\\\ 0 & 1 \\end{bmatrix}$. These three matrices are linearly independent and span $\\operatorname{Sym}_2(\\mathbb{R})$, so $\\dim\\operatorname{Sym}_2(\\mathbb{R}) = 3$.",
    rubric: "Subspace proof, three basis matrices, and dimension 3."
  },
  {
    id: "math-t09-20",
    topic: "Vector Spaces, Linear Independence, Bases & Coordinates",
    subtopic: "Trace-Zero Matrices Subspace",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Let $W = \\{A \\in \\mathbb{R}^{2 \\times 2} : \\operatorname{tr}(A) = 0\\}$. Find a basis of $W$ and determine $\\dim(W)$.",
    hints: [
      "A matrix $\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix}$ has trace zero iff $d = -a$."
    ],
    referenceSolution: "$\\operatorname{tr}\\begin{bmatrix} a & b \\\\ c & d \\end{bmatrix} = a + d = 0 \\iff d = -a$. Thus any $A \\in W$ writes uniquely as: $$\\begin{bmatrix} a & b \\\\ c & -a \\end{bmatrix} = a\\begin{bmatrix} 1 & 0 \\\\ 0 & -1 \\end{bmatrix} + b\\begin{bmatrix} 0 & 1 \\\\ 0 & 0 \\end{bmatrix} + c\\begin{bmatrix} 0 & 0 \\\\ 1 & 0 \\end{bmatrix}$$ A basis is $\\left\\{\\begin{bmatrix} 1 & 0 \\\\ 0 & -1 \\end{bmatrix},\\; \\begin{bmatrix} 0 & 1 \\\\ 0 & 0 \\end{bmatrix},\\; \\begin{bmatrix} 0 & 0 \\\\ 1 & 0 \\end{bmatrix}\\right\\}$, so $\\dim(W) = 3$.",
    rubric: "Three linearly independent basis matrices and dimension 3."
  },
  {
    id: "math-t09-21",
    topic: "Vector Spaces, Linear Independence, Bases & Coordinates",
    subtopic: "Parametric Subspace Dimension",
    difficulty: "Hard",
    examType: "problem",
    prompt: "In $\\mathbb{R}^3$, let $U_k = \\operatorname{span}\\{(1, k, 0)^T,\\; (0, 1, k)^T,\\; (1, 1 + k, k)^T\\}$ for $k \\in \\mathbb{R}$. Determine $\\dim(U_k)$ for all $k \\in \\mathbb{R}$.",
    hints: [
      "Notice the third vector equals $(1, k, 0)^T + (0, 1, k)^T$ for **every** $k \\in \\mathbb{R}$!"
    ],
    referenceSolution: "For every $k \\in \\mathbb{R}$, $\\mathbf{v}_3 = (1, 1 + k, k)^T = (1, k, 0)^T + (0, 1, k)^T = \\mathbf{v}_1 + \\mathbf{v}_2$, so $\\operatorname{span}\\{\\mathbf{v}_1, \\mathbf{v}_2, \\mathbf{v}_3\\} = \\operatorname{span}\\{\\mathbf{v}_1, \\mathbf{v}_2\\}$. Because $\\mathbf{v}_1 = (1, k, 0)^T$ and $\\mathbf{v}_2 = (0, 1, k)^T$ have first components $1$ and $0$ respectively, they are linearly independent for **every** $k \\in \\mathbb{R}$. Thus $\\dim(U_k) = 2$ for all $k \\in \\mathbb{R}$.",
    rubric: "Must recognize v_3 = v_1 + v_2 and linear independence of v_1, v_2 for all k, giving dim = 2."
  },
  {
    id: "math-t09-22",
    topic: "Vector Spaces, Linear Independence, Bases & Coordinates",
    subtopic: "Transition Between Two Non-Standard Bases",
    difficulty: "Hard",
    examType: "problem",
    prompt: "In $\\mathbb{R}^2$, let $\\mathcal{B}_1 = \\{(1, 1)^T, (1, -1)^T\\}$ and $\\mathcal{B}_2 = \\{(2, 1)^T, (1, 3)^T\\}$. Find the change-of-basis matrix $P_{\\mathcal{B}_2 \\leftarrow \\mathcal{B}_1}$ such that $[\\mathbf{x}]_{\\mathcal{B}_2} = P_{\\mathcal{B}_2 \\leftarrow \\mathcal{B}_1} [\\mathbf{x}]_{\\mathcal{B}_1}$.",
    hints: [
      "Use the factorization $P_{\\mathcal{B}_2 \\leftarrow \\mathcal{B}_1} = P_{\\mathcal{B}_2 \\leftarrow \\mathcal{E}} P_{\\mathcal{E} \\leftarrow \\mathcal{B}_1} = M_2^{-1} M_1$, where $M_1 = [\\mathbf{b}_{1,1}\\; \\mathbf{b}_{1,2}]$ and $M_2 = [\\mathbf{b}_{2,1}\\; \\mathbf{b}_{2,2}]$."
    ],
    referenceSolution: "Let $M_1 = \\begin{bmatrix} 1 & 1 \\\\ 1 & -1 \\end{bmatrix}$ and $M_2 = \\begin{bmatrix} 2 & 1 \\\\ 1 & 3 \\end{bmatrix}$. Since $\\det(M_2) = 6 - 1 = 5$, $M_2^{-1} = \\frac{1}{5}\\begin{bmatrix} 3 & -1 \\\\ -1 & 2 \\end{bmatrix}$. Therefore: $$P_{\\mathcal{B}_2 \\leftarrow \\mathcal{B}_1} = M_2^{-1} M_1 = \\frac{1}{5}\\begin{bmatrix} 3 & -1 \\\\ -1 & 2 \\end{bmatrix}\\begin{bmatrix} 1 & 1 \\\\ 1 & -1 \\end{bmatrix} = \\frac{1}{5}\\begin{bmatrix} 2 & 4 \\\\ 1 & -3 \\end{bmatrix}$$",
    rubric: "Exact matrix (1/5) [[2, 4], [1, -3]]."
  },
  {
    id: "math-t09-23",
    topic: "Vector Spaces, Linear Independence, Bases & Coordinates",
    subtopic: "Span Equality of Two Vector Sets",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Determine whether $\\operatorname{span}\\{(1, 2, 0)^T, (0, 1, 1)^T\\}$ and $\\operatorname{span}\\{(1, 3, 1)^T, (2, 5, 1)^T\\}$ are equal subspaces of $\\mathbb{R}^3$.",
    hints: [
      "Check if $(2, 5, 1)^T$ is in the first span: $(2, 5, 1)^T = 2(1, 2, 0)^T + 1(0, 1, 1)^T$, and $(1, 3, 1)^T = 1(1, 2, 0)^T + 1(0, 1, 1)^T$. Since both sets have two linearly independent vectors, compare their spans."
    ],
    referenceSolution: "Let $U = \\operatorname{span}\\{(1, 2, 0)^T, (0, 1, 1)^T\\}$ and $W = \\operatorname{span}\\{(1, 3, 1)^T, (2, 5, 1)^T\\}$. Clearly $\\dim(U) = 2$ and $\\dim(W) = 2$ (as $(1, 3, 1)^T$ and $(2, 5, 1)^T$ are not scalar multiples). Moreover, $(1, 3, 1)^T = (1, 2, 0)^T + (0, 1, 1)^T \\in U$ and $(2, 5, 1)^T = 2(1, 2, 0)^T + (0, 1, 1)^T \\in U$. Thus $W \\subseteq U$, and since $\\dim(W) = \\dim(U) = 2$, we conclude $U = W$.",
    rubric: "Must show both generators of W lie in U and justify equality (via dimension or expressing basis of U in W)."
  },
  {
    id: "math-t09-24",
    topic: "Vector Spaces, Linear Independence, Bases & Coordinates",
    subtopic: "Dimension of Sum of Two Subspaces in R^4",
    difficulty: "Medium",
    examType: "problem",
    prompt: "In $\\mathbb{R}^4$, let $U = \\operatorname{span}\\{(1, 1, 0, 0)^T, (0, 0, 1, 1)^T\\}$ and $W = \\operatorname{span}\\{(1, 0, 1, 0)^T, (0, 1, 0, 1)^T\\}$. Find $\\dim(U)$, $\\dim(W)$, $\\dim(U + W)$, and $\\dim(U \\cap W)$.",
    hints: [
      "All four spanning vectors are linearly independent! Check $\\det[(1,1,0,0)^T, (0,0,1,1)^T, (1,0,1,0)^T, (0,1,0,1)^T]$."
    ],
    referenceSolution: "The four vectors $\\mathbf{u}_1 = (1, 1, 0, 0)^T$, $\\mathbf{u}_2 = (0, 0, 1, 1)^T$, $\\mathbf{w}_1 = (1, 0, 1, 0)^T$, and $\\mathbf{w}_2 = (0, 1, 0, 1)^T$ are linearly independent (notice $\\mathbf{u}_1 + \\mathbf{u}_2 = (1, 1, 1, 1)^T = \\mathbf{w}_1 + \\mathbf{w}_2$). Thus $\\dim(U) = 2$, $\\dim(W) = 2$, and $\\dim(U + W) = 4$ (so $U + W = \\mathbb{R}^4$). By Grassmann's formula, $\\dim(U \\cap W) = 2 + 2 - 4 = 0$, i.e., $U \\cap W = \\{\\mathbf{0}\\}$ (a direct sum $\\mathbb{R}^4 = U \\oplus W$).",
    rubric: "Dimensions dim(U)=2, dim(W)=2, dim(U+W)=4, and dim(U cap W)=0 required."
  },
  {
    id: "math-t09-25",
    topic: "Vector Spaces, Linear Independence, Bases & Coordinates",
    subtopic: "Linear Dependence Criteria",
    difficulty: "Easy",
    examType: "theory",
    prompt: "Prove the **Linear Dependence Lemma**: a set of two or more vectors $\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\}$ ($k \\ge 2$) in a vector space $V$ is linearly dependent if and only if at least one vector $\\mathbf{v}_j$ can be written as a linear combination of the preceding vectors $\\mathbf{v}_1, \\dots, \\mathbf{v}_{j-1}$.",
    hints: [
      "For ($\\Longleftarrow$), if $\\mathbf{v}_j = \\sum_{i=1}^{j-1} c_i\\mathbf{v}_i$, subtract $\\mathbf{v}_j$ to get a non-trivial combination equal to $\\mathbf{0}$.",
      "For ($\\implies$), take the largest index $j$ such that $c_j \\neq 0$ in $\\sum_{i=1}^k c_i\\mathbf{v}_i = \\mathbf{0}$ and solve for $\\mathbf{v}_j$."
    ],
    referenceSolution: "**($\\Longleftarrow$)** If $\\mathbf{v}_j = \\sum_{i=1}^{j-1} c_i\\mathbf{v}_i$, then $\\sum_{i=1}^{j-1} c_i\\mathbf{v}_i - 1\\cdot\\mathbf{v}_j + \\sum_{i=j+1}^k 0\\cdot\\mathbf{v}_i = \\mathbf{0}$, which has coefficient $-1 \\neq 0$ on $\\mathbf{v}_j$, so the set is linearly dependent. **($\\implies$)** Suppose $\\sum_{i=1}^k c_i\\mathbf{v}_i = \\mathbf{0}$ with not all $c_i = 0$. Let $j = \\max\\{i : c_i \\neq 0\\}$. Then $c_j\\mathbf{v}_j = -\\sum_{i=1}^{j-1} c_i\\mathbf{v}_i$, and dividing by $c_j \\neq 0$ yields $\\mathbf{v}_j = \\sum_{i=1}^{j-1} (-c_i/c_j)\\mathbf{v}_i$.",
    rubric: "Both directions proven cleanly using largest non-zero coefficient index."
  },
  {
    id: "math-t09-26",
    topic: "Vector Spaces, Linear Independence, Bases & Coordinates",
    subtopic: "Polynomial Basis & Interpolation Coordinates",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Show that $\\mathcal{B} = \\{1,\\; x - 1,\\; (x - 1)^2\\}$ is a basis of $\\mathbb{P}_2(\\mathbb{R})$, and express $p(x) = x^2 + 2x + 3$ in this basis.",
    hints: [
      "Write $x = 1 + (x - 1)$ and $x^2 = 1 + 2(x - 1) + (x - 1)^2$."
    ],
    referenceSolution: "Since $\\deg(1)=0$, $\\deg(x-1)=1$, and $\\deg((x-1)^2)=2$ are pairwise distinct, $\\mathcal{B}$ is linearly independent in the 3D space $\\mathbb{P}_2(\\mathbb{R})$ and hence a basis. Substituting $x = (x - 1) + 1$: $$p(x) = \\big((x - 1) + 1\\big)^2 + 2\\big((x - 1) + 1\\big) + 3 = (x - 1)^2 + 4(x - 1) + 6$$ Thus $[p]_{\\mathcal{B}} = (6, 4, 1)^T$.",
    rubric: "Basis proof and expansion 6 + 4(x - 1) + (x - 1)^2 (coordinate vector (6, 4, 1)^T)."
  },
  {
    id: "math-t09-27",
    topic: "Vector Spaces, Linear Independence, Bases & Coordinates",
    subtopic: "Kernel of Transpose & Left Null Space",
    difficulty: "Medium",
    examType: "problem",
    prompt: "For $A = \\begin{bmatrix} 1 & 2 & -1 \\\\ 2 & 4 & -2 \\\\ 1 & 1 & 1 \\end{bmatrix}$, find a basis for $\\ker(A^T)$ and verify that $\\dim\\ker(A^T) + \\operatorname{rank}(A) = 3$.",
    hints: [
      "Note $A^T = \\begin{bmatrix} 1 & 2 & 1 \\\\ 2 & 4 & 1 \\\\ -1 & -2 & 1 \\end{bmatrix}$ and solve $A^T \\mathbf{y} = \\mathbf{0}$."
    ],
    referenceSolution: "Row reducing $A^T = \\begin{bmatrix} 1 & 2 & 1 \\\\ 2 & 4 & 1 \\\\ -1 & -2 & 1 \\end{bmatrix} \\xrightarrow{\\substack{R_2 - 2R_1 \\\\ R_3 + R_1}} \\begin{bmatrix} 1 & 2 & 1 \\\\ 0 & 0 & -1 \\\\ 0 & 0 & 2 \\end{bmatrix} \\to \\begin{bmatrix} 1 & 2 & 0 \\\\ 0 & 0 & 1 \\\\ 0 & 0 & 0 \\end{bmatrix}$. Thus $y_3 = 0$ and $y_1 = -2y_2$, giving basis $\\{(-2, 1, 0)^T\\}$ and $\\dim\\ker(A^T) = 1$. Since $\\operatorname{rank}(A) = 2$, $1 + 2 = 3$.",
    rubric: "Basis vector (-2, 1, 0)^T, dim ker(A^T) = 1, and rank = 2."
  },
  {
    id: "math-t09-28",
    topic: "Vector Spaces, Linear Independence, Bases & Coordinates",
    subtopic: "Dimension of Solution Space of Homogeneous System",
    difficulty: "Easy",
    examType: "problem",
    prompt: "A homogeneous linear system $A\\mathbf{x} = \\mathbf{0}$ has $5$ equations in $8$ unknowns, and $\\operatorname{rank}(A) = 4$. What is the dimension of its solution space $\\ker(A)$, and how many free variables are there?",
    hints: [
      "Use $\\dim\\ker(A) = n - \\operatorname{rank}(A)$ where $n = 8$ is the number of unknowns (columns)."
    ],
    referenceSolution: "There are $n = 8$ unknowns and $\\operatorname{rank}(A) = 4$. By the Rank-Nullity Theorem, $\\dim\\ker(A) = 8 - 4 = 4$, so there are **$4$ free variables**.",
    rubric: "Dimension 4 and 4 free variables (using 8 unknowns, not 5 equations)."
  },
  {
    id: "math-t09-29",
    topic: "Vector Spaces, Linear Independence, Bases & Coordinates",
    subtopic: "Independent Vectors Under Linear Map",
    difficulty: "Hard",
    examType: "theory",
    prompt: "Suppose $T: V \\to W$ is an **injective** linear transformation and $\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\}$ is a linearly independent set in $V$. Prove that $\\{T(\\mathbf{v}_1), \\dots, T(\\mathbf{v}_k)\\}$ is linearly independent in $W$.",
    hints: [
      "Start with $\\sum_{i=1}^k c_i T(\\mathbf{v}_i) = \\mathbf{0}_W$, use linearity to pull the sum inside $T$, and apply injectivity of $T$."
    ],
    referenceSolution: "Suppose $\\sum_{i=1}^k c_i T(\\mathbf{v}_i) = \\mathbf{0}_W$. By linearity of $T$, this is equivalent to $T\\left(\\sum_{i=1}^k c_i \\mathbf{v}_i\\right) = \\mathbf{0}_W$. Since $T$ is injective, $\\ker(T) = \\{\\mathbf{0}_V\\}$, so $\\sum_{i=1}^k c_i \\mathbf{v}_i = \\mathbf{0}_V$. Because $\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_k\\}$ is linearly independent in $V$, we obtain $c_1 = c_2 = \\dots = c_k = 0$. Hence $\\{T(\\mathbf{v}_1), \\dots, T(\\mathbf{v}_k)\\}$ is linearly independent.",
    rubric: "Must use linearity of T and injectivity (ker(T) = {0}) before invoking linear independence of v_i."
  },
  {
    id: "math-t09-30",
    topic: "Vector Spaces, Linear Independence, Bases & Coordinates",
    subtopic: "Subspaces of Functions",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Let $\\mathcal{F}(\\mathbb{R}, \\mathbb{R})$ be the vector space of all functions $f: \\mathbb{R} \\to \\mathbb{R}$. Prove that the set of **even functions** $\\mathcal{E} = \\{f : f(-x) = f(x) \\; \\forall x \\in \\mathbb{R}\\}$ and the set of **odd functions** $\\mathcal{O} = \\{g : g(-x) = -g(x) \\; \\forall x \\in \\mathbb{R}\\}$ are both subspaces of $\\mathcal{F}(\\mathbb{R}, \\mathbb{R})$.",
    hints: [
      "Check $(f + g)(-x)$ and $(cf)(-x)$ for even functions, and analogously for odd functions."
    ],
    referenceSolution: "**Even subspace $\\mathcal{E}$:** Zero function is even. For $f_1, f_2 \\in \\mathcal{E}$ and $c \\in \\mathbb{R}$: $(f_1 + f_2)(-x) = f_1(-x) + f_2(-x) = f_1(x) + f_2(x) = (f_1 + f_2)(x)$, and $(cf_1)(-x) = c f_1(-x) = c f_1(x) = (cf_1)(x)$. **Odd subspace $\\mathcal{O}$:** Zero function is odd. For $g_1, g_2 \\in \\mathcal{O}$ and $c \\in \\mathbb{R}$: $(g_1 + g_2)(-x) = -g_1(x) - g_2(x) = -(g_1 + g_2)(x)$, and $(cg_1)(-x) = c(-g_1(x)) = -(cg_1)(x)$. Thus both $\\mathcal{E}$ and $\\mathcal{O}$ are subspaces.",
    rubric: "Closure under addition and scalar multiplication verified for both even and odd functions."
  },

  // =========================================================================
  // TOPIC 10: Linear Transformations (30 Problems)
  // =========================================================================
  {
    id: "math-t10-01",
    topic: "Linear Transformations",
    subtopic: "Definition of Linear Transformation",
    difficulty: "Easy",
    examType: "theory",
    prompt: "Define a **linear transformation** $T: V \\to W$ between two vector spaces over $\\mathbb{R}$, and prove that every linear transformation satisfies $T(\\mathbf{0}_V) = \\mathbf{0}_W$.",
    hints: [
      "Linearity requires $T(\\mathbf{u} + \\mathbf{v}) = T(\\mathbf{u}) + T(\\mathbf{v})$ and $T(c\\mathbf{v}) = cT(\\mathbf{v})$ for all $\\mathbf{u}, \\mathbf{v} \\in V$ and $c \\in \\mathbb{R}$.",
      "Write $\\mathbf{0}_V = 0 \\cdot \\mathbf{v}$."
    ],
    referenceSolution: "**Definition:** $T: V \\to W$ is linear if for all $\\mathbf{u}, \\mathbf{v} \\in V$ and $c \\in \\mathbb{R}$, $T(\\mathbf{u} + \\mathbf{v}) = T(\\mathbf{u}) + T(\\mathbf{v})$ and $T(c\\mathbf{v}) = cT(\\mathbf{v})$. **Proof:** For any $\\mathbf{v} \\in V$, $\\mathbf{0}_V = 0 \\cdot \\mathbf{v}$, so $T(\\mathbf{0}_V) = T(0 \\cdot \\mathbf{v}) = 0 \\cdot T(\\mathbf{v}) = \\mathbf{0}_W$.",
    rubric: "Both additivity and homogeneity axioms plus T(0) = 0 proof via 0 * v."
  },
  {
    id: "math-t10-02",
    topic: "Linear Transformations",
    subtopic: "Testing Linearity vs Non-Linearity",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Determine which of the following maps $T: \\mathbb{R}^3 \\to \\mathbb{R}^2$ are linear transformations, and prove non-linearity for those that are not: (a) $T_1(x, y, z) = (2x - y + 3z,\\; x + 4y)$, (b) $T_2(x, y, z) = (x + 1,\\; y - z)$, and (c) $T_3(x, y, z) = (xy,\\; z)$.",
    hints: [
      "Check $T_2(\\mathbf{0}) \\neq \\mathbf{0}$ for (b), and test scaling $T_3(2\\mathbf{v}) \\neq 2T_3(\\mathbf{v})$ for (c)."
    ],
    referenceSolution: "(a) $T_1$ **is linear** (each component is a homogeneous linear expression in $x, y, z$). (b) $T_2$ is **not linear** because $T_2(0, 0, 0) = (1, 0) \\neq (0, 0)$. (c) $T_3$ is **not linear** because for $\\mathbf{v} = (1, 1, 1)$: $T_3(2\\mathbf{v}) = T_3(2, 2, 2) = (4, 2)$, whereas $2T_3(1, 1, 1) = 2(1, 1) = (2, 2) \\neq (4, 2)$.",
    rubric: "Correct classification of all three maps with concrete counterexamples for T_2 and T_3."
  },
  {
    id: "math-t10-03",
    topic: "Linear Transformations",
    subtopic: "Kernel, Image & Rank-Nullity Theorem",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Let $T: \\mathbb{R}^4 \\to \\mathbb{R}^3$ be defined by $T(x_1, x_2, x_3, x_4) = (x_1 + 2x_2 - x_3,\\; 2x_1 + 4x_2 - x_3 + x_4,\\; -x_1 - 2x_2 + 2x_3 + x_4)$. Find a basis of $\\ker(T)$, a basis of $\\operatorname{Im}(T)$, and verify the **Rank-Nullity Theorem**.",
    hints: [
      "Write the standard matrix $A$ of $T$ and row reduce to find $\\ker(T)$ and pivot columns of $A$ for $\\operatorname{Im}(T)$."
    ],
    referenceSolution: "Standard matrix $A = \\begin{bmatrix} 1 & 2 & -1 & 0 \\\\ 2 & 4 & -1 & 1 \\\\ -1 & -2 & 2 & 1 \\end{bmatrix} \\to \\begin{bmatrix} 1 & 2 & -1 & 0 \\\\ 0 & 0 & 1 & 1 \\\\ 0 & 0 & 0 & 0 \\end{bmatrix}$. **Kernel:** $x_3 = -x_4$ and $x_1 = -2x_2 - x_4$, so $\\ker(T) = \\operatorname{span}\\{(-2, 1, 0, 0)^T,\\; (-1, 0, -1, 1)^T\\}$ with $\\operatorname{nullity}(T) = 2$. **Image:** Pivot columns $1$ and $3$ of $A$ give basis $\\{(1, 2, -1)^T, (-1, -1, 2)^T\\}$ with $\\operatorname{rank}(T) = 2$. **Rank-Nullity:** $\\operatorname{rank}(T) + \\operatorname{nullity}(T) = 2 + 2 = 4 = \\dim(\\mathbb{R}^4)$.",
    rubric: "Bases of ker(T) and Im(T), dimensions 2 and 2, and sum equal to 4."
  },
  {
    id: "math-t10-04",
    topic: "Linear Transformations",
    subtopic: "Injectivity & Surjectivity via Kernel/Image",
    difficulty: "Medium",
    examType: "theory",
    prompt: "Prove that a linear transformation $T: V \\to W$ is **injective** if and only if $\\ker(T) = \\{\\mathbf{0}_V\\}$.",
    hints: [
      "For ($\\implies$), use $T(\\mathbf{0}_V) = \\mathbf{0}_W$. For ($\\Longleftarrow$), start from $T(\\mathbf{u}) = T(\\mathbf{v})$, subtract to get $T(\\mathbf{u} - \\mathbf{v}) = \\mathbf{0}_W$, and use linearity."
    ],
    referenceSolution: "**($\\implies$)** Suppose $T$ is injective. Since $T(\\mathbf{0}_V) = \\mathbf{0}_W$, any $\\mathbf{v} \\in \\ker(T)$ satisfies $T(\\mathbf{v}) = \\mathbf{0}_W = T(\\mathbf{0}_V)$, so injectivity forces $\\mathbf{v} = \\mathbf{0}_V$. Thus $\\ker(T) = \\{\\mathbf{0}_V\\}$. **($\\Longleftarrow$)** Suppose $\\ker(T) = \\{\\mathbf{0}_V\\}$ and let $T(\\mathbf{u}) = T(\\mathbf{v})$. By linearity, $T(\\mathbf{u} - \\mathbf{v}) = T(\\mathbf{u}) - T(\\mathbf{v}) = \\mathbf{0}_W$, so $\\mathbf{u} - \\mathbf{v} \\in \\ker(T) = \\{\\mathbf{0}_V\\}$, hence $\\mathbf{u} = \\mathbf{v}$.",
    rubric: "Both directions proven cleanly."
  },
  {
    id: "math-t10-05",
    topic: "Linear Transformations",
    subtopic: "Matrix Representation in Non-Standard Bases",
    difficulty: "Hard",
    examType: "problem",
    prompt: "Let $T: \\mathbb{R}^2 \\to \\mathbb{R}^2$ be the linear transformation $T(x, y) = (3x + y,\\; 2x + 4y)$. Let $\\mathcal{B} = \\{\\mathbf{b}_1, \\mathbf{b}_2\\}$ where $\\mathbf{b}_1 = (1, 1)^T$ and $\\mathbf{b}_2 = (1, 2)^T$. Find the matrix representation $[T]_{\\mathcal{B}}$ of $T$ with respect to the basis $\\mathcal{B}$.",
    hints: [
      "Compute $T(\\mathbf{b}_1)$ and $T(\\mathbf{b}_2)$ in $\\mathbb{R}^2$, express each in the basis $\\mathcal{B}$, and place those coordinate vectors as the columns of $[T]_{\\mathcal{B}}$."
    ],
    referenceSolution: "Compute $T(1, 1)^T = (4, 6)^T$ and $T(1, 2)^T = (5, 10)^T$. Expressing in $\\mathcal{B}$: $(4, 6)^T = 2(1, 1)^T + 2(1, 2)^T \\implies [T(\\mathbf{b}_1)]_{\\mathcal{B}} = (2, 2)^T$; $(5, 10)^T = 0(1, 1)^T + 5(1, 2)^T \\implies [T(\\mathbf{b}_2)]_{\\mathcal{B}} = (0, 5)^T$. Thus: $$[T]_{\\mathcal{B}} = \\begin{bmatrix} 2 & 0 \\\\ 2 & 5 \\end{bmatrix}$$",
    rubric: "Exact matrix [[2, 0], [2, 5]] obtained by expressing T(b_1), T(b_2) in basis B."
  },
  {
    id: "math-t10-06",
    topic: "Linear Transformations",
    subtopic: "Similarity & Change-of-Basis Formula for Linear Maps",
    difficulty: "Hard",
    examType: "theory",
    prompt: "Let $T: V \\to V$ be a linear operator on a finite-dimensional space $V$, with matrix $A = [T]_{\\mathcal{E}}$ in basis $\\mathcal{E}$ and matrix $B = [T]_{\\mathcal{B}}$ in basis $\\mathcal{B}$. Derive the similarity relation $B = P^{-1} A P$, specifying what the columns of $P$ are.",
    hints: [
      "Let $P = P_{\\mathcal{E} \\leftarrow \\mathcal{B}}$ so $[\mathbf{v}]_{\\mathcal{E}} = P[\\mathbf{v}]_{\\mathcal{B}}$, and apply both sides to $T(\\mathbf{v})$."
    ],
    referenceSolution: "Let $P = P_{\\mathcal{E} \\leftarrow \\mathcal{B}}$ be the transition matrix whose columns are the coordinate vectors $[\\mathbf{b}_j]_{\\mathcal{E}}$. For any $\\mathbf{v} \\in V$, $[\mathbf{v}]_{\\mathcal{E}} = P[\\mathbf{v}]_{\\mathcal{B}}$ and $[T(\\mathbf{v})]_{\\mathcal{E}} = P[T(\\mathbf{v})]_{\\mathcal{B}}$. Therefore: $$P B [\\mathbf{v}]_{\\mathcal{B}} = P[T(\\mathbf{v})]_{\\mathcal{B}} = [T(\\mathbf{v})]_{\\mathcal{E}} = A[\mathbf{v}]_{\\mathcal{E}} = A P [\\mathbf{v}]_{\\mathcal{B}}$$ Since this holds for all $\\mathbf{v} \\in V$ and $P$ is invertible, $P B = A P \\implies B = P^{-1} A P$.",
    rubric: "Must define P = P_{E <- B} and derive B = P^(-1) A P from coordinate transformation."
  },
  {
    id: "math-t10-07",
    topic: "Linear Transformations",
    subtopic: "Differentiation & Integration Operators",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Consider the differentiation operator $D: \\mathbb{P}_3(\\mathbb{R}) \\to \\mathbb{P}_2(\\mathbb{R})$ defined by $D(p) = p'$. Prove $D$ is linear, find $\\ker(D)$, find $\\operatorname{Im}(D)$, and verify the Rank-Nullity Theorem.",
    hints: [
      "Differentiation of sums and scalar multiples of polynomials is linear.",
      "Which polynomials have zero derivative $p'(x) = 0$?"
    ],
    referenceSolution: "For $p, q \\in \\mathbb{P}_3(\\mathbb{R})$ and $c \\in \\mathbb{R}$, $(p + q)' = p' + q'$ and $(cp)' = cp'$, so $D$ is linear. $\\ker(D) = \\{p : p'(x) = 0\\} = \\mathbb{P}_0(\\mathbb{R})$ (constant polynomials), with $\\dim\\ker(D) = 1$. Every $a_0 + a_1 x + a_2 x^2 \\in \\mathbb{P}_2(\\mathbb{R})$ is the derivative of $a_0 x + \\frac{1}{2}a_1 x^2 + \\frac{1}{3}a_2 x^3 \\in \\mathbb{P}_3(\\mathbb{R})$, so $\\operatorname{Im}(D) = \\mathbb{P}_2(\\mathbb{R})$ with $\\dim\\operatorname{Im}(D) = 3$. Rank-Nullity: $3 + 1 = 4 = \\dim\\mathbb{P}_3(\\mathbb{R})$.",
    rubric: "Linearity, ker(D) = constant polynomials (dim 1), Im(D) = P_2 (dim 3), and 3 + 1 = 4."
  },
  {
    id: "math-t10-08",
    topic: "Linear Transformations",
    subtopic: "Matrix of Differentiation Operator in Polynomial Basis",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Let $D: \\mathbb{P}_2(\\mathbb{R}) \\to \\mathbb{P}_2(\\mathbb{R})$ be $D(p(x)) = p'(x)$ with respect to the ordered basis $\\mathcal{B} = \\{1, x, x^2\\}$ of $\\mathbb{P}_2(\\mathbb{R})$. Find the $3 \\times 3$ matrix $[D]_{\\mathcal{B}}$ and compute $D(3 - 4x + 5x^2)$ via matrix-vector multiplication.",
    hints: [
      "Apply $D$ to each basis vector: $D(1) = 0$, $D(x) = 1$, $D(x^2) = 2x$."
    ],
    referenceSolution: "$[D(1)]_{\\mathcal{B}} = (0, 0, 0)^T$, $[D(x)]_{\\mathcal{B}} = (1, 0, 0)^T$, and $[D(x^2)]_{\\mathcal{B}} = (0, 2, 0)^T$. Placing these as columns: $$[D]_{\\mathcal{B}} = \\begin{bmatrix} 0 & 1 & 0 \\\\ 0 & 0 & 2 \\\\ 0 & 0 & 0 \\end{bmatrix}$$ For $p(x) = 3 - 4x + 5x^2$, $[p]_{\\mathcal{B}} = (3, -4, 5)^T$, and $[D]_{\\mathcal{B}} \\begin{bmatrix} 3 \\\\ -4 \\\\ 5 \\end{bmatrix} = \\begin{bmatrix} -4 \\\\ 10 \\\\ 0 \\end{bmatrix}$, corresponding to $-4 + 10x$.",
    rubric: "Exact matrix [[0, 1, 0], [0, 0, 2], [0, 0, 0]] and result -4 + 10x."
  },
  {
    id: "math-t10-09",
    topic: "Linear Transformations",
    subtopic: "Constructing a Linear Map from Basis Images",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Find the explicit formula $T(x, y, z)$ of the unique linear transformation $T: \\mathbb{R}^3 \\to \\mathbb{R}^2$ such that $T(1, 0, 0) = (2, -1)$, $T(1, 1, 0) = (3, 1)$, and $T(1, 1, 1) = (0, 4)$.",
    hints: [
      "Find $T(0, 1, 0) = T(1, 1, 0) - T(1, 0, 0)$ and $T(0, 0, 1) = T(1, 1, 1) - T(1, 1, 0)$, then write $(x, y, z) = x(1,0,0) + y(0,1,0) + z(0,0,1)$."
    ],
    referenceSolution: "$T(0, 1, 0) = (3, 1) - (2, -1) = (1, 2)$, and $T(0, 0, 1) = (0, 4) - (3, 1) = (-3, 3)$. By linearity: $$T(x, y, z) = x(2, -1) + y(1, 2) + z(-3, 3) = (2x + y - 3z,\\; -x + 2y + 3z)$$",
    rubric: "Explicit formula T(x, y, z) = (2x + y - 3z, -x + 2y + 3z)."
  },
  {
    id: "math-t10-10",
    topic: "Linear Transformations",
    subtopic: "Composition of Linear Transformations",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Let $S: \\mathbb{R}^2 \\to \\mathbb{R}^3$ be $S(x, y) = (x + y, 2x - y, 3y)$ and $T: \\mathbb{R}^3 \\to \\mathbb{R}^2$ be $T(u, v, w) = (u - v + w, 2u + w)$. Find the standard matrices $A_S$ and $A_T$, compute $A_{T \\circ S} = A_T A_S$, and evaluate $(T \\circ S)(2, -1)$.",
    hints: [
      "Carefully check matrix dimensions: $A_S$ is $3 \\times 2$ and $A_T$ is $2 \\times 3$, so $A_T A_S$ is $2 \\times 2$."
    ],
    referenceSolution: "$$A_S = \\begin{bmatrix} 1 & 1 \\\\ 2 & -1 \\\\ 0 & 3 \\end{bmatrix}, \\qquad A_T = \\begin{bmatrix} 1 & -1 & 1 \\\\ 2 & 0 & 1 \\end{bmatrix}$$ Product: $$A_T A_S = \\begin{bmatrix} 1 - 2 + 0 & 1 + 1 + 3 \\\\ 2 + 0 + 0 & 2 + 0 + 3 \\end{bmatrix} = \\begin{bmatrix} -1 & 5 \\\\ 2 & 5 \\end{bmatrix}$$ Evaluating at $(2, -1)^T$: $\\begin{bmatrix} -1 & 5 \\\\ 2 & 5 \\end{bmatrix}\\begin{bmatrix} 2 \\\\ -1 \\end{bmatrix} = \\begin{bmatrix} -7 \\\\ -1 \\end{bmatrix}$.",
    rubric: "Matrices A_S, A_T, product [[-1, 5], [2, 5]], and image (-7, -1)^T."
  },
  {
    id: "math-t10-11",
    topic: "Linear Transformations",
    subtopic: "Geometric Linear Transformations in R^2 (Reflections & Projections)",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Find the $2 \\times 2$ standard matrix of: (a) the reflection across the line $y = x$; (b) the orthogonal projection onto the $x$-axis; and (c) the shear transformation $S_k(x, y) = (x + ky, y)$ and its inverse $S_k^{-1}$.",
    hints: [
      "Apply each map to $\\mathbf{e}_1 = (1, 0)^T$ and $\\mathbf{e}_2 = (0, 1)^T$."
    ],
    referenceSolution: "(a) Reflection across $y = x$ swaps $x$ and $y$: $\\begin{bmatrix} 0 & 1 \\\\ 1 & 0 \\end{bmatrix}$. (b) Projection onto $x$-axis maps $(1, 0)^T \\mapsto (1, 0)^T$ and $(0, 1)^T \\mapsto (0, 0)^T$: $\\begin{bmatrix} 1 & 0 \\\\ 0 & 0 \\end{bmatrix}$. (c) $S_k = \\begin{bmatrix} 1 & k \\\\ 0 & 1 \\end{bmatrix}$, and its inverse is $S_k^{-1} = \\begin{bmatrix} 1 & -k \\\\ 0 & 1 \\end{bmatrix}$.",
    rubric: "All three matrices and S_k^(-1) accurately stated."
  },
  {
    id: "math-t10-12",
    topic: "Linear Transformations",
    subtopic: "Isomorphisms Between Finite-Dimensional Spaces",
    difficulty: "Medium",
    examType: "theory",
    prompt: "Prove that two finite-dimensional real vector spaces $V$ and $W$ are **isomorphic** ($V \\cong W$) if and only if $\\dim(V) = \\dim(W)$.",
    hints: [
      "For ($\\Longleftarrow$), choose bases $\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_n\\}$ of $V$ and $\\{\\mathbf{w}_1, \\dots, \\mathbf{w}_n\\}$ of $W$ and define $T(\\sum c_i \\mathbf{v}_i) = \\sum c_i \\mathbf{w}_i$.",
      "For ($\\implies$), use the Rank-Nullity Theorem on a bijective linear isomorphism $T: V \\to W$."
    ],
    referenceSolution: "**($\\Longleftarrow$)** Suppose $\\dim(V) = \\dim(W) = n$ with bases $\\{\\mathbf{v}_1, \\dots, \\mathbf{v}_n\\}$ of $V$ and $\\{\\mathbf{w}_1, \\dots, \\mathbf{w}_n\\}$ of $W$. Define $T\\left(\\sum_{i=1}^n c_i\\mathbf{v}_i\\right) = \\sum_{i=1}^n c_i\\mathbf{w}_i$. $T$ is linear by construction, maps the basis of $V$ bijectively onto the basis of $W$, and therefore is a bijection (isomorphism). **($\\implies$)** If $T: V \\to W$ is a linear isomorphism, then $T$ is surjective ($\\operatorname{Im}(T) = W \\implies \\operatorname{rank}(T) = \\dim(W)$) and injective ($\\ker(T) = \\{\\mathbf{0}\\} \\implies \\operatorname{nullity}(T) = 0$). By Rank-Nullity, $\\dim(V) = \\operatorname{rank}(T) + 0 = \\dim(W)$.",
    rubric: "Both directions proven using bases/coordinates and Rank-Nullity."
  },
  {
    id: "math-t10-13",
    topic: "Linear Transformations",
    subtopic: "Preimage of a Vector Under a Linear Map",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Let $T: \\mathbb{R}^3 \\to \\mathbb{R}^2$ be given by $T(x, y, z) = (x + 2y - z,\\; 2x + 4y + z)$. Find the complete preimage $T^{-1}(3, 0) = \\{\\mathbf{v} \\in \\mathbb{R}^3 : T(\\mathbf{v}) = (3, 0)\\}$.",
    hints: [
      "Solve the two linear equations $x + 2y - z = 3$ and $2x + 4y + z = 0$ parametrically."
    ],
    referenceSolution: "Adding the two equations gives $3x + 6y = 3 \\implies x = 1 - 2y$, and substituting back gives $z = -2(1 - 2y) - 4y = -2$. Setting $y = t \\in \\mathbb{R}$, the complete preimage is: $$T^{-1}(3, 0) = \\big\\{ (1 - 2t,\\; t,\\; -2) : t \\in \\mathbb{R} \\big\\}$$",
    rubric: "Complete affine line of preimages (1 - 2t, t, -2) for t in R."
  },
  {
    id: "math-t10-14",
    topic: "Linear Transformations",
    subtopic: "When Preimage is a Subspace",
    difficulty: "Easy",
    examType: "theory",
    prompt: "Prove that for any linear transformation $T: V \\to W$ and any vector $\\mathbf{w} \\in W$, the preimage $T^{-1}(\\{\\mathbf{w}\\})$ is a subspace of $V$ if and only if $\\mathbf{w} = \\mathbf{0}_W$.",
    hints: [
      "Any subspace must contain $\\mathbf{0}_V$, and $T(\\mathbf{0}_V) = \\mathbf{0}_W$."
    ],
    referenceSolution: "**($\\implies$)** If $T^{-1}(\\{\\mathbf{w}\\})$ is a subspace of $V$, it must contain $\\mathbf{0}_V$, so $\\mathbf{w} = T(\\mathbf{0}_V) = \\mathbf{0}_W$. **($\\Longleftarrow$)** If $\\mathbf{w} = \\mathbf{0}_W$, then $T^{-1}(\\{\\mathbf{0}_W\\}) = \\ker(T)$, which is always a subspace of $V$ because for $\\mathbf{u}, \\mathbf{v} \\in \\ker(T)$ and $c \\in \\mathbb{R}$, $T(\\mathbf{u} + \\mathbf{v}) = \\mathbf{0} + \\mathbf{0} = \\mathbf{0}$ and $T(c\\mathbf{u}) = c\\mathbf{0} = \\mathbf{0}$.",
    rubric: "Both directions proven using T(0) = 0 and subspace closure of ker(T)."
  },
  {
    id: "math-t10-15",
    topic: "Linear Transformations",
    subtopic: "Surjectivity & Injectivity for Equal-Dimension Spaces",
    difficulty: "Medium",
    examType: "theory",
    prompt: "Let $T: V \\to W$ be a linear transformation between finite-dimensional vector spaces with $\\dim(V) = \\dim(W) = n$. Prove that $T$ is **injective** if and only if $T$ is **surjective**.",
    hints: [
      "Apply the Rank-Nullity Theorem: $\\operatorname{rank}(T) + \\operatorname{nullity}(T) = n$."
    ],
    referenceSolution: "By the Rank-Nullity Theorem, $\\operatorname{rank}(T) + \\operatorname{nullity}(T) = \\dim(V) = n$. Since $\\dim(W) = n$, $T$ is surjective if and only if $\\operatorname{rank}(T) = \\dim\\operatorname{Im}(T) = n$. Meanwhile, $T$ is injective if and only if $\\ker(T) = \\{\\mathbf{0}\\}$, i.e., $\\operatorname{nullity}(T) = 0$. Because $\\operatorname{rank}(T) + \\operatorname{nullity}(T) = n$, we have $\\operatorname{rank}(T) = n \\iff \\operatorname{nullity}(T) = 0$. Hence $T$ is surjective if and only if $T$ is injective.",
    rubric: "Direct deduction from Rank-Nullity + dim(V) = dim(W) = n."
  },
  {
    id: "math-t10-16",
    topic: "Linear Transformations",
    subtopic: "Rank-Nullity with a Parameter",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Let $T_k: \\mathbb{R}^3 \\to \\mathbb{R}^3$ be given by $T_k(x, y, z) = (x + ky + z,\\; kx + y + z,\\; x + y + kz)$ for $k \\in \\mathbb{R}$. Find all values of $k$ for which $T_k$ is **invertible**, and find $\\dim\\ker(T_k)$ and $\\dim\\operatorname{Im}(T_k)$ when $T_k$ is not invertible.",
    hints: [
      "A linear operator on $\\mathbb{R}^3$ is invertible iff its standard matrix $A_k$ has $\\det(A_k) \\neq 0$."
    ],
    referenceSolution: "Compute $\\det(A_k) = \\det\\begin{bmatrix} 1 & k & 1 \\\\ k & 1 & 1 \\\\ 1 & 1 & k \\end{bmatrix} = -(k - 1)^2(k + 2)$. Thus $T_k$ is **invertible** iff $k \\notin \\{-2, 1\\}$. **For $k = 1$:** $\\operatorname{rank}(T_1) = 1$ and $\\dim\\ker(T_1) = 3 - 1 = 2$. **For $k = -2$:** $\\operatorname{rank}(T_{-2}) = 2$ and $\\dim\\ker(T_{-2}) = 3 - 2 = 1$.",
    rubric: "Invertible for k != -2, 1; rank 1 / nullity 2 at k = 1; rank 2 / nullity 1 at k = -2."
  },
  {
    id: "math-t10-17",
    topic: "Linear Transformations",
    subtopic: "Projection Operators (T^2 = T)",
    difficulty: "Medium",
    examType: "theory",
    prompt: "Suppose $P: V \\to V$ is a linear **projection** ($P^2 = P$). Prove that $V = \\operatorname{Im}(P) \\oplus \\ker(P)$.",
    hints: [
      "First show $\\operatorname{Im}(P) \\cap \\ker(P) = \\{\\mathbf{0}\\}$ using $P(\\mathbf{v}) = \\mathbf{v}$ for $\\mathbf{v} \\in \\operatorname{Im}(P)$.",
      "Second, for any $\\mathbf{x} \\in V$, write $\\mathbf{x} = P(\\mathbf{x}) + (\\mathbf{x} - P(\\mathbf{x}))$ and check $P(\\mathbf{x} - P(\\mathbf{x})) = \\mathbf{0}$."
    ],
    referenceSolution: "1) **Intersection:** Let $\\mathbf{v} \\in \\operatorname{Im}(P) \\cap \\ker(P)$. Since $\\mathbf{v} \\in \\operatorname{Im}(P)$, $\\mathbf{v} = P(\\mathbf{u})$ for some $\\mathbf{u} \\in V$, so $P(\\mathbf{v}) = P^2(\\mathbf{u}) = P(\\mathbf{u}) = \\mathbf{v}$. Since $\\mathbf{v} \\in \\ker(P)$, $P(\\mathbf{v}) = \\mathbf{0}$. Hence $\\mathbf{v} = \\mathbf{0}$. 2) **Spanning sum:** For any $\\mathbf{x} \\in V$, $\\mathbf{x} = P(\\mathbf{x}) + (\\mathbf{x} - P(\\mathbf{x}))$ with $P(\\mathbf{x}) \\in \\operatorname{Im}(P)$ and $P(\\mathbf{x} - P(\\mathbf{x})) = P(\\mathbf{x}) - P^2(\\mathbf{x}) = \\mathbf{0} \\implies \\mathbf{x} - P(\\mathbf{x}) \\in \\ker(P)$. Thus $V = \\operatorname{Im}(P) \\oplus \\ker(P)$.",
    rubric: "Both Im(P) cap ker(P) = {0} and decomposition x = P(x) + (x - P(x)) proven."
  },
  {
    id: "math-t10-18",
    topic: "Linear Transformations",
    subtopic: "Inverse of a Linear Transformation",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Let $T: \\mathbb{R}^3 \\to \\mathbb{R}^3$ be $T(x, y, z) = (x + y,\\; y + z,\\; x + z)$. Determine whether $T$ is invertible, and if so find the explicit formula for $T^{-1}(u, v, w)$.",
    hints: [
      "Find $A_T = \\begin{bmatrix} 1 & 1 & 0 \\\\ 0 & 1 & 1 \\\\ 1 & 0 & 1 \\end{bmatrix}$, compute $\\det(A_T) = 2 \\neq 0$, and solve $x + y = u$, $y + z = v$, $x + z = w$."
    ],
    referenceSolution: "$\\det(A_T) = 1(1 - 0) - 1(0 - 1) = 2 \\neq 0$, so $T$ is invertible. Summing $x + y = u$, $y + z = v$, and $x + z = w$ gives $2(x + y + z) = u + v + w \\implies x + y + z = \\frac{u + v + w}{2}$. Subtracting each equation gives: $$x = \\frac{u - v + w}{2}, \\quad y = \\frac{u + v - w}{2}, \\quad z = \\frac{-u + v + w}{2}$$ Thus $T^{-1}(u, v, w) = \\left(\\frac{u - v + w}{2},\\; \\frac{u + v - w}{2},\\; \\frac{-u + v + w}{2}\\right)$.",
    rubric: "Invertibility confirmed via det = 2 != 0 and exact inverse formula for T^(-1)(u, v, w)."
  },
  {
    id: "math-t10-19",
    topic: "Linear Transformations",
    subtopic: "Linear Map Between Matrix Spaces",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Define $T: \\mathbb{R}^{2 \\times 2} \\to \\mathbb{R}^{2 \\times 2}$ by $T(A) = A + A^T$. Prove $T$ is linear, find $\\ker(T)$ and $\\operatorname{Im}(T)$, and state their dimensions.",
    hints: [
      "$A + A^T = O \\iff A^T = -A$ (skew-symmetric matrices)."
    ],
    referenceSolution: "Linearity follows from $(A + B) + (A + B)^T = (A + A^T) + (B + B^T)$ and $(cA) + (cA)^T = c(A + A^T)$. **Kernel:** $\\ker(T) = \\{A : A^T = -A\\}$ (skew-symmetric $2 \\times 2$ matrices), spanned by $\\begin{bmatrix} 0 & 1 \\\\ -1 & 0 \\end{bmatrix}$, so $\\dim\\ker(T) = 1$. **Image:** For any $A$, $(A + A^T)^T = A^T + A = A + A^T$, and any symmetric $S$ satisfies $T(\\frac{1}{2}S) = S$; thus $\\operatorname{Im}(T) = \\operatorname{Sym}_2(\\mathbb{R})$ with $\\dim\\operatorname{Im}(T) = 3$ ($1 + 3 = 4 = \\dim\\mathbb{R}^{2\\times 2}$).",
    rubric: "Linearity, ker(T) = skew-symmetric matrices (dim 1), Im(T) = symmetric matrices (dim 3)."
  },
  {
    id: "math-t10-20",
    topic: "Linear Transformations",
    subtopic: "Evaluation Functional on Polynomials",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Define the evaluation map $\\Phi: \\mathbb{P}_3(\\mathbb{R}) \\to \\mathbb{R}$ by $\\Phi(p) = p(2)$. Prove $\\Phi$ is linear, find a basis of $\\ker(\\Phi)$, and determine whether $\\Phi$ is surjective.",
    hints: [
      "A polynomial $p(x) \\in \\mathbb{P}_3(\\mathbb{R})$ vanishes at $x = 2$ iff $(x - 2)$ divides $p(x)$, i.e., $p(x) = (x - 2)q(x)$ for some $q \\in \\mathbb{P}_2(\\mathbb{R})$."
    ],
    referenceSolution: "For $p, g \\in \\mathbb{P}_3(\\mathbb{R})$ and $c \\in \\mathbb{R}$, $(p + g)(2) = p(2) + g(2)$ and $(cp)(2) = cp(2)$, so $\\Phi$ is linear. $\\ker(\\Phi) = \\{(x - 2)(a + bx + cx^2) : a, b, c \\in \\mathbb{R}\\}$, which has basis $\\{x - 2,\\; x(x - 2),\\; x^2(x - 2)\\}$ and dimension $3$. Since $\\dim\\mathbb{P}_3(\\mathbb{R}) = 4$ and $\\dim\\ker(\\Phi) = 3$, Rank-Nullity gives $\\operatorname{rank}(\\Phi) = 1 = \\dim(\\mathbb{R})$, so $\\Phi$ **is surjective**.",
    rubric: "Linearity, 3D basis of ker(Phi), and surjectivity justified via Rank-Nullity."
  },
  {
    id: "math-t10-21",
    topic: "Linear Transformations",
    subtopic: "Kernel & Image of a Rank-1 Matrix Map",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Let $A = \\begin{bmatrix} 2 \\\\ -1 \\\\ 3 \\end{bmatrix} \\begin{bmatrix} 1 & 2 & -1 & 4 \\end{bmatrix} \\in \\mathbb{R}^{3 \\times 4}$, and let $T(\\mathbf{x}) = A\\mathbf{x}$ for $\\mathbf{x} \\in \\mathbb{R}^4$. Find $\\operatorname{rank}(T)$ and $\\operatorname{nullity}(T)$, give a basis of $\\operatorname{Im}(T)$, and describe $\\ker(T)$ as a hyperplane in $\\mathbb{R}^4$.",
    hints: [
      "Notice $A$ is an outer product of two non-zero vectors, so every row of $A$ is a multiple of $(1, 2, -1, 4)$ and every column of $A$ is a multiple of $(2, -1, 3)^T$."
    ],
    referenceSolution: "Every non-zero column of $A$ is a scalar multiple of $(2, -1, 3)^T$, so $\\operatorname{Im}(T) = \\operatorname{span}\\{(2, -1, 3)^T\\}$ with $\\operatorname{rank}(T) = 1$ and basis $\\{(2, -1, 3)^T\\}$. By Rank-Nullity, $\\operatorname{nullity}(T) = 4 - 1 = 3$. Moreover, $A\\mathbf{x} = \\mathbf{0} \\iff (x_1 + 2x_2 - x_3 + 4x_4)(2, -1, 3)^T = \\mathbf{0} \\iff x_1 + 2x_2 - x_3 + 4x_4 = 0$ (a 3D hyperplane in $\\mathbb{R}^4$).",
    rubric: "Rank 1, nullity 3, image basis {(2, -1, 3)^T}, and kernel equation x_1 + 2x_2 - x_3 + 4x_4 = 0."
  },
  {
    id: "math-t10-22",
    topic: "Linear Transformations",
    subtopic: "Coordinate Isomorphism",
    difficulty: "Medium",
    examType: "theory",
    prompt: "Let $\\mathcal{B} = \\{\\mathbf{b}_1, \\dots, \\mathbf{b}_n\\}$ be an ordered basis of an $n$-dimensional real vector space $V$. Prove that the coordinate map $\\Psi_{\\mathcal{B}}: V \\to \\mathbb{R}^n$ defined by $\\Psi_{\\mathcal{B}}(\\mathbf{v}) = [\\mathbf{v}]_{\\mathcal{B}}$ is a **linear isomorphism**.",
    hints: [
      "Linearity follows from uniqueness of linear combinations in the basis $\\mathcal{B}$, bijectivity from existence and uniqueness of coordinate representations."
    ],
    referenceSolution: "If $\\mathbf{u} = \\sum_{i=1}^n \\alpha_i \\mathbf{b}_i$ and $\\mathbf{v} = \\sum_{i=1}^n \\beta_i \\mathbf{b}_i$, then $\\mathbf{u} + \\mathbf{v} = \\sum_{i=1}^n (\\alpha_i + \\beta_i)\\mathbf{b}_i$ and $c\\mathbf{u} = \\sum_{i=1}^n (c\\alpha_i)\\mathbf{b}_i$. By uniqueness of basis coordinates, $\\Psi_{\\mathcal{B}}(\\mathbf{u} + \\mathbf{v}) = [\\mathbf{u}]_{\\mathcal{B}} + [\\mathbf{v}]_{\\mathcal{B}}$ and $\\Psi_{\\mathcal{B}}(c\\mathbf{u}) = c[\\mathbf{u}]_{\\mathcal{B}}$ (**linear**). Every $(c_1, \\dots, c_n)^T \\in \\mathbb{R}^n$ is the image of $\\mathbf{v} = \\sum_{i=1}^n c_i\\mathbf{b}_i$ (**surjective**), and $\\Psi_{\\mathcal{B}}(\\mathbf{v}) = \\mathbf{0} \\implies \\sum_{i=1}^n c_i\\mathbf{b}_i = \\mathbf{0} \\implies c_1 = \\dots = c_n = 0$ (**injective**). Thus $\\Psi_{\\mathcal{B}}$ is an isomorphism.",
    rubric: "Must prove linearity, injectivity, and surjectivity."
  },
  {
    id: "math-t10-23",
    topic: "Linear Transformations",
    subtopic: "Linear Map Matrix Between Different Bases",
    difficulty: "Hard",
    examType: "problem",
    prompt: "Let $T: \\mathbb{R}^2 \\to \\mathbb{R}^3$ be $T(x, y) = (x + y,\\; x - y,\\; 2x + y)$. Let $\\mathcal{B} = \\{(1, 1)^T, (1, 0)^T\\}$ be a basis of $\\mathbb{R}^2$, and let $\\mathcal{C} = \\{(1, 0, 0)^T, (1, 1, 0)^T, (1, 1, 1)^T\\}$ be a basis of $\\mathbb{R}^3$. Find the $3 \\times 2$ matrix $[T]_{\\mathcal{C} \\leftarrow \\mathcal{B}}$ such that $[T(\\mathbf{v})]_{\\mathcal{C}} = [T]_{\\mathcal{C} \\leftarrow \\mathcal{B}} [\\mathbf{v}]_{\\mathcal{B}}$.",
    hints: [
      "Compute $T(1, 1)^T = (2, 0, 3)^T$ and $T(1, 0)^T = (1, 1, 2)^T$, then express each in the basis $\\mathcal{C}$."
    ],
    referenceSolution: "1) $T(1, 1)^T = (2, 0, 3)^T = c_1(1,0,0)^T + c_2(1,1,0)^T + c_3(1,1,1)^T$: $c_3 = 3$, $c_2 + 3 = 0 \\implies c_2 = -3$, and $c_1 - 3 + 3 = 2 \\implies c_1 = 2$, giving $(2, -3, 3)^T$. 2) $T(1, 0)^T = (1, 1, 2)^T$: $d_3 = 2$, $d_2 + 2 = 1 \\implies d_2 = -1$, and $d_1 - 1 + 2 = 1 \\implies d_1 = 0$, giving $(0, -1, 2)^T$. Thus: $$[T]_{\\mathcal{C} \\leftarrow \\mathcal{B}} = \\begin{bmatrix} 2 & 0 \\\\ -3 & -1 \\\\ 3 & 2 \\end{bmatrix}$$",
    rubric: "Exact 3x2 matrix [[2, 0], [-3, -1], [3, 2]]."
  },
  {
    id: "math-t10-24",
    topic: "Linear Transformations",
    subtopic: "Rank of Transpose & Image Dimension",
    difficulty: "Medium",
    examType: "theory",
    prompt: "Using the Rank-Nullity Theorem and the fact that $\\operatorname{rank}(A^T) = \\operatorname{rank}(A)$ for any $A \\in \\mathbb{R}^{m \\times n}$, prove that $\\dim\\ker(A^T) = m - \\operatorname{rank}(A)$.",
    hints: [
      "View $A^T$ as a matrix of size $n \\times m$ acting on $\\mathbb{R}^m$."
    ],
    referenceSolution: "The matrix $A^T$ has $m$ columns and $n$ rows, so it defines a linear map $\\mathbf{y} \\mapsto A^T\\mathbf{y}$ from $\\mathbb{R}^m$ to $\\mathbb{R}^n$. Applying the Rank-Nullity Theorem to $A^T$ gives: $$\\dim\\ker(A^T) + \\operatorname{rank}(A^T) = m$$ Since $\\operatorname{rank}(A^T) = \\operatorname{rank}(A)$, we obtain $\\dim\\ker(A^T) = m - \\operatorname{rank}(A)$.",
    rubric: "Must track domain dimension m of A^T and use rank(A^T) = rank(A)."
  },
  {
    id: "math-t10-25",
    topic: "Linear Transformations",
    subtopic: "Inequality Between Nullity and Rank",
    difficulty: "Medium",
    examType: "problem",
    prompt: "Suppose $T: \\mathbb{R}^5 \\to \\mathbb{R}^4$ is a linear transformation with $\\dim\\ker(T) = 2$. Compute $\\dim\\operatorname{Im}(T)$ and determine whether $T$ can be surjective.",
    hints: [
      "Use $\\dim\\operatorname{Im}(T) = 5 - \\dim\\ker(T)$ and compare $\\dim\\operatorname{Im}(T)$ with $\\dim(\\mathbb{R}^4) = 4$."
    ],
    referenceSolution: "By the Rank-Nullity Theorem, $\\dim\\operatorname{Im}(T) = 5 - \\dim\\ker(T) = 5 - 2 = 3$. Since $\\dim\\operatorname{Im}(T) = 3 < 4 = \\dim(\\mathbb{R}^4)$, $\\operatorname{Im}(T)$ is a proper subspace of $\\mathbb{R}^4$, so $T$ is **not surjective**.",
    rubric: "Image dimension 3 and conclusion that T is not surjective (3 < 4)."
  },
  {
    id: "math-t10-26",
    topic: "Linear Transformations",
    subtopic: "Existence of Linear Map with Given Kernel and Image",
    difficulty: "Hard",
    examType: "problem",
    prompt: "Construct an explicit linear transformation $T: \\mathbb{R}^3 \\to \\mathbb{R}^3$ such that $\\ker(T) = \\operatorname{span}\\{(1, 1, 1)^T\\}$ and $\\operatorname{Im}(T) = \\{(x, y, z) \\in \\mathbb{R}^3 : x + y + z = 0\\}$.",
    hints: [
      "Pick two linearly independent vectors spanning $\\operatorname{Im}(T)$, such as $\\mathbf{w}_1 = (1, -1, 0)^T$ and $\\mathbf{w}_2 = (1, 0, -1)^T$.",
      "Extend $\\{(1, 1, 1)^T\\}$ to a basis of $\\mathbb{R}^3$ using $\\mathbf{e}_1 = (1, 0, 0)^T$ and $\\mathbf{e}_2 = (0, 1, 0)^T$, set $T(1, 1, 1)^T = \\mathbf{0}$, $T(1, 0, 0)^T = (1, -1, 0)^T$, and $T(0, 1, 0)^T = (1, 0, -1)^T$."
    ],
    referenceSolution: "Notice $(1, 1, 1)^T, (1, 0, 0)^T, (0, 1, 0)^T$ form a basis of $\\mathbb{R}^3$. Define $T$ on this basis by $T(1, 1, 1)^T = (0, 0, 0)^T$, $T(1, 0, 0)^T = (1, -1, 0)^T$, and $T(0, 1, 0)^T = (1, 0, -1)^T$. Since $(x, y, z)^T = z(1, 1, 1)^T + (x - z)(1, 0, 0)^T + (y - z)(0, 1, 0)^T$, linearity yields: $$T(x, y, z) = (x + y - 2z,\\; -x + z,\\; -y + z)$$ Check: $T(1, 1, 1) = (0, 0, 0)$; $\\operatorname{rank}(T) = 2$ with every output satisfying $(x+y-2z) + (-x+z) + (-y+z) = 0$.",
    rubric: "Explicit linear map T(x, y, z) matching both the prescribed 1D kernel and 2D image."
  },
  {
    id: "math-t10-27",
    topic: "Linear Transformations",
    subtopic: "Commuting Linear Operators",
    difficulty: "Medium",
    examType: "theory",
    prompt: "Let $S, T: V \\to V$ be two linear operators that **commute** ($S \\circ T = T \\circ S$). Prove that $\\ker(T)$ is **$S$-invariant**, i.e., $S(\\ker(T)) \\subseteq \\ker(T)$.",
    hints: [
      "Take any $\\mathbf{v} \\in \\ker(T)$, so $T(\\mathbf{v}) = \\mathbf{0}$, and apply $T$ to $S(\\mathbf{v})$ using $T(S(\\mathbf{v})) = S(T(\\mathbf{v}))$."
    ],
    referenceSolution: "Let $\\mathbf{v} \\in \\ker(T)$, so $T(\\mathbf{v}) = \\mathbf{0}$. Because $S$ and $T$ commute ($T \\circ S = S \\circ T$), we have: $$T\\big(S(\\mathbf{v})\\big) = S\\big(T(\\mathbf{v})\\big) = S(\\mathbf{0}) = \\mathbf{0}$$ Thus $S(\\mathbf{v}) \\in \\ker(T)$, proving that $\\ker(T)$ is $S$-invariant.",
    rubric: "Clean 3-line proof using T(S(v)) = S(T(v)) and S(0) = 0."
  },
  {
    id: "math-t10-28",
    topic: "Linear Transformations",
    subtopic: "Rank-Nullity for Compositions",
    difficulty: "Hard",
    examType: "theory",
    prompt: "Let $T: U \\to V$ and $S: V \\to W$ be linear transformations between finite-dimensional vector spaces. Prove **Sylvester's Rank Inequality**: $$\\operatorname{rank}(S) + \\operatorname{rank}(T) - \\dim(V) \\le \\operatorname{rank}(S \\circ T) \\le \\min\\big(\\operatorname{rank}(S),\\; \\operatorname{rank}(T)\\big)$$",
    hints: [
      "Use $\\operatorname{Im}(S \\circ T) \\subseteq \\operatorname{Im}(S)$ and $\\operatorname{rank}(S \\circ T) \\le \\operatorname{rank}(T)$ for the upper bound.",
      "Restrict $S$ to $\\operatorname{Im}(T) \\subseteq V$ and apply Rank-Nullity to $S|_{\\operatorname{Im}(T)}: \\operatorname{Im}(T) \\to \\operatorname{Im}(S \\circ T)$."
    ],
    referenceSolution: "**Upper bound:** $\\operatorname{Im}(S \\circ T) = S(\\operatorname{Im}(T)) \\subseteq \\operatorname{Im}(S)$, so $\\operatorname{rank}(S \\circ T) \\le \\operatorname{rank}(S)$; also $\\operatorname{rank}(S \\circ T) \\le \\operatorname{rank}(T)$. **Lower bound:** Consider the restriction $\\widetilde{S}: \\operatorname{Im}(T) \\to \\operatorname{Im}(S \\circ T)$ given by $\\widetilde{S}(\\mathbf{v}) = S(\\mathbf{v})$. By Rank-Nullity on $\\operatorname{Im}(T)$: $$\\operatorname{rank}(T) = \\dim\\operatorname{Im}(T) = \\dim\\operatorname{Im}(\\widetilde{S}) + \\dim\\ker(\\widetilde{S}) = \\operatorname{rank}(S \\circ T) + \\dim\\big(\\ker(S) \\cap \\operatorname{Im}(T)\\big)$$ Since $\\dim(\\ker(S) \\cap \\operatorname{Im}(T)) \\le \\dim\\ker(S) = \\dim(V) - \\operatorname{rank}(S)$, we obtain $\\operatorname{rank}(T) \\le \\operatorname{rank}(S \\circ T) + \\dim(V) - \\operatorname{rank}(S)$, rearranging to $\\operatorname{rank}(S) + \\operatorname{rank}(T) - \\dim(V) \\le \\operatorname{rank}(S \\circ T)$.",
    rubric: "Both upper bound and lower bound derived via restriction to Im(T) and Rank-Nullity."
  },
  {
    id: "math-t10-29",
    topic: "Linear Transformations",
    subtopic: "Scaling & Reflection Linear Map in R^2",
    difficulty: "Easy",
    examType: "problem",
    prompt: "A linear operator $T: \\mathbb{R}^2 \\to \\mathbb{R}^2$ first reflects across the $y$-axis and then scales the $x$-coordinate by $3$ and the $y$-coordinate by $-2$. Find the standard matrix of $T$ and compute $T(2, -1)$.",
    hints: [
      "Reflection across the $y$-axis sends $(x, y) \\mapsto (-x, y)$, then scaling gives $(-3x, -2y)$."
    ],
    referenceSolution: "Composition on $(x, y)^T$: $(x, y)^T \\mapsto (-x, y)^T \\mapsto (-3x, -2y)^T$, so the standard matrix is: $$A_T = \\begin{bmatrix} -3 & 0 \\\\ 0 & -2 \\end{bmatrix}$$ Evaluating at $(2, -1)^T$: $T(2, -1)^T = (-6, 2)^T$.",
    rubric: "Matrix [[-3, 0], [0, -2]] and image (-6, 2)^T."
  },
  {
    id: "math-t10-30",
    topic: "Linear Transformations",
    subtopic: "Standard Matrix & Invertibility of a Linear Map",
    difficulty: "Easy",
    examType: "problem",
    prompt: "Let $T: \\mathbb{R}^2 \\to \\mathbb{R}^2$ be $T(x, y) = (4x + 3y,\\; 5x + 4y)$. Write its standard matrix $A$, compute $\\det(A)$, and find $T^{-1}(u, v)$.",
    hints: [
      "Invert the $2 \\times 2$ matrix $A = \\begin{bmatrix} 4 & 3 \\\\ 5 & 4 \\end{bmatrix}$ with $\\det(A) = 16 - 15 = 1$."
    ],
    referenceSolution: "$$A = \\begin{bmatrix} 4 & 3 \\\\ 5 & 4 \\end{bmatrix}, \\qquad \\det(A) = 16 - 15 = 1 \\neq 0$$ Thus $T$ is invertible with $A^{-1} = \\begin{bmatrix} 4 & -3 \\\\ -5 & 4 \\end{bmatrix}$, so: $$T^{-1}(u, v) = (4u - 3v,\\; -5u + 4v)$$ (verified since $T(4u - 3v, -5u + 4v) = (u, v)$).",
    rubric: "Matrix A, det(A) = 1, and inverse T^(-1)(u, v) = (4u - 3v, -5u + 4v)."
  }
];

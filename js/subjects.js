// =========================================================================
// LUISS Study Hub — Subject Catalog Configuration
// =========================================================================
// Step 2 will register the Mathematics subject module right here alongside DBM.

const SUBJECTS = [
    {
        id: "dbm",
        code: "DBM",
        shortTitle: "DBM — Parts 1 & 2",
        fullTitle: "Digital Business Management",
        subtitle: "Ethics, Innovation, Disruption, Strategy, BMC & Operations",
        description: "Complete LUISS Digital Business Management exam bank covering Ethics & CDR, Innovation, Disruption, VRIN/VRIO, Business Model Canvas, and Digital Operations.",
        storageKey: "luiss_study_hub_dbm_v1",
        status: "available",
        badgeLabel: "350 Questions",
        metaLabel: "350 MCQs · 7 Modules",
        questions: [...(window.DBM_PART1_QUESTIONS || []), ...(window.DBM_PART2_QUESTIONS || [])]
    },
    {
        id: "dbm_part1",
        code: "DBM-1",
        shortTitle: "DBM — Part 1 Only",
        fullTitle: "Digital Business Management (Part 1)",
        subtitle: "Ethics, Innovation, Disruption & Digital Strategy",
        description: "First 175 questions covering Business Ethics & CDR, Design Thinking, Disruptive Innovation, and VRIN/VRIO Strategy.",
        storageKey: "luiss_study_hub_dbm_p1_v1",
        status: "available",
        badgeLabel: "175 Questions",
        metaLabel: "175 MCQs · 4 Modules",
        questions: window.DBM_PART1_QUESTIONS || []
    },
    {
        id: "dbm_part2",
        code: "DBM-2",
        shortTitle: "DBM — Part 2 Only",
        fullTitle: "Digital Business Management (Part 2)",
        subtitle: "Business Model Canvas, Scalability & Digital Operations",
        description: "Part 2 module covering Business Model Canvas building blocks, platform scalability, CXM, and Digital Supply Chains.",
        storageKey: "luiss_study_hub_dbm_p2_v1",
        status: "available",
        badgeLabel: "175 Questions",
        metaLabel: "175 MCQs · 5 Modules",
        questions: window.DBM_PART2_QUESTIONS || []
    },
    {
        id: "math_uni",
        code: "MATH",
        shortTitle: "University Mathematics",
        fullTitle: "University Mathematics",
        subtitle: "10-Topic Calculus & Linear Algebra Bank · Partial & Full Exam Sim",
        description: "Interactive LUISS Mathematics bank with 10 curriculum topics, Desmos-style WYSIWYG math editor, photo upload, AI grading, and Partial/Full Exam Simulations.",
        storageKey: "luiss_study_hub_math_v1",
        status: "available",
        badgeLabel: `${(window.MATH_BANK || []).length} Problems`,
        metaLabel: `${(window.MATH_BANK || []).length} Problems · 10 Topics · Exam Sim`,
        questions: window.MATH_BANK || []
    },

];

window.SUBJECTS = SUBJECTS;

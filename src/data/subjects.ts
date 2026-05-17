import type { Question, Subject, Topic } from "@/types";

export const subjects: Subject[] = [
  {
    id: "maths",
    name: "Mathematics",
    slug: "mathematics",
    description: "Algebra, geometry, statistics and number — all GCSE exam topics.",
    icon: "Calculator",
    color: "from-blue-500 to-cyan-500",
    examBoard: "AQA / Edexcel",
    topicCount: 6,
  },
  {
    id: "english",
    name: "English Language",
    slug: "english-language",
    description: "Creative writing, non-fiction analysis and language techniques.",
    icon: "BookOpen",
    color: "from-violet-500 to-purple-500",
    examBoard: "AQA",
    topicCount: 5,
  },
  {
    id: "science",
    name: "Combined Science",
    slug: "combined-science",
    description: "Biology, chemistry and physics fundamentals for GCSE.",
    icon: "FlaskConical",
    color: "from-emerald-500 to-teal-500",
    examBoard: "AQA Trilogy",
    topicCount: 6,
  },
  {
    id: "history",
    name: "History",
    slug: "history",
    description: "Key periods, source analysis and essay structure skills.",
    icon: "Landmark",
    color: "from-amber-500 to-orange-500",
    examBoard: "Edexcel",
    topicCount: 4,
  },
  {
    id: "geography",
    name: "Geography",
    slug: "geography",
    description: "Physical and human geography, case studies and fieldwork.",
    icon: "Globe2",
    color: "from-sky-500 to-indigo-500",
    examBoard: "AQA",
    topicCount: 4,
  },
  {
    id: "cs",
    name: "Computer Science",
    slug: "computer-science",
    description: "Algorithms, programming logic, networks and data representation.",
    icon: "Cpu",
    color: "from-rose-500 to-pink-500",
    examBoard: "OCR",
    topicCount: 5,
  },
];

export const topics: Topic[] = [
  { id: "alg", subjectId: "maths", name: "Algebra", slug: "algebra", description: "Equations, expressions and graphs", questionCount: 5, difficulty: "mixed" },
  { id: "num", subjectId: "maths", name: "Number", slug: "number", description: "Fractions, percentages and ratio", questionCount: 5, difficulty: "foundation" },
  { id: "geo", subjectId: "maths", name: "Geometry", slug: "geometry", description: "Shapes, angles and trigonometry", questionCount: 5, difficulty: "higher" },
  { id: "stat", subjectId: "maths", name: "Statistics", slug: "statistics", description: "Data handling and probability", questionCount: 5, difficulty: "mixed" },
  { id: "bio-cell", subjectId: "science", name: "Cell Biology", slug: "cell-biology", description: "Cells, diffusion and microscopy", questionCount: 5, difficulty: "foundation" },
  { id: "bio-eco", subjectId: "science", name: "Ecology", slug: "ecology", description: "Ecosystems and biodiversity", questionCount: 5, difficulty: "mixed" },
  { id: "chem-atom", subjectId: "science", name: "Atomic Structure", slug: "atomic-structure", description: "Atoms, elements and the periodic table", questionCount: 5, difficulty: "foundation" },
  { id: "phys-energy", subjectId: "science", name: "Energy", slug: "energy", description: "Energy stores, transfers and efficiency", questionCount: 5, difficulty: "mixed" },
  { id: "eng-creative", subjectId: "english", name: "Creative Writing", slug: "creative-writing", description: "Narrative and descriptive techniques", questionCount: 5, difficulty: "mixed" },
  { id: "eng-lang", subjectId: "english", name: "Language Analysis", slug: "language-analysis", description: "Identify and analyse language features", questionCount: 5, difficulty: "higher" },
  { id: "hist-medicine", subjectId: "history", name: "Medicine Through Time", slug: "medicine-through-time", description: "Key developments in medical history", questionCount: 5, difficulty: "mixed" },
  { id: "geo-climate", subjectId: "geography", name: "Climate Change", slug: "climate-change", description: "Causes, impacts and responses", questionCount: 5, difficulty: "mixed" },
  { id: "cs-algo", subjectId: "cs", name: "Algorithms", slug: "algorithms", description: "Searching, sorting and complexity", questionCount: 5, difficulty: "higher" },
];

export const questions: Question[] = [
  {
    id: "alg-1",
    topicId: "alg",
    prompt: "Solve for x: 2x + 6 = 14",
    options: ["x = 2", "x = 4", "x = 6", "x = 8"],
    correctIndex: 1,
    explanation: "Subtract 6 from both sides: 2x = 8. Divide by 2: x = 4.",
    xpReward: 10,
  },
  {
    id: "alg-2",
    topicId: "alg",
    prompt: "Expand (x + 3)(x − 2)",
    options: ["x² + x − 6", "x² − x − 6", "x² + 5x − 6", "x² − 6"],
    correctIndex: 0,
    explanation: "Use FOIL: x² − 2x + 3x − 6 = x² + x − 6.",
    xpReward: 15,
  },
  {
    id: "alg-3",
    topicId: "alg",
    prompt: "What is the gradient of y = 3x − 7?",
    options: ["−7", "3", "−3", "7"],
    correctIndex: 1,
    explanation: "In y = mx + c, the gradient m is 3.",
    xpReward: 10,
  },
  {
    id: "alg-4",
    topicId: "alg",
    prompt: "Factorise x² − 9",
    options: ["(x − 3)²", "(x + 3)(x − 3)", "(x + 9)(x − 1)", "Cannot be factorised"],
    correctIndex: 1,
    explanation: "This is a difference of two squares: (x + 3)(x − 3).",
    xpReward: 15,
  },
  {
    id: "alg-5",
    topicId: "alg",
    prompt: "Solve x² = 16",
    options: ["x = 4 only", "x = −4 only", "x = ±4", "x = 8"],
    correctIndex: 2,
    explanation: "Both 4 and −4 squared equal 16, so x = ±4.",
    xpReward: 15,
  },
  {
    id: "bio-1",
    topicId: "bio-cell",
    prompt: "Which organelle contains genetic material?",
    options: ["Ribosome", "Nucleus", "Mitochondria", "Cell wall"],
    correctIndex: 1,
    explanation: "The nucleus contains DNA in eukaryotic cells.",
    xpReward: 10,
  },
  {
    id: "bio-2",
    topicId: "bio-cell",
    prompt: "Diffusion is the movement of particles from…",
    options: ["Low to high concentration", "High to low concentration", "Only in liquids", "Only with energy"],
    correctIndex: 1,
    explanation: "Particles move down a concentration gradient — high to low.",
    xpReward: 10,
  },
];

export function getSubjectBySlug(slug: string): Subject | undefined {
  return subjects.find((s) => s.slug === slug);
}

export function getTopicsBySubjectId(subjectId: string): Topic[] {
  return topics.filter((t) => t.subjectId === subjectId);
}

export function getTopicBySlug(subjectId: string, topicSlug: string): Topic | undefined {
  return topics.find((t) => t.subjectId === subjectId && t.slug === topicSlug);
}

export function getQuestionsByTopicId(topicId: string): Question[] {
  const topicQuestions = questions.filter((q) => q.topicId === topicId);
  if (topicQuestions.length > 0) return topicQuestions;

  return [
    {
      id: `${topicId}-placeholder-1`,
      topicId,
      prompt: "Sample question — add more content in src/data/subjects.ts",
      options: ["Option A", "Option B", "Option C", "Option D"],
      correctIndex: 0,
      explanation: "Replace with real GCSE questions for this topic.",
      xpReward: 10,
    },
    {
      id: `${topicId}-placeholder-2`,
      topicId,
      prompt: "Which approach is best for GCSE revision?",
      options: ["Cramming the night before", "Little and often with practice", "Only reading notes", "Skipping past papers"],
      correctIndex: 1,
      explanation: "Spaced practice and active recall are proven to improve retention.",
      xpReward: 10,
    },
    {
      id: `${topicId}-placeholder-3`,
      topicId,
      prompt: "When stuck on a question, you should…",
      options: ["Guess randomly", "Read the explanation after attempting", "Skip all hard topics", "Memorise without understanding"],
      correctIndex: 1,
      explanation: "Learning from explanations builds understanding for similar questions.",
      xpReward: 10,
    },
  ];
}

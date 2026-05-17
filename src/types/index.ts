export interface Subject {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  color: string;
  examBoard: string;
  topicCount: number;
}

export interface Topic {
  id: string;
  subjectId: string;
  name: string;
  slug: string;
  description: string;
  questionCount: number;
  difficulty: "foundation" | "higher" | "mixed";
}

export interface Question {
  id: string;
  topicId: string;
  prompt: string;
  options: string[];
  correctIndex: number;
  explanation: string;
  xpReward: number;
}

export interface UserProgress {
  userId: string;
  subjectId: string;
  topicId: string;
  questionsAnswered: number;
  questionsCorrect: number;
  completed: boolean;
  lastStudiedAt: string;
}

export interface UserStats {
  userId: string;
  totalXP: number;
  currentStreak: number;
  longestStreak: number;
  lastActiveDate: string;
  questionsAnswered: number;
  questionsCorrect: number;
  subjectsStarted: number;
}

export interface TopicProgress {
  topicId: string;
  completed: number;
  total: number;
  accuracy: number;
}

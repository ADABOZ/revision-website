import type { TopicProgress, UserStats } from "@/types";

const STATS_KEY = "gcse-revision-stats";
const PROGRESS_KEY = "gcse-revision-progress";

export const DEFAULT_STATS: UserStats = {
  userId: "guest",
  totalXP: 0,
  currentStreak: 0,
  longestStreak: 0,
  lastActiveDate: "",
  questionsAnswered: 0,
  questionsCorrect: 0,
  subjectsStarted: 0,
};

export function getStoredStats(): UserStats {
  if (typeof window === "undefined") return DEFAULT_STATS;
  try {
    const raw = localStorage.getItem(STATS_KEY);
    return raw ? { ...DEFAULT_STATS, ...JSON.parse(raw) } : DEFAULT_STATS;
  } catch {
    return DEFAULT_STATS;
  }
}

export function saveStats(stats: UserStats): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STATS_KEY, JSON.stringify(stats));
}

export function getStoredTopicProgress(): Record<string, TopicProgress> {
  if (typeof window === "undefined") return {};
  try {
    const raw = localStorage.getItem(PROGRESS_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

export function saveTopicProgress(progress: Record<string, TopicProgress>): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(PROGRESS_KEY, JSON.stringify(progress));
}

export function awardXP(amount: number, correct: boolean): UserStats {
  const stats = getStoredStats();
  const today = new Date().toISOString().split("T")[0];

  let { currentStreak, longestStreak, lastActiveDate } = stats;

  if (lastActiveDate !== today) {
    const yesterday = new Date();
    yesterday.setDate(yesterday.getDate() - 1);
    const yesterdayStr = yesterday.toISOString().split("T")[0];

    if (lastActiveDate === yesterdayStr) {
      currentStreak += 1;
    } else if (lastActiveDate !== today) {
      currentStreak = 1;
    }
    longestStreak = Math.max(longestStreak, currentStreak);
    lastActiveDate = today;
  }

  const updated: UserStats = {
    ...stats,
    totalXP: stats.totalXP + (correct ? amount : Math.floor(amount * 0.25)),
    currentStreak,
    longestStreak,
    lastActiveDate,
    questionsAnswered: stats.questionsAnswered + 1,
    questionsCorrect: stats.questionsCorrect + (correct ? 1 : 0),
  };

  saveStats(updated);
  return updated;
}

export function updateTopicProgress(
  topicId: string,
  total: number,
  correct: boolean
): TopicProgress {
  const all = getStoredTopicProgress();
  const existing = all[topicId] ?? { topicId, completed: 0, total, accuracy: 0 };

  const completed = Math.min(existing.completed + 1, total);
  const newCorrect = correct
    ? Math.round((existing.accuracy / 100) * existing.completed) + 1
    : Math.round((existing.accuracy / 100) * existing.completed);
  const accuracy = completed > 0 ? Math.round((newCorrect / completed) * 100) : 0;

  const updated: TopicProgress = { topicId, completed, total, accuracy };
  all[topicId] = updated;
  saveTopicProgress(all);
  return updated;
}

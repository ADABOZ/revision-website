import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatXP(xp: number): string {
  if (xp >= 1000) return `${(xp / 1000).toFixed(1)}k`;
  return xp.toString();
}

export function getLevelFromXP(xp: number): { level: number; progress: number; nextLevelXP: number } {
  const baseXP = 100;
  let level = 1;
  let totalNeeded = baseXP;
  let accumulated = 0;

  while (xp >= accumulated + totalNeeded) {
    accumulated += totalNeeded;
    level++;
    totalNeeded = Math.floor(baseXP * Math.pow(1.5, level - 1));
  }

  const currentLevelXP = xp - accumulated;
  const progress = Math.round((currentLevelXP / totalNeeded) * 100);

  return { level, progress, nextLevelXP: totalNeeded - currentLevelXP };
}

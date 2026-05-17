"use client";

import { Flame, Star, Target, TrendingUp } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { formatXP, getLevelFromXP } from "@/lib/utils";
import type { UserStats } from "@/types";

interface StatsCardsProps {
  stats: UserStats;
}

export function StatsCards({ stats }: StatsCardsProps) {
  const { level, progress, nextLevelXP } = getLevelFromXP(stats.totalXP);
  const accuracy =
    stats.questionsAnswered > 0
      ? Math.round((stats.questionsCorrect / stats.questionsAnswered) * 100)
      : 0;

  const cards = [
    { icon: Star, label: "Total XP", value: formatXP(stats.totalXP), sub: `Level ${level} · ${progress}%` },
    { icon: Flame, label: "Current streak", value: `${stats.currentStreak} days`, sub: `Best: ${stats.longestStreak} days` },
    { icon: Target, label: "Accuracy", value: `${accuracy}%`, sub: `${stats.questionsCorrect}/${stats.questionsAnswered} correct` },
    { icon: TrendingUp, label: "To next level", value: `${nextLevelXP} XP`, sub: "Keep practising!" },
  ];

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {cards.map((card) => (
        <Card key={card.label}>
          <CardHeader className="flex flex-row items-center justify-between pb-2">
            <CardTitle className="text-sm font-medium text-muted-foreground">{card.label}</CardTitle>
            <card.icon className="h-4 w-4 text-primary" />
          </CardHeader>
          <CardContent>
            <p className="text-2xl font-bold">{card.value}</p>
            <p className="text-xs text-muted-foreground mt-1">{card.sub}</p>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}

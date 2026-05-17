"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { FadeIn } from "@/components/motion/fade-in";
import { BookOpen, ChevronRight } from "lucide-react";
import { StatsCards } from "@/components/dashboard/stats-cards";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { subjects } from "@/data/subjects";
import { DEFAULT_STATS, getStoredStats, getStoredTopicProgress } from "@/lib/progress";
import type { TopicProgress, UserStats } from "@/types";

export default function DashboardPage() {
  const [stats, setStats] = useState<UserStats>(DEFAULT_STATS);
  const [topicProgress, setTopicProgress] = useState<Record<string, TopicProgress>>({});

  useEffect(() => {
    setStats(getStoredStats());
    setTopicProgress(getStoredTopicProgress());
  }, []);

  const progressEntries = Object.values(topicProgress);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <FadeIn className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight">Your dashboard</h1>
        <p className="mt-2 text-muted-foreground">
          Track your XP, streaks, and topic progress. Log in to sync across devices.
        </p>
      </FadeIn>

      <StatsCards stats={stats} />

      <div className="mt-12 grid gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Recent progress</CardTitle>
            <CardDescription>Topics you&apos;ve started practising</CardDescription>
          </CardHeader>
          <CardContent>
            {progressEntries.length === 0 ? (
              <div className="text-center py-8">
                <p className="text-muted-foreground text-sm mb-4">No progress yet — start a topic to earn XP!</p>
                <Link href="/subjects">
                  <Button>Browse subjects</Button>
                </Link>
              </div>
            ) : (
              <ul className="space-y-4">
                {progressEntries.map((p) => (
                  <li key={p.topicId} className="flex items-center justify-between rounded-xl border border-border p-4">
                    <div>
                      <p className="font-medium capitalize">{p.topicId.replace(/-/g, " ")}</p>
                      <p className="text-sm text-muted-foreground">
                        {p.completed}/{p.total} questions · {p.accuracy}% accuracy
                      </p>
                    </div>
                    <Badge variant={p.completed >= p.total ? "success" : "default"}>
                      {p.completed >= p.total ? "Complete" : "In progress"}
                    </Badge>
                  </li>
                ))}
              </ul>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Continue revising</CardTitle>
            <CardDescription>Pick up where you left off</CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {subjects.slice(0, 4).map((subject) => (
              <Link
                key={subject.id}
                href={`/subjects/${subject.slug}`}
                className="flex items-center justify-between rounded-xl border border-border p-4 transition-all hover:border-primary/30 hover:bg-muted/50 group"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                    <BookOpen className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="font-medium group-hover:text-primary transition-colors">{subject.name}</p>
                    <p className="text-sm text-muted-foreground">{subject.topicCount} topics</p>
                  </div>
                </div>
                <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary" />
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}

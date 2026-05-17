"use client";

import { BarChart3, Brain, Flame, Target } from "lucide-react";
import { FadeIn } from "@/components/motion/fade-in";

const features = [
  {
    icon: Brain,
    title: "Active recall",
    description: "Multiple-choice questions designed to test understanding, not just memorisation.",
  },
  {
    icon: Flame,
    title: "Streak system",
    description: "Build daily study habits with streak tracking that keeps you coming back.",
  },
  {
    icon: Target,
    title: "Topic-focused",
    description: "Revise by subject and topic so you always know exactly what to study next.",
  },
  {
    icon: BarChart3,
    title: "Progress dashboard",
    description: "See your XP, accuracy, and completed topics at a glance on your dashboard.",
  },
];

export function Features() {
  return (
    <section className="py-24 border-t border-border">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <FadeIn className="mx-auto max-w-2xl text-center mb-16">
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Everything you need to revise smarter
          </h2>
          <p className="mt-4 text-muted-foreground">
            A focused platform built for GCSE students — no clutter, just effective practice.
          </p>
        </FadeIn>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {features.map((feature, i) => (
            <FadeIn key={feature.title} delay={i * 0.08}>
              <div className="rounded-2xl border border-border bg-card p-6 h-full transition-all hover:border-primary/30 hover:glow-card">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary/10 text-primary mb-4">
                  <feature.icon className="h-5 w-5" />
                </div>
                <h3 className="font-semibold">{feature.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{feature.description}</p>
              </div>
            </FadeIn>
          ))}
        </div>
      </div>
    </section>
  );
}

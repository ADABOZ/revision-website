"use client";

import Link from "next/link";
import { ArrowRight, Sparkles, Trophy, Zap } from "lucide-react";
import { Button } from "@/components/ui/button";
import { FadeIn } from "@/components/motion/fade-in";

export function Hero() {
  return (
    <section className="relative overflow-hidden pt-16 pb-24 lg:pt-24 lg:pb-32">
      <div className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-primary/20 blur-[120px]" />
        <div className="absolute right-0 top-1/3 h-[300px] w-[300px] rounded-full bg-accent/15 blur-[100px]" />
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-3xl text-center">
          <FadeIn>
            <span className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm text-primary mb-6">
              <Sparkles className="h-3.5 w-3.5" />
              GCSE revision, reimagined
            </span>
          </FadeIn>

          <FadeIn delay={0.08}>
            <h1 className="text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Master your GCSEs with{" "}
              <span className="gradient-text">smart practice</span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.16}>
            <p className="mt-6 text-lg text-muted-foreground sm:text-xl">
              Topic-based questions, XP rewards, and streak tracking — everything you need to revise efficiently and stay motivated.
            </p>
          </FadeIn>

          <FadeIn delay={0.24} className="mt-10 flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/signup">
              <Button size="lg" className="group min-w-[180px]">
                Start revising free
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <Link href="/subjects">
              <Button variant="outline" size="lg" className="min-w-[180px]">
                Browse subjects
              </Button>
            </Link>
          </FadeIn>

          <FadeIn delay={0.32} className="mt-16 grid grid-cols-1 gap-4 sm:grid-cols-3">
            {[
              { icon: Zap, label: "Earn XP", desc: "Level up as you answer" },
              { icon: Trophy, label: "Build streaks", desc: "Stay consistent daily" },
              { icon: Sparkles, label: "Track progress", desc: "See what you've mastered" },
            ].map((item) => (
              <div
                key={item.label}
                className="rounded-2xl border border-border bg-card/50 p-5 text-left transition-all hover:border-primary/30 hover:glow-card"
              >
                <item.icon className="h-5 w-5 text-primary mb-3" />
                <p className="font-semibold">{item.label}</p>
                <p className="text-sm text-muted-foreground mt-1">{item.desc}</p>
              </div>
            ))}
          </FadeIn>
        </div>
      </div>
    </section>
  );
}

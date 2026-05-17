"use client";

import Link from "next/link";
import {
  BookOpen,
  Calculator,
  Cpu,
  FlaskConical,
  Globe2,
  Landmark,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { FadeIn } from "@/components/motion/fade-in";
import type { Subject } from "@/types";
import { cn } from "@/lib/utils";

const iconMap: Record<string, LucideIcon> = {
  Calculator,
  BookOpen,
  FlaskConical,
  Landmark,
  Globe2,
  Cpu,
};

interface SubjectCardProps {
  subject: Subject;
  index?: number;
}

export function SubjectCard({ subject, index = 0 }: SubjectCardProps) {
  const Icon = iconMap[subject.icon] ?? BookOpen;

  return (
    <FadeIn delay={index * 0.08}>
      <Link href={`/subjects/${subject.slug}`}>
        <Card className="group h-full cursor-pointer overflow-hidden hover:-translate-y-1 hover:shadow-lg hover:shadow-primary/5">
          <CardHeader>
            <div className="flex items-start justify-between">
              <div
                className={cn(
                  "flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br text-white shadow-lg",
                  subject.color
                )}
              >
                <Icon className="h-6 w-6" />
              </div>
              <Badge variant="outline">{subject.examBoard}</Badge>
            </div>
            <CardTitle className="mt-4 group-hover:text-primary transition-colors">
              {subject.name}
            </CardTitle>
            <CardDescription>{subject.description}</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-between text-sm">
              <span className="text-muted-foreground">{subject.topicCount} topics</span>
              <span className="flex items-center gap-1 font-medium text-primary opacity-0 transition-opacity group-hover:opacity-100">
                Start <ArrowRight className="h-4 w-4" />
              </span>
            </div>
          </CardContent>
        </Card>
      </Link>
    </FadeIn>
  );
}

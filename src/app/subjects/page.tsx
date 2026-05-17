import type { Metadata } from "next";
import { subjects } from "@/data/subjects";
import { SubjectCard } from "@/components/subjects/subject-card";

export const metadata: Metadata = {
  title: "Subjects",
  description: "Browse all GCSE subjects and start practising topic questions.",
};

export default function SubjectsPage() {
  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="mb-12">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">All subjects</h1>
        <p className="mt-3 text-lg text-muted-foreground max-w-2xl">
          Choose a subject to explore topics and answer practice questions. Earn XP as you learn.
        </p>
      </div>
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {subjects.map((subject, i) => (
          <SubjectCard key={subject.id} subject={subject} index={i} />
        ))}
      </div>
    </div>
  );
}

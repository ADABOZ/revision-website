import Link from "next/link";
import { subjects } from "@/data/subjects";
import { SubjectCard } from "@/components/subjects/subject-card";
import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

export function SubjectsPreview() {
  const preview = subjects.slice(0, 3);

  return (
    <section className="py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 mb-12">
          <div>
            <h2 className="text-3xl font-bold tracking-tight">Popular subjects</h2>
            <p className="mt-2 text-muted-foreground">Pick a subject and start practising today.</p>
          </div>
          <Link href="/subjects">
            <Button variant="outline" className="group w-fit">
              View all subjects
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
        </div>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {preview.map((subject, i) => (
            <SubjectCard key={subject.id} subject={subject} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}

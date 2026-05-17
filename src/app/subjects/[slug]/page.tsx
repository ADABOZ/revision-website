import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ChevronRight } from "lucide-react";
import { getSubjectBySlug, getTopicsBySubjectId } from "@/data/subjects";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const subject = getSubjectBySlug(slug);
  if (!subject) return { title: "Subject not found" };
  return {
    title: subject.name,
    description: subject.description,
  };
}

export default async function SubjectPage({ params }: PageProps) {
  const { slug } = await params;
  const subject = getSubjectBySlug(slug);
  if (!subject) notFound();

  const subjectTopics = getTopicsBySubjectId(subject.id);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href="/subjects"
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
      >
        <ArrowLeft className="h-4 w-4" />
        All subjects
      </Link>

      <div className="mb-12">
        <Badge variant="outline" className="mb-4">{subject.examBoard}</Badge>
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{subject.name}</h1>
        <p className="mt-3 text-lg text-muted-foreground max-w-2xl">{subject.description}</p>
      </div>

      <h2 className="text-xl font-semibold mb-6">Topics</h2>
      {subjectTopics.length === 0 ? (
        <p className="text-muted-foreground">Topics coming soon for this subject.</p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {subjectTopics.map((topic) => (
            <Link key={topic.id} href={`/subjects/${slug}/${topic.slug}`}>
              <Card className="group h-full hover:-translate-y-0.5 transition-all">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <CardTitle className="group-hover:text-primary transition-colors">
                      {topic.name}
                    </CardTitle>
                    <ChevronRight className="h-5 w-5 text-muted-foreground group-hover:text-primary transition-colors" />
                  </div>
                  <CardDescription>{topic.description}</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-3 text-sm text-muted-foreground">
                    <Badge variant="outline">{topic.difficulty}</Badge>
                    <span>{topic.questionCount} questions</span>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}

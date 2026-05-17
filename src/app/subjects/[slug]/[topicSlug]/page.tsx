import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import {
  getSubjectBySlug,
  getTopicBySlug,
  getQuestionsByTopicId,
} from "@/data/subjects";
import { QuestionQuiz } from "@/components/questions/question-quiz";
import { Badge } from "@/components/ui/badge";

interface PageProps {
  params: Promise<{ slug: string; topicSlug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug, topicSlug } = await params;
  const subject = getSubjectBySlug(slug);
  const topic = subject ? getTopicBySlug(subject.id, topicSlug) : undefined;
  if (!topic) return { title: "Topic not found" };
  return {
    title: `${topic.name} — ${subject?.name}`,
    description: topic.description,
  };
}

export default async function TopicPage({ params }: PageProps) {
  const { slug, topicSlug } = await params;
  const subject = getSubjectBySlug(slug);
  if (!subject) notFound();

  const topic = getTopicBySlug(subject.id, topicSlug);
  if (!topic) notFound();

  const topicQuestions = getQuestionsByTopicId(topic.id);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <Link
        href={`/subjects/${slug}`}
        className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors mb-8"
      >
        <ArrowLeft className="h-4 w-4" />
        {subject.name}
      </Link>

      <div className="mb-10 text-center max-w-2xl mx-auto">
        <Badge variant="outline" className="mb-4">{topic.difficulty}</Badge>
        <h1 className="text-3xl font-bold tracking-tight">{topic.name}</h1>
        <p className="mt-3 text-muted-foreground">{topic.description}</p>
      </div>

      <QuestionQuiz questions={topicQuestions} topicName={topic.name} />
    </div>
  );
}

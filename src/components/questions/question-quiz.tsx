"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, XCircle, ChevronRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import { awardXP, updateTopicProgress } from "@/lib/progress";
import type { Question } from "@/types";

interface QuestionQuizProps {
  questions: Question[];
  topicName: string;
  onComplete?: () => void;
}

export function QuestionQuiz({ questions, topicName, onComplete }: QuestionQuizProps) {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [revealed, setRevealed] = useState(false);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const question = questions[index];
  const isCorrect = selected === question?.correctIndex;

  function handleSelect(optionIndex: number) {
    if (revealed) return;
    setSelected(optionIndex);
    setRevealed(true);
    const correct = optionIndex === question.correctIndex;
    if (correct) setScore((s) => s + 1);
    awardXP(question.xpReward, correct);
    updateTopicProgress(question.topicId, questions.length, correct);
  }

  function handleNext() {
    if (index < questions.length - 1) {
      setIndex((i) => i + 1);
      setSelected(null);
      setRevealed(false);
    } else {
      setFinished(true);
      onComplete?.();
    }
  }

  if (finished) {
    const pct = Math.round((score / questions.length) * 100);
    return (
      <Card className="max-w-2xl mx-auto text-center">
        <CardHeader>
          <CardTitle className="text-2xl">Topic complete!</CardTitle>
          <p className="text-muted-foreground">{topicName}</p>
        </CardHeader>
        <CardContent className="space-y-6">
          <div className="text-5xl font-bold gradient-text">{pct}%</div>
          <p className="text-muted-foreground">
            You got {score} out of {questions.length} correct. XP has been added to your account.
          </p>
          <Button onClick={() => window.location.reload()}>Practice again</Button>
        </CardContent>
      </Card>
    );
  }

  if (!question) return null;

  return (
    <Card className="max-w-2xl mx-auto">
      <CardHeader>
        <div className="flex items-center justify-between">
          <Badge variant="outline">
            Question {index + 1} of {questions.length}
          </Badge>
          <span className="text-sm text-muted-foreground">+{question.xpReward} XP</span>
        </div>
        <CardTitle className="text-xl mt-4 leading-relaxed">{question.prompt}</CardTitle>
      </CardHeader>
      <CardContent className="space-y-3">
        {question.options.map((option, i) => {
          const isSelected = selected === i;
          const isAnswer = i === question.correctIndex;

          return (
            <button
              key={i}
              type="button"
              disabled={revealed}
              onClick={() => handleSelect(i)}
              className={cn(
                "w-full rounded-xl border px-4 py-3.5 text-left text-sm font-medium transition-all duration-200",
                !revealed && "hover:border-primary/50 hover:bg-primary/5",
                revealed && isAnswer && "border-success bg-success/10 text-success",
                revealed && isSelected && !isAnswer && "border-red-500/50 bg-red-500/10 text-red-500",
                revealed && !isSelected && !isAnswer && "opacity-50"
              )}
            >
              <span className="flex items-center justify-between gap-2">
                {option}
                {revealed && isAnswer && <CheckCircle2 className="h-4 w-4 shrink-0" />}
                {revealed && isSelected && !isAnswer && <XCircle className="h-4 w-4 shrink-0" />}
              </span>
            </button>
          );
        })}

        <AnimatePresence>
          {revealed && (
            <motion.div
              initial={false}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "rounded-xl p-4 text-sm",
                isCorrect ? "bg-success/10 text-success border border-success/20" : "bg-muted border border-border"
              )}
            >
              <p className="font-medium mb-1">{isCorrect ? "Correct!" : "Not quite"}</p>
              <p className={isCorrect ? "text-success/80" : "text-muted-foreground"}>{question.explanation}</p>
            </motion.div>
          )}
        </AnimatePresence>

        {revealed && (
          <Button className="w-full mt-2 group" onClick={handleNext}>
            {index < questions.length - 1 ? "Next question" : "Finish topic"}
            <ChevronRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
          </Button>
        )}
      </CardContent>
    </Card>
  );
}

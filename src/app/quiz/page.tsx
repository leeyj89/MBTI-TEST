"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ProgressBar } from "@/components/quiz/ProgressBar";
import { QuestionCard } from "@/components/quiz/QuestionCard";
import { questions } from "@/data/questions";
import { scoreAnswers } from "@/lib/scoring";
import { clearProgress, loadProgress, saveProgress, saveResult } from "@/lib/storage";
import type { Trait } from "@/types/question";

export default function QuizPage() {
  const router = useRouter();
  const [restored, setRestored] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, Trait>>({});
  const [startedAt, setStartedAt] = useState("");

  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect --
       localStorage는 서버에 없으므로 마운트 후 한 번만 복원해야 SSR 하이드레이션 불일치가 생기지 않는다. */
    const progress = loadProgress();
    if (progress && Object.keys(progress.answers).length > 0) {
      const idx = questions.findIndex((q) => q.id === progress.currentQuestionId);
      setAnswers(progress.answers);
      setCurrentIndex(idx >= 0 ? idx : 0);
      setStartedAt(progress.startedAt);
    } else {
      setStartedAt(new Date().toISOString());
    }
    setRestored(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, []);

  if (!restored) {
    return (
      <main className="flex flex-1 items-center justify-center px-6 py-10">
        <p className="text-sm text-muted">불러오는 중…</p>
      </main>
    );
  }

  const question = questions[currentIndex];
  const isLast = currentIndex === questions.length - 1;

  function handleSelect(trait: Trait) {
    const nextAnswers = { ...answers, [question.id]: trait };
    setAnswers(nextAnswers);

    if (isLast) {
      const result = scoreAnswers(nextAnswers, questions);
      saveResult(result);
      clearProgress();
      router.push(`/result/${result.type}`);
      return;
    }

    const nextIndex = currentIndex + 1;
    setCurrentIndex(nextIndex);
    saveProgress({
      currentQuestionId: questions[nextIndex].id,
      answers: nextAnswers,
      startedAt: startedAt || new Date().toISOString(),
    });
  }

  function handleBack() {
    if (currentIndex === 0) {
      router.push("/");
      return;
    }
    const prevIndex = currentIndex - 1;
    setCurrentIndex(prevIndex);
    saveProgress({
      currentQuestionId: questions[prevIndex].id,
      answers,
      startedAt: startedAt || new Date().toISOString(),
    });
  }

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-6 py-10">
      <div className="mb-10">
        <ProgressBar current={currentIndex + 1} total={questions.length} />
      </div>
      <QuestionCard key={question.id} question={question} onSelect={handleSelect} />
      <button
        type="button"
        onClick={handleBack}
        className="mt-10 self-start font-mono text-xs tracking-wide text-muted transition-colors hover:text-foreground"
      >
        ← 이전 질문
      </button>
    </main>
  );
}

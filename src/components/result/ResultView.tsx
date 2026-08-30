"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ResultCard } from "@/components/result/ResultCard";
import { ShareButtons } from "@/components/result/ShareButtons";
import { loadResult } from "@/lib/storage";
import type { MbtiResultContent, TraitRatio } from "@/types/result";

const DEFAULT_RATIO: TraitRatio = { EI: 50, SN: 50, TF: 50, JP: 50 };

interface ResultViewProps {
  content: MbtiResultContent;
}

export function ResultView({ content }: ResultViewProps) {
  const [traitRatio, setTraitRatio] = useState<TraitRatio>(DEFAULT_RATIO);
  const [fromQuiz, setFromQuiz] = useState(false);
  const [origin, setOrigin] = useState("");
  const cardRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    /* eslint-disable react-hooks/set-state-in-effect --
       localStorage/location은 서버에 없으므로 마운트 후 한 번만 반영해야 SSR 하이드레이션 불일치가 생기지 않는다. */
    const stored = loadResult();
    if (stored && stored.type === content.type) {
      setTraitRatio(stored.traitRatio);
      setFromQuiz(true);
    }
    setOrigin(window.location.origin);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [content.type]);

  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col px-6 py-10">
      {!fromQuiz && (
        <p className="mb-6 border-l-2 border-border pl-3 text-[13px] leading-relaxed text-muted">
          공유된 링크로 바로 들어오셨네요. 성향 비율은 직접 검사해야 정확하게 나와요.
        </p>
      )}

      <ResultCard ref={cardRef} content={content} traitRatio={traitRatio} />

      <div className="mt-8">
        <ShareButtons
          targetRef={cardRef}
          fileName={`mytype-${content.type}`}
          shareTitle={`나는 ${content.nickname} (${content.type})`}
          shareText={`${content.summary} · 마이타입에서 12문항으로 확인해보세요`}
          ogImageUrl={`${origin}/result/${content.type}/opengraph-image`}
        />
      </div>

      <Link
        href="/quiz"
        className="mt-8 text-center font-mono text-xs tracking-wide text-muted transition-colors hover:text-foreground"
      >
        다시 검사하기 →
      </Link>
    </main>
  );
}

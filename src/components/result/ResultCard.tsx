import { forwardRef } from "react";
import { TraitBar } from "@/components/result/TraitBar";
import type { MbtiResultContent, TraitRatio } from "@/types/result";

interface ResultCardProps {
  content: MbtiResultContent;
  traitRatio: TraitRatio;
}

const AXES: {
  key: keyof TraitRatio;
  leftLabel: string;
  leftName: string;
  rightLabel: string;
  rightName: string;
}[] = [
  { key: "EI", leftLabel: "E", leftName: "외향", rightLabel: "I", rightName: "내향" },
  { key: "SN", leftLabel: "S", leftName: "감각", rightLabel: "N", rightName: "직관" },
  { key: "TF", leftLabel: "T", leftName: "사고", rightLabel: "F", rightName: "감정" },
  { key: "JP", leftLabel: "J", leftName: "판단", rightLabel: "P", rightName: "인식" },
];

export const ResultCard = forwardRef<HTMLDivElement, ResultCardProps>(function ResultCard(
  { content, traitRatio },
  ref
) {
  return (
    <div ref={ref} className="bg-background py-2">
      <div className="mb-6 flex items-center justify-between">
        <span className="flex items-center gap-2 font-mono text-xs tracking-wide text-muted">
          <span
            aria-hidden
            className="inline-block h-2 w-2 rounded-full"
            style={{ background: content.themeColor }}
          />
          마이타입
        </span>
        <span className="font-mono text-xs tracking-[0.2em] text-muted">{content.type}</span>
      </div>

      <h1 className="font-display text-4xl leading-[1.05] font-extrabold text-balance sm:text-5xl">
        {content.nickname}
      </h1>
      <p className="mt-3 text-base text-muted">{content.summary}</p>

      <div className="mt-8 grid grid-cols-2 gap-x-8 gap-y-6 border-y border-border py-7">
        {AXES.map((axis) => (
          <TraitBar
            key={axis.key}
            leftLabel={axis.leftLabel}
            leftName={axis.leftName}
            rightLabel={axis.rightLabel}
            rightName={axis.rightName}
            leftPercent={traitRatio[axis.key]}
            accentColor={content.themeColor}
          />
        ))}
      </div>

      <p className="mt-7 text-[15px] leading-relaxed text-foreground">{content.description}</p>

      <div className="mt-7 grid gap-7 border-t border-border pt-7 sm:grid-cols-2">
        <div>
          <h3 className="mb-3 font-mono text-[11px] tracking-wide text-muted-2">STRENGTH</h3>
          <ul className="space-y-2 text-[14px]">
            {content.strengths.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="text-muted-2">·</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="mb-3 font-mono text-[11px] tracking-wide text-muted-2">WEAKNESS</h3>
          <ul className="space-y-2 text-[14px] text-muted">
            {content.weaknesses.map((item) => (
              <li key={item} className="flex gap-2">
                <span className="text-muted-2">·</span>
                {item}
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="mt-7 border-t border-border pt-7">
        <h3 className="mb-3 font-mono text-[11px] tracking-wide text-muted-2">CAREER</h3>
        <p className="text-[14px] leading-relaxed text-foreground">
          {content.careers.join("  ·  ")}
        </p>
      </div>
    </div>
  );
});

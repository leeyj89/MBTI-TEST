import type { Question, Trait } from "@/types/question";

interface QuestionCardProps {
  question: Question;
  onSelect: (trait: Trait) => void;
}

export function QuestionCard({ question, onSelect }: QuestionCardProps) {
  return (
    <div className="w-full">
      <h2 className="mb-8 text-balance font-display text-2xl leading-snug font-bold sm:text-3xl">
        {question.text}
      </h2>
      <div className="flex flex-col">
        {question.options.map((option) => (
          <button
            key={option.trait}
            type="button"
            onClick={() => onSelect(option.trait)}
            className="group flex min-h-[3.5rem] w-full items-center justify-between border-t border-border py-4 text-left text-base transition-colors last:border-b hover:text-accent focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
          >
            <span>{option.text}</span>
            <span
              aria-hidden
              className="ml-4 shrink-0 text-muted-2 transition-transform group-hover:translate-x-1 group-hover:text-accent"
            >
              →
            </span>
          </button>
        ))}
      </div>
    </div>
  );
}

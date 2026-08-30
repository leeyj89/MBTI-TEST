interface TraitBarProps {
  leftLabel: string;
  leftName: string;
  rightLabel: string;
  rightName: string;
  leftPercent: number;
  accentColor: string;
}

export function TraitBar({
  leftLabel,
  leftName,
  rightLabel,
  rightName,
  leftPercent,
  accentColor,
}: TraitBarProps) {
  const rightPercent = 100 - leftPercent;

  return (
    <div>
      <div className="mb-1.5 flex items-baseline justify-between text-[13px]">
        <span className="font-medium text-foreground">
          {leftName} <span style={{ color: accentColor }}>{leftPercent}%</span>
        </span>
        <span className="text-muted">
          {rightPercent}% {rightName}
        </span>
      </div>
      <div className="flex h-px w-full bg-border">
        <div className="h-full" style={{ width: `${leftPercent}%`, background: accentColor }} />
      </div>
      <div className="mt-1.5 flex justify-between font-mono text-[10px] tracking-wide text-muted-2">
        <span>{leftLabel}</span>
        <span>{rightLabel}</span>
      </div>
    </div>
  );
}

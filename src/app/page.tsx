import Link from "next/link";

export default function IntroPage() {
  return (
    <main className="mx-auto flex w-full max-w-md flex-1 flex-col justify-center px-6 py-10">
      <p className="mb-5 font-mono text-xs tracking-[0.25em] text-muted">
        MBTI · 12 QUESTIONS
      </p>
      <h1 className="text-balance font-display text-5xl leading-[1.05] font-extrabold tracking-tight sm:text-6xl">
        마이타입
      </h1>
      <p className="mt-5 text-balance text-base leading-relaxed text-muted">
        12개의 질문에 답하고
        <br />약 3분 안에 나의 MBTI 유형을 확인해보세요
      </p>

      <div className="mt-10 flex flex-col items-start gap-3">
        <Link
          href="/quiz"
          className="inline-flex min-h-[3rem] items-center justify-center rounded-md bg-cta px-8 text-base font-semibold text-cta-foreground transition-opacity hover:opacity-85"
        >
          검사 시작하기
        </Link>
        <p className="text-xs text-muted-2">회원가입 없이 바로 시작할 수 있어요</p>
      </div>

      <dl className="mt-16 flex gap-8 border-t border-border pt-6">
        <div>
          <dt className="font-mono text-[11px] tracking-wide text-muted-2">문항 수</dt>
          <dd className="mt-1 text-lg font-bold">12개</dd>
        </div>
        <div>
          <dt className="font-mono text-[11px] tracking-wide text-muted-2">소요 시간</dt>
          <dd className="mt-1 text-lg font-bold">3분</dd>
        </div>
        <div>
          <dt className="font-mono text-[11px] tracking-wide text-muted-2">결과 유형</dt>
          <dd className="mt-1 text-lg font-bold">16종</dd>
        </div>
      </dl>
    </main>
  );
}

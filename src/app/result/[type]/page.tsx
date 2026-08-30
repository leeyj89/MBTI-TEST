import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ResultView } from "@/components/result/ResultView";
import { results } from "@/data/results";
import { MBTI_TYPES, type MbtiType } from "@/types/result";

function isMbtiType(value: string): value is MbtiType {
  return (MBTI_TYPES as string[]).includes(value);
}

export function generateStaticParams() {
  return MBTI_TYPES.map((type) => ({ type }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ type: string }>;
}): Promise<Metadata> {
  const { type } = await params;
  if (!isMbtiType(type)) return {};

  const content = results[type];
  const title = `나는 ${content.nickname} (${content.type}) | 마이타입`;

  return {
    title,
    description: content.summary,
    openGraph: {
      title,
      description: content.summary,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description: content.summary,
    },
  };
}

export default async function ResultPage({
  params,
}: {
  params: Promise<{ type: string }>;
}) {
  const { type } = await params;
  if (!isMbtiType(type)) notFound();

  return <ResultView content={results[type]} />;
}

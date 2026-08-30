import type { Question, Trait } from "@/types/question";
import type { MbtiType, ScoringResult } from "@/types/result";

/**
 * 축별 응답 카운트를 집계해 우세한 성향 4개를 조합, 16유형 중 1개를 도출한다.
 * 각 축은 3문항으로 구성되어 동점(1.5:1.5)이 나올 수 없으므로 별도 타이브레이크는 두지 않는다.
 */
export function scoreAnswers(
  answers: Record<number, Trait>,
  allQuestions: Question[]
): ScoringResult {
  const counts: Record<Trait, number> = {
    E: 0,
    I: 0,
    S: 0,
    N: 0,
    T: 0,
    F: 0,
    J: 0,
    P: 0,
  };

  for (const question of allQuestions) {
    const trait = answers[question.id];
    if (trait) counts[trait] += 1;
  }

  const type = [
    counts.E >= counts.I ? "E" : "I",
    counts.S >= counts.N ? "S" : "N",
    counts.T >= counts.F ? "T" : "F",
    counts.J >= counts.P ? "J" : "P",
  ].join("") as MbtiType;

  const ratio = (a: number, b: number) => Math.round((a / (a + b)) * 100);

  return {
    type,
    traitRatio: {
      EI: ratio(counts.E, counts.I),
      SN: ratio(counts.S, counts.N),
      TF: ratio(counts.T, counts.F),
      JP: ratio(counts.J, counts.P),
    },
  };
}

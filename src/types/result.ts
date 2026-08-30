export type MbtiType =
  | "ISTJ"
  | "ISFJ"
  | "INFJ"
  | "INTJ"
  | "ISTP"
  | "ISFP"
  | "INFP"
  | "INTP"
  | "ESTP"
  | "ESFP"
  | "ENFP"
  | "ENTP"
  | "ESTJ"
  | "ESFJ"
  | "ENFJ"
  | "ENTJ";

export const MBTI_TYPES: MbtiType[] = [
  "ISTJ",
  "ISFJ",
  "INFJ",
  "INTJ",
  "ISTP",
  "ISFP",
  "INFP",
  "INTP",
  "ESTP",
  "ESFP",
  "ENFP",
  "ENTP",
  "ESTJ",
  "ESFJ",
  "ENFJ",
  "ENTJ",
];

/** 유형별 고정 콘텐츠 (16personalities.com과 무관한 독자 작성 콘텐츠) */
export interface MbtiResultContent {
  type: MbtiType;
  nickname: string;
  summary: string;
  description: string;
  strengths: string[];
  weaknesses: string[];
  careers: string[];
  themeColor: string;
}

/** 사용자 응답을 집계한 축별 성향 비율(%). 왼쪽 성향(E/S/T/J) 기준 비율이며 오른쪽 성향은 100에서 뺀 값이다. */
export interface TraitRatio {
  EI: number;
  SN: number;
  TF: number;
  JP: number;
}

/** 채점 로직의 출력값 — 정적 콘텐츠(MbtiResultContent)와 결합해 결과 화면을 구성한다. */
export interface ScoringResult {
  type: MbtiType;
  traitRatio: TraitRatio;
}

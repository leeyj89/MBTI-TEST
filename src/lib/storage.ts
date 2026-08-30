import type { Trait } from "@/types/question";
import type { ScoringResult } from "@/types/result";

const PROGRESS_KEY = "mytype_progress";
const RESULT_KEY = "mytype_result";

export interface ProgressState {
  currentQuestionId: number;
  answers: Record<number, Trait>;
  startedAt: string;
}

function readJson<T>(key: string): T | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : null;
  } catch {
    return null;
  }
}

function writeJson(key: string, value: unknown) {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // localStorage를 사용할 수 없는 환경(프라이빗 모드 등)에서는 조용히 무시한다.
  }
}

export function loadProgress(): ProgressState | null {
  return readJson<ProgressState>(PROGRESS_KEY);
}

export function saveProgress(state: ProgressState) {
  writeJson(PROGRESS_KEY, state);
}

export function clearProgress() {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.removeItem(PROGRESS_KEY);
  } catch {
    // no-op
  }
}

export function saveResult(result: ScoringResult) {
  writeJson(RESULT_KEY, result);
}

export function loadResult(): ScoringResult | null {
  return readJson<ScoringResult>(RESULT_KEY);
}

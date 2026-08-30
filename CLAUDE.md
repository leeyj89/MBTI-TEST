# CLAUDE.md

이 문서는 **마이타입(MyType)** — MBTI 12문항 간편 성격유형 검사 웹서비스 — 를 개발할 때 Claude Code가 지속적으로 참고하는 가이드다. 기획 배경과 상세 요구사항은 [PRD](https://claude.ai/code/artifact/dbbfc365-c194-4aa4-8772-fe6886e1d869)를 참고하고, 이 문서는 실제 코드를 작성할 때 지켜야 할 기술 스택·코드 스타일·개발 원칙을 규정한다.

## 프로젝트 개요

사용자가 12개 질문(E/I, S/N, T/F, J/P 각 3문항)에 답하면 16개 MBTI 유형 중 하나를 즉시 보여주고, 결과를 이미지 저장·SNS 공유할 수 있는 캐주얼 웹서비스. 회원가입·서버 저장 없이 클라이언트에서 전체 플로우가 완결되는 것이 핵심 전제다.

## 기술 스택

| 영역 | 선택 | 비고 |
|---|---|---|
| 프레임워크 | Next.js (App Router) + TypeScript | 정적 생성(SSG), 결과별 동적 OG 태그 |
| 스타일링 | Tailwind CSS | 유틸리티 클래스, 커스텀 CSS는 최소화 |
| 상태 관리 | React state + `localStorage` | 별도 전역 상태 라이브러리 도입 금지 |
| 결과 이미지 생성 | `html-to-image` | 결과 카드 DOM → PNG |
| SNS 공유 | Web Share API, 카카오 JS SDK | 네이티브 공유 시트 우선 |
| 배포 | Vercel | |
| 분석 | GA4 | 문항별 이탈, 공유 클릭 이벤트 트래킹 |
| 백엔드/DB | 없음 (MVP 단계) | 통계용 서버리스 API는 Phase 3 이후 검토 |

패키지를 새로 추가하기 전에 위 스택으로 해결할 수 없는지 먼저 확인한다. 특히 상태관리 라이브러리(Redux, Zustand 등)와 UI 컴포넌트 라이브러리는 이 프로젝트 규모에서 불필요하다.

## 프로젝트 구조 (제안)

```
src/
  app/
    page.tsx              # 인트로
    quiz/page.tsx          # 질문 플로우
    result/[type]/page.tsx # 결과 페이지 (동적 OG 포함)
  components/
    quiz/                  # ProgressBar, QuestionCard 등
    result/                # ResultCard, TraitBar, ShareButtons 등
  data/
    questions.ts            # Question[] — 12문항
    results.ts               # Record<MbtiType, MbtiResult> — 16유형 콘텐츠
  lib/
    scoring.ts               # 응답 → MBTI 유형 계산 로직
    storage.ts                # localStorage 진행 상태 read/write
  types/
    question.ts
    result.ts
```

새 폴더/레이어를 만들기 전에 이 구조로 충분한지 먼저 확인한다.

## 코드 스타일

- TypeScript `strict` 모드 사용, `any` 금지 — 타입이 애매하면 `unknown` + 타입 가드
- 함수형 컴포넌트만 사용
- 네이밍: 컴포넌트 `PascalCase.tsx`, 훅 `useXxx.ts`, 유틸/훅 함수 `camelCase`, 타입/인터페이스 `PascalCase`
- import는 상대경로 대신 `@/` 절대경로 alias 사용
- Props는 인라인 타입이 아닌 명시적 `interface`로 선언
- 스타일링은 Tailwind 클래스만 사용, `style={{}}` 인라인 스타일 지양
- 주석은 "왜"가 비직관적일 때만 한 줄로 — 코드가 하는 일을 설명하는 주석은 작성하지 않음
- 서버/클라이언트 컴포넌트 경계를 명확히: 상호작용(질문 선택, 공유 버튼)이 있는 컴포넌트만 `"use client"`

## 개발 원칙

- **MVP 범위 엄수** — PRD Phase 1(질문 플로우, 프로그레스 바, 결과 판정, 결과 페이지) 밖의 기능(로그인, 결과 DB 저장, 유형 궁합, 다국어 등)은 요청 없이 먼저 만들지 않는다.
- **서버 의존 최소화** — 계산 로직은 항상 클라이언트에서 완결. API 라우트는 정말 필요할 때만 추가한다.
- **모바일 퍼스트** — 360px 폭 기준으로 먼저 설계하고 태블릿/데스크톱으로 확장한다. 터치 영역은 44px 이상 유지.
- **접근성 기본 준수** — 명도 대비 WCAG AA, 프로그레스 바에 `aria-label`("12문항 중 5번째" 형태), 키보드만으로 전체 플로우 완주 가능해야 함.
- **데이터는 단일 소스** — `src/data/questions.ts`, `src/data/results.ts`가 질문·결과 콘텐츠의 유일한 출처다. 필드를 바꿀 때는 `src/types/`의 타입도 함께 갱신한다.
- **과도한 추상화 금지** — 동일 패턴이 3회 이상 반복될 때만 컴포넌트나 훅으로 분리한다.
- **동점 없음 전제** — 각 축은 3문항으로 구성되어 동점이 발생하지 않는다. 문항 수나 척도 방식을 바꾸는 경우에만 타이브레이크 규칙을 추가하고 PRD에도 반영한다.

## 검증 체크리스트

기능 구현 후 다음을 확인한다.

- [ ] 360px 폭에서 레이아웃이 깨지지 않는가
- [ ] 질문 12개를 모두 답했을 때 16유형 중 정확한 유형이 나오는가 (`lib/scoring.ts` 단위 테스트 권장)
- [ ] 새로고침 시 `localStorage` 기준으로 진행 상태가 복원되는가
- [ ] 결과 이미지 저장/SNS 공유가 실제 모바일 브라우저에서 동작하는가
- [ ] `prefers-reduced-motion` 설정 시 전환 애니메이션이 최소화되는가

## 참고 문서

- [마이타입 PRD](https://claude.ai/code/artifact/dbbfc365-c194-4aa4-8772-fe6886e1d869) — 기능 요구사항, 사용자 흐름, 데이터 구조, 개발 우선순위의 원본

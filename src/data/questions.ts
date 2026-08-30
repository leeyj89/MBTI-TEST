import type { Question } from "@/types/question";

/**
 * 총 12문항 — EI/SN/TF/JP 4개 축을 각 3문항씩 판별한다.
 * 문항 순서는 같은 축이 연달아 나오지 않도록 축을 번갈아 배치했다.
 */
export const questions: Question[] = [
  {
    id: 1,
    axis: "EI",
    text: "주말 약속이 없는 날, 더 끌리는 쪽은?",
    options: [
      { text: "친구들 불러서 왁자지껄하게 놀기", trait: "E" },
      { text: "집에서 나만의 시간 보내기", trait: "I" },
    ],
  },
  {
    id: 2,
    axis: "SN",
    text: "새로운 일을 시작할 때 나는",
    options: [
      { text: "일단 손에 잡히는 것부터 차근차근 해본다", trait: "S" },
      { text: "전체 그림과 가능성부터 그려본다", trait: "N" },
    ],
  },
  {
    id: 3,
    axis: "TF",
    text: "친구가 고민을 털어놓을 때 나는",
    options: [
      { text: "원인을 짚어주고 해결책을 함께 찾는다", trait: "T" },
      { text: "일단 마음부터 충분히 들어주고 공감한다", trait: "F" },
    ],
  },
  {
    id: 4,
    axis: "JP",
    text: "여행을 떠난다면 나는",
    options: [
      { text: "동선과 일정을 미리 짜두는 편", trait: "J" },
      { text: "그날 기분 따라 즉흥적으로 움직이는 편", trait: "P" },
    ],
  },
  {
    id: 5,
    axis: "EI",
    text: "여러 사람이 모인 자리에서 나는",
    options: [
      { text: "먼저 말을 걸고 분위기를 이끄는 편", trait: "E" },
      { text: "먼저 다가오는 사람과 편하게 이야기하는 편", trait: "I" },
    ],
  },
  {
    id: 6,
    axis: "SN",
    text: "대화할 때 더 흥미로운 주제는?",
    options: [
      { text: "실제로 있었던 일, 구체적인 경험담", trait: "S" },
      { text: "만약에 이렇다면? 하는 상상과 가설", trait: "N" },
    ],
  },
  {
    id: 7,
    axis: "TF",
    text: "내가 내린 결정에 대해 다른 사람이 지적할 때",
    options: [
      { text: "논리적으로 타당하면 바로 받아들인다", trait: "T" },
      { text: "말투나 상황부터 신경이 쓰인다", trait: "F" },
    ],
  },
  {
    id: 8,
    axis: "JP",
    text: "마감 기한이 있는 일이 주어지면 나는",
    options: [
      { text: "미리미리 끝내야 마음이 편하다", trait: "J" },
      { text: "마감이 다가와야 오히려 집중이 잘된다", trait: "P" },
    ],
  },
  {
    id: 9,
    axis: "EI",
    text: "한바탕 신나게 놀고 난 뒤 나는",
    options: [
      { text: "기운이 더 솟는다, 다음 약속도 잡고 싶다", trait: "E" },
      { text: "재밌었지만 혼자 쉬면서 에너지를 채워야 한다", trait: "I" },
    ],
  },
  {
    id: 10,
    axis: "SN",
    text: "설명서나 안내문을 볼 때 나는",
    options: [
      { text: "순서대로 하나씩 그대로 따라 하는 편", trait: "S" },
      { text: "대략 원리만 파악하고 응용해서 하는 편", trait: "N" },
    ],
  },
  {
    id: 11,
    axis: "TF",
    text: "팀 프로젝트에서 의견이 갈릴 때 나는",
    options: [
      { text: "어떤 안이 더 효율적이고 타당한지를 본다", trait: "T" },
      { text: "팀원들이 얼마나 납득하고 편안한지를 본다", trait: "F" },
    ],
  },
  {
    id: 12,
    axis: "JP",
    text: "내 방이나 책상 상태는",
    options: [
      { text: "물건마다 자리가 정해져 있어야 마음이 편하다", trait: "J" },
      { text: "필요할 때 찾을 수 있으면 널브러져 있어도 괜찮다", trait: "P" },
    ],
  },
];

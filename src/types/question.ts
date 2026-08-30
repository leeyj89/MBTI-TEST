export type Axis = "EI" | "SN" | "TF" | "JP";
export type Trait = "E" | "I" | "S" | "N" | "T" | "F" | "J" | "P";

export interface QuestionOption {
  text: string;
  trait: Trait;
}

export interface Question {
  id: number;
  axis: Axis;
  text: string;
  options: [QuestionOption, QuestionOption];
}

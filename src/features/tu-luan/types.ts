export type QuestionCategory = 'co-so' | 'chuyen-mon';

export type TuLuanQuestion = {
  id: string;
  order: number;
  category: QuestionCategory;
  text: string;
  hints: string[];
};

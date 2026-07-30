export type QuestionCategory = 'co-so' | 'chuyen-mon';

export type TuLuanQuestion = {
  id: string;
  order: number;
  category: QuestionCategory;
  text: string;
  hints: string[];
};

export type TuLuanQuestionDetail = Omit<TuLuanQuestion, 'order'>;

export type EssayApiCategory = 'CO_SO' | 'CHUYEN_MON';

export type EssayAnnotation = {
  term: string;
  dictionaryId: string;
  startIndex: number;
  endIndex: number;
  field: string;
};

export type EssayResponse = {
  id: string;
  content: string;
  tag?: string;
  category: EssayApiCategory;
  topicNumber: number | null;
  keywords: string[];
  isVerified: boolean;
  isLawUpdating: boolean;
  isPriority: boolean;
  annotations: EssayAnnotation[];
  createdAt: string;
  updatedAt: string;
};

export type EssayCategoriesResponse = {
  categories: EssayApiCategory[];
};

import type { EssayQuestion } from '@/features/essay-exam/types/essay-question.type';

import { CATEGORY_LABELS } from '@/features/essay-exam/constants/essay-exam.constant';

function normalizeSearchText(value: string) {
  return value.trim().toLocaleLowerCase('vi-VN');
}

export function filterEssayQuestions(questions: EssayQuestion[], search: string) {
  const keyword = normalizeSearchText(search);

  if (!keyword) {
    return questions;
  }

  return questions.filter((question) => {
    const searchableText = [
      question.title,
      question.prompt,
      CATEGORY_LABELS[question.category],
      ...question.keywords,
    ].join(' ');

    return normalizeSearchText(searchableText).includes(keyword);
  });
}

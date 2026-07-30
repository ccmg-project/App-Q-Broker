import type {
  EssayCategoriesResponse,
  EssayResponse,
  QuestionCategory,
  TuLuanQuestion,
  TuLuanQuestionDetail,
} from './types';
import type { ApiEnvelope } from '@/lib/api';

import { createQuery } from 'react-query-kit';
import { client } from '@/lib/api';
import { mapEssaysToQuestions, mapEssayToDetail, toApiCategory, toUiCategory } from './mappers';

const CATEGORY_ORDER: QuestionCategory[] = ['co-so', 'chuyen-mon'];

export const useEssayCategories = createQuery<QuestionCategory[]>({
  queryKey: ['essay-categories'],
  fetcher: async () => {
    const response = await client.get<ApiEnvelope<EssayCategoriesResponse>>(
      '/v1/essays/category',
    );

    const available = new Set(
      (response.data.data?.categories ?? [])
        .map(toUiCategory)
        .filter((category): category is QuestionCategory => category !== undefined),
    );

    const tabs = CATEGORY_ORDER.filter(category => available.has(category));

    return tabs.length > 0 ? tabs : CATEGORY_ORDER;
  },
});

type EssaysVariables = {
  category: QuestionCategory;
  search: string;
};

export const useEssays = createQuery<TuLuanQuestion[], EssaysVariables>({
  queryKey: ['essays'],
  fetcher: async ({ category, search }: EssaysVariables) => {
    const keyword = search.trim();

    const params = keyword
      ? { search: keyword }
      : { category: toApiCategory(category) };

    const response = await client.get<ApiEnvelope<EssayResponse[]>>('/v1/essays', {
      params,
    });

    return mapEssaysToQuestions(response.data.data ?? [], category);
  },
});

type EssayVariables = {
  id: string;
};

export const useEssay = createQuery<TuLuanQuestionDetail, EssayVariables>({
  queryKey: ['essay'],
  fetcher: async ({ id }: EssayVariables) => {
    const response = await client.get<ApiEnvelope<EssayResponse>>(`/v1/essays/${id}`);
    const essay = response.data.data;

    if (!essay) {
      throw new Error('Không tìm thấy câu hỏi tự luận.');
    }

    return mapEssayToDetail(essay);
  },
});

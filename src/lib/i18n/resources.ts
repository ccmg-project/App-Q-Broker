import vi from '@/translations/vi.json';
import en from '@/translations/en.json';

export const resources = {
  en: {
    translation: en,
  },
  vi: {
    translation: vi,
  },
};

export type Language = keyof typeof resources;

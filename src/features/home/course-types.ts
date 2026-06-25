export type CourseOrg = 'GRESA' | 'TREBS';
export type PriceType = 'free' | 'paid';
export type Level = 'basic' | 'intermediate' | 'advanced' | 'professional' | 'seminar';
export type Format = 'online' | 'offline' | 'hybrid';
export type CourseLanguage = 'vi' | 'en' | 'th';

export type Course = {
  id: string;
  org: CourseOrg;
  title: string;
  tags: string[];
  price: string;
  priceType: PriceType;
  level: Level;
  format: Format;
  language: CourseLanguage;
  thumbnail: string;
};

export const FILTERS = ['GRESA', 'TREBS'] as const;
export type Filter = (typeof FILTERS)[number];

export type FilterKey = 'price' | 'level' | 'format' | 'language';
export type CourseFilters = Record<FilterKey, string[]>;

export const EMPTY_FILTERS: CourseFilters = {
  price: [],
  level: [],
  format: [],
  language: [],
};

export const PROVIDER_OPTIONS: { value: CourseOrg; label: string }[] = [
  { value: 'GRESA', label: 'GRESA' },
  { value: 'TREBS', label: 'TREBS' },
];

export const PRICE_OPTIONS: { value: PriceType; label: string }[] = [
  { value: 'free', label: 'Miễn phí' },
  { value: 'paid', label: 'Trả phí' },
];

export const LEVEL_OPTIONS: { value: Level; label: string }[] = [
  { value: 'basic', label: 'Cơ bản' },
  { value: 'intermediate', label: 'Trung cấp' },
  { value: 'advanced', label: 'Nâng cao' },
  { value: 'professional', label: 'Chuyên nghiệp' },
  { value: 'seminar', label: 'Hội thảo' },
];

export const FORMAT_OPTIONS: { value: Format; label: string }[] = [
  { value: 'online', label: 'Trực tuyến' },
  { value: 'offline', label: 'Trực tiếp' },
  { value: 'hybrid', label: 'Kết hợp' },
];

export const LANGUAGE_OPTIONS: { value: CourseLanguage; label: string }[] = [
  { value: 'vi', label: 'Tiếng Việt' },
  { value: 'en', label: 'Tiếng Anh' },
  { value: 'th', label: 'Tiếng Thái' },
];

import type * as React from 'react';

export type Course = {
  id: string;
  badge: string;
  image: string;
  imageSubtag?: string;
  category: string;
  name: string;
  level: string;
  language: string;
  isFree: boolean;
};

export type MenuItem = {
  icon: React.ReactNode;
  iconBg: string;
  title: string;
  subtitle: string;
  onPress: () => void;
};

export type ContentItem = { type: 'text' | 'bullet'; text: string };

export type TheoryLessonSubSection = {
  id: string;
  title: string;
  content: ContentItem[];
};

export type TheoryLessonChapter = {
  id: string;
  badge: string;
  title: string;
  sections: TheoryLessonSubSection[];
};

export type PracticeAnswerOption = {
  key: string;
  text: string;
};

export type PracticeQuestion = {
  id: string;
  index: number;
  text: string;
  options: PracticeAnswerOption[];
  correctKey: string;
  explanation?: string;
};

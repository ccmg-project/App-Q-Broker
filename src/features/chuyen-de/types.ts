import type * as React from 'react';
import type { ImageSourcePropType } from 'react-native';

export type Course = {
  id: string;
  badge: string;
  image: ImageSourcePropType;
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

export type SubSection = {
  id: string;
  title: string;
  content: ContentItem[];
};

export type Chapter = {
  id: string;
  badge: string;
  title: string;
  sections: SubSection[];
};

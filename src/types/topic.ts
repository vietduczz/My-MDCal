import type { ComponentType } from 'react';

export type TopicIconName =
  | 'droplets'
  | 'zap'
  | 'activity'
  | 'heart-pulse'
  | 'flask'
  | 'stethoscope'
  | 'ribbon'
  | 'pill';

export type TopicSpecialty =
  | 'Điện giải'
  | 'Nội tiết'
  | 'Thận - Tiết niệu'
  | 'Hồi sức'
  | 'Tim mạch'
  | 'Ung bướu'
  | 'Truyền nhiễm'
  | 'Khác';

export interface ClinicalTopic {
  id: string;
  title: string;
  englishTitle: string;
  shortTitle: string;
  specialty: TopicSpecialty;
  summary: string;
  keywords: string[];
  badge?: string;
  status: 'active' | 'coming_soon';
  iconName: TopicIconName;
  component?: ComponentType;
}

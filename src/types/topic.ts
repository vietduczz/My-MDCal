import type { ComponentType } from 'react';

export type ClinicalModeId =
  | 'overview'
  | 'internal-medicine'
  | 'radiotherapy'
  | 'chemotherapy';

export interface ClinicalModePlannedFeature {
  title: string;
  description: string;
}

export interface ClinicalModeConfig {
  id: ClinicalModeId;
  slug: string;
  label: string;
  englishLabel: string;
  shortDescription: string;
  searchPlaceholder: string;
  plannedTopics: string[];
  plannedFeatures: ClinicalModePlannedFeature[];
}

export type TopicIconName =
  | 'droplets'
  | 'zap'
  | 'activity'
  | 'heart-pulse'
  | 'flask'
  | 'stethoscope'
  | 'ribbon'
  | 'pill'
  | 'radiation'
  | 'syringe'
  | 'book-open'
  | 'wind'
  | 'pink-ribbon';

export type TopicSpecialty =
  | 'Tổng quan'
  | 'Điện giải'
  | 'Nội tiết'
  | 'Thận - Tiết niệu'
  | 'Hồi sức'
  | 'Tim mạch'
  | 'Ung bướu'
  | 'Truyền nhiễm'
  | 'Xạ trị'
  | 'Hóa trị'
  | 'Chăm sóc giảm nhẹ'
  | 'Khác';

export interface ClinicalTopic {
  id: string;
  mode: ClinicalModeId;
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

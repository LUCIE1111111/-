export type AppStep = 'hero' | 'mode-selection' | 'drawing' | 'result';

export type Mode = 'random' | 'keyword';

export interface BookMetadata {
  title: string;
  author: string;
  year: string;
  isbn?: string;
  classificationCode: string;
  language: string;
  keywords: string[];
}

export interface LiteraryResult {
  quote: string;
  metadata: BookMetadata;
  isReal: boolean;
}

export const KEYWORDS = [
  '孤独', '治愈', '热烈', '荒诞', '温柔', 
  '静谧', '远行', '归途', '遗憾', '成长',
  '理想', '烟火', '清冷', '浪漫', '觉醒',
  '硬核科幻', '逻辑推理', '中式仙侠', '历史权谋', '反乌托邦',
  '赛博朋克', '蒸汽博览', '江湖恩怨', '都市物语', '克苏鲁'
];

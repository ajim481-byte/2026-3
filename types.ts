
export enum TrendType {
  STABILITY = 'STABILITY',
  AI_FUTURE = 'AI_FUTURE',
  EXPERIENCE_CREATOR = 'EXPERIENCE_CREATOR'
}

export interface Option {
  id: 'A' | 'B' | 'C';
  text: string;
}

export interface Question {
  round: number;
  title: string;
  description: string;
  options: Option[];
}

export interface ResultData {
  type: TrendType;
  title: string;
  icon: string;
  description: string;
  traits: string[];
  roles: string;
}

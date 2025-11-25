export interface Review {
  id: number;
  author: string;
  rating: number;
  text: string;
  source: string;
}

export interface Product {
  id: number;
  name: string;
  description: string;
  category: 'boulangerie' | 'patisserie' | 'snacking';
  price?: string;
  image: string;
}

export interface HourData {
  time: string;
  busyness: number;
}

export enum MessageRole {
  USER = 'user',
  MODEL = 'model'
}

export interface ChatMessage {
  role: MessageRole;
  text: string;
  isThinking?: boolean;
}
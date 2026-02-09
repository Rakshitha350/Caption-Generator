
export type Platform = 'Instagram' | 'LinkedIn' | 'WhatsApp';
export type Tone = 'Casual' | 'Professional' | 'Fun' | 'Motivational';

export interface Caption {
  id: string;
  text: string;
  explanation: string;
}

export interface GenerationParams {
  context: string;
  platform: Platform;
  tone: Tone;
}

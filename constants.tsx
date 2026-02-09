
import React from 'react';
import { Platform, Tone } from './types';

export const PLATFORMS: { label: Platform; icon: string }[] = [
  { label: 'Instagram', icon: '📸' },
  { label: 'LinkedIn', icon: '💼' },
  { label: 'WhatsApp', icon: '💬' },
];

export const TONES: { label: Tone; icon: string }[] = [
  { label: 'Casual', icon: '☕' },
  { label: 'Professional', icon: '👔' },
  { label: 'Fun', icon: '🎉' },
  { label: 'Motivational', icon: '🚀' },
];

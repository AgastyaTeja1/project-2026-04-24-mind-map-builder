import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]): string {
  return twMerge(clsx(inputs));
}

export function formatDate(iso: string): string {
  return new Intl.DateTimeFormat('en-US', {
    month: 'short',
    day: 'numeric',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  }).format(new Date(iso));
}

export function truncate(str: string, maxLen: number): string {
  if (str.length <= maxLen) return str;
  return str.slice(0, maxLen - 3) + '...';
}

export function generateId(): string {
  return Math.random().toString(36).slice(2, 11);
}

export const EMOJI_LIST = [
  '💡', '🎯', '🚀', '⭐', '🔥', '💎', '🎨', '📌', '🧠', '💫',
  '🌟', '✨', '🎉', '🏆', '💪', '🌈', '🔮', '💻', '📚', '🎵',
  '🌿', '🦋', '🎭', '🔑', '💡', '⚡', '🌊', '🏔️', '🎪', '🎲',
];

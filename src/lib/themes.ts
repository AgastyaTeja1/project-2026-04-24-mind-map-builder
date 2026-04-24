import type { Theme, ThemeName } from '@/types';

export const THEMES: Record<ThemeName, Theme> = {
  ocean: {
    name: 'ocean',
    label: 'Ocean',
    background: 'radial-gradient(ellipse at top, #0f2744 0%, #071830 50%, #030d1a 100%)',
    nodeColors: ['#7c3aed', '#2563eb', '#0891b2', '#0e7490', '#0f766e', '#1d4ed8'],
    edgeColor: '#38bdf8',
    edgeAnimatedColor: '#7dd3fc',
    textColor: '#ffffff',
    accent: '#38bdf8',
  },
  forest: {
    name: 'forest',
    label: 'Forest',
    background: 'radial-gradient(ellipse at top, #052e16 0%, #14532d 30%, #166534 100%)',
    nodeColors: ['#15803d', '#16a34a', '#047857', '#0d9488', '#0f766e', '#065f46'],
    edgeColor: '#4ade80',
    edgeAnimatedColor: '#86efac',
    textColor: '#ffffff',
    accent: '#4ade80',
  },
  sunset: {
    name: 'sunset',
    label: 'Sunset',
    background: 'radial-gradient(ellipse at top, #431407 0%, #7c2d12 30%, #9a3412 100%)',
    nodeColors: ['#dc2626', '#ea580c', '#d97706', '#b45309', '#92400e', '#c2410c'],
    edgeColor: '#fb923c',
    edgeAnimatedColor: '#fdba74',
    textColor: '#ffffff',
    accent: '#fb923c',
  },
  monochrome: {
    name: 'monochrome',
    label: 'Monochrome',
    background: 'radial-gradient(ellipse at top, #111827 0%, #1f2937 50%, #030712 100%)',
    nodeColors: ['#374151', '#4b5563', '#6b7280', '#9ca3af', '#d1d5db', '#f3f4f6'],
    edgeColor: '#9ca3af',
    edgeAnimatedColor: '#d1d5db',
    textColor: '#ffffff',
    accent: '#e5e7eb',
  },
  candy: {
    name: 'candy',
    label: 'Candy',
    background: 'radial-gradient(ellipse at top, #fdf2f8 0%, #fce7f3 50%, #fbcfe8 100%)',
    nodeColors: ['#db2777', '#c026d3', '#7c3aed', '#4f46e5', '#0891b2', '#0d9488'],
    edgeColor: '#ec4899',
    edgeAnimatedColor: '#f9a8d4',
    textColor: '#1f2937',
    accent: '#ec4899',
  },
  neon: {
    name: 'neon',
    label: 'Neon',
    background: 'radial-gradient(ellipse at top, #0a0a0f 0%, #0d0d1a 50%, #080810 100%)',
    nodeColors: ['#9333ea', '#06b6d4', '#10b981', '#f59e0b', '#ef4444', '#3b82f6'],
    edgeColor: '#a855f7',
    edgeAnimatedColor: '#d946ef',
    textColor: '#ffffff',
    accent: '#a855f7',
  },
};

export function getTheme(name: ThemeName): Theme {
  return THEMES[name];
}

export function getNodeColor(theme: Theme, depth: number): string {
  return theme.nodeColors[depth % theme.nodeColors.length];
}

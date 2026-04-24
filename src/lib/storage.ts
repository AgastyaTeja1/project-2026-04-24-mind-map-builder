import type { MindMap } from '@/types';
import { createMindMap, addChildNode } from './mindmap';

const STORAGE_KEY = 'mind-map-builder:maps';
const ACTIVE_KEY = 'mind-map-builder:active';

export function loadMaps(): MindMap[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    return JSON.parse(raw) as MindMap[];
  } catch {
    return [];
  }
}

export function saveMaps(maps: MindMap[]): void {
  if (typeof window === 'undefined') return;
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(maps));
  } catch {
    console.warn('Failed to save maps to localStorage');
  }
}

export function loadActiveMapId(): string | null {
  if (typeof window === 'undefined') return null;
  return localStorage.getItem(ACTIVE_KEY);
}

export function saveActiveMapId(id: string | null): void {
  if (typeof window === 'undefined') return;
  if (id) {
    localStorage.setItem(ACTIVE_KEY, id);
  } else {
    localStorage.removeItem(ACTIVE_KEY);
  }
}

export function buildStarterMap(): MindMap {
  let map = createMindMap('My First Mind Map', 'ocean');
  const root = map.nodes[0];

  map = addChildNode(map, root.id, '💡 Ideas');
  const ideasId = map.nodes[map.nodes.length - 1].id;
  map = addChildNode(map, ideasId, 'Brainstorm freely');
  map = addChildNode(map, ideasId, 'Connect concepts');
  map = addChildNode(map, ideasId, 'Find patterns');

  map = addChildNode(map, root.id, '🚀 Projects');
  const projId = map.nodes[map.nodes.length - 1].id;
  map = addChildNode(map, projId, 'Set clear goals');
  map = addChildNode(map, projId, 'Break into tasks');

  map = addChildNode(map, root.id, '📚 Learning');
  const learnId = map.nodes[map.nodes.length - 1].id;
  map = addChildNode(map, learnId, 'Take notes');
  map = addChildNode(map, learnId, 'Review regularly');

  return map;
}

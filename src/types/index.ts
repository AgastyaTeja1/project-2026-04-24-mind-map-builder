import type { Node, Edge } from 'reactflow';

export type NodeShape = 'rounded' | 'rectangle' | 'ellipse' | 'diamond' | 'hexagon';

export interface MindMapNodeData {
  label: string;
  notes?: string;
  color?: string;
  shape?: NodeShape;
  collapsed?: boolean;
  childCount?: number;
  depth: number;
  emoji?: string;
}

export type MindMapNode = Node<MindMapNodeData>;
export type MindMapEdge = Edge;

export interface MindMap {
  id: string;
  name: string;
  nodes: MindMapNode[];
  edges: MindMapEdge[];
  createdAt: string;
  updatedAt: string;
  theme: ThemeName;
  description?: string;
}

export type ThemeName =
  | 'ocean'
  | 'forest'
  | 'sunset'
  | 'monochrome'
  | 'candy'
  | 'neon';

export interface Theme {
  name: ThemeName;
  label: string;
  background: string;
  nodeColors: string[];
  edgeColor: string;
  edgeAnimatedColor: string;
  textColor: string;
  accent: string;
}

export interface LayoutDirection {
  direction: 'LR' | 'TB' | 'RL' | 'BT';
  label: string;
}

export interface ExportOptions {
  format: 'png' | 'json' | 'markdown';
  filename?: string;
  scale?: number;
}

export interface AppState {
  maps: MindMap[];
  activeMapId: string | null;
  isDarkMode: boolean;
  isEditingNode: string | null;
  selectedNodes: string[];
  layoutDirection: LayoutDirection['direction'];
  activeTheme: ThemeName;
}

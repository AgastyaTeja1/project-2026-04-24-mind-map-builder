import dagre from 'dagre';
import type { MindMapNode, MindMapEdge } from '@/types';

const NODE_WIDTH = 200;
const NODE_HEIGHT = 60;

export type Direction = 'LR' | 'TB' | 'RL' | 'BT';

export function applyDagreLayout(
  nodes: MindMapNode[],
  edges: MindMapEdge[],
  direction: Direction = 'LR'
): MindMapNode[] {
  const dagreGraph = new dagre.graphlib.Graph();
  dagreGraph.setDefaultEdgeLabel(() => ({}));
  dagreGraph.setGraph({
    rankdir: direction,
    nodesep: 60,
    ranksep: 120,
    marginx: 40,
    marginy: 40,
  });

  const visibleNodes = nodes.filter((n) => !n.hidden);
  const visibleEdges = edges.filter((e) => !e.hidden);

  visibleNodes.forEach((node) => {
    dagreGraph.setNode(node.id, { width: NODE_WIDTH, height: NODE_HEIGHT });
  });

  visibleEdges.forEach((edge) => {
    if (dagreGraph.hasNode(edge.source) && dagreGraph.hasNode(edge.target)) {
      dagreGraph.setEdge(edge.source, edge.target);
    }
  });

  dagre.layout(dagreGraph);

  return nodes.map((node) => {
    const nodeWithPosition = dagreGraph.node(node.id);
    if (!nodeWithPosition) return node;

    const isHorizontal = direction === 'LR' || direction === 'RL';
    return {
      ...node,
      targetPosition: isHorizontal ? 'left' : 'top',
      sourcePosition: isHorizontal ? 'right' : 'bottom',
      position: {
        x: nodeWithPosition.x - NODE_WIDTH / 2,
        y: nodeWithPosition.y - NODE_HEIGHT / 2,
      },
    } as MindMapNode;
  });
}

export function getLayoutLabel(direction: Direction): string {
  const labels: Record<Direction, string> = {
    LR: 'Left to Right',
    TB: 'Top to Bottom',
    RL: 'Right to Left',
    BT: 'Bottom to Top',
  };
  return labels[direction];
}

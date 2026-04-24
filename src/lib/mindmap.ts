import type { MindMap, MindMapNode, MindMapEdge, ThemeName } from '@/types';

export function nanoid(): string {
  return Math.random().toString(36).slice(2, 11);
}

export function createMindMap(name: string, theme: ThemeName = 'ocean'): MindMap {
  const rootId = nanoid();
  const now = new Date().toISOString();

  const rootNode: MindMapNode = {
    id: rootId,
    type: 'mindMapNode',
    position: { x: 0, y: 0 },
    data: {
      label: name,
      depth: 0,
      color: undefined,
      collapsed: false,
      childCount: 0,
    },
  };

  return {
    id: nanoid(),
    name,
    nodes: [rootNode],
    edges: [],
    createdAt: now,
    updatedAt: now,
    theme,
  };
}

export function addChildNode(
  map: MindMap,
  parentId: string,
  label: string = 'New Node'
): MindMap {
  const parent = map.nodes.find((n) => n.id === parentId);
  if (!parent) return map;

  const childId = nanoid();
  const depth = parent.data.depth + 1;

  const siblingEdges = map.edges.filter((e) => e.source === parentId);
  const offset = siblingEdges.length;

  const newNode: MindMapNode = {
    id: childId,
    type: 'mindMapNode',
    position: {
      x: parent.position.x + 250,
      y: parent.position.y + offset * 80,
    },
    data: {
      label,
      depth,
      collapsed: false,
      childCount: 0,
    },
  };

  const newEdge: MindMapEdge = {
    id: `edge-${parentId}-${childId}`,
    source: parentId,
    target: childId,
    type: 'mindMapEdge',
  };

  const updatedNodes = map.nodes.map((n) =>
    n.id === parentId
      ? { ...n, data: { ...n.data, childCount: (n.data.childCount ?? 0) + 1 } }
      : n
  );

  return {
    ...map,
    nodes: [...updatedNodes, newNode],
    edges: [...map.edges, newEdge],
    updatedAt: new Date().toISOString(),
  };
}

export function addSiblingNode(
  map: MindMap,
  nodeId: string,
  label: string = 'New Node'
): MindMap {
  const parentEdge = map.edges.find((e) => e.target === nodeId);
  if (!parentEdge) return addChildNode(map, nodeId, label);
  return addChildNode(map, parentEdge.source, label);
}

export function updateNodeLabel(map: MindMap, nodeId: string, label: string): MindMap {
  return {
    ...map,
    nodes: map.nodes.map((n) =>
      n.id === nodeId ? { ...n, data: { ...n.data, label } } : n
    ),
    updatedAt: new Date().toISOString(),
  };
}

export function updateNodeNotes(map: MindMap, nodeId: string, notes: string): MindMap {
  return {
    ...map,
    nodes: map.nodes.map((n) =>
      n.id === nodeId ? { ...n, data: { ...n.data, notes } } : n
    ),
    updatedAt: new Date().toISOString(),
  };
}

export function updateNodeColor(map: MindMap, nodeId: string, color: string): MindMap {
  return {
    ...map,
    nodes: map.nodes.map((n) =>
      n.id === nodeId ? { ...n, data: { ...n.data, color } } : n
    ),
    updatedAt: new Date().toISOString(),
  };
}

export function updateNodeEmoji(map: MindMap, nodeId: string, emoji: string): MindMap {
  return {
    ...map,
    nodes: map.nodes.map((n) =>
      n.id === nodeId ? { ...n, data: { ...n.data, emoji } } : n
    ),
    updatedAt: new Date().toISOString(),
  };
}

export function deleteNode(map: MindMap, nodeId: string): MindMap {
  const descendants = getDescendants(map, nodeId);
  const toDelete = new Set([nodeId, ...descendants]);

  const nodes = map.nodes.filter((n) => !toDelete.has(n.id));
  const edges = map.edges.filter(
    (e) => !toDelete.has(e.source) && !toDelete.has(e.target)
  );

  const parentEdge = map.edges.find((e) => e.target === nodeId);
  if (parentEdge) {
    const updatedNodes = nodes.map((n) =>
      n.id === parentEdge.source
        ? {
            ...n,
            data: {
              ...n.data,
              childCount: Math.max(0, (n.data.childCount ?? 1) - 1),
            },
          }
        : n
    );
    return { ...map, nodes: updatedNodes, edges, updatedAt: new Date().toISOString() };
  }

  return { ...map, nodes, edges, updatedAt: new Date().toISOString() };
}

export function toggleCollapse(map: MindMap, nodeId: string): MindMap {
  const node = map.nodes.find((n) => n.id === nodeId);
  if (!node) return map;

  const collapsed = !node.data.collapsed;
  const descendants = getDescendants(map, nodeId);

  return {
    ...map,
    nodes: map.nodes.map((n) => {
      if (n.id === nodeId) {
        return { ...n, data: { ...n.data, collapsed } };
      }
      if (descendants.includes(n.id)) {
        return { ...n, hidden: collapsed };
      }
      return n;
    }),
    edges: map.edges.map((e) => {
      if (descendants.includes(e.target) || descendants.includes(e.source)) {
        return { ...e, hidden: collapsed };
      }
      return e;
    }),
    updatedAt: new Date().toISOString(),
  };
}

export function getDescendants(map: MindMap, nodeId: string): string[] {
  const children = map.edges
    .filter((e) => e.source === nodeId)
    .map((e) => e.target);

  return children.reduce<string[]>(
    (acc, childId) => [...acc, childId, ...getDescendants(map, childId)],
    []
  );
}

export function getRootNode(map: MindMap): MindMapNode | undefined {
  const targetIds = new Set(map.edges.map((e) => e.target));
  return map.nodes.find((n) => !targetIds.has(n.id));
}

export function getDepth(map: MindMap): number {
  return Math.max(...map.nodes.map((n) => n.data.depth), 0);
}

export function getStats(map: MindMap) {
  const root = getRootNode(map);
  const totalNodes = map.nodes.length;
  const totalEdges = map.edges.length;
  const maxDepth = getDepth(map);
  const leafNodes = map.nodes.filter(
    (n) => !map.edges.some((e) => e.source === n.id)
  ).length;

  return { root, totalNodes, totalEdges, maxDepth, leafNodes };
}

import {
  createMindMap,
  addChildNode,
  addSiblingNode,
  updateNodeLabel,
  updateNodeNotes,
  updateNodeColor,
  deleteNode,
  toggleCollapse,
  getDescendants,
  getRootNode,
  getDepth,
  getStats,
  nanoid,
} from '../../src/lib/mindmap';

describe('nanoid', () => {
  it('generates unique ids', () => {
    const ids = new Set(Array.from({ length: 100 }, () => nanoid()));
    expect(ids.size).toBe(100);
  });

  it('generates alphanumeric strings', () => {
    const id = nanoid();
    expect(id).toMatch(/^[a-z0-9]+$/);
  });
});

describe('createMindMap', () => {
  it('creates a map with one root node', () => {
    const map = createMindMap('Test Map');
    expect(map.nodes).toHaveLength(1);
    expect(map.edges).toHaveLength(0);
    expect(map.name).toBe('Test Map');
    expect(map.nodes[0].data.depth).toBe(0);
    expect(map.nodes[0].data.label).toBe('Test Map');
  });

  it('sets default theme to ocean', () => {
    const map = createMindMap('Test');
    expect(map.theme).toBe('ocean');
  });

  it('accepts a custom theme', () => {
    const map = createMindMap('Test', 'forest');
    expect(map.theme).toBe('forest');
  });

  it('sets timestamps', () => {
    const before = Date.now();
    const map = createMindMap('Test');
    const after = Date.now();
    const created = new Date(map.createdAt).getTime();
    expect(created).toBeGreaterThanOrEqual(before);
    expect(created).toBeLessThanOrEqual(after);
  });
});

describe('addChildNode', () => {
  it('adds a child to the root', () => {
    const map = createMindMap('Root');
    const rootId = map.nodes[0].id;
    const updated = addChildNode(map, rootId, 'Child');

    expect(updated.nodes).toHaveLength(2);
    expect(updated.edges).toHaveLength(1);
    expect(updated.edges[0].source).toBe(rootId);
    expect(updated.nodes[1].data.label).toBe('Child');
    expect(updated.nodes[1].data.depth).toBe(1);
  });

  it('increments parent childCount', () => {
    const map = createMindMap('Root');
    const rootId = map.nodes[0].id;
    const updated = addChildNode(map, rootId, 'Child');
    const root = updated.nodes.find((n) => n.id === rootId)!;
    expect(root.data.childCount).toBe(1);
  });

  it('returns unchanged map for unknown parent', () => {
    const map = createMindMap('Root');
    const updated = addChildNode(map, 'nonexistent', 'Child');
    expect(updated.nodes).toHaveLength(1);
  });

  it('can add multiple children', () => {
    let map = createMindMap('Root');
    const rootId = map.nodes[0].id;
    map = addChildNode(map, rootId, 'Child 1');
    map = addChildNode(map, rootId, 'Child 2');
    map = addChildNode(map, rootId, 'Child 3');
    expect(map.nodes).toHaveLength(4);
    expect(map.edges).toHaveLength(3);
  });
});

describe('addSiblingNode', () => {
  it('adds a sibling to a non-root node', () => {
    let map = createMindMap('Root');
    const rootId = map.nodes[0].id;
    map = addChildNode(map, rootId, 'Child 1');
    const child1Id = map.nodes[1].id;
    const updated = addSiblingNode(map, child1Id);

    expect(updated.nodes).toHaveLength(3);
    expect(updated.edges).toHaveLength(2);
  });

  it('adds child when called on root (no parent)', () => {
    const map = createMindMap('Root');
    const rootId = map.nodes[0].id;
    const updated = addSiblingNode(map, rootId, 'Child of Root');
    expect(updated.nodes).toHaveLength(2);
  });
});

describe('updateNodeLabel', () => {
  it('updates node label', () => {
    const map = createMindMap('Root');
    const rootId = map.nodes[0].id;
    const updated = updateNodeLabel(map, rootId, 'Updated Root');
    expect(updated.nodes[0].data.label).toBe('Updated Root');
  });

  it('does not affect other nodes', () => {
    let map = createMindMap('Root');
    const rootId = map.nodes[0].id;
    map = addChildNode(map, rootId, 'Child');
    const childId = map.nodes[1].id;
    const updated = updateNodeLabel(map, childId, 'Updated Child');
    expect(updated.nodes[0].data.label).toBe('Root');
    expect(updated.nodes[1].data.label).toBe('Updated Child');
  });
});

describe('updateNodeNotes', () => {
  it('sets notes on a node', () => {
    const map = createMindMap('Root');
    const rootId = map.nodes[0].id;
    const updated = updateNodeNotes(map, rootId, 'Some notes here');
    expect(updated.nodes[0].data.notes).toBe('Some notes here');
  });
});

describe('updateNodeColor', () => {
  it('sets custom color on a node', () => {
    const map = createMindMap('Root');
    const rootId = map.nodes[0].id;
    const updated = updateNodeColor(map, rootId, '#ff0000');
    expect(updated.nodes[0].data.color).toBe('#ff0000');
  });
});

describe('deleteNode', () => {
  it('deletes a leaf node', () => {
    let map = createMindMap('Root');
    const rootId = map.nodes[0].id;
    map = addChildNode(map, rootId, 'Child');
    const childId = map.nodes[1].id;
    const updated = deleteNode(map, childId);
    expect(updated.nodes).toHaveLength(1);
    expect(updated.edges).toHaveLength(0);
  });

  it('deletes node and all descendants', () => {
    let map = createMindMap('Root');
    const rootId = map.nodes[0].id;
    map = addChildNode(map, rootId, 'Child');
    const childId = map.nodes[1].id;
    map = addChildNode(map, childId, 'Grandchild');
    const updated = deleteNode(map, childId);
    expect(updated.nodes).toHaveLength(1);
    expect(updated.edges).toHaveLength(0);
  });

  it('decrements parent childCount', () => {
    let map = createMindMap('Root');
    const rootId = map.nodes[0].id;
    map = addChildNode(map, rootId, 'Child');
    const childId = map.nodes[1].id;
    const updated = deleteNode(map, childId);
    const root = updated.nodes.find((n) => n.id === rootId)!;
    expect(root.data.childCount).toBe(0);
  });
});

describe('getDescendants', () => {
  it('returns empty array for leaf node', () => {
    let map = createMindMap('Root');
    const rootId = map.nodes[0].id;
    map = addChildNode(map, rootId, 'Child');
    const childId = map.nodes[1].id;
    expect(getDescendants(map, childId)).toEqual([]);
  });

  it('returns all descendants', () => {
    let map = createMindMap('Root');
    const rootId = map.nodes[0].id;
    map = addChildNode(map, rootId, 'Child');
    const childId = map.nodes[1].id;
    map = addChildNode(map, childId, 'Grandchild 1');
    map = addChildNode(map, childId, 'Grandchild 2');
    const descendants = getDescendants(map, rootId);
    expect(descendants).toHaveLength(3);
  });
});

describe('getRootNode', () => {
  it('identifies the root node', () => {
    let map = createMindMap('Root');
    const rootId = map.nodes[0].id;
    map = addChildNode(map, rootId, 'Child');
    const root = getRootNode(map);
    expect(root?.id).toBe(rootId);
  });
});

describe('getDepth', () => {
  it('returns 0 for map with only root', () => {
    const map = createMindMap('Root');
    expect(getDepth(map)).toBe(0);
  });

  it('returns correct depth for nested map', () => {
    let map = createMindMap('Root');
    const rootId = map.nodes[0].id;
    map = addChildNode(map, rootId, 'Child');
    const childId = map.nodes[1].id;
    map = addChildNode(map, childId, 'Grandchild');
    expect(getDepth(map)).toBe(2);
  });
});

describe('getStats', () => {
  it('returns correct stats for a map', () => {
    let map = createMindMap('Root');
    const rootId = map.nodes[0].id;
    map = addChildNode(map, rootId, 'Child 1');
    map = addChildNode(map, rootId, 'Child 2');
    const stats = getStats(map);
    expect(stats.totalNodes).toBe(3);
    expect(stats.totalEdges).toBe(2);
    expect(stats.leafNodes).toBe(2);
    expect(stats.maxDepth).toBe(1);
  });
});

describe('toggleCollapse', () => {
  it('hides descendants when collapsed', () => {
    let map = createMindMap('Root');
    const rootId = map.nodes[0].id;
    map = addChildNode(map, rootId, 'Child');
    const childId = map.nodes[1].id;
    const collapsed = toggleCollapse(map, rootId);
    const child = collapsed.nodes.find((n) => n.id === childId);
    expect(child?.hidden).toBe(true);
  });

  it('shows descendants when expanded again', () => {
    let map = createMindMap('Root');
    const rootId = map.nodes[0].id;
    map = addChildNode(map, rootId, 'Child');
    const childId = map.nodes[1].id;
    let m = toggleCollapse(map, rootId);
    m = toggleCollapse(m, rootId);
    const child = m.nodes.find((n) => n.id === childId);
    expect(child?.hidden).toBe(false);
  });
});

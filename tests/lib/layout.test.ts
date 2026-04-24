import { applyDagreLayout, getLayoutLabel } from '../../src/lib/layout';
import { createMindMap, addChildNode } from '../../src/lib/mindmap';

describe('applyDagreLayout', () => {
  it('returns nodes with updated positions', () => {
    let map = createMindMap('Root');
    const rootId = map.nodes[0].id;
    map = addChildNode(map, rootId, 'Child 1');
    map = addChildNode(map, rootId, 'Child 2');

    const result = applyDagreLayout(map.nodes, map.edges, 'LR');

    expect(result).toHaveLength(3);
    result.forEach((node) => {
      expect(typeof node.position.x).toBe('number');
      expect(typeof node.position.y).toBe('number');
    });
  });

  it('applies LR direction layout', () => {
    let map = createMindMap('Root');
    const rootId = map.nodes[0].id;
    map = addChildNode(map, rootId, 'Child');

    const result = applyDagreLayout(map.nodes, map.edges, 'LR');
    const root = result.find((n) => n.id === rootId)!;
    const child = result.find((n) => n.id !== rootId)!;

    expect(child.position.x).toBeGreaterThan(root.position.x);
  });

  it('applies TB direction layout', () => {
    let map = createMindMap('Root');
    const rootId = map.nodes[0].id;
    map = addChildNode(map, rootId, 'Child');

    const result = applyDagreLayout(map.nodes, map.edges, 'TB');
    const root = result.find((n) => n.id === rootId)!;
    const child = result.find((n) => n.id !== rootId)!;

    expect(child.position.y).toBeGreaterThan(root.position.y);
  });

  it('handles empty nodes array', () => {
    const result = applyDagreLayout([], [], 'LR');
    expect(result).toHaveLength(0);
  });

  it('handles single node', () => {
    const map = createMindMap('Root');
    const result = applyDagreLayout(map.nodes, map.edges, 'LR');
    expect(result).toHaveLength(1);
  });

  it('skips hidden nodes', () => {
    let map = createMindMap('Root');
    const rootId = map.nodes[0].id;
    map = addChildNode(map, rootId, 'Child');
    const hiddenNodes = map.nodes.map((n) =>
      n.id === rootId ? n : { ...n, hidden: true }
    );

    const result = applyDagreLayout(hiddenNodes, map.edges, 'LR');
    expect(result).toHaveLength(2);
    const root = result.find((n) => n.id === rootId)!;
    expect(typeof root.position.x).toBe('number');
  });
});

describe('getLayoutLabel', () => {
  it('returns correct label for LR', () => {
    expect(getLayoutLabel('LR')).toBe('Left to Right');
  });

  it('returns correct label for TB', () => {
    expect(getLayoutLabel('TB')).toBe('Top to Bottom');
  });

  it('returns correct label for RL', () => {
    expect(getLayoutLabel('RL')).toBe('Right to Left');
  });

  it('returns correct label for BT', () => {
    expect(getLayoutLabel('BT')).toBe('Bottom to Top');
  });
});

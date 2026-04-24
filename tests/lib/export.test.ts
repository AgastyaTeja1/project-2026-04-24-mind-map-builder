import { exportToJSON, exportToMarkdown, importFromJSON, copyMarkdownToClipboard } from '../../src/lib/export';
import { createMindMap, addChildNode } from '../../src/lib/mindmap';
import type { MindMap } from '../../src/types';

const createTestMap = (): MindMap => {
  let map = createMindMap('Test Map', 'ocean');
  const rootId = map.nodes[0].id;
  map = addChildNode(map, rootId, 'Child 1');
  map = addChildNode(map, rootId, 'Child 2');
  return map;
};

const mockClick = jest.fn();
const mockCreateObjectURL = jest.fn(() => 'blob:mock-url');
const mockRevokeObjectURL = jest.fn();

beforeEach(() => {
  jest.clearAllMocks();

  const mockAnchor = {
    click: mockClick,
    set download(_: string) {},
    set href(_: string) {},
  } as unknown as HTMLAnchorElement;

  jest.spyOn(document, 'createElement').mockImplementation((tag: string) => {
    if (tag === 'a') return mockAnchor as unknown as HTMLAnchorElement;
    return document.createElement(tag);
  });

  global.URL.createObjectURL = mockCreateObjectURL;
  global.URL.revokeObjectURL = mockRevokeObjectURL;
});

afterEach(() => {
  jest.restoreAllMocks();
});

describe('importFromJSON', () => {
  it('parses valid mind map JSON', () => {
    const map = createTestMap();
    const json = JSON.stringify(map);
    const imported = importFromJSON(json);
    expect(imported.id).toBe(map.id);
    expect(imported.name).toBe(map.name);
    expect(imported.nodes).toHaveLength(map.nodes.length);
  });

  it('throws for invalid JSON', () => {
    expect(() => importFromJSON('not json')).toThrow();
  });

  it('throws for JSON without required fields', () => {
    expect(() => importFromJSON('{"name":"test"}')).toThrow('Invalid mind map format');
  });

  it('updates the updatedAt timestamp', () => {
    const map = createTestMap();
    const oldUpdatedAt = map.updatedAt;
    const json = JSON.stringify(map);
    const before = Date.now();
    const imported = importFromJSON(json);
    const after = Date.now();
    const importedTime = new Date(imported.updatedAt).getTime();
    expect(importedTime).toBeGreaterThanOrEqual(before);
    expect(importedTime).toBeLessThanOrEqual(after);
  });
});

describe('exportToJSON', () => {
  it('triggers file download', () => {
    const map = createTestMap();
    exportToJSON(map);
    expect(mockClick).toHaveBeenCalledTimes(1);
    expect(mockCreateObjectURL).toHaveBeenCalledTimes(1);
    expect(mockRevokeObjectURL).toHaveBeenCalledTimes(1);
  });
});

describe('exportToMarkdown', () => {
  it('triggers file download', () => {
    const map = createTestMap();
    exportToMarkdown(map);
    expect(mockClick).toHaveBeenCalledTimes(1);
  });

  it('handles empty map gracefully', () => {
    const emptyMap: MindMap = {
      id: 'test',
      name: 'Empty',
      nodes: [],
      edges: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      theme: 'ocean',
    };
    expect(() => exportToMarkdown(emptyMap)).not.toThrow();
  });
});

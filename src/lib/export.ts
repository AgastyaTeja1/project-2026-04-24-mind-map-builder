import type { MindMap, MindMapNode } from '@/types';
import { getRootNode } from './mindmap';

export async function exportToPNG(elementId: string, filename: string = 'mind-map'): Promise<void> {
  const { default: html2canvas } = await import('html2canvas');
  const element = document.getElementById(elementId);
  if (!element) throw new Error('Canvas element not found');

  const canvas = await html2canvas(element, {
    backgroundColor: null,
    scale: 2,
    useCORS: true,
    logging: false,
  });

  const link = document.createElement('a');
  link.download = `${filename}.png`;
  link.href = canvas.toDataURL('image/png');
  link.click();
}

export function exportToJSON(map: MindMap): void {
  const json = JSON.stringify(map, null, 2);
  const blob = new Blob([json], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.download = `${map.name.toLowerCase().replace(/\s+/g, '-')}.json`;
  link.href = url;
  link.click();
  URL.revokeObjectURL(url);
}

export function importFromJSON(jsonString: string): MindMap {
  let data: MindMap;
  try {
    data = JSON.parse(jsonString) as MindMap;
  } catch {
    throw new Error('Failed to parse mind map JSON');
  }
  if (!data.id || !data.nodes || !data.edges) {
    throw new Error('Invalid mind map format');
  }
  return {
    ...data,
    updatedAt: new Date().toISOString(),
  };
}

export function exportToMarkdown(map: MindMap): void {
  const root = getRootNode(map);
  if (!root) return;

  const lines: string[] = [`# ${root.data.label}\n`];

  function buildMarkdown(nodeId: string, depth: number): void {
    const children = map.edges
      .filter((e) => e.source === nodeId)
      .map((e) => map.nodes.find((n) => n.id === e.target))
      .filter((n): n is MindMapNode => n !== undefined);

    children.forEach((child) => {
      const indent = '  '.repeat(depth);
      const emoji = child.data.emoji ? `${child.data.emoji} ` : '';
      lines.push(`${indent}- ${emoji}${child.data.label}`);
      if (child.data.notes) {
        lines.push(`${indent}  > ${child.data.notes}`);
      }
      buildMarkdown(child.id, depth + 1);
    });
  }

  if (root.data.notes) {
    lines.push(`> ${root.data.notes}\n`);
  }

  buildMarkdown(root.id, 0);

  const markdown = lines.join('\n');
  const blob = new Blob([markdown], { type: 'text/markdown' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.download = `${map.name.toLowerCase().replace(/\s+/g, '-')}.md`;
  link.href = url;
  link.click();
  URL.revokeObjectURL(url);
}

export function copyMarkdownToClipboard(map: MindMap): Promise<void> {
  const root = getRootNode(map);
  if (!root) return Promise.resolve();

  const lines: string[] = [`# ${root.data.label}\n`];

  function buildMarkdown(nodeId: string, depth: number): void {
    const children = map.edges
      .filter((e) => e.source === nodeId)
      .map((e) => map.nodes.find((n) => n.id === e.target))
      .filter((n): n is MindMapNode => n !== undefined);

    children.forEach((child) => {
      const indent = '  '.repeat(depth);
      const emoji = child.data.emoji ? `${child.data.emoji} ` : '';
      lines.push(`${indent}- ${emoji}${child.data.label}`);
      buildMarkdown(child.id, depth + 1);
    });
  }

  buildMarkdown(root.id, 0);
  return navigator.clipboard.writeText(lines.join('\n'));
}

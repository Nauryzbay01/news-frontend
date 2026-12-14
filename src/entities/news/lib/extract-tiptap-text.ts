import type { TipTapContent } from '@/entities/news/model/types';

type TipTapNode = {
  type?: string;
  text?: string;
  content?: TipTapNode[];
};

function walk(nodes: TipTapNode[] | undefined, lines: string[]): void {
  if (!nodes) return;

  for (const node of nodes) {
    if (node.type === 'text' && node.text) {
      lines.push(node.text);
    }
    if (node.content) {
      walk(node.content, lines);
    }
    if (node.type === 'paragraph' || node.type === 'heading') {
      lines.push('\n');
    }
  }
}

export function extractTipTapPlainText(content: TipTapContent): string {
  if (typeof content === 'string') return content;

  if (Array.isArray(content)) {
    const lines: string[] = [];
    walk(content as TipTapNode[], lines);
    return lines.join('').replace(/\n{3,}/g, '\n\n').trim();
  }

  if (content && typeof content === 'object') {
    const doc = content as TipTapNode;
    const lines: string[] = [];
    walk(doc.content, lines);
    return lines.join('').replace(/\n{3,}/g, '\n\n').trim();
  }

  return '';
}
import type { FootnoteDefinition, PhrasingContent, Root } from 'mdast';
import remarkGfm from 'remark-gfm';
import remarkParse from 'remark-parse';
import { unified } from 'unified';
import type { Block, Inline } from './types.ts';

const parser = unified().use(remarkParse).use(remarkGfm);

export type ParsedBody = {
  root: Root;
  definitions: Map<string, FootnoteDefinition>;
  /** The definitions as written, so that a translation can reuse them. */
  definitionSource: string;
};

/**
 * Markdown only treats [^id] as a reference when the same file defines it.
 * A translation does not repeat the list, so the English list is passed in and added at the end.
 */
export const parseBody = (markdown: string, inherited = ''): ParsedBody => {
  const text = `${markdown}\n\n${inherited}`;
  const root = parser.parse(text);
  const definitions = new Map<string, FootnoteDefinition>();
  const source: string[] = [];
  for (const node of root.children) {
    // The file's own entry comes first and wins over an inherited one.
    if (node.type !== 'footnoteDefinition' || definitions.has(node.identifier)) continue;
    definitions.set(node.identifier, node);
    source.push(text.slice(node.position?.start.offset, node.position?.end.offset));
  }
  return { root, definitions, definitionSource: source.join('\n') };
};

/** `umar-ibn-al-khattab.md` becomes the slug. Anything else is not a link to a story. */
const storySlug = (href: string) => /^(?:\.\/)?([a-z0-9-]+)\.md$/.exec(href)?.[1];

export type InlineContext = { ref: (id: string) => number; fail: (message: string) => void };

const inline = (nodes: PhrasingContent[], ctx: InlineContext): Inline[] =>
  nodes.flatMap((node): Inline[] => {
    switch (node.type) {
      case 'text':
        for (const [, id] of node.value.matchAll(/\[\^([^\]\s]+)\]/g))
          ctx.fail(`[^${id}] has no entry in the References list`);
        return [node.value.replace(/\s*\n\s*/g, ' ')];
      case 'emphasis':
        return [{ t: 'em', c: inline(node.children, ctx) }];
      case 'strong':
        return [{ t: 'strong', c: inline(node.children, ctx) }];
      case 'break':
        return [{ t: 'br' }];
      case 'footnoteReference':
        return [{ t: 'ref', n: ctx.ref(node.identifier) }];
      case 'link': {
        const c = inline(node.children, ctx);
        const slug = storySlug(node.url);
        if (slug) return [{ t: 'story', slug, c }];
        if (!/^https:\/\//.test(node.url))
          ctx.fail(`link "${node.url}" must be https or another story's .md file`);
        return [{ t: 'link', href: node.url, c }];
      }
      case 'html':
        ctx.fail(`HTML is not allowed (line ${node.position?.start.line})`);
        return [];
      default:
        ctx.fail(`"${node.type}" is not supported in a story (line ${node.position?.start.line})`);
        return [];
    }
  });

export const toBlocks = (root: Root, ctx: InlineContext): Block[] => {
  const blocks: Block[] = [];
  for (const node of root.children) {
    if (node.type === 'footnoteDefinition') continue;
    if (node.type === 'html') {
      if (!node.value.startsWith('<!--')) ctx.fail(`HTML is not allowed (line ${node.position?.start.line})`);
      continue;
    }
    if (node.type === 'paragraph') {
      blocks.push({ t: 'p', c: inline(node.children, ctx) });
      continue;
    }
    if (node.type === 'heading') {
      const c = inline(node.children, ctx);
      if (node.depth !== 2 && node.depth !== 3)
        ctx.fail(`use ## or ### for headings, not level ${node.depth}`);
      // The References heading only labels the list of definitions in the file. The page draws its own.
      else if (plainText(c).trim() !== 'References') blocks.push({ t: `h${node.depth}`, c });
      continue;
    }
    ctx.fail(`"${node.type}" is not supported in a story (line ${node.position?.start.line})`);
  }
  return blocks;
};

export const definitionToInline = (definition: FootnoteDefinition, ctx: InlineContext): Inline[] =>
  definition.children.flatMap((child) => {
    if (child.type === 'paragraph') return inline(child.children, ctx);
    ctx.fail(`reference "${definition.identifier}" must be a single paragraph`);
    return [];
  });

/** Text without markup or reference marks. Used for word counts and narration. */
export const plainText = (nodes: Inline[]): string =>
  nodes
    .map((node) => {
      if (typeof node === 'string') return node;
      if (node.t === 'br') return ' ';
      if (node.t === 'ref') return '';
      return plainText(node.c);
    })
    .join('');

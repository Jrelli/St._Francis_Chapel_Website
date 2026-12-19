/**
 * Parses an editable YAML data file and validates it with a Zod schema at build time.
 * A typo fails the build with a readable message naming the file and the bad field,
 * instead of publishing a half-empty page.
 */
import type { z } from 'astro/zod';
import { parse } from 'yaml';

export function parseYamlData<S extends z.ZodType>(
  raw: string,
  schema: S,
  file: string,
): z.infer<S> {
  const result = schema.safeParse(parse(raw));
  if (!result.success) {
    const problems = result.error.issues
      .map((i) => `  - ${i.path.join(' → ') || '(top level)'}: ${i.message}`)
      .join('\n');
    throw new Error(`${file} has a problem:\n${problems}`);
  }
  return result.data;
}

/** Splits text on blank lines into paragraphs (for multi-paragraph YAML answers). */
export const paragraphs = (text: string): string[] =>
  text
    .split(/\n\s*\n/)
    .map((p) => p.replace(/\s*\n\s*/g, ' ').trim())
    .filter(Boolean);

export type TextSegment = { text: string; href?: string };

/**
 * Splits a paragraph on `[text](/path)` into plain text and links, so editors can link to
 * other pages of this site from YAML. Only site-relative paths (starting with one `/`) become
 * links; anything else stays as literal text. Templates render the segments as text and
 * `<a>` elements, never as HTML.
 */
export const linkSegments = (text: string): TextSegment[] => {
  const segments: TextSegment[] = [];
  const pattern = /\[([^\]]+)\]\((\/(?!\/)[^)\s]*)\)/g;
  let last = 0;
  for (const match of text.matchAll(pattern)) {
    const [whole, label = '', href = ''] = match;
    if (match.index > last) segments.push({ text: text.slice(last, match.index) });
    segments.push({ text: label, href });
    last = match.index + whole.length;
  }
  if (last < text.length) segments.push({ text: text.slice(last) });
  return segments;
};

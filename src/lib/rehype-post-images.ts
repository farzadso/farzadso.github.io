import { visit } from 'unist-util-visit';
import { imageSize } from 'image-size';
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

/**
 * Archived posts are plain markdown, so their images bypass Astro's image
 * pipeline. Measure each one on disk and stamp width, height and lazy loading
 * so the long posts stop reflowing as they load.
 */
export function rehypePostImages() {
  const cache = new Map<string, { width?: number; height?: number }>();

  return (tree: unknown) => {
    visit(tree as never, 'element', (node: any) => {
      if (node.tagName !== 'img') return;
      const src = node.properties?.src;
      if (typeof src !== 'string' || !src.startsWith('/')) return;

      if (!cache.has(src)) {
        try {
          cache.set(src, imageSize(readFileSync(join('public', src))));
        } catch {
          cache.set(src, {});
        }
      }

      const size = cache.get(src)!;
      if (size.width && size.height) {
        node.properties.width = size.width;
        node.properties.height = size.height;
      }
      node.properties.loading = 'lazy';
      node.properties.decoding = 'async';
    });
  };
}

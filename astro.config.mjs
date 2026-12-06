// @ts-check
import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import { unified } from '@astrojs/markdown-remark';
import remarkMath from 'remark-math';
import remarkDirective from 'remark-directive';
import rehypeKatex from 'rehype-katex';

import remarkScholarly from './src/plugins/remark-scholarly.mjs';
import rehypeSidenotes from './src/plugins/rehype-sidenotes.mjs';
import { SITE } from './src/site.config.mjs';

export default defineConfig({
  site: SITE.url,
  integrations: [mdx()],
  markdown: {
    // Astro 7 defaults to its native "Sätteri" engine; the remark/rehype
    // pipeline is what remark-math / rehype-katex plug into.
    processor: unified({
      remarkPlugins: [remarkMath, remarkDirective, remarkScholarly],
      rehypePlugins: [
        [rehypeKatex, { strict: 'ignore', throwOnError: false, trust: false }],
        rehypeSidenotes,
      ],
      remarkRehype: {
        footnoteLabel: 'Notes',
        footnoteBackLabel: (i) => `Back to reference ${i + 1}`,
      },
    }),
    shikiConfig: {
      themes: { light: 'github-light', dark: 'github-dark-dimmed' },
      defaultColor: false,
      wrap: false,
    },
  },
});

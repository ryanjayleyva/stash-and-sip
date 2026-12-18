import { link_check } from '@mdsvex/plugin-link-check'
import { page_data } from '@mdsvex/plugin-page-data'
import { numbering } from '@mdsvex/plugin-numbering'
import { citations } from '@mdsvex/plugin-citations'
import { references } from '@mdsvex/plugin-references'
import { external_links } from '@mdsvex/plugin-external-links'
import { toc } from '@mdsvex/plugin-toc'
// import { anchors } from '@mdsvex/plugin-anchors'
import { figures } from '@mdsvex/plugin-figures'
import { embeds } from '@mdsvex/plugin-embeds'
import { diagram } from '@mdsvex/plugin-diagram'
import { code_blocks } from '@mdsvex/plugin-code-blocks'
import { tabs } from '@mdsvex/plugin-tabs'
import { steps } from '@mdsvex/plugin-steps'
import { elements } from '@mdsvex/plugin-elements'
import { callouts } from '@mdsvex/plugin-callouts'
import { mdsvex } from 'mdsvex'
import { lua } from './src/lib/highlight-lua.ts'
import { defineConfig } from 'vitest/config'
import { playwright } from '@vitest/browser-playwright'
import adapter from '@sveltejs/adapter-static'
import { sveltekit } from '@sveltejs/kit/vite'
import { enhancedImages } from '@sveltejs/enhanced-img'

export default defineConfig({
  plugins: [
    mdsvex({
      extensions: ['.md'],
      components: './src/lib/components/markdown.ts',
      // twinkleplop has no Lua grammar, so use the local tokenizer.
      highlight: { languages: { lua } },
      heading_ids: true,
      unwrap_images: true,
      plugins: [
        callouts(),
        elements(),
        steps(),
        tabs(),
        code_blocks(),
        diagram(),
        embeds(),
        figures(),
        toc(),
        external_links(),
        references(),
        citations(),
        numbering(),
        page_data(),
        link_check(),
      ],
    }),

    enhancedImages(),
    sveltekit({
      extensions: ['.svelte', '.md'],
      compilerOptions: {
        // Force runes mode for the project, except for libraries. Can be removed in svelte 6.
        runes: ({ filename }) =>
          filename.split(/[/\\]/).includes('node_modules') ? undefined : true,
      },
      // Output sits under /notes so Cloudflare's asset lookup matches the base path.
      adapter: adapter({
        pages: 'build/notes',
        assets: 'build/notes',
        fallback: '404.html',
      }),
      paths: { base: '/notes' },
    }),
  ],
  test: {
    expect: { requireAssertions: true },
    projects: [
      {
        extends: './vite.config.ts',
        test: {
          name: 'client',
          browser: {
            enabled: true,
            provider: playwright(),
            instances: [{ browser: 'chromium', headless: true }],
          },
          include: ['tests/**/*.svelte.test.ts'],
        },
      },

      {
        extends: './vite.config.ts',
        test: {
          name: 'server',
          environment: 'node',
          include: ['tests/**/*.test.ts'],
          exclude: ['tests/**/*.svelte.test.ts'],
        },
      },
    ],
  },
  server: {
    port: 3000,
  },
})

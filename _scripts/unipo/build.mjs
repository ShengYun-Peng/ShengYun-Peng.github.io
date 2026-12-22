import { readFileSync, readdirSync } from 'node:fs';
import { resolve } from 'node:path';
import { build, loadConfigFromFile } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';

const { config } = await loadConfigFromFile({ command: 'build', mode: 'production' });

// Compile just the interactive view without SvelteKit routing or copies of the
// training logs. Keep the original styles and include only WOFF2 font sources.
await build({
  configFile: false,
  publicDir: false,
  // Preserve whitespace in Svelte's character sets as escaped strings.
  esbuild: { supported: { 'template-literal': false } },
  resolve: { alias: { $lib: resolve('src/lib'), '$app/paths': resolve('paths.js') } },
  css: config.css,
  plugins: [
    svelte(),
    {
      name: 'unipo-embed',
      load(id) {
        if (id.endsWith('/katex/dist/katex.min.css')) {
          return readFileSync(id, 'utf8').replace(/,url\(fonts\/[^}]+/g, '');
        }
      },
      generateBundle(_, bundle) {
        const deps = new Set();
        for (const file of Object.values(bundle)) {
          if (file.type !== 'chunk') continue;
          for (const id of Object.keys(file.modules)) {
            const name = id.match(/\/node_modules\/((?:@[^/]+\/)?[^/]+)\//)?.[1];
            if (name) deps.add(name);
          }
        }
        const notices = [...deps].sort().map(name => {
          const dir = resolve('node_modules', name);
          const pkg = JSON.parse(readFileSync(resolve(dir, 'package.json')));
          const license = readdirSync(dir).find(f => /^license(\.|$)/i.test(f));
          const text = license ? readFileSync(resolve(dir, license), 'utf8') : pkg.license;
          return `${name} ${pkg.version}\n${text.trim()}`;
        });
        this.emitFile({ type: 'asset', fileName: 'NOTICES.txt', source: notices.join('\n\n') + '\n' });
      }
    }
  ],
  build: {
    assetsInlineLimit: 50000,
    rollupOptions: {
      input: 'explorer.js',
      output: {
        entryFileNames: 'explorer.js',
        assetFileNames: 'explorer[extname]',
        banner: '/*! UniPO https://github.com/poloclub/unipo | see NOTICES.txt */'
      }
    }
  }
});

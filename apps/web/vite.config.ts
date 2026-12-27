import { join } from 'node:path';
import { buildContent, ContentError, paths } from '@siyar/content';
import react from '@vitejs/plugin-react';
import { defineConfig, type Plugin } from 'vite';

/** During development, converts contents/ again whenever a story or a recording changes. */
const watchContents = (): Plugin => ({
  name: 'siyar-watch-contents',
  apply: 'serve',
  configureServer(server) {
    server.watcher.add(paths.contents);
    let timer: NodeJS.Timeout | undefined;
    const rebuild = (_event: string, file: string) => {
      if (!file.startsWith(paths.contents)) return;
      clearTimeout(timer);
      timer = setTimeout(() => {
        try {
          buildContent();
          server.config.logger.info('contents/ converted', { timestamp: true });
          server.ws.send({ type: 'full-reload' });
        } catch (error) {
          if (!(error instanceof ContentError)) throw error;
          server.config.logger.error(error.message, { timestamp: true });
        }
      }, 100);
    };
    server.watcher.on('all', rebuild);
  },
});

export default defineConfig(({ mode }) => ({
  root: import.meta.dirname,
  base: mode === 'standalone' ? './' : '/',
  // Recordings, copied there by the content build.
  publicDir: paths.public,
  plugins: [react(), watchContents()],
  build: { outDir: join(paths.root, 'dist/web'), emptyOutDir: true, assetsInlineLimit: 0 },
  server: { fs: { allow: [paths.root] } },
}));

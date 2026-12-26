/**
 * Runs Vite via its JavaScript API with `configFile: false` so esbuild does not
 * walk parent directories up to a drive root when loading `vite.config.js`.
 */
import { build, createServer, preview } from 'vite';
import config from '../vite.config.js';

const mode = process.argv[2] || 'dev';
const noOpen = process.argv.includes('--no-open');

if (mode === 'build') {
  await build({ ...config, configFile: false });
} else if (mode === 'preview') {
  const server = await preview({ ...config, configFile: false });
  server.printUrls();
  server.bindCLIShortcuts({ print: true });
} else {
  const server = await createServer({
    ...config,
    configFile: false,
    server: { ...config.server, port: 3000, open: !noOpen },
  });
  await server.listen();
  server.printUrls();
  server.bindCLIShortcuts({ print: true });
}

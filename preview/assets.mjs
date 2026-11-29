import { watch } from 'node:fs';
import { mkdir, writeFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { build } from 'esbuild';
import { compileAsync } from 'sass';

const projectRoot = resolve(import.meta.dirname, '..');
const stylesDirectory = resolve(projectRoot, 'src/styles');
const scriptsDirectory = resolve(projectRoot, 'src/scripts');
const outputDirectory = resolve(projectRoot, 'docs');

async function buildStyles() {
  const { css } = await compileAsync(resolve(stylesDirectory, 'main.scss'), {
    loadPaths: [resolve(projectRoot, 'node_modules')],
    quietDeps: true,
    sourceMap: false,
    style: 'compressed',
  });

  await writeFile(resolve(outputDirectory, 'marvelmx20yrs.min.css'), css);
}

async function buildScripts() {
  await build({
    entryPoints: [resolve(scriptsDirectory, 'main.ts')],
    outfile: resolve(outputDirectory, 'marvelmx20yrs.min.js'),
    bundle: true,
    minify: true,
    sourcemap: false,
    legalComments: 'inline',
    target: 'es2022',
  });
}

function watchSources(directory, compile, assetName) {
  let pending = Promise.resolve();

  const watcher = watch(directory, { recursive: true }, () => {
    pending = pending.then(async () => {
      await compile();
      console.log(`Recompilado ${assetName}`);
    }).catch(console.error);
  });

  watcher.on('error', console.error);
}

await mkdir(outputDirectory, { recursive: true });
await Promise.all([buildStyles(), buildScripts()]);

if (process.argv.includes('--watch')) {
  watchSources(stylesDirectory, buildStyles, 'CSS');
  watchSources(scriptsDirectory, buildScripts, 'JS');
  await import('./server.mjs');
}

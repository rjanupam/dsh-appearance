/**
 * Checks the Client half against the installed DSH bundle:
 *
 * 1. every `--dsw-*` token the plugin overrides exists in the token sheet of the
 *    installed `@deepseek-ai/dsh-client-ui-theme`;
 * 2. the palette keeps its WCAG contrast margins (`test/contrast.mjs`).
 *
 * The archive path defaults to the 0.2.2-rc.1 desktop install. Override it with
 * DSH_ASAR (and DSH_ASAR_TOOL for the extractor) on another machine or version;
 * when the bundle cannot be read the token check is skipped, not failed.
 */
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const archive =
  process.env.DSH_ASAR ||
  'C:/Users/USER/scoop/apps/deepseek-harness-pre/0.2.2-rc.1/resources/app.asar';
const extractor =
  process.env.DSH_ASAR_TOOL ||
  'C:/Users/USER/Documents/deepseek-harness/default-workspace/tools/dsh-asar.mjs';

const client = fs.readFileSync(path.join(root, 'client.js'), 'utf8');
const names = [...new Set([...client.matchAll(/'(--dsw-[a-z0-9-]+)'/g)].map(match => match[1]))];

let problems = 0;
if (fs.existsSync(archive) && fs.existsSync(extractor)) {
  const sheet = spawnSync(process.execPath, [
    extractor,
    archive,
    'cat',
    'dsh/node_modules/@deepseek-ai/dsh-client-ui-theme/lib/client.js',
  ], { encoding: 'utf8' });
  if (sheet.status !== 0) {
    console.error(sheet.stderr || sheet.stdout);
    problems += 1;
  } else {
    const missing = names.filter(name => !sheet.stdout.includes(name));
    console.log(`Token names checked: ${names.length}`);
    if (missing.length) {
      console.error('Missing tokens:', missing.join(', '));
      problems += missing.length;
    } else {
      console.log('All token names exist in the installed theme bundle.');
    }
  }
} else {
  console.log(`Skipping token-name check: no DSH bundle at ${archive}`);
}

const contrast = spawnSync(process.execPath, [path.join(root, 'test/contrast.mjs')], { encoding: 'utf8' });
process.stdout.write(contrast.stdout);
if (contrast.status !== 0) {
  process.stderr.write(contrast.stderr);
  problems += 1;
}

process.exitCode = problems ? 1 : 0;

import {readFileSync} from 'node:fs';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {transform} from 'sucrase';

const AUI_STUB = new URL('./aui-stub.mjs', import.meta.url);

export async function resolve(specifier, context, nextResolve) {
  if (process.env.WIKI_AI_STUB_AUI === '1' && specifier === '@assistant-ui/react') {
    return {url: pathToFileURL(fileURLToPath(AUI_STUB)).href, shortCircuit: true};
  }
  if (specifier === 'prism-react-renderer/themes/github' || specifier === 'prism-react-renderer/themes/dracula') {
    return nextResolve(`${specifier}/index.js`, context);
  }
  return nextResolve(specifier, context);
}

export async function load(url, context, nextLoad) {
  if (url.endsWith('.css')) {
    return {
      format: 'module',
      source: 'export default new Proxy({}, { get: (_target, key) => String(key) });',
      shortCircuit: true,
    };
  }
  if (!url.endsWith('.jsx')) {
    return nextLoad(url, context);
  }
  const source = readFileSync(fileURLToPath(url), 'utf8');
  const transformed = transform(source, {
    transforms: ['jsx'],
    production: true,
    jsxRuntime: 'automatic',
  }).code;
  return {
    format: 'module',
    source: transformed,
    shortCircuit: true,
  };
}

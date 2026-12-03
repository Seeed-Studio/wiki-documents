const fs = require('node:fs/promises');
const path = require('node:path');
const {getBundles} = require('react-loadable-ssr-addon-v5-slorber');
const {simpleHash} = require('@docusaurus/utils');
const {matchRoutes} = require('react-router-config');

// Docusaurus route module names can be nested (for example, __context.plugin).
function moduleNames(group) {
  return typeof group === 'string' ? [group] : Object.values(group).flatMap(moduleNames);
}

module.exports = function roboticsHomepagePreload() {
  return {
    name: 'robotics-homepage-preload',
    async postBuild({baseUrl, routes, generatedFilesDir, outDir}) {
      const pathname = baseUrl + 'robotics_page/';
      const [chunks, manifest] = await Promise.all(
        ['routesChunkNames.json', 'client-manifest.json'].map(async (name) =>
          JSON.parse(await fs.readFile(path.join(generatedFilesDir, name), 'utf8')),
        ),
      );

      // Hydration waits for every matched parent as well as the homepage MDX.
      // A single missing layout chunk costs another round trip on a cold visit.
      const modules = [];
      for (const {route} of matchRoutes(routes, pathname)) {
        const group = Object.entries(chunks).find(([key, value]) =>
          key.slice(0, key.lastIndexOf('-')) === route.path &&
          value.__comp === simpleHash(route.component, 8),
        )?.[1];
        if (group) modules.push(...moduleNames(group));
      }

      const scripts = getBundles(manifest, modules).js || [];
      const file = path.join(outDir, 'robotics_page', 'index.html');
      const [html, nativeInteraction] = await Promise.all([
        fs.readFile(file, 'utf8'),
        fs.readFile(path.join(__dirname, 'native-carousel.js'), 'utf8'),
      ]);
      const links = scripts
        .filter(({publicPath}) => !html.includes(publicPath))
        .map(({publicPath}) => `<link rel="preload" as="script" href="${publicPath}">`)
        .join('');
      // The HTML minifier can omit the closing head tag.
      await fs.writeFile(file, html.replace(/<\/head>|<body\b/i, (tag) => links + `<script>${nativeInteraction}</script>` + tag));
    },
  };
};

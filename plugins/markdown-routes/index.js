'use strict';

const fs = require('fs');
const path = require('path');
const { extractPageMarkdownFromHtml } = require('./htmlToMarkdown');
const {
  buildSiteFileUrl,
  normalizePermalink,
  generateLlmsIndexes,
} = require('./llmsIndex');

// Docusaurus HTML minifier strips quotes around boolean-like attribute values.
const ARTICLE_MARKDOWN_ROUTE_RE =
  /<article\b[^>]*\bdata-markdown-route=(?:"true"|'true'|true)(?=[\s>])/i;

function trimRoutePath(routePath) {
  return String(routePath || '')
    .split('?')[0]
    .split('#')[0]
    .replace(/^\/+/, '')
    .replace(/\/+$/, '');
}

function stripBaseUrl(routePath, baseUrl) {
  const trimmed = trimRoutePath(routePath);
  const base = trimRoutePath(baseUrl);
  if (!base) {
    return trimmed;
  }
  if (trimmed === base) {
    return '';
  }
  if (trimmed.startsWith(`${base}/`)) {
    return trimmed.slice(base.length + 1);
  }
  return trimmed;
}

function getHtmlOutputPath(outDir, routePath, baseUrl) {
  const trimmed = stripBaseUrl(routePath, baseUrl);
  if (!trimmed) {
    return path.join(outDir, 'index.html');
  }
  const nestedPath = path.join(outDir, trimmed, 'index.html');
  if (fs.existsSync(nestedPath)) {
    return nestedPath;
  }
  const flatPath = path.join(outDir, `${trimmed}.html`);
  if (fs.existsSync(flatPath)) {
    return flatPath;
  }
  if (path.extname(trimmed)) {
    const directPath = path.join(outDir, trimmed);
    if (fs.existsSync(directPath) && fs.statSync(directPath).isFile()) {
      return directPath;
    }
  }
  return nestedPath;
}

function getMarkdownOutputPath(outDir, routePath, baseUrl) {
  const trimmed = stripBaseUrl(routePath, baseUrl);
  if (!trimmed) {
    return path.join(outDir, 'index.md');
  }
  if (/\.html?$/i.test(trimmed)) {
    return path.join(outDir, trimmed.replace(/\.html?$/i, '.md'));
  }
  return path.join(outDir, `${trimmed}.md`);
}

function getPageUrl(siteConfig, routePath) {
  const baseUrl = siteConfig.baseUrl || '/';
  const relative = stripBaseUrl(routePath || '/', baseUrl);
  const parts = [baseUrl, relative]
    .map((part) => trimRoutePath(part))
    .filter(Boolean);
  let pagePath = parts.length > 0 ? `/${parts.join('/')}` : '/';
  if (siteConfig.trailingSlash === true && pagePath !== '/' && !/\.html?$/i.test(pagePath)) {
    pagePath = `${pagePath}/`;
  }
  if (!siteConfig.url) {
    return pagePath;
  }
  return new URL(pagePath, siteConfig.url).toString();
}

function getRoutePathFromHtmlPath(outDir, htmlPath) {
  const relativePath = path.relative(outDir, htmlPath);
  if (relativePath === 'index.html') {
    return '/';
  }
  if (path.basename(relativePath) === 'index.html') {
    return `/${path.dirname(relativePath).split(path.sep).join('/')}`;
  }
  return `/${relativePath.split(path.sep).join('/')}`;
}

function getHtmlRoutePaths(outDir) {
  const routePaths = [];
  const visit = (directory) => {
    fs.readdirSync(directory, { withFileTypes: true }).forEach((entry) => {
      const entryPath = path.join(directory, entry.name);
      if (entry.isDirectory()) {
        visit(entryPath);
      } else if (entry.isFile() && entry.name.endsWith('.html')) {
        routePaths.push(getRoutePathFromHtmlPath(outDir, entryPath));
      }
    });
  };
  visit(outDir);
  return routePaths;
}

module.exports = function seeedMarkdownRoutesPlugin(context) {
  let loadedVersion = null;
  const configuredPrefixes = context?.siteConfig?.customFields?.markdownRouteSourcePrefixes;
  const isEnabled = Array.isArray(configuredPrefixes) && configuredPrefixes.length > 0;
  const llmsUrl = buildSiteFileUrl(
    context?.siteConfig?.url,
    context?.siteConfig?.baseUrl,
    'llms.txt',
  );

  return {
    name: 'seeed-markdown-routes',

    injectHtmlTags() {
      if (!isEnabled) {
        return {};
      }
      return {
        headTags: [
          {
            tagName: 'link',
            attributes: {
              rel: 'llms-txt',
              href: llmsUrl,
            },
          },
        ],
      };
    },

    allContentLoaded({ allContent }) {
      const docsPlugin = allContent?.['docusaurus-plugin-content-docs']?.default;
      loadedVersion = docsPlugin?.loadedVersions?.[0] || null;
    },

    postBuild({ siteConfig, routesPaths, outDir }) {
      const prefixes = siteConfig?.customFields?.markdownRouteSourcePrefixes;
      if (!Array.isArray(prefixes) || prefixes.length === 0) {
        return;
      }

      const startTime = Date.now();
      const enabledPermalinks = new Set();
      if (loadedVersion && Array.isArray(loadedVersion.docs)) {
        for (const doc of loadedVersion.docs) {
          if (
            doc &&
            doc.source &&
            doc.permalink &&
            prefixes.some((prefix) => doc.source.startsWith(prefix))
          ) {
            enabledPermalinks.add(normalizePermalink(doc.permalink));
          }
        }
      }
      const targets = Array.isArray(routesPaths)
        ? routesPaths
        : getHtmlRoutePaths(outDir);
      const generatedPaths = new Set();
      const emittedByPermalink = new Map();
      let emittedCount = 0;
      let totalBytes = 0;

      targets.forEach((routePath) => {
        if (
          enabledPermalinks.size > 0 &&
          !enabledPermalinks.has(normalizePermalink(routePath))
        ) {
          return;
        }

        const htmlPath = getHtmlOutputPath(outDir, routePath, siteConfig.baseUrl);
        if (!fs.existsSync(htmlPath) || !fs.statSync(htmlPath).isFile()) {
          return;
        }

        const markdownPath = getMarkdownOutputPath(outDir, routePath, siteConfig.baseUrl);
        if (generatedPaths.has(markdownPath)) {
          return;
        }

        const html = fs.readFileSync(htmlPath, 'utf8');
        if (!ARTICLE_MARKDOWN_ROUTE_RE.test(html)) {
          return;
        }

        const markdown = extractPageMarkdownFromHtml(
          html,
          getPageUrl(siteConfig, routePath),
          { requireDocContent: true },
        );
        if (!markdown.trim()) {
          return;
        }

        const output = `${markdown.trim()}\n`;
        fs.mkdirSync(path.dirname(markdownPath), { recursive: true });
        fs.writeFileSync(markdownPath, output, 'utf8');
        generatedPaths.add(markdownPath);
        emittedCount += 1;
        totalBytes += Buffer.byteLength(output, 'utf8');

        const mdRel = path.relative(outDir, markdownPath).split(path.sep).join('/');
        const mdUrl = buildSiteFileUrl(siteConfig.url, siteConfig.baseUrl, mdRel);
        emittedByPermalink.set(normalizePermalink(routePath), { markdownPath, mdUrl });
      });

      const elapsedMs = Date.now() - startTime;
      const totalKiB = (totalBytes / 1024).toFixed(1);
      console.log(
        `[markdown-routes] Emitted ${emittedCount} .md files (${totalKiB} KiB) in ${elapsedMs}ms`,
      );

      const llmsStats = generateLlmsIndexes({
        siteConfig,
        outDir,
        loadedVersion,
        emittedByPermalink,
      });
      if (llmsStats) {
        const parts = [
          llmsStats.xiaoCount > 0 ? `llms-xiao.txt (${llmsStats.xiaoCount})` : '',
          llmsStats.groveCount > 0 ? `llms-grove.txt (${llmsStats.groveCount})` : '',
          llmsStats.displaysCount > 0 ? `llms-displays.txt (${llmsStats.displaysCount})` : '',
          llmsStats.mcuSensorsCount > 0 ? `llms-mcu-sensors.txt (${llmsStats.mcuSensorsCount})` : '',
          llmsStats.jetsonCount > 0 ? `llms-jetson.txt (${llmsStats.jetsonCount})` : '',
        ].filter(Boolean);
        console.log(
          `[markdown-routes] Generated llms.txt (${(llmsStats.rootBytes / 1024).toFixed(1)} KiB) and ${parts.join(', ')} covering ${llmsStats.totalCount} docs`,
        );
      }
    },
  };
};

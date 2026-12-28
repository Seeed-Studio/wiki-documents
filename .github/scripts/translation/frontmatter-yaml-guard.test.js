'use strict';

const assert = require('node:assert/strict');
const { describe, it } = require('node:test');
const yaml = require('js-yaml');
const { protectTranslatedFrontMatter } = require('./frontmatter-yaml-guard');

const UTF8_BOM = '\uFEFF';

function hasBom(text) {
  return text.charCodeAt(0) === 0xFEFF;
}

function countBom(text) {
  let count = 0;
  for (let i = 0; i < text.length; i++) {
    if (text.charCodeAt(i) === 0xFEFF) count++;
  }
  return count;
}

function extractFrontMatter(markdown) {
  const source = hasBom(markdown) ? markdown.slice(1) : markdown;
  const match = source.match(/^---(?:\r\n|\n)([\s\S]*?)(?:\r\n|\n)---(?:\r\n|\n|$)/);
  assert.ok(match, 'expected YAML Front Matter');
  return match[1];
}

function parseFrontMatter(markdown) {
  return yaml.load(extractFrontMatter(markdown));
}

describe('protectTranslatedFrontMatter', () => {
  it('repairs an unquoted colon in description when the file has a UTF-8 BOM', () => {
    const input = `${UTF8_BOM}---
description: Guía rápida de tres pasos para realizar tu primera llamada a la API de reCamera Pro: inicia sesión, obtén un token y realiza una llamada a la API.
title: Tu primera llamada a la API
---
# Inicio rápido
`;

    const result = protectTranslatedFrontMatter(input);
    const parsed = parseFrontMatter(result.text);

    assert.equal(result.fixes, 1);
    assert.match(
      result.text,
      /^[\uFEFF]---\ndescription: "Guía rápida de tres pasos para realizar tu primera llamada a la API de reCamera Pro: inicia sesión, obtén un token y realiza una llamada a la API\."\n/
    );
    assert.equal(
      parsed.description,
      'Guía rápida de tres pasos para realizar tu primera llamada a la API de reCamera Pro: inicia sesión, obtén un token y realiza una llamada a la API.'
    );
    assert.equal(parsed.title, 'Tu primera llamada a la API');
    assert.equal(hasBom(result.text), true);
    assert.equal(countBom(result.text), 1);
    assert.match(result.text, /\ntitle: Tu primera llamada a la API\n/);
    assert.equal(result.text.endsWith('# Inicio rápido\n'), true);
  });

  it('repairs an unquoted colon in description when the file has no BOM', () => {
    const input = `---
description: Example description: additional text
title: Example
---
# Example
`;

    const result = protectTranslatedFrontMatter(input);
    const parsed = parseFrontMatter(result.text);

    assert.equal(result.fixes, 1);
    assert.equal(
      result.text,
      `---
description: "Example description: additional text"
title: Example
---
# Example
`
    );
    assert.equal(parsed.description, 'Example description: additional text');
    assert.equal(hasBom(result.text), false);
    assert.equal(countBom(result.text), 0);
  });

  it('quotes title when the title value contains a colon', () => {
    const input = `---
title: Example: Getting Started
description: Normal description
---
# Example
`;

    const result = protectTranslatedFrontMatter(input);
    const parsed = parseFrontMatter(result.text);

    assert.equal(result.fixes, 1);
    assert.match(result.text, /^---\ntitle: "Example: Getting Started"\n/);
    assert.match(result.text, /\ndescription: Normal description\n/);
    assert.equal(parsed.title, 'Example: Getting Started');
    assert.equal(parsed.description, 'Normal description');
  });

  it('leaves already quoted description and title unchanged', () => {
    const input = `---
description: "Example: additional text"
title: 'Example: title'
---
# Example
`;

    const result = protectTranslatedFrontMatter(input);
    const parsed = parseFrontMatter(result.text);

    assert.equal(result.fixes, 0);
    assert.equal(result.text, input);
    assert.equal(parsed.description, 'Example: additional text');
    assert.equal(parsed.title, 'Example: title');
  });

  it('leaves ordinary Front Matter without colons unchanged', () => {
    const input = `---
description: Normal description
title: Example
---
# Example
`;

    const result = protectTranslatedFrontMatter(input);
    const parsed = parseFrontMatter(result.text);

    assert.equal(result.fixes, 0);
    assert.equal(result.text, input);
    assert.equal(parsed.description, 'Normal description');
    assert.equal(parsed.title, 'Example');
  });

  it('returns Markdown without Front Matter unchanged', () => {
    const input = `# Example

This is a normal Markdown document.
`;

    const result = protectTranslatedFrontMatter(input);

    assert.equal(result.fixes, 0);
    assert.equal(result.text, input);
  });

  it('preserves BOM presence for both BOM and non-BOM documents that need repair', () => {
    const body = `---
description: Example description: additional text
title: Example
---
# Example
`;

    const withBom = protectTranslatedFrontMatter(UTF8_BOM + body);
    const withoutBom = protectTranslatedFrontMatter(body);

    assert.equal(withBom.fixes, 1);
    assert.equal(withoutBom.fixes, 1);
    assert.equal(hasBom(withBom.text), true);
    assert.equal(countBom(withBom.text), 1);
    assert.equal(hasBom(withoutBom.text), false);
    assert.equal(countBom(withoutBom.text), 0);
    assert.equal(withBom.text, UTF8_BOM + withoutBom.text);
  });

  it('throws when other YAML fields remain invalid after description repair', () => {
    const input = `---
description: Example description: additional text
keywords: [invalid
---
# Example
`;

    assert.throws(
      () => protectTranslatedFrontMatter(input),
      /翻译后的 Front Matter YAML 无效/
    );
  });

  it('repairs only description and title in a BOM document with other Front Matter fields', () => {
    const input = `${UTF8_BOM}---
description: Guía rápida de tres pasos: inicia sesión
title: Tu primera llamada a la API
keywords:
  - reCamera
  - reCamera Pro
slug: /recamera_pro_api_quick_start
url: https://wiki.seeedstudio.com/es/recamera_pro_api_quick_start/
last_update:
  date: 12/25/2026
  author: Sizhao zhou
---
# Inicio rápido
`;

    const result = protectTranslatedFrontMatter(input);
    const parsed = parseFrontMatter(result.text);

    assert.equal(result.fixes, 1);
    assert.equal(hasBom(result.text), true);
    assert.equal(countBom(result.text), 1);
    assert.match(
      result.text,
      /^[\uFEFF]---\ndescription: "Guía rápida de tres pasos: inicia sesión"\n/
    );
    assert.match(result.text, /\ntitle: Tu primera llamada a la API\n/);
    assert.match(result.text, /\nkeywords:\n  - reCamera\n  - reCamera Pro\n/);
    assert.match(result.text, /\nslug: \/recamera_pro_api_quick_start\n/);
    assert.match(
      result.text,
      /\nurl: https:\/\/wiki\.seeedstudio\.com\/es\/recamera_pro_api_quick_start\/\n/
    );
    assert.match(
      result.text,
      /\nlast_update:\n  date: 12\/25\/2026\n  author: Sizhao zhou\n/
    );
    assert.equal(parsed.description, 'Guía rápida de tres pasos: inicia sesión');
    assert.equal(parsed.title, 'Tu primera llamada a la API');
    assert.deepEqual(parsed.keywords, ['reCamera', 'reCamera Pro']);
    assert.equal(parsed.slug, '/recamera_pro_api_quick_start');
    assert.equal(parsed.url, 'https://wiki.seeedstudio.com/es/recamera_pro_api_quick_start/');
    assert.equal(parsed.last_update.date, '12/25/2026');
    assert.equal(parsed.last_update.author, 'Sizhao zhou');
    assert.equal(result.text.endsWith('# Inicio rápido\n'), true);
  });

  it('does not treat BOM Markdown without Front Matter as Front Matter', () => {
    const input = `${UTF8_BOM}# Example

This is a normal Markdown document.
`;

    const result = protectTranslatedFrontMatter(input);

    assert.equal(result.fixes, 0);
    assert.equal(result.text, input);
    assert.equal(countBom(result.text), 1);
  });

  it('repairs CRLF Front Matter with BOM and preserves original newlines', () => {
    const input = `${UTF8_BOM}---\r
description: Example description: additional text\r
title: Example\r
---\r
# Example\r
`;

    const result = protectTranslatedFrontMatter(input);
    const parsed = parseFrontMatter(result.text);

    assert.equal(result.fixes, 1);
    assert.equal(hasBom(result.text), true);
    assert.equal(countBom(result.text), 1);
    assert.equal(result.text.includes('\r\n'), true);
    assert.equal(result.text.includes('\n') && !result.text.replace(/\r\n/g, '').includes('\n'), true);
    assert.match(
      result.text,
      /^[\uFEFF]---\r\ndescription: "Example description: additional text"\r\n/
    );
    assert.equal(parsed.description, 'Example description: additional text');
    assert.equal(parsed.title, 'Example');
    assert.equal(result.text.endsWith('# Example\r\n'), true);
  });
});

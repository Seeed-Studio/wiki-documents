'use strict';

const yaml = require('js-yaml');

const UTF8_BOM = '\uFEFF';

/**
 * 修复翻译后 Front Matter 中未加引号的冒号。
 * 仅处理顶层 description / title，不修改正文及其他字段。
 * 识别 Front Matter 时跳过 UTF-8 BOM，输出时保留输入原有的 BOM。
 */
function protectTranslatedFrontMatter(content) {
  const text = String(content);
  const hasBom = text.charCodeAt(0) === 0xFEFF;
  const source = hasBom ? text.slice(1) : text;
  const match = source.match(/^---(\r\n|\n)([\s\S]*?)\1---(?=\1|$)/);

  if (!match) {
    return { text, fixes: 0 };
  }

  const newline = match[1];
  let fixes = 0;

  const fixedLines = match[2].split(newline).map(line => {
    const field = line.match(
      /^((?:description|title)[ \t]*:[ \t]*)(.*)$/
    );

    if (!field) return line;

    const prefix = field[1];
    const value = field[2];
    const trimmed = value.trimStart();

    // 空值、已加引号的值、多行 YAML 字符串不处理。
    if (
      !trimmed ||
      /^["'|>]/.test(trimmed) ||
      !/:(?:[ \t]|$)/.test(value)
    ) {
      return line;
    }

    fixes++;

    // JSON 字符串格式兼容 YAML 双引号字符串。
    // 自动处理值中的双引号、反斜杠等字符。
    return prefix + JSON.stringify(value);
  });

  const fixedYaml = fixedLines.join(newline);

  // 修复后验证整个 Front Matter，而不是只检查 description。
  try {
    yaml.load(fixedYaml);
  } catch (error) {
    throw new Error(
      `翻译后的 Front Matter YAML 无效: ${error.message}`
    );
  }

  const rebuilt = `---${newline}${fixedYaml}${newline}---${source.slice(match[0].length)}`;

  return {
    text: hasBom ? UTF8_BOM + rebuilt : rebuilt,
    fixes
  };
}

module.exports = { protectTranslatedFrontMatter };
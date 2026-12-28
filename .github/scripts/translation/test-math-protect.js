'use strict';

const assert = require('node:assert/strict');
const fs = require('fs');
const os = require('os');
const path = require('path');
const {
  isMathInterior,
  maskMath,
  restoreMath,
  verifyTokens,
  verifyRestored,
  resolveMathAttempt,
  glueAfterLines,
  findMathRaws,
} = require('./math-protect');
const { protectCurrencyPrices } = require('./markdown-currency');

const repoRoot = path.resolve(__dirname, '../../..');

function roundTrip(input) {
  const masked = maskMath(input);
  assert.equal(restoreMath(masked.text, masked.entries), input);
  return masked;
}

function translateOutside(masked, replacer) {
  let text = replacer(masked.text);
  const issues = verifyTokens(text, masked.entries);
  assert.deepEqual(issues, []);
  text = restoreMath(text, masked.entries);
  assert.deepEqual(verifyRestored(text, masked.entries), []);
  assert.equal((text.match(/__WIKI_MATH_[0-9a-f]+_\d+__/g) || []).length, 0);
  return text;
}

const recognized = ['x+y', 'a-b', 'a/b', '2x+3', 'x(y+z)', '3.14x', 'f(x)', '(x, y)', '[-1,1]', 'K, R, t', '1\'', 'HD', 'T>0', '0,1,2', 'x_{<i}', '0/0', '1/2', '3/4'];
for (const interior of recognized) {
  assert.equal(isMathInterior(interior), true, interior);
  const raw = `Use $${interior}$ today.`.replace('$$', '$');
  const fixed = `Use $${interior}$.`.replace(`$$`, '$');
  assert.deepEqual(findMathRaws(`See $${interior}$ now.`), [`$${interior}$`], interior);
  roundTrip(fixed);
}

assert.equal(isMathInterior('4.99/month'), false);
assert.equal(isMathInterior('4.99/月'), false);
assert.equal(isMathInterior('49.99/年'), false);
assert.equal(isMathInterior('4.99/2'), false);
assert.deepEqual(findMathRaws('Essence: some entries of that mapping become $0/0$ — undefined.'), ['$0/0$']);
assert.deepEqual(findMathRaws('|$4.99/月 或 $49.99/年| and $1/2$'), ['$1/2$']);
assert.equal(isMathInterior('HOME'), false);
assert.equal(isMathInterior('DISPLAY'), false);
assert.equal(isMathInterior('or'), false);
assert.equal(isMathInterior('to'), false);

const mixed = 'The device costs $20, and its output is calculated as $x^2$.';
assert.deepEqual(findMathRaws(mixed), ['$x^2$']);
const pricesAndMath = '|$4.99/月 或 $49.99/年|$x+y$ and $a/b$|$f(x)$';
assert.deepEqual(findMathRaws(pricesAndMath), ['$x+y$', '$a/b$', '$f(x)$']);
assert.deepEqual(findMathRaws('Check $DISPLAY, then compute $f(x)$.'), ['$f(x)$']);
assert.deepEqual(findMathRaws('export PATH="$HOME/bin:$PATH" and $2x+3$'), ['$2x+3$']);

const lingbot = 'an Euler update of $\\Delta s=0.1$ gives `0.6+0.1×(−0.8)=0.52`; integrating to 1 reaches 0.2.';
{
  const masked = roundTrip(lingbot);
  assert.equal(masked.text.includes('\\Delta s=0.1'), false);
  const translated = translateOutside(masked, (text) => text.replace('gives', 'da').replace('integrating', 'integrando'));
  assert.equal(translated.includes('$\\Delta s=0.1$'), true);
  assert.equal(translated.includes('da'), true);
  assert.equal(translated.includes('`0.6+0.1×(−0.8)=0.52`'), true);
}

const matrix = [
  '$$',
  '\\begin{pmatrix}',
  '1 & 0 \\\\',
  '0 & 1',
  '\\end{pmatrix}',
  '$$',
].join('\n');
{
  const masked = roundTrip(matrix);
  assert.equal(masked.text.includes('pmatrix'), false);
  assert.equal(masked.entries.length, 1);
  assert.equal(masked.entries[0].parts.length, 6);
  const translated = translateOutside(masked, (text) => `说明\n${text}\n结束`);
  assert.equal(translated.includes('\\begin{pmatrix}'), true);
  assert.equal(translated.includes('\\begin{pmatrix]'), false);
}

const sameLine = '$$T = \\begin{bmatrix}R & t \\\\0_{1 \\times 3} & 1\\end{bmatrix}$$';
assert.deepEqual(findMathRaws(sameLine), [sameLine]);
roundTrip(sameLine);

const multilineInline = [
  '$e(a)=W_3\\,\\mathrm{swish}\\left(',
  'W_2\\,\\mathrm{concat}(W_1a,\\phi)',
  '\\right)$',
].join('\n');
{
  const masked = roundTrip(multilineInline);
  assert.equal(masked.entries.length, 1);
  assert.equal(masked.entries[0].parts.length, 3);
  const glue = glueAfterLines(`intro\n${multilineInline}\nout`);
  assert.equal(glue.has(1), true);
  assert.equal(glue.has(2), true);
  assert.equal(glue.has(3), false);
}

const fenced = '```bash\nexport PATH="$HOME/bin:$PATH"\necho $DISPLAY\n```\nValue is $x+y$.';
{
  const masked = roundTrip(fenced);
  assert.equal(masked.text.includes('$HOME'), true);
  assert.equal(masked.text.includes('$x+y$'), false);
  assert.deepEqual(findMathRaws(fenced), ['$x+y$']);
}
roundTrip('Already escaped \\$4.99 and real $a-b$.');
assert.deepEqual(findMathRaws('Already escaped \\$4.99 and real $a-b$.'), ['$a-b$']);

const table = '| Item | $x^2 + 1$ | $4.99/月 或 $49.99/年 |';
{
  const masked = maskMath(table);
  assert.deepEqual(masked.entries.map((entry) => entry.raw), ['$x^2 + 1$']);
  const priced = protectCurrencyPrices(masked.text).text;
  const restored = restoreMath(priced, masked.entries);
  assert.equal(restored.includes('$x^2 + 1$'), true);
  assert.equal(restored.includes('\\$4.99/月'), true);
  assert.equal(restored.includes('\\$49.99/年'), true);
  assert.deepEqual(verifyRestored(restored, masked.entries), []);
}
assert.equal(protectCurrencyPrices('| Math | $4.99/month$ |').text, '| Math | $4.99/month$ |');
assert.deepEqual(findMathRaws('| Math | $4.99/month$ |'), []);

const codeWrapped = (token) => `result \`${token}\` stays`;
{
  const masked = maskMath('result $f(x)$ stays');
  const token = masked.entries[0].parts[0].id;
  const moved = codeWrapped(token);
  assert.deepEqual(verifyTokens(moved, masked.entries), []);
  const restored = restoreMath(moved, masked.entries);
  assert.notDeepEqual(verifyRestored(restored, masked.entries), []);
}

{
  const masked = maskMath('$x+y$');
  const token = masked.entries[0].parts[0].id;
  assert.notDeepEqual(verifyTokens(masked.text.replace(token, 'MISSING'), masked.entries), []);
  assert.notDeepEqual(verifyTokens(`${token}${token}`, masked.entries), []);
  assert.notDeepEqual(verifyTokens(masked.text.replace(token, `${token.slice(0, -4)}9__`), masked.entries), []);
  const tampered = restoreMath(masked.text, masked.entries).replace('$x+y$', '$x+z$');
  assert.notDeepEqual(verifyRestored(tampered, masked.entries), []);
}

{
  const original = 'Keep __WIKI_MATH_deadbeef_0__ and $x(y+z)$.';
  const masked = roundTrip(original);
  assert.equal(masked.text.includes('__WIKI_MATH_deadbeef_0__'), true);
  assert.equal(masked.entries[0].parts[0].id.includes('deadbeef'), false);
  assert.deepEqual(verifyTokens(masked.text, masked.entries), []);
  assert.deepEqual(verifyRestored(original, masked.entries), []);
}

assert.equal(resolveMathAttempt([], 1, 3), 'ok');
assert.equal(resolveMathAttempt([{ message: 'missing' }], 1, 3), 'retry');
assert.equal(resolveMathAttempt([{ message: 'missing' }], 2, 3), 'retry');
assert.equal(resolveMathAttempt([{ message: 'missing' }], 3, 3), 'abort');

{
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'math-protect-'));
  const target = path.join(dir, 'es.md');
  const original = 'At $x+y$, stop.';
  const masked = maskMath(original);
  const attempts = [
    () => 'no token',
    () => `${masked.entries[0].parts[0].id}${masked.entries[0].parts[0].id}`,
    () => 'still missing',
  ];
  let wrote = false;
  try {
    for (let attempt = 1; attempt <= 3; attempt++) {
      const modelText = attempts[attempt - 1]();
      let issues = verifyTokens(modelText, masked.entries);
      const restored = restoreMath(modelText, masked.entries);
      issues = issues.concat(verifyRestored(restored, masked.entries));
      const decision = resolveMathAttempt(issues, attempt, 3);
      if (decision === 'retry') continue;
      if (decision === 'abort') throw new Error('abort');
      fs.writeFileSync(target, restored);
      wrote = true;
      break;
    }
  } catch (error) {
    assert.equal(error.message, 'abort');
  }
  assert.equal(wrote, false);
  assert.equal(fs.existsSync(target), false);
}

process.env.TRANSLATION_API_KEY = process.env.TRANSLATION_API_KEY || 'test-key-not-used';
const { intelligentSplit, preprocessDocument, postprocessDocument, runMarkdownAttempts, persistResolvedTranslation } = require('./translate');
{
  const formula = ['$', 'x+y', '+', 'z', '$'].join('\n');
  const padding = `${'word '.repeat(80)}\n`.repeat(30);
  const doc = `${padding}${formula}\n${padding}`;
  const lines = doc.split('\n');
  const chunks = intelligentSplit(lines, 200);
  const located = chunks.map((chunk, index) => ({ index, lines: chunk.split('\n') }));
  const hit = located.find((chunk) => {
    const at = chunk.lines.indexOf('x+y');
    return at > 0 && chunk.lines[at - 1] === '$' && chunk.lines[at + 1] === '+' && chunk.lines[at + 2] === 'z' && chunk.lines[at + 3] === '$';
  });
  assert.ok(hit, 'multiline formula was split across chunks');
}
{
  const sample = 'At $x+y$, see\n\n$$\nx=1\n$$\n';
  const masked = maskMath(sample);
  const pre = preprocessDocument(masked.text, false);
  const post = postprocessDocument(pre.processed, pre.lineMetadata, pre.totalLines);
  const priced = protectCurrencyPrices(post).text;
  const restored = restoreMath(priced, masked.entries);
  assert.deepEqual(verifyTokens(priced, masked.entries), []);
  assert.equal(restored, sample);
  assert.deepEqual(verifyRestored(restored, masked.entries), []);
}

async function integrationTests() {
function modelMessage(content) {
  return { choices: [{ message: { content } }] };
}

{
  const codeLines = Array.from({ length: 40 }, (_, index) => `echo $KEEP${index}`);
  const lines = ['```bash', ...codeLines, '```', 'Then $x+y$.'];
  const chunks = intelligentSplit(lines, 100);
  assert.ok(chunks.length >= 2, 'long code block was not split');
  let carry = false;
  let splitBeforeClose = false;
  const outputs = [];
  for (let index = 0; index < chunks.length; index += 1) {
    const chunk = chunks[index];
    const firstLine = chunk.split('\n')[0].trim();
    if (carry && firstLine.startsWith('```')) {
      splitBeforeClose = true;
      const missed = maskMath(chunk);
      assert.equal(missed.entries.length, 0);
      assert.equal(missed.text.includes('$x+y$'), true);
    }
    const result = await runMarkdownAttempts({
      text: chunk,
      targetLang: 'es',
      maxRetries: 3,
      isChunk: true,
      chunkInfo: { index, total: chunks.length },
      startsInsideCodeBlock: carry,
      complete: async ({ processed, systemPrompt }) => {
        if (chunk.includes('echo $KEEP0')) {
          assert.equal(processed.includes('__WIKI_MATH_'), false);
          assert.equal(processed.includes('$KEEP0'), false);
          assert.equal(processed.includes('__CODE_LINE_PLH__'), true);
        }
        if (chunk.includes('$x+y$')) {
          assert.equal(processed.includes('$x+y$'), false);
          assert.match(processed, /__WIKI_MATH_[0-9a-f]+_\d+__/);
          assert.match(systemPrompt, /所有以 `__WIKI_MATH_` 开头的数学公式占位符必须逐字符保留，不得翻译、修改、删除、复制或移动到其他行/);
          return modelMessage(processed.replace('Then', 'Luego'));
        }
        return modelMessage(processed);
      },
    });
    outputs.push(result.text);
    carry = result.endsInsideCodeBlock;
  }
  const merged = outputs.join('\n');
  assert.equal(splitBeforeClose, true);
  assert.equal(carry, false);
  assert.equal(merged.includes('echo $KEEP0'), true);
  assert.equal(merged.includes('echo $KEEP39'), true);
  assert.equal(merged.includes('Luego $x+y$.'), true);
  assert.equal(merged.includes('__WIKI_MATH_'), false);
  assert.equal(merged.split('\n').filter((line) => line.trim().startsWith('```')).length, 2);
}

{
  let calls = 0;
  let sawMaskedPrompt = false;
  const result = await runMarkdownAttempts({
    text: 'At $x+y$, stop.',
    targetLang: 'es',
    maxRetries: 3,
    complete: async ({ processed }) => {
      calls += 1;
      sawMaskedPrompt = !processed.includes('$x+y$') && processed.includes('__WIKI_MATH_');
      return modelMessage(processed.replace('stop', 'parar'));
    },
  });
  assert.equal(calls, 1);
  assert.equal(sawMaskedPrompt, true);
  assert.equal(result.text, 'At $x+y$, parar.');
  assert.equal(result.text.includes('__WIKI_MATH_'), false);
}

{
  let calls = 0;
  await assert.rejects(
    () => runMarkdownAttempts({
      text: 'At $x+y$, stop.',
      targetLang: 'es',
      maxRetries: 3,
      complete: async () => {
        calls += 1;
        return modelMessage('broken placeholder');
      },
    }),
    /数学公式保护校验失败/,
  );
  assert.equal(calls, 3);
}

{
  const target = path.join(fs.mkdtempSync(path.join(os.tmpdir(), 'math-write-')), 'es.md');
  fs.writeFileSync(target, 'EXISTING TRANSLATION\n');
  const chunks = ['First $x+y$.', 'Second $a-b$.'];
  await assert.rejects(
    () => persistResolvedTranslation(target, async () => {
      const parts = [];
      for (let index = 0; index < chunks.length; index += 1) {
        parts.push(await runMarkdownAttempts({
          text: chunks[index],
          targetLang: 'es',
          maxRetries: 3,
          isChunk: true,
          chunkInfo: { index, total: chunks.length },
          complete: async ({ processed }) => (
            index === 1 ? modelMessage('broken placeholder') : modelMessage(processed)
          ),
        }));
      }
      return parts.map((part) => part.text).join('\n');
    }),
    /数学公式保护校验失败/,
  );
  assert.equal(fs.readFileSync(target, 'utf8'), 'EXISTING TRANSLATION\n');
}

{
  const first = await runMarkdownAttempts({
    text: 'First $x+y$.\n',
    targetLang: 'es',
    maxRetries: 3,
    isChunk: true,
    chunkInfo: { index: 0, total: 2 },
    complete: async ({ processed }) => modelMessage(processed),
  });
  const second = await runMarkdownAttempts({
    text: 'Second $a-b$.',
    targetLang: 'es',
    maxRetries: 3,
    isChunk: true,
    chunkInfo: { index: 1, total: 2 },
    complete: async ({ processed }) => modelMessage(processed),
  });
  const merged = first.text.endsWith('\n') ? first.text + second.text : `${first.text}\n${second.text}`;
  assert.equal(merged.includes('$x+y$'), true);
  assert.equal(merged.includes('$a-b$'), true);
  assert.equal(merged.includes('__WIKI_MATH_'), false);
}

{
  const { replaceFrontMatter } = require('./frontmatter-incremental');
  const body = 'Euler $\\Delta s=0.1` da `0.6$.\n';
  const updated = replaceFrontMatter(
    `---\ntitle: Old\n---\n${body}`,
    '---\ntitle: Nuevo\n---\n',
  );
  assert.equal(updated, `---\ntitle: Nuevo\n---\n${body}`);
}
}

integrationTests().then(() => {
  const translateSource = fs.readFileSync(path.join(__dirname, 'translate.js'), 'utf8');
  assert.match(translateSource, /if \(decision === 'abort'\)/);
  assert.match(translateSource, /maskMath\(text, \{ startsInsideCodeBlock \}\)/);
  assert.match(translateSource, /所有以 \\`__WIKI_MATH_\\` 开头的数学公式占位符必须逐字符保留，不得翻译、修改、删除、复制或移动到其他行/);
  assert.match(translateSource, /glueAfterLines/);
  assert.match(translateSource, /await persistResolvedTranslation\(targetPath, \(\) => translateDocumentChunks/);
  const persistAt = translateSource.indexOf('async function persistResolvedTranslation');
  const producerAt = translateSource.indexOf('const content = await producer();', persistAt);
  const writeAt = translateSource.indexOf('await fs.writeFile(targetPath, content', persistAt);
  assert.equal(producerAt > persistAt && writeAt > producerAt, true);
  assert.equal(translateSource.includes("require('./translate_openrouter"), false);

  let corpusFiles = 0;
  let corpusMath = 0;
  function walk(dir) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
      const full = path.join(dir, entry.name);
      if (entry.isDirectory()) walk(full);
      else if (/\.mdx?$/i.test(entry.name)) {
        const raw = fs.readFileSync(full, 'utf8').replace(/\r\n/g, '\n');
        const masked = maskMath(raw);
        assert.equal(restoreMath(masked.text, masked.entries), raw, full);
        corpusMath += masked.entries.length;
        corpusFiles++;
      }
    }
  }
  walk(path.join(repoRoot, 'sites/en/docs'));
  console.log(`Passed math protection tests. Corpus round-trip: ${corpusFiles} files, ${corpusMath} formulas.`);
}).catch((error) => {
  console.error(error);
  process.exit(1);
});

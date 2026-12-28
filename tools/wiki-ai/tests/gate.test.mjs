import assert from 'node:assert/strict';
import {describe, it} from 'node:test';
import {isWikiAiPocEnabled} from '../../../src/components/WikiAI/api/availability.mjs';

describe('Wiki AI dev gate', () => {
  it('requires the English dev flag, development mode, and a loopback host together', () => {
    assert.equal(
      isWikiAiPocEnabled({
        wikiAiPocEnabled: true,
        nodeEnv: 'development',
        hostname: 'localhost',
      }),
      true,
    );
    assert.equal(
      isWikiAiPocEnabled({
        wikiAiPocEnabled: true,
        nodeEnv: 'development',
        hostname: '127.0.0.1',
      }),
      true,
    );
    assert.equal(
      isWikiAiPocEnabled({
        wikiAiPocEnabled: true,
        nodeEnv: 'production',
        hostname: 'localhost',
      }),
      false,
    );
    assert.equal(
      isWikiAiPocEnabled({
        wikiAiPocEnabled: false,
        nodeEnv: 'development',
        hostname: 'localhost',
      }),
      false,
    );
    assert.equal(
      isWikiAiPocEnabled({
        wikiAiPocEnabled: true,
        nodeEnv: 'development',
        hostname: 'wiki.seeedstudio.com',
      }),
      false,
    );
  });
});

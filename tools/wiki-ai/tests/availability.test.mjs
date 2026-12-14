import assert from 'node:assert/strict';
import {describe, it} from 'node:test';
import {interpretRemoteAvailability, normalizeApiOrigin, resolveAvailability} from '../../../src/components/WikiAI/api/availability.mjs';

const localDev = {
  wikiAiPocEnabled: true,
  nodeEnv: 'development',
  hostname: 'localhost',
};

const closed = {enabled: false, state: 'closed', waitSeconds: 0, retryAfterSeconds: 0, supportEmailNotice: false};

function opened(supportEmailNotice = false, waitSeconds = 0) {
  return {enabled: true, state: 'open', waitSeconds, retryAfterSeconds: 0, supportEmailNotice};
}

describe('availability gate', () => {
  it('enables only the local English development switch', () => {
    assert.deepEqual(resolveAvailability(localDev), opened());
    assert.deepEqual(resolveAvailability({...localDev, hostname: '127.0.0.1'}), opened());
    assert.deepEqual(resolveAvailability({...localDev, wikiAiPocEnabled: false}), closed);
    assert.deepEqual(resolveAvailability({...localDev, nodeEnv: 'production'}), closed);
    assert.deepEqual(resolveAvailability({...localDev, hostname: 'wiki.seeedstudio.com'}), closed);
    assert.equal(normalizeApiOrigin('https://omega-agent.seeed.cc'), 'https://omega-agent.seeed.cc');
    assert.equal(normalizeApiOrigin('https://omega-agent.seeed.cc/chat'), '');
    assert.equal(normalizeApiOrigin('http://evil.example'), '');
    assert.equal(normalizeApiOrigin(''), '');
  });

  it('fails closed for a remote availability result and does not fetch', () => {
    const original = globalThis.fetch;
    let called = false;
    globalThis.fetch = () => {
      called = true;
      throw new Error('availability should not be requested');
    };
    try {
      assert.deepEqual(interpretRemoteAvailability({enabled: true}), opened());
      assert.deepEqual(interpretRemoteAvailability({enabled: true, supportEmailNotice: true}), opened(true));
      assert.deepEqual(interpretRemoteAvailability({enabled: true, supportEmailNotice: 'yes'}), opened());
      assert.deepEqual(interpretRemoteAvailability({enabled: false, supportEmailNotice: true}), closed);
      assert.deepEqual(interpretRemoteAvailability({enabled: false}), closed);
      assert.deepEqual(interpretRemoteAvailability(null), closed);
      assert.deepEqual(interpretRemoteAvailability(undefined), closed);
      assert.deepEqual(interpretRemoteAvailability({enabled: 'true'}), closed);
      assert.deepEqual(resolveAvailability({remoteRequested: true, remote: null}), closed);
      assert.deepEqual(resolveAvailability({remote: {enabled: false}}), closed);
      assert.equal(called, false);
    } finally {
      globalThis.fetch = original;
    }
  });

  it('keeps busy separate from closed', () => {
    assert.deepEqual(
      interpretRemoteAvailability({enabled: false, state: 'busy', waitSeconds: 120, retryAfterSeconds: 90}),
      {enabled: false, state: 'busy', waitSeconds: 120, retryAfterSeconds: 90, supportEmailNotice: false},
    );
    assert.deepEqual(
      interpretRemoteAvailability({enabled: true, state: 'open', waitSeconds: 8, supportEmailNotice: false}),
      opened(false, 8),
    );
    assert.deepEqual(interpretRemoteAvailability({enabled: false, state: 'closed'}), closed);
  });
});

import assert from 'node:assert/strict';
import {describe, it} from 'node:test';
import {interpretRemoteAvailability, normalizeApiOrigin, resolveAvailability} from '../../../src/components/WikiAI/api/availability.mjs';

const localDev = {
  wikiAiPocEnabled: true,
  nodeEnv: 'development',
  hostname: 'localhost',
};

describe('availability gate', () => {
  it('enables only the local English development switch', () => {
    assert.deepEqual(resolveAvailability(localDev), {enabled: true, supportEmailNotice: false});
    assert.deepEqual(resolveAvailability({...localDev, hostname: '127.0.0.1'}), {enabled: true, supportEmailNotice: false});
    assert.deepEqual(resolveAvailability({...localDev, wikiAiPocEnabled: false}), {enabled: false, supportEmailNotice: false});
    assert.deepEqual(resolveAvailability({...localDev, nodeEnv: 'production'}), {enabled: false, supportEmailNotice: false});
    assert.deepEqual(resolveAvailability({...localDev, hostname: 'wiki.seeedstudio.com'}), {
      enabled: false,
      supportEmailNotice: false,
    });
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
      assert.deepEqual(interpretRemoteAvailability({enabled: true}), {enabled: true, supportEmailNotice: false});
      assert.deepEqual(interpretRemoteAvailability({enabled: true, supportEmailNotice: true}), {
        enabled: true,
        supportEmailNotice: true,
      });
      assert.deepEqual(interpretRemoteAvailability({enabled: true, supportEmailNotice: 'yes'}), {
        enabled: true,
        supportEmailNotice: false,
      });
      assert.deepEqual(interpretRemoteAvailability({enabled: false, supportEmailNotice: true}), {
        enabled: false,
        supportEmailNotice: false,
      });
      assert.deepEqual(interpretRemoteAvailability({enabled: false}), {enabled: false, supportEmailNotice: false});
      assert.deepEqual(interpretRemoteAvailability(null), {enabled: false, supportEmailNotice: false});
      assert.deepEqual(interpretRemoteAvailability(undefined), {enabled: false, supportEmailNotice: false});
      assert.deepEqual(interpretRemoteAvailability({enabled: 'true'}), {enabled: false, supportEmailNotice: false});
      assert.deepEqual(resolveAvailability({remoteRequested: true, remote: null}), {
        enabled: false,
        supportEmailNotice: false,
      });
      assert.deepEqual(resolveAvailability({remote: {enabled: false}}), {enabled: false, supportEmailNotice: false});
      assert.equal(called, false);
    } finally {
      globalThis.fetch = original;
    }
  });
});

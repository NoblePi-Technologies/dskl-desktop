const { test } = require('node:test');
const assert = require('node:assert');
const { releaseName } = require('../src/version');

test('the release name carries the commit, so a crash leads back to it', () => {
  assert.strictEqual(releaseName('1.2.0', 'abcdef1234'), '1.2.0+abcdef1');
  assert.strictEqual(releaseName('1.2.0'), '1.2.0');
});

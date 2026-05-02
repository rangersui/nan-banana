'use strict';

const assert = require('node:assert/strict');
const banana = require('../index.js');
const pkg = require('../package.json');

(async () => {
  assert.equal(typeof banana, 'function');
  assert.equal(banana(), 'banana');
  assert.equal(banana(), ('b' + 'a' + + 'a' + 'a').toLowerCase());
  assert.equal(pkg.name, 'nan-banana');
  assert.deepEqual(pkg.dependencies || {}, {});

  const imported = await import('../index.js');
  assert.equal(imported.default(), 'banana');

  console.log('nan-banana: ripe');
})();


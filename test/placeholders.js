const assert = require('assert');
const fillPlaceholders = require('../lib/placeholders.js');

const label = '^XA^BCN,80,N,N,N^FD${sku}^FS^FO30,150^A0N,30,30^FD${sku}^FS^XZ';
assert.strictEqual(fillPlaceholders(label, {sku: 'A-123'}),
  '^XA^BCN,80,N,N,N^FDA-123^FS^FO30,150^A0N,30,30^FDA-123^FS^XZ');

// A field value is data, even when it looks like replacement syntax or another key.
assert.strictEqual(fillPlaceholders('${sku}', {sku: 'A$&B$$C'}), 'A$&B$$C');
assert.strictEqual(fillPlaceholders('${sku} ${bin}', {sku: '${bin}', bin: 'B9'}), '${bin} B9');
assert.strictEqual(fillPlaceholders('${count}/${count}/${flag}/${bin}', {count: 0, flag: false, bin: ''}),
  '0/0/false/');
assert.strictEqual(fillPlaceholders('${sku} {{zone}} ${bin}', {sku: 'A'}), 'A {{zone}} ${bin}');
assert.strictEqual(fillPlaceholders(label), label);

const assert = require("node:assert/strict");

function seconds(readMs) {
  return () => readMs() / 1000;
}

const values = [1250, 0, 500];
const read = seconds(() => values.shift());
assert.equal(read(), 1.25);
assert.equal(read(), 0);
assert.equal(read(), 0.5);

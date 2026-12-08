/** Chai-compatible wrappers around node:assert/strict. */
import nodeAssert from 'node:assert/strict';
import { isDeepStrictEqual } from 'node:util';
function isObject(value, message) {
  nodeAssert.equal(typeof value, 'object', message);
  nodeAssert.notEqual(value, null, message);
  nodeAssert.ok(!Array.isArray(value), message);
}

function include(haystack, needle, message) {
  if (typeof haystack === 'string') {
    nodeAssert.ok(haystack.includes(needle), message);
    return;
  }
  nodeAssert.ok(Array.isArray(haystack) && haystack.includes(needle), message);
}

function notInclude(haystack, needle, message) {
  if (typeof haystack === 'string') {
    nodeAssert.ok(!haystack.includes(needle), message);
    return;
  }
  nodeAssert.ok(Array.isArray(haystack) && !haystack.includes(needle), message);
}

function includeMembers(superset, subset, message) {
  for (const item of subset) {
    nodeAssert.ok(superset.includes(item), message);
  }
}

function includeDeepMembers(superset, subset, message) {
  for (const item of subset) {
    nodeAssert.ok(
      superset.some((candidate) => isDeepStrictEqual(candidate, item)),
      message,
    );
  }
}

function isEmpty(value, message) {
  if (typeof value === 'string' || Array.isArray(value)) {
    nodeAssert.equal(value.length, 0, message);
    return;
  }
  nodeAssert.equal(Object.keys(value).length, 0, message);
}

function throws(fn, errorLike, errMsgMatcher, message) {
  if (errorLike === undefined) {
    nodeAssert.throws(fn, message);
    return;
  }
  if (errorLike instanceof RegExp) {
    nodeAssert.throws(fn, errorLike, errMsgMatcher);
    return;
  }
  const matchMessage = (err) => {
    if (errMsgMatcher instanceof RegExp) return errMsgMatcher.test(err.message);
    if (typeof errMsgMatcher === 'string') return err.message.includes(errMsgMatcher);
    return true;
  };
  if (typeof errorLike === 'function') {
    nodeAssert.throws(fn, (err) => err instanceof errorLike && matchMessage(err), message);
    return;
  }
  nodeAssert.throws(fn, errorLike, errMsgMatcher);
}

const assert = Object.assign(Object.create(nodeAssert), {
  isTrue(value, message) { nodeAssert.strictEqual(value, true, message); },
  isFalse(value, message) { nodeAssert.strictEqual(value, false, message); },
  isNull(value, message) { nodeAssert.strictEqual(value, null, message); },
  isUndefined(value, message) { nodeAssert.strictEqual(value, undefined, message); },
  isObject,
  isArray(value, message) { nodeAssert.ok(Array.isArray(value), message); },
  isNumber(value, message) { nodeAssert.equal(typeof value, 'number', message); },
  isString(value, message) { nodeAssert.equal(typeof value, 'string', message); },
  isFunction(value, message) { nodeAssert.equal(typeof value, 'function', message); },
  isFinite(value, message) { nodeAssert.ok(Number.isFinite(value), message); },
  isAtLeast(value, n, message) { nodeAssert.ok(value >= n, message); },
  isAtMost(value, n, message) { nodeAssert.ok(value <= n, message); },
  isAbove(value, n, message) { nodeAssert.ok(value > n, message); },
  isBelow(value, n, message) { nodeAssert.ok(value < n, message); },
  lengthOf(value, n, message) { nodeAssert.equal(value.length, n, message); },
  isEmpty,
  property(obj, key, message) { nodeAssert.ok(obj != null && key in obj, message); },
  notProperty(obj, key, message) { nodeAssert.ok(obj == null || !(key in obj), message); },
  include,
  notInclude,
  includeMembers,
  includeDeepMembers,
  closeTo(actual, expected, delta, message) {
    nodeAssert.ok(Math.abs(actual - expected) <= delta, message);
  },
  throws,
  doesNotThrow: nodeAssert.doesNotThrow.bind(nodeAssert),
});

export { assert };

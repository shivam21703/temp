const { FORM_RATE_LIMIT_MAX, LOGIN_RATE_LIMIT_MAX, RATE_LIMIT_WINDOW_MS } = require("../config");

const buckets = new Map();

function getBucket(key, limit) {
  const now = Date.now();
  const current = buckets.get(key);
  if (!current || current.resetAt <= now) {
    const next = { count: 0, resetAt: now + RATE_LIMIT_WINDOW_MS, limit };
    buckets.set(key, next);
    return next;
  }
  return current;
}

function consume(key, limit) {
  const bucket = getBucket(key, limit);
  bucket.count += 1;
  return {
    allowed: bucket.count <= bucket.limit,
    remaining: Math.max(bucket.limit - bucket.count, 0),
    resetAt: bucket.resetAt,
  };
}

function formRateLimitKey(ip, pathname) {
  return `form:${ip}:${pathname}`;
}

function loginRateLimitKey(ip) {
  return `login:${ip}`;
}

module.exports = {
  consumeFormRateLimit(ip, pathname) {
    return consume(formRateLimitKey(ip, pathname), FORM_RATE_LIMIT_MAX);
  },
  consumeLoginRateLimit(ip) {
    return consume(loginRateLimitKey(ip), LOGIN_RATE_LIMIT_MAX);
  },
};

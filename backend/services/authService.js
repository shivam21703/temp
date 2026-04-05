const crypto = require("crypto");
const { ADMIN_PASSWORD, ADMIN_PASSWORD_HASH, JWT_SECRET } = require("../config");

function base64UrlEncode(value) {
  return Buffer.from(value).toString("base64url");
}

function sign(value) {
  return crypto.createHmac("sha256", JWT_SECRET).update(value).digest("base64url");
}

function createToken(payload = {}) {
  const body = JSON.stringify({
    role: "admin",
    exp: Date.now() + 1000 * 60 * 60 * 12,
    ...payload,
  });
  const encoded = base64UrlEncode(body);
  return `${encoded}.${sign(encoded)}`;
}

function verifyToken(token) {
  if (!token || !token.includes(".")) return false;
  const [encoded, signature] = token.split(".");
  if (!encoded || signature !== sign(encoded)) return false;
  try {
    const parsed = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8"));
    return parsed.role === "admin" && (!parsed.exp || parsed.exp > Date.now());
  } catch {
    return false;
  }
}

function hashPassword(password, salt = crypto.randomBytes(16).toString("hex")) {
  const derived = crypto.scryptSync(password, salt, 64).toString("hex");
  return `scrypt$${salt}$${derived}`;
}

function verifyPassword(password, hashedValue) {
  if (!hashedValue || !hashedValue.startsWith("scrypt$")) return false;
  const [, salt, digest] = hashedValue.split("$");
  if (!salt || !digest) return false;
  const candidate = crypto.scryptSync(password, salt, 64);
  const expected = Buffer.from(digest, "hex");
  if (candidate.length !== expected.length) return false;
  return crypto.timingSafeEqual(candidate, expected);
}

function getConfiguredPasswordHash() {
  return ADMIN_PASSWORD_HASH || hashPassword(ADMIN_PASSWORD);
}

module.exports = {
  createToken,
  verifyToken,
  hashPassword,
  verifyPassword,
  getConfiguredPasswordHash,
};

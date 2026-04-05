function isEmail(value) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(value || "").trim());
}

function isPhone(value) {
  return /^[+\d][\d\s()\-]{7,}$/.test(String(value || "").trim());
}

function requireFields(payload, fields) {
  const missing = fields.filter((field) => !String(payload[field] || "").trim());
  return missing;
}

module.exports = {
  isEmail,
  isPhone,
  requireFields,
};

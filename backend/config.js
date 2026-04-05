const path = require("path");

const ROOT = path.resolve(__dirname, "..");
const DATA_DIR = path.join(ROOT, "data");
const PUBLIC_DIR = path.join(ROOT, "public");
const BLOG_IMAGE_DIR = path.join(PUBLIC_DIR, "uploads", "blog-images");

module.exports = {
  ROOT,
  DATA_DIR,
  PUBLIC_DIR,
  BLOG_IMAGE_DIR,
  DB_PATH: path.join(DATA_DIR, "vbdf.sqlite"),
  CONTACT_JSON_PATH: path.join(DATA_DIR, "contact-requests.json"),
  NEWSLETTER_JSON_PATH: path.join(DATA_DIR, "newsletter-subscribers.json"),
  MEMBERSHIP_JSON_PATH: path.join(DATA_DIR, "membership-inquiries.json"),
  BLOGS_JSON_PATH: path.join(DATA_DIR, "blogs.json"),
  PORT: Number(process.env.PORT || 5000),
  ADMIN_USERNAME: process.env.ADMIN_USERNAME || "admin",
  ADMIN_PASSWORD: process.env.ADMIN_PASSWORD || "VBDF2047@Admin",
  ADMIN_PASSWORD_HASH: process.env.ADMIN_PASSWORD_HASH || "",
  JWT_SECRET: process.env.JWT_SECRET || "replace-this-with-a-long-random-secret",
  ADMIN_NOTIFY_EMAIL: process.env.ADMIN_NOTIFY_EMAIL || "",
  RESEND_API_KEY: process.env.RESEND_API_KEY || "",
  RATE_LIMIT_WINDOW_MS: Number(process.env.RATE_LIMIT_WINDOW_MS || 15 * 60 * 1000),
  LOGIN_RATE_LIMIT_MAX: Number(process.env.LOGIN_RATE_LIMIT_MAX || 7),
  FORM_RATE_LIMIT_MAX: Number(process.env.FORM_RATE_LIMIT_MAX || 20),
  BLOG_ENTRY_TYPES: new Set([
    "blog",
    "article",
    "newsletter",
    "quote",
    "announcement",
    "event",
    "report",
    "insight",
    "spotlight",
    "press release",
    "note",
  ]),
};

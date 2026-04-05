const fs = require("fs");
const crypto = require("crypto");
const { DatabaseSync } = require("node:sqlite");
const {
  DATA_DIR,
  DB_PATH,
  CONTACT_JSON_PATH,
  NEWSLETTER_JSON_PATH,
  MEMBERSHIP_JSON_PATH,
  BLOGS_JSON_PATH,
  ADMIN_USERNAME,
} = require("../config");
const { getConfiguredPasswordHash } = require("../services/authService");


function ensureDirectory(dirPath) {
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
}

function readLegacyArray(filePath) {
  try {
    const parsed = JSON.parse(fs.readFileSync(filePath, "utf8"));
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

ensureDirectory(DATA_DIR);
const db = new DatabaseSync(DB_PATH);
db.exec("PRAGMA journal_mode = WAL;");
db.exec("PRAGMA foreign_keys = ON;");

db.exec(`
  CREATE TABLE IF NOT EXISTS admin_users (
    id TEXT PRIMARY KEY,
    username TEXT NOT NULL UNIQUE,
    password_hash TEXT NOT NULL,
    created_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS contact_requests (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    organization TEXT NOT NULL DEFAULT '',
    subject TEXT NOT NULL DEFAULT '',
    message TEXT NOT NULL,
    read INTEGER NOT NULL DEFAULT 0,
    read_at TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS newsletter_subscribers (
    id TEXT PRIMARY KEY,
    email TEXT NOT NULL UNIQUE,
    read INTEGER NOT NULL DEFAULT 0,
    read_at TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS membership_inquiries (
    id TEXT PRIMARY KEY,
    name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT NOT NULL,
    organization TEXT NOT NULL DEFAULT '',
    role TEXT NOT NULL,
    interest TEXT NOT NULL,
    read INTEGER NOT NULL DEFAULT 0,
    read_at TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS blog_entries (
    id TEXT PRIMARY KEY,
    type TEXT NOT NULL,
    category TEXT NOT NULL,
    title TEXT NOT NULL,
    summary TEXT NOT NULL,
    content TEXT NOT NULL,
    author TEXT NOT NULL,
    read_time TEXT NOT NULL,
    image TEXT NOT NULL DEFAULT '',
    link TEXT NOT NULL DEFAULT '',
    read INTEGER NOT NULL DEFAULT 0,
    read_at TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL
  );
  CREATE TABLE IF NOT EXISTS activity_logs (
    id TEXT PRIMARY KEY,
    actor TEXT NOT NULL,
    action TEXT NOT NULL,
    entity_type TEXT NOT NULL,
    entity_id TEXT NOT NULL,
    details TEXT NOT NULL DEFAULT '',
    ip_address TEXT NOT NULL DEFAULT '',
    created_at TEXT NOT NULL
  );
`);

function tableCount(table) {
  return db.prepare(`SELECT COUNT(*) AS count FROM ${table}`).get().count;
}

function seedAdmin() {
  if (tableCount("admin_users")) return;
  db.prepare(
    "INSERT INTO admin_users (id, username, password_hash, created_at) VALUES (?, ?, ?, ?)"
  ).run("admin-default", ADMIN_USERNAME, getConfiguredPasswordHash(), new Date().toISOString());
}

function seedContactRequests() {
  if (tableCount("contact_requests")) return;
  const legacy = readLegacyArray(CONTACT_JSON_PATH);
  const stmt = db.prepare(
    `INSERT INTO contact_requests (id, name, email, phone, organization, subject, message, read, read_at, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  );
  for (const item of legacy) {
    stmt.run(
      item.id || crypto.randomUUID(),
      item.name || "",
      item.email || "",
      item.phone || "",
      item.organization || "",
      item.subject || "",
      item.message || "",
      item.read ? 1 : 0,
      item.readAt || "",
      item.createdAt || new Date().toISOString()
    );
  }
}

function seedNewsletterSubscribers() {
  if (tableCount("newsletter_subscribers")) return;
  const legacy = readLegacyArray(NEWSLETTER_JSON_PATH);
  const stmt = db.prepare(
    `INSERT OR IGNORE INTO newsletter_subscribers (id, email, read, read_at, created_at)
     VALUES (?, ?, ?, ?, ?)`
  );
  for (const item of legacy) {
    stmt.run(
      item.id || crypto.randomUUID(),
      item.email || "",
      item.read ? 1 : 0,
      item.readAt || "",
      item.createdAt || new Date().toISOString()
    );
  }
}

function seedMembershipInquiries() {
  if (tableCount("membership_inquiries")) return;
  const legacy = readLegacyArray(MEMBERSHIP_JSON_PATH);
  const stmt = db.prepare(
    `INSERT INTO membership_inquiries (id, name, email, phone, organization, role, interest, read, read_at, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  );
  for (const item of legacy) {
    stmt.run(
      item.id || crypto.randomUUID(),
      item.name || "",
      item.email || "",
      item.phone || "",
      item.organization || "",
      item.role || "",
      item.interest || "",
      item.read ? 1 : 0,
      item.readAt || "",
      item.createdAt || new Date().toISOString()
    );
  }
}

function seedBlogEntries() {
  if (tableCount("blog_entries")) return;
  const legacy = readLegacyArray(BLOGS_JSON_PATH);
  if (!legacy.length) return;
  const stmt = db.prepare(
    `INSERT INTO blog_entries (id, type, category, title, summary, content, author, read_time, image, link, read, read_at, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
  );
  for (const item of legacy) {
    stmt.run(
      item.id || crypto.randomUUID(),
      item.type || "blog",
      item.category || item.type || "blog",
      item.title || "Untitled",
      item.summary || String(item.content || "").slice(0, 180),
      item.content || "",
      item.author || "Editorial Desk",
      item.readTime || "4 min read",
      item.image || "",
      item.link || "",
      item.read ? 1 : 0,
      item.readAt || "",
      item.createdAt || new Date().toISOString()
    );
  }
}

function removeSeedBlogEntries() {
  db.prepare("DELETE FROM blog_entries WHERE id IN (?, ?, ?)").run(
    "seed-featured",
    "seed-innovation",
    "seed-partnerships"
  );
}

seedAdmin();
seedContactRequests();
seedNewsletterSubscribers();
seedMembershipInquiries();
seedBlogEntries();
removeSeedBlogEntries();

module.exports = { db };

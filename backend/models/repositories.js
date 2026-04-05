const crypto = require("crypto");
const { db } = require("../db/database");

function toBoolean(row) {
  return {
    ...row,
    read: !!row.read,
    createdAt: row.created_at,
    readAt: row.read_at,
  };
}

function mapBlog(row) {
  return {
    ...toBoolean(row),
    readTime: row.read_time,
  };
}

function listRows(table, mapper = toBoolean) {
  const rows = db.prepare(`SELECT * FROM ${table} ORDER BY datetime(created_at) DESC`).all();
  return rows.map(mapper);
}

function insertActivity({ actor, action, entityType, entityId, details = "", ipAddress = "" }) {
  db.prepare(
    `INSERT INTO activity_logs (id, actor, action, entity_type, entity_id, details, ip_address, created_at)
     VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
  ).run(crypto.randomUUID(), actor, action, entityType, entityId, details, ipAddress, new Date().toISOString());
}

function updateRead(table, id, read) {
  const result = db.prepare(
    `UPDATE ${table} SET read = ?, read_at = ? WHERE id = ?`
  ).run(read ? 1 : 0, read ? new Date().toISOString() : "", id);
  return result.changes > 0;
}

module.exports = {
  admins: {
    findByUsername(username) {
      return db.prepare("SELECT * FROM admin_users WHERE username = ?").get(username);
    },
  },
  contacts: {
    list() {
      return listRows("contact_requests");
    },
    create(payload) {
      const id = crypto.randomUUID();
      const createdAt = new Date().toISOString();
      db.prepare(
        `INSERT INTO contact_requests (id, name, email, phone, organization, subject, message, read, read_at, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, 0, '', ?)`
      ).run(id, payload.name, payload.email, payload.phone, payload.organization || "", payload.subject || "", payload.message, createdAt);
      return { id, ...payload, read: false, createdAt, readAt: "" };
    },
    delete(id) {
      return db.prepare("DELETE FROM contact_requests WHERE id = ?").run(id).changes > 0;
    },
    markRead(id, read) {
      return updateRead("contact_requests", id, read);
    },
  },
  newsletter: {
    list() {
      return listRows("newsletter_subscribers");
    },
    create(payload) {
      const existing = db.prepare("SELECT * FROM newsletter_subscribers WHERE lower(email) = lower(?)").get(payload.email);
      if (existing) return toBoolean(existing);
      const id = crypto.randomUUID();
      const createdAt = new Date().toISOString();
      db.prepare(
        `INSERT INTO newsletter_subscribers (id, email, read, read_at, created_at) VALUES (?, ?, 0, '', ?)`
      ).run(id, payload.email, createdAt);
      return { id, email: payload.email, read: false, createdAt, readAt: "" };
    },
    markRead(id, read) {
      return updateRead("newsletter_subscribers", id, read);
    },
  },
  membership: {
    list() {
      return listRows("membership_inquiries");
    },
    create(payload) {
      const id = crypto.randomUUID();
      const createdAt = new Date().toISOString();
      db.prepare(
        `INSERT INTO membership_inquiries (id, name, email, phone, organization, role, interest, read, read_at, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, 0, '', ?)`
      ).run(id, payload.name, payload.email, payload.phone, payload.organization || "", payload.role, payload.interest, createdAt);
      return { id, ...payload, read: false, createdAt, readAt: "" };
    },
    delete(id) {
      return db.prepare("DELETE FROM membership_inquiries WHERE id = ?").run(id).changes > 0;
    },
    markRead(id, read) {
      return updateRead("membership_inquiries", id, read);
    },
  },
  blogs: {
    list() {
      return listRows("blog_entries", mapBlog);
    },
    create(payload) {
      const id = crypto.randomUUID();
      const createdAt = new Date().toISOString();
      db.prepare(
        `INSERT INTO blog_entries (id, type, category, title, summary, content, author, read_time, image, link, read, read_at, created_at)
         VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 0, '', ?)`
      ).run(
        id,
        payload.type,
        payload.category,
        payload.title,
        payload.summary,
        payload.content,
        payload.author,
        payload.readTime,
        payload.image || "",
        payload.link || "",
        createdAt
      );
      return { id, ...payload, read: false, createdAt, readAt: "" };
    },
    delete(id) {
      return db.prepare("DELETE FROM blog_entries WHERE id = ?").run(id).changes > 0;
    },
    markRead(id, read) {
      return updateRead("blog_entries", id, read);
    },
  },
  activity: {
    list(limit = 25) {
      return db.prepare("SELECT * FROM activity_logs ORDER BY datetime(created_at) DESC LIMIT ?").all(limit);
    },
    create: insertActivity,
  },
};

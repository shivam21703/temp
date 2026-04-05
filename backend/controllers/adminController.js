const repositories = require("../models/repositories");
const { ADMIN_USERNAME } = require("../config");
const { createToken, verifyPassword } = require("../services/authService");
const { normalizeBlogPayload } = require("./publicController");

function notFound(label) {
  return { status: 404, body: { message: `${label} not found.` } };
}

module.exports = {
  async login(body, context) {
    const user = repositories.admins.findByUsername(ADMIN_USERNAME);
    if (!user || !verifyPassword(String(body.password || ""), user.password_hash)) {
      repositories.activity.create({
        actor: "anonymous",
        action: "admin.login.failed",
        entityType: "admin_user",
        entityId: ADMIN_USERNAME,
        details: "Invalid password",
        ipAddress: context.ip,
      });
      return { status: 401, body: { message: "Invalid admin credentials." } };
    }
    repositories.activity.create({
      actor: ADMIN_USERNAME,
      action: "admin.login.success",
      entityType: "admin_user",
      entityId: user.id,
      details: "Admin signed in",
      ipAddress: context.ip,
    });
    return { status: 200, body: { token: createToken({ username: ADMIN_USERNAME }) } };
  },

  async listContacts() {
    const items = repositories.contacts.list();
    return { status: 200, body: { total: items.length, items } };
  },

  async listNewsletter() {
    const items = repositories.newsletter.list();
    return { status: 200, body: { total: items.length, items } };
  },

  async listMembership() {
    const items = repositories.membership.list();
    return { status: 200, body: { total: items.length, items } };
  },

  async listBlogs() {
    const items = repositories.blogs.list();
    return { status: 200, body: { total: items.length, items } };
  },

  async listActivity() {
    const items = repositories.activity.list();
    return { status: 200, body: { total: items.length, items } };
  },

  async createBlog(body, imagePath, context) {
    const payload = normalizeBlogPayload(body, imagePath);
    if (!payload.title || !payload.content) {
      return { status: 400, body: { message: "Title and content are required." } };
    }
    const record = repositories.blogs.create(payload);
    repositories.activity.create({
      actor: ADMIN_USERNAME,
      action: "blog.created",
      entityType: "blog_entry",
      entityId: record.id,
      details: record.title,
      ipAddress: context.ip,
    });
    return { status: 200, body: { ok: true, message: "Blog item created successfully.", item: record } };
  },

  async deleteContact(id, context) {
    if (!repositories.contacts.delete(id)) return notFound("Contact submission");
    repositories.activity.create({ actor: ADMIN_USERNAME, action: "contact.deleted", entityType: "contact_request", entityId: id, ipAddress: context.ip });
    return { status: 200, body: { ok: true, message: "Contact submission deleted successfully." } };
  },

  async deleteMembership(id, context) {
    if (!repositories.membership.delete(id)) return notFound("Membership inquiry");
    repositories.activity.create({ actor: ADMIN_USERNAME, action: "membership.deleted", entityType: "membership_inquiry", entityId: id, ipAddress: context.ip });
    return { status: 200, body: { ok: true, message: "Membership inquiry deleted successfully." } };
  },

  async deleteBlog(id, context) {
    if (!repositories.blogs.delete(id)) return notFound("Blog item");
    repositories.activity.create({ actor: ADMIN_USERNAME, action: "blog.deleted", entityType: "blog_entry", entityId: id, ipAddress: context.ip });
    return { status: 200, body: { ok: true, message: "Blog item deleted successfully." } };
  },

  async markRead(type, id, read, context) {
    const tableMap = {
      contacts: { fn: repositories.contacts.markRead, entityType: "contact_request", label: "Contact submission" },
      membership: { fn: repositories.membership.markRead, entityType: "membership_inquiry", label: "Membership inquiry" },
      newsletter: { fn: repositories.newsletter.markRead, entityType: "newsletter_subscriber", label: "Newsletter subscriber" },
      blogs: { fn: repositories.blogs.markRead, entityType: "blog_entry", label: "Blog item" },
    };
    const entry = tableMap[type];
    if (!entry || !entry.fn(id, read)) return notFound(entry ? entry.label : "Record");
    repositories.activity.create({
      actor: ADMIN_USERNAME,
      action: read ? `${type}.marked_read` : `${type}.marked_unread`,
      entityType: entry.entityType,
      entityId: id,
      ipAddress: context.ip,
    });
    return { status: 200, body: { ok: true, message: read ? `${entry.label} marked as read.` : `${entry.label} marked as unread.` } };
  },
};

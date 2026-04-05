const { BLOG_ENTRY_TYPES } = require("../config");
const repositories = require("../models/repositories");
const { isEmail, isPhone, requireFields } = require("../services/validationService");
const { sendContactNotification, sendMembershipNotification } = require("../services/mailService");

function normalizeBlogPayload(body, imagePath = "") {
  const typeRaw = String(body.type || "blog").trim().toLowerCase();
  const type = BLOG_ENTRY_TYPES.has(typeRaw) ? typeRaw : "blog";
  const content = String(body.content || "").trim();
  return {
    type,
    category: String(body.category || type).trim() || type,
    title: String(body.title || "").trim(),
    summary: String(body.summary || body.excerpt || "").trim() || content.slice(0, 180),
    content,
    author: String(body.author || "Editorial Desk").trim() || "Editorial Desk",
    readTime: String(body.readTime || "").trim() || "4 min read",
    image: imagePath || String(body.image || body.imageUrl || "").trim(),
    link: String(body.link || "").trim(),
  };
}

module.exports = {
  async createContact(body, context) {
    const payload = {
      name: String(body.name || "").trim(),
      email: String(body.email || "").trim(),
      phone: String(body.phone || "").trim(),
      organization: String(body.organization || "").trim(),
      subject: String(body.subject || "").trim(),
      message: String(body.message || "").trim(),
    };
    const missing = requireFields(payload, ["name", "email", "phone", "message"]);
    if (missing.length) {
      return { status: 400, body: { message: "Name, email, phone, and message are required." } };
    }
    if (!isEmail(payload.email)) {
      return { status: 400, body: { message: "Please provide a valid email address." } };
    }
    if (!isPhone(payload.phone)) {
      return { status: 400, body: { message: "Please provide a valid phone number." } };
    }
    const record = repositories.contacts.create(payload);
    repositories.activity.create({
      actor: "public",
      action: "contact.created",
      entityType: "contact_request",
      entityId: record.id,
      details: payload.email,
      ipAddress: context.ip,
    });
    sendContactNotification(record).catch(() => {});
    return { status: 200, body: { ok: true, message: "Your message has been submitted successfully.", item: record } };
  },

  async subscribeNewsletter(body, context) {
    const email = String(body.email || "").trim();
    if (!email) {
      return { status: 400, body: { message: "Email is required." } };
    }
    if (!isEmail(email)) {
      return { status: 400, body: { message: "Please provide a valid email address." } };
    }
    const record = repositories.newsletter.create({ email });
    repositories.activity.create({
      actor: "public",
      action: "newsletter.created",
      entityType: "newsletter_subscriber",
      entityId: record.id,
      details: email,
      ipAddress: context.ip,
    });
    return { status: 200, body: { ok: true, message: "Subscribed successfully.", item: record } };
  },

  async createMembership(body, context) {
    const payload = {
      name: String(body.name || "").trim(),
      email: String(body.email || "").trim(),
      phone: String(body.phone || "").trim(),
      organization: String(body.organization || "").trim(),
      role: String(body.role || "").trim(),
      interest: String(body.interest || "").trim(),
    };
    const missing = requireFields(payload, ["name", "email", "phone", "role", "interest"]);
    if (missing.length) {
      return { status: 400, body: { message: "Name, email, phone, role, and area of interest are required." } };
    }
    if (!isEmail(payload.email)) {
      return { status: 400, body: { message: "Please provide a valid email address." } };
    }
    if (!isPhone(payload.phone)) {
      return { status: 400, body: { message: "Please provide a valid phone number." } };
    }
    const record = repositories.membership.create(payload);
    repositories.activity.create({
      actor: "public",
      action: "membership.created",
      entityType: "membership_inquiry",
      entityId: record.id,
      details: payload.email,
      ipAddress: context.ip,
    });
    sendMembershipNotification(record).catch(() => {});
    return { status: 200, body: { ok: true, message: "Membership inquiry submitted successfully.", item: record } };
  },

  async listBlogs() {
    const items = repositories.blogs.list();
    return { status: 200, body: { total: items.length, items } };
  },

  normalizeBlogPayload,
};

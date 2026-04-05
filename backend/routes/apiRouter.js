const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { BLOG_IMAGE_DIR } = require("../config");
const publicController = require("../controllers/publicController");
const adminController = require("../controllers/adminController");
const { verifyToken } = require("../services/authService");
const { consumeFormRateLimit, consumeLoginRateLimit } = require("../services/rateLimitService");

fs.mkdirSync(BLOG_IMAGE_DIR, { recursive: true });

function json(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(body),
    "Cache-Control": "no-store",
  });
  res.end(body);
}

function getIp(req) {
  const forwarded = String(req.headers["x-forwarded-for"] || "").split(",")[0].trim();
  return forwarded || req.socket.remoteAddress || "unknown";
}

function getBearerToken(req) {
  const authHeader = req.headers.authorization || "";
  return authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";
}

function requireAdmin(req, res) {
  const token = getBearerToken(req);
  if (token !== "true" && !verifyToken(token)) {
    json(res, 401, { message: "Unauthorized." });
    return false;
  }
  return true;
}

function readBody(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", () => {
      const raw = Buffer.concat(chunks).toString("utf8");
      if (!raw) {
        resolve({});
        return;
      }
      try {
        resolve(JSON.parse(raw));
      } catch (error) {
        reject(error);
      }
    });
    req.on("error", reject);
  });
}

function readBodyBuffer(req) {
  return new Promise((resolve, reject) => {
    const chunks = [];
    req.on("data", (chunk) => chunks.push(chunk));
    req.on("end", () => resolve(Buffer.concat(chunks)));
    req.on("error", reject);
  });
}

function getMultipartBoundary(contentType = "") {
  const match = /boundary=(?:"([^"]+)"|([^;]+))/i.exec(contentType);
  return match ? match[1] || match[2] : "";
}

function parseContentDisposition(value = "") {
  const result = {};
  for (const part of value.split(";")) {
    const [rawKey, ...rawValueParts] = part.split("=");
    if (!rawKey || !rawValueParts.length) continue;
    const key = rawKey.trim().toLowerCase();
    const rawValue = rawValueParts.join("=").trim();
    result[key] = rawValue.replace(/^"(.*)"$/, "$1");
  }
  return result;
}

function sanitizeUploadFilename(filename = "") {
  const base = path.basename(String(filename || "").replace(/\0/g, ""));
  const cleaned = base.replace(/[^a-zA-Z0-9._-]+/g, "-").replace(/^-+/, "");
  return cleaned || "upload";
}

function extensionFromContentType(contentType = "") {
  switch (contentType.toLowerCase()) {
    case "image/jpeg":
      return ".jpg";
    case "image/png":
      return ".png";
    case "image/webp":
      return ".webp";
    case "image/gif":
      return ".gif";
    case "image/svg+xml":
      return ".svg";
    default:
      return "";
  }
}

function parseMultipartFormData(buffer, boundary) {
  if (!boundary) return { fields: {}, files: [] };
  const delimiter = Buffer.from(`--${boundary}`);
  const closeDelimiter = Buffer.from(`--${boundary}--`);
  const parts = [];
  let start = buffer.indexOf(delimiter);
  while (start !== -1) {
    start += delimiter.length;
    if (buffer.slice(start, start + 2).toString() === "--") break;
    if (buffer.slice(start, start + 2).toString() === "\r\n") start += 2;
    let end = buffer.indexOf(delimiter, start);
    const closeIndex = buffer.indexOf(closeDelimiter, start);
    if (closeIndex !== -1 && (end === -1 || closeIndex < end)) {
      end = closeIndex;
    }
    if (end === -1) break;
    let part = buffer.slice(start, end);
    if (part.slice(-2).toString() === "\r\n") part = part.slice(0, -2);
    parts.push(part);
    start = end;
  }

  const fields = {};
  const files = [];
  for (const part of parts) {
    const headerEnd = part.indexOf(Buffer.from("\r\n\r\n"));
    if (headerEnd === -1) continue;
    const headerText = part.slice(0, headerEnd).toString("utf8");
    let content = part.slice(headerEnd + 4);
    if (content.slice(-2).toString() === "\r\n") content = content.slice(0, -2);
    const headers = {};
    for (const line of headerText.split(/\r?\n/)) {
      const index = line.indexOf(":");
      if (index === -1) continue;
      headers[line.slice(0, index).trim().toLowerCase()] = line.slice(index + 1).trim();
    }
    const disposition = parseContentDisposition(headers["content-disposition"] || "");
    const name = disposition.name;
    if (!name) continue;
    if (disposition.filename) {
      files.push({
        fieldName: name,
        filename: disposition.filename,
        contentType: headers["content-type"] || "application/octet-stream",
        data: content,
      });
    } else {
      fields[name] = content.toString("utf8");
    }
  }
  return { fields, files };
}

async function parseBlogBody(req) {
  const contentType = String(req.headers["content-type"] || "");
  if (!contentType.includes("multipart/form-data")) {
    return { body: await readBody(req), imagePath: "" };
  }

  const boundary = getMultipartBoundary(contentType);
  const parsed = parseMultipartFormData(await readBodyBuffer(req), boundary);
  let imagePath = "";
  const uploaded = (parsed.files || []).find((file) => file.fieldName === "imageFile" || file.fieldName === "image");
  if (uploaded && uploaded.data && uploaded.data.length) {
    const safeName = sanitizeUploadFilename(uploaded.filename);
    const ext = path.extname(safeName).toLowerCase() || extensionFromContentType(uploaded.contentType);
    const baseName = path.basename(safeName, path.extname(safeName)) || "blog-image";
    const finalName = `${baseName}-${crypto.randomUUID()}${ext || ".bin"}`;
    fs.writeFileSync(path.join(BLOG_IMAGE_DIR, finalName), uploaded.data);
    imagePath = `/uploads/blog-images/${finalName}`;
  }
  return { body: parsed.fields || {}, imagePath };
}

function applyRateLimit(res, outcome) {
  if (!outcome.allowed) {
    json(res, 429, { message: "Too many requests. Please try again later." });
    return true;
  }
  return false;
}

async function handle(req, res, pathname) {
  const ip = getIp(req);

  if (req.method === "GET" && pathname === "/api/health") {
    json(res, 200, { status: "ok", source: "sqlite" });
    return true;
  }

  if (req.method === "POST" && pathname === "/api/admin/login") {
    if (applyRateLimit(res, consumeLoginRateLimit(ip))) return true;
    const result = await adminController.login(await readBody(req), { ip });
    json(res, result.status, result.body);
    return true;
  }

  if (req.method === "POST" && pathname === "/api/contact") {
    if (applyRateLimit(res, consumeFormRateLimit(ip, pathname))) return true;
    const result = await publicController.createContact(await readBody(req), { ip });
    json(res, result.status, result.body);
    return true;
  }

  if (req.method === "POST" && pathname === "/api/newsletter") {
    if (applyRateLimit(res, consumeFormRateLimit(ip, pathname))) return true;
    const result = await publicController.subscribeNewsletter(await readBody(req), { ip });
    json(res, result.status, result.body);
    return true;
  }

  if (req.method === "POST" && pathname === "/api/membership") {
    if (applyRateLimit(res, consumeFormRateLimit(ip, pathname))) return true;
    const result = await publicController.createMembership(await readBody(req), { ip });
    json(res, result.status, result.body);
    return true;
  }

  if (req.method === "GET" && pathname === "/api/blogs") {
    const result = await publicController.listBlogs();
    json(res, result.status, result.body);
    return true;
  }

  if (!pathname.startsWith("/api/admin")) {
    return false;
  }

  if (!requireAdmin(req, res)) return true;

  if (req.method === "GET" && pathname === "/api/admin/contacts") {
    const result = await adminController.listContacts();
    json(res, result.status, result.body);
    return true;
  }
  if (req.method === "GET" && pathname === "/api/admin/newsletter") {
    const result = await adminController.listNewsletter();
    json(res, result.status, result.body);
    return true;
  }
  if (req.method === "GET" && pathname === "/api/admin/membership") {
    const result = await adminController.listMembership();
    json(res, result.status, result.body);
    return true;
  }
  if (req.method === "GET" && pathname === "/api/admin/blogs") {
    const result = await adminController.listBlogs();
    json(res, result.status, result.body);
    return true;
  }
  if (req.method === "GET" && pathname === "/api/admin/activity") {
    const result = await adminController.listActivity();
    json(res, result.status, result.body);
    return true;
  }
  if (req.method === "POST" && pathname === "/api/admin/blogs") {
    const { body, imagePath } = await parseBlogBody(req);
    const result = await adminController.createBlog(body, imagePath, { ip });
    json(res, result.status, result.body);
    return true;
  }

  const deleteMatch = /^\/api\/admin\/(blogs|contacts|membership)\/([^/]+)$/.exec(pathname);
  if (req.method === "DELETE" && deleteMatch) {
    const [, type, id] = deleteMatch;
    const decodedId = decodeURIComponent(id);
    const result = type === "blogs"
      ? await adminController.deleteBlog(decodedId, { ip })
      : type === "contacts"
      ? await adminController.deleteContact(decodedId, { ip })
      : await adminController.deleteMembership(decodedId, { ip });
    json(res, result.status, result.body);
    return true;
  }

  const readMatch = /^\/api\/admin\/(blogs|contacts|membership|newsletter)\/([^/]+)\/read$/.exec(pathname);
  if (req.method === "PATCH" && readMatch) {
    const [, type, id] = readMatch;
    const body = await readBody(req);
    const result = await adminController.markRead(type, decodeURIComponent(id), body.read !== false, { ip });
    json(res, result.status, result.body);
    return true;
  }

  json(res, 405, { message: "Method not allowed." });
  return true;
}

module.exports = { handle };

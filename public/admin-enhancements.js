(() => {
  if (!location.pathname.startsWith("/admin")) return;
  if (window.__vbdfAdminEnhancementsLoaded) return;
  window.__vbdfAdminEnhancementsLoaded = true;

  const nativeAlert = window.alert.bind(window);
  const ADMIN_TOKEN_KEY = "vbdf_admin_token";

  function getAdminToken() {
    return localStorage.getItem(ADMIN_TOKEN_KEY) || sessionStorage.getItem(ADMIN_TOKEN_KEY) || "true";
  }

  function createAuthHeaders(extraHeaders = {}) {
    return {
      Authorization: `Bearer ${getAdminToken()}`,
      ...extraHeaders,
    };
  }

  const state = {
    contacts: [],
    membership: [],
    newsletter: [],
    blogs: [],
  };

  const style = document.createElement("style");
  style.textContent = `
    body {
      background:
        radial-gradient(circle at top left, rgba(255, 153, 51, 0.12), transparent 20%),
        radial-gradient(circle at top right, rgba(35, 132, 75, 0.10), transparent 22%),
        linear-gradient(180deg, #091321 0%, #0f1f3a 100%);
    }
    .vbdf-admin-stats {
      width: min(1180px, calc(100% - 2rem));
      margin: 24px auto 0;
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 16px;
    }
    .vbdf-admin-stat {
      border-radius: 24px;
      padding: 20px;
      background: linear-gradient(180deg, rgba(15, 31, 58, 0.96), rgba(10, 22, 40, 0.96));
      border: 1px solid rgba(255, 255, 255, 0.08);
      box-shadow: 0 24px 60px rgba(0, 0, 0, 0.24);
      color: #fff;
    }
    .vbdf-admin-stat-kicker {
      margin: 0 0 10px;
      color: #ffcc85;
      text-transform: uppercase;
      letter-spacing: 0.18em;
      font-size: 0.72rem;
      font-weight: 800;
    }
    .vbdf-admin-stat strong {
      display: block;
      font-size: 2rem;
      line-height: 1;
      margin-bottom: 10px;
    }
    .vbdf-admin-stat span {
      display: block;
      color: rgba(255, 255, 255, 0.66);
      font-size: 0.92rem;
      line-height: 1.6;
    }
    .vbdf-admin-toolbar {
      width: min(1180px, calc(100% - 2rem));
      margin: 16px auto 0;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      color: rgba(255, 255, 255, 0.72);
      font-size: 0.92rem;
    }
    .vbdf-admin-refresh {
      border: 0;
      border-radius: 999px;
      padding: 11px 16px;
      font-weight: 800;
      cursor: pointer;
      background: linear-gradient(135deg, #ff9933, #ffbf5c);
      color: #10213d;
      box-shadow: 0 16px 28px rgba(255, 153, 51, 0.22);
    }
    [data-ocid^="admin.contacts.item."],
    [data-ocid^="admin.membership.item."] {
      transition: background 0.18s ease, transform 0.18s ease, opacity 0.18s ease;
    }
    [data-ocid^="admin.contacts.item."]:hover,
    [data-ocid^="admin.membership.item."]:hover {
      transform: translateY(-1px);
    }
    .vbdf-admin-row-read {
      opacity: 0.72;
    }
    .vbdf-admin-row-unread {
      background: rgba(255, 153, 51, 0.08);
      box-shadow: inset 3px 0 0 #ff9933;
    }
    .vbdf-admin-badge {
      display: inline-flex;
      align-items: center;
      margin-left: 10px;
      padding: 5px 8px;
      border-radius: 999px;
      font-size: 0.68rem;
      font-weight: 800;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      vertical-align: middle;
    }
    .vbdf-admin-badge.unread {
      background: rgba(255, 153, 51, 0.18);
      color: #ffcf99;
    }
    .vbdf-admin-badge.read {
      background: rgba(255, 255, 255, 0.08);
      color: rgba(255, 255, 255, 0.62);
    }
    .vbdf-admin-row-action {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      border: 0;
      border-radius: 999px;
      padding: 8px 12px;
      font-size: 0.74rem;
      font-weight: 800;
      cursor: pointer;
      background: rgba(255, 255, 255, 0.08);
      color: #fff;
      white-space: nowrap;
    }
    .vbdf-admin-row-action:hover {
      background: rgba(255, 255, 255, 0.14);
    }
    .vbdf-detail-overlay {
      position: fixed;
      inset: 0;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 24px;
      background: rgba(6, 12, 24, 0.66);
      backdrop-filter: blur(10px);
      z-index: 9999;
    }
    .vbdf-detail-overlay[aria-hidden="false"] {
      display: flex;
    }
    .vbdf-detail-modal {
      width: min(940px, 100%);
      max-height: min(84vh, 860px);
      overflow: auto;
      border-radius: 28px;
      background: linear-gradient(180deg, rgba(15, 31, 58, 0.98), rgba(10, 22, 40, 0.98));
      color: #fff;
      border: 1px solid rgba(255, 255, 255, 0.1);
      box-shadow: 0 30px 90px rgba(0, 0, 0, 0.5);
      transform: translateY(12px) scale(0.98);
      opacity: 0;
      transition: transform 0.2s ease, opacity 0.2s ease;
    }
    .vbdf-detail-overlay[aria-hidden="false"] .vbdf-detail-modal {
      transform: translateY(0) scale(1);
      opacity: 1;
    }
    .vbdf-detail-header {
      display: flex;
      align-items: flex-start;
      justify-content: space-between;
      gap: 16px;
      padding: 24px 28px 16px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }
    .vbdf-detail-kicker {
      margin: 0 0 8px;
      color: #ff9933;
      text-transform: uppercase;
      letter-spacing: 0.18em;
      font-size: 0.74rem;
      font-weight: 700;
    }
    .vbdf-detail-title {
      margin: 0;
      font-size: 1.7rem;
      line-height: 1.2;
    }
    .vbdf-detail-subtitle {
      margin: 8px 0 0;
      color: rgba(255, 255, 255, 0.68);
      line-height: 1.6;
    }
    .vbdf-detail-close {
      border: 0;
      width: 42px;
      height: 42px;
      border-radius: 999px;
      background: rgba(255, 255, 255, 0.08);
      color: #fff;
      cursor: pointer;
      font-size: 1.3rem;
      line-height: 1;
      flex: 0 0 auto;
    }
    .vbdf-detail-body {
      padding: 22px 28px 28px;
    }
    .vbdf-detail-grid {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 14px;
    }
    .vbdf-detail-item {
      padding: 16px 18px;
      border-radius: 18px;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.08);
    }
    .vbdf-detail-label {
      display: block;
      margin-bottom: 8px;
      color: rgba(255, 255, 255, 0.56);
      font-size: 0.76rem;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      font-weight: 700;
    }
    .vbdf-detail-value {
      color: #fff;
      font-size: 0.98rem;
      line-height: 1.65;
      white-space: pre-wrap;
      word-break: break-word;
    }
    .vbdf-detail-footer {
      padding: 0 28px 28px;
      display: flex;
      justify-content: flex-end;
      gap: 12px;
      flex-wrap: wrap;
    }
    .vbdf-detail-button {
      border: 0;
      border-radius: 999px;
      padding: 12px 18px;
      font-weight: 700;
      cursor: pointer;
    }
    .vbdf-detail-button.primary {
      background: linear-gradient(135deg, #ff9933, #f07d00);
      color: #10213d;
    }
    .vbdf-detail-button.secondary {
      background: rgba(255, 255, 255, 0.08);
      color: #fff;
    }
    .vbdf-detail-button.danger {
      background: linear-gradient(135deg, #ff6b6b, #ff8a8a);
      color: #10213d;
    }
    .vbdf-delete-overlay {
      position: fixed;
      inset: 0;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 24px;
      background: rgba(6, 12, 24, 0.7);
      backdrop-filter: blur(10px);
      z-index: 10000;
    }
    .vbdf-delete-overlay[aria-hidden="false"] {
      display: flex;
    }
    .vbdf-delete-modal {
      width: min(520px, 100%);
      border-radius: 26px;
      background: linear-gradient(180deg, rgba(15, 31, 58, 0.98), rgba(10, 22, 40, 0.98));
      color: #fff;
      border: 1px solid rgba(255, 255, 255, 0.1);
      box-shadow: 0 30px 90px rgba(0, 0, 0, 0.5);
      padding: 24px;
      transform: translateY(12px) scale(0.98);
      opacity: 0;
      transition: transform 0.2s ease, opacity 0.2s ease;
    }
    .vbdf-delete-overlay[aria-hidden="false"] .vbdf-delete-modal {
      transform: translateY(0) scale(1);
      opacity: 1;
    }
    .vbdf-delete-kicker {
      margin: 0 0 8px;
      color: #ff9933;
      text-transform: uppercase;
      letter-spacing: 0.18em;
      font-size: 0.74rem;
      font-weight: 800;
    }
    .vbdf-delete-modal h3 {
      margin: 0;
      font-size: 1.35rem;
    }
    .vbdf-delete-modal p {
      margin: 12px 0 0;
      color: rgba(255, 255, 255, 0.74);
      line-height: 1.7;
    }
    .vbdf-delete-actions {
      display: flex;
      justify-content: flex-end;
      gap: 12px;
      margin-top: 22px;
      flex-wrap: wrap;
    }
    .vbdf-delete-actions button {
      border: 0;
      border-radius: 999px;
      padding: 12px 18px;
      font-weight: 800;
      cursor: pointer;
    }
    .vbdf-delete-actions .cancel {
      background: rgba(255, 255, 255, 0.08);
      color: #fff;
    }
    .vbdf-delete-actions .danger {
      background: linear-gradient(135deg, #ff6b6b, #ff8a8a);
      color: #10213d;
    }
    @media (max-width: 980px) {
      .vbdf-admin-stats {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }
    @media (max-width: 720px) {
      .vbdf-admin-stats {
        grid-template-columns: 1fr;
      }
      .vbdf-admin-toolbar {
        flex-direction: column;
        align-items: stretch;
      }
      .vbdf-detail-grid {
        grid-template-columns: 1fr;
      }
      .vbdf-detail-header,
      .vbdf-detail-body,
      .vbdf-detail-footer {
        padding-left: 18px;
        padding-right: 18px;
      }
    }
  `;
  document.head.appendChild(style);

  const statsShell = document.createElement("section");
  statsShell.className = "vbdf-admin-stats";
  statsShell.innerHTML = `
    <article class="vbdf-admin-stat"><p class="vbdf-admin-stat-kicker">Loading</p><strong>--</strong><span>Preparing dashboard metrics.</span></article>
    <article class="vbdf-admin-stat"><p class="vbdf-admin-stat-kicker">Loading</p><strong>--</strong><span>Preparing dashboard metrics.</span></article>
    <article class="vbdf-admin-stat"><p class="vbdf-admin-stat-kicker">Loading</p><strong>--</strong><span>Preparing dashboard metrics.</span></article>
    <article class="vbdf-admin-stat"><p class="vbdf-admin-stat-kicker">Loading</p><strong>--</strong><span>Preparing dashboard metrics.</span></article>
  `;

  const toolbar = document.createElement("div");
  toolbar.className = "vbdf-admin-toolbar";
  toolbar.innerHTML = `
    <div data-vbdf-admin-summary>Refreshing dashboard data...</div>
    <button class="vbdf-admin-refresh" type="button">Refresh Dashboard</button>
  `;

  function mountDashboardChrome() {
    const main = document.querySelector("main");
    if (!main) return false;
    if (!statsShell.isConnected) main.before(statsShell);
    if (!toolbar.isConnected) statsShell.after(toolbar);
    return true;
  }

  if (!mountDashboardChrome()) {
    const observer = new MutationObserver(() => {
      if (mountDashboardChrome()) observer.disconnect();
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
    setTimeout(() => observer.disconnect(), 10000);
  }

  const overlay = document.createElement("div");
  overlay.className = "vbdf-detail-overlay";
  overlay.setAttribute("aria-hidden", "true");
  overlay.innerHTML = `
    <div class="vbdf-detail-modal" role="dialog" aria-modal="true" aria-labelledby="vbdf-detail-title">
      <div class="vbdf-detail-header">
        <div>
          <p class="vbdf-detail-kicker">VBDF Admin Detail View</p>
          <h2 class="vbdf-detail-title" id="vbdf-detail-title">Submission Details</h2>
          <p class="vbdf-detail-subtitle" id="vbdf-detail-subtitle"></p>
        </div>
        <button class="vbdf-detail-close" type="button" aria-label="Close detail view">x</button>
      </div>
      <div class="vbdf-detail-body">
        <div class="vbdf-detail-grid" id="vbdf-detail-grid"></div>
      </div>
      <div class="vbdf-detail-footer">
        <button class="vbdf-detail-button secondary" type="button" data-vbdf-close>Close</button>
        <button class="vbdf-detail-button secondary" type="button" data-vbdf-copy>Copy Text</button>
        <button class="vbdf-detail-button primary" type="button" data-vbdf-read>Mark as read</button>
        <button class="vbdf-detail-button danger" type="button" data-vbdf-delete style="display:none">Delete Record</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  const deleteOverlay = document.createElement("div");
  deleteOverlay.className = "vbdf-delete-overlay";
  deleteOverlay.setAttribute("aria-hidden", "true");
  deleteOverlay.innerHTML = `
    <div class="vbdf-delete-modal" role="dialog" aria-modal="true" aria-labelledby="vbdf-delete-title">
      <p class="vbdf-delete-kicker">Confirm deletion</p>
      <h3 id="vbdf-delete-title">Delete this record?</h3>
      <p id="vbdf-delete-body">This action cannot be undone.</p>
      <div class="vbdf-delete-actions">
        <button class="cancel" type="button" data-vbdf-delete-cancel>Cancel</button>
        <button class="danger" type="button" data-vbdf-delete-confirm>Delete</button>
      </div>
    </div>
  `;
  document.body.appendChild(deleteOverlay);

  const titleEl = overlay.querySelector("#vbdf-detail-title");
  const subtitleEl = overlay.querySelector("#vbdf-detail-subtitle");
  const gridEl = overlay.querySelector("#vbdf-detail-grid");
  const closeButtons = overlay.querySelectorAll(".vbdf-detail-close, [data-vbdf-close]");
  const copyButton = overlay.querySelector("[data-vbdf-copy]");
  const deleteButton = overlay.querySelector("[data-vbdf-delete]");
  const readButton = overlay.querySelector("[data-vbdf-read]");
  const deleteCancelButton = deleteOverlay.querySelector("[data-vbdf-delete-cancel]");
  const deleteConfirmButton = deleteOverlay.querySelector("[data-vbdf-delete-confirm]");
  const deleteBody = deleteOverlay.querySelector("#vbdf-delete-body");
  const summaryNode = toolbar.querySelector("[data-vbdf-admin-summary]");
  const refreshButton = toolbar.querySelector(".vbdf-admin-refresh");

  let lastPlainText = "";
  let currentDelete = null;
  let currentReadTarget = null;
  let enhancing = false;

  const escapeHtml = (value) =>
    String(value || "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");

  async function fetchAdminCollection(path) {
    const response = await fetch(path, { headers: createAuthHeaders() });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || `Failed to load ${path}`);
    return Array.isArray(result.items) ? result.items : [];
  }

  async function refreshAdminData() {
    const [contacts, membership, newsletter, blogs] = await Promise.all([
      fetchAdminCollection("/api/admin/contacts"),
      fetchAdminCollection("/api/admin/membership"),
      fetchAdminCollection("/api/admin/newsletter"),
      fetchAdminCollection("/api/admin/blogs"),
    ]);
    state.contacts = contacts;
    state.membership = membership;
    state.newsletter = newsletter;
    state.blogs = blogs;
  }

  function renderStats() {
    const unreadContacts = state.contacts.filter((item) => !item.read).length;
    const unreadMembership = state.membership.filter((item) => !item.read).length;
    const unreadNewsletter = state.newsletter.filter((item) => !item.read).length;
    const contentCount = state.blogs.length;

    statsShell.innerHTML = `
      <article class="vbdf-admin-stat">
        <p class="vbdf-admin-stat-kicker">Inbox</p>
        <strong>${state.contacts.length}</strong>
        <span>${unreadContacts} unread contact submissions waiting for review.</span>
      </article>
      <article class="vbdf-admin-stat">
        <p class="vbdf-admin-stat-kicker">Membership</p>
        <strong>${state.membership.length}</strong>
        <span>${unreadMembership} unread membership inquiries from the website.</span>
      </article>
      <article class="vbdf-admin-stat">
        <p class="vbdf-admin-stat-kicker">Audience</p>
        <strong>${state.newsletter.length}</strong>
        <span>${unreadNewsletter} unread newsletter signups captured recently.</span>
      </article>
      <article class="vbdf-admin-stat">
        <p class="vbdf-admin-stat-kicker">Content</p>
        <strong>${contentCount}</strong>
        <span>Published blog and update entries managed from this dashboard.</span>
      </article>
    `;

    summaryNode.textContent = `Unread queue: ${unreadContacts + unreadMembership + unreadNewsletter} items across contact, membership, and newsletter records.`;
  }

  function getRecord(type, index) {
    if (type === "contact") return state.contacts[index];
    if (type === "membership") return state.membership[index];
    return null;
  }

  async function toggleRead(endpoint, read) {
    const response = await fetch(endpoint, {
      method: "PATCH",
      headers: createAuthHeaders({ "Content-Type": "application/json" }),
      body: JSON.stringify({ read }),
    });
    const result = await response.json();
    if (!response.ok) throw new Error(result.message || "Unable to update read status.");
    await loadAndEnhance();
    return result;
  }

  function decorateTableRows() {
    const groups = [
      { selector: '[data-ocid^="admin.contacts.item."]', type: "contact" },
      { selector: '[data-ocid^="admin.membership.item."]', type: "membership" },
    ];

    groups.forEach(({ selector, type }) => {
      document.querySelectorAll(selector).forEach((row, index) => {
        const record = getRecord(type, index);
        if (!record) return;

        row.classList.toggle("vbdf-admin-row-read", !!record.read);
        row.classList.toggle("vbdf-admin-row-unread", !record.read);

        const cells = row.querySelectorAll("td");
        const titleCell = cells[1] || cells[0];
        const actionCell = cells[cells.length - 1];
        if (!titleCell || !actionCell) return;

        let badge = row.querySelector(".vbdf-admin-badge");
        if (!badge) {
          badge = document.createElement("span");
          badge.className = "vbdf-admin-badge";
          titleCell.appendChild(badge);
        }
        badge.className = `vbdf-admin-badge ${record.read ? "read" : "unread"}`;
        badge.textContent = record.read ? "Read" : "Unread";

        let action = row.querySelector(".vbdf-admin-row-action");
        if (!action) {
          const shell = document.createElement("div");
          action = document.createElement("button");
          action.type = "button";
          action.className = "vbdf-admin-row-action";
          action.addEventListener("click", async (event) => {
            event.stopPropagation();
            try {
              action.disabled = true;
              action.textContent = "Saving...";
              await toggleRead(`/api/admin/${type === "contact" ? "contacts" : "membership"}/${encodeURIComponent(record.id)}/read`, !record.read);
            } catch (error) {
              nativeAlert(error.message || "Unable to update read status.");
            } finally {
              action.disabled = false;
            }
          });
          shell.appendChild(action);
          actionCell.appendChild(shell);
        }
        action.textContent = record.read ? "Mark unread" : "Mark read";
      });
    });
  }

  function openModal({ title, subtitle, fields, plainText, deleteTarget, readTarget }) {
    titleEl.textContent = title;
    subtitleEl.textContent = subtitle || "";
    gridEl.innerHTML = fields
      .map(
        (field) => `
          <div class="vbdf-detail-item">
            <span class="vbdf-detail-label">${field.label}</span>
            <div class="vbdf-detail-value">${field.value}</div>
          </div>
        `,
      )
      .join("");
    lastPlainText = plainText || "";
    currentDelete = deleteTarget || null;
    currentReadTarget = readTarget || null;
    deleteButton.style.display = currentDelete ? "" : "none";
    readButton.style.display = currentReadTarget ? "" : "none";
    if (currentReadTarget) {
      readButton.textContent = currentReadTarget.read ? "Mark as unread" : "Mark as read";
    }
    overlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal() {
    overlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function openDeleteModal() {
    if (!currentDelete) return;
    deleteBody.textContent = `Delete ${currentDelete.label}? This will permanently remove the selected record.`;
    deleteOverlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeDeleteModal() {
    deleteOverlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  closeButtons.forEach((button) => button.addEventListener("click", closeModal));
  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) closeModal();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && overlay.getAttribute("aria-hidden") === "false") closeModal();
    if (event.key === "Escape" && deleteOverlay.getAttribute("aria-hidden") === "false") closeDeleteModal();
  });

  copyButton.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(lastPlainText);
      copyButton.textContent = "Copied";
      setTimeout(() => {
        copyButton.textContent = "Copy Text";
      }, 1200);
    } catch {
      nativeAlert("Copy failed. Please select the text manually.");
    }
  });

  readButton.addEventListener("click", async () => {
    if (!currentReadTarget) return;
    const nextRead = !currentReadTarget.read;
    readButton.disabled = true;
    readButton.textContent = nextRead ? "Marking..." : "Updating...";
    try {
      await toggleRead(currentReadTarget.endpoint, nextRead);
      currentReadTarget.read = nextRead;
      readButton.textContent = nextRead ? "Mark as unread" : "Mark as read";
    } catch (error) {
      nativeAlert(error.message || "Unable to update read status.");
    } finally {
      readButton.disabled = false;
    }
  });

  deleteButton.addEventListener("click", openDeleteModal);
  deleteOverlay.addEventListener("click", (event) => {
    if (event.target === deleteOverlay) closeDeleteModal();
  });
  deleteCancelButton.addEventListener("click", closeDeleteModal);
  deleteConfirmButton.addEventListener("click", async () => {
    if (!currentDelete) return;
    deleteConfirmButton.disabled = true;
    deleteConfirmButton.textContent = "Deleting...";
    try {
      const response = await fetch(currentDelete.endpoint, {
        method: "DELETE",
        headers: createAuthHeaders(),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Delete failed.");
      closeDeleteModal();
      closeModal();
      await loadAndEnhance();
    } catch (error) {
      nativeAlert(error.message || "Unable to delete record.");
    } finally {
      deleteConfirmButton.disabled = false;
      deleteConfirmButton.textContent = "Delete";
    }
  });

  function parseAlertMessage(message) {
    const lines = String(message || "").split("\n").map((line) => line.trim());
    const title = lines[0] || "Submission Details";
    const pairs = {};
    for (const line of lines.slice(1)) {
      const index = line.indexOf(":");
      if (index === -1) continue;
      pairs[line.slice(0, index).trim().toLowerCase()] = line.slice(index + 1).trim();
    }

    if (title.startsWith("Membership Inquiry")) {
      const record = state.membership.find((item) => item.id === pairs.id) || {};
      return {
        title: "Membership Inquiry Details",
        subtitle: "Full membership information submitted from the website form.",
        plainText: lines.join("\n"),
        deleteTarget: pairs.id
          ? { endpoint: `/api/admin/membership/${encodeURIComponent(pairs.id)}`, label: "membership inquiry" }
          : null,
        readTarget: pairs.id
          ? { endpoint: `/api/admin/membership/${encodeURIComponent(pairs.id)}/read`, read: !!record.read }
          : null,
        fields: [
          { label: "Record ID", value: escapeHtml(pairs.id || "-") },
          { label: "Name", value: escapeHtml(pairs.name || "-") },
          { label: "Email", value: escapeHtml(pairs.email || "-") },
          { label: "Phone", value: escapeHtml(pairs.phone || "-") },
          { label: "Organization", value: escapeHtml(pairs.organization || "-") },
          { label: "Role", value: escapeHtml(pairs.role || "-") },
          { label: "Area of Interest", value: escapeHtml(pairs["area of interest"] || "-") },
          { label: "Submitted", value: escapeHtml(pairs.submitted || record.createdAt || "-") },
        ],
      };
    }

    if (title.startsWith("Contact Submission")) {
      const record = state.contacts.find((item) => item.id === pairs.id) || {};
      return {
        title: "Contact Submission Details",
        subtitle: "Full contact message submitted from the website form.",
        plainText: lines.join("\n"),
        deleteTarget: pairs.id
          ? { endpoint: `/api/admin/contacts/${encodeURIComponent(pairs.id)}`, label: "contact submission" }
          : null,
        readTarget: pairs.id
          ? { endpoint: `/api/admin/contacts/${encodeURIComponent(pairs.id)}/read`, read: !!record.read }
          : null,
        fields: [
          { label: "Record ID", value: escapeHtml(pairs.id || "-") },
          { label: "Name", value: escapeHtml(pairs.name || "-") },
          { label: "Email", value: escapeHtml(pairs.email || "-") },
          { label: "Phone", value: escapeHtml(pairs.phone || "-") },
          { label: "Organization", value: escapeHtml(pairs.organization || "-") },
          { label: "Subject", value: escapeHtml(pairs.subject || "-") },
          { label: "Message", value: escapeHtml(pairs.message || "-") },
        ],
      };
    }

    return null;
  }

  window.alert = (message) => {
    const parsed = parseAlertMessage(message);
    if (parsed) {
      openModal(parsed);
      return;
    }
    nativeAlert(message);
  };

  async function loadAndEnhance() {
    if (enhancing) return;
    enhancing = true;
    summaryNode.textContent = "Refreshing dashboard data...";
    refreshButton.disabled = true;
    refreshButton.textContent = "Refreshing...";
    try {
      await refreshAdminData();
      renderStats();
      decorateTableRows();
      summaryNode.textContent = `Dashboard refreshed at ${new Date().toLocaleTimeString()}.`;
    } catch (error) {
      summaryNode.textContent = error.message || "Unable to refresh dashboard data.";
    } finally {
      refreshButton.disabled = false;
      refreshButton.textContent = "Refresh Dashboard";
      enhancing = false;
    }
  }

  refreshButton.addEventListener("click", loadAndEnhance);

  const observer = new MutationObserver(() => {
    decorateTableRows();
    mountDashboardChrome();
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });

  loadAndEnhance();
})();

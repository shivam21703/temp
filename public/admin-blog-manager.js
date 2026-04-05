(() => {
  if (!location.pathname.startsWith("/admin")) return;
  if (window.__vbdfAdminBlogManagerLoaded) return;
  window.__vbdfAdminBlogManagerLoaded = true;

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

  const style = document.createElement("style");
  style.textContent = `
    .vbdf-blog-admin-shell {
      width: min(1180px, calc(100% - 2rem));
      margin: 32px auto 80px;
      border-radius: 30px;
      background: linear-gradient(180deg, rgba(15, 31, 58, 0.98), rgba(10, 22, 40, 0.98));
      color: #fff;
      border: 1px solid rgba(255, 255, 255, 0.1);
      box-shadow: 0 30px 90px rgba(0, 0, 0, 0.36);
      overflow: hidden;
    }
    .vbdf-blog-admin-header {
      padding: 26px 28px 18px;
      border-bottom: 1px solid rgba(255, 255, 255, 0.08);
    }
    .vbdf-blog-admin-kicker {
      margin: 0 0 8px;
      color: #ff9933;
      text-transform: uppercase;
      letter-spacing: 0.18em;
      font-size: 0.74rem;
      font-weight: 800;
    }
    .vbdf-blog-admin-header h2 {
      margin: 0;
      font-size: clamp(1.5rem, 2.2vw, 2.3rem);
    }
    .vbdf-blog-admin-header p {
      margin: 10px 0 0;
      color: rgba(255, 255, 255, 0.72);
      line-height: 1.7;
      max-width: 760px;
    }
    .vbdf-blog-admin-grid {
      display: grid;
      grid-template-columns: 1.05fr 0.95fr;
      gap: 18px;
      padding: 24px 28px 28px;
    }
    .vbdf-blog-admin-card {
      border-radius: 24px;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.08);
      padding: 18px;
    }
    .vbdf-blog-admin-card h3 {
      margin: 0 0 14px;
      font-size: 1.05rem;
    }
    .vbdf-blog-mini-stats {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 12px;
      margin-bottom: 18px;
    }
    .vbdf-blog-mini-stat {
      border-radius: 18px;
      padding: 14px;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.08);
    }
    .vbdf-blog-mini-stat span {
      display: block;
      color: rgba(255, 255, 255, 0.6);
      font-size: 0.72rem;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      font-weight: 800;
      margin-bottom: 8px;
    }
    .vbdf-blog-mini-stat strong {
      font-size: 1.5rem;
      line-height: 1;
    }
    .vbdf-blog-form {
      display: grid;
      gap: 12px;
    }
    .vbdf-blog-form .row {
      display: grid;
      grid-template-columns: repeat(2, minmax(0, 1fr));
      gap: 12px;
    }
    .vbdf-blog-form label {
      display: grid;
      gap: 6px;
      color: rgba(255, 255, 255, 0.82);
      font-size: 0.82rem;
      font-weight: 700;
    }
    .vbdf-blog-form input,
    .vbdf-blog-form select,
    .vbdf-blog-form textarea {
      width: 100%;
      border: 1px solid rgba(255, 255, 255, 0.1);
      background: rgba(255, 255, 255, 0.06);
      color: #fff;
      border-radius: 14px;
      padding: 12px 14px;
      outline: none;
      font: inherit;
    }
    .vbdf-blog-form textarea {
      min-height: 132px;
      resize: vertical;
    }
    .vbdf-blog-hints {
      display: flex;
      justify-content: space-between;
      gap: 10px;
      color: rgba(255, 255, 255, 0.58);
      font-size: 0.78rem;
    }
    .vbdf-blog-preview {
      border-radius: 18px;
      padding: 16px;
      background: rgba(255, 255, 255, 0.04);
      border: 1px solid rgba(255, 255, 255, 0.08);
      display: grid;
      gap: 10px;
    }
    .vbdf-blog-preview-tag {
      display: inline-flex;
      width: fit-content;
      padding: 6px 10px;
      border-radius: 999px;
      background: rgba(244, 162, 58, 0.14);
      color: #ffcc85;
      font-size: 0.72rem;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.12em;
    }
    .vbdf-blog-preview h4 {
      margin: 0;
      font-size: 1.1rem;
      line-height: 1.35;
    }
    .vbdf-blog-preview p {
      margin: 0;
      color: rgba(255, 255, 255, 0.72);
      line-height: 1.7;
    }
    .vbdf-blog-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      align-items: center;
    }
    .vbdf-blog-actions button {
      border: 0;
      border-radius: 999px;
      padding: 12px 18px;
      font-weight: 800;
      cursor: pointer;
    }
    .vbdf-blog-actions .primary {
      background: linear-gradient(135deg, #f4a23a, #ffbf5c);
      color: #10213b;
    }
    .vbdf-blog-actions .secondary {
      background: rgba(255, 255, 255, 0.08);
      color: #fff;
    }
    .vbdf-blog-status {
      min-height: 1.3em;
      color: #ffcf99;
      font-size: 0.92rem;
      margin-top: 4px;
    }
    .vbdf-blog-list {
      display: grid;
      gap: 12px;
      max-height: 760px;
      overflow: auto;
      padding-right: 4px;
    }
    .vbdf-blog-item {
      border-radius: 20px;
      background: rgba(255, 255, 255, 0.05);
      border: 1px solid rgba(255, 255, 255, 0.08);
      padding: 16px;
      display: grid;
      gap: 8px;
    }
    .vbdf-blog-item-top {
      display: flex;
      justify-content: space-between;
      gap: 12px;
      align-items: flex-start;
    }
    .vbdf-blog-tag {
      display: inline-flex;
      align-items: center;
      width: fit-content;
      padding: 6px 10px;
      border-radius: 999px;
      background: rgba(244, 162, 58, 0.14);
      color: #ffcc85;
      font-size: 0.72rem;
      font-weight: 800;
      text-transform: uppercase;
      letter-spacing: 0.12em;
    }
    .vbdf-blog-item h4 {
      margin: 6px 0 0;
      font-size: 1.02rem;
      line-height: 1.35;
    }
    .vbdf-blog-item p {
      margin: 0;
      color: rgba(255, 255, 255, 0.7);
      line-height: 1.65;
    }
    .vbdf-blog-meta {
      display: flex;
      justify-content: space-between;
      gap: 12px;
      align-items: center;
      color: rgba(255, 255, 255, 0.64);
      font-size: 0.82rem;
    }
    .vbdf-blog-delete {
      border: 0;
      border-radius: 999px;
      padding: 10px 14px;
      background: rgba(255, 80, 80, 0.16);
      color: #ff9393;
      font-weight: 800;
      cursor: pointer;
    }
    .vbdf-blog-empty {
      padding: 18px;
      border-radius: 18px;
      border: 1px dashed rgba(255, 255, 255, 0.16);
      color: rgba(255, 255, 255, 0.65);
    }
    .vbdf-delete-overlay {
      position: fixed;
      inset: 0;
      display: none;
      align-items: center;
      justify-content: center;
      padding: 24px;
      background: rgba(4, 10, 20, 0.7);
      backdrop-filter: blur(10px);
      z-index: 10000;
    }
    .vbdf-delete-overlay[aria-hidden="false"] {
      display: flex;
    }
    .vbdf-delete-modal {
      width: min(520px, 100%);
      border-radius: 26px;
      background: linear-gradient(180deg, rgba(15, 31, 58, 0.98), rgba(9, 20, 38, 0.98));
      border: 1px solid rgba(255, 255, 255, 0.1);
      box-shadow: 0 30px 90px rgba(0, 0, 0, 0.45);
      color: #fff;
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
      color: rgba(255, 255, 255, 0.75);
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
      .vbdf-blog-admin-grid {
        grid-template-columns: 1fr;
      }
      .vbdf-blog-form .row,
      .vbdf-blog-mini-stats {
        grid-template-columns: 1fr;
      }
    }
  `;
  document.head.appendChild(style);

  const section = document.createElement("section");
  section.className = "vbdf-blog-admin-shell";
  section.innerHTML = `
    <div class="vbdf-blog-admin-header">
      <p class="vbdf-blog-admin-kicker">VBDF Admin</p>
      <h2>Content Manager</h2>
      <p>
        Publish blogs, articles, newsletters, notes, and updates from one
        polished workspace. The manager keeps the current setup intact and
        feeds the existing blogs page automatically.
      </p>
    </div>
    <div class="vbdf-blog-admin-grid">
      <div class="vbdf-blog-admin-card">
        <div class="vbdf-blog-mini-stats" id="vbdfBlogMiniStats">
          <div class="vbdf-blog-mini-stat"><span>Total</span><strong>--</strong></div>
          <div class="vbdf-blog-mini-stat"><span>Blogs</span><strong>--</strong></div>
          <div class="vbdf-blog-mini-stat"><span>Articles</span><strong>--</strong></div>
        </div>
        <h3>Create a new entry</h3>
        <form id="vbdfBlogForm" class="vbdf-blog-form">
          <div class="row">
            <label>
              Type
              <select name="type" required>
                <option value="blog">Blog</option>
                <option value="article">Article</option>
                <option value="newsletter">Newsletter</option>
                <option value="quote">Quote</option>
                <option value="announcement">Announcement</option>
                <option value="event">Event</option>
                <option value="report">Report</option>
                <option value="insight">Insight</option>
                <option value="spotlight">Spotlight</option>
                <option value="press release">Press Release</option>
                <option value="note">Note</option>
              </select>
            </label>
            <label>
              Category
              <input name="category" placeholder="Governance, People, Innovation..." />
            </label>
          </div>
          <label>
            Title
            <input name="title" placeholder="Write the headline here" required />
          </label>
          <label>
            Summary
            <textarea name="summary" placeholder="Short preview shown in the card"></textarea>
          </label>
          <div class="vbdf-blog-hints">
            <span data-summary-count>0 characters</span>
            <span>Leave blank to auto-generate from content.</span>
          </div>
          <label>
            Full Content
            <textarea name="content" placeholder="Full post, quote, or article body" required></textarea>
          </label>
          <div class="vbdf-blog-hints">
            <span data-content-count>0 words</span>
            <span data-readtime-preview>Estimated read time: 1 min read</span>
          </div>
          <div class="row">
            <label>
              Author
              <input name="author" placeholder="Editorial Desk / Your Name" />
            </label>
            <label>
              Read Time
              <input name="readTime" placeholder="4 min read" />
            </label>
          </div>
          <div class="row">
            <label>
              Image URL or path
              <input name="image" placeholder="/assets/generated/hero-viksit-bharat-local.png" />
            </label>
            <label>
              Upload image from PC
              <input name="imageFile" type="file" accept="image/*" />
            </label>
          </div>
          <label>
            Optional Link
            <input name="link" placeholder="https://..." />
          </label>
          <div class="vbdf-blog-preview" id="vbdfBlogPreview">
            <span class="vbdf-blog-preview-tag">Preview</span>
            <h4>Your title will appear here</h4>
            <p>Your summary preview will update as you type.</p>
          </div>
          <div class="vbdf-blog-actions">
            <button class="primary" type="submit">Publish Entry</button>
            <button class="secondary" type="button" data-refresh>Refresh List</button>
            <button class="secondary" type="button" data-reset>Reset Form</button>
          </div>
          <div class="vbdf-blog-status" id="vbdfBlogStatus" aria-live="polite"></div>
        </form>
      </div>
      <div class="vbdf-blog-admin-card">
        <h3>Current entries</h3>
        <div id="vbdfBlogList" class="vbdf-blog-list"></div>
      </div>
    </div>
  `;
  document.body.appendChild(section);

  const overlay = document.createElement("div");
  overlay.className = "vbdf-delete-overlay";
  overlay.setAttribute("aria-hidden", "true");
  overlay.innerHTML = `
    <div class="vbdf-delete-modal" role="dialog" aria-modal="true" aria-labelledby="vbdf-delete-title">
      <p class="vbdf-delete-kicker">Confirm deletion</p>
      <h3 id="vbdf-delete-title">Delete this blog entry?</h3>
      <p id="vbdf-delete-body">This will permanently remove the selected post from the blog page and admin list.</p>
      <div class="vbdf-delete-actions">
        <button class="cancel" type="button" data-vbdf-cancel>Cancel</button>
        <button class="danger" type="button" data-vbdf-confirm>Delete</button>
      </div>
    </div>
  `;
  document.body.appendChild(overlay);

  const form = section.querySelector("#vbdfBlogForm");
  const status = section.querySelector("#vbdfBlogStatus");
  const list = section.querySelector("#vbdfBlogList");
  const refreshButton = section.querySelector("[data-refresh]");
  const resetButton = section.querySelector("[data-reset]");
  const summaryCount = section.querySelector("[data-summary-count]");
  const contentCount = section.querySelector("[data-content-count]");
  const readtimePreview = section.querySelector("[data-readtime-preview]");
  const preview = section.querySelector("#vbdfBlogPreview");
  const miniStats = section.querySelector("#vbdfBlogMiniStats");
  const deleteCancelButton = overlay.querySelector("[data-vbdf-cancel]");
  const deleteConfirmButton = overlay.querySelector("[data-vbdf-confirm]");
  const deleteBody = overlay.querySelector("#vbdf-delete-body");
  let pendingDelete = null;

  function escapeHtml(value) {
    return String(value || "")
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#39;");
  }

  function inferReadTime(text) {
    const words = String(text || "").trim().split(/\s+/).filter(Boolean).length;
    const minutes = Math.max(1, Math.ceil(words / 180));
    return `${minutes} min read`;
  }

  function syncPreview() {
    const data = Object.fromEntries(new FormData(form).entries());
    const title = (data.title || "").trim() || "Your title will appear here";
    const summary = (data.summary || "").trim() || (data.content || "").trim().slice(0, 160) || "Your summary preview will update as you type.";
    const type = (data.type || "blog").toString();
    const summaryChars = (data.summary || "").toString().trim().length;
    const words = (data.content || "").toString().trim().split(/\s+/).filter(Boolean).length;

    preview.innerHTML = `
      <span class="vbdf-blog-preview-tag">${escapeHtml(type)}</span>
      <h4>${escapeHtml(title)}</h4>
      <p>${escapeHtml(summary)}</p>
    `;
    summaryCount.textContent = `${summaryChars} characters`;
    contentCount.textContent = `${words} words`;
    readtimePreview.textContent = `Estimated read time: ${inferReadTime(data.content)}`;
  }

  function openDeleteModal(item) {
    pendingDelete = item || null;
    if (!pendingDelete) return;
    deleteBody.textContent = `Delete "${pendingDelete.title || "this entry"}" from the blog page? This cannot be undone.`;
    overlay.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeDeleteModal() {
    pendingDelete = null;
    overlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  }

  function renderMiniStats(items) {
    const blogCount = items.filter((item) => String(item.type || "").toLowerCase() === "blog").length;
    const articleCount = items.filter((item) => String(item.type || "").toLowerCase() === "article").length;
    miniStats.innerHTML = `
      <div class="vbdf-blog-mini-stat"><span>Total</span><strong>${items.length}</strong></div>
      <div class="vbdf-blog-mini-stat"><span>Blogs</span><strong>${blogCount}</strong></div>
      <div class="vbdf-blog-mini-stat"><span>Articles</span><strong>${articleCount}</strong></div>
    `;
  }

  function renderItems(items) {
    renderMiniStats(items);
    if (!items.length) {
      list.innerHTML = `<div class="vbdf-blog-empty">No blog entries yet. Publish the first one using the form.</div>`;
      return;
    }

    list.innerHTML = items
      .map(
        (item) => `
          <article class="vbdf-blog-item">
            <div class="vbdf-blog-item-top">
              <div>
                <span class="vbdf-blog-tag">${escapeHtml(item.category || item.type || "post")}</span>
                <h4>${escapeHtml(item.title || "Untitled")}</h4>
              </div>
              <button class="vbdf-blog-delete" type="button" data-delete="${escapeHtml(item.id)}" data-title="${escapeHtml(item.title || "Untitled")}">Delete</button>
            </div>
            <p>${escapeHtml(item.summary || item.content || "")}</p>
            <div class="vbdf-blog-meta">
              <span>${escapeHtml(item.author || "Editorial Desk")}</span>
              <span>${escapeHtml(item.readTime || "4 min read")}</span>
            </div>
          </article>
        `,
      )
      .join("");

    list.querySelectorAll("[data-delete]").forEach((button) => {
      button.addEventListener("click", () => {
        const id = button.getAttribute("data-delete");
        const title = button.getAttribute("data-title") || "Untitled";
        if (!id) return;
        openDeleteModal({ id, title, button });
      });
    });
  }

  async function loadEntries() {
    status.textContent = "Loading entries...";
    try {
      const response = await fetch("/api/admin/blogs", {
        headers: createAuthHeaders(),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Unable to load entries.");
      const items = Array.isArray(result.items) ? result.items : [];
      renderItems(items);
      status.textContent = `Loaded ${items.length} entries.`;
    } catch (error) {
      list.innerHTML = `<div class="vbdf-blog-empty">Failed to load blog entries.</div>`;
      status.textContent = error.message || "Failed to load entries.";
    }
  }

  function validateForm(data) {
    if (!String(data.title || "").trim()) return "Title is required.";
    if (!String(data.content || "").trim()) return "Full content is required.";
    if (String(data.content || "").trim().length < 20) return "Content should be a little more descriptive before publishing.";
    if (String(data.link || "").trim() && !/^https?:\/\//i.test(String(data.link).trim())) {
      return "Optional link must start with http:// or https://";
    }
    return "";
  }

  form.addEventListener("input", syncPreview);
  syncPreview();

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    const plain = Object.fromEntries(new FormData(form).entries());
    const validationError = validateForm(plain);
    if (validationError) {
      status.textContent = validationError;
      return;
    }

    const formData = new FormData(form);
    const content = String(plain.content || "").trim();
    if (!String(plain.summary || "").trim()) {
      formData.set("summary", content.slice(0, 180));
    }
    if (!String(plain.readTime || "").trim()) {
      formData.set("readTime", inferReadTime(content));
    }

    status.textContent = "Publishing...";
    try {
      const response = await fetch("/api/admin/blogs", {
        method: "POST",
        headers: createAuthHeaders(),
        body: formData,
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Unable to publish entry.");
      form.reset();
      syncPreview();
      status.textContent = result.message || "Published successfully.";
      await loadEntries();
    } catch (error) {
      status.textContent = error.message || "Publish failed.";
    }
  });

  resetButton.addEventListener("click", () => {
    form.reset();
    syncPreview();
    status.textContent = "Form cleared.";
  });

  overlay.addEventListener("click", (event) => {
    if (event.target === overlay) closeDeleteModal();
  });
  deleteCancelButton.addEventListener("click", closeDeleteModal);
  deleteConfirmButton.addEventListener("click", async () => {
    if (!pendingDelete) return;
    const { id, button } = pendingDelete;
    if (button) button.disabled = true;
    deleteConfirmButton.disabled = true;
    deleteConfirmButton.textContent = "Deleting...";
    try {
      const response = await fetch(`/api/admin/blogs/${encodeURIComponent(id)}`, {
        method: "DELETE",
        headers: createAuthHeaders(),
      });
      const result = await response.json();
      if (!response.ok) throw new Error(result.message || "Delete failed.");
      closeDeleteModal();
      status.textContent = result.message || "Deleted successfully.";
      await loadEntries();
    } catch (error) {
      status.textContent = error.message || "Unable to delete entry.";
    } finally {
      deleteConfirmButton.disabled = false;
      deleteConfirmButton.textContent = "Delete";
      if (button) button.disabled = false;
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && overlay.getAttribute("aria-hidden") === "false") {
      closeDeleteModal();
    }
  });

  refreshButton.addEventListener("click", loadEntries);
  loadEntries();
})();

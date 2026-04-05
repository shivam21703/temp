(() => {
  if (location.pathname.startsWith("/admin")) return;
  if (document.querySelector("#blogs")) return;

  const posts = [
    {
      category: "Blog",
      title: "Why Viksit Bharat 2047 needs both growth and dignity",
      excerpt:
        "A developed India is not just a larger economy. It is a society where opportunity, public services, and civic trust grow together.",
      meta: "6 min read",
    },
    {
      category: "Article",
      title: "How partnerships translate policy into action",
      excerpt:
        "From multilateral alliances to district-level coordination, effective partnerships make national missions practical and measurable.",
      meta: "4 min read",
    },
    {
      category: "Newsletter",
      title: "Monthly insights for mission builders",
      excerpt:
        "Subscribe to receive program updates, research notes, and leadership reflections delivered straight to your inbox.",
      meta: "Every month",
      cta: true,
    },
  ];

  const section = document.createElement("section");
  section.id = "blogs";
  section.innerHTML = `
    <div class="vbdf-blogs-shell">
      <div class="vbdf-blogs-head">
        <div class="vbdf-blogs-kicker">Insights</div>
        <h2>Our Blogs, Articles & Newsletter</h2>
        <p>Read stories, thought pieces, and updates that explain the mission, the ideas behind it, and the people shaping it.</p>
      </div>

      <div class="vbdf-blogs-grid">
        ${posts
          .map(
            (post) => `
              <article class="vbdf-blog-card ${post.cta ? "newsletter-card" : ""}">
                <div class="vbdf-blog-badge">${post.category}</div>
                <h3>${post.title}</h3>
                <p>${post.excerpt}</p>
                <div class="vbdf-blog-footer">
                  <span>${post.meta}</span>
                  ${
                    post.cta
                      ? '<a href="#contact" class="vbdf-blog-link">Subscribe now</a>'
                      : '<a href="#contact" class="vbdf-blog-link">Read more</a>'
                  }
                </div>
              </article>
            `
          )
          .join("")}
      </div>
    </div>
  `;

  const style = document.createElement("style");
  style.textContent = `
    #blogs {
      padding: 96px 0;
      background:
        radial-gradient(circle at top left, rgba(244, 162, 58, 0.12), transparent 22%),
        radial-gradient(circle at bottom right, rgba(16, 33, 59, 0.12), transparent 24%),
        linear-gradient(180deg, #fff 0%, #f6f8fc 100%);
      color: #17304e;
    }
    #blogs .vbdf-blogs-shell {
      width: min(1180px, calc(100% - 2rem));
      margin: 0 auto;
    }
    #blogs .vbdf-blogs-head {
      text-align: center;
      max-width: 760px;
      margin: 0 auto 34px;
    }
    #blogs .vbdf-blogs-kicker {
      display: inline-flex;
      align-items: center;
      gap: 12px;
      color: #f4a23a;
      text-transform: uppercase;
      letter-spacing: 0.25em;
      font-size: 0.78rem;
      font-weight: 800;
      margin-bottom: 12px;
    }
    #blogs .vbdf-blogs-kicker::before,
    #blogs .vbdf-blogs-kicker::after {
      content: "";
      width: 40px;
      height: 2px;
      background: #f4a23a;
    }
    #blogs h2 {
      margin: 0;
      font-family: Georgia, "Times New Roman", serif;
      font-size: clamp(2rem, 3vw, 3.4rem);
      line-height: 1.1;
      color: #17304e;
    }
    #blogs .vbdf-blogs-head p {
      margin: 14px auto 0;
      color: rgba(23, 48, 78, 0.78);
      font-size: 1rem;
      line-height: 1.8;
    }
    #blogs .vbdf-blogs-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 20px;
    }
    #blogs .vbdf-blog-card {
      border-radius: 28px;
      padding: 28px;
      background: linear-gradient(180deg, #ffffff 0%, #f4f7fb 100%);
      border: 1px solid rgba(23, 48, 78, 0.08);
      box-shadow: 0 18px 40px rgba(10, 22, 40, 0.08);
    }
    #blogs .newsletter-card {
      background: linear-gradient(180deg, #17345d 0%, #0f2344 100%);
      color: #fff;
    }
    #blogs .vbdf-blog-badge {
      display: inline-flex;
      align-items: center;
      padding: 7px 12px;
      border-radius: 999px;
      background: rgba(24, 56, 103, 0.08);
      color: #183867;
      font-size: 0.72rem;
      font-weight: 800;
      letter-spacing: 0.12em;
      text-transform: uppercase;
      margin-bottom: 16px;
    }
    #blogs .newsletter-card .vbdf-blog-badge {
      background: rgba(255, 255, 255, 0.09);
      color: #ffcf99;
    }
    #blogs .vbdf-blog-card h3 {
      margin: 0 0 12px;
      font-family: Georgia, "Times New Roman", serif;
      font-size: 1.4rem;
      line-height: 1.2;
    }
    #blogs .vbdf-blog-card p {
      margin: 0;
      color: inherit;
      opacity: 0.82;
      line-height: 1.75;
      font-size: 0.96rem;
    }
    #blogs .vbdf-blog-footer {
      margin-top: 20px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 12px;
      font-size: 0.82rem;
      font-weight: 700;
    }
    #blogs .vbdf-blog-link {
      color: inherit;
      text-decoration: underline;
      text-underline-offset: 3px;
    }
    #blogs .newsletter-card .vbdf-blog-link {
      color: #ffcf99;
    }
    @media (max-width: 900px) {
      #blogs .vbdf-blogs-grid {
        grid-template-columns: 1fr;
      }
    }
  `;

  const anchor = document.querySelector("#contact") || document.querySelector("footer");
  if (anchor) {
    document.head.appendChild(style);
    anchor.before(section);
  }
})();

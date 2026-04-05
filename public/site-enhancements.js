(() => {
  if (location.pathname.startsWith("/admin")) return;
  if (window.__vbdfSiteEnhancementsLoaded) return;
  window.__vbdfSiteEnhancementsLoaded = true;

  const style = document.createElement("style");
  style.textContent = `
    .vbdf-preloader {
      position: fixed;
      inset: 0;
      display: grid;
      place-items: center;
      background: radial-gradient(circle at top, rgba(255, 153, 51, 0.18), transparent 30%), linear-gradient(180deg, #081528 0%, #10213b 100%);
      z-index: 99999;
      transition: opacity 0.45s ease, visibility 0.45s ease;
    }
    .vbdf-preloader.is-hidden {
      opacity: 0;
      visibility: hidden;
      pointer-events: none;
    }
    .vbdf-preloader-shell {
      text-align: center;
      color: #fff;
    }
    .vbdf-preloader-ring {
      width: 84px;
      height: 84px;
      margin: 0 auto 18px;
      border-radius: 50%;
      border: 3px solid rgba(255,255,255,0.12);
      border-top-color: #ff9933;
      animation: vbdfSpin 1s linear infinite;
    }
    .vbdf-preloader-shell strong {
      display: block;
      font-size: 1.05rem;
      letter-spacing: 0.08em;
    }
    .vbdf-preloader-shell span {
      display: block;
      margin-top: 8px;
      color: rgba(255,255,255,0.64);
      font-size: 0.9rem;
    }
    .vbdf-hero-enhanced {
      position: relative;
      overflow: hidden;
    }
    .vbdf-hero-enhanced::before {
      content: "";
      position: absolute;
      inset: -10% auto auto -8%;
      width: 320px;
      height: 320px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(255, 153, 51, 0.28), transparent 68%);
      filter: blur(10px);
      pointer-events: none;
    }
    .vbdf-hero-enhanced::after {
      content: "";
      position: absolute;
      inset: auto -6% -12% auto;
      width: 380px;
      height: 380px;
      border-radius: 50%;
      background: radial-gradient(circle, rgba(255,255,255,0.1), transparent 70%);
      filter: blur(16px);
      pointer-events: none;
    }
    .vbdf-hero-badge {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      padding: 10px 16px;
      border-radius: 999px;
      background: rgba(255,255,255,0.1);
      border: 1px solid rgba(255,255,255,0.14);
      color: rgba(255,255,255,0.9);
      font-size: 0.78rem;
      letter-spacing: 0.14em;
      text-transform: uppercase;
      font-weight: 800;
      backdrop-filter: blur(10px);
      margin-bottom: 18px;
    }
    .vbdf-hero-cta {
      box-shadow: 0 18px 40px rgba(255, 153, 51, 0.24) !important;
      transform: translateZ(0);
    }
    .vbdf-hero-cta:hover {
      transform: translateY(-2px) scale(1.01);
    }
    .vbdf-testimonials,
    .vbdf-gallery {
      width: min(1180px, calc(100% - 2rem));
      margin: 0 auto;
    }
    .vbdf-section-shell {
      padding: 84px 0;
      background: linear-gradient(180deg, #f8fafc 0%, #eef3f9 100%);
    }
    .vbdf-section-head {
      text-align: center;
      max-width: 760px;
      margin: 0 auto 34px;
    }
    .vbdf-section-head p:first-child {
      margin: 0 0 10px;
      color: #ff9933;
      text-transform: uppercase;
      letter-spacing: 0.22em;
      font-size: 0.76rem;
      font-weight: 800;
    }
    .vbdf-section-head h2 {
      margin: 0;
      font-family: Georgia, "Times New Roman", serif;
      font-size: clamp(2rem, 3vw, 3rem);
      line-height: 1.08;
      color: #17345d;
    }
    .vbdf-section-head p:last-child {
      margin: 14px auto 0;
      color: rgba(23, 52, 93, 0.74);
      line-height: 1.8;
    }
    .vbdf-testimonial-grid,
    .vbdf-gallery-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 18px;
    }
    .vbdf-testimonial-card,
    .vbdf-gallery-card {
      border-radius: 28px;
      background: rgba(255,255,255,0.82);
      border: 1px solid rgba(23,52,93,0.08);
      box-shadow: 0 24px 60px rgba(10, 22, 40, 0.08);
      padding: 22px;
      transition: transform 0.22s ease, box-shadow 0.22s ease;
      backdrop-filter: blur(14px);
    }
    .vbdf-testimonial-card:hover,
    .vbdf-gallery-card:hover {
      transform: translateY(-6px);
      box-shadow: 0 28px 70px rgba(10, 22, 40, 0.14);
    }
    .vbdf-testimonial-card strong,
    .vbdf-gallery-card strong {
      display: block;
      color: #17345d;
      margin-top: 14px;
      font-size: 1.04rem;
    }
    .vbdf-testimonial-card span,
    .vbdf-gallery-card span {
      display: block;
      color: rgba(23, 52, 93, 0.6);
      margin-top: 6px;
      font-size: 0.9rem;
    }
    .vbdf-testimonial-card p,
    .vbdf-gallery-card p {
      margin: 0;
      color: rgba(23, 52, 93, 0.78);
      line-height: 1.8;
    }
    .vbdf-quote-mark {
      color: #ff9933;
      font-size: 2.8rem;
      line-height: 1;
      margin-bottom: 10px;
    }
    .vbdf-gallery-card img {
      width: 100%;
      aspect-ratio: 4 / 3;
      object-fit: cover;
      border-radius: 20px;
      display: block;
      background: #dfe8f4;
    }
    @keyframes vbdfSpin { to { transform: rotate(360deg); } }
    @media (max-width: 960px) {
      .vbdf-testimonial-grid,
      .vbdf-gallery-grid {
        grid-template-columns: 1fr;
      }
    }
  `;
  document.head.appendChild(style);

  const preloader = document.createElement("div");
  preloader.className = "vbdf-preloader";
  preloader.innerHTML = `
    <div class="vbdf-preloader-shell">
      <div class="vbdf-preloader-ring"></div>
      <strong>Viksit Bharat Development Forum 2047</strong>
      <span>Loading policy, partnerships and progress...</span>
    </div>
  `;
  document.body.appendChild(preloader);

  function hidePreloader() {
    preloader.classList.add("is-hidden");
    setTimeout(() => preloader.remove(), 600);
  }
  if (document.readyState === "complete") {
    hidePreloader();
  } else {
    window.addEventListener("load", hidePreloader, { once: true });
  }

  function optimizeImages() {
    document.querySelectorAll("img").forEach((img, index) => {
      if (index > 1) img.loading = "lazy";
      img.decoding = "async";
    });
  }

  function enhanceHero() {
    const hero = document.querySelector("#hero");
    if (!hero || hero.dataset.vbdfEnhanced === "true") return;
    hero.dataset.vbdfEnhanced = "true";
    hero.classList.add("vbdf-hero-enhanced");
    const shell = hero.querySelector(".max-w-3xl");
    if (shell && !shell.querySelector(".vbdf-hero-badge")) {
      const badge = document.createElement("div");
      badge.className = "vbdf-hero-badge";
      badge.textContent = "India's development decade is now";
      shell.insertBefore(badge, shell.firstChild);
    }
    const primary = hero.querySelector('[data-ocid="hero.primary_button"]');
    if (primary) {
      primary.classList.add("vbdf-hero-cta");
      primary.textContent = "Build With VBDF 2047";
    }
    const title = hero.querySelector("h1");
    if (title) {
      title.style.maxWidth = "12ch";
      title.style.textTransform = "none";
    }
  }

  function insertShowcaseSections() {
    if (document.querySelector("[data-vbdf-showcase]")) return;
    const footer = document.querySelector("footer");
    if (!footer) return;
    const wrapper = document.createElement("div");
    wrapper.setAttribute("data-vbdf-showcase", "true");
    wrapper.innerHTML = `
      <section class="vbdf-section-shell">
        <div class="vbdf-testimonials">
          <div class="vbdf-section-head">
            <p>Testimonials</p>
            <h2>Trusted by builders, institutions and civic collaborators</h2>
            <p>Voices from educators, policy thinkers, and community leaders working toward a stronger Viksit Bharat.</p>
          </div>
          <div class="vbdf-testimonial-grid">
            <article class="vbdf-testimonial-card">
              <div class="vbdf-quote-mark">"</div>
              <p>VBDF brings strategy and execution into the same room. That is rare, and it makes collaboration far more meaningful.</p>
              <strong>Policy Research Partner</strong>
              <span>New Delhi</span>
            </article>
            <article class="vbdf-testimonial-card">
              <div class="vbdf-quote-mark">"</div>
              <p>The platform has a very clear sense of mission. It feels serious, structured, and genuinely open to partnerships with impact.</p>
              <strong>Institutional Collaborator</strong>
              <span>Jaipur</span>
            </article>
            <article class="vbdf-testimonial-card">
              <div class="vbdf-quote-mark">"</div>
              <p>We see a strong blend of national ambition and ground-level practicality, which is exactly what a long-horizon development mission needs.</p>
              <strong>Community Program Advisor</strong>
              <span>Bengaluru</span>
            </article>
          </div>
        </div>
      </section>
      <section class="vbdf-section-shell" style="background:linear-gradient(180deg,#ffffff 0%, #f3f6fb 100%);">
        <div class="vbdf-gallery">
          <div class="vbdf-section-head">
            <p>Media Gallery</p>
            <h2>Programs, leadership and mission stories in focus</h2>
            <p>A visual layer for the website that makes the platform feel more complete, editorial, and presentation-ready for production deployment.</p>
          </div>
          <div class="vbdf-gallery-grid">
            <article class="vbdf-gallery-card">
              <img src="/assets/generated/hero-viksit-bharat-new.dim_1920x800.jpg" alt="Viksit Bharat mission banner" loading="lazy" decoding="async" />
              <strong>Mission Vision</strong>
              <span>National development framing and flagship positioning</span>
            </article>
            <article class="vbdf-gallery-card">
              <img src="/assets/generated/prof-ripu-ranjan-sinha.dim_400x400.jpg" alt="VBDF leadership profile" loading="lazy" decoding="async" />
              <strong>Leadership</strong>
              <span>Profiles that reinforce credibility and advisory depth</span>
            </article>
            <article class="vbdf-gallery-card">
              <img src="/assets/generated/advisor-dr-vikram-mehta.dim_400x400.jpg" alt="Advisor and partnership showcase" loading="lazy" decoding="async" />
              <strong>Partnerships</strong>
              <span>Institutional relationships and collaborative momentum</span>
            </article>
          </div>
        </div>
      </section>
    `;
    footer.before(wrapper);
  }

  function removePublicAdminLink() {
    const link = document.querySelector('[data-ocid="footer.admin.link"], a[href="/admin"]');
    if (link && !location.pathname.startsWith("/admin")) {
      const block = link.closest("li, div, p");
      if (block) {
        block.remove();
      } else {
        link.remove();
      }
    }
  }

  optimizeImages();
  enhanceHero();
  insertShowcaseSections();
  removePublicAdminLink();

  const observer = new MutationObserver(() => {
    optimizeImages();
    enhanceHero();
    insertShowcaseSections();
    removePublicAdminLink();
  });
  observer.observe(document.documentElement, { childList: true, subtree: true });
  setTimeout(() => observer.disconnect(), 15000);
})();

(() => {
  const globalStyle = document.createElement("style");
  globalStyle.textContent = `
    html { scroll-behavior: smooth; }
    section[id] { scroll-margin-top: 110px; }
  `;
  document.head.appendChild(globalStyle);

  if (location.pathname.startsWith("/admin")) {
    const scrub = () => {
      document.querySelectorAll('[data-ocid^="admin.newsletter"]').forEach((el) => {
        const row = el.closest("div, section, tr, table");
        if (row) row.remove();
      });
      document.querySelectorAll("button, h1, h2, h3, h4, p, div, span").forEach((el) => {
        const text = (el.textContent || "").trim();
        if (["Newsletter Subscribers", "Stay Informed", "No newsletter subscribers yet.", "All emails subscribed to VBDF 2047 newsletter"].includes(text)) {
          const block = el.closest("div, section, tr, table");
          if (block) block.remove();
        }
      });
    };

    const observer = new MutationObserver(scrub);
    observer.observe(document.documentElement, { childList: true, subtree: true });
    scrub();
    setTimeout(() => observer.disconnect(), 10000);
    return;
  }

  const applyMembershipLayout = () => {
    const contactSection = document.querySelector("#contact");
    if (!contactSection) return false;
    if (contactSection.dataset.vbdfMembershipApplied === "true") return true;

    const title = Array.from(contactSection.querySelectorAll("h2")).find((el) =>
      (el.textContent || "").includes("Contact / Get Involved"),
    );
    if (title) title.textContent = "Contact / Membership";
    const leftCards = Array.from(contactSection.querySelectorAll(".grid.lg\\:grid-cols-2 > div"));
    const leftFormCard = leftCards[0];
    const rightColumn = leftCards[1];
    if (!leftFormCard || !rightColumn) return false;

    const newsletter = rightColumn.querySelector('div.bg-navy.rounded-2xl.p-8.text-white');
    if (newsletter) newsletter.remove();
    rightColumn.innerHTML = `
      <div class="vbdf-membership-card">
        <h3>Membership Inquiry</h3>
        <p>Tell us a little about yourself and the area you would like to contribute to.</p>
        <form id="vbdfMembershipForm" class="vbdf-membership-form">
          <label>
            Full Name *
            <input name="name" type="text" placeholder="Your full name" required />
          </label>
          <label>
            Email Address *
            <input name="email" type="email" placeholder="your@email.com" required />
          </label>
          <label>
            Phone Number *
            <input name="phone" type="tel" placeholder="+91 98765 43210" required />
          </label>
          <label>
            Organization
            <input name="organization" type="text" placeholder="Your organization" />
          </label>
          <label>
            Role *
            <select name="role" required>
              <option value="">Select your role</option>
              <option>Government official</option>
              <option>Academic / Researcher</option>
              <option>NGO / Civil Society</option>
              <option>Private Sector</option>
              <option>Media / Journalist</option>
              <option>Individual Citizen</option>
            </select>
          </label>
          <label>
            Area of Interest *
            <select name="interest" required>
              <option value="">Select interest area</option>
              <option>Innovation &amp; Technology</option>
              <option>Sustainability &amp; Climate</option>
              <option>Culture &amp; Heritage</option>
              <option>Economy &amp; Trade</option>
              <option>Social Development</option>
              <option>International Partnerships</option>
            </select>
          </label>
          <button type="submit">Submit Inquiry</button>
          <div class="vbdf-membership-feedback" data-vbdf-membership-feedback></div>
        </form>
      </div>
    `;

    const style = document.createElement("style");
    style.textContent = `
      #contact .grid.lg\\:grid-cols-2 {
        align-items: start;
      }
      #contact .grid.lg\\:grid-cols-2 > div:first-child {
        align-self: start;
      }
      #contact .grid.lg\\:grid-cols-2 > div:last-child {
        margin-top: 0;
      }
      #contact .vbdf-membership-card {
        background: #fff;
        border-radius: 24px;
        padding: 30px;
        min-height: 100%;
        box-shadow: 0 24px 60px rgba(10, 22, 40, 0.10);
        border: 1px solid rgba(23, 52, 93, 0.08);
      }
      #contact .vbdf-membership-card h3 {
        margin: 0;
        color: #17345d;
        font-size: 1.5rem;
        font-family: Georgia, "Times New Roman", serif;
      }
      #contact .vbdf-membership-card p {
        margin: 12px 0 22px;
        color: rgba(23, 52, 93, 0.72);
        line-height: 1.7;
      }
      #contact .vbdf-membership-form {
        display: grid;
        gap: 14px;
      }
      #contact .vbdf-membership-form label {
        display: grid;
        gap: 7px;
        color: #17345d;
        font-size: 0.95rem;
        font-weight: 600;
      }
      #contact .vbdf-membership-form input,
      #contact .vbdf-membership-form select {
        width: 100%;
        border: 1px solid rgba(23, 52, 93, 0.14);
        border-radius: 14px;
        padding: 13px 14px;
        font: inherit;
        color: #17345d;
        background: #f8fafc;
        outline: none;
        transition: border-color 0.18s ease, box-shadow 0.18s ease;
      }
      #contact .vbdf-membership-form input:focus,
      #contact .vbdf-membership-form select:focus {
        border-color: #ff9933;
        box-shadow: 0 0 0 3px rgba(255, 153, 51, 0.14);
      }
      #contact .vbdf-membership-form button {
        margin-top: 6px;
        border: 0;
        border-radius: 999px;
        padding: 14px 18px;
        font-weight: 800;
        background: linear-gradient(135deg, #17345d, #0b2240);
        color: #fff;
        cursor: pointer;
        box-shadow: 0 16px 28px rgba(23, 52, 93, 0.2);
      }
      #contact .vbdf-membership-feedback {
        min-height: 20px;
        color: #17345d;
        font-size: 0.92rem;
      }
      #contact .text-white\\/70.text-sm.mb-6,
      #contact form[data-ocid="newsletter.input"] {
        display: none !important;
      }
    `;
    document.head.appendChild(style);

    const form = rightColumn.querySelector("#vbdfMembershipForm");
    const feedback = rightColumn.querySelector("[data-vbdf-membership-feedback]");
    const setFeedback = (message, ok) => {
      if (!feedback) return;
      feedback.textContent = message;
      feedback.style.color = ok ? "#1f6b3a" : "#9f2e2e";
    };

    form.addEventListener("submit", async (event) => {
      event.preventDefault();
      const data = Object.fromEntries(new FormData(form).entries());
      const payload = {
        name: data.name,
        email: data.email,
        phone: data.phone,
        organization: data.organization,
        role: data.role,
        interest: data.interest,
        subject: `Membership Inquiry - ${data.role}`,
        message: `Role: ${data.role}\nArea of Interest: ${data.interest}\n\nPlease connect me with VBDF membership details.`,
      };

      try {
        const response = await fetch("/api/membership", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });
        const result = await response.json();
        if (!response.ok) throw new Error(result.message || "Unable to submit.");
        form.reset();
        setFeedback("Inquiry submitted successfully. We will connect with you soon.", true);
      } catch (error) {
        setFeedback(error.message || "Something went wrong. Please try again.", false);
      }
    });

    contactSection.dataset.vbdfMembershipApplied = "true";
    return true;
  };

  if (!applyMembershipLayout()) {
    const observer = new MutationObserver(() => {
      if (applyMembershipLayout()) observer.disconnect();
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
    setTimeout(() => observer.disconnect(), 10000);
  }
})();

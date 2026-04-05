const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelectorAll(".site-nav a");
const contactForm = document.getElementById("contactForm");
const newsletterForm = document.getElementById("newsletterForm");
const contactFeedback = document.getElementById("contactFeedback");
const newsletterFeedback = document.getElementById("newsletterFeedback");
const revealItems = document.querySelectorAll(".reveal");
const inPageLinks = document.querySelectorAll('a[href^="#"]');

function prefersReducedMotion() {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function setFeedback(element, message, type) {
  if (!element) return;
  element.textContent = message;
  element.className = "form-feedback";
  if (type) {
    element.classList.add(type);
  }
}

if (menuToggle) {
  menuToggle.addEventListener("click", () => {
    document.body.classList.toggle("menu-open");
  });
}

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    document.body.classList.remove("menu-open");
  });
});

inPageLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    const targetId = link.getAttribute("href");
    if (!targetId || targetId === "#") return;

    const target = document.querySelector(targetId);
    if (!target) return;

    event.preventDefault();
    const headerOffset = 88;
    const top = target.getBoundingClientRect().top + window.scrollY - headerOffset;

    window.scrollTo({
      top,
      behavior: prefersReducedMotion() ? "auto" : "smooth",
    });

    if (target.id) {
      history.replaceState(null, "", targetId);
    }

    document.body.classList.remove("menu-open");
  });
});

revealItems.forEach((item) => {
  const delay = Number(item.dataset.revealDelay || 0);
  item.style.setProperty("--reveal-delay", `${delay}ms`);
});

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.14 },
);

revealItems.forEach((item) => observer.observe(item));

if (!prefersReducedMotion()) {
  const heroImage = document.querySelector(".hero-image");
  const heroOrbs = document.querySelectorAll(".hero-orb");

  window.addEventListener(
    "scroll",
    () => {
      const offset = Math.min(window.scrollY, 500);

      if (heroImage) {
        heroImage.style.transform = `scale(1.04) translateY(${offset * 0.06}px)`;
      }

      heroOrbs.forEach((orb, index) => {
        const direction = index % 2 === 0 ? 1 : -1;
        orb.style.transform = `translate3d(${offset * 0.03 * direction}px, ${offset * 0.05 * direction}px, 0)`;
      });
    },
    { passive: true },
  );
}

if (contactForm) {
  contactForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const payload = Object.fromEntries(new FormData(contactForm).entries());
    setFeedback(contactFeedback, "", "");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to submit your request.");
      }

      contactForm.reset();
      setFeedback(
        contactFeedback,
        "Your message has been submitted successfully.",
        "success",
      );
    } catch (error) {
      setFeedback(
        contactFeedback,
        error.message || "Something went wrong. Please try again.",
        "error",
      );
    }
  });
}

if (newsletterForm) {
  newsletterForm.addEventListener("submit", async (event) => {
    event.preventDefault();

    const payload = Object.fromEntries(new FormData(newsletterForm).entries());
    setFeedback(newsletterFeedback, "", "");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to subscribe right now.");
      }

      newsletterForm.reset();
      setFeedback(
        newsletterFeedback,
        result.message || "Subscribed successfully.",
        "success",
      );
    } catch (error) {
      setFeedback(
        newsletterFeedback,
        error.message || "Something went wrong. Please try again.",
        "error",
      );
    }
  });
}

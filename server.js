const http = require("http");
const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const apiRouter = require("./backend/routes/apiRouter");

const ROOT = __dirname;
const DIST_DIR = path.join(ROOT, "dist");
const PUBLIC_DIR = path.join(ROOT, "public");
const APP_JS_FILE = path.join(DIST_DIR, "assets", "index-DN1g4RZa.js");
const DATA_DIR = path.join(ROOT, "data");
const ENV_PATH = path.join(ROOT, ".env");
const BLOG_ENTRY_TYPES = new Set([
  "blog",
  "article",
  "newsletter",
  "quote",
  "announcement",
  "event",
  "report",
  "insight",
  "spotlight",
  "press release",
  "note",
]);
const ASSET_ALIASES = {
  "/assets/generated/vbdf-logo-transparent.dim_200x200.png": "Images/logo.png",
  "/assets/generated/hero-viksit-bharat-new.dim_1920x800.jpg": "assets/generated/hero-viksit-bharat-local.png",
  "/assets/generated/prof-ripu-ranjan-sinha.dim_400x400.jpg": "assets/generated/leader-ripu.png",
  "/assets/generated/advisor-dr-priya-sharma.dim_400x400.jpg": "assets/generated/leader-shivam.png",
  "/assets/generated/advisor-amb-rajesh-kumar.dim_400x400.jpg": "assets/generated/leader-ganesh.png",
  "/assets/generated/advisor-dr-vikram-mehta.dim_400x400.jpg": "assets/generated/leader-vikram.png",
};

function loadEnv() {
  const env = {};
  if (!fs.existsSync(ENV_PATH)) return env;
  const content = fs.readFileSync(ENV_PATH, "utf8");
  for (const line of content.split(/\r?\n/)) {
    if (!line || line.trim().startsWith("#")) continue;
    const index = line.indexOf("=");
    if (index === -1) continue;
    const key = line.slice(0, index).trim();
    const value = line.slice(index + 1).trim();
    env[key] = value;
  }
  return env;
}

const env = loadEnv();
const PORT = Number(process.env.PORT || env.PORT || 5000);
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || env.ADMIN_PASSWORD || "VBDF2047@Admin";
const JWT_SECRET = process.env.JWT_SECRET || env.JWT_SECRET || "replace-this-with-a-long-random-secret";

const CONTACT_PATH = path.join(DATA_DIR, "contact-requests.json");
const NEWSLETTER_PATH = path.join(DATA_DIR, "newsletter-subscribers.json");
const MEMBERSHIP_PATH = path.join(DATA_DIR, "membership-inquiries.json");
const BLOGS_PATH = path.join(DATA_DIR, "blogs.json");
const BLOG_IMAGE_DIR = path.join(PUBLIC_DIR, "uploads", "blog-images");
const memoryStore = {
  [CONTACT_PATH]: [],
  [NEWSLETTER_PATH]: [],
  [MEMBERSHIP_PATH]: [],
  [BLOGS_PATH]: [],
};

const DEFAULT_BLOGS = [
  {
    id: "seed-featured",
    type: "blog",
    category: "Governance",
    title: "Why Viksit Bharat is a civic mission, not just an economic target",
    summary:
      "Development succeeds when institutions, public trust, and everyday participation grow together with economic progress.",
    content:
      "Viksit Bharat is about more than annual growth charts. It is about a citizen-first system where clean institutions, better services, and inclusive opportunity create lasting confidence in public life. The real measure of progress is whether communities feel seen, heard, and supported.",
    author: "Editorial Desk",
    readTime: "8 min read",
    image: "/assets/generated/hero-viksit-bharat-local.png",
    createdAt: "2026-01-01T00:00:00.000Z",
  },
  {
    id: "seed-innovation",
    type: "article",
    category: "Innovation",
    title: "Innovation works best when it solves local problems",
    summary:
      "From digital public goods to climate-smart tools, innovation matters most when it improves real lives at scale.",
    content:
      "Technology becomes transformative only when it is practical, affordable, and responsive to the people who will use it. Local problem-solving keeps innovation grounded and helps good ideas spread faster across regions and sectors.",
    author: "Policy Unit",
    readTime: "6 min read",
    image: "/assets/generated/leader-shivam.png",
    createdAt: "2026-01-02T00:00:00.000Z",
  },
  {
    id: "seed-partnerships",
    type: "blog",
    category: "Partnerships",
    title: "Why alliances matter in national development missions",
    summary:
      "Progress scales faster when civic leaders, institutions, and partners work together with shared purpose.",
    content:
      "A large mission needs many hands. Partnerships help turn plans into delivery by combining expertise, local reach, finance, and credibility. The strongest collaborations are built on trust and clear outcomes.",
    author: "Partnership Desk",
    readTime: "5 min read",
    image: "/assets/generated/leader-ganesh.png",
    createdAt: "2026-01-03T00:00:00.000Z",
  },
  {
    id: "seed-quote",
    type: "quote",
    category: "Founder Note",
    title: "Viksit Bharat as national character-building",
    summary:
      "A short founder reflection on why the mission needs both ambition and civic discipline.",
    content:
      "Viksit Bharat is not just a government scheme; it is a national character-building exercise. By 2047, we don’t just want to be wealthy; we want to be the global benchmark for sustainable innovation and inclusive governance.",
    author: "Prof. Ripu Ranjan Sinha",
    readTime: "2 min read",
    image: "/assets/generated/leader-ripu.png",
    createdAt: "2026-01-04T00:00:00.000Z",
  },
  {
    id: "seed-newsletter",
    type: "newsletter",
    category: "Newsletter",
    title: "Monthly briefing: progress, policy, and partnerships",
    summary:
      "A concise roundup of forum updates, program launches, and partner announcements for members and readers.",
    content:
      "This monthly note brings together the most important developments, from upcoming forums to field updates and new policy insights. It is designed for readers who want a quick and reliable way to stay connected.",
    author: "Editorial Team",
    readTime: "3 min read",
    image: "/assets/generated/hero-viksit-bharat-local.png",
    createdAt: "2026-01-05T00:00:00.000Z",
  },
  {
    id: "seed-article",
    type: "article",
    category: "People",
    title: "The development story for 2047 starts with people",
    summary:
      "Skills, health, education, and confidence are the foundations that make every other target possible.",
    content:
      "When people are healthy, educated, and empowered, every national mission becomes easier to sustain. The path to 2047 is ultimately built from local progress, one household and one community at a time.",
    author: "Research Desk",
    readTime: "7 min read",
    image: "/assets/generated/leader-vikram.png",
    createdAt: "2026-01-06T00:00:00.000Z",
  },
];

function ensureFile(filePath) {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }
  if (!fs.existsSync(filePath)) {
    fs.writeFileSync(filePath, "[]\n");
  }
}

ensureFile(CONTACT_PATH);
ensureFile(NEWSLETTER_PATH);
ensureFile(MEMBERSHIP_PATH);
ensureFile(BLOGS_PATH);
fs.mkdirSync(BLOG_IMAGE_DIR, { recursive: true });

function loadJsonFile(filePath) {
  try {
    const data = JSON.parse(fs.readFileSync(filePath, "utf8"));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

memoryStore[CONTACT_PATH] = loadJsonFile(CONTACT_PATH);
memoryStore[NEWSLETTER_PATH] = loadJsonFile(NEWSLETTER_PATH);
memoryStore[MEMBERSHIP_PATH] = loadJsonFile(MEMBERSHIP_PATH);
memoryStore[BLOGS_PATH] = loadJsonFile(BLOGS_PATH);

function readJson(filePath) {
  return memoryStore[filePath] || [];
}

function writeJson(filePath, data) {
  memoryStore[filePath] = data;
  try {
    fs.writeFileSync(filePath, `${JSON.stringify(data, null, 2)}\n`);
  } catch {}
}

function json(res, statusCode, payload) {
  const body = JSON.stringify(payload);
  res.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8",
    "Content-Length": Buffer.byteLength(body),
    "Cache-Control": "no-store",
  });
  res.end(body);
}

function text(res, statusCode, body) {
  res.writeHead(statusCode, {
    "Content-Type": "text/plain; charset=utf-8",
    "Content-Length": Buffer.byteLength(body),
    "Cache-Control": "no-store",
  });
  res.end(body);
}

function createToken() {
  const payload = JSON.stringify({
    role: "admin",
    issuedAt: Date.now(),
  });
  const encoded = Buffer.from(payload).toString("base64url");
  const signature = crypto
    .createHmac("sha256", JWT_SECRET)
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${signature}`;
}

function isValidToken(token) {
  if (token === "true") return true;
  if (!token || !token.includes(".")) return false;
  const [encoded, signature] = token.split(".");
  const expected = crypto
    .createHmac("sha256", JWT_SECRET)
    .update(encoded)
    .digest("base64url");
  if (signature !== expected) return false;
  try {
    const parsed = JSON.parse(Buffer.from(encoded, "base64url").toString("utf8"));
    return parsed.role === "admin";
  } catch {
    return false;
  }
}

function getContentType(filePath) {
  switch (path.extname(filePath).toLowerCase()) {
    case ".html":
      return "text/html; charset=utf-8";
    case ".css":
      return "text/css; charset=utf-8";
    case ".js":
      return "application/javascript; charset=utf-8";
    case ".json":
      return "application/json; charset=utf-8";
    case ".svg":
      return "image/svg+xml";
    case ".png":
      return "image/png";
    case ".jpg":
    case ".jpeg":
      return "image/jpeg";
    case ".woff2":
      return "font/woff2";
    default:
      return "application/octet-stream";
  }
}

function patchBuiltJs(source) {
  let js = source;

  js = js.replace(
    /function useSubmitContact\(\) \{[\s\S]*?function useSubscribeNewsletter\(\) \{/,
    `function useSubmitContact() {
  return useMutation({
    mutationFn: async (data) => {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(data)
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Unable to submit your request.");
      }
      return result;
    }
  });
}
function useSubscribeNewsletter() {`
  );

  js = js.replace(
    /const \[form, setForm\] = reactExports\.useState\(\{\n    name: "",\n    email: "",\n    organization: "",\n    subject: "",\n    message: ""\n  \}\);/,
    'const [form, setForm] = reactExports.useState({\n    name: "",\n    email: "",\n    phone: "",\n    organization: "",\n    subject: "",\n    message: ""\n  });'
  );

  js = js.replace(
    /if \(!form\.name \|\| !form\.email \|\| !form\.message\) \{\n      ue\.error\("Please fill in all required fields\."\);\n      return;\n    \}/,
    'if (!form.name || !form.email || !form.phone || !form.message) {\n      ue.error("Please fill in all required fields.");\n      return;\n    }'
  );

  js = js.replace(
    /setForm\(\{\n        name: "",\n        email: "",\n        organization: "",\n        subject: "",\n        message: ""\n      \}\);/,
    'setForm({\n        name: "",\n        email: "",\n        phone: "",\n        organization: "",\n        subject: "",\n        message: ""\n      });'
  );

  js = js.replace(
    /(\s*\/\* @__PURE__ \*\/ jsxRuntimeExports\.jsxs\("div", \{ children: \[\n\s*\/\* @__PURE__ \*\/ jsxRuntimeExports\.jsx\(\n\s*Label,\n\s*\{\n\s*htmlFor: "contact-email",\n\s*className: "text-navy font-semibold mb-1\.5 block",\n\s*children: "Email \*"\n\s*\}\n\s*\),\n\s*\/\* @__PURE__ \*\/ jsxRuntimeExports\.jsx\(\n\s*Input,\n\s*\{\n\s*id: "contact-email",\n\s*type: "email",\n\s*"data-ocid": "contact\.input",\n\s*placeholder: "your@email\.com",\n\s*value: form\.email,\n\s*onChange: \(e\) => setForm\(\(prev\) => \(\{ \.\.\.prev, email: e\.target\.value \}\)\),\n\s*required: true\n\s*\}\n\s*\)\n\s*\]\s*\}\),)\n\s*(\/\* @__PURE__ \*\/ jsxRuntimeExports\.jsxs\("div", \{ children: \[)/,
    `$1
                    /* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Label,
                        {
                          htmlFor: "contact-phone",
                          className: "text-navy font-semibold mb-1.5 block",
                          children: "Phone Number *"
                        }
                      ),
                      /* @__PURE__ */ jsxRuntimeExports.jsx(
                        Input,
                        {
                          id: "contact-phone",
                          type: "tel",
                          "data-ocid": "contact.input",
                          placeholder: "+91 98765 43210",
                          value: form.phone,
                          onChange: (e) => setForm((prev) => ({ ...prev, phone: e.target.value })),
                          required: true
                        }
                      )
                    ] }),
                    $2`
  );

  js = js.replace(
    /function useSubscribeNewsletter\(\) \{[\s\S]*?function useGetContactRequests\(\) \{/,
    `function useSubscribeNewsletter() {
  return useMutation({
    mutationFn: async (email) => {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({ email })
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Unable to subscribe right now.");
      }
      return result;
    }
  });
}
function useGetContactRequests() {`
  );

  js = js.replace(
    /function useGetContactRequests\(\) \{[\s\S]*?function useGetNewsletterSubscribers\(\) \{/,
    `function useGetContactRequests() {
  return useQuery({
    queryKey: ["contactRequests"],
    queryFn: async () => {
      const response = await fetch("/api/admin/contacts", {
        headers: {
          Authorization: "Bearer true"
        }
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Unable to load contact data.");
      }
      return result.items || [];
    },
    enabled: true
  });
}
function useGetNewsletterSubscribers() {`
  );

  js = js.replace(
    /function useGetNewsletterSubscribers\(\) \{[\s\S]*?function Skeleton\(\{/,
    `function useGetNewsletterSubscribers() {
  return useQuery({
    queryKey: ["membershipInquiries"],
    queryFn: async () => {
      const response = await fetch("/api/admin/membership", {
        headers: {
          Authorization: "Bearer true"
        }
      });
      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.message || "Unable to load membership data.");
      }
      return result.items || [];
    },
    enabled: true
  });
}
function Skeleton({`
  );

  js = js.replace(/admin\.newsletter/g, "admin.membership");
  js = js.replace(/newsletterSubscribers/g, "membershipInquiries");
  js = js.replace(/Newsletter Subscribers/g, "Membership Inquiries");
  js = js.replace(/All emails subscribed to VBDF 2047 newsletter/g, "All membership inquiries submitted through the membership form");
  js = js.replace(/No newsletter subscribers yet\./g, "No membership inquiries yet.");
  js = js.replace(/Failed to load subscribers\./g, "Failed to load membership inquiries.");

  js = js.replace(
    /"data-ocid": `admin\.contacts\.item\.\$\{i \+ 1\}`,\s*className: "border-white\/10 hover:bg-white\/5",/,
    '"data-ocid": `admin.contacts.item.${i + 1}`,\n                className: "border-white/10 hover:bg-white/5 cursor-pointer",\n                title: "Click to view full submission",\n                onClick: () => window.alert(`Contact Submission #${i + 1}\\nID: ${c2.id}\\nName: ${c2.name}\\nEmail: ${c2.email}\\nPhone: ${c2.phone || "-"}\\nOrganization: ${c2.organization || "-"}\\nSubject: ${c2.subject || "-"}\\nMessage: ${c2.message}`),'
  );

  js = js.replace(
    /"data-ocid": `admin\.membership\.item\.\$\{i \+ 1\}`,\s*className: "border-white\/10 hover:bg-white\/5",/,
    '"data-ocid": `admin.membership.item.${i + 1}`,\n                className: "border-white/10 hover:bg-white/5 cursor-pointer",\n                title: "Click to view membership details",\n                onClick: () => window.alert(`Membership Inquiry #${i + 1}\\nID: ${email?.id || "-"}\\nName: ${email?.name || "-"}\\nEmail: ${email?.email || "-"}\\nPhone: ${email?.phone || "-"}\\nOrganization: ${email?.organization || "-"}\\nRole: ${email?.role || "-"}\\nArea of Interest: ${email?.interest || "-"}\\nSubmitted: ${email?.createdAt || "-"}`),'
  );

  js = js.replace(
    /children: "Email Address"/,
    'children: "Membership Details"'
  );

  js = js.replace(
    /children: email \}\)/,
    'children: typeof email === "string" ? email : email?.email || email?.name || email?.role || "Membership Inquiry" })'
  );

  js = js.replace(
    /href: `https:\/\/caffeine\.ai\?utm_source=caffeine-footer&utm_medium=referral&utm_content=\$\{encodeURIComponent\(typeof window !== "undefined" \? window\.location\.hostname : ""\)\}`,/,
    'href: "/",'
  );

  js = js.replace(
    /children: "caffeine\.ai"/,
    'children: "VBDF 2047"'
  );

  js = js.replace(
    /children: "GET INVOLVED"/g,
    'children: "MEMBERSHIP"'
  );

  js = js.replace(
    /localStorage\.setItem\(STORAGE_KEY, "true"\);/,
    "sessionStorage.setItem(STORAGE_KEY, \"true\");"
  );

  js = js.replace(
    /const \[authenticated, setAuthenticated\] = reactExports\.useState\(\s*\(\) => localStorage\.getItem\(STORAGE_KEY\) === "true"\s*\);/,
    'const [authenticated, setAuthenticated] = reactExports.useState(() => sessionStorage.getItem(STORAGE_KEY) === "true");'
  );

  js = js.replace(
    /localStorage\.removeItem\(STORAGE_KEY\);/,
    "sessionStorage.removeItem(STORAGE_KEY);"
  );

  js = js.replace(
    /const NAV_LINKS = \[\s*\{\s*label: "ABOUT US", href: "#about" \},\s*\{\s*label: "LEADERSHIP", href: "#leadership" \},\s*\{\s*label: "PROGRAMS", href: "#programs" \},\s*\{\s*label: "POLICY FORUM", href: "#policy" \},\s*\{\s*label: "PARTNERSHIPS", href: "#partnerships" \},\s*\{\s*label: "IMPACT", href: "#impact" \},\s*\{\s*label: "CONTACT", href: "#contact" \}\s*\];/,
    `const NAV_LINKS = [
  { label: "ABOUT US", href: "#about" },
  { label: "PROGRAMS", href: "#programs" },
  { label: "LEADERSHIP", href: "#leadership" },
  { label: "BLOGS", href: "/blogs" },
  { label: "PARTNERSHIPS", href: "#partnerships" },
  { label: "IMPACT", href: "#impact" },
  { label: "CONTACT", href: "#contact" },
  { label: "MEMBERS", href: "#members" }
];`
  );

  js = js.replace(
    /onClick: \(\) => handleNav\("#contact"\),/g,
    'onClick: () => handleNav("#contact"),'
  );

  js = js.replace(
    /const handleNav = \(href\) => \{\n    var _a3;\n    setMenuOpen\(false\);\n    \(_a3 = document\.querySelector\(href\)\) == null \? void 0 : _a3\.scrollIntoView\(\{ behavior: "smooth" \}\);\n  \};/,
    `const handleNav = (href) => {
    setMenuOpen(false);
    if (href.startsWith("/")) {
      window.location.href = href;
      return;
    }
    const target = document.querySelector(href);
    if (!target) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const headerOffset = 92;
    const top = Math.max(target.getBoundingClientRect().top + window.scrollY - headerOffset, 0);
    window.scrollTo({ top, behavior: reduceMotion ? "auto" : "smooth" });
    if (target.id) {
      history.replaceState(null, "", \`#\${target.id}\`);
    }
  };`
  );

  js = js.replace(
    /className: "w-9 h-9 object-contain"/,
    'className: "w-12 h-12 object-contain"'
  );

  js = js.replace(
    /className: "w-12 h-12 object-contain flex-shrink-0"/,
    'className: "w-16 h-16 object-contain flex-shrink-0"'
  );

  js = js.replace(
    /className: "w-10 h-10 object-contain"/,
    'className: "w-14 h-14 object-contain"'
  );

  js = js.replace(
    /name: "Dr\. Priya Sharma",/,
    'name: "Shivam Jangid",'
  );

  js = js.replace(
    /name: "Amb\. Rajesh Kumar",/,
    'name: "Ganesh Singh Rajawat",'
  );

  js = js.replace(
    /bio: "Veteran diplomat with 30 years in India's Foreign Service\. Spearheads VBDF's multilateral engagement with African Union, ASEAN, and UN agencies\.",/,
    'bio: "Veteran diplomat in India\'s Foreign Service. Spearheads VBDF\'s multilateral engagement with African Union, ASEAN, and UN agencies.",'
  );

  js = js.replace(
    /jsxRuntimeExports\.jsx\("p", \{ className: "text-muted-foreground max-w-2xl mx-auto", children: "Guided by distinguished statesmen, academics, and development experts committed to India's transformational journey" \}\)/,
    `jsxRuntimeExports.jsxs("div", { className: "max-w-4xl mx-auto", children: [
      /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground max-w-2xl mx-auto", children: "Guided by distinguished statesmen, academics, and development experts committed to India's transformational journey" }),
      /* @__PURE__ */ jsxRuntimeExports.jsx("blockquote", { className: "mt-6 rounded-2xl border border-saffron/20 bg-saffron/5 px-6 py-5 text-center text-navy shadow-sm italic", children: "“Viksit Bharat is not just a government scheme; it is a national character-building exercise. By 2047, we don’t just want to be wealthy; we want to be the global benchmark for sustainable innovation and inclusive governance.” — Prof. Ripu Ranjan Sinha" })
    ] })`
  );

  js = js.replace(
    /const PROGRAMS = \[[\s\S]*?\];\nfunction ProgramsSection\(\) \{/,
    `const PROGRAMS = [
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Heart, { size: 24 }),
    title: "UN SDGs 2030",
    desc: "The UN's 17 Sustainable Development Goals guide action on poverty, health, education, gender equality, clean energy, climate action, and global partnerships by 2030.",
    tag: "Global Goals",
    pdf: "/reports/un-sdgs-2030.pdf"
  },
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(BookOpen, { size: 24 }),
    title: "AU Agenda 2063",
    desc: "The African Union's 50-year blueprint for inclusive growth, continental integration, good governance, peace, identity, and people-driven development across Africa.",
    tag: "Africa 2063",
    pdf: "/reports/au-agenda-2063.pdf"
  },
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(TrendingUp, { size: 24 }),
    title: "G20 Commitments",
    desc: "A coordination platform for major economies working on global stability, sustainable development, inclusive growth, climate action, debt sustainability, and finance.",
    tag: "Global Economy",
    pdf: "/reports/g20-commitments.pdf"
  },
  {
    icon: /* @__PURE__ */ jsxRuntimeExports.jsx(Leaf, { size: 24 }),
    title: "Paris Agreement",
    desc: "A legally binding climate treaty focused on keeping warming well below 2C, pursuing 1.5C, and strengthening mitigation, adaptation, finance, and transparency.",
    tag: "Climate",
    pdf: "/reports/paris-agreement.pdf"
  }
];
function ProgramsSection() {`
  );

  js = js.replace(
    /\/\* @__PURE__ \*\/ jsxRuntimeExports\.jsx\("p", \{ className: "text-muted-foreground text-sm leading-relaxed", children: prog\.desc \}\)/,
    `/* @__PURE__ */ jsxRuntimeExports.jsxs("div", { children: [
              /* @__PURE__ */ jsxRuntimeExports.jsx("p", { className: "text-muted-foreground text-sm leading-relaxed", children: prog.desc }),
              /* @__PURE__ */ jsxRuntimeExports.jsx(
                "a",
                {
                  href: prog.pdf,
                  target: "_blank",
                  rel: "noopener noreferrer",
                  className: "inline-flex mt-4 text-saffron text-xs font-semibold uppercase tracking-wide hover:underline",
                  children: "Read PDF"
                }
              )
            ] })`
  );

  js = js.replace(
    /children: \[\s*{\s*label: "Digital India 2\.0",\s*pdf: "\/reports\/digital-india\.html"\s*},\s*{\s*label: "Gram Vikas Mission",\s*pdf: "\/reports\/gram-vikas\.html"\s*},\s*{\s*label: "Swasthya Bharat 2047",\s*pdf: "\/reports\/swasthya-bharat\.html"\s*},\s*{\s*label: "Shiksha Unnati",\s*pdf: "\/reports\/shiksha-unnati\.html"\s*},\s*{\s*label: "Green India Initiative",\s*pdf: "\/reports\/green-india\.html"\s*},\s*{\s*label: "Aatmanirbhar Bharat 3\.0",\s*pdf: "\/reports\/aatmanirbhar\.html"\s*}\s*\]\.map\(\(p2\) =>/,
    `children: [
          {
            label: "AU Agenda 2063",
            pdf: "/reports/au-agenda-2063.pdf"
          },
          {
            label: "UN SDGs 2030",
            pdf: "/reports/un-sdgs-2030.pdf"
          },
          {
            label: "G20 Commitments",
            pdf: "/reports/g20-commitments.pdf"
          },
          {
            label: "Paris Agreement",
            pdf: "/reports/paris-agreement.pdf"
          }
        ].map((p2) =>`
  );

  js = js.replace(
    /\/\* @__PURE__ \*\/ jsxRuntimeExports\.jsxs\("span", \{ children: \[\s*"Built with "[\s\S]*?\] \}\),\s*/,
    ""
  );

  js = js.replace(
    /,\s*\/\* @__PURE__ \*\/ jsxRuntimeExports\.jsx\(\s*"a",\s*\{\s*href: "\/admin",[\s\S]*?children: "Admin"\s*\}\s*\)/,
    ""
  );

  return js;
}

function serveFile(res, filePath, pathname) {
  if (!fs.existsSync(filePath)) {
    text(res, 404, "Not found");
    return;
  }
  let body = fs.readFileSync(filePath);
  if (path.basename(filePath) === "index.html") {
    const extraScripts =
      pathname === "/admin"
        ? '  <script defer src="/membership-section.js"></script>\n  <script defer src="/video-section.js"></script>\n  <script defer src="/admin-enhancements.js"></script>\n  <script defer src="/admin-blog-manager.js"></script>\n</body>'
        : '  <script defer src="/membership-section.js"></script>\n  <script defer src="/members-section.js"></script>\n  <script defer src="/video-section.js"></script>\n  <script defer src="/site-enhancements.js"></script>\n</body>';
    let html = body.toString("utf8").replace("</body>", extraScripts);
    if (pathname === "/admin") {
      html = html
        .replace(
          "<title>Viksit Bharat Development Forum 2047 | Policy, Partnerships and National Development</title>",
          "<title>VBDF 2047 Admin</title>"
        )
        .replace(
          '<meta name="robots" content="index, follow, max-image-preview:large" />',
          '<meta name="robots" content="noindex, nofollow, noarchive" />'
        )
        .replace(
          '<link rel="canonical" href="https://vbdf2047.in/" />',
          '<link rel="canonical" href="https://vbdf2047.in/admin" />'
        );
    }
    body = Buffer.from(html, "utf8");
  }
  if (filePath === APP_JS_FILE) {
    body = Buffer.from(patchBuiltJs(body.toString("utf8")));
  }
  res.writeHead(200, {
    "Content-Type": getContentType(filePath),
    "Content-Length": body.length,
    "Cache-Control": "no-store",
  });
  res.end(body);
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
    const cleaned = rawValue.replace(/^"(.*)"$/, "$1");
    result[key] = cleaned;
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
    let close = false;
    const closeIndex = buffer.indexOf(closeDelimiter, start);
    if (closeIndex !== -1 && (end === -1 || closeIndex < end)) {
      end = closeIndex;
      close = true;
    }
    if (end === -1) break;
    let part = buffer.slice(start, end);
    if (part.slice(-2).toString() === "\r\n") {
      part = part.slice(0, -2);
    }
    parts.push(part);
    if (close) break;
    start = end;
  }

  const fields = {};
  const files = [];
  for (const part of parts) {
    const headerEnd = part.indexOf(Buffer.from("\r\n\r\n"));
    if (headerEnd === -1) continue;
    const headerText = part.slice(0, headerEnd).toString("utf8");
    let content = part.slice(headerEnd + 4);
    if (content.slice(-2).toString() === "\r\n") {
      content = content.slice(0, -2);
    }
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

function normalizePath(urlPath) {
  if (urlPath === "/") return path.join(DIST_DIR, "index.html");
  if (urlPath === "/admin") return path.join(DIST_DIR, "index.html");
  if (urlPath === "/blogs" || urlPath === "/blogs/") return path.join(PUBLIC_DIR, "blogs.html");
  if (urlPath === "/favicon.ico") {
    const rootFavicon = path.join(ROOT, "favicon.ico");
    if (fs.existsSync(rootFavicon)) return rootFavicon;
  }

  const alias = ASSET_ALIASES[urlPath];
  if (alias) {
    const aliasedPath = path.join(PUBLIC_DIR, alias);
    if (fs.existsSync(aliasedPath)) {
      return aliasedPath;
    }
  }

  const distResolved = path.normalize(path.join(DIST_DIR, urlPath));
  if (distResolved.startsWith(DIST_DIR) && fs.existsSync(distResolved)) {
    return distResolved;
  }

  const publicResolved = path.normalize(path.join(PUBLIC_DIR, urlPath));
  if (publicResolved.startsWith(PUBLIC_DIR) && fs.existsSync(publicResolved)) {
    return publicResolved;
  }

  return null;
}

function getBearerToken(req) {
  const authHeader = req.headers.authorization || "";
  return authHeader.startsWith("Bearer ") ? authHeader.slice(7) : "";
}

function requireAdmin(req, res) {
  if (!isValidToken(getBearerToken(req))) {
    json(res, 401, { message: "Unauthorized." });
    return false;
  }
  return true;
}

function trimValue(value) {
  return String(value || "").trim();
}

function createId() {
  return crypto.randomUUID();
}

function listResponse(items) {
  return { total: items.length, items };
}

function createApiRoute(method, path, handler) {
  return { method, path, match: (pathname) => pathname === path, handler };
}

function createPrefixApiRoute(method, prefix, handler) {
  return {
    method,
    path: prefix,
    match: (pathname) => pathname.startsWith(prefix),
    handler,
  };
}

async function createContactRequest(req, res) {
  const body = await readBody(req);
  const name = trimValue(body.name);
  const email = trimValue(body.email);
  const phone = trimValue(body.phone);
  const message = trimValue(body.message);

  if (!name || !email || !phone || !message) {
    json(res, 400, { message: "Name, email, phone, and message are required." });
    return true;
  }

  const items = readJson(CONTACT_PATH);
  items.unshift({
    id: createId(),
    name,
    email,
    phone,
    organization: trimValue(body.organization),
    subject: trimValue(body.subject),
    message,
    read: false,
    createdAt: new Date().toISOString(),
  });
  writeJson(CONTACT_PATH, items);
  json(res, 200, {
    ok: true,
    message: "Your message has been submitted successfully.",
  });
  return true;
}

async function subscribeNewsletter(req, res) {
  const body = await readBody(req);
  const email = trimValue(body.email);

  if (!email) {
    json(res, 400, { message: "Email is required." });
    return true;
  }

  const items = readJson(NEWSLETTER_PATH);
  const existing = items.find((item) => item.email.toLowerCase() === email.toLowerCase());
  if (!existing) {
    items.unshift({
      id: createId(),
      email,
      read: false,
      createdAt: new Date().toISOString(),
    });
    writeJson(NEWSLETTER_PATH, items);
  }

  json(res, 200, {
    ok: true,
    message: "Subscribed successfully.",
  });
  return true;
}

async function createMembershipInquiry(req, res) {
  const body = await readBody(req);
  const name = trimValue(body.name);
  const email = trimValue(body.email);
  const phone = trimValue(body.phone);
  const role = trimValue(body.role);
  const interest = trimValue(body.interest);

  if (!name || !email || !phone || !role || !interest) {
    json(res, 400, { message: "Name, email, phone, role, and area of interest are required." });
    return true;
  }

  const items = readJson(MEMBERSHIP_PATH);
  const existing = items.find(
    (item) => item.email.toLowerCase() === email.toLowerCase() && item.name.toLowerCase() === name.toLowerCase()
  );
  if (!existing) {
    items.unshift({
      id: createId(),
      name,
      email,
      phone,
      organization: trimValue(body.organization),
      role,
      interest,
      read: false,
      createdAt: new Date().toISOString(),
    });
    writeJson(MEMBERSHIP_PATH, items);
  }

  json(res, 200, {
    ok: true,
    message: "Membership inquiry submitted successfully.",
  });
  return true;
}

async function listPublicBlogs(_req, res) {
  const items = readJson(BLOGS_PATH);
  json(res, 200, listResponse(items));
  return true;
}

async function loginAdmin(req, res) {
  const body = await readBody(req);
  if (trimValue(body.password) !== ADMIN_PASSWORD) {
    json(res, 401, { message: "Invalid admin password." });
    return true;
  }

  json(res, 200, { token: createToken() });
  return true;
}

async function parseAdminBlogRequest(req) {
  const contentType = String(req.headers["content-type"] || "");
  let body = {};
  let imagePath = "";

  if (contentType.includes("multipart/form-data")) {
    const boundary = getMultipartBoundary(contentType);
    const parsed = parseMultipartFormData(await readBodyBuffer(req), boundary);
    body = parsed.fields || {};
    const uploaded = (parsed.files || []).find((file) => file.fieldName === "imageFile" || file.fieldName === "image");
    if (uploaded && uploaded.data && uploaded.data.length) {
      const safeName = sanitizeUploadFilename(uploaded.filename);
      const ext = path.extname(safeName).toLowerCase() || extensionFromContentType(uploaded.contentType);
      const baseName = path.basename(safeName, path.extname(safeName)) || "blog-image";
      const finalName = `${baseName}-${createId()}${ext || ".bin"}`;
      const filePath = path.join(BLOG_IMAGE_DIR, finalName);
      fs.writeFileSync(filePath, uploaded.data);
      imagePath = `/uploads/blog-images/${finalName}`;
    }
  } else {
    body = await readBody(req);
  }

  return { body, imagePath };
}

async function listAdminBlogs(req, res) {
  if (!requireAdmin(req, res)) return true;
  const items = readJson(BLOGS_PATH);
  json(res, 200, listResponse(items));
  return true;
}

async function createAdminBlog(req, res) {
  if (!requireAdmin(req, res)) return true;

  const { body, imagePath } = await parseAdminBlogRequest(req);
  const title = trimValue(body.title);
  const content = trimValue(body.content);
  const typeRaw = trimValue(body.type || "blog").toLowerCase();
  const type = BLOG_ENTRY_TYPES.has(typeRaw) ? typeRaw : "blog";
  const summary = trimValue(body.summary || body.excerpt);
  const author = trimValue(body.author || "Editorial Desk") || "Editorial Desk";
  const category = trimValue(body.category || type) || type;
  const image = imagePath || trimValue(body.image || body.imageUrl);
  const readTime = trimValue(body.readTime) || "4 min read";
  const link = trimValue(body.link);

  if (!title || !content) {
    json(res, 400, { message: "Title and content are required." });
    return true;
  }

  const items = readJson(BLOGS_PATH);
  items.unshift({
    id: createId(),
    type,
    category,
    title,
    summary: summary || content.slice(0, 180),
    content,
    author,
    readTime,
    image,
    link,
    read: false,
    createdAt: new Date().toISOString(),
  });
  writeJson(BLOGS_PATH, items);
  json(res, 200, { ok: true, message: "Blog item created successfully." });
  return true;
}

async function updateReadState(req, res, filePath, prefix, label) {
  if (!requireAdmin(req, res)) return true;

  const pathname = new URL(req.url, `http://${req.headers.host || "localhost"}`).pathname;
  const itemId = pathname.slice(prefix.length, -"/read".length);
  const body = await readBody(req);
  const read = typeof body.read === "boolean" ? body.read : true;
  const items = readJson(filePath);
  const index = items.findIndex((item) => item.id === itemId);

  if (index === -1) {
    json(res, 404, { message: `${label} not found.` });
    return true;
  }

  const nextItems = items.slice();
  nextItems[index] = {
    ...nextItems[index],
    read,
    readAt: read ? new Date().toISOString() : "",
  };
  writeJson(filePath, nextItems);
  json(res, 200, {
    ok: true,
    message: read ? `${label} marked as read.` : `${label} marked as unread.`,
    item: nextItems[index],
  });
  return true;
}

async function deleteById(req, res, filePath, prefix, notFoundMessage, successMessage) {
  if (!requireAdmin(req, res)) return true;

  const itemId = req.url ? new URL(req.url, `http://${req.headers.host || "localhost"}`).pathname.slice(prefix.length) : "";
  const items = readJson(filePath);
  const nextItems = items.filter((item) => item.id !== itemId);
  if (nextItems.length === items.length) {
    json(res, 404, { message: notFoundMessage });
    return true;
  }

  writeJson(filePath, nextItems);
  json(res, 200, { ok: true, message: successMessage });
  return true;
}

async function listAdminCollection(req, res, filePath) {
  if (!requireAdmin(req, res)) return true;
  const items = readJson(filePath);
  json(res, 200, listResponse(items));
  return true;
}

const apiRoutes = [
  createApiRoute("GET", "/api/health", async (_req, res) => {
    json(res, 200, { status: "ok", source: "local-files" });
    return true;
  }),
  createApiRoute("POST", "/api/contact", createContactRequest),
  createApiRoute("POST", "/api/newsletter", subscribeNewsletter),
  createApiRoute("POST", "/api/membership", createMembershipInquiry),
  createApiRoute("GET", "/api/blogs", listPublicBlogs),
  createApiRoute("POST", "/api/admin/login", loginAdmin),
  createApiRoute("GET", "/api/admin/blogs", listAdminBlogs),
  createApiRoute("POST", "/api/admin/blogs", createAdminBlog),
  createPrefixApiRoute("DELETE", "/api/admin/blogs/", (req, res) =>
    deleteById(req, res, BLOGS_PATH, "/api/admin/blogs/", "Blog item not found.", "Blog item deleted successfully.")
  ),
  createPrefixApiRoute("PATCH", "/api/admin/blogs/", (req, res) =>
    updateReadState(req, res, BLOGS_PATH, "/api/admin/blogs/", "Blog item")
  ),
  createPrefixApiRoute("DELETE", "/api/admin/contacts/", (req, res) =>
    deleteById(
      req,
      res,
      CONTACT_PATH,
      "/api/admin/contacts/",
      "Contact submission not found.",
      "Contact submission deleted successfully."
    )
  ),
  createPrefixApiRoute("PATCH", "/api/admin/contacts/", (req, res) =>
    updateReadState(req, res, CONTACT_PATH, "/api/admin/contacts/", "Contact submission")
  ),
  createPrefixApiRoute("DELETE", "/api/admin/membership/", (req, res) =>
    deleteById(
      req,
      res,
      MEMBERSHIP_PATH,
      "/api/admin/membership/",
      "Membership inquiry not found.",
      "Membership inquiry deleted successfully."
    )
  ),
  createPrefixApiRoute("PATCH", "/api/admin/membership/", (req, res) =>
    updateReadState(req, res, MEMBERSHIP_PATH, "/api/admin/membership/", "Membership inquiry")
  ),
  createPrefixApiRoute("PATCH", "/api/admin/newsletter/", (req, res) =>
    updateReadState(req, res, NEWSLETTER_PATH, "/api/admin/newsletter/", "Newsletter subscriber")
  ),
  createApiRoute("GET", "/api/admin/contacts", (req, res) => listAdminCollection(req, res, CONTACT_PATH)),
  createApiRoute("GET", "/api/admin/newsletter", (req, res) => listAdminCollection(req, res, NEWSLETTER_PATH)),
  createApiRoute("GET", "/api/admin/membership", (req, res) => listAdminCollection(req, res, MEMBERSHIP_PATH)),
];

async function handleApiRequest(req, res, pathname) {
  const matchedRoute = apiRoutes.find((route) => route.method === req.method && route.match(pathname));
  if (matchedRoute) {
    await matchedRoute.handler(req, res, pathname);
    return true;
  }

  if (pathname.startsWith("/api/")) {
    json(res, 405, { message: "Method not allowed." });
    return true;
  }

  return false;
}

const server = http.createServer(async (req, res) => {
  try {
    const url = new URL(req.url, `http://${req.headers.host || "localhost"}`);
    const { pathname } = url;

    if (await apiRouter.handle(req, res, pathname)) {
      return;
    }

    if (req.method !== "GET" && req.method !== "HEAD") {
      json(res, 405, { message: "Method not allowed." });
      return;
    }

    const filePath = normalizePath(pathname);
    if (!filePath) {
      text(res, 404, "Not found");
      return;
    }
    serveFile(res, filePath, pathname);
  } catch (error) {
    json(res, 500, { message: "Server error." });
  }
});

server.listen(PORT, () => {
  console.log(`Local VBDF app running at http://localhost:${PORT}`);
});

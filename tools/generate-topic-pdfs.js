const fs = require("fs");
const path = require("path");

const OUT_DIR = path.join(__dirname, "..", "public", "reports");
const PAGE = { width: 595, height: 842, margin: 54 };

const TOPICS = [
  {
    file: "au-agenda-2063.pdf",
    title: "AU Agenda 2063",
    kicker: "African Union Blueprint",
    accent: [255, 153, 51],
    theme: [23, 52, 93],
    summary:
      "Africa 2063 is the African Union's 50-year development blueprint for an integrated, prosperous, and peaceful continent led by its people.",
    sections: [
      {
        heading: "What it is",
        text:
          "Agenda 2063 is the African Union's long-term plan for transformation over a 50-year horizon. It was adopted to support inclusive and sustainable socio-economic development across the continent. The framework moves beyond a narrow economic view and treats social inclusion, peace, governance, identity, and continental integration as connected priorities.",
      },
      {
        heading: "The seven aspirations",
        text:
          "The agenda is structured around seven aspirations: a prosperous Africa based on inclusive growth and sustainable development; an integrated continent; good governance, democracy and human rights; peace and security; a strong African cultural identity and shared values; people-driven development with a focus on women and youth; and Africa as a strong united global player and partner.",
      },
      {
        heading: "How it is implemented",
        text:
          "The African Union links Agenda 2063 to national and regional development plans through rolling implementation frameworks. This helps member states connect local priorities to continental goals and measure progress in a practical way. The first ten-year implementation plan was designed to turn the long-term vision into near-term actions, flagship projects, and measurable outcomes.",
      },
      {
        heading: "Why it matters",
        text:
          "Agenda 2063 matters because it frames development as a shared continental project rather than a collection of disconnected national efforts. Its focus on infrastructure, industrialization, education, health, gender equality, peace-building, and integration gives policymakers a common language for long-term transformation.",
      },
      {
        heading: "Quick takeaways",
        text:
          "Think of Agenda 2063 as Africa's roadmap for the next generation. It is ambitious, long-range, and grounded in the idea that prosperity depends on institutions, people, markets, and peace working together.",
      },
    ],
    facts: [
      "50-year continental blueprint",
      "7 aspirations",
      "10-year implementation cycles",
      "Integration and governance are central",
    ],
    source:
      "Prepared from official African Union Agenda 2063 overview and priorities pages.",
  },
  {
    file: "un-sdgs-2030.pdf",
    title: "UN SDGs 2030",
    kicker: "Global Development Goals",
    accent: [23, 52, 93],
    theme: [255, 153, 51],
    summary:
      "The UN Sustainable Development Goals are 17 interconnected goals that aim to end poverty, protect the planet, and improve life for everyone by 2030.",
    sections: [
      {
        heading: "What it is",
        text:
          "The 2030 Agenda for Sustainable Development was adopted by UN Member States in 2015. At its heart are 17 Sustainable Development Goals and 169 targets covering social, economic, and environmental priorities. The agenda is universal: it applies to all countries, not just developing ones, and it is designed to help governments, institutions, businesses, and communities work together.",
      },
      {
        heading: "The five Ps",
        text:
          "The SDGs are often grouped into five broad themes: People, Planet, Prosperity, Peace, and Partnership. This framing helps show that development is not only about income growth. It also includes health, education, equality, climate action, clean energy, strong institutions, and collaboration across borders.",
      },
      {
        heading: "How the goals connect",
        text:
          "The goals are intentionally interconnected. Progress on one goal can support others, while neglecting one area can slow progress elsewhere. For example, better education supports employment, health, gender equality, and poverty reduction. Clean energy supports climate action, health, and economic resilience. That interdependence is one reason the SDGs are treated as a systems agenda.",
      },
      {
        heading: "Why it matters",
        text:
          "The SDGs give governments a common language for measuring progress and coordinating policy. They also help civil society and the private sector align projects with long-term outcomes. In practical terms, the SDGs are a way to turn broad values like dignity and sustainability into measurable priorities and national planning tools.",
      },
      {
        heading: "Quick takeaways",
        text:
          "The SDGs are a global checklist for a fairer and more sustainable world. Their strength is not only in the list of goals, but in the way they connect development, justice, and environmental responsibility.",
      },
    ],
    facts: [
      "17 goals and 169 targets",
      "Universal agenda for all countries",
      "Focus on people, planet, prosperity, peace, partnership",
      "Deadline year: 2030",
    ],
    source:
      "Prepared from the official United Nations Sustainable Development Goals portal.",
  },
  {
    file: "g20-commitments.pdf",
    title: "G20 Commitments",
    kicker: "Major Economies Forum",
    accent: [23, 52, 93],
    theme: [255, 153, 51],
    summary:
      "The G20 is the leading forum for international economic cooperation, bringing major economies together to coordinate on growth, stability, and shared global challenges.",
    sections: [
      {
        heading: "What it is",
        text:
          "The G20 was created in response to the Asian financial crisis of 1997-98 to improve international financial stability. Over time it has grown from a finance-focused forum into a broader platform covering trade, climate change, sustainable development, health, agriculture, energy, environment, anti-corruption, digital issues, and employment.",
      },
      {
        heading: "What commitments usually mean",
        text:
          "When G20 members talk about commitments, they are referring to policy coordination on shared priorities. That includes stabilizing the global economy, improving resilience to shocks, supporting inclusive growth, encouraging sustainable finance, and promoting cooperation on debt, energy transitions, food security, and development finance.",
      },
      {
        heading: "Why it matters",
        text:
          "The G20 matters because it brings together the largest advanced and emerging economies in one place. Even though it is not a treaty organization, its statements and coordinated policy direction can shape markets, influence multilateral institutions, and set the tone for global action on urgent issues.",
      },
      {
        heading: "Current policy direction",
        text:
          "Recent G20 discussions have emphasized inclusive growth, job creation, debt sustainability, climate action, disaster resilience, and a just energy transition. Those themes reflect the way global economic policy now overlaps with social protection and environmental risk.",
      },
      {
        heading: "Quick takeaways",
        text:
          "The G20 is best understood as a coordination table for the world's major economies. Its power comes from consensus-building, peer pressure, and the ability to make major economic and development issues visible at the top level.",
      },
    ],
    facts: [
      "Created after the 1997-98 crisis",
      "Covers finance and wider development issues",
      "Used for coordination, not treaty law",
      "Strong link to growth and stability",
    ],
    source:
      "Prepared from official G20 overview and FAQ material, including the South Africa G20 pages.",
  },
  {
    file: "paris-agreement.pdf",
    title: "Paris Agreement",
    kicker: "Global Climate Treaty",
    accent: [255, 153, 51],
    theme: [23, 52, 93],
    summary:
      "The Paris Agreement is the landmark global climate treaty that aims to keep warming well below 2C while pursuing efforts to limit it to 1.5C.",
    sections: [
      {
        heading: "What it is",
        text:
          "The Paris Agreement was adopted in 2015 under the UN climate framework and entered into force in 2016. It is a legally binding international treaty that anchors global climate cooperation. Its central purpose is to strengthen the global response to climate change by linking mitigation, adaptation, finance, transparency, and capacity-building.",
      },
      {
        heading: "Temperature goal",
        text:
          "The agreement asks countries to hold the increase in global average temperature to well below 2C above pre-industrial levels and to pursue efforts to limit warming to 1.5C. That wording matters because it sets a clear direction for emissions reduction while leaving national governments room to decide how to act domestically.",
      },
      {
        heading: "National climate plans",
        text:
          "Each party submits nationally determined contributions, or NDCs, and updates them every five years. These plans are the main way countries communicate how they will cut emissions and adapt to climate impacts. The cycle is meant to create stronger ambition over time through regular review and revision.",
      },
      {
        heading: "Transparency and finance",
        text:
          "The agreement includes an enhanced transparency framework so countries can report progress in a more consistent way. It also recognizes the importance of climate finance, technology transfer, and capacity-building, especially for developing countries that need support to transition and adapt.",
      },
      {
        heading: "Quick takeaways",
        text:
          "The Paris Agreement is the foundation of modern global climate action. It combines a long-term temperature goal with national flexibility, making it a durable framework for emissions reduction, adaptation, and climate resilience.",
      },
    ],
    facts: [
      "Adopted in 2015, in force since 2016",
      "Target: well below 2C, pursue 1.5C",
      "Five-year NDC update cycle",
      "Covers mitigation, adaptation, finance, transparency",
    ],
    source:
      "Prepared from official UNFCCC climate and Paris Agreement material.",
  },
];

const sharedBackdrop = [
  "0.95 0.97 0.99 rg",
  `0 0 ${PAGE.width} ${PAGE.height} re f`,
];

function escapePdfText(text) {
  return String(text)
    .replace(/\\/g, "\\\\")
    .replace(/\(/g, "\\(")
    .replace(/\)/g, "\\)");
}

function wrapText(text, maxChars) {
  const words = String(text).split(/\s+/);
  const lines = [];
  let current = "";
  for (const word of words) {
    const candidate = current ? `${current} ${word}` : word;
    if (candidate.length > maxChars && current) {
      lines.push(current);
      current = word;
    } else {
      current = candidate;
    }
  }
  if (current) lines.push(current);
  return lines;
}

function colorString(rgb) {
  return `${(rgb[0] / 255).toFixed(3)} ${(rgb[1] / 255).toFixed(3)} ${(rgb[2] / 255).toFixed(3)}`;
}

function makePage(theme, title, pageNum, bodyBuilder) {
  const commands = [];
  commands.push(...sharedBackdrop);
  commands.push(`${colorString(theme)} rg`);
  commands.push(`54 770 487 18 re f`);
  commands.push("0.10 0.20 0.35 rg");
  commands.push(`54 742 487 2 re f`);
  commands.push("0 0 0 rg");
  bodyBuilder(commands);
  commands.push("0.45 0.45 0.50 rg");
  commands.push("BT /F1 9 Tf 490 28 Td (Page " + pageNum + ") Tj ET");
  commands.push("0 0 0 rg");
  return commands.join("\n");
}

function addHeader(commands, topic, kicker, accent, title) {
  commands.push(`${colorString(accent)} rg`);
  commands.push(`72 690 95 95 re f`);
  commands.push("1 1 1 rg");
  commands.push("BT /F-Bold 22 Tf 97 732 Td (" + escapePdfText(topic.slice(0, 2).toUpperCase()) + ") Tj ET");
  commands.push("0.10 0.20 0.35 rg");
  commands.push("BT /F-Bold 18 Tf 186 736 Td (" + escapePdfText(kicker.toUpperCase()) + ") Tj ET");
  commands.push("BT /F-Bold 30 Tf 186 700 Td (" + escapePdfText(title) + ") Tj ET");
}

function addParagraph(commands, text, x, y, widthChars, fontSize, leading, color = "0 0 0") {
  const lines = wrapText(text, widthChars);
  commands.push(`${color} rg`);
  commands.push("BT");
  commands.push(`/F1 ${fontSize} Tf`);
  commands.push(`${x} ${y} Td`);
  let first = true;
  for (const line of lines) {
    if (!first) commands.push(`0 -${leading} Td`);
    commands.push(`(${escapePdfText(line)}) Tj`);
    first = false;
  }
  commands.push("ET");
  return y - leading * Math.max(lines.length - 1, 0);
}

function addBullets(commands, bullets, x, y, widthChars) {
  let currentY = y;
  for (const bullet of bullets) {
    commands.push("0.10 0.20 0.35 rg");
    commands.push(`BT /F-Bold 14 Tf ${x} ${currentY} Td (•) Tj ET`);
    commands.push("0 0 0 rg");
    currentY = addParagraph(commands, bullet, x + 18, currentY, widthChars, 12, 17, "0.15 0.18 0.24");
    currentY -= 14;
  }
}

function addFactsBox(commands, facts, accent, x, y) {
  commands.push(`${colorString(accent)} rg`);
  commands.push(`${x} ${y} 470 110 re f`);
  commands.push("1 1 1 rg");
  commands.push(`BT /F-Bold 14 Tf ${x + 18} ${y + 80} Td (At a glance) Tj ET`);
  let factY = y + 58;
  facts.forEach((fact) => {
    commands.push(`BT /F1 11 Tf ${x + 18} ${factY} Td (- ${escapePdfText(fact)}) Tj ET`);
    factY -= 18;
  });
}

function makeCoverPage(topic) {
  const c = [];
  c.push(...sharedBackdrop);
  c.push(`${colorString(topic.theme)} rg`);
  c.push(`0 660 595 182 re f`);
  c.push(`${colorString(topic.accent)} rg`);
  c.push(`0 640 595 20 re f`);
  c.push("1 1 1 rg");
  c.push("BT /F-Bold 24 Tf 54 780 Td (VBDF 2047 Knowledge Brief) Tj ET");
  c.push("BT /F-Bold 32 Tf 54 730 Td (" + escapePdfText(topic.title) + ") Tj ET");
  c.push("BT /F1 14 Tf 54 694 Td (" + escapePdfText(topic.kicker) + ") Tj ET");
  addParagraph(c, topic.summary, 54, 638, 58, 15, 20, "0.12 0.16 0.22");
  c.push(`${colorString(topic.accent)} rg`);
  c.push("72 498 210 120 re f");
  c.push("0.10 0.20 0.35 rg");
  c.push("322 498 220 120 re f");
  c.push("1 1 1 rg");
  c.push("BT /F-Bold 14 Tf 90 562 Td (What this report covers) Tj ET");
  c.push("BT /F1 11 Tf 90 538 Td (5 pages of context, key ideas, and takeaways) Tj ET");
  c.push("BT /F1 11 Tf 90 518 Td (Written for quick reading and easy sharing) Tj ET");
  c.push("BT /F-Bold 14 Tf 340 562 Td (Why it matters) Tj ET");
  c.push("BT /F1 11 Tf 340 538 Td (A concise guide for users) Tj ET");
  c.push("BT /F1 11 Tf 340 518 Td (Reading the theme through a policy lens) Tj ET");
  addFactsBox(c, topic.facts, topic.accent, 54, 336);
  c.push("0.10 0.20 0.35 rg");
  c.push("BT /F-Bold 11 Tf 54 284 Td (Prepared from official public sources) Tj ET");
  c.push("BT /F1 10 Tf 54 266 Td (" + escapePdfText(topic.source) + ") Tj ET");
  return makePage(topic.theme, topic.title, 1, () => c);
}

function makeContentPage(topic, pageNum, sectionIndexes, headingLabel) {
  return makePage(topic.theme, topic.title, pageNum, (commands) => {
    addHeader(commands, topic.title, topic.kicker, topic.accent, topic.title);
    commands.push(`BT /F-Bold 16 Tf 54 640 Td (${escapePdfText(headingLabel)}) Tj ET`);
    commands.push(`${colorString(topic.accent)} rg`);
    commands.push(`54 628 110 4 re f`);
    let y = 592;
    sectionIndexes.forEach((idx, i) => {
      const sec = topic.sections[idx];
      commands.push("0.10 0.20 0.35 rg");
      commands.push(`BT /F-Bold 13 Tf 54 ${y} Td (${escapePdfText(sec.heading)}) Tj ET`);
      y -= 22;
      y = addParagraph(commands, sec.text, 54, y, 68, 11, 16, "0.15 0.18 0.24");
      y -= 16;
      if (i < sectionIndexes.length - 1) {
        commands.push("0.82 0.85 0.90 rg");
        commands.push(`54 ${y} 487 1 re f`);
        y -= 24;
      }
    });
    commands.push(`${colorString(topic.accent)} rg`);
    commands.push(`360 70 182 88 re f`);
    commands.push("1 1 1 rg");
    commands.push(`BT /F-Bold 12 Tf 378 128 Td (Key idea) Tj ET`);
    addParagraph(commands, topic.summary, 378, 110, 28, 10, 14, "1 1 1");
  });
}

function makeClosingPage(topic) {
  return makePage(topic.theme, topic.title, 5, (commands) => {
    addHeader(commands, topic.title, topic.kicker, topic.accent, topic.title);
    commands.push(`BT /F-Bold 16 Tf 54 636 Td (Why readers should care) Tj ET`);
    commands.push(`${colorString(topic.accent)} rg`);
    commands.push(`54 624 155 4 re f`);
    addParagraph(
      commands,
      topic.summary + " This final page pulls the idea together so the reader can remember the purpose, the policy logic, and the practical direction in one glance.",
      54,
      590,
      70,
      11,
      16,
      "0.15 0.18 0.24"
    );
    commands.push("0.10 0.20 0.35 rg");
    commands.push("BT /F-Bold 13 Tf 54 468 Td (Reading notes) Tj ET");
    addBullets(commands, [
      "Use this brief as a quick introduction before deeper reading.",
      "The PDF is designed to work as a clean handout and a web download.",
      "The language favors clarity over jargon while staying aligned with official public information.",
    ], 54, 444, 66);
    addFactsBox(commands, topic.facts, topic.accent, 54, 170);
    commands.push("0.10 0.20 0.35 rg");
    commands.push("BT /F-Bold 12 Tf 54 120 Td (Source note) Tj ET");
    addParagraph(commands, topic.source, 54, 102, 70, 10, 14, "0.15 0.18 0.24");
    commands.push(`${colorString(topic.theme)} rg`);
    commands.push(`366 84 156 42 re f`);
    commands.push("1 1 1 rg");
    commands.push("BT /F-Bold 11 Tf 390 101 Td (VBDF 2047 Library Brief) Tj ET");
  });
}

function generatePdf(topic) {
  const pages = [
    makeCoverPage(topic),
    makeContentPage(topic, 2, [0, 1], "Overview and core ideas"),
    makeContentPage(topic, 3, [2], "How it works in practice"),
    makeContentPage(topic, 4, [3], "Why it matters now"),
    makeClosingPage(topic),
  ];

  const objects = [];
  const offsets = [0];

  function addObject(text) {
    const body = typeof text === "string" ? text : String(text);
    objects.push(body);
  }

  addObject("1 0 obj<</Type /Catalog /Pages 2 0 R>>endobj\n");
  addObject(`2 0 obj<</Type /Pages /Kids [${pages.map((_, i) => `${3 + i * 2} 0 R`).join(" ")}] /Count ${pages.length}>>endobj\n`);

  pages.forEach((content, i) => {
    const pageObjNum = 3 + i * 2;
    const contentObjNum = 4 + i * 2;
    addObject(
      `${pageObjNum} 0 obj<</Type /Page /Parent 2 0 R /MediaBox [0 0 ${PAGE.width} ${PAGE.height}] /Resources <</Font <</F1 17 0 R /F-Bold 18 0 R>>>> /Contents ${contentObjNum} 0 R>>endobj\n`
    );
    const contentBytes = Buffer.from(content, "utf8");
    addObject(
      `${contentObjNum} 0 obj<</Length ${contentBytes.length}>>stream\n${content}\nendstream\nendobj\n`
    );
  });

  addObject("17 0 obj<</Type /Font /Subtype /Type1 /BaseFont /Helvetica>>endobj\n");
  addObject("18 0 obj<</Type /Font /Subtype /Type1 /BaseFont /Helvetica-Bold>>endobj\n");

  let pdf = "%PDF-1.4\n";
  const offsetMap = [];
  offsetMap.push(0);
  for (const obj of objects) {
    offsetMap.push(Buffer.byteLength(pdf, "utf8"));
    pdf += obj;
  }

  const xrefStart = Buffer.byteLength(pdf, "utf8");
  pdf += `xref\n0 ${objects.length + 1}\n`;
  pdf += "0000000000 65535 f \n";
  for (let i = 1; i <= objects.length; i++) {
    pdf += `${String(offsetMap[i]).padStart(10, "0")} 00000 n \n`;
  }
  pdf += `trailer<</Size ${objects.length + 1} /Root 1 0 R>>\nstartxref\n${xrefStart}\n%%EOF`;
  return Buffer.from(pdf, "utf8");
}

if (!fs.existsSync(OUT_DIR)) {
  fs.mkdirSync(OUT_DIR, { recursive: true });
}

for (const topic of TOPICS) {
  fs.writeFileSync(path.join(OUT_DIR, topic.file), generatePdf(topic));
}

console.log(`Generated ${TOPICS.length} topic PDFs in ${OUT_DIR}`);

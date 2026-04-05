(() => {
  if (location.pathname.startsWith("/admin")) return;

  const MEMBERS = [
    {
      name: "Shivam Jangid",
      role: "Membership Outreach",
      contribution: "Leads community onboarding, follows up with new members, and keeps the mission visible through consistent outreach and relationship building.",
      photo: "/assets/generated/leader-shivam.png",
    },
    {
      name: "Ganesh Singh Rajawat",
      role: "Regional Liaison",
      contribution: "Builds district-level partnerships, coordinates local participation, and helps translate forum goals into action at the grassroots level.",
      photo: "/assets/generated/leader-ganesh.png",
    },
    {
      name: "Aditi Verma",
      role: "Policy Research",
      contribution: "Prepares briefings, notes, and evidence-backed content for the programs team so every initiative is guided by clear research and practical direction.",
    },
    {
      name: "Rahul Meena",
      role: "Digital Outreach",
      contribution: "Supports social campaigns, digital campaigns, and public communication to keep the mission active across online communities and public conversations.",
    },
    {
      name: "Priya Nair",
      role: "Program Support",
      contribution: "Assists with event planning, volunteer coordination, and member engagement, making sure every program runs smoothly and inclusively.",
    },
    {
      name: "Faizan Khan",
      role: "Partnerships",
      contribution: "Connects the forum with institutions, nurtures collaborative initiatives, and expands the support network around the mission.",
    },
  ];

  const makeAvatar = (name, role) => {
    const initials = name
      .split(" ")
      .map((part) => part[0])
      .filter(Boolean)
      .slice(0, 2)
      .join("");
    const palette = [
      ["#ff9933", "#17345d"],
      ["#1f6b3a", "#17345d"],
      ["#6a4cff", "#17345d"],
      ["#0ea5e9", "#17345d"],
      ["#d97706", "#17345d"],
      ["#ef4444", "#17345d"],
    ];
    const index = role.length % palette.length;
    const [a, b] = palette[index];
    return `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
      <svg xmlns="http://www.w3.org/2000/svg" width="240" height="240" viewBox="0 0 240 240">
        <defs>
          <linearGradient id="g" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0%" stop-color="${a}"/>
            <stop offset="100%" stop-color="${b}"/>
          </linearGradient>
        </defs>
        <rect width="240" height="240" rx="120" fill="url(#g)"/>
        <circle cx="120" cy="96" r="36" fill="rgba(255,255,255,0.2)"/>
        <path d="M68 200c8-40 31-58 52-58s44 18 52 58" fill="rgba(255,255,255,0.18)"/>
        <text x="120" y="126" fill="#fff" font-family="Georgia, serif" font-size="54" font-weight="700" text-anchor="middle">${initials}</text>
      </svg>
    `)}`;
  };

  const buildCard = (member) => `
    <article class="vbdf-member-card">
      <div class="vbdf-member-portrait">
        <img src="${member.photo || makeAvatar(member.name, member.role)}" alt="${member.name}" loading="lazy" />
      </div>
      <div class="vbdf-member-chip">${member.role}</div>
      <h3>${member.name}</h3>
      <p>${member.contribution}</p>
    </article>
  `;

  const mount = () => {
    if (document.querySelector("#members")) return true;
    const footer = document.querySelector("footer");
    if (!footer) return false;

    const section = document.createElement("section");
    section.id = "members";
    section.dataset.vbdfMembersApplied = "true";
    section.innerHTML = `
      <div class="vbdf-members-shell">
        <div class="vbdf-members-head">
          <div class="vbdf-members-kicker">Our People</div>
          <h2>Members Driving Viksit Bharat</h2>
          <p>These contributors represent the spirit of the mission, working with commitment, skill, and a shared belief in India's progress.</p>
        </div>

        <div class="vbdf-members-track">
          <div class="vbdf-members-marquee">
            ${MEMBERS.map(buildCard).join("")}
            ${MEMBERS.map(buildCard).join("")}
          </div>
        </div>
      </div>
    `;

    const style = document.createElement("style");
    style.textContent = `
      #members {
        padding: 96px 0 88px;
        background:
          radial-gradient(circle at top left, rgba(255, 153, 51, 0.10), transparent 24%),
          radial-gradient(circle at bottom right, rgba(23, 52, 93, 0.10), transparent 26%),
          linear-gradient(180deg, #f6f8fc 0%, #edf2f7 100%);
        color: #17345d;
      }
      #members .vbdf-members-shell {
        width: min(1500px, calc(100% - 20px));
        margin: 0 auto;
      }
      #members .vbdf-members-head {
        text-align: center;
        max-width: 760px;
        margin: 0 auto 34px;
      }
      #members .vbdf-members-kicker {
        display: inline-flex;
        align-items: center;
        gap: 12px;
        color: #ff9933;
        text-transform: uppercase;
        letter-spacing: 0.25em;
        font-size: 0.78rem;
        font-weight: 800;
        margin-bottom: 12px;
      }
      #members .vbdf-members-kicker::before,
      #members .vbdf-members-kicker::after {
        content: "";
        width: 40px;
        height: 2px;
        background: #ff9933;
      }
      #members h2 {
        margin: 0;
        font-family: Georgia, "Times New Roman", serif;
        font-size: clamp(2rem, 3vw, 3.1rem);
        line-height: 1.1;
        color: #17345d;
      }
      #members .vbdf-members-head p {
        margin: 14px auto 0;
        color: rgba(23, 52, 93, 0.78);
        font-size: 1rem;
        line-height: 1.8;
      }
      #members .vbdf-members-track {
        overflow: hidden;
        border-radius: 32px;
        border: 1px solid rgba(23, 52, 93, 0.08);
        background: rgba(255, 255, 255, 0.7);
        box-shadow: 0 24px 60px rgba(10, 22, 40, 0.08);
        padding: 24px 0;
      }
      #members .vbdf-members-marquee {
        display: flex;
        gap: 22px;
        width: max-content;
        animation: vbdf-members-scroll 34s linear infinite;
        padding: 14px 24px;
      }
      #members .vbdf-members-track:hover .vbdf-members-marquee {
        animation-play-state: paused;
      }
      #members .vbdf-member-card {
        width: 360px;
        flex: 0 0 auto;
        border-radius: 28px;
        padding: 22px;
        background: linear-gradient(180deg, #17345d 0%, #0f2344 100%);
        color: #fff;
        box-shadow: 0 18px 40px rgba(15, 35, 68, 0.22);
        border: 1px solid rgba(255, 255, 255, 0.08);
      }
      #members .vbdf-member-portrait {
        width: 100%;
        display: flex;
        justify-content: center;
        margin-bottom: 18px;
      }
      #members .vbdf-member-portrait img {
        width: 110px;
        height: 110px;
        border-radius: 50%;
        object-fit: cover;
        border: 4px solid rgba(255, 255, 255, 0.18);
        box-shadow: 0 16px 28px rgba(0, 0, 0, 0.22);
        background: #fff;
      }
      #members .vbdf-member-chip {
        display: inline-flex;
        align-items: center;
        padding: 7px 12px;
        border-radius: 999px;
        background: rgba(255, 255, 255, 0.09);
        color: #ffcf99;
        font-size: 0.72rem;
        font-weight: 800;
        letter-spacing: 0.12em;
        text-transform: uppercase;
      }
      #members .vbdf-member-card h3 {
        margin: 14px 0 10px;
        font-size: 1.42rem;
        line-height: 1.2;
        color: #fff;
      }
      #members .vbdf-member-card p {
        margin: 0;
        color: rgba(255, 255, 255, 0.82);
        line-height: 1.8;
        font-size: 0.97rem;
      }
      @keyframes vbdf-members-scroll {
        from { transform: translateX(0); }
        to { transform: translateX(-50%); }
      }
      @media (max-width: 768px) {
        #members {
          padding: 72px 0 72px;
        }
        #members .vbdf-member-card {
          width: 300px;
        }
        #members .vbdf-member-portrait img {
          width: 96px;
          height: 96px;
        }
      }
    `;

    document.head.appendChild(style);
    footer.before(section);
    return true;
  };

  if (!mount()) {
    const observer = new MutationObserver(() => {
      if (mount()) observer.disconnect();
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
    setTimeout(() => observer.disconnect(), 10000);
  }
})();

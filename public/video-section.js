(() => {
  if (location.pathname.startsWith("/admin")) return;
  if (document.querySelector("[data-vbdf-video-section]")) return;

  const section = document.createElement("section");
  section.setAttribute("data-vbdf-video-section", "true");
  section.className = "vbdf-video-section";
  section.innerHTML = `
    <div class="vbdf-video-shell">
      <div class="vbdf-video-copy">
        <p class="vbdf-video-kicker">Featured Video</p>
        <h2>Watch the Vision in Motion</h2>
        <p>
          Explore the story behind Viksit Bharat 2047 with this featured video.
          Use the controls to play or stop it right on the website.
        </p>
        <div class="vbdf-video-actions">
          <button type="button" class="vbdf-video-btn vbdf-video-btn-primary" data-vbdf-video-play>
            Play Video
          </button>
          <button type="button" class="vbdf-video-btn vbdf-video-btn-secondary" data-vbdf-video-stop>
            Stop Video
          </button>
        </div>
        <div class="vbdf-video-status" data-vbdf-video-status>Loading preview...</div>
      </div>
      <div class="vbdf-video-frame-wrap">
        <iframe
          class="vbdf-video-frame"
          data-vbdf-video-player
          id="vbdf-video-player"
          title="Viksit Bharat 2047 featured video"
          src="https://www.youtube.com/embed/w1PRlW0uLDs?rel=0&modestbranding=1&playsinline=1&enablejsapi=1"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowfullscreen
        ></iframe>
      </div>
    </div>
  `;

  const style = document.createElement("style");
  style.textContent = `
    .vbdf-video-section {
      background:
        radial-gradient(circle at top left, rgba(255, 153, 51, 0.16), transparent 34%),
        radial-gradient(circle at bottom right, rgba(23, 52, 93, 0.28), transparent 40%),
        linear-gradient(180deg, #f5f8fc 0%, #e9eef6 100%);
      border-top: 1px solid rgba(23, 52, 93, 0.08);
      padding: 72px 0 84px;
    }
    .vbdf-video-shell {
      width: min(1180px, calc(100% - 3rem));
      margin: 0 auto;
      display: grid;
      grid-template-columns: 1.05fr 1.35fr;
      gap: 28px;
      align-items: center;
      background: linear-gradient(135deg, rgba(10, 22, 40, 0.98), rgba(15, 31, 58, 0.96));
      color: #fff;
      border-radius: 28px;
      padding: 28px;
      box-shadow: 0 28px 60px rgba(10, 22, 40, 0.18);
      position: relative;
      overflow: hidden;
    }
    .vbdf-video-shell::before {
      content: "";
      position: absolute;
      inset: 0;
      background: linear-gradient(135deg, rgba(255, 153, 51, 0.12), transparent 40%);
      pointer-events: none;
    }
    .vbdf-video-copy,
    .vbdf-video-frame-wrap {
      position: relative;
      z-index: 1;
    }
    .vbdf-video-kicker {
      margin: 0 0 10px;
      color: #ff9933;
      text-transform: uppercase;
      letter-spacing: 0.18em;
      font-weight: 700;
      font-size: 0.78rem;
    }
    .vbdf-video-copy h2 {
      margin: 0 0 14px;
      font-size: clamp(1.7rem, 3vw, 2.6rem);
      line-height: 1.05;
      font-family: Georgia, "Times New Roman", serif;
    }
    .vbdf-video-copy p {
      margin: 0;
      color: rgba(255, 255, 255, 0.76);
      max-width: 34rem;
      line-height: 1.7;
      font-size: 1rem;
    }
    .vbdf-video-actions {
      display: flex;
      flex-wrap: wrap;
      gap: 12px;
      margin-top: 24px;
    }
    .vbdf-video-btn {
      border: 0;
      border-radius: 999px;
      padding: 14px 20px;
      font-weight: 700;
      cursor: pointer;
      transition: transform 0.18s ease, box-shadow 0.18s ease, opacity 0.18s ease;
    }
    .vbdf-video-btn:hover {
      transform: translateY(-1px);
    }
    .vbdf-video-btn-primary {
      background: linear-gradient(135deg, #ff9933, #ffb566);
      color: #0a1628;
      box-shadow: 0 16px 30px rgba(255, 153, 51, 0.24);
    }
    .vbdf-video-btn-secondary {
      background: rgba(255, 255, 255, 0.08);
      color: #fff;
      border: 1px solid rgba(255, 255, 255, 0.16);
    }
    .vbdf-video-status {
      margin-top: 16px;
      font-size: 0.92rem;
      color: rgba(255, 255, 255, 0.58);
    }
    .vbdf-video-frame-wrap {
      background: rgba(255, 255, 255, 0.06);
      border: 1px solid rgba(255, 255, 255, 0.1);
      border-radius: 24px;
      padding: 14px;
    }
    .vbdf-video-frame {
      width: 100%;
      aspect-ratio: 16 / 9;
      border-radius: 18px;
      overflow: hidden;
      background: #000;
      display: block;
    }
    @media (max-width: 900px) {
      .vbdf-video-shell {
        grid-template-columns: 1fr;
        width: min(1180px, calc(100% - 1.5rem));
        padding: 22px;
      }
    }
  `;

  const insertSection = () => {
    if (section.isConnected) return true;
    const footer = document.querySelector("footer");
    if (footer && footer.parentElement) {
      footer.parentElement.insertBefore(section, footer);
      document.head.appendChild(style);
      return true;
    }
    const main = document.querySelector("main");
    if (main && main.parentElement) {
      main.parentElement.appendChild(section);
      document.head.appendChild(style);
      return true;
    }
    return false;
  };

  if (!insertSection()) {
    const observer = new MutationObserver(() => {
      if (insertSection()) {
        observer.disconnect();
      }
    });
    observer.observe(document.documentElement, { childList: true, subtree: true });
    setTimeout(() => observer.disconnect(), 10000);
  }

  const playButton = section.querySelector("[data-vbdf-video-play]");
  const stopButton = section.querySelector("[data-vbdf-video-stop]");
  const status = section.querySelector("[data-vbdf-video-status]");
  const playerHost = section.querySelector("[data-vbdf-video-player]");
  const videoId = "w1PRlW0uLDs";

  let player = null;
  let pendingAction = null;
  let apiRequested = false;

  function setStatus(message) {
    if (status) status.textContent = message;
  }

  function requestApi() {
    if (apiRequested) return;
    apiRequested = true;
    if (window.YT && window.YT.Player) {
      initPlayer();
      return;
    }
    const existing = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
    if (!existing) {
      const tag = document.createElement("script");
      tag.src = "https://www.youtube.com/iframe_api";
      tag.async = true;
      document.head.appendChild(tag);
    }
    window.onYouTubeIframeAPIReady = () => {
      initPlayer();
    };
  }

  function initPlayer() {
    if (player || !(window.YT && window.YT.Player) || !playerHost) return;
    player = new YT.Player("vbdf-video-player", {
      playerVars: {
        rel: 0,
        modestbranding: 1,
        playsinline: 1,
        controls: 1,
      },
      events: {
        onReady: () => {
          setStatus("Ready to play.");
          if (pendingAction === "play") {
            player.playVideo();
            setStatus("Playing.");
          } else if (pendingAction === "stop") {
            player.stopVideo();
            setStatus("Stopped.");
          }
          pendingAction = null;
        },
        onStateChange: (event) => {
          if (event.data === YT.PlayerState.PLAYING) {
            setStatus("Playing.");
          } else if (event.data === YT.PlayerState.PAUSED) {
            setStatus("Paused.");
          } else if (event.data === YT.PlayerState.ENDED) {
            setStatus("Video ended.");
          }
        },
      },
    });
  }

  playButton.addEventListener("click", () => {
    requestApi();
    if (player && player.playVideo) {
      player.playVideo();
      setStatus("Playing.");
      return;
    }
    pendingAction = "play";
    setStatus("Loading video...");
  });

  stopButton.addEventListener("click", () => {
    requestApi();
    if (player && player.stopVideo) {
      player.stopVideo();
      setStatus("Stopped.");
      return;
    }
    pendingAction = "stop";
    setStatus("Stopping video...");
  });

  requestApi();
})();

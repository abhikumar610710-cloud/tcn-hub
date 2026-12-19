(function () {
  if (document.getElementById("tch-chat-widget")) return;

  const BASE = "https://totalcryptohub.com";
  const LOGO_URL = `${BASE}/logos/tcn-logo.png`;
  const WORKER_URL = "https://tch-ai-chat.abhikumar610710.workers.dev";
  const YT_SUB_URL = "https://www.youtube.com/@TotalCryptoNetwork?sub_confirmation=1";
  const NAME_KEY = "tch_user_name";
  const LIMIT_KEY = "tch_daily_limit";
  const DAILY_LIMIT = 35;
  const WARN_AT = 30;
  const COOLDOWN_MS = 3000;

  const style = document.createElement("style");
  style.textContent = `
    #tch-chat-btn {
      position: fixed;
      bottom: 18px;
      right: 18px;
      z-index: 9998;
      display: inline-flex;
      align-items: center;
      justify-content: flex-start;
      width: 50px;
      height: 50px;
      padding: 0 8px;
      gap: 0;
      border: 1.5px solid rgba(52, 211, 153, 0.9);
      border-radius: 999px;
      background: linear-gradient(135deg, #059669, #047857);
      color: #ffffff;
      font-family: "Plus Jakarta Sans", system-ui, sans-serif;
      font-size: 13px;
      font-weight: 700;
      letter-spacing: 0.2px;
      box-shadow: 0 6px 20px rgba(4, 120, 87, 0.4);
      cursor: pointer;
      overflow: hidden;
      transition: width 0.28s ease, padding 0.28s ease, gap 0.28s ease, transform 0.2s ease, box-shadow 0.2s ease;
    }
    #tch-chat-btn:hover {
      width: 146px;
      padding: 0 14px 0 8px;
      gap: 8px;
      transform: translateY(-2px);
      box-shadow: 0 10px 26px rgba(4, 120, 87, 0.5);
    }
    .tch-btn-logo {
      width: 32px;
      height: 32px;
      border-radius: 50%;
      overflow: hidden;
      flex: 0 0 32px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: transparent;
    }
    .tch-btn-logo img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transform: scale(1.18);
      mix-blend-mode: screen;
      display: block;
    }
    .tch-btn-text {
      opacity: 0;
      max-width: 0;
      white-space: nowrap;
      transition: opacity 0.2s ease, max-width 0.28s ease;
    }
    #tch-chat-btn:hover .tch-btn-text {
      opacity: 1;
      max-width: 96px;
    }

    #tch-chat-box {
      position: fixed;
      bottom: 18px;
      right: 18px;
      z-index: 99999;
      width: 390px;
      max-width: calc(100vw - 24px);
      height: 570px;
      max-height: calc(100vh - 36px);
      display: none;
      flex-direction: column;
      border-radius: 22px;
      border: 1.5px solid #86efac;
      background: #f0fdf8;
      color: #061a2e;
      font-family: "Plus Jakarta Sans", system-ui, -apple-system, sans-serif;
      box-shadow: 0 18px 46px rgba(4, 120, 87, 0.22);
      overflow: hidden;
      transition: all 0.24s ease;
    }
    #tch-chat-box.open { display: flex; }

    #tch-chat-box.maximized {
      top: 12px !important;
      left: 12px !important;
      right: 12px !important;
      bottom: 12px !important;
      width: calc(100vw - 24px) !important;
      height: calc(100vh - 24px) !important;
      max-width: none !important;
      max-height: none !important;
      border-radius: 20px;
    }

    .tch-header {
      padding: 13px 16px;
      background: linear-gradient(135deg, #059669, #047857);
      color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
      flex-shrink: 0;
    }
    .tch-header-left {
      display: flex;
      align-items: center;
      gap: 9px;
      min-width: 0;
    }
    .tch-header-logo-wrap {
      width: 30px;
      height: 30px;
      border-radius: 50%;
      overflow: hidden;
      flex: 0 0 30px;
      display: flex;
      align-items: center;
      justify-content: center;
      background: transparent;
    }
    .tch-header-logo {
      width: 100%;
      height: 100%;
      object-fit: cover;
      transform: scale(1.18);
      mix-blend-mode: screen;
      display: block;
    }
    .tch-header strong { font-size: 14px; display: block; line-height: 1.2; }
    .tch-header small { font-size: 11px; opacity: 0.92; display: block; }
    .tch-header-actions {
      display: flex;
      align-items: center;
      gap: 6px;
      flex-shrink: 0;
    }
    .tch-hdr-btn {
      background: rgba(255, 255, 255, 0.2);
      border: none;
      color: #ffffff;
      width: 29px;
      height: 29px;
      border-radius: 50%;
      font-size: 14px;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: background 0.15s ease;
    }
    .tch-hdr-btn:hover { background: rgba(255, 255, 255, 0.35); }

    /* Name Gate Card */
    .tch-name-screen {
      flex: 1;
      display: flex;
      flex-direction: column;
      align-items: center;
      justify-content: center;
      padding: 24px 20px;
      text-align: center;
      background: linear-gradient(180deg, #dcfce7 0%, #f0fdf8 100%);
    }
    .tch-name-card {
      width: 100%;
      max-width: 340px;
      background: #ffffff;
      border: 1.5px solid #86efac;
      border-radius: 20px;
      padding: 22px 18px;
      box-shadow: 0 8px 24px rgba(5, 150, 105, 0.12);
    }
    .tch-name-card h3 {
      margin: 0 0 6px;
      font-size: 17px;
      color: #047857;
    }
    .tch-name-card p {
      margin: 0 0 14px;
      font-size: 13.5px;
      color: #475569;
      line-height: 1.5;
    }
    .tch-name-form {
      display: flex;
      flex-direction: column;
      gap: 10px;
    }
    .tch-name-form input {
      border: 1.5px solid #a7f3d0;
      border-radius: 12px;
      padding: 11px 13px;
      font-size: 14.5px;
      outline: none;
      color: #061a2e;
    }
    .tch-name-form input:focus { border-color: #059669; }
    .tch-name-form button {
      border: none;
      border-radius: 12px;
      padding: 11px 14px;
      background: linear-gradient(135deg, #059669, #047857);
      color: #ffffff;
      font-size: 14.5px;
      font-weight: 700;
      cursor: pointer;
    }

    /* Upgraded Gemini-Style Crisp & Larger Text */
    .tch-messages {
      flex: 1;
      padding: 16px 14px;
      overflow-y: auto;
      background: linear-gradient(180deg, #e6fbf2 0%, #f8fffe 100%);
      display: flex;
      flex-direction: column;
      gap: 12px;
      font-size: 14.5px;
      line-height: 1.65;
      letter-spacing: 0.01em;
    }
    #tch-chat-box.maximized .tch-messages {
      font-size: 15.5px;
      line-height: 1.72;
    }
    #tch-chat-box.maximized .tch-messages-inner {
      width: 100%;
      max-width: 840px;
      margin: 0 auto;
    }
    .tch-messages-inner {
      display: flex;
      flex-direction: column;
      gap: 12px;
      width: 100%;
    }

    /* Upgraded Mint Green Colorful Welcome Card */
    .tch-welcome-card {
      background: linear-gradient(135deg, #d1fae5 0%, #ecfdf5 55%, #ffffff 100%);
      border: 1.5px solid #6ee7b7;
      border-radius: 20px;
      padding: 18px 16px;
      box-shadow: 0 8px 24px rgba(5, 150, 105, 0.12);
    }
    .tch-welcome-badge {
      display: inline-block;
      background: #ffffff;
      border: 1px solid #6ee7b7;
      color: #047857;
      font-size: 11px;
      font-weight: 800;
      padding: 3px 10px;
      border-radius: 999px;
      margin-bottom: 8px;
      letter-spacing: 0.2px;
    }
    .tch-welcome-title {
      font-size: 19px;
      font-weight: 800;
      background: linear-gradient(90deg, #047857, #059669, #0284c7);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      margin-bottom: 5px;
      letter-spacing: -0.3px;
      line-height: 1.25;
    }
    .tch-welcome-sub {
      font-size: 13.5px;
      color: #1e293b;
      margin-bottom: 13px;
      line-height: 1.5;
      font-weight: 500;
    }

    /* Clean Emerald / Mint Subscribe Button (Matches Website Theme) */
    .tch-sub-btn {
      display: inline-flex;
      align-items: center;
      gap: 6px;
      background: linear-gradient(135deg, #059669, #047857);
      color: #ffffff !important;
      text-decoration: none !important;
      font-size: 12.5px;
      font-weight: 700;
      padding: 8px 15px;
      border-radius: 999px;
      border: 1px solid #34d399;
      margin-top: 12px;
      box-shadow: 0 4px 12px rgba(4, 120, 87, 0.25);
      transition: transform 0.15s ease, box-shadow 0.15s ease, background 0.15s ease;
    }
    .tch-sub-btn:hover {
      background: linear-gradient(135deg, #047857, #065f46);
      transform: translateY(-1px);
      box-shadow: 0 6px 16px rgba(4, 120, 87, 0.35);
    }

    #tch-chat-box.maximized .tch-welcome-card {
      padding: 26px 28px;
      margin-top: 14px;
      border-radius: 24px;
    }
    #tch-chat-box.maximized .tch-welcome-title { font-size: 27px; margin-bottom: 8px; }
    #tch-chat-box.maximized .tch-welcome-sub { font-size: 15.5px; margin-bottom: 18px; }

    .tch-msg-wrap {
      display: flex;
      flex-direction: column;
      max-width: 90%;
    }
    .tch-msg-wrap.bot { align-self: flex-start; }
    .tch-msg-wrap.user { align-self: flex-end; }

    .tch-msg {
      padding: 11px 15px;
      border-radius: 16px;
      word-wrap: break-word;
      -webkit-font-smoothing: antialiased;
    }
    .tch-msg.bot {
      background: #ffffff;
      border: 1px solid #a7f3d0;
      color: #061a2e;
      font-weight: 450;
      box-shadow: 0 3px 12px rgba(4, 120, 87, 0.07);
    }
    .tch-msg.bot b {
      color: #047857;
      font-weight: 700;
    }
    .tch-msg.user {
      background: linear-gradient(135deg, #059669, #047857);
      color: #ffffff;
      font-weight: 500;
      box-shadow: 0 3px 10px rgba(4, 120, 87, 0.18);
    }
    .tch-msg a {
      color: #059669;
      font-weight: 700;
      text-decoration: underline;
      text-underline-offset: 2px;
    }
    .tch-msg a:hover { color: #047857; }

    /* Like / Dislike / Copy Feedback Bar */
    .tch-feedback-bar {
      display: flex;
      align-items: center;
      gap: 6px;
      margin-top: 5px;
      padding-left: 4px;
    }
    .tch-fb-btn {
      background: transparent;
      border: 1px solid #d1fae5;
      color: #475569;
      border-radius: 999px;
      padding: 3px 9px;
      font-size: 12px;
      font-weight: 600;
      cursor: pointer;
      display: inline-flex;
      align-items: center;
      gap: 4px;
      transition: all 0.15s ease;
    }
    .tch-fb-btn:hover {
      background: #ecfdf5;
      color: #047857;
      border-color: #6ee7b7;
    }
    .tch-fb-btn.active-like {
      background: #dcfce7;
      color: #047857;
      border-color: #059669;
    }
    .tch-fb-btn.active-dislike {
      background: #fee2e2;
      color: #b91c1c;
      border-color: #ef4444;
    }
    .tch-fb-note {
      font-size: 11px;
      color: #059669;
      font-weight: 600;
      margin-left: 2px;
    }

    /* Mint Green Quick-Jump Buttons */
    .tch-options-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 8px;
    }
    #tch-chat-box.maximized .tch-options-grid {
      grid-template-columns: 1fr 1fr 1fr;
      gap: 11px;
    }
    .tch-opt-btn {
      border: 1.2px solid #6ee7b7;
      background: linear-gradient(135deg, #d1fae5 0%, #ecfdf5 100%);
      color: #065f46;
      border-radius: 12px;
      padding: 10px 11px;
      font-size: 12.5px;
      font-weight: 700;
      text-align: left;
      cursor: pointer;
      box-shadow: 0 2px 6px rgba(5, 150, 105, 0.08);
      transition: all 0.16s ease;
    }
    #tch-chat-box.maximized .tch-opt-btn {
      padding: 12px 14px;
      font-size: 13.5px;
      border-radius: 14px;
    }
    .tch-opt-btn:hover {
      background: linear-gradient(135deg, #059669, #047857);
      color: #ffffff;
      border-color: #059669;
      transform: translateY(-1px);
    }

    .tch-list-links {
      display: flex;
      flex-direction: column;
      gap: 6px;
      margin-top: 8px;
    }
    .tch-list-links a {
      display: block;
      padding: 9px 12px;
      border-radius: 10px;
      background: #ecfdf5;
      border: 1px solid #a7f3d0;
      color: #065f46;
      font-weight: 700;
      text-decoration: none;
      font-size: 13px;
    }
    .tch-list-links a:hover { background: #d1fae5; }

    .tch-composer-wrap {
      padding: 10px 12px 8px;
      background: #f8fffe;
      border-top: 1px solid #dcfce7;
      flex-shrink: 0;
    }
    #tch-chat-box.maximized .tch-composer-inner {
      width: 100%;
      max-width: 840px;
      margin: 0 auto;
    }
    .tch-input-row {
      display: flex;
      align-items: center;
      padding: 5px 6px 5px 16px;
      gap: 8px;
      border-radius: 999px;
      background: #ffffff;
      border: 1.5px solid #a7f3d0;
      box-shadow: 0 4px 16px rgba(5, 150, 105, 0.1);
    }
    .tch-input-row:focus-within {
      border-color: #059669;
      box-shadow: 0 4px 20px rgba(5, 150, 105, 0.18);
    }
    .tch-input-row input {
      flex: 1;
      border: none;
      background: transparent;
      padding: 8px 0;
      font-size: 14.5px;
      color: #061a2e;
      outline: none;
    }
    .tch-input-row input::placeholder { color: #64748b; }
    .tch-send-btn {
      width: 38px;
      height: 38px;
      border: none;
      border-radius: 50%;
      background: linear-gradient(135deg, #059669, #047857);
      color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: center;
      cursor: pointer;
      flex-shrink: 0;
    }
    .tch-send-btn:disabled { opacity: 0.55; cursor: not-allowed; }
    .tch-footer-note {
      text-align: center;
      font-size: 10.5px;
      color: #64748b;
      margin-top: 6px;
      line-height: 1.35;
      font-weight: 500;
    }
    .tch-footer-note strong { color: #047857; }

    .tch-hidden { display: none !important; }

    @media (max-width: 640px) {
      #tch-chat-btn {
        bottom: 14px;
        right: 12px;
        width: 46px;
        height: 46px;
      }
      .tch-btn-logo { width: 28px; height: 28px; flex: 0 0 28px; }
      #tch-chat-box {
        bottom: 12px;
        right: 10px;
        width: calc(100vw - 20px);
        height: 85vh;
        max-height: calc(100vh - 24px);
      }
      /* Phone par 1-line slideable chips */
      .tch-options-grid,
      #tch-chat-box.maximized .tch-options-grid {
        display: flex;
        flex-wrap: nowrap;
        overflow-x: auto;
        gap: 8px;
        padding-bottom: 6px;
        -webkit-overflow-scrolling: touch;
        scrollbar-width: none;
      }
      .tch-options-grid::-webkit-scrollbar {
        display: none;
      }
      .tch-opt-btn {
        flex: 0 0 auto;
        white-space: nowrap;
        padding: 8px 13px;
        border-radius: 999px;
        font-size: 12.5px;
      }
    }
  `;
  document.head.appendChild(style);

  const widget = document.createElement("div");
  widget.id = "tch-chat-widget";
  widget.innerHTML = `
    <div id="tch-chat-box" role="dialog" aria-label="Total Crypto Hub Assistant">
      <div class="tch-header">
        <div class="tch-header-left">
          <div class="tch-header-logo-wrap">
            <img class="tch-header-logo" src="${LOGO_URL}" alt="TCH" onerror="this.parentElement.style.display='none';">
          </div>
          <div>
            <strong>Total Crypto Hub</strong>
            <small>Online • Smart AI Assistant</small>
          </div>
        </div>
        <div class="tch-header-actions">
          <button class="tch-hdr-btn" id="tch-resize-btn" type="button" title="Bada / Chhota karein" aria-label="Maximize or restore chat">⤢</button>
          <button class="tch-hdr-btn" id="tch-close-btn" type="button" title="Band karein" aria-label="Close chat">✕</button>
        </div>
      </div>

      <!-- First-time Name Screen -->
      <div class="tch-name-screen" id="tch-name-screen">
        <div class="tch-name-card">
          <h3>Welcome to Total Crypto Hub! 👋</h3>
          <p>Chat shuru karne ke liye apna naam dalein. Yeh ek hi baar save hoga, baar-baar nahi poochha jayega.</p>
          <form class="tch-name-form" id="tch-name-form">
            <input type="text" id="tch-name-input" placeholder="Apna naam yahan likhein..." maxlength="50" required autocomplete="name" />
            <button type="submit">Start Chat →</button>
          </form>
        </div>
      </div>

      <div class="tch-messages tch-hidden" id="tch-messages">
        <div class="tch-messages-inner" id="tch-messages-inner">
          <div class="tch-welcome-card">
            <span class="tch-welcome-badge">⚡ All-in-One Web3 &amp; DePIN AI</span>
            <div class="tch-welcome-title" id="tch-welcome-title">Welcome to Total Crypto Hub! 👋</div>
            <div class="tch-welcome-sub">
              Your safe gateway to <b>DePIN, Airdrops, Mobile Mining &amp; Crypto Tools</b>. Neeche se direct jump karein ya apna sawaal poochhein:
            </div>
            <div class="tch-options-grid">
              <button type="button" class="tch-opt-btn" data-menu="trending">🔥 Trending DePIN</button>
              <button type="button" class="tch-opt-btn" data-menu="mobile">📱 Mobile &amp; Community</button>
              <button type="button" class="tch-opt-btn" data-menu="airdrops">🎁 Live Airdrops</button>
              <button type="button" class="tch-opt-btn" data-menu="wallets">👛 Wallets &amp; Tools</button>
              <button type="button" class="tch-opt-btn" data-menu="videos">▶️ Setup Video Guides</button>
              <button type="button" class="tch-opt-btn" data-menu="support">📩 Help &amp; Contact</button>
            </div>
            <a class="tch-sub-btn" href="${YT_SUB_URL}" target="_blank" rel="noopener noreferrer">
              🔔 Subscribe Total Crypto Network
            </a>
          </div>
        </div>
      </div>

      <div class="tch-composer-wrap tch-hidden" id="tch-composer-wrap">
        <div class="tch-composer-inner">
          <form class="tch-input-row" id="tch-form">
            <input type="text" id="tch-input" placeholder="Total Crypto Hub se kuch bhi poochhein..." autocomplete="off" />
            <button type="submit" class="tch-send-btn" id="tch-send-btn" aria-label="Send message">
              <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round">
                <line x1="22" y1="2" x2="11" y2="13"></line>
                <polygon points="22 2 15 22 11 13 2 9 22 2"></polygon>
              </svg>
            </button>
          </form>
          <div class="tch-footer-note">
            Powered by <strong>Total Crypto Network</strong> • AI se galtiyan ho sakti hain. Yeh financial advice nahi hai.
          </div>
        </div>
      </div>
    </div>

    <button id="tch-chat-btn" type="button" aria-label="Chat with us">
      <span class="tch-btn-logo">
        <img src="${LOGO_URL}" alt="TCH" onerror="this.parentElement.innerHTML='💬';">
      </span>
      <span class="tch-btn-text">Chat with us</span>
    </button>
  `;
  document.body.appendChild(widget);

  const btn = document.getElementById("tch-chat-btn");
  const box = document.getElementById("tch-chat-box");
  const resizeBtn = document.getElementById("tch-resize-btn");
  const closeBtn = document.getElementById("tch-close-btn");
  const nameScreen = document.getElementById("tch-name-screen");
  const nameForm = document.getElementById("tch-name-form");
  const nameInput = document.getElementById("tch-name-input");
  const welcomeTitle = document.getElementById("tch-welcome-title");
  const messages = document.getElementById("tch-messages");
  const messagesInner = document.getElementById("tch-messages-inner");
  const composerWrap = document.getElementById("tch-composer-wrap");
  const form = document.getElementById("tch-form");
  const input = document.getElementById("tch-input");
  const sendBtn = document.getElementById("tch-send-btn");

  let savedName = "";
  let chatHistory = [];
  let lastSentAt = 0;

  try {
    savedName = (localStorage.getItem(NAME_KEY) || "").trim();
  } catch {}

  function getTodayKey() {
    const d = new Date();
    return `${d.getFullYear()}-${d.getMonth() + 1}-${d.getDate()}`;
  }

  function getDailyCount() {
    try {
      const saved = JSON.parse(localStorage.getItem(LIMIT_KEY) || "{}");
      if (saved.date === getTodayKey()) return Number(saved.count) || 0;
    } catch {}
    return 0;
  }

  function setDailyCount(count) {
    try {
      localStorage.setItem(
        LIMIT_KEY,
        JSON.stringify({ date: getTodayKey(), count })
      );
    } catch {}
  }

  function showChatUI(name) {
    welcomeTitle.textContent = `Welcome, ${name}! 👋`;
    nameScreen.classList.add("tch-hidden");
    messages.classList.remove("tch-hidden");
    composerWrap.classList.remove("tch-hidden");
    input.focus();
  }

  if (savedName) {
    showChatUI(savedName);
  }

  nameForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const entered = nameInput.value.trim();
    if (!entered) return;
    savedName = entered.slice(0, 50);
    try {
      localStorage.setItem(NAME_KEY, savedName);
    } catch {}
    showChatUI(savedName);
  });

  const MENUS = {
    trending: `<b>🔥 Trending DePIN Projects</b><br>Abhi sabse zyada join kiye ja rahe verified projects yahan dekhein:
      <div class="tch-list-links">
        <a href="${BASE}/depin-pages/depin.html">🌐 All DePIN &amp; Node Projects</a>
        <a href="${BASE}/projects/titan.html">🚀 Titan Network</a>
        <a href="${BASE}/projects/grass.html">🌱 Grass Network</a>
        <a href="${BASE}/projects/u2u.html">⚡ U2U Network</a>
      </div>`,
    mobile: `<b>📱 Mobile &amp; Community Projects</b><br>Phone se passive earning start karne ke liye yahan jump karein:
      <div class="tch-list-links">
        <a href="${BASE}/mobile-pages/mobile-mining.html">📱 Open Mobile &amp; Community Page</a>
        <a href="${BASE}/depin-pages/depin.html">💻 All DePIN &amp; Bandwidth Projects</a>
      </div>`,
    airdrops: `<b>🎁 Live Airdrops &amp; Campaigns</b><br>Latest active campaigns aur daily updates ke liye join karein:
      <div class="tch-list-links">
        <a href="${BASE}/airdrop-pages/airdrops.html">🚀 Open Live Airdrops Page</a>
        <a href="https://whatsapp.com/channel/0029VbCg0vGCRs1kHMrVIN43" target="_blank" rel="noopener noreferrer">💬 Join WhatsApp Channel</a>
      </div>`,
    wallets: `<b>👛 Wallets, Exchanges &amp; Tools</b><br>Safe wallets aur Web3 utilities yahan se open karein:
      <div class="tch-list-links">
        <a href="${BASE}/wallet-pages/wallets.html">👛 Safe Wallets &amp; Exchanges</a>
        <a href="${BASE}/index.html">🧮 Home &amp; Crypto Calculators</a>
      </div>`,
    videos: `<b>▶️ Step-by-Step Setup Videos</b><br>PC, Mobile aur Extension setup ke liye hamara official YouTube channel dekhein:
      <div class="tch-list-links">
        <a href="${YT_SUB_URL}" target="_blank" rel="noopener noreferrer">🔔 Subscribe Total Crypto Network</a>
        <a href="https://www.youtube.com/@TotalCryptoNetwork" target="_blank" rel="noopener noreferrer">▶️ Open YouTube Channel</a>
      </div>`,
    support: `<b>📩 Help, Tutorials &amp; Contact</b>
      <div class="tch-list-links">
        <a href="${BASE}/legal-pages/contact.html">📋 Contact Us Page</a>
        <a href="mailto:support@totalcryptohub.com">🛠️ Tech Support: support@totalcryptohub.com</a>
        <a href="mailto:help@totalcryptohub.com">🎥 Tutorials: help@totalcryptohub.com</a>
        <a href="mailto:business@totalcryptohub.com">🤝 Business: business@totalcryptohub.com</a>
      </div>`
  };

  function formatBotText(text) {
    const escaped = text
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;");
    return escaped
      .replace(/\*\*(.*?)\*\*/g, "<b>$1</b>")
      .replace(/(https?:\/\/[^\s<)]+)/g, '<a href="$1" target="_blank" rel="noopener noreferrer">$1</a>')
      .replace(/([a-zA-Z0-9._%+-]+@totalcryptohub\.com)/g, '<a href="mailto:$1">$1</a>')
      .replace(/\n/g, "<br>");
  }

  function addMsg(text, type, rawHtml = false, showFeedback = false) {
    const wrap = document.createElement("div");
    wrap.className = "tch-msg-wrap " + type;

    const div = document.createElement("div");
    div.className = "tch-msg " + type;
    if (type === "bot") {
      div.innerHTML = rawHtml ? text : formatBotText(text);
    } else {
      div.textContent = text;
    }
    wrap.appendChild(div);

    if (type === "bot" && showFeedback) {
      const fbBar = document.createElement("div");
      fbBar.className = "tch-feedback-bar";

      const likeBtn = document.createElement("button");
      likeBtn.type = "button";
      likeBtn.className = "tch-fb-btn";
      likeBtn.title = "Helpful";
      likeBtn.textContent = "👍";

      const dislikeBtn = document.createElement("button");
      dislikeBtn.type = "button";
      dislikeBtn.className = "tch-fb-btn";
      dislikeBtn.title = "Not helpful";
      dislikeBtn.textContent = "👎";

      const copyBtn = document.createElement("button");
      copyBtn.type = "button";
      copyBtn.className = "tch-fb-btn";
      copyBtn.title = "Copy reply";
      copyBtn.textContent = "📋 Copy";

      const note = document.createElement("span");
      note.className = "tch-fb-note";

      likeBtn.addEventListener("click", () => {
        likeBtn.classList.add("active-like");
        dislikeBtn.classList.remove("active-dislike");
        note.textContent = "Thanks!";
      });

      dislikeBtn.addEventListener("click", () => {
        dislikeBtn.classList.add("active-dislike");
        likeBtn.classList.remove("active-like");
        note.textContent = "Feedback noted";
      });

      copyBtn.addEventListener("click", () => {
        const plain = div.innerText || text;
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(plain).then(() => {
            copyBtn.textContent = "✅ Copied";
            setTimeout(() => { copyBtn.textContent = "📋 Copy"; }, 1800);
          }).catch(() => {});
        }
      });

      fbBar.appendChild(likeBtn);
      fbBar.appendChild(dislikeBtn);
      fbBar.appendChild(copyBtn);
      fbBar.appendChild(note);
      wrap.appendChild(fbBar);
    }

    messagesInner.appendChild(wrap);
    messages.scrollTop = messages.scrollHeight;
    return wrap;
  }

  async function askAI(query) {
    const now = Date.now();
    const who = savedName ? `${savedName} ji` : "Aap";

    if (now - lastSentAt < COOLDOWN_MS) {
      addMsg(`${who}, kripya agla sawal bhejne se pehle 3 second wait karein.`, "bot");
      return;
    }

    const count = getDailyCount();
    if (count >= DAILY_LIMIT) {
      addMsg(
        `${who}, aaj ke ${DAILY_LIMIT} sawal poore ho gaye hain. Kal phir poochh sakte hain ya support@totalcryptohub.com par mail karein.`,
        "bot"
      );
      return;
    }

    lastSentAt = now;
    sendBtn.disabled = true;
    const typingEl = addMsg("Soch raha hoon...", "bot", true, false);

    try {
      const res = await fetch(WORKER_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: query,
          userName: savedName || "Guest",
          history: chatHistory.slice(-12)
        })
      });
      const data = await res.json();
      typingEl.remove();

      if (data && data.reply) {
        addMsg(data.reply, "bot", false, true);
        chatHistory.push({ role: "user", text: query });
        chatHistory.push({ role: "model", text: data.reply });

        const newCount = count + 1;
        setDailyCount(newCount);

        if (newCount === WARN_AT) {
          const left = DAILY_LIMIT - newCount;
          addMsg(
            `<i>Chhota sa update: ${who}, aaj ke liye ab aap ${left} sawal hi pooch sakte hain.</i>`,
            "bot",
            true,
            false
          );
        }
      } else {
        addMsg("Maaf kijiye, abhi jawab nahi mil paya. Aap upar diye gaye options dekh sakte hain ya support@totalcryptohub.com par mail karein.", "bot");
      }
    } catch (err) {
      typingEl.remove();
      addMsg("Connection mein thodi dikkat hai. Kripya internet check karein ya support@totalcryptohub.com par mail karein.", "bot");
    } finally {
      sendBtn.disabled = false;
      input.focus();
    }
  }

  btn.addEventListener("click", () => {
    box.classList.add("open");
    btn.classList.add("tch-hidden");
    if (savedName) {
      input.focus();
    } else {
      nameInput.focus();
    }
  });

  closeBtn.addEventListener("click", () => {
    box.classList.remove("open");
    box.classList.remove("maximized");
    resizeBtn.textContent = "⤢";
    btn.classList.remove("tch-hidden");
  });

  resizeBtn.addEventListener("click", () => {
    const isMax = box.classList.toggle("maximized");
    resizeBtn.textContent = isMax ? "⤡" : "⤢";
    resizeBtn.title = isMax ? "Chhota karein" : "Bada karein";
  });

  messagesInner.addEventListener("click", (e) => {
    const optBtn = e.target.closest(".tch-opt-btn");
    if (!optBtn) return;
    const key = optBtn.dataset.menu;
    addMsg(optBtn.textContent.trim(), "user");
    if (MENUS[key]) {
      setTimeout(() => addMsg(MENUS[key], "bot", true, false), 180);
    }
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    addMsg(text, "user");
    input.value = "";
    askAI(text);
  });
})();

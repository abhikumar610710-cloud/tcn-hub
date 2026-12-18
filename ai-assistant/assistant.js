(function () {
  if (document.getElementById("tch-chat-widget")) return;

  const BASE = "https://totalcryptohub.com";
  const LOGO_URL = `${BASE}/logos/tcn-logo.png`;
  const WORKER_URL = "https://tch-ai-chat.abhikumar610710.workers.dev";

  const style = document.createElement("style");
  style.textContent = `
    #tch-chat-btn {
      position: fixed;
      bottom: 16px;
      right: 16px;
      z-index: 9999;
      display: inline-flex;
      align-items: center;
      gap: 7px;
      padding: 4px 12px 4px 4px;
      border: 1px solid rgba(52, 211, 153, 0.75);
      border-radius: 999px;
      background: linear-gradient(135deg, #059669, #047857);
      color: #ffffff;
      font-family: "Plus Jakarta Sans", sans-serif;
      font-size: 11.5px;
      font-weight: 700;
      letter-spacing: 0.2px;
      box-shadow: 0 5px 16px rgba(4, 120, 87, 0.34);
      cursor: pointer;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    #tch-chat-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 22px rgba(4, 120, 87, 0.45);
    }
    .tch-btn-logo {
      width: 26px;
      height: 26px;
      border-radius: 50%;
      overflow: hidden;
      flex: 0 0 26px;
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

    #tch-chat-box {
      position: fixed;
      bottom: 58px;
      right: 16px;
      z-index: 9999;
      width: 340px;
      max-width: calc(100vw - 24px);
      height: 465px;
      max-height: calc(100vh - 82px);
      display: none;
      flex-direction: column;
      border-radius: 18px;
      border: 1.5px solid #7ee2be;
      background: #ffffff;
      color: #0b2239;
      font-family: "Plus Jakarta Sans", sans-serif;
      box-shadow: 0 14px 36px rgba(4, 120, 87, 0.22);
      overflow: hidden;
    }
    #tch-chat-box.open { display: flex; }

    .tch-header {
      padding: 10px 13px;
      background: linear-gradient(135deg, #059669, #047857);
      color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 10px;
    }
    .tch-header-left {
      display: flex;
      align-items: center;
      gap: 8px;
      min-width: 0;
    }
    .tch-header-logo-wrap {
      width: 28px;
      height: 28px;
      border-radius: 50%;
      overflow: hidden;
      flex: 0 0 28px;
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
    .tch-header strong { font-size: 13px; display: block; line-height: 1.2; }
    .tch-header small { font-size: 10px; opacity: 0.9; display: block; }
    .tch-close {
      background: rgba(255, 255, 255, 0.2);
      border: none;
      color: #ffffff;
      width: 25px;
      height: 25px;
      border-radius: 50%;
      font-size: 13px;
      cursor: pointer;
      flex: 0 0 25px;
    }

    .tch-messages {
      flex: 1;
      padding: 12px;
      overflow-y: auto;
      background: #f2fff9;
      display: flex;
      flex-direction: column;
      gap: 9px;
      font-size: 12px;
      line-height: 1.5;
    }
    .tch-msg {
      max-width: 92%;
      padding: 9px 12px;
      border-radius: 13px;
      word-wrap: break-word;
    }
    .tch-msg.bot {
      align-self: flex-start;
      background: #ffffff;
      border: 1px solid #b7eed8;
      color: #0b2239;
    }
    .tch-msg.user {
      align-self: flex-end;
      background: #059669;
      color: #ffffff;
    }
    .tch-msg a {
      color: #047857;
      font-weight: 700;
      text-decoration: underline;
    }

    .tch-options-grid {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 6px;
      margin-top: 8px;
    }
    .tch-opt-btn {
      border: 1px solid #6ee7b7;
      background: #ecfdf5;
      color: #065f46;
      border-radius: 10px;
      padding: 7px 8px;
      font-size: 11px;
      font-weight: 700;
      text-align: left;
      cursor: pointer;
      transition: all 0.15s ease;
    }
    .tch-opt-btn:hover {
      background: #059669;
      color: #ffffff;
      border-color: #059669;
    }
    .tch-opt-btn.full {
      grid-column: 1 / -1;
    }

    .tch-list-links {
      display: flex;
      flex-direction: column;
      gap: 5px;
      margin-top: 6px;
    }
    .tch-list-links a {
      display: block;
      padding: 6px 9px;
      border-radius: 8px;
      background: #ecfdf5;
      border: 1px solid #a7f3d0;
      color: #065f46;
      font-weight: 700;
      text-decoration: none;
      font-size: 11.5px;
    }
    .tch-list-links a:hover {
      background: #d1fae5;
    }

    .tch-input-row {
      display: flex;
      padding: 8px;
      gap: 6px;
      border-top: 1px solid #b7eed8;
      background: #ffffff;
    }
    .tch-input-row input {
      flex: 1;
      border: 1px solid #7ee2be;
      border-radius: 999px;
      padding: 7px 12px;
      font-size: 12px;
      color: #0b2239;
      outline: none;
    }
    .tch-input-row button {
      border: none;
      border-radius: 999px;
      padding: 7px 14px;
      background: #059669;
      color: #ffffff;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
    }
    .tch-input-row button:disabled {
      opacity: 0.6;
      cursor: not-allowed;
    }

    @media (max-width: 640px) {
      #tch-chat-btn {
        bottom: 14px;
        right: 12px;
        padding: 4px 10px 4px 4px;
        font-size: 11px;
      }
      .tch-btn-logo {
        width: 24px;
        height: 24px;
        flex: 0 0 24px;
      }
      #tch-chat-box {
        bottom: 54px;
        right: 10px;
        width: calc(100vw - 20px);
        height: 70vh;
        max-height: 465px;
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
            <small>Online • Ready to help</small>
          </div>
        </div>
        <button class="tch-close" id="tch-close-btn" type="button" aria-label="Close chat">✕</button>
      </div>
      <div class="tch-messages" id="tch-messages">
        <div class="tch-msg bot">
          <b>Welcome to Total Crypto Hub! 👋</b><br>
          आपको क्या हेल्प चाहिए? आप इसी चैट में अपना सवाल लिखकर पूछ सकते हैं, या नीचे से कोई ऑप्शन चुनें:
          <div class="tch-options-grid">
            <button type="button" class="tch-opt-btn" data-menu="projects">🚀 Top Projects Join Karein</button>
            <button type="button" class="tch-opt-btn" data-menu="tools">🛠️ Tools &amp; Calculators</button>
            <button type="button" class="tch-opt-btn" data-menu="airdrops">🎁 Airdrops &amp; Mobile</button>
            <button type="button" class="tch-opt-btn" data-menu="wallets">👛 Wallets &amp; Exchanges</button>
            <button type="button" class="tch-opt-btn full" data-menu="support">📩 Help, Tutorials &amp; Contact Email</button>
          </div>
        </div>
      </div>
      <form class="tch-input-row" id="tch-form">
        <input type="text" id="tch-input" placeholder="Apna sawal yahan likhein..." autocomplete="off" />
        <button type="submit" id="tch-send-btn">Send</button>
      </form>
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
  const closeBtn = document.getElementById("tch-close-btn");
  const messages = document.getElementById("tch-messages");
  const form = document.getElementById("tch-form");
  const input = document.getElementById("tch-input");
  const sendBtn = document.getElementById("tch-send-btn");

  const MENUS = {
    projects: `<b>Top Projects &amp; DePIN Guides</b><br>Aap kaunsa project join ya check karna chahte hain?
      <div class="tch-list-links">
        <a href="${BASE}/depin-pages/depin.html">🌐 All DePIN &amp; Node Projects</a>
        <a href="${BASE}/mobile-pages/mobile-mining.html">📱 Mobile Mining Projects</a>
        <a href="${BASE}/airdrop-pages/airdrops.html">🎁 Latest Airdrops &amp; Campaigns</a>
      </div>`,
    tools: `<b>Free Crypto Tools &amp; Calculators</b><br>Direct tool kholne ke liye neeche click karein:
      <div class="tch-list-links">
        <a href="${BASE}/earning-pages/earning-calculator.html">💰 Earning Calculator</a>
        <a href="${BASE}/tools-pages/gas-checker.html">⛽ Gas Fee Checker</a>
        <a href="${BASE}/tools-pages/inr-payout.html">₹ INR Payout Calculator</a>
        <a href="${BASE}/token-pages/token-checker.html">🔎 Smart Token Finder</a>
      </div>`,
    airdrops: `<b>Airdrops, Mobile &amp; Community</b><br>Naye updates aur campaigns yahan dekhein:
      <div class="tch-list-links">
        <a href="${BASE}/airdrop-pages/airdrops.html">🎁 Airdrops &amp; Campaigns</a>
        <a href="${BASE}/mobile-pages/mobile-mining.html">📱 Mobile &amp; Community Projects</a>
        <a href="https://whatsapp.com/channel/0029VbCg0vGCRs1kHMrVIN43" target="_blank" rel="noopener noreferrer">💬 Join WhatsApp Channel</a>
      </div>`,
    wallets: `<b>Recommended Wallets &amp; Exchanges</b>
      <div class="tch-list-links">
        <a href="${BASE}/wallet-pages/wallets.html">👛 Open Wallets &amp; Exchanges Page</a>
      </div>`,
    support: `<b>Help, Tutorials &amp; Contact</b>
      <div class="tch-list-links">
        <a href="${BASE}/legal-pages/contact.html">📋 Contact Us Page</a>
        <a href="mailto:support@totalcryptohub.com">🛠️ Tech Support: support@totalcryptohub.com</a>
        <a href="mailto:help@totalcryptohub.com">🎥 Tutorials: help@totalcryptohub.com</a>
        <a href="mailto:business@totalcryptohub.com">🤝 Business: business@totalcryptohub.com</a>
        <a href="https://www.youtube.com/@TotalCryptoNetwork" target="_blank" rel="noopener noreferrer">▶️ Total Crypto Network YouTube</a>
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

  function addMsg(text, type, rawHtml = false) {
    const div = document.createElement("div");
    div.className = "tch-msg " + type;
    if (type === "bot") {
      div.innerHTML = rawHtml ? text : formatBotText(text);
    } else {
      div.textContent = text;
    }
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
    return div;
  }

  async function askAI(query) {
    sendBtn.disabled = true;
    const typingEl = addMsg("Typing...", "bot", true);

    try {
      const res = await fetch(WORKER_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ message: query })
      });
      const data = await res.json();
      typingEl.remove();

      if (data && data.reply) {
        addMsg(data.reply, "bot");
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

  btn.addEventListener("click", () => box.classList.toggle("open"));
  closeBtn.addEventListener("click", () => box.classList.remove("open"));

  messages.addEventListener("click", (e) => {
    const optBtn = e.target.closest(".tch-opt-btn");
    if (!optBtn) return;
    const key = optBtn.dataset.menu;
    addMsg(optBtn.textContent.trim(), "user");
    if (MENUS[key]) {
      setTimeout(() => addMsg(MENUS[key], "bot", true), 180);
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

(function () {
  if (document.getElementById("tch-chat-widget")) return;

  const BASE = "https://totalcryptohub.com";
  const LOGO_URL = `${BASE}/logos/tcn-logo.png`;

  // Lightweight, mobile-friendly CSS
  const style = document.createElement("style");
  style.textContent = `
    #tch-chat-btn {
      position: fixed;
      bottom: 18px;
      right: 18px;
      z-index: 9999;
      display: inline-flex;
      align-items: center;
      gap: 9px;
      padding: 6px 15px 6px 6px;
      border: 1.5px solid #34d399;
      border-radius: 999px;
      background: linear-gradient(135deg, #059669, #047857);
      color: #ffffff;
      font-family: "Plus Jakarta Sans", sans-serif;
      font-size: 13px;
      font-weight: 700;
      box-shadow: 0 6px 20px rgba(4, 120, 87, 0.38);
      cursor: pointer;
      transition: transform 0.2s ease, box-shadow 0.2s ease;
    }
    #tch-chat-btn:hover {
      transform: translateY(-2px);
      box-shadow: 0 8px 24px rgba(4, 120, 87, 0.45);
    }
    .tch-btn-logo {
      width: 34px;
      height: 34px;
      border-radius: 50%;
      overflow: hidden;
      flex: 0 0 34px;
      display: grid;
      place-items: center;
      background: #022c22;
      border: 1.5px solid #6ee7b7;
    }
    .tch-btn-logo img {
      width: 100%;
      height: 100%;
      object-fit: cover;
      border-radius: 50%;
      display: block;
    }

    #tch-chat-box {
      position: fixed;
      bottom: 72px;
      right: 18px;
      z-index: 9999;
      width: 335px;
      max-width: calc(100vw - 24px);
      height: 440px;
      max-height: calc(100vh - 96px);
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
      padding: 11px 14px;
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
      gap: 9px;
      min-width: 0;
    }
    .tch-header-logo {
      width: 30px;
      height: 30px;
      border-radius: 50%;
      object-fit: cover;
      border: 1.5px solid #6ee7b7;
      background: #022c22;
      flex: 0 0 30px;
    }
    .tch-header strong { font-size: 13.5px; display: block; line-height: 1.2; }
    .tch-header small { font-size: 10.5px; opacity: 0.92; display: block; }
    .tch-close {
      background: rgba(255, 255, 255, 0.2);
      border: none;
      color: #ffffff;
      width: 26px;
      height: 26px;
      border-radius: 50%;
      font-size: 14px;
      cursor: pointer;
      flex: 0 0 26px;
    }

    .tch-messages {
      flex: 1;
      padding: 12px;
      overflow-y: auto;
      background: #f2fff9;
      display: flex;
      flex-direction: column;
      gap: 8px;
      font-size: 12px;
      line-height: 1.55;
    }
    .tch-msg {
      max-width: 90%;
      padding: 9px 11px;
      border-radius: 12px;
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
    .tch-msg ul {
      margin: 5px 0 0;
      padding-left: 16px;
    }
    .tch-msg li { margin-bottom: 3px; }

    .tch-quick {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      padding: 8px 10px;
      background: #ecfdf5;
      border-top: 1px solid #b7eed8;
    }
    .tch-quick button {
      border: 1px solid #34d399;
      background: #ffffff;
      color: #047857;
      border-radius: 999px;
      padding: 4px 10px;
      font-size: 10.5px;
      font-weight: 700;
      cursor: pointer;
    }
    .tch-quick button:hover {
      background: #059669;
      color: #ffffff;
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

    /* Mobile: compact round logo button only */
    @media (max-width: 640px) {
      #tch-chat-btn {
        width: 48px;
        height: 48px;
        padding: 0;
        justify-content: center;
        border-radius: 50%;
        bottom: 14px;
        right: 14px;
      }
      #tch-chat-btn .tch-btn-text {
        display: none;
      }
      .tch-btn-logo {
        width: 42px;
        height: 42px;
        flex: 0 0 42px;
        border: none;
      }
      #tch-chat-box {
        bottom: 70px;
        right: 12px;
        width: calc(100vw - 24px);
        height: 68vh;
        max-height: 440px;
      }
    }
  `;
  document.head.appendChild(style);

  // Widget HTML
  const widget = document.createElement("div");
  widget.id = "tch-chat-widget";
  widget.innerHTML = `
    <div id="tch-chat-box" role="dialog" aria-label="Total Crypto Hub Assistant">
      <div class="tch-header">
        <div class="tch-header-left">
          <img class="tch-header-logo" src="${LOGO_URL}" alt="TCH" onerror="this.style.display='none';">
          <div>
            <strong>Total Crypto Hub AI</strong>
            <small>Website Guide &amp; Support</small>
          </div>
        </div>
        <button class="tch-close" id="tch-close-btn" type="button" aria-label="Close chat">✕</button>
      </div>
      <div class="tch-messages" id="tch-messages">
        <div class="tch-msg bot">
          Welcome to <b>Total Crypto Hub</b>! I can help you explore projects, crypto tools, calculators, tutorials, business inquiries, and support. What are you looking for?
        </div>
      </div>
      <div class="tch-quick" id="tch-quick">
        <button type="button" data-q="depin">DePIN Projects</button>
        <button type="button" data-q="community">Mobile &amp; Airdrops</button>
        <button type="button" data-q="tools">Tools &amp; Calculators</button>
        <button type="button" data-q="wallets">Wallets</button>
        <button type="button" data-q="business">Business</button>
        <button type="button" data-q="support">Help &amp; Email</button>
      </div>
      <form class="tch-input-row" id="tch-form">
        <input type="text" id="tch-input" placeholder="Ask about any page, tool, or email..." autocomplete="off" />
        <button type="submit">Send</button>
      </form>
    </div>
    <button id="tch-chat-btn" type="button" aria-label="Chat with us">
      <span class="tch-btn-logo">
        <img src="${LOGO_URL}" alt="Total Crypto Hub" onerror="this.parentElement.innerHTML='💬';">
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

  function addMsg(text, type) {
    const div = document.createElement("div");
    div.className = "tch-msg " + type;
    if (type === "bot") div.innerHTML = text;
    else div.textContent = text;
    messages.appendChild(div);
    messages.scrollTop = messages.scrollHeight;
  }

  function getReply(q) {
    const s = q.toLowerCase();

    if (s.includes("inr") || s.includes("rupee") || s.includes("payout")) {
      return `Use the <a href="${BASE}/tools-pages/inr-payout.html">INR Payout Calculator</a> to convert and estimate your crypto payouts in Indian Rupees.`;
    }
    if (s.includes("gas") || s.includes("fee")) {
      return `Check live network fees using our <a href="${BASE}/tools-pages/gas-checker.html">Gas Fee Checker</a>.`;
    }
    if (s.includes("token") || s.includes("finder") || s.includes("checker")) {
      return `Verify tokens quickly with the <a href="${BASE}/token-pages/token-checker.html">Smart Token Finder</a>.`;
    }
    if (s.includes("calc") || s.includes("earning")) {
      return `Estimate your potential rewards with the <a href="${BASE}/earning-pages/earning-calculator.html">Earning Calculator</a>.`;
    }
    if (s.includes("tool")) {
      return `All Total Crypto Hub tools &amp; calculators:
        <ul>
          <li><a href="${BASE}/token-pages/token-checker.html">Smart Token Finder</a></li>
          <li><a href="${BASE}/earning-pages/earning-calculator.html">Earning Calculator</a></li>
          <li><a href="${BASE}/tools-pages/gas-checker.html">Gas Fee Checker</a></li>
          <li><a href="${BASE}/tools-pages/inr-payout.html">INR Payout Calculator</a></li>
        </ul>`;
    }
    if (s.includes("depin") || s.includes("node") || s.includes("project")) {
      return `Browse all DePIN &amp; bandwidth-sharing guides on our <a href="${BASE}/depin-pages/depin.html">DePIN Projects</a> page.`;
    }
    if (s.includes("mobile") || s.includes("airdrop") || s.includes("campaign") || s.includes("community")) {
      return `Explore mobile mining, community projects, and campaigns:
        <ul>
          <li><a href="${BASE}/mobile-pages/mobile-mining.html">Mobile &amp; Community</a></li>
          <li><a href="${BASE}/airdrop-pages/airdrops.html">Airdrops &amp; Campaigns</a></li>
          <li><a href="https://whatsapp.com/channel/0029VbCg0vGCRs1kHMrVIN43" target="_blank" rel="noopener noreferrer">Join WhatsApp Community</a></li>
        </ul>`;
    }
    if (s.includes("wallet") || s.includes("exchange")) {
      return `Compare recommended wallets and exchanges on the <a href="${BASE}/wallet-pages/wallets.html">Wallets &amp; Exchanges</a> page.`;
    }
    if (s.includes("business") || s.includes("sponsor") || s.includes("partner") || s.includes("collab") || s.includes("list")) {
      return `<b>Business &amp; Sponsorships</b><br>For banner placements, project listings, YouTube reviews &amp; collaborations:<br><a href="mailto:business@totalcryptohub.com">business@totalcryptohub.com</a><br>Or use the <a href="${BASE}/legal-pages/contact.html">Contact Us form</a>.`;
    }
    if (s.includes("youtube") || s.includes("tutorial") || s.includes("video") || s.includes("guide")) {
      return `<b>YouTube &amp; Tutorial Help</b><br>Questions about setup videos, step-by-step guides &amp; airdrop tasks:<br><a href="mailto:help@totalcryptohub.com">help@totalcryptohub.com</a><br>Channel: <a href="https://www.youtube.com/@TotalCryptoNetwork" target="_blank" rel="noopener noreferrer">Total Crypto Network</a>`;
    }
    if (s.includes("bug") || s.includes("broken") || s.includes("error") || s.includes("tech")) {
      return `<b>Technical &amp; Website Support</b><br>Report broken links, bugs, calculator issues or node setup problems:<br><a href="mailto:support@totalcryptohub.com">support@totalcryptohub.com</a>`;
    }
    if (s.includes("support") || s.includes("contact") || s.includes("email") || s.includes("mail") || s.includes("help")) {
      return `Contact the right department directly or open our <a href="${BASE}/legal-pages/contact.html">Contact Us page</a>:
        <ul>
          <li><b>Business &amp; Sponsorships:</b> <a href="mailto:business@totalcryptohub.com">business@totalcryptohub.com</a></li>
          <li><b>Tech &amp; Website Support:</b> <a href="mailto:support@totalcryptohub.com">support@totalcryptohub.com</a></li>
          <li><b>YouTube &amp; Tutorial Help:</b> <a href="mailto:help@totalcryptohub.com">help@totalcryptohub.com</a></li>
          <li><b>General Inquiries:</b> <a href="mailto:contact@totalcryptohub.com">contact@totalcryptohub.com</a></li>
        </ul>`;
    }
    if (s.includes("home")) {
      return `Go back to the <a href="${BASE}/index.html">Total Crypto Hub Home Page</a>.`;
    }
    return `You can explore the full site using the quick buttons below, or visit our <a href="${BASE}/legal-pages/contact.html">Contact Us page</a> to reach our team by email.`;
  }

  btn.addEventListener("click", () => box.classList.toggle("open"));
  closeBtn.addEventListener("click", () => box.classList.remove("open"));

  document.querySelectorAll("#tch-quick button").forEach((b) => {
    b.addEventListener("click", () => {
      const label = b.textContent;
      addMsg(label, "user");
      setTimeout(() => addMsg(getReply(b.dataset.q), "bot"), 220);
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    addMsg(text, "user");
    input.value = "";
    setTimeout(() => addMsg(getReply(text), "bot"), 220);
  });
})();

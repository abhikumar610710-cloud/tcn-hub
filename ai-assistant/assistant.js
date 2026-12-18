(function () {
  if (document.getElementById("tch-chat-widget")) return;

  // CSS जोड़ना (मोबाइल और डेस्कटॉप दोनों के लिए हल्का और साफ़)
  const style = document.createElement("style");
  style.textContent = `
    #tch-chat-btn {
      position: fixed;
      bottom: 18px;
      right: 18px;
      z-index: 9999;
      display: inline-flex;
      align-items: center;
      gap: 8px;
      padding: 10px 16px;
      border: none;
      border-radius: 999px;
      background: linear-gradient(135deg, #059669, #047857);
      color: #ffffff;
      font-family: "Plus Jakarta Sans", sans-serif;
      font-size: 13px;
      font-weight: 700;
      box-shadow: 0 6px 20px rgba(4, 120, 87, 0.35);
      cursor: pointer;
      transition: transform 0.2s ease;
    }
    #tch-chat-btn:hover { transform: translateY(-2px); }
    #tch-chat-btn span.tch-dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: #6ee7b7;
      box-shadow: 0 0 8px #6ee7b7;
    }

    #tch-chat-box {
      position: fixed;
      bottom: 72px;
      right: 18px;
      z-index: 9999;
      width: 320px;
      max-width: calc(100vw - 28px);
      height: 410px;
      max-height: calc(100vh - 100px);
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
      padding: 12px 14px;
      background: linear-gradient(135deg, #059669, #047857);
      color: #ffffff;
      display: flex;
      align-items: center;
      justify-content: space-between;
    }
    .tch-header strong { font-size: 13.5px; display: block; }
    .tch-header small { font-size: 10.5px; opacity: 0.9; }
    .tch-close {
      background: rgba(255,255,255,0.2);
      border: none;
      color: #fff;
      width: 26px;
      height: 26px;
      border-radius: 50%;
      font-size: 14px;
      cursor: pointer;
    }

    .tch-messages {
      flex: 1;
      padding: 12px;
      overflow-y: auto;
      background: #f2fff9;
      display: flex;
      flex-direction: column;
      gap: 8px;
      font-size: 12.2px;
      line-height: 1.5;
    }
    .tch-msg {
      max-width: 86%;
      padding: 8px 11px;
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
    .tch-msg a { color: #047857; font-weight: 700; text-decoration: underline; }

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
    .tch-quick button:hover { background: #059669; color: #fff; }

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
      outline: none;
    }
    .tch-input-row button {
      border: none;
      border-radius: 999px;
      padding: 7px 14px;
      background: #059669;
      color: #fff;
      font-size: 12px;
      font-weight: 700;
      cursor: pointer;
    }
  `;
  document.head.appendChild(style);

  // विजेट HTML बनाना
  const widget = document.createElement("div");
  widget.id = "tch-chat-widget";
  widget.innerHTML = `
    <div id="tch-chat-box" role="dialog" aria-label="Total Crypto Hub Assistant">
      <div class="tch-header">
        <div>
          <strong>Total Crypto Hub AI</strong>
          <small>DePIN &amp; Project Help</small>
        </div>
        <button class="tch-close" id="tch-close-btn" aria-label="Close chat">✕</button>
      </div>
      <div class="tch-messages" id="tch-messages">
        <div class="tch-msg bot">नमस्ते! Total Crypto Hub में आपका स्वागत है। DePIN प्रोजेक्ट, जॉइनिंग या विथड्रॉल से जुड़ा कोई भी सवाल पूछें।</div>
      </div>
      <div class="tch-quick" id="tch-quick">
        <button type="button" data-q="traffmonetizer">Traffmonetizer</button>
        <button type="button" data-q="depin">DePIN क्या है?</button>
        <button type="button" data-q="payout">Withdrawal / Payout</button>
        <button type="button" data-q="support">Support</button>
      </div>
      <form class="tch-input-row" id="tch-form">
        <input type="text" id="tch-input" placeholder="अपना सवाल लिखें..." autocomplete="off" />
        <button type="submit">Send</button>
      </form>
    </div>
    <button id="tch-chat-btn" type="button" aria-label="Chat with us">
      <span class="tch-dot"></span>
      <span>Chat with us</span>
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
    if (s.includes("traff") || s.includes("1911314")) {
      return 'Traffmonetizer जॉइन करने के लिए <a href="https://traffmonetizer.io/?aff=1911314" target="_blank" rel="noopener noreferrer">Official Link (ID: 1911314)</a> खोलें, अकाउंट बनाकर API Token कॉपी करें और ऐप या Docker में पेस्ट करें। Minimum payout $10 (USDT Arbitrum) है।';
    }
    if (s.includes("depin")) {
      return 'DePIN (Decentralized Physical Infrastructure Network) में आप अपना खाली इंटरनेट या डिवाइस शेयर करके रिवॉर्ड कमाते हैं। सभी प्रोजेक्ट्स देखने के लिए साइडबार में <b>DePIN Projects</b> खोलें।';
    }
    if (s.includes("payout") || s.includes("withdraw") || s.includes("usdt")) {
      return 'अधिकतर प्रोजेक्ट्स USDT या टोकन में विथड्रॉल देते हैं। Traffmonetizer पर <b>$10</b> पूरे होने पर <b>USDT (Arbitrum)</b> नेटवर्क से विथड्रॉल लिया जा सकता है।';
    }
    if (s.includes("support") || s.includes("contact") || s.includes("help")) {
      return 'मदद के लिए आप हमारे <a href="https://whatsapp.com/channel/0029VbCg0vGCRs1kHMrVIN43" target="_blank" rel="noopener noreferrer">WhatsApp Channel</a> से जुड़ सकते हैं या Contact Us पेज पर मैसेज करें।';
    }
    return 'इस विषय के लिए आप साइडबार में संबंधित सेक्शन देखें, या नीचे दिए गए Quick बटन (<b>Traffmonetizer</b>, <b>DePIN</b>, <b>Payout</b>) पर क्लिक करें।';
  }

  btn.addEventListener("click", () => box.classList.toggle("open"));
  closeBtn.addEventListener("click", () => box.classList.remove("open"));

  document.querySelectorAll("#tch-quick button").forEach((b) => {
    b.addEventListener("click", () => {
      const label = b.textContent;
      addMsg(label, "user");
      setTimeout(() => addMsg(getReply(b.dataset.q), "bot"), 250);
    });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    addMsg(text, "user");
    input.value = "";
    setTimeout(() => addMsg(getReply(text), "bot"), 250);
  });
})();

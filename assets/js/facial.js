var WA = "60178640709";
    var DEFAULT_MSG = "Hi Chef Ang, I am interested in PPKS Facial / beauty courses.";
    function waLink(number, text) {
      return "https://wa.me/" + number + "?text=" + encodeURIComponent(text);
    }
    document.getElementById("wa").href = waLink(WA, DEFAULT_MSG);
    document.getElementById("floatWa").href = waLink(WA, DEFAULT_MSG);
    document.getElementById("floatWa").target = "_blank";
    document.getElementById("floatWa").rel = "noopener noreferrer";

    var I18N = {
      en: {
        sub: "Facial Academy", kicker: "Coming soon",
        h1: "Facial courses. PPKS.",
        subhero: "Baking and cooking is running now. Facial / beauty training is not open yet. Leave your WhatsApp and Chef Ang will contact you.",
        wa: "WhatsApp Chef Ang", wait: "Join the waitlist",
        formh: "Tell us you are interested",
        formp: "Submit and WhatsApp opens to Chef Ang. Address is Lot 3, Windrose Square, Penampang.",
        name: "Name", phone: "WhatsApp", msg: "Message", send: "Send via WhatsApp",
        kitchen: "Kitchen", facial: "Facial", ph: "Facial course waitlist",
        title: "PPKS Facial | Kota Kinabalu",
        skip: "Skip to content",
        required: " (required)",
        errTitle: "Please fix the following:",
        "err.name": "Enter your name.",
        "err.phone": "Enter a WhatsApp number.",
        "chat.fab": "ASK AI",
        "chat.title": "PPKS Assistant",
        "chat.sub": "Ask about facial waitlist and kitchen courses",
        "chat.send": "Send",
        "chat.ph": "Ask a question…",
        "chat.input": "Your message",
        "chat.hello": "Hi. Facial courses are coming soon and not open yet. I can help with the waitlist, location, or kitchen courses.",
        "chat.human": "Ready to talk to a human?",
        "chat.wa": "WhatsApp Chef Ang",
        "chat.thinking": "Thinking…",
        "chat.fail": "I could not reach the assistant just now. Please WhatsApp Chef Ang: 017-864 0709.",
        "chat.q1": "Facial open?",
        "chat.q2": "Waitlist",
        "chat.q3": "Location",
        "chat.q1q": "When will PPKS Facial / beauty courses open?",
        "chat.q2q": "How do I join the facial course waitlist?",
        "chat.q3q": "Where is PPKS located and how do I WhatsApp Chef Ang?"
      },
      zh: {
        sub: "美容学院", kicker: "即将开课",
        h1: "美容课程。PPKS。",
        subhero: "烘焙烹饪现在上课。美容课程尚未开课。留下 WhatsApp，Chef Ang 会联络你。",
        wa: "WhatsApp Chef Ang", wait: "加入等候名单",
        formh: "登记兴趣",
        formp: "提交后打开 WhatsApp 发给 Chef Ang。地址 Lot 3，Windrose Square，兵南邦。",
        name: "姓名", phone: "WhatsApp", msg: "留言", send: "经 WhatsApp 送出",
        kitchen: "烹饪", facial: "美容", ph: "美容课程等候名单",
        title: "PPKS 美容课程 | 亚庇",
        skip: "跳到正文",
        required: "（必填）",
        errTitle: "请先补上这些资料：",
        "err.name": "请填写姓名。",
        "err.phone": "请填写 WhatsApp 号码。",
        "chat.fab": "问 AI",
        "chat.title": "PPKS 助手",
        "chat.sub": "询问美容等候名单与烹饪课程",
        "chat.send": "发送",
        "chat.ph": "输入问题…",
        "chat.input": "输入你的问题",
        "chat.hello": "你好。美容课程即将开课，目前尚未开放。可问等候名单、地址，或烹饪课程。",
        "chat.human": "要找真人咨询吗？",
        "chat.wa": "WhatsApp Chef Ang",
        "chat.thinking": "思考中…",
        "chat.fail": "助理暂时连不上。请 WhatsApp Chef Ang：017-864 0709。",
        "chat.q1": "美容开课？",
        "chat.q2": "等候名单",
        "chat.q3": "地址",
        "chat.q1q": "PPKS 美容课程什么时候开课？",
        "chat.q2q": "怎么加入美容课程等候名单？",
        "chat.q3q": "PPKS 在哪里？怎么 WhatsApp Chef Ang？"
      }
    };
    function applyLang(lang) {
      var pack = I18N[lang] || I18N.en;
      document.documentElement.lang = lang === "zh" ? "zh-CN" : "en";
      document.querySelectorAll("[data-i18n]").forEach(function (el) {
        if (pack[el.getAttribute("data-i18n")]) el.textContent = pack[el.getAttribute("data-i18n")];
      });
      document.querySelectorAll("[data-i18n-placeholder]").forEach(function (el) {
        var k = el.getAttribute("data-i18n-placeholder");
        if (pack[k]) el.setAttribute("placeholder", pack[k]);
      });
      document.querySelectorAll("[data-i18n-q]").forEach(function (el) {
        var k = el.getAttribute("data-i18n-q");
        if (pack[k]) el.setAttribute("data-q", pack[k]);
      });
      if (pack.title) document.title = pack.title;
      document.querySelectorAll(".lang-toggle button").forEach(function (btn) {
        btn.classList.toggle("is-on", btn.getAttribute("data-lang") === lang);
      });
      try { localStorage.setItem("ppks_lang", lang); } catch (e) {}
    }
    document.querySelectorAll(".lang-toggle button").forEach(function (btn) {
      btn.addEventListener("click", function () { applyLang(btn.getAttribute("data-lang")); });
    });
    try { applyLang(localStorage.getItem("ppks_lang") || "en"); } catch (e) { applyLang("en"); }
    function packLang() {
      return I18N[document.documentElement.lang === "zh-CN" ? "zh" : "en"];
    }
    function t(k) {
      var pack = packLang();
      return pack[k] || I18N.en[k] || k;
    }
    function setFieldError(id, on) {
      var input = document.getElementById(id);
      var err = document.getElementById(id + "Err");
      var field = input && input.closest(".field");
      if (field) field.classList.toggle("is-invalid", on);
      if (input) input.setAttribute("aria-invalid", on ? "true" : "false");
      if (err) err.hidden = !on;
    }
    document.getElementById("regForm").addEventListener("submit", function (e) {
      e.preventDefault();
      var name = document.getElementById("name").value.trim();
      var phone = document.getElementById("phone").value.trim();
      var message = document.getElementById("message").value.trim();
      var pack = packLang();
      var missing = [];
      setFieldError("name", !name);
      setFieldError("phone", !phone);
      if (!name) missing.push({ id: "name", msg: pack["err.name"] });
      if (!phone) missing.push({ id: "phone", msg: pack["err.phone"] });
      var box = document.getElementById("formErrors");
      var list = document.getElementById("formErrorList");
      if (missing.length) {
        list.innerHTML = "";
        missing.forEach(function (item) {
          var li = document.createElement("li");
          var a = document.createElement("a");
          a.href = "#" + item.id;
          a.textContent = item.msg;
          li.appendChild(a);
          list.appendChild(li);
        });
        box.hidden = false;
        box.focus();
        return;
      }
      box.hidden = true;
      list.innerHTML = "";
      var text = [
        "Hi Chef Ang, I am interested in PPKS Facial / 美容课程.",
        "Please keep me on the waitlist.",
        "",
        "Name / 姓名: " + name,
        "WhatsApp: " + phone,
        "Message: " + (message || "-")
      ].join("\n");
      window.open(waLink(WA, text), "_blank", "noopener,noreferrer");
    });
    ["name", "phone"].forEach(function (id) {
      document.getElementById(id).addEventListener("input", function () {
        if (this.getAttribute("aria-invalid") === "true") setFieldError(id, !this.value.trim());
        var box = document.getElementById("formErrors");
        if (!box.hidden && document.getElementById("name").value.trim() && document.getElementById("phone").value.trim()) {
          box.hidden = true;
          document.getElementById("formErrorList").innerHTML = "";
        }
      });
    });

    (function () {
      var chatFab = document.getElementById("chatFab");
      var chatPanel = document.getElementById("chatPanel");
      var chatClose = document.getElementById("chatClose");
      var chatMessages = document.getElementById("chatMessages");
      var chatForm = document.getElementById("chatForm");
      var chatInput = document.getElementById("chatInput");
      var chatHistory = [];
      var chatBusy = false;
      var chatSendBtn = chatForm.querySelector('button[type="submit"]');

      function setChatBusy(busy) {
        chatBusy = busy;
        chatInput.disabled = busy;
        if (chatSendBtn) chatSendBtn.disabled = busy;
        document.querySelectorAll("#chatQuick button").forEach(function (b) { b.disabled = busy; });
      }
      function extractReply(data) {
        var msg = data && data.choices && data.choices[0] && data.choices[0].message;
        if (!msg) return "";
        var content = msg.content;
        var text = "";
        if (typeof content === "string") text = content;
        else if (Array.isArray(content)) {
          text = content.map(function (part) {
            if (typeof part === "string") return part;
            return part && (part.text || part.content) || "";
          }).join("");
        }
        text = text.replace(/<think>[\s\S]*?<\/think>/gi, "");
        text = text.replace(/^(?:(?:1\.\s*)?Analyze the Request[\s\S]*?(?:(?:2\.\s*)?Drafting the Content(?:\s*\(.*?\))?:?|Final (?:Response|Answer):?)\s*)/i, "");
        return text.trim();
      }
      function friendlyApiError(status) {
        if (status === 401) return "The assistant key was rejected. Please WhatsApp Chef Ang at 017-864 0709.";
        if (status === 402) return "The assistant is out of credits right now. Please WhatsApp Chef Ang at 017-864 0709.";
        if (status === 429) return "Too many questions at once. Please wait a moment, or WhatsApp Chef Ang at 017-864 0709.";
        return t("chat.fail");
      }
      function escapeHtml(s) {
        return String(s)
          .replace(/&/g, "&amp;")
          .replace(/</g, "&lt;")
          .replace(/>/g, "&gt;")
          .replace(/"/g, "&quot;");
      }
      function safeHref(url) {
        if (!url) return "";
        url = String(url).trim();
        if (/^(?:wa\.me\/|www\.)/i.test(url)) {
          url = "https://" + url;
        }
        try {
          var u = new URL(url, "https://www.ppks.com.my");
          if (u.protocol === "https:" || u.protocol === "http:" || u.protocol === "mailto:" || u.protocol === "tel:") {
            return u.href;
          }
        } catch (e) {}
        return "";
      }
      function renderChatHtml(text) {
        var html = escapeHtml(text || "");
        var tokens = [];
        function addToken(htmlSnippet) {
          var id = "%%%CHAT_LINK_" + tokens.length + "%%%";
          tokens.push(htmlSnippet);
          return id;
        }

        // 1. Markdown links: [label](url)
        html = html.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, function (_, label, url) {
          var href = safeHref(url);
          if (href) {
            return addToken('<a href="' + href + '" target="_blank" rel="noopener noreferrer">' + label + "</a>");
          }
          return label;
        });

        // 2. Raw URLs (e.g. https://... or http://... or wa.me/...)
        html = html.replace(/(^|[^"'>=\w])(https?:\/\/[^\s<]+|wa\.me\/[^\s<]+)/g, function (_, pre, url) {
          var trail = url.match(/[),.;]+$/) ? url.match(/[),.;]+$/)[0] : "";
          var core = trail ? url.slice(0, -trail.length) : url;
          var href = safeHref(core);
          if (href) {
            return pre + addToken('<a href="' + href + '" target="_blank" rel="noopener noreferrer">' + core + "</a>") + trail;
          }
          return pre + url;
        });

        // 3. Chef Ang phone numbers
        html = html.replace(/(^|[^\w/])(?:\+?60|0)?17[-\s]?864[-\s]?0?709(?!\w)/g, function (fullMatch, pre) {
          var numberStr = fullMatch.slice(pre.length);
          return pre + addToken('<a href="https://wa.me/60178640709" target="_blank" rel="noopener noreferrer">' + numberStr + "</a>");
        });

        // 4. Bold text
        html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");

        // 5. Line breaks
        html = html.replace(/\n/g, "<br>");

        // 6. Restore tokens
        for (var i = 0; i < tokens.length; i++) {
          html = html.replace("%%%CHAT_LINK_" + i + "%%%", tokens[i]);
        }

        return html;
      }
      function appendBubble(role, text, isErr) {
        var div = document.createElement("div");
        div.className = "chat-bubble " + role + (isErr ? " err" : "");
        if (role === "bot") div.innerHTML = renderChatHtml(text);
        else div.textContent = text;
        chatMessages.appendChild(div);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        return div;
      }
      function appendWaSuggestion() {
        var wrap = document.createElement("div");
        wrap.className = "chat-bubble bot";
        wrap.innerHTML = '<div>' + t("chat.human") + '</div><a class="btn btn-wa btn-sm chat-wa-cta" href="' +
          waLink(WA, DEFAULT_MSG) + '" target="_blank" rel="noopener noreferrer">' + t("chat.wa") + "</a>";
        chatMessages.appendChild(wrap);
        chatMessages.scrollTop = chatMessages.scrollHeight;
      }
      function openChat() {
        chatPanel.classList.add("open");
        chatFab.setAttribute("aria-expanded", "true");
        if (!chatMessages.childElementCount) appendBubble("bot", t("chat.hello"));
        setTimeout(function () { chatInput.focus(); }, 50);
      }
      function closeChat() {
        chatPanel.classList.remove("open");
        chatFab.setAttribute("aria-expanded", "false");
      }
      chatFab.addEventListener("click", function () {
        if (chatPanel.classList.contains("open")) closeChat();
        else openChat();
      });
      chatClose.addEventListener("click", closeChat);
      document.getElementById("chatQuick").addEventListener("click", function (e) {
        var btn = e.target.closest("button[data-q]");
        if (!btn) return;
        chatInput.value = btn.getAttribute("data-q");
        chatForm.requestSubmit();
      });
      async function askOpenRouter(userText) {
        chatHistory.push({ role: "user", content: userText });
        setChatBusy(true);
        var typing = document.createElement("div");
        typing.className = "chat-typing";
        typing.textContent = t("chat.thinking");
        chatMessages.appendChild(typing);
        chatMessages.scrollTop = chatMessages.scrollHeight;
        try {
          var res = await fetch("/api/chat", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ messages: chatHistory })
          });
          var raw = await res.text();
          typing.remove();
          if (!res.ok) throw new Error(friendlyApiError(res.status));
          var data = JSON.parse(raw);
          var reply = extractReply(data) || t("chat.fail");
          chatHistory.push({ role: "assistant", content: reply });
          appendBubble("bot", reply);
          if (/whatsapp|register|chef ang|waitlist|facial|美容|contact/i.test(userText + " " + reply)) {
            appendWaSuggestion();
          }
        } catch (err) {
          if (typing.parentNode) typing.remove();
          var fallback = err && err.message && !/fetch|network|failed/i.test(err.message)
            ? err.message
            : t("chat.fail");
          appendBubble("bot", fallback, true);
          appendWaSuggestion();
        } finally {
          setChatBusy(false);
          chatInput.focus();
        }
      }
      chatForm.addEventListener("submit", function (e) {
        e.preventDefault();
        if (chatBusy) return;
        var text = chatInput.value.trim();
        if (!text) return;
        appendBubble("user", text);
        chatInput.value = "";
        askOpenRouter(text);
      });
    })();

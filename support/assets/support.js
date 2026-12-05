(() => {
  "use strict";

  const config = window.SUPPORT_CONFIG || {};
  const sharedPayments = window.SUPPORT_PAYMENTS;
  const optionsRoot = document.getElementById("payment-options");
  const panel = document.getElementById("payment-panel");
  const text = (value, fallback = "") =>
    typeof value === "string" ? value.trim() : fallback;
  const approvedImagePrefix =
    "https://raw.githubusercontent.com/Enas31-tech/Chrome-Bookmark-Workspace/main/support/assets/";

  function safeImageUrl(value) {
    const path = text(value);
    if (!path || path.startsWith("/") || path.startsWith("//") ||
        /^[a-z][a-z0-9+.-]*:/i.test(path) && !path.startsWith(approvedImagePrefix) ||
        path.includes("..")) return "";
    if (path.startsWith(approvedImagePrefix)) {
      const filename = path.slice(approvedImagePrefix.length);
      return ["paypal.png", "ctbc.png", "bot.png", "post.png"].includes(filename) ? path : "";
    }
    return path;
  }

  function safePaymentUrl(value) {
    const url = text(value);
    return url.startsWith("https://www.paypal.com/ncp/payment/") ? url : "";
  }

  function safeHomeUrl(value) {
    const url = text(value, "../");
    if (!url || url.startsWith("//") || /[\u0000-\u001f\u007f]/.test(url)) return "../";
    if (/^https?:\/\//i.test(url) || /^(?:\.{1,2}\/|\/|#)/.test(url)) return url;
    return "../";
  }

  function addText(parent, tag, className, value) {
    const node = document.createElement(tag);
    if (className) node.className = className;
    node.textContent = value;
    parent.appendChild(node);
    return node;
  }

  function createPayment(method, index) {
    const name = text(method.name);
    const imageUrl = safeImageUrl(method.image);
    if (!name || !imageUrl) return null;

    const button = document.createElement("button");
    button.type = "button";
    button.className = "method-option";
    button.id = "payment-tab-" + index;
    button.setAttribute("role", "tab");
    button.setAttribute("aria-controls", "payment-panel");
    button.setAttribute("aria-selected", "false");
    button.tabIndex = -1;
    addText(button, "strong", "method-name", name);
    addText(button, "span", "method-kind", method.type === "online" ? "線上付款" : "銀行／郵局轉帳");
    button.addEventListener("click", () => selectPayment(index));
    optionsRoot.appendChild(button);
    return { method, name, imageUrl, button };
  }

  function renderPanel(item) {
    panel.replaceChildren();
    panel.setAttribute("aria-labelledby", item.button.id);
    const content = document.createElement("div");
    content.className = "payment-content";
    const copy = document.createElement("div");
    copy.className = "payment-copy";
    addText(copy, "p", "payment-kicker", "PAYMENT METHOD");
    addText(copy, "h3", "", item.name);
    addText(copy, "p", "payment-description", "依照頁面提供的資訊完成自願支持。");

    const paymentUrl = safePaymentUrl(item.method.paymentUrl);
    if (paymentUrl) {
      const action = document.createElement("a");
      action.className = "payment-action";
      action.href = paymentUrl;
      action.target = "_blank";
      action.rel = "noopener noreferrer";
      action.textContent = "前往 PayPal 付款";
      copy.appendChild(action);
    }
    addText(copy, "p", "payment-footnote", "付款前請確認交易資訊及付款對象。");

    const stage = document.createElement("div");
    stage.className = "qr-stage";
    const link = document.createElement("a");
    link.className = "qr-link";
    link.href = item.imageUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.setAttribute("aria-label", "開啟 " + item.name + " 的 QR 圖片原檔");
    const image = document.createElement("img");
    image.className = "qr-image";
    image.src = item.imageUrl;
    image.alt = item.name + " 付款 QR Code";
    image.addEventListener("error", () => {
      link.remove();
      addText(stage, "p", "qr-error", "QR 圖片目前無法載入，請稍後再試。");
    }, { once: true });
    link.appendChild(image);
    stage.appendChild(link);
    content.append(copy, stage);
    panel.appendChild(content);
    panel.setAttribute("aria-busy", "false");
  }

  document.title = text(config.projectName, "本專案") + "｜自願支持";
  document.getElementById("page-title").textContent = "自願支持 " + text(config.projectName, "本專案");
  document.getElementById("intro").textContent =
    text(config.intro, "如果這個專案對你有幫助，歡迎自由支持後續開發與維護。");
  document.getElementById("footer-project").textContent =
    text(config.footerText, "感謝你的支持。");
  const homeUrl = safeHomeUrl(config.homeUrl);
  document.getElementById("project-home").href = homeUrl;
  document.getElementById("footer-home").href = homeUrl;

  const methods = Array.isArray(sharedPayments) ? sharedPayments : [];
  const items = methods
    .filter((method) => method && method.enabled === true)
    .map((method, index) => createPayment(method, index))
    .filter(Boolean);

  function selectPayment(index) {
    const item = items[index];
    if (!item) return;
    items.forEach((entry, entryIndex) => {
      const selected = entryIndex === index;
      entry.button.setAttribute("aria-selected", String(selected));
      entry.button.tabIndex = selected ? 0 : -1;
    });
    renderPanel(item);
  }

  optionsRoot.addEventListener("keydown", (event) => {
    const current = items.findIndex((item) => item.button === document.activeElement);
    if (current < 0 || !["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();
    let next = current;
    if (event.key === "ArrowRight") next = (current + 1) % items.length;
    if (event.key === "ArrowLeft") next = (current - 1 + items.length) % items.length;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = items.length - 1;
    items[next].button.focus();
    selectPayment(next);
  });

  if (items.length) {
    const paypalIndex = items.findIndex((item) => item.method.type === "online");
    selectPayment(paypalIndex >= 0 ? paypalIndex : 0);
  } else {
    optionsRoot.hidden = true;
    panel.replaceChildren();
    addText(panel, "p", "empty-state", "目前尚未開放任何付款方式。你可以免費使用本專案的全部功能。");
    panel.setAttribute("aria-busy", "false");
  }
})();

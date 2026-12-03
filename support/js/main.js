(function () {
  'use strict';
  var paths = { 'taiwan-pay-bot': 'assets/qr/taiwan-pay-bot.png', 'taiwan-pay-post': 'assets/qr/taiwan-pay-post.png', 'jkopay': 'assets/qr/jkopay.png' };
  var root = document.getElementById('methods'), overall = document.getElementById('overall'), active = 0;
  function element(tag, cls, value) { var e = document.createElement(tag); if (cls) e.className = cls; if (value) e.textContent = value; return e; }
  function summary() { overall.textContent = active ? '可使用 ' + active + ' 種臺灣支持方式；付款前請核對收款人。' : '臺灣收款方式準備中，工具仍可免費使用。'; }
  var methods = window.SUPPORT_CONFIG && window.SUPPORT_CONFIG.methods;
  if (!Array.isArray(methods)) { root.appendChild(element('p', '', '收款設定未載入，請勿轉帳。')); return; }
  var used = Object.create(null);
  methods.forEach(function (m) {
    if (!m || !Object.prototype.hasOwnProperty.call(paths, m.id) || used[m.id]) return;
    used[m.id] = true;
    var card = element('article', 'method'), qr = element('div', 'qr', '尚未開放收款'), recipient = element('p', 'recipient', ''), state = element('p', 'state', '準備中 · 請勿轉帳');
    card.appendChild(element('h3', '', String(m.name || '支付方式'))); card.appendChild(element('p', 'sub', String(m.detail || ''))); card.appendChild(qr); card.appendChild(recipient); card.appendChild(state); root.appendChild(card);
    var who = typeof m.recipient === 'string' ? m.recipient.trim() : '';
    if (m.enabled !== true || m.image !== paths[m.id] || !who) return;
    qr.textContent = '載入收款碼…';
    var img = document.createElement('img'); img.alt = String(m.name) + ' 收款 QR Code';
    img.onload = function () { qr.textContent = ''; qr.classList.add('ready'); qr.appendChild(img); recipient.textContent = '請核對收款人：' + who; state.textContent = '使用對應 App 掃描'; active++; summary(); };
    img.onerror = function () { qr.textContent = '收款碼無法載入'; state.textContent = '已停用 · 請勿轉帳'; };
    img.src = paths[m.id];
  });
  summary();
})();

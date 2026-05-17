(function () {
  'use strict';

  const API_URL = '/api/chat';

  const QUICK_REPLIES = [
    { label: '🌾 Popular Schemes', text: 'What are the most popular government schemes for farmers?' },
    { label: '✅ Eligibility Check', text: 'How do I check which schemes I am eligible for?' },
    { label: '📋 How to Apply', text: 'How do I apply for a government farming scheme?' },
    { label: '💰 MSP Prices', text: 'What are the MSP prices for crops in 2024-25?' },
    { label: '📄 Documents Needed', text: 'What documents are required for government schemes?' },
  ];

  // Conversation history for multi-turn context (kept in memory per session)
  var history = [];

  function buildWidget() {
    var div = document.createElement('div');
    div.innerHTML = [
      '<div id="_cb" style="position:fixed;bottom:20px;left:20px;z-index:10000;font-family:\'Public Sans\',ui-sans-serif,sans-serif;">',

      '<button id="_cbBtn" title="Chat with AgriScheme Assistant" style="width:56px;height:56px;border-radius:50%;background:#154212;color:#fff;border:none;cursor:pointer;box-shadow:0 4px 20px rgba(21,66,18,0.4);display:flex;align-items:center;justify-content:center;transition:transform 0.2s,box-shadow 0.2s;" onmouseover="this.style.transform=\'scale(1.1)\'" onmouseout="this.style.transform=\'scale(1)\'">',
        '<svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z"/></svg>',
      '</button>',

      '<span id="_cbBadge" style="position:absolute;top:-3px;right:-3px;width:18px;height:18px;background:#ef4444;color:#fff;border-radius:50%;font-size:10px;font-weight:800;display:flex;align-items:center;justify-content:center;border:2px solid #fff;">AI</span>',

      '<div id="_cbWin" style="display:none;position:absolute;bottom:68px;left:0;width:360px;max-width:calc(100vw - 28px);background:#fff;border-radius:20px;box-shadow:0 8px 48px rgba(0,0,0,0.18);flex-direction:column;overflow:hidden;border:1px solid #e2e8f0;">',

        '<div style="background:linear-gradient(135deg,#154212,#1e6118);padding:14px 16px;display:flex;align-items:center;justify-content:space-between;flex-shrink:0;">',
          '<div style="display:flex;align-items:center;gap:10px;">',
            '<div style="width:40px;height:40px;background:rgba(255,255,255,0.18);border-radius:50%;display:flex;align-items:center;justify-content:center;flex-shrink:0;">',
              '<svg width="22" height="22" viewBox="0 0 24 24" fill="white"><path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22l1-2.3A4.49 4.49 0 0 0 8 20c4 0 4-2 8-2s4 2 8 2v-2c-4 0-4-2-8-2-1.17 0-1.93.1-2.54.21C14.72 12.04 16.5 9 17 8z"/></svg>',
            '</div>',
            '<div>',
              '<div style="color:#fff;font-weight:700;font-size:14px;line-height:1.2;">AgriScheme Assistant</div>',
              '<div style="color:rgba(255,255,255,0.75);font-size:11px;display:flex;align-items:center;gap:5px;margin-top:3px;">',
                '<span style="width:7px;height:7px;background:#4ade80;border-radius:50%;display:inline-block;flex-shrink:0;animation:_cbPulse 2s ease-in-out infinite;"></span>',
                'Powered by Gemini AI',
              '</div>',
            '</div>',
          '</div>',
          '<button id="_cbClose" title="Close" style="background:rgba(255,255,255,0.15);border:none;color:#fff;cursor:pointer;width:30px;height:30px;border-radius:8px;font-size:14px;display:flex;align-items:center;justify-content:center;line-height:1;flex-shrink:0;transition:background 0.2s;" onmouseover="this.style.background=\'rgba(255,255,255,0.25)\'" onmouseout="this.style.background=\'rgba(255,255,255,0.15)\'">✕</button>',
        '</div>',

        '<div id="_cbMsgs" style="flex:1;overflow-y:auto;padding:14px;display:flex;flex-direction:column;gap:10px;min-height:220px;max-height:320px;background:#f9fafb;"></div>',

        '<div id="_cbQR" style="padding:8px 12px;display:flex;gap:6px;flex-wrap:wrap;border-top:1px solid #f1f5f9;background:#fff;flex-shrink:0;"></div>',

        '<div style="padding:10px 12px;border-top:1px solid #f1f5f9;display:flex;gap:8px;background:#fff;flex-shrink:0;align-items:center;">',
          '<input id="_cbInput" type="text" placeholder="Ask about farming schemes…" style="flex:1;border:2px solid #e2e8f0;border-radius:12px;padding:0 12px;height:42px;font-size:13px;outline:none;font-family:inherit;color:#111827;min-width:0;transition:border-color 0.2s;" onfocus="this.style.borderColor=\'#154212\'" onblur="this.style.borderColor=\'#e2e8f0\'"/>',
          '<button id="_cbSend" title="Send" style="width:42px;height:42px;background:#154212;color:#fff;border:none;border-radius:12px;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:background 0.2s;" onmouseover="this.style.background=\'#1a5216\'" onmouseout="this.style.background=\'#154212\'">',
            '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><line x1="22" y1="2" x2="11" y2="13"/><polygon points="22 2 15 22 11 13 2 9 22 2"/></svg>',
          '</button>',
        '</div>',

      '</div>',
      '</div>',

      '<style>',
        '@keyframes _cbDot{0%,80%,100%{transform:scale(0.6);opacity:0.4}40%{transform:scale(1);opacity:1}}',
        '@keyframes _cbSlide{from{opacity:0;transform:translateY(8px)}to{opacity:1;transform:translateY(0)}}',
        '@keyframes _cbPulse{0%,100%{opacity:1}50%{opacity:0.5}}',
        '#_cbMsgs::-webkit-scrollbar{width:4px}',
        '#_cbMsgs::-webkit-scrollbar-thumb{background:#cbd5e1;border-radius:2px}',
      '</style>',
    ].join('');
    document.body.appendChild(div.firstElementChild);

    document.getElementById('_cbBtn').addEventListener('click', openChat);
    document.getElementById('_cbClose').addEventListener('click', closeChat);
    document.getElementById('_cbSend').addEventListener('click', sendMsg);
    document.getElementById('_cbInput').addEventListener('keydown', function (e) {
      if (e.key === 'Enter' && !e.shiftKey) sendMsg();
    });
  }

  function fmt(text) {
    return text
      .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
      .replace(/\*(.*?)\*/g, '<em>$1</em>')
      .replace(/`(.*?)`/g, '<code style="background:#f1f5f9;padding:1px 5px;border-radius:4px;font-size:12px;">$1</code>')
      .replace(/\[([^\]]+)\]\(([^)]+)\)/g, '<a href="$2" style="color:#154212;font-weight:700;text-decoration:underline;" target="_blank">$1</a>')
      .replace(/\n/g, '<br>');
  }

  function addMsg(text, isUser) {
    var msgs = document.getElementById('_cbMsgs');
    if (!msgs) return;

    var row = document.createElement('div');
    row.style.cssText = 'display:flex;justify-content:' + (isUser ? 'flex-end' : 'flex-start') + ';animation:_cbSlide 0.2s ease;';

    var bubble = document.createElement('div');
    bubble.style.cssText = [
      'max-width:280px;padding:10px 14px;font-size:13px;line-height:1.65;word-break:break-word;',
      isUser
        ? 'background:#154212;color:#fff;border-radius:18px 18px 4px 18px;'
        : 'background:#fff;color:#1f2937;border-radius:18px 18px 18px 4px;box-shadow:0 1px 4px rgba(0,0,0,0.07);border:1px solid #f1f5f9;'
    ].join('');
    bubble.innerHTML = fmt(text);
    row.appendChild(bubble);
    msgs.appendChild(row);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function showTyping() {
    var msgs = document.getElementById('_cbMsgs');
    if (!msgs || document.getElementById('_cbTyping')) return;

    var row = document.createElement('div');
    row.id = '_cbTyping';
    row.style.cssText = 'display:flex;justify-content:flex-start;animation:_cbSlide 0.2s ease;';
    row.innerHTML = [
      '<div style="background:#fff;border:1px solid #f1f5f9;border-radius:18px 18px 18px 4px;',
      'padding:12px 16px;box-shadow:0 1px 4px rgba(0,0,0,0.07);display:flex;gap:5px;align-items:center;">',
      [0, 0.2, 0.4].map(function (d) {
        return '<span style="width:7px;height:7px;background:#94a3b8;border-radius:50%;display:inline-block;animation:_cbDot 1s ease-in-out ' + d + 's infinite;"></span>';
      }).join(''),
      '</div>'
    ].join('');
    msgs.appendChild(row);
    msgs.scrollTop = msgs.scrollHeight;
  }

  function hideTyping() {
    var t = document.getElementById('_cbTyping');
    if (t) t.remove();
  }

  function setInputDisabled(disabled) {
    var input = document.getElementById('_cbInput');
    var btn = document.getElementById('_cbSend');
    if (input) input.disabled = disabled;
    if (btn) btn.disabled = disabled;
    if (btn) btn.style.opacity = disabled ? '0.5' : '1';
  }

  function renderQuickReplies() {
    var qr = document.getElementById('_cbQR');
    if (!qr) return;
    qr.innerHTML = QUICK_REPLIES.map(function (r) {
      return '<button data-qr="' + r.text.replace(/"/g, '&quot;') + '" style="background:#f0fdf4;color:#154212;border:1.5px solid #dcfce7;border-radius:20px;padding:5px 11px;font-size:11.5px;font-weight:600;cursor:pointer;font-family:inherit;white-space:nowrap;transition:background 0.15s;">' + r.label + '</button>';
    }).join('');
    qr.querySelectorAll('button[data-qr]').forEach(function (btn) {
      btn.addEventListener('mouseenter', function () { this.style.background = '#dcfce7'; });
      btn.addEventListener('mouseleave', function () { this.style.background = '#f0fdf4'; });
      btn.addEventListener('click', function () { submitMessage(this.dataset.qr); });
    });
  }

  function sendMsg() {
    var input = document.getElementById('_cbInput');
    if (!input || input.disabled) return;
    var text = input.value.trim();
    if (!text) return;
    input.value = '';
    submitMessage(text);
  }

  function submitMessage(text) {
    addMsg(text, true);
    setInputDisabled(true);
    showTyping();

    // Build history snapshot to send (exclude very old turns, max 10)
    var historyToSend = history.slice(-10);

    fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: text, history: historyToSend })
    })
      .then(function (res) { return res.json(); })
      .then(function (data) {
        hideTyping();
        var reply = data.reply || 'Sorry, something went wrong. Please try again.';
        addMsg(reply, false);
        // Update history for multi-turn conversation
        history.push({ role: 'user', text: text });
        history.push({ role: 'model', text: reply });
        // Keep only last 20 turns
        if (history.length > 20) history = history.slice(-20);
      })
      .catch(function () {
        hideTyping();
        addMsg('⚠️ Could not connect to the assistant. Please check your internet connection and try again.', false);
      })
      .finally(function () {
        setInputDisabled(false);
        var input = document.getElementById('_cbInput');
        if (input) input.focus();
      });
  }

  function openChat() {
    var win = document.getElementById('_cbWin');
    var badge = document.getElementById('_cbBadge');
    if (!win) return;
    win.style.display = 'flex';
    win.style.flexDirection = 'column';
    if (badge) badge.style.display = 'none';

    var msgs = document.getElementById('_cbMsgs');
    if (msgs && msgs.children.length === 0) {
      addMsg("Namaste! 🌾 I'm your AgriScheme AI Assistant, powered by Gemini.\n\nAsk me anything about government farming schemes, eligibility, MSP prices, how to apply, or any farming-related query!\n\nYou can also ask in **Hindi, Marathi, Punjabi, Tamil, or Telugu** — I'll reply in the same language. 🇮🇳", false);
      renderQuickReplies();
    }

    var inp = document.getElementById('_cbInput');
    if (inp) inp.focus();
  }

  function closeChat() {
    var win = document.getElementById('_cbWin');
    if (win) win.style.display = 'none';
  }

  function init() {
    buildWidget();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();

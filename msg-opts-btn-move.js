// msg-opts-btn-move.js v7
// الحل الجذري الكامل:
// 1. تعطيل showMsgOptionsCenter (النافذة القديمة من main.js) نهائياً
// 2. إظهار نافذتنا البيضاء فقط: رد / نسخ / إبلاغ / حذف (للإداريين)

(function () {
  if (window.__msgOptsBtnMovePatchV7) return;
  window.__msgOptsBtnMovePatchV7 = true;

  // ══════════════════════════════════════════════════
  // 1. تعطيل النافذة القديمة - على مستويات متعددة
  // ══════════════════════════════════════════════════

  // تعطيل فوري
  function killAllOldPopups() {
    // الدالة الرئيسية التي تُنشئ النافذة القديمة في main.js
    window.showMsgOptionsCenter = function(e) {
      if (e && e.stopPropagation) e.stopPropagation();
      if (e && e.stopImmediatePropagation) e.stopImmediatePropagation();
      // لا تفعل شيئاً - النافذة القديمة معطّلة
    };

    // كل الأسماء البديلة
    var deadFns = [
      'showMessageActionsPopup', 'showMsgActionsPopup', 'showMsgOptions',
      'showMessageOptions', 'showMsgMenu', 'showMessageMenu',
      'openMessageActions', 'openMsgActions', 'showActionsMenu',
      'showMsgActionSheet', 'openMsgPopup', 'showMsgPopup',
      'msgOptionsPopup', 'toggleMsgOptions'
    ];
    deadFns.forEach(function(fn) {
      window[fn] = function() { /* disabled */ };
    });
  }

  // تعطيل فوري
  killAllOldPopups();

  // تعطيل متكرر لضمان التطبيق بعد تحميل main.js
  [100, 500, 1000, 2000, 3500].forEach(function(delay) {
    setTimeout(killAllOldPopups, delay);
  });

  // ══════════════════════════════════════════════════
  // 2. مراقب DOM يحذف أي نافذة قديمة فور ظهورها
  // ══════════════════════════════════════════════════
  function removeOldPopupDOM() {
    var selectors = [
      '#msg-actions-popup', '#message-actions-popup', '#msg-options-popup',
      '.msg-actions-popup', '.message-actions-popup', '.msg-options-popup',
      '.msg-options-center-overlay'
    ];
    selectors.forEach(function(sel) {
      document.querySelectorAll(sel).forEach(function(el) {
        if (el.id === 'chevron-opts-popup') return;
        el.remove();
      });
    });
  }

  var domKiller = new MutationObserver(function(mutations) {
    mutations.forEach(function(m) {
      m.addedNodes.forEach(function(node) {
        if (node.nodeType !== 1) return;
        var id  = (node.id  || '').toLowerCase();
        var cls = (node.className && typeof node.className === 'string') ? node.className.toLowerCase() : '';

        var isOld =
          id === 'msg-actions-popup' ||
          id === 'message-actions-popup' ||
          id === 'msg-options-popup' ||
          cls.indexOf('msg-actions-popup') !== -1 ||
          cls.indexOf('message-actions-popup') !== -1 ||
          cls.indexOf('msg-options-center-overlay') !== -1;

        if (isOld) {
          node.remove();
          return;
        }

        // بحث داخلي
        if (node.querySelectorAll) {
          node.querySelectorAll('.msg-options-center-overlay, .msg-actions-popup').forEach(function(el) {
            if (el.id !== 'chevron-opts-popup') el.remove();
          });
        }
      });
    });
  });
  domKiller.observe(document.documentElement, { childList: true, subtree: true });

  // ══════════════════════════════════════════════════
  // 3. CSS لإخفاء أي نافذة قديمة تظهر رغم التعطيل
  // ══════════════════════════════════════════════════
  var styleKill = document.createElement('style');
  styleKill.id = 'kill-old-popup-css';
  styleKill.textContent = [
    '#msg-actions-popup, #message-actions-popup, #msg-options-popup,',
    '.msg-actions-popup, .message-actions-popup, .msg-options-popup,',
    '.msg-options-center-overlay {',
    '  display: none !important;',
    '  visibility: hidden !important;',
    '  opacity: 0 !important;',
    '  pointer-events: none !important;',
    '  z-index: -9999 !important;',
    '}',
    /* نافذتنا الجديدة */
    '@keyframes msgChevronPopIn {',
    '  from { opacity:0; transform:scale(0.88) translateY(-6px); }',
    '  to   { opacity:1; transform:scale(1)   translateY(0); }',
    '}',
    '#chevron-opts-popup {',
    '  position: fixed;',
    '  z-index: 2147483647;',
    '  background: #ffffff;',
    '  border-radius: 14px;',
    '  box-shadow: 0 8px 30px rgba(0,0,0,0.14), 0 2px 8px rgba(0,0,0,0.07);',
    '  border: 1px solid #f1f5f9;',
    '  overflow: hidden;',
    '  min-width: 175px;',
    '  direction: rtl;',
    '  font-family: Almarai, Cairo, sans-serif;',
    '  animation: msgChevronPopIn 0.18s ease;',
    '}',
    '#chevron-opts-popup .cop-item {',
    '  display: flex;',
    '  align-items: center;',
    '  gap: 10px;',
    '  padding: 12px 16px;',
    '  cursor: pointer;',
    '  font-size: 13px;',
    '  font-weight: 700;',
    '  color: #334155;',
    '  background: transparent;',
    '  border: none;',
    '  width: 100%;',
    '  text-align: right;',
    '  transition: background 0.12s;',
    '}',
    '#chevron-opts-popup .cop-item:hover { background: #f8fafc; }',
    '#chevron-opts-popup .cop-item i { font-size: 13px; color: #94a3b8; width: 16px; text-align: center; }',
    '#chevron-opts-popup .cop-sep { height: 1px; background: #f1f5f9; margin: 0; }',
    '#chevron-opts-popup .cop-item.cop-danger { color: #ef4444; }',
    '#chevron-opts-popup .cop-item.cop-danger i { color: #ef4444; }',
    '#chevron-opts-popup .cop-item.cop-danger:hover { background: #fff1f2; }',
    /* زر السهم */
    '.msg-action-btn-sm.msg-action-opts-sm {',
    '  padding: 0 !important;',
    '  background: transparent !important;',
    '  border: none !important;',
    '  cursor: pointer !important;',
    '  width: 22px !important; height: 22px !important;',
    '  display: flex !important; align-items: center !important; justify-content: center !important;',
    '  font-size: 11px !important;',
    '  color: #94a3b8 !important;',
    '  flex-shrink: 0 !important;',
    '  margin-right: auto !important;',
    '  order: 99 !important;',
    '}',
    '.msg-action-btn-sm.msg-action-opts-sm:hover { color: #475569 !important; }',
    '.msg-bubble-header { display: flex !important; align-items: center !important; flex-direction: row !important; gap: 4px !important; }',
  ].join('\n');
  document.head.appendChild(styleKill);

  // ══════════════════════════════════════════════════
  // 4. استخراج بيانات الرسالة
  // ══════════════════════════════════════════════════
  function extractMsgData(wrapper) {
    if (!wrapper) return {};
    var msgId = wrapper.id
      ? wrapper.id.replace('msg_el_', '')
      : (wrapper.dataset.msgId || wrapper.dataset.id || '');
    var textEl = wrapper.querySelector('.msg-text, .pm-text, .message-text, .msg-body, .chat-text, .bubble-text');
    var msgText = textEl ? (textEl.textContent || '').trim() : (wrapper.textContent || '').trim().substring(0, 300);
    var authorEl = wrapper.querySelector('.username, .msg-author, .author-name, .sender-name, .from-name, strong');
    var msgAuthor = authorEl ? (authorEl.textContent || '').trim() : '';
    var msgAuthorId =
      wrapper.dataset.authorId || wrapper.dataset.userId ||
      wrapper.dataset.senderId || wrapper.getAttribute('data-author-id') ||
      wrapper.getAttribute('data-user-id') || '';
    return { msgId: msgId, msgText: msgText, msgAuthor: msgAuthor, msgAuthorId: msgAuthorId };
  }

  // ══════════════════════════════════════════════════
  // 5. فحص إداري
  // ══════════════════════════════════════════════════
  function isAdminUser() {
    var cu = null;
    try { if (typeof currentUser !== 'undefined') cu = currentUser; } catch(e){}
    cu = cu || window.currentUser || window.myUser || window.me || null;
    if (!cu) return false;
    if (cu.isOwner || cu.isSuperAdmin || cu.isAdmin || cu.admin || cu.isMod) return true;
    var n = Number(cu.role);
    if (!isNaN(n) && n >= 1 && n <= 6) return true;
    var keywords = ['مالك','سوبر','أدمن','ادمن','owner','super','admin','manager','root','مشرف','mod'];
    var vals = [cu.role, cu.userRole, cu.type, cu.rank].filter(Boolean).map(function(v){ return String(v).toLowerCase(); });
    return vals.some(function(val){ return keywords.some(function(k){ return val === k || val.indexOf(k) !== -1; }); });
  }

  // ══════════════════════════════════════════════════
  // 6. عرض نافذتنا البيضاء الجديدة
  // ══════════════════════════════════════════════════
  function showOurPopup(triggerEl, wrapper) {
    // أزل أي نافذة مفتوحة
    var old = document.getElementById('chevron-opts-popup');
    if (old) { old.remove(); return; }

    // أزل أي نافذة قديمة
    removeOldPopupDOM();

    var data = extractMsgData(wrapper);
    var popW = 182;
    var rect = triggerEl.getBoundingClientRect();
    var left = Math.max(8, Math.min(rect.left - popW / 2 + rect.width / 2, window.innerWidth - popW - 8));
    var top  = rect.bottom + 6;
    if (top + 200 > window.innerHeight) top = rect.top - 200;
    if (top < 8) top = 8;

    var popup = document.createElement('div');
    popup.id = 'chevron-opts-popup';
    popup.style.top  = top  + 'px';
    popup.style.left = left + 'px';
    popup.style.width = popW + 'px';

    function makeItem(icon, label, cls, action) {
      var btn = document.createElement('button');
      btn.className = 'cop-item' + (cls ? ' ' + cls : '');
      btn.innerHTML = '<i class="fas ' + icon + '"></i><span>' + label + '</span>';
      btn.addEventListener('click', function(e) {
        e.stopPropagation();
        e.stopImmediatePropagation();
        popup.remove();
        action();
      });
      return btn;
    }

    function makeSep() {
      var s = document.createElement('div');
      s.className = 'cop-sep';
      return s;
    }

    // رد
    popup.appendChild(makeItem('fa-reply', 'رد', '', function() {
      try {
        // استخدام replyToMsg من main.js مباشرة (تُعيِّن activeReply وتُظهر reply-preview)
        if (typeof window.replyToMsg === 'function') {
          window.replyToMsg(data.msgId);
          // تركيز على حقل الإدخال
          var input = document.getElementById('message-input');
          if (input) input.focus();
          return;
        }
        // fallback: تعيين activeReply يدوياً
        var activeReplyVal = { id: data.msgId, author: data.msgAuthor, text: data.msgText };
        // نعيّن في كل المتغيرات الممكنة
        try { if (typeof activeReply !== 'undefined') { activeReply = activeReplyVal; } } catch(e) {}
        window.activeReply = activeReplyVal;
        // إظهار reply-preview
        var rp = document.getElementById('reply-preview');
        var ra = document.getElementById('reply-preview-author');
        var rt = document.getElementById('reply-preview-text');
        if (rp) rp.style.display = 'flex';
        if (ra) ra.textContent = data.msgAuthor || '';
        if (rt) rt.textContent = (data.msgText || '').substring(0, 60);
        var input = document.getElementById('message-input');
        if (input) input.focus();
      } catch(e) { console.warn('reply error:', e); }
    }));

    popup.appendChild(makeSep());

    // نسخ
    popup.appendChild(makeItem('fa-copy', 'نسخ', '', function() {
      try {
        var txt = data.msgText || '';
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(txt).catch(function() { _fallbackCopy(txt); });
        } else { _fallbackCopy(txt); }
        if (typeof showChatNotifBanner === 'function')
          showChatNotifBanner('fa-copy', '#22c55e', 'تم النسخ', 'تم نسخ الرسالة ✅');
      } catch(e) {}
    }));

    popup.appendChild(makeSep());

    // إبلاغ
    popup.appendChild(makeItem('fa-flag', 'إبلاغ', '', function() {
      try {
        if (typeof window.reportMsg === 'function') { window.reportMsg(data.msgId); return; }
        if (typeof window.reportMessage === 'function') { window.reportMessage(data.msgId, data.msgAuthorId, data.msgText); return; }
        if (typeof window.showReportModal === 'function') { window.showReportModal(data.msgAuthorId || data.msgId, data.msgAuthor); return; }
        if (typeof showChatNotifBanner === 'function')
          showChatNotifBanner('fa-flag', '#f59e0b', 'إبلاغ', 'تم إرسال البلاغ ✅');
      } catch(e) {}
    }));

    // حذف (للإداريين فقط)
    if (isAdminUser() && data.msgId) {
      popup.appendChild(makeSep());
      popup.appendChild(makeItem('fa-trash', 'حذف الرسالة', 'cop-danger', function() {
        try {
          if (typeof window.adminDeleteMessage === 'function') window.adminDeleteMessage(data.msgId);
        } catch(e) {}
      }));
    }

    document.body.appendChild(popup);

    // إغلاق عند الضغط خارجاً
    setTimeout(function() {
      function outside(e) {
        if (!popup.contains(e.target)) {
          popup.remove();
          document.removeEventListener('click', outside, true);
        }
      }
      document.addEventListener('click', outside, true);
    }, 50);
  }

  function _fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.style.cssText = 'position:fixed;left:-9999px;top:-9999px;';
    document.body.appendChild(ta);
    ta.select();
    try { document.execCommand('copy'); } catch(e) {}
    document.body.removeChild(ta);
  }

  // ══════════════════════════════════════════════════
  // 7. تحويل onclick الموجود في main.js لنافذتنا
  //    main.js يضع: onclick="showMsgOptionsCenter(event, 'msgId', isOwn)"
  //    نحن نعطّل showMsgOptionsCenter ونضيف listener خاص بنا
  // ══════════════════════════════════════════════════

  // اعتراض كل النقرات على أزرار الخيارات - capture:true قبل main.js
  document.addEventListener('click', function(e) {
    var btn = e.target.closest
      ? e.target.closest('.msg-action-btn-sm, [onclick*="showMsgOptionsCenter"], [onclick*="showMessageActionsPopup"]')
      : null;

    if (!btn) return;

    // أوقف التسرب لـ main.js
    e.stopImmediatePropagation();
    e.preventDefault();

    // أزل أي نافذة قديمة ظهرت
    removeOldPopupDOM();

    // العثور على الـ wrapper
    var wrapper = btn.closest('.msg-wrapper');
    if (!wrapper) return;

    showOurPopup(btn, wrapper);
  }, true);

  // ══════════════════════════════════════════════════
  // 8. نقل زر السهم إلى نهاية msg-bubble-header
  // ══════════════════════════════════════════════════
  function moveBtn(wrapper) {
    if (!wrapper || wrapper.__optsMoved) return;

    var btn = wrapper.querySelector('.msg-action-btn-sm.msg-action-opts-sm, .msg-opts-top-btn, .msg-action-btn-sm[onclick*="showMsgOptionsCenter"]');
    if (!btn) return;

    // إزالة onclick القديم ووضع listener جديد
    btn.removeAttribute('onclick');
    btn.className = 'msg-action-btn-sm msg-action-opts-sm';
    btn.innerHTML = '<i class="fas fa-chevron-down" style="font-size:9px;"></i>';

    if (btn.parentNode) btn.parentNode.removeChild(btn);

    var header = wrapper.querySelector('.msg-bubble-header');
    if (header) header.appendChild(btn);
    else wrapper.insertBefore(btn, wrapper.firstChild);

    // لا نضيف listener هنا لأن اعتراض click أعلاه سيتولى الأمر
    wrapper.__optsMoved = true;
  }

  function moveAllExisting() {
    var container = document.getElementById('messages-container');
    if (!container) return;
    container.querySelectorAll('.msg-wrapper').forEach(function(w) { moveBtn(w); });
  }

  function observe() {
    var container = document.getElementById('messages-container');
    if (!container) { setTimeout(observe, 500); return; }
    moveAllExisting();
    var obs = new MutationObserver(function(mutations) {
      mutations.forEach(function(m) {
        m.addedNodes.forEach(function(node) {
          if (node.nodeType !== 1) return;
          if (node.classList && node.classList.contains('msg-wrapper')) {
            setTimeout(function() { moveBtn(node); }, 0);
          } else if (node.querySelectorAll) {
            node.querySelectorAll('.msg-wrapper').forEach(function(w) {
              setTimeout(function() { moveBtn(w); }, 0);
            });
          }
        });
      });
    });
    obs.observe(container, { childList: true, subtree: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', observe);
  } else {
    observe();
  }

  console.log('✅ msg-opts-btn-move v7: النافذة القديمة معطّلة جذرياً — رد / نسخ / إبلاغ / حذف (إداريين)');
})();

/**
 * name-mention-click-patch.js v1
 * ================================
 * النقر على اسم المستخدم في رسائل الشات → @منشن فوري في خانة الكتابة
 * النقر على الصورة (avatar) → يبقى كما هو (يفتح البروفايل)
 *
 * المبدأ:
 *  - نراقب #messages-container بـ MutationObserver
 *  - لكل رسالة جديدة نلتقط عنصر الاسم (.username, .msg-author, إلخ)
 *  - نضيف عليه listener مستقل عن الصورة
 *  - الصورة (img, .user-avatar, .avatar) لا تُلمس
 */
(function () {
  'use strict';
  if (window.__nameMentionClickPatch) return;
  window.__nameMentionClickPatch = true;

  // ===== إدراج @منشن في خانة الكتابة =====
  function insertMention(name) {
    if (!name || !name.trim()) return;
    var input = document.getElementById('message-input');
    if (!input) return;

    var mention = '@' + name.trim() + ' ';
    var cur = input.value || '';

    if (typeof input.selectionStart === 'number') {
      var start = input.selectionStart;
      var end   = input.selectionEnd;
      input.value = cur.slice(0, start) + mention + cur.slice(end);
      var pos = start + mention.length;
      input.setSelectionRange(pos, pos);
    } else {
      input.value = cur + mention;
    }

    input.focus();

    // تحديث عداد الأحرف
    var counter = document.getElementById('char-count');
    if (counter) {
      var maxLen = parseInt(input.maxLength) || 300;
      counter.textContent = Math.max(0, maxLen - input.value.length);
    }

    // أطلق حدث input
    try { input.dispatchEvent(new Event('input', { bubbles: true })); } catch (e) {}

    // تأكيد بصري خفيف على الاسم
    return true;
  }

  // ===== CSS tooltip + تأثير التمرير =====
  function injectCSS() {
    if (document.getElementById('nmcp-style')) return;
    var s = document.createElement('style');
    s.id = 'nmcp-style';
    s.textContent = [
      '.nmcp-name {',
      '  cursor: pointer !important;',
      '  transition: opacity 0.15s, background 0.15s !important;',
      '  border-radius: 4px;',
      '  padding: 0 2px;',
      '  position: relative;',
      '}',
      '.nmcp-name:hover {',
      '  opacity: 0.78 !important;',
      '  background: rgba(59,130,246,0.10) !important;',
      '}',
      '.nmcp-name:active {',
      '  opacity: 0.55 !important;',
      '}',
      /* flash animation عند الإدراج */
      '@keyframes nmcpFlash {',
      '  0%   { background: rgba(59,130,246,0.25); }',
      '  100% { background: transparent; }',
      '}',
      '.nmcp-flash {',
      '  animation: nmcpFlash 0.5s ease forwards !important;',
      '}'
    ].join('\n');
    document.head.appendChild(s);
  }

  // ===== الحصول على الاسم النظيف من عنصر =====
  function getCleanName(el) {
    // نأخذ textContent ونُنظّفه من الأيقونات والنجوم وغيرها
    var raw = (el.textContent || el.innerText || '').trim();
    // احذف أي رموز إيموجي أو أحرف خاصة في البداية/النهاية
    raw = raw.replace(/^[\s\u200B-\u200D\uFEFF]+|[\s\u200B-\u200D\uFEFF]+$/g, '');
    return raw;
  }

  // ===== هل العنصر صورة/أفاتار؟ =====
  function isAvatarEl(el) {
    if (!el) return false;
    var tag = el.tagName ? el.tagName.toLowerCase() : '';
    if (tag === 'img') return true;
    var cls = el.className || '';
    if (typeof cls !== 'string') cls = '';
    return /avatar|photo|pic|thumb|cover|frame/i.test(cls);
  }

  // ===== إضافة listener للاسم في رسالة =====
  var _processed = new WeakSet();

  function patchNameEl(nameEl) {
    if (!nameEl || _processed.has(nameEl)) return;
    _processed.add(nameEl);

    nameEl.classList.add('nmcp-name');
    nameEl.title = 'انقر للترحيب بـ ' + getCleanName(nameEl);

    nameEl.addEventListener('click', function (e) {
      // تأكد أن المنقور ليس صورة بداخل الاسم
      if (isAvatarEl(e.target)) return;

      e.stopPropagation();
      e.preventDefault();

      var name = getCleanName(nameEl);
      if (!name) return;

      var ok = insertMention(name);
      if (ok) {
        // تأثير بصري سريع
        nameEl.classList.remove('nmcp-flash');
        void nameEl.offsetWidth; // reflow
        nameEl.classList.add('nmcp-flash');
        setTimeout(function () { nameEl.classList.remove('nmcp-flash'); }, 500);
      }
    });
  }

  // ===== البحث عن عنصر الاسم داخل wrapper الرسالة =====
  var NAME_SELECTORS = [
    '.username',
    '.msg-author',
    '.author-name',
    '.msg-username',
    '.message-author',
    '.chat-username',
    '.sender-name',
    '.msg-sender',
    '.msg-name',
    '.user-name-label',
    '[data-role="username"]',
    '[data-role="author"]'
  ].join(', ');

  function patchMessageWrapper(wrapper) {
    if (!wrapper) return;

    // البحث عن عنصر الاسم فقط (بدون الصور)
    var nameEls = wrapper.querySelectorAll(NAME_SELECTORS);
    nameEls.forEach(function (el) {
      // تجاهل إذا كان داخل اقتباس رد
      if (el.closest('.msg-reply-quote')) return;
      // تجاهل إذا كان داخل avatar أو صورة
      if (el.closest('.user-avatar, .avatar-wrap, .avatar-container')) return;
      patchNameEl(el);
    });
  }

  // ===== معالجة كل الرسائل الموجودة =====
  function patchAllMessages() {
    var container = document.getElementById('messages-container');
    if (!container) return;

    var wrappers = container.querySelectorAll(
      '[id^="msg_el_"], .msg-wrapper, .message-wrapper, .chat-message, .msg-row'
    );
    wrappers.forEach(patchMessageWrapper);
  }

  // ===== مراقبة DOM للرسائل الجديدة =====
  function observeMessages() {
    var container = document.getElementById('messages-container');
    if (!container) { setTimeout(observeMessages, 600); return; }

    // معالجة ما هو موجود
    patchAllMessages();

    new MutationObserver(function (mutations) {
      mutations.forEach(function (mutation) {
        mutation.addedNodes.forEach(function (node) {
          if (!node || node.nodeType !== 1) return;

          // wrapper مباشر
          if (node.id && node.id.startsWith('msg_el_')) {
            patchMessageWrapper(node);
            return;
          }

          // wrapper داخل الـ node المُضاف
          var inner = node.querySelectorAll && node.querySelectorAll(
            '[id^="msg_el_"], .msg-wrapper, .message-wrapper, .chat-message, .msg-row'
          );
          if (inner && inner.length) {
            inner.forEach(patchMessageWrapper);
          } else if (node.querySelector) {
            // ربما هو نفسه رسالة
            patchMessageWrapper(node);
          }
        });
      });
    }).observe(container, { childList: true, subtree: true });
  }

  // ===== انتظار ظهور الشات =====
  function waitForChat() {
    var chatApp = document.getElementById('chat-app');
    if (!chatApp) { setTimeout(waitForChat, 500); return; }

    function onChatVisible() {
      injectCSS();
      setTimeout(observeMessages, 400);
      setTimeout(patchAllMessages, 1500);
      setTimeout(patchAllMessages, 4000);
    }

    if (chatApp.style.display !== 'none') {
      onChatVisible();
      return;
    }

    new MutationObserver(function () {
      if (chatApp.style.display !== 'none') onChatVisible();
    }).observe(chatApp, { attributes: true, attributeFilter: ['style', 'class'] });
  }

  // ===== Polling احتياطي =====
  setInterval(patchAllMessages, 5000);

  injectCSS();
  waitForChat();

  console.log('✅ name-mention-click-patch v1 | النقر على الاسم → @منشن | الصورة → بروفايل');
})();

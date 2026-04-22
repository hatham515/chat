/**
 * anti-flicker-patch.js v13
 * =========================
 * إصلاح واحد فقط:
 * - إظهار الـ body بعد التحميل (منع الشاشة البيضاء)
 * - مسح الحاوية عند تغيير الغرفة
 * - GPU layers للـ messages-container
 * لا يتدخل في renderMessages أبداً
 */
(function () {
  'use strict';

  if (window.__antiFlickerPatchV13) return;
  window.__antiFlickerPatchV13 = true;
  window.__antiFlickerPatchV12 = true;
  window.__antiFlickerPatchV11 = true;
  window.__antiFlickerPatchV10 = true;
  window.__antiFlickerPatchV9  = true;
  window.__antiFlickerPatch    = true;

  // stubs متوافقة مع patches قديمة
  window.__afHideContainer = function () {};
  window.__afShowContainer = function () {};
  window.__afSendReplyFixV12 = true;
  window.__afRenderMessagesHooked = false;

  // ══════════════════════════════════════════
  // 1. إظهار الـ body
  // ══════════════════════════════════════════
  function revealBody() {
    if (document.body) {
      document.body.style.opacity = '1';
      document.body.style.transition = 'none';
      document.body.style.animation = 'none';
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(revealBody, 300); });
  } else {
    setTimeout(revealBody, 300);
  }
  setTimeout(revealBody, 600);
  setTimeout(revealBody, 1200);

  // ══════════════════════════════════════════
  // 2. CSS: GPU layers فقط
  // ══════════════════════════════════════════
  function injectCSS() {
    if (document.getElementById('anti-flicker-css-v13')) return;
    var s = document.createElement('style');
    s.id = 'anti-flicker-css-v13';
    s.textContent = [
      '#messages-container {',
      '  transform: translateZ(0) !important;',
      '  backface-visibility: hidden !important;',
      '  overflow-anchor: none !important;',
      '  scroll-behavior: auto !important;',
      '}'
    ].join('\n');
    (document.head || document.body || document.documentElement).appendChild(s);
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', injectCSS);
  } else {
    injectCSS();
  }

  // إزالة class قديم
  function cleanupLockedClass() {
    var c = document.getElementById('messages-container');
    if (c) {
      c.classList.remove('af-locked');
      c.style.visibility = '';
      c.style.opacity = '';
    }
  }
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', cleanupLockedClass);
  } else {
    cleanupLockedClass();
  }
  setTimeout(cleanupLockedClass, 500);

  // ══════════════════════════════════════════
  // 3. مسح الحاوية عند تغيير الغرفة فقط
  // ══════════════════════════════════════════
  var _lastRoom = null;

  function clearMessagesContainer() {
    var container = document.getElementById('messages-container');
    if (!container) return;
    var children = container.querySelectorAll('.msg-wrapper, .no-messages');
    children.forEach(function (el) { el.remove(); });
  }

  function installRoomChangeFix() {
    if (window.__afRoomChangeFixV13) return;

    function wrapRoomFn(fnName) {
      if (!window[fnName] || window[fnName].__afRoomV13) return;
      var orig = window[fnName];
      window[fnName] = function () {
        clearMessagesContainer();
        _lastRoom = null;
        return orig.apply(this, arguments);
      };
      window[fnName].__afRoomV13 = true;
    }

    ['joinRoom', 'changeRoom', 'switchRoom', 'enterRoom'].forEach(wrapRoomFn);
    window.__afRoomChangeFixV13 = true;
  }

  // ══════════════════════════════════════════
  // 4. scrollToBottom مُحسَّن
  // ══════════════════════════════════════════
  function installScrollHook() {
    if (window.__afScrollV13) return;
    window.__afScrollV13 = true;
    var origScroll = window.scrollToBottom;
    window.scrollToBottom = function () {
      var c = document.getElementById('messages-container');
      if (c) requestAnimationFrame(function () { c.scrollTop = c.scrollHeight; });
      if (typeof origScroll === 'function') {
        try { origScroll.apply(this, arguments); } catch(e) {}
      }
    };
  }

  // ══════════════════════════════════════════
  // بدء التشغيل
  // ══════════════════════════════════════════
  function tryInstall() {
    installRoomChangeFix();
    installScrollHook();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(tryInstall, 200); });
  } else {
    setTimeout(tryInstall, 200);
  }
  setTimeout(tryInstall, 800);
  setTimeout(tryInstall, 2000);

  console.log('✅ anti-flicker-patch v13 - body reveal + GPU layers + room-clear (لا تدخل في renderMessages)');
})();

// ===== username-fit-patch.js v12 FINAL =====
// يضبط حجم خط الاسم فقط — لا يكتب font-family أبداً
// لا يكتب overflow أو whiteSpace بشكل متكرر
// لا يراقب attributes نهائياً لتجنب الحلقات
// =============================================

(function () {
  'use strict';

  if (window.__usernameFitPatchV12) return;
  window.__usernameFitPatchV12 = true;

  // ===========================================
  // CSS احتياطي — overflow وwhiteSpace عبر CSS فقط
  // لا inline style لهذه الخصائص أبداً
  // ===========================================
  function injectCriticalCSS() {
    if (document.getElementById('ufp-v12-css')) return;
    var style = document.createElement('style');
    style.id = 'ufp-v12-css';
    style.textContent =
      '#messages-container .username,' +
      '#messages-container .glitter-text,' +
      '#messages-container .name-effect-text {' +
      '  white-space: nowrap !important;' +
      '  overflow: hidden !important;' +
      '  text-overflow: ellipsis !important;' +
      '  max-width: 100% !important;' +
      '  display: block !important;' +
      '  font-size: 17px !important;' +
      '  font-weight: 800 !important;' +
      '  letter-spacing: 0.02em !important;' +
      '}' +
      /* أسماء الشريط الجانبي */
      '.member-name,' +
      '.member-info .member-name {' +
      '  font-size: 15px !important;' +
      '  font-weight: 800 !important;' +
      '  letter-spacing: 0.02em !important;' +
      '}';
    document.head.appendChild(style);
  }

  // ===========================================
  // ضبط fontSize فقط — لا شيء آخر
  // لا نكتب overflow أو whiteSpace (CSS يتولاها)
  // لا نكتب font-family نهائياً
  // ===========================================
  var MAX_FONT = 17;
  var MIN_FONT = 11;
  var STEP     = 0.3;

  function fitUsername(el) {
    if (!el || !el.parentElement) return;
    var bubble = el.closest ? el.closest('.msg-fullwidth-bubble') : null;
    if (!bubble) return;

    var bubbleWidth = bubble.offsetWidth || bubble.clientWidth;
    if (bubbleWidth < 60) return;

    var availWidth = bubbleWidth - 20;
    if (availWidth <= 20) return;

    // *** نكتب fontSize فقط ***
    el.style.fontSize = MAX_FONT + 'px';

    var measureTarget = el;
    var inner = el.querySelector ? el.querySelector('.name-effect-text') : null;
    if (inner && (inner.textContent || '').trim()) {
      measureTarget = inner;
    }

    void el.scrollWidth;

    var fontSize   = MAX_FONT;
    var iterations = 0;

    while (measureTarget.scrollWidth > availWidth && fontSize > MIN_FONT && iterations < 60) {
      fontSize = Math.max(MIN_FONT, fontSize - STEP);
      el.style.fontSize = fontSize + 'px';
      void measureTarget.scrollWidth;
      iterations++;
    }
    // *** لا نكتب overflow أو whiteSpace هنا — CSS يتولاها ***
  }

  function fitAllUsernames() {
    document.querySelectorAll(
      '#messages-container .msg-fullwidth-bubble .username,' +
      '#messages-container .msg-fullwidth-bubble .glitter-text'
    ).forEach(fitUsername);
  }

  // ===========================================
  // MutationObserver — childList فقط، لا attributes
  // ===========================================
  function watchMessages() {
    var container = document.getElementById('messages-container');
    if (!container) {
      setTimeout(watchMessages, 400);
      return;
    }

    var pending = false;

    var observer = new MutationObserver(function (mutations) {
      var hasNew = false;
      for (var i = 0; i < mutations.length; i++) {
        if (mutations[i].type === 'childList' && mutations[i].addedNodes.length > 0) {
          hasNew = true;
          break;
        }
      }
      if (!hasNew) return;

      // debounce — مرة واحدة فقط لكل batch رسائل
      if (pending) return;
      pending = true;
      setTimeout(function () {
        pending = false;
        fitAllUsernames();
      }, 80);
    });

    observer.observe(container, {
      childList: true,
      subtree: true
      // *** لا attributes نهائياً ***
    });
  }

  // ===========================================
  // Hook على renderMessages — مرة واحدة فقط
  // ===========================================
  function patchRenderMessages() {
    if (typeof window.renderMessages !== 'function') return false;
    if (window.renderMessages.__ufpV12) return true;

    var _orig = window.renderMessages;
    var _timer = null;
    window.renderMessages = function () {
      var r = _orig.apply(this, arguments);
      // debounce — مرة واحدة فقط بعد render
      clearTimeout(_timer);
      _timer = setTimeout(fitAllUsernames, 80);
      return r;
    };
    window.renderMessages.__ufpV12 = true;
    return true;
  }

  // ===========================================
  // Resize
  // ===========================================
  var _resizeTimer = null;
  window.addEventListener('resize', function () {
    clearTimeout(_resizeTimer);
    _resizeTimer = setTimeout(fitAllUsernames, 200);
  });
  window.addEventListener('orientationchange', function () {
    setTimeout(fitAllUsernames, 350);
  });

  // ===========================================
  // تشغيل
  // ===========================================
  function init() {
    injectCriticalCSS();
    watchMessages();

    // مرة واحدة فقط بعد التحميل
    setTimeout(fitAllUsernames, 900);

    // محاولة hook على renderMessages
    patchRenderMessages();
    var hookInterval = setInterval(function () {
      if (patchRenderMessages()) clearInterval(hookInterval);
    }, 500);
    setTimeout(function () { clearInterval(hookInterval); }, 20000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.fitAllUsernames = fitAllUsernames;
  window.fitUsername     = fitUsername;

  console.log('✅ username-fit-patch v14: أسماء مكبّرة 17px رسائل | 15px قوائم');

})();

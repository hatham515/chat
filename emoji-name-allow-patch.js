// ===== emoji-name-allow-patch.js v2 - FINAL FIX =====
// يلغي أي فلترة للإيموجيات والرموز الخاصة من أسماء المستخدمين
// ★ لا يلف renderMessages أبداً
// ★ لا setInterval يستدعي renderMessages
// =====================================================

(function () {
  'use strict';

  if (window.__emojiNameAllowPatchApplied) return;
  window.__emojiNameAllowPatchApplied = true;

  // ===== 1) regex يكتشف الإيموجيات =====
  var EMOJI_REGEX = /[\uD800-\uDFFF]|[\u2600-\u27FF]|[\u2B00-\u2BFF]|[\uFE00-\uFE0F]/;

  // ===== 2) patch على دوال تنظيف الأسماء فقط =====
  var functionsToWatch = [
    'sanitizeName', 'cleanName', 'filterName', 'validateName',
    'cleanUsername', 'sanitizeUsername', 'filterUsername',
    'processName', 'escapeUsername',
  ];

  function patchNameFunction(fnName) {
    if (typeof window[fnName] !== 'function') return false;
    if (window[fnName].__emojiAllowed) return false;

    var original = window[fnName];
    window[fnName] = function (name) {
      var result = original.apply(this, arguments);
      if (
        typeof name === 'string' &&
        typeof result === 'string' &&
        EMOJI_REGEX.test(name) &&
        !EMOJI_REGEX.test(result)
      ) {
        return name
          .replace(/&/g, '&amp;')
          .replace(/</g, '&lt;')
          .replace(/>/g, '&gt;');
      }
      return result;
    };
    window[fnName].__emojiAllowed = true;
    try { eval(fnName + ' = window["' + fnName + '"]'); } catch (e) {}
    return true;
  }

  // ===== 3) patch على دوال بناء الرسائل فقط (لا renderMessages) =====
  var msgFunctions = [
    'createMessageHTML', 'buildMessageHTML',
    'renderMessage', 'buildMessage', 'createMsgElement',
  ];

  function patchMessageFunctions() {
    msgFunctions.forEach(function (fnName) {
      if (typeof window[fnName] !== 'function') return;
      if (window[fnName].__emojiNamePatched) return;
      var original = window[fnName];
      window[fnName] = function () {
        return original.apply(this, arguments);
      };
      window[fnName].__emojiNamePatched = true;
      try { eval(fnName + ' = window["' + fnName + '"]'); } catch (e) {}
    });
  }

  // ===== 4) تطبيق فوري =====
  function applyAllPatches() {
    functionsToWatch.forEach(patchNameFunction);
    patchMessageFunctions();
  }

  applyAllPatches();

  // محاولة مرة واحدة بعد التحميل فقط
  setTimeout(applyAllPatches, 1000);
  setTimeout(applyAllPatches, 3000);

  // ===== 5) MutationObserver لحفظ الأسماء الأصلية فقط =====
  function watchAndRestoreNames() {
    var container = document.getElementById('messages-container');
    if (!container) {
      setTimeout(watchAndRestoreNames, 500);
      return;
    }
    var observer = new MutationObserver(function (mutations) {
      mutations.forEach(function (mutation) {
        mutation.addedNodes.forEach(function (node) {
          if (node.nodeType !== 1) return;
          var nameEls = node.querySelectorAll
            ? node.querySelectorAll('.username, .glitter-text, .member-name')
            : [];
          nameEls.forEach(function (el) {
            var text = el.textContent || el.innerText || '';
            if (text && !el.dataset.originalName) {
              el.dataset.originalName = text;
            }
          });
        });
      });
    });
    observer.observe(container, { childList: true, subtree: true });
  }

  // ===== 6) تنظيف input validation =====
  function patchNameInputValidation() {
    var nameInputs = document.querySelectorAll(
      'input[id*="name"], input[id*="user"], input[placeholder*="اسم"], input[placeholder*="name"]'
    );
    nameInputs.forEach(function (input) {
      if (input.__emojiPatched) return;
      input.__emojiPatched = true;
      var pattern = input.getAttribute('pattern');
      if (pattern && /\\w|a-z|A-Z/.test(pattern)) {
        input.removeAttribute('pattern');
      }
      var max = parseInt(input.getAttribute('maxlength') || '0');
      if (max > 0 && max < 30) {
        input.setAttribute('maxlength', Math.max(max, 30));
      }
    });
  }

  var inputObserver = new MutationObserver(function () {
    patchNameInputValidation();
  });
  inputObserver.observe(document.body, { childList: true, subtree: true });

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      watchAndRestoreNames();
      patchNameInputValidation();
    });
  } else {
    watchAndRestoreNames();
    patchNameInputValidation();
  }

  console.log('✅ emoji-name-allow-patch v2 loaded (emojis + all symbols allowed in names)');
})();

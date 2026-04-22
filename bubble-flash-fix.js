/**
 * bubble-flash-fix.js v1
 * ======================
 * إصلاح التمويض (flash) في الفقاعات:
 * - يُلغي أي inline style على خلفية الفقاعة يُضيفه main.js
 * - يعتمد على CSS فقط من bubble-layout-patch.css + bubble-theme-patch.js
 * - يراقب أي تغيير في backgroundColor ويمسحه
 */
(function () {
  'use strict';
  if (window.__bubbleFlashFixV1) return;
  window.__bubbleFlashFixV1 = true;

  // ★ حقن CSS فوري يمنع أي inline backgroundColor من التأثير
  function injectBlockerCSS() {
    var styleEl = document.getElementById('bubble-flash-fix-css');
    if (styleEl) return;
    styleEl = document.createElement('style');
    styleEl.id = 'bubble-flash-fix-css';
    styleEl.textContent = [
      /* منع main.js من تغيير لون الفقاعة عبر inline style */
      /* ★ نستخدم !important لتجاوز أي inline style */
      '#chat-app .msg-fullwidth-bubble {',
      '  background-color: #f5e6d3 !important;',
      '  border-color: #d4a574 !important;',
      '  transition: none !important;',
      '}',
      '#chat-app .msg-wrapper.own .msg-fullwidth-bubble {',
      '  background-color: #ede0d4 !important;',
      '  border-color: #c4956a !important;',
      '  transition: none !important;',
      '}',
      /* منع أي animation على الفقاعة */
      '#chat-app .msg-fullwidth-bubble,',
      '#chat-app .msg-wrapper.own .msg-fullwidth-bubble {',
      '  animation: none !important;',
      '}',
      /* ضمان ظهور الاسم - طبقة دفاعية إضافية */
      '#messages-container .username:not(.glitter-1):not(.glitter-2):not(.glitter-3):not(.glitter-4):not(.glitter-5):not(.glitter-6):not(.glitter-7):not(.glitter-8):not(.glitter-9):not(.glitter-10):not(.glitter-11):not(.glitter-12):not(.glitter-13):not(.glitter-14):not(.glitter-15):not(.glitter-16):not(.glitter-17):not(.glitter-18):not(.glitter-19):not(.glitter-20):not(.glitter-21):not(.glitter-22):not(.glitter-23):not(.glitter-24):not(.glitter-25):not(.glitter-26):not(.glitter-27):not(.glitter-28):not(.glitter-29):not(.glitter-30):not(.glitter-31):not(.glitter-32):not(.glitter-33):not(.glitter-34):not(.glitter-35):not(.glitter-36):not(.glitter-37):not(.glitter-38):not(.glitter-39):not(.glitter-40):not(.glitter-41):not(.glitter-42):not(.glitter-43):not(.glitter-44):not(.glitter-45):not(.glitter-46):not(.glitter-47):not(.glitter-48):not(.glitter-49):not(.glitter-50):not(.glitter-51):not(.glitter-52):not(.glitter-53):not(.glitter-54):not(.glitter-55):not(.glitter-56):not(.glitter-57):not(.glitter-58):not(.glitter-59):not(.glitter-60):not(.glitter-61):not(.glitter-62):not(.glitter-63):not(.glitter-64):not(.glitter-65):not(.glitter-66):not(.glitter-67):not(.glitter-68) {',
      '  color: inherit !important;',
      '  -webkit-text-fill-color: inherit !important;',
      '  visibility: visible !important;',
      '  opacity: 1 !important;',
      '}',
    ].join('\n');
    (document.head || document.documentElement).appendChild(styleEl);
  }

  // تطبيق فوري
  injectBlockerCSS();

  // ★ اعتراض appendMessage لإزالة inline backgroundColor فوراً بعد الإضافة
  function patchAppendMessage() {
    if (!window.appendMessage || window.appendMessage.__bubbleFlashFixed) return;
    var orig = window.appendMessage;
    window.appendMessage = function (msg) {
      var result = orig.apply(this, arguments);
      // بعد إضافة الرسالة → امسح أي inline backgroundColor
      if (msg && msg.id) {
        var wrapper = document.getElementById('msg_el_' + msg.id);
        if (wrapper) {
          clearInlineBubbleColors(wrapper);
        }
        // مرة ثانية بعد 50ms للتأكد
        setTimeout(function () {
          var w = document.getElementById('msg_el_' + msg.id);
          if (w) clearInlineBubbleColors(w);
        }, 50);
      }
      return result;
    };
    window.appendMessage.__bubbleFlashFixed = true;
    try { appendMessage = window.appendMessage; } catch (e) {}
  }

  // مسح inline backgroundColor من الفقاعة
  function clearInlineBubbleColors(wrapper) {
    if (!wrapper) return;
    wrapper.querySelectorAll('.msg-fullwidth-bubble').forEach(function (bubble) {
      // أزل فقط backgroundColor و borderColor الـ inline
      if (bubble.style.backgroundColor && bubble.style.backgroundColor !== '') {
        bubble.style.removeProperty('background-color');
      }
      if (bubble.style.background && bubble.style.background !== '') {
        bubble.style.removeProperty('background');
      }
    });
  }

  // ★ مراقب DOM للفقاعات الجديدة
  function startBubbleObserver() {
    var container = document.getElementById('messages-container');
    if (!container) {
      setTimeout(startBubbleObserver, 500);
      return;
    }

    new MutationObserver(function (mutations) {
      mutations.forEach(function (mut) {
        mut.addedNodes.forEach(function (node) {
          if (!node || node.nodeType !== 1) return;
          if (node.classList && node.classList.contains('msg-wrapper')) {
            // فور إضافة wrapper → امسح inline colors فوراً
            clearInlineBubbleColors(node);
          }
          // أو إذا كان الـ node نفسه فقاعة
          if (node.classList && node.classList.contains('msg-fullwidth-bubble')) {
            node.style.removeProperty('background-color');
            node.style.removeProperty('background');
          }
        });
        // مراقبة تغييرات style على الفقاعات الموجودة
        if (mut.type === 'attributes' && mut.attributeName === 'style') {
          var t = mut.target;
          if (t && t.classList && t.classList.contains('msg-fullwidth-bubble')) {
            t.style.removeProperty('background-color');
            t.style.removeProperty('background');
          }
        }
      });
    }).observe(container, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['style']
    });

    console.log('✅ bubble-flash-fix v1: مراقب التمويض يعمل');
  }

  // ربط مع bubble-theme-patch لتحديث الـ CSS عند تغيير اللون
  function syncWithBubbleTheme() {
    var origApply = window.applyBubbleCSS;
    if (typeof origApply === 'function' && !origApply.__flashSynced) {
      window.applyBubbleCSS = function () {
        origApply.apply(this, arguments);
        // بعد تطبيق الثيم → حدّث blockerCSS أيضاً
        updateBlockerCSS();
      };
      window.applyBubbleCSS.__flashSynced = true;
    }
  }

  // تحديث الـ blocker CSS بناءً على ثيم المستخدم الحالي
  function updateBlockerCSS() {
    var styleEl = document.getElementById('bubble-flash-fix-css');
    if (!styleEl) return;
    // قرأ القيمة الحالية من bubble-theme-patch
    var themeStyle = document.getElementById('bubble-theme-style-v4');
    if (!themeStyle) return;
    // استخرج ألوان own من الـ CSS المحفوظ
    var cssText = themeStyle.textContent || '';
    var ownBgMatch = cssText.match(/msg-wrapper\.own[^{]*\{[^}]*background-color:\s*([^!;]+)/);
    var ownBorderMatch = cssText.match(/msg-wrapper\.own[^{]*\{[^}]*border-color:\s*([^!;]+)/);
    var ownBg = ownBgMatch ? ownBgMatch[1].trim() : '#ede0d4';
    var ownBorder = ownBorderMatch ? ownBorderMatch[1].trim() : '#c4956a';

    // حدّث الـ CSS مع الألوان الجديدة
    var lines = styleEl.textContent.split('\n');
    // استبدل فقط سطور own
    styleEl.textContent = styleEl.textContent
      .replace(/(#chat-app \.msg-wrapper\.own \.msg-fullwidth-bubble \{[^}]*background-color:\s*)[^!]+(!important;)/, '$1' + ownBg + ' $2')
      .replace(/(#chat-app \.msg-wrapper\.own \.msg-fullwidth-bubble \{[^}]*border-color:\s*)[^!]+(!important;)/, '$1' + ownBorder + ' $2');
  }

  function init() {
    injectBlockerCSS();
    startBubbleObserver();

    var patchTimer = setInterval(function () {
      if (typeof window.appendMessage === 'function') {
        clearInterval(patchTimer);
        patchAppendMessage();
        syncWithBubbleTheme();
      }
    }, 100);
    setTimeout(function () { clearInterval(patchTimer); }, 8000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(init, 100); });
  } else {
    setTimeout(init, 100);
  }

  // تطبيق إضافي بعد التحميل
  setTimeout(injectBlockerCSS, 500);
  setTimeout(injectBlockerCSS, 1500);

})();

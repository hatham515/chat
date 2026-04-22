// name-visibility-guard.js v4 — بسيط وآمن
// يُصلح حجم الاسم الكبير فقط — لا يلمس color أو visibility أو opacity أبداً
// اللمعة (color:transparent) تبقى كما هي

(function () {
  'use strict';
  if (window.__nameVisibilityGuardV4) return;
  window.__nameVisibilityGuardV4 = true;
  window.__nameVisibilityGuardV3 = true;
  window.__nameVisibilityGuardV2 = true;

  // يُصلح font-size فقط إذا كان أكبر من 12px
  function fixNameSize(el) {
    if (!el || !el.style) return;
    var computedSize = parseFloat(window.getComputedStyle(el).fontSize);
    if (computedSize > 12) {
      el.style.setProperty('font-size', '10px', 'important');
      el.style.setProperty('font-weight', '700', 'important');
      el.style.setProperty('line-height', '1.3', 'important');
    }
    // أبناء عنصر الاسم — حجم فقط
    try {
      el.querySelectorAll('.name-effect-text, span').forEach(function (child) {
        if (!child.style) return;
        var childSize = parseFloat(window.getComputedStyle(child).fontSize);
        if (childSize > 12) {
          child.style.setProperty('font-size', 'inherit', 'important');
        }
      });
    } catch (e) {}
  }

  // مراقب DOM: يُصلح الأسماء فور ظهورها
  function startObserver() {
    var container = document.getElementById('messages-container');
    if (!container) {
      setTimeout(startObserver, 500);
      return;
    }

    new MutationObserver(function (mutations) {
      mutations.forEach(function (mut) {
        mut.addedNodes.forEach(function (node) {
          if (!node || node.nodeType !== 1) return;
          // رسالة جديدة
          if (node.classList && (
            node.classList.contains('msg-wrapper') ||
            node.classList.contains('msg-fullwidth-wrap') ||
            node.classList.contains('msg-fullwidth-bubble')
          )) {
            setTimeout(function () {
              node.querySelectorAll('.username, .glitter-name, .glitter-text').forEach(fixNameSize);
            }, 50);
            setTimeout(function () {
              node.querySelectorAll('.username, .glitter-name, .glitter-text').forEach(fixNameSize);
            }, 300);
          }
          // عنصر اسم مباشرة
          if (node.classList && (
            node.classList.contains('username') ||
            node.classList.contains('glitter-name') ||
            node.classList.contains('glitter-text')
          )) {
            setTimeout(function () { fixNameSize(node); }, 50);
          }
        });
      });
    }).observe(container, {
      childList: true,
      subtree: true
    });

    console.log('✅ name-visibility-guard v4: مراقب الحجم فقط — لا يلمس color');
  }

  function init() {
    var container = document.getElementById('messages-container');
    if (container) {
      container.querySelectorAll('.username, .glitter-name').forEach(fixNameSize);
    }
    startObserver();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(init, 300); });
  } else {
    setTimeout(init, 300);
  }

})();

/**
 * messages-stability-guard.js v1
 * ================================
 * حارس ثبات الرسائل — يمنع اختفاءها من أي مصدر
 *
 * يعمل عن طريق:
 * 1. MutationObserver يُراقب messages-container
 *    → أي عنصر يُضاف ثم يُخفى → يُعيد إظهاره فوراً
 * 2. يُبطل أي display:none على .msg-wrapper (ماعدا الأدمن يحذف عمداً)
 * 3. يُعيد ضبط opacity/visibility على الرسائل
 * 4. لا يتدخل في appendMessage أو sendMessage
 */
(function () {
  'use strict';

  if (window.__msgsStabilityGuardV1) return;
  window.__msgsStabilityGuardV1 = true;

  // عداد لمنع التكرار اللانهائي
  var _fixing = false;

  function fixHiddenMessages() {
    if (_fixing) return;
    _fixing = true;

    try {
      var container = document.getElementById('messages-container');
      if (!container) { _fixing = false; return; }

      // البحث عن أي رسالة مُخفاة بـ display:none أو visibility:hidden أو opacity:0
      var allWrappers = container.querySelectorAll('[id^="msg_el_"],.msg-wrapper');
      allWrappers.forEach(function (el) {
        // تجاهل الرسائل المحذوفة عمداً بواسطة الأدمن (لها class مخصوص)
        if (el.dataset.adminDeleted === '1') return;
        // تجاهل رسائل النظام المُخفاة عمداً
        if (el.dataset.hiddenByFilter === '1') return;
        // تجاهل رسائل الإخفاء القديمة
        if (el.dataset.hiddenMsg === '1') return;

        var style = el.style;
        var needsFix = false;

        if (style.display === 'none') { style.removeProperty('display'); needsFix = true; }
        if (style.visibility === 'hidden') { style.removeProperty('visibility'); needsFix = true; }
        if (style.opacity === '0') { style.removeProperty('opacity'); needsFix = true; }
        if (style.height === '0px' || style.height === '0') { style.removeProperty('height'); needsFix = true; }
        if (style.overflow === 'hidden' && needsFix) { style.removeProperty('overflow'); }

        // تحقق من computed style أيضاً
        try {
          var computed = window.getComputedStyle(el);
          if (computed.display === 'none' && !el.dataset.adminDeleted) {
            el.style.setProperty('display', 'block', 'important');
          }
        } catch (e) {}
      });
    } catch (e) {}

    _fixing = false;
  }

  // ── MutationObserver لمراقبة الإخفاء الفوري ──
  function startObserver() {
    var container = document.getElementById('messages-container');
    if (!container) {
      setTimeout(startObserver, 300);
      return;
    }

    var obs = new MutationObserver(function (mutations) {
      var needCheck = false;

      mutations.forEach(function (mut) {
        // رسائل مُضافة حديثاً — تأكد أنها مرئية
        if (mut.type === 'childList') {
          mut.addedNodes.forEach(function (node) {
            if (!node || node.nodeType !== 1) return;
            var wrapper = null;
            if (node.id && node.id.indexOf('msg_el_') === 0) wrapper = node;
            else if (node.querySelector) wrapper = node.querySelector('[id^="msg_el_"]');

            if (wrapper) {
              // تأكد فوراً أن الرسالة مرئية
              setTimeout(function () {
                if (wrapper.dataset.adminDeleted === '1') return;
                if (wrapper.style.display === 'none' && !wrapper.dataset.hiddenByFilter) {
                  wrapper.style.removeProperty('display');
                }
                if (wrapper.style.visibility === 'hidden') {
                  wrapper.style.removeProperty('visibility');
                }
                if (wrapper.style.opacity === '0') {
                  wrapper.style.removeProperty('opacity');
                }
              }, 50);

              setTimeout(function () {
                if (wrapper.dataset.adminDeleted === '1') return;
                if (wrapper.style.display === 'none' && !wrapper.dataset.hiddenByFilter) {
                  wrapper.style.removeProperty('display');
                }
              }, 200);

              setTimeout(function () {
                if (wrapper.dataset.adminDeleted === '1') return;
                if (wrapper.style.display === 'none' && !wrapper.dataset.hiddenByFilter) {
                  wrapper.style.removeProperty('display');
                }
              }, 600);
            }
          });
        }

        // تغييرات attributes — راقب display:none
        if (mut.type === 'attributes' && mut.attributeName === 'style') {
          var el = mut.target;
          if (!el || el.nodeType !== 1) return;
          if (el.dataset.adminDeleted === '1') return;
          if (el.dataset.hiddenByFilter === '1') return;
          if (el.dataset.hiddenMsg === '1') return;

          var isMsg = (el.id && el.id.indexOf('msg_el_') === 0) ||
                      el.classList.contains('msg-wrapper');
          if (isMsg && el.style.display === 'none') {
            needCheck = true;
          }
        }
      });

      if (needCheck) {
        setTimeout(fixHiddenMessages, 30);
      }
    });

    obs.observe(container, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['style']
    });

    console.log('✅ messages-stability-guard v1: يراقب messages-container');
  }

  // ── فحص دوري خفيف (كل 2 ثانية) لأول 30 ثانية ──
  var _periodicCount = 0;
  var _periodicTimer = setInterval(function () {
    _periodicCount++;
    fixHiddenMessages();
    if (_periodicCount >= 15) clearInterval(_periodicTimer); // يتوقف بعد 30 ثانية
  }, 2000);

  // ── تشغيل ──
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      setTimeout(startObserver, 200);
      setTimeout(fixHiddenMessages, 500);
    });
  } else {
    setTimeout(startObserver, 200);
    setTimeout(fixHiddenMessages, 500);
  }

  setTimeout(fixHiddenMessages, 1000);
  setTimeout(fixHiddenMessages, 2000);
  setTimeout(fixHiddenMessages, 3000);

})();

/**
 * self-profile-popup-patch.js
 * يُعدل زرَّي نافذة الملف الشخصي للمستخدم نفسه (showSelfListPopup):
 * - عرض الملف الشخصي
 * - تعديل الملف الشخصي
 * المطلوب: خلفية بيضاء + حدود سوداء مدرجة + أيقونات رمادية محايدة
 */
(function () {
  'use strict';
  if (window.__selfProfilePopupPatchApplied) return;
  window.__selfProfilePopupPatchApplied = true;

  var BTN_STYLE = [
    'background:#ffffff !important',
    'color:#1e293b !important',
    'border:1.5px solid rgba(0,0,0,0.18) !important',
    'border-radius:10px !important',
    'padding:9px 12px !important',
    'font-family:Almarai,sans-serif !important',
    'font-size:13px !important',
    'font-weight:800 !important',
    'cursor:pointer !important',
    'display:flex !important',
    'align-items:center !important',
    'gap:8px !important',
    'transition:all 0.2s !important',
    'width:100% !important',
    'box-shadow:none !important',
    'text-align:right !important'
  ].join(';');

  var ICON_COLOR = '#475569';

  function patchSelfPopupButtons() {
    var popup = document.getElementById('member-popup-overlay');
    if (!popup) return;

    // نبحث عن الأزرار التي تحتوي على نص "الملف الشخصي" أو "تعديل"
    var allBtns = popup.querySelectorAll('button');
    allBtns.forEach(function (btn) {
      var txt = (btn.textContent || '').trim();
      if (
        txt.indexOf('عرض الملف الشخصي') !== -1 ||
        txt.indexOf('تعديل الملف الشخصي') !== -1
      ) {
        // تطبيق التنسيق الجديد
        btn.setAttribute('style', BTN_STYLE);

        // تغيير لون الأيقونات
        btn.querySelectorAll('i, svg').forEach(function (icon) {
          icon.style.setProperty('color', ICON_COLOR, 'important');
        });

        // تأثير hover
        btn.addEventListener('mouseenter', function () {
          btn.style.setProperty('background', '#f8fafc', 'important');
          btn.style.setProperty('border-color', 'rgba(0,0,0,0.35)', 'important');
        });
        btn.addEventListener('mouseleave', function () {
          btn.style.setProperty('background', '#ffffff', 'important');
          btn.style.setProperty('border-color', 'rgba(0,0,0,0.18)', 'important');
        });

        // إزالة أي حاوية رمادية فوقية
        var parent = btn.parentElement;
        if (parent && parent !== popup) {
          parent.style.setProperty('background', 'transparent', 'important');
          parent.style.setProperty('background-color', 'transparent', 'important');
          parent.style.setProperty('box-shadow', 'none', 'important');
          parent.style.setProperty('border', 'none', 'important');
        }
      }
    });
  }

  // مراقبة DOM لاكتشاف فتح النافذة
  var observer = new MutationObserver(function (mutations) {
    mutations.forEach(function (mutation) {
      mutation.addedNodes.forEach(function (node) {
        if (node.nodeType === 1) {
          if (node.id === 'member-popup-overlay') {
            setTimeout(patchSelfPopupButtons, 60);
          }
          // في حال كان داخل عنصر آخر
          var inner = node.querySelector && node.querySelector('#member-popup-overlay');
          if (inner) {
            setTimeout(patchSelfPopupButtons, 60);
          }
        }
      });
    });
  });

  observer.observe(document.body, { childList: true, subtree: true });

  // اعتراض showSelfListPopup
  var _origShowSelfListPopup = window.showSelfListPopup;
  if (typeof _origShowSelfListPopup === 'function') {
    window.showSelfListPopup = function () {
      _origShowSelfListPopup.apply(this, arguments);
      setTimeout(patchSelfPopupButtons, 80);
      setTimeout(patchSelfPopupButtons, 200);
    };
  } else {
    // إذا لم تُعرَّف بعد، ننتظر
    setTimeout(function () {
      var orig = window.showSelfListPopup;
      if (typeof orig === 'function' && !orig.__selfPatched) {
        window.showSelfListPopup = function () {
          orig.apply(this, arguments);
          setTimeout(patchSelfPopupButtons, 80);
          setTimeout(patchSelfPopupButtons, 200);
        };
        window.showSelfListPopup.__selfPatched = true;
      }
    }, 1000);
  }

})();

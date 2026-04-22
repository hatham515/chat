// hide-notif-banner-patch.js v1
// يُخفي تنبيهات الإشعارات المزعجة (تغيير صورة / ذهب / هدايا / صداقة / إلخ)
// ويبقي فقط التنبيهات الإدارية المهمة

(function () {
  if (window.__hideNotifBannerPatch) return;
  window.__hideNotifBannerPatch = true;

  // ===== الكلمات الإدارية التي نسمح بها فقط =====
  var ALLOW_KEYWORDS = [
    // حظر / طرد / كتم
    'حظر', 'محظور', 'ban', 'banned',
    'طرد', 'kick', 'kicked',
    'كتم', 'mute', 'muted',
    'إيقاف', 'suspend',
    // ترقية / تخفيض
    'ترقية', 'promoted', 'تخفيض', 'demoted', 'رتبة',
    // تحذير
    'تحذير', 'إنذار',
    // رفع الكتم / الحظر
    'إلغاء الكتم', 'unmute', 'إلغاء الحظر', 'unban'
  ];

  function isAllowedNotif(text) {
    if (!text) return false;
    var lower = String(text).toLowerCase();
    for (var i = 0; i < ALLOW_KEYWORDS.length; i++) {
      if (lower.indexOf(ALLOW_KEYWORDS[i].toLowerCase()) !== -1) return true;
    }
    return false;
  }

  // ===== اعتراض showChatNotifBanner =====
  function patchNotifBanner() {
    // احفظ الدالة الأصلية
    var origFn = window.showChatNotifBanner;

    window.showChatNotifBanner = function (icon, color, title, body) {
      // إذا كان التنبيه إدارياً، اسمح به
      var combined = String(title || '') + ' ' + String(body || '');
      if (isAllowedNotif(combined)) {
        if (typeof origFn === 'function') {
          return origFn.apply(this, arguments);
        }
      }
      // غير ذلك: تجاهل التنبيه (لا تُظهره)
      return;
    };

    // علامة نجاح
    window.showChatNotifBanner.__patched = true;
    console.log('✅ hide-notif-banner-patch v1: تم تعطيل التنبيهات غير الإدارية');
  }

  // ===== اعتراض showNotifBanner (اسم بديل محتمل) =====
  function patchAltBanner() {
    var alts = ['showNotifBanner', 'showNotification', 'showBanner', 'showToast',
                'showAlert', 'notifBanner', 'chatNotif', 'chatAlert'];
    alts.forEach(function (fnName) {
      if (typeof window[fnName] === 'function' && !window[fnName].__patched) {
        var orig = window[fnName];
        window[fnName] = function (icon, color, title, body) {
          var combined = String(title || '') + ' ' + String(body || '');
          if (isAllowedNotif(combined)) {
            return orig.apply(this, arguments);
          }
          return;
        };
        window[fnName].__patched = true;
      }
    });
  }

  // ===== إخفاء أي banner موجود حالياً في DOM =====
  function hideExistingBanners() {
    var selectors = [
      '.chat-notif-banner',
      '.notif-banner',
      '.notification-banner',
      '.chat-toast',
      '.toast-notif',
      '[class*="notif-banner"]',
      '[class*="chat-notif"]',
      '[id*="notif-banner"]',
      '[id*="chat-notif"]'
    ];
    selectors.forEach(function (sel) {
      document.querySelectorAll(sel).forEach(function (el) {
        var text = el.textContent || '';
        if (!isAllowedNotif(text)) {
          el.style.setProperty('display', 'none', 'important');
          el.style.setProperty('opacity', '0', 'important');
          el.style.setProperty('visibility', 'hidden', 'important');
          el.style.setProperty('pointer-events', 'none', 'important');
        }
      });
    });
  }

  // ===== MutationObserver لإخفاء الـ banners عند ظهورها =====
  function watchBanners() {
    var observer = new MutationObserver(function (mutations) {
      mutations.forEach(function (mut) {
        mut.addedNodes.forEach(function (node) {
          if (!node || node.nodeType !== 1) return;

          // فحص العنصر نفسه
          var cls = (node.className || '') + ' ' + (node.id || '');
          if (cls.toLowerCase().indexOf('notif') !== -1 ||
              cls.toLowerCase().indexOf('banner') !== -1 ||
              cls.toLowerCase().indexOf('toast') !== -1) {
            var text = node.textContent || '';
            if (!isAllowedNotif(text)) {
              node.style.setProperty('display', 'none', 'important');
              node.style.setProperty('opacity', '0', 'important');
              node.style.setProperty('visibility', 'hidden', 'important');
            }
          }

          // فحص العناصر الداخلية
          if (node.querySelectorAll) {
            var inner = node.querySelectorAll(
              '.chat-notif-banner, .notif-banner, .notification-banner, .chat-toast, [class*="notif-banner"], [class*="chat-notif"]'
            );
            inner.forEach(function (el) {
              var text2 = el.textContent || '';
              if (!isAllowedNotif(text2)) {
                el.style.setProperty('display', 'none', 'important');
                el.style.setProperty('opacity', '0', 'important');
                el.style.setProperty('visibility', 'hidden', 'important');
              }
            });
          }
        });
      });
    });

    observer.observe(document.body, { childList: true, subtree: true });
  }

  // ===== CSS إضافي لإخفاء كل banner مزعج =====
  function injectHideBannerCSS() {
    var style = document.createElement('style');
    style.id = 'hide-notif-banner-css';
    // سنُخفي الـ banners عبر JS بناءً على النص،
    // لكن نضيف transition سريع للإخفاء
    style.textContent =
      '.chat-notif-banner[data-hidden-notif="1"],' +
      '.notif-banner[data-hidden-notif="1"],' +
      '[class*="notif-banner"][data-hidden-notif="1"],' +
      '[class*="chat-notif"][data-hidden-notif="1"] {' +
      '  display: none !important;' +
      '  opacity: 0 !important;' +
      '  visibility: hidden !important;' +
      '  pointer-events: none !important;' +
      '}';
    document.head.appendChild(style);
  }

  // ===== تهيئة =====
  function init() {
    injectHideBannerCSS();
    patchNotifBanner();
    patchAltBanner();
    hideExistingBanners();
    watchBanners();

    // محاولة ثانية بعد تحميل main.js
    setTimeout(function () {
      patchNotifBanner();
      patchAltBanner();
      hideExistingBanners();
    }, 500);

    setTimeout(function () {
      patchNotifBanner();
      patchAltBanner();
      hideExistingBanners();
    }, 2000);

    setTimeout(function () {
      patchNotifBanner();
      patchAltBanner();
    }, 5000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();

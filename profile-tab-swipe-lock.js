// ===== profile-tab-swipe-lock.js v4 =====
// يمنع انسحاب تبويبات الملف الشخصي يمين/يسار بشكل قاطع
// لا يُغلّف showMemberPopup — هذا دور avatar-popup-patch.js حصراً

(function () {
  if (window.__profileSwipeLockApplied) return;
  window.__profileSwipeLockApplied = true;

  // ===== الكلاسات والـ selectors المحتملة لتبويبات البروفايل =====
  var PROFILE_SELECTORS = [
    '#profile_modal',
    '#profile_content',
    '.profile_modal_in',
    '.profile_content',
    '#large_modal_content',
    '#small_modal_content',
    '[class*="profile-tab"]',
    '[class*="profile_tab"]',
    '[id*="profile-tab"]',
    '[id*="profile_tab"]',
    '.profile-tabs-wrapper',
    '.profile-tabs-container',
  ];

  // ===== قفل السحب الأفقي على عنصر =====
  function lockSwipeOnElement(el) {
    if (!el || el.__swipeLocked) return;
    el.__swipeLocked = true;

    var startX = 0;
    var startY = 0;
    var decidedDirection = null;

    el.addEventListener('touchstart', function (e) {
      if (e.touches.length !== 1) return;
      startX = e.touches[0].clientX;
      startY = e.touches[0].clientY;
      decidedDirection = null;
    }, { passive: true });

    el.addEventListener('touchmove', function (e) {
      if (e.touches.length !== 1) return;
      var dx = e.touches[0].clientX - startX;
      var dy = e.touches[0].clientY - startY;
      var absDx = Math.abs(dx);
      var absDy = Math.abs(dy);
      if (!decidedDirection && (absDx > 6 || absDy > 6)) {
        decidedDirection = absDx > absDy ? 'horizontal' : 'vertical';
      }
      if (decidedDirection === 'horizontal') {
        e.stopPropagation();
        e.preventDefault();
      }
    }, { passive: false });

    el.addEventListener('touchend', function () {
      decidedDirection = null;
    }, { passive: true });
  }

  // ===== تطبيق القفل على كل العناصر المطابقة =====
  function applyLockToAll() {
    PROFILE_SELECTORS.forEach(function (sel) {
      try {
        document.querySelectorAll(sel).forEach(function (el) {
          lockSwipeOnElement(el);
        });
      } catch (e) {}
    });
  }

  // ===== MutationObserver يرصد فتح مودال البروفايل =====
  var observer = new MutationObserver(function (mutations) {
    var shouldScan = false;
    mutations.forEach(function (m) {
      if (m.type === 'attributes' && m.attributeName === 'style') {
        var t = m.target;
        if (t && (
          t.id === 'profile_modal' ||
          t.id === 'large_modal' ||
          t.id === 'small_modal' ||
          (t.className && t.className.toString().includes('profile'))
        )) {
          if (t.style.display !== 'none') shouldScan = true;
        }
      }
      if (m.addedNodes.length) {
        m.addedNodes.forEach(function (node) {
          if (!node || node.nodeType !== 1) return;
          var id = node.id || '';
          var cls = (node.className || '').toString();
          if (
            id.includes('profile') || cls.includes('profile') ||
            id === 'large_modal_content' || id === 'small_modal_content'
          ) {
            shouldScan = true;
          }
        });
      }
    });
    if (shouldScan) {
      setTimeout(applyLockToAll, 30);
      setTimeout(applyLockToAll, 150);
      setTimeout(applyLockToAll, 400);
    }
  });

  observer.observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['style', 'class'],
  });

  // مسح أولي
  setTimeout(applyLockToAll, 300);
  setTimeout(applyLockToAll, 1000);

  // ===== تغليف دوال فتح البروفايل لقفل السحب فقط =====
  // ملاحظة مهمة: لا نُغلّف showMemberPopup هنا أبداً
  // avatar-popup-patch.js هو المسؤول الوحيد عن sanitization + غلاف showMemberPopup
  var SAFE_FUNCS = [
    'showMemberProfile',
    'showSelfProfile',
    'openProfileModal',
    'showProfileModal',
  ];

  function patchSafeFunc(name) {
    var fn = window[name];
    if (typeof fn !== 'function' || fn.__swipeLockOnly) return;
    window[name] = function () {
      try { fn.apply(this, arguments); } catch(e) {}
      setTimeout(applyLockToAll, 50);
      setTimeout(applyLockToAll, 200);
      setTimeout(applyLockToAll, 500);
    };
    window[name].__swipeLockOnly = true;
  }

  function patchAll() {
    SAFE_FUNCS.forEach(patchSafeFunc);
  }

  patchAll();
  setTimeout(patchAll, 500);
  setTimeout(patchAll, 1500);

  console.log('✅ profile-tab-swipe-lock v4 loaded (swipe-only, no showMemberPopup wrap)');
})();

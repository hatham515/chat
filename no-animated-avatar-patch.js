/**
 * no-animated-avatar-patch.js v2
 * ================================
 * ممنوع الصور المتحركة (GIF) للأفاتار والغلاف - للجميع ماعدا المالك 👑
 *
 * الآلية:
 *  1. يكتشف أي صورة GIF في الأفاتار أو الغلاف
 *  2. يجمّد الإطار الأول عبر Canvas
 *  3. إذا فشل Canvas (CORS) → يخفي الأنيميشن بطبقة snapshot
 *  4. المالك مستثنى دائماً ✅ (حتى لو لم يُعرَف من DOM)
 *
 * إصلاح v2:
 *  - صورة الهيدر (#user-avatar-sm) تُعفى دائماً إذا كان المستخدم الحالي مالكاً
 *  - أي img بدون data-user-id → نقارن الـ src مع avatarUrl المالك مباشرة
 *  - لا نعتمد فقط على data-user-id لأنه قد يكون غائباً
 */
(function () {
  'use strict';
  if (window.__noAnimatedAvatarPatch) return;
  window.__noAnimatedAvatarPatch = true;

  // ===== فحص المالك فقط (ليس الأدمن أو السوبر) =====
  function isOwnerUser(userObj) {
    if (!userObj) return false;
    if (userObj.isOwner === true) return true;
    var role = String(userObj.role || userObj.userRole || userObj.type || '').toLowerCase().trim();
    return role === 'مالك' || role === 'owner' || role === '1' || Number(userObj.role) === 1;
  }

  function getCurrentUser() {
    try { if (typeof currentUser !== 'undefined' && currentUser) return currentUser; } catch (e) {}
    return window.currentUser || window.myUser || window.me || null;
  }

  // ===== فحص إذا الـ src هي صورة المالك الحالي =====
  function isSrcOwner(src) {
    if (!src) return false;
    var cu = getCurrentUser();
    if (!cu) return false;
    if (!isOwnerUser(cu)) return false;
    // نقارن الرابط الأساسي بدون query string
    var cleanSrc = src.split('?')[0];
    var urls = [
      cu.avatarUrl, cu.avatar, cu.profilePic,
      cu.photo, cu.photoURL, cu.imageUrl
    ].filter(Boolean);
    return urls.some(function (u) {
      return u && u.split('?')[0] === cleanSrc;
    });
  }

  // ===== فحص إذا الرابط GIF =====
  function isGifUrl(url) {
    if (!url || typeof url !== 'string') return false;
    if (url.startsWith('data:image/gif')) return true;
    var clean = url.split('?')[0].split('#')[0].toLowerCase();
    return clean.endsWith('.gif');
  }

  // ===== كاش لتجنب إعادة المعالجة =====
  var frozenCache = {};  // src → dataUrl (نجح Canvas)
  var failedCache = {};  // src → true (فشل Canvas)

  // ===== تجميد GIF عبر Canvas (الإطار الأول) =====
  function freezeGif(src, onSuccess, onFail) {
    if (frozenCache[src]) { onSuccess(frozenCache[src]); return; }
    if (failedCache[src]) { onFail(); return; }

    var tempImg = new Image();
    tempImg.crossOrigin = 'anonymous';

    tempImg.onload = function () {
      try {
        var canvas = document.createElement('canvas');
        canvas.width  = tempImg.naturalWidth  || 100;
        canvas.height = tempImg.naturalHeight || 100;
        var ctx = canvas.getContext('2d');
        ctx.drawImage(tempImg, 0, 0);
        var dataUrl = canvas.toDataURL('image/png');
        if (dataUrl && dataUrl.length > 100) {
          frozenCache[src] = dataUrl;
          onSuccess(dataUrl);
        } else {
          failedCache[src] = true;
          onFail();
        }
      } catch (e) {
        failedCache[src] = true;
        onFail();
      }
    };

    tempImg.onerror = function () {
      failedCache[src] = true;
      onFail();
    };

    var sep = src.indexOf('?') !== -1 ? '&' : '?';
    tempImg.src = src + sep + '_noanim=' + Date.now();
  }

  // ===== معرفة userId من عنصر DOM =====
  function getUserIdFromEl(el) {
    var cur = el;
    for (var i = 0; i < 8; i++) {
      if (!cur) break;
      var uid = cur.getAttribute('data-user-id') ||
                cur.getAttribute('data-uid')      ||
                cur.getAttribute('data-id')       ||
                cur.getAttribute('data-member-id');
      if (uid) return String(uid);
      cur = cur.parentElement;
    }
    return null;
  }

  // ===== فحص إذا المستخدم مالك من خلال ID =====
  function isOwnerById(userId) {
    if (!userId) return false;
    var cu = getCurrentUser();
    if (cu && String(cu.id) === userId) return isOwnerUser(cu);
    try {
      if (typeof members !== 'undefined' && Array.isArray(members)) {
        var m = members.find(function (x) { return String(x.id) === userId; });
        if (m) return isOwnerUser(m);
      }
    } catch (e) {}
    return false;
  }

  // ===== الفحص الشامل: هل هذه الصورة تخص المالك؟ =====
  function isOwnerImg(img) {
    // 1) هيدر دائماً → إذا المستخدم الحالي مالك فهي صورته
    if (img.id === 'user-avatar-sm' ||
        (img.closest && (img.closest('#chat_head') || img.closest('#user-avatar-sm')))) {
      var cu = getCurrentUser();
      return cu ? isOwnerUser(cu) : false;
    }

    // 2) من خلال data-user-id
    var userId = getUserIdFromEl(img);
    if (userId) return isOwnerById(userId);

    // 3) مقارنة الـ src مباشرة مع avatarUrl المالك
    var src = img.getAttribute('src') || img.src || '';
    return isSrcOwner(src);
  }

  // ===== معالجة عنصر img =====
  function processImg(img) {
    if (!img || !(img instanceof HTMLImageElement)) return;
    if (img.__noanim) return;

    var src = img.getAttribute('src') || img.src || '';
    if (!isGifUrl(src)) {
      img.__noanim = true;
      return;
    }

    // ✅ استثناء المالك بكل الطرق الممكنة
    if (isOwnerImg(img)) {
      img.__noanim = 'owner';
      return;
    }

    img.__noanim = true;

    freezeGif(src,
      function (dataUrl) {
        if (img.getAttribute('src') === src || img.src === src ||
            (img.src && img.src.indexOf(src.split('?')[0]) !== -1)) {
          img.src = dataUrl;
        }
      },
      function () {
        blockAnimWithOverlay(img);
      }
    );
  }

  // ===== Fallback: طبقة snapshot تمنع الحركة =====
  function blockAnimWithOverlay(img) {
    if (img.__overlayAdded) return;
    img.__overlayAdded = true;
    var parent = img.parentNode;
    if (!parent) return;
    var pos = window.getComputedStyle(parent).position;
    if (pos === 'static') parent.style.position = 'relative';

    var overlay = document.createElement('div');
    overlay.style.cssText = [
      'position:absolute',
      'inset:0',
      'z-index:99',
      'background:transparent',
      'pointer-events:none',
    ].join(';');

    try {
      var c = document.createElement('canvas');
      c.width  = img.naturalWidth  || img.offsetWidth  || 80;
      c.height = img.naturalHeight || img.offsetHeight || 80;
      c.getContext('2d').drawImage(img, 0, 0);
      var snap = c.toDataURL('image/png');
      if (snap && snap.length > 100) {
        overlay.style.background = 'url(' + snap + ') center/cover no-repeat';
      }
    } catch (e) {}

    parent.appendChild(overlay);
  }

  // ===== معالجة عنصر غلاف (background-image) =====
  function processBgEl(el) {
    if (!el || el.__noanimbg) return;

    var style = '';
    try { style = window.getComputedStyle(el).backgroundImage; } catch (e) { return; }
    var match = style.match(/url\(["']?([^"')]+)["']?\)/i);
    if (!match) return;

    var url = match[1];
    if (!isGifUrl(url)) { el.__noanimbg = true; return; }

    // استثناء المالك
    var userId = getUserIdFromEl(el);
    if (userId && isOwnerById(userId)) { el.__noanimbg = 'owner'; return; }
    if (isSrcOwner(url)) { el.__noanimbg = 'owner'; return; }

    el.__noanimbg = true;

    if (frozenCache[url]) {
      el.style.backgroundImage = 'url(' + frozenCache[url] + ')';
      return;
    }

    freezeGif(url,
      function (dataUrl) {
        el.style.backgroundImage = 'url(' + dataUrl + ')';
      },
      function () {
        el.style.backgroundImage = 'none';
        el.style.background = 'linear-gradient(135deg,#e2e8f0,#cbd5e1)';
      }
    );
  }

  // ===== المسح الشامل =====
  var _scanRunning = false;

  function scanAll() {
    if (_scanRunning) return;
    _scanRunning = true;

    var imgSelectors = [
      '#members-list img',
      '#vip-members-list img',
      '#friends-sidebar-list img',
      '#search-results-list img',
      '#messages-container img',
      '#private_content img',
      '#profile_content img',
      '#large_modal_content img',
      '#small_modal_content img',
      '.member-item img',
      '.msg-avatar img',
      '[class*="avatar"] img',
      '[class*="member"] img',
      '#user-avatar-sm img',
    ];

    imgSelectors.forEach(function (sel) {
      try {
        document.querySelectorAll(sel).forEach(processImg);
      } catch (e) {}
    });

    var bgSelectors = [
      '[class*="cover"]',
      '[class*="profile-bg"]',
      '[class*="user-cover"]',
      '[class*="member-cover"]',
      '[class*="profile-cover"]',
      '[class*="bg-cover"]',
      '#profile_content [style*="background"]',
      '#large_modal_content [style*="background"]',
      '#small_modal_content [style*="background"]',
    ];

    bgSelectors.forEach(function (sel) {
      try {
        document.querySelectorAll(sel).forEach(function (el) {
          if (!el.__noanimbg) processBgEl(el);
        });
      } catch (e) {}
    });

    _scanRunning = false;
  }

  // ===== مراقبة التغييرات الديناميكية =====
  function startWatching() {
    scanAll();

    var observer = new MutationObserver(function () {
      clearTimeout(window.__noanim_debounce);
      window.__noanim_debounce = setTimeout(scanAll, 200);
    });

    var watchIds = [
      'members-list', 'vip-members-list', 'friends-sidebar-list',
      'messages-container', 'search-results-list', 'private_content',
      'profile_content', 'large_modal_content', 'small_modal_content',
      'chat-app'
    ];

    watchIds.forEach(function (id) {
      var el = document.getElementById(id);
      if (el) {
        observer.observe(el, {
          childList: true,
          subtree: true,
          attributes: true,
          attributeFilter: ['src', 'style']
        });
      }
    });

    setInterval(scanAll, 4000);

    console.log('✅ no-animated-avatar-patch v2: المالك 👑 محمي دائماً - الجميع يُجمَّد');
  }

  // ===== بدء التشغيل =====
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(startWatching, 1200); });
  } else {
    setTimeout(startWatching, 1200);
  }

})();

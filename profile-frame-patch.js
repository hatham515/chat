/**
 * profile-frame-patch.js v13
 * يُظهر إطار المستخدم في ملفه الشخصي
 *
 * إصلاح v13:
 *  - StoreFrames.getActive() لا يُستدعى أبداً إلا إذا كان uid == currentUser.id
 *  - يمنع إطار المستخدم الحالي من الظهور على ملفات الآخرين
 */
(function () {
  'use strict';
  if (window.__profileFramePatchV13) return;
  window.__profileFramePatchV13 = true;
  window.__profileFramePatchV12 = true; // أوقف النسخة القديمة

  // ===== جلب URL الإطار من كل المصادر =====
  function getFrameUrl(frameId) {
    if (!frameId) return null;
    var fid = String(frameId);

    if (window.framesCache && window.framesCache[fid]) return window.framesCache[fid];

    if (window.FramesSystem) {
      var list = window.FramesSystem.getList ? window.FramesSystem.getList() : [];
      if (Array.isArray(list)) {
        var f = list.find(function(x) { return String(x.id) === fid; });
        if (f) return f.url || f.src || f.image || null;
      }
    }

    if (window.framesData && Array.isArray(window.framesData)) {
      var fd = window.framesData.find(function(x) { return String(x.id) === fid; });
      if (fd) return fd.url || fd.src || fd.image || null;
    }

    if (window.StoreFrames && window.StoreFrames.getById) {
      var sf = window.StoreFrames.getById(fid);
      if (sf) return sf.url || sf.src || sf.image || null;
    }

    return null;
  }

  // ===== جلب frameId من كائن مستخدم =====
  function getFrameIdFromUser(user) {
    if (!user) return null;
    return user.frame || user.activeFrame || user.frameId ||
           user.active_frame || user.userFrame || null;
  }

  // ===== جلب بيانات مستخدم من كل المصادر =====
  function getUserDataById(userId) {
    if (!userId) return null;
    var uid = String(userId);

    // قوائم الأعضاء أولاً (ليس currentUser)
    var lists = [window.membersData, window.members, window.allMembers, window.onlineMembers, window.chatMembers];
    for (var i = 0; i < lists.length; i++) {
      var list = lists[i];
      if (!list) continue;
      var arr = Array.isArray(list) ? list : (typeof list === 'object' ? Object.values(list) : []);
      for (var j = 0; j < arr.length; j++) {
        if (arr[j] && String(arr[j].id) === uid) return arr[j];
      }
    }

    // كاشات المستخدمين
    var caches = [window.usersCache, window.userCache, window.profileCache, window.membersCache];
    for (var ci = 0; ci < caches.length; ci++) {
      var cache = caches[ci];
      if (cache && cache[uid]) return cache[uid];
    }

    // currentUser - آخر خيار وفقط إذا uid يطابق
    try {
      var cu = (typeof currentUser !== 'undefined' && currentUser) ? currentUser : (window.currentUser || null);
      if (cu && cu.id && String(cu.id) === uid) return cu;
    } catch(e) {}

    return null;
  }

  // ===== جلب frameId من كل المصادر بالترتيب =====
  function resolveFrameIdForUser(userId) {
    if (!userId) return null;
    var uid = String(userId);

    // 1) window.userFrames - المصدر الأكثر موثوقية
    if (window.userFrames && window.userFrames[uid]) return window.userFrames[uid];

    // 2) بيانات المستخدم من القوائم
    var userData = getUserDataById(uid);
    if (userData) {
      var fid = getFrameIdFromUser(userData);
      if (fid) return fid;
    }

    // 3) ✅ StoreFrames - فقط وفقط إذا uid == currentUser.id
    // ❌ لا تُعطِ إطار currentUser لأي uid آخر أبداً
    try {
      var cu = (typeof currentUser !== 'undefined' && currentUser) ? currentUser : (window.currentUser || null);
      if (cu && cu.id && String(cu.id) === uid) {
        var active = window.StoreFrames && window.StoreFrames.getActive ? window.StoreFrames.getActive() : null;
        if (active) return active;
        if (cu.frame) return cu.frame;
      }
    } catch(e) {}

    return null;
  }

  // ===== جلب userId من DOM الملف الشخصي =====
  function getUserIdFromDOM() {
    var containers = [
      document.getElementById('profile_content'),
      document.getElementById('profile_modal'),
      document.getElementById('large_modal_content'),
      document.getElementById('small_modal_content'),
      document.querySelector('.profile_modal_in'),
      document.querySelector('.large_modal_in'),
    ];

    var uidAttrs = ['data-user-id', 'data-uid', 'data-id', 'data-member-id', 'data-userid'];

    for (var i = 0; i < containers.length; i++) {
      var c = containers[i];
      if (!c || c.style.display === 'none') continue;

      for (var a = 0; a < uidAttrs.length; a++) {
        var val = c.getAttribute(uidAttrs[a]);
        if (val) return val;
      }

      for (var a2 = 0; a2 < uidAttrs.length; a2++) {
        var el = c.querySelector('[' + uidAttrs[a2] + ']');
        if (el) {
          var v = el.getAttribute(uidAttrs[a2]);
          if (v) return v;
        }
      }
    }
    return null;
  }

  // ===== جلب frameId من DOM مباشرة =====
  function getFrameIdFromDOM() {
    var containers = [
      document.getElementById('profile_content'),
      document.getElementById('large_modal_content'),
      document.getElementById('small_modal_content'),
      document.querySelector('.profile_modal_in'),
    ];

    var frameAttrs = ['data-frame', 'data-frame-id', 'data-active-frame', 'data-userframe'];

    for (var i = 0; i < containers.length; i++) {
      var c = containers[i];
      if (!c || c.style.display === 'none') continue;

      for (var a = 0; a < frameAttrs.length; a++) {
        var val = c.getAttribute(frameAttrs[a]);
        if (val) return val;

        var el = c.querySelector('[' + frameAttrs[a] + ']');
        if (el) {
          var v = el.getAttribute(frameAttrs[a]);
          if (v) return v;
        }
      }
    }
    return null;
  }

  // ===== الحل الشامل: جلب frameUrl للملف الشخصي المفتوح =====
  function resolveFrameUrlForOpenProfile(forcedUser) {
    // 1) المستخدم المُمرَّر مباشرة
    if (forcedUser) {
      var fid = getFrameIdFromUser(forcedUser);
      if (!fid && forcedUser.id) fid = resolveFrameIdForUser(String(forcedUser.id));
      if (fid) {
        var url = getFrameUrl(fid);
        if (url) return url;
      }
    }

    // 2) frameId من DOM
    var frameIdFromDOM = getFrameIdFromDOM();
    if (frameIdFromDOM) {
      var url2 = getFrameUrl(frameIdFromDOM);
      if (url2) return url2;
    }

    // 3) __viewingProfileUserId - المصدر الأكثر دقة عند فتح ملف أي مستخدم
    // يُحدَّث من friend-status-patch وmain.js عند فتح أي ملف شخصي
    if (window.__viewingProfileUserId) {
      var fid_vp = resolveFrameIdForUser(String(window.__viewingProfileUserId));
      if (fid_vp) {
        var url_vp = getFrameUrl(fid_vp);
        if (url_vp) return url_vp;
      }
      // ✅ إذا وجدنا viewingProfileUserId لكن ليس له إطار → أوقف هنا
      return null;
    }

    // 4) userId من DOM → البحث في كل المصادر
    var userId = getUserIdFromDOM();
    if (userId) {
      var fid3 = resolveFrameIdForUser(userId);
      if (fid3) {
        var url3 = getFrameUrl(fid3);
        if (url3) return url3;
      }
      // ✅ إذا وجدنا userId لكن ليس له إطار → أوقف هنا، لا ترجع إطار أحد آخر
      return null;
    }

    // 5) __lastOpenedProfileUserId
    if (window.__lastOpenedProfileUserId) {
      var fid4 = resolveFrameIdForUser(window.__lastOpenedProfileUserId);
      if (fid4) {
        var url4 = getFrameUrl(fid4);
        if (url4) return url4;
      }
      // ✅ إذا وجدنا lastOpenedProfileUserId لكن ليس له إطار → أوقف
      return null;
    }

    return null;
  }

  // ===== إزالة الإطارات القديمة =====
  function clearOldFrames() {
    document.querySelectorAll('.profile-frame-overlay-v12').forEach(function(el) { el.remove(); });
  }

  // ===== تطبيق الإطار على أفاتار الملف الشخصي =====
  function applyFrameToProfileAvatar(forcedUser, retryCount) {
    retryCount = retryCount || 0;

    var frameUrl = resolveFrameUrlForOpenProfile(forcedUser);

    if (!frameUrl) {
      clearOldFrames();
      if (retryCount < 3) {
        setTimeout(function() { applyFrameToProfileAvatar(forcedUser, retryCount + 1); }, 400);
      }
      return;
    }

    // فحص: هل الإطار موجود مسبقاً بنفس الـ src؟
    var existing = document.querySelector('.profile-frame-overlay-v12');
    if (existing && existing.src === frameUrl) return;

    // البحث عن أفاتار الملف الشخصي
    var selectors = [
      '#profile_content .profile-avatar',
      '#profile_content .profile_avatar',
      '#profile_content .big-avatar',
      '#profile_content .large-avatar',
      '#profile_content .cover-avatar',
      '#profile_content .myinfo-avatar',
      '#profile_content .user-profile-avatar',
      '#profile_content img.avatar',
      '#profile_content .profile-img',
      '#profile_content [class*="avatar"]:not(#user-avatar-sm)',
      '#profile_content img[class*="avatar"]',
      '.profile_modal_in .profile-avatar',
      '.profile_modal_in .profile_avatar',
      '.profile_modal_in [class*="avatar"]:not(#user-avatar-sm)',
      '.profile_modal_in img[class*="avatar"]',
    ];

    var avatarEl = null;
    for (var i = 0; i < selectors.length; i++) {
      try {
        var els = document.querySelectorAll(selectors[i]);
        for (var j = 0; j < els.length; j++) {
          var el = els[j];
          if (el.id === 'user-avatar-sm') continue;
          if (el.closest && el.closest('#chat_head')) continue;
          // لا تضع إطار على أفاتارات قسم الأصدقاء في الملف الشخصي
          if (el.closest && el.closest('#friends-content')) continue;
          var rect = el.getBoundingClientRect();
          if (rect.width > 0 || el.offsetWidth > 0) {
            avatarEl = el;
            break;
          }
        }
        if (avatarEl) break;
      } catch(e) {}
    }

    if (!avatarEl) {
      if (retryCount < 5) {
        setTimeout(function() { applyFrameToProfileAvatar(forcedUser, retryCount + 1); }, 300);
      }
      return;
    }

    clearOldFrames();

    var rect2   = avatarEl.getBoundingClientRect();
    var avSize  = Math.max(rect2.width, rect2.height, avatarEl.offsetWidth, avatarEl.offsetHeight, 80);
    var framePx = Math.round(avSize * 1.45);

    var parent = avatarEl.parentNode;
    if (!parent) return;

    var parentPos = window.getComputedStyle(parent).position;
    if (parentPos === 'static') parent.style.position = 'relative';
    parent.style.overflow = 'visible';

    var offsetLeft = avatarEl.offsetLeft + (avatarEl.offsetWidth  / 2);
    var offsetTop  = avatarEl.offsetTop  + (avatarEl.offsetHeight / 2) - 6;

    var frameImg = document.createElement('img');
    frameImg.className = 'profile-frame-overlay-v12';
    frameImg.src = frameUrl;
    frameImg.style.cssText = [
      'position:absolute',
      'left:'      + offsetLeft + 'px',
      'top:'       + offsetTop  + 'px',
      'transform:translate(-50%,-50%)',
      'width:'     + framePx + 'px',
      'height:'    + framePx + 'px',
      'object-fit:contain',
      'pointer-events:none',
      'z-index:15',
      'display:block',
      'border-radius:0',
    ].join(';');

    frameImg.onerror = function() {
      frameImg.remove();
    };
    parent.appendChild(frameImg);

    console.log('✅ profile-frame-patch v13: إطار مطبق -', frameUrl);
  }

  // ===== اعتراض دوال فتح الملف الشخصي =====
  function interceptProfileFunctions() {
    var fnNames = [
      'showMemberPopup', 'showMemberProfile', 'showProfileModal',
      'openProfileModal', 'showSelfProfile', 'showSelfProfilePopup',
      'showMyProfile', 'openMyProfile', 'viewProfile', 'openProfile'
    ];

    fnNames.forEach(function(fnName) {
      var original = window[fnName];
      if (typeof original !== 'function') return;
      if (original.__profileFrameV13Patched) return;

      window[fnName] = function() {
        var rawArg = arguments[0] || null;
        if (rawArg) {
          if (typeof rawArg === 'object' && rawArg.id) {
            // ✅ حدّد كلا المتغيرين دفعة واحدة بدقة
            window.__viewingProfileUserId    = String(rawArg.id);
            window.__lastOpenedProfileUserId = String(rawArg.id);
          } else if (typeof rawArg === 'string' || typeof rawArg === 'number') {
            window.__viewingProfileUserId    = String(rawArg);
            window.__lastOpenedProfileUserId = String(rawArg);
          }
        }

        clearOldFrames();

        var result = original.apply(this, arguments);

        var userObj = null;
        if (rawArg) {
          if (typeof rawArg === 'object' && rawArg.id) {
            userObj = rawArg;
          } else if (typeof rawArg === 'string' || typeof rawArg === 'number') {
            userObj = getUserDataById(String(rawArg)) || { id: String(rawArg) };
          }
        }

        setTimeout(function() { applyFrameToProfileAvatar(userObj, 0); }, 300);

        return result;
      };
      window[fnName].__profileFrameV13Patched = true;
    });
  }

  // ===== مراقب تغيير style الـ profile_modal =====
  function watchProfileModal() {
    var modalIds = ['profile_modal', 'large_modal', 'small_modal'];

    modalIds.forEach(function(modalId) {
      var el = document.getElementById(modalId);
      if (!el) return;

      var wasHidden = (el.style.display === 'none' || el.style.visibility === 'hidden');
      var applyTimer = null;

      new MutationObserver(function(mutations) {
        mutations.forEach(function(m) {
          if (m.type !== 'attributes') return;

          var isNowVisible = el.style.display !== 'none' && el.style.visibility !== 'hidden';

          if (isNowVisible && wasHidden) {
            wasHidden = false;
            if (applyTimer) clearTimeout(applyTimer);
            applyTimer = setTimeout(function() {
              applyFrameToProfileAvatar(null, 0);
            }, 300);
          } else if (!isNowVisible) {
            wasHidden = true;
            if (applyTimer) clearTimeout(applyTimer);
            clearOldFrames();
          }
        });
      }).observe(el, { attributes: true, attributeFilter: ['style', 'class'] });
    });
  }

  // ===== مراقب تغيير محتوى profile_content =====
  function watchProfileContent() {
    var profileContent = document.getElementById('profile_content');
    if (!profileContent) return;

    var contentTimer = null;

    new MutationObserver(function(mutations) {
      var hasNodes = mutations.some(function(m) { return m.addedNodes.length > 0; });
      if (!hasNodes) return;

      if (contentTimer) clearTimeout(contentTimer);

      contentTimer = setTimeout(function() {
        applyFrameToProfileAvatar(null, 0);
      }, 250);
    }).observe(profileContent, { childList: true, subtree: false });
  }

  // ===== تهيئة =====
  function init() {
    interceptProfileFunctions();
    watchProfileModal();
    watchProfileContent();
    console.log('✅ profile-frame-patch v13: جاهز - إطار currentUser لا يظهر على الآخرين');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    setTimeout(init, 400);
  }

  setTimeout(function() { interceptProfileFunctions(); }, 1500);
  setTimeout(function() { interceptProfileFunctions(); }, 3500);

})();

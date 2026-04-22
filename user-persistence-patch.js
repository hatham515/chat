/**
 * user-persistence-patch.js v6
 * ==============================
 * حفظ واستعادة بيانات المستخدم مع عزل كامل لكل حساب بـ UID
 *
 * ✅ الإصلاح الجوهري في v6:
 * - ★ الإطار لا يُطبَّق من هنا أبداً → يُدار بالكامل من StoreFrames (مُعزول بـ uid)
 * - ★ frame/frameId/frameUrl/selectedFrame تُحفظ ولكن لا تُستعاد في currentUser
 *   (لأن استعادتها تُسبب ظهور الإطار للمستخدم الجديد بدون شراء)
 * - كل حساب له مفتاح تخزين منفصل بـ UID
 * - عند تغيير الحساب → تُمسح الإعدادات البصرية القديمة أولاً
 * - الخط الافتراضي (Noto Naskh Arabic) يُطبَّق على الحسابات الجديدة
 */
(function () {
  'use strict';
  if (window.__userPersistencePatch) return;
  window.__userPersistencePatch = true;

  var STORAGE_PREFIX = 'upd_v2_';
  var DEFAULT_FONT = '"Noto Naskh Arabic", "Noto Naskh Arabic UI", Cairo, Almarai, sans-serif';

  // ===== كل الخصائص المراد حفظها =====
  var USER_PROPS = [
    'name', 'username', 'displayName', 'gender', 'age', 'country', 'city',
    'avatarUrl', 'avatar', 'profilePic', 'photo', 'image',
    'coverUrl', 'cover', 'coverPhoto', 'coverImage',
    // الإطار يُحفظ فقط (لا يُستعاد في currentUser)
    'frameId', 'frame', 'frameUrl', 'selectedFrame',
    'bio', 'about', 'description', 'status',
    'nameColor', 'nameColorHex', 'nameColorGradient',
    'nameFont', 'nameFontFamily',
    'nameSparkle', 'nameGlitter', 'nameEffect', 'nameAnimation',
    'nameShadow', 'nameShadowColor', 'nameShadowStyle',
    'nameShadowStrength', 'nameShadowThickness', 'nameShadowBlur',
    'nameOutline', 'nameOutlineColor', 'nameOutlineWidth',
    'nameGlow', 'nameGlowColor',
    'nameBold', 'nameItalic', 'nameUnderline',
    'msgColor', 'messageColor', 'chatColor', 'textColor',
    'msgFont', 'messageFont', 'chatFont',
    'msgShadow', 'msgShadowColor', 'msgShadowStyle',
    'msgShadowStrength', 'msgShadowThickness',
    'msgBold', 'msgItalic', 'msgSize', 'fontSize',
    'bubbleColor', 'bubbleStyle', 'bubbleTheme',
    'bubbleBg', 'bubbleBgColor', 'bubbleBorder',
    'bubbleOpacity', 'bubbleRadius',
    'userStatus', 'statusText', 'statusEmoji',
    'vip', 'vipLevel', 'vipType',
    'badge', 'badgeUrl', 'badgeType',
    'role', 'rank', 'level',
    'theme', 'darkMode', 'language',
    'fontsize', 'fontScale',
    'points', 'coins', 'gems', 'gifts',
    'profileBgColor',
    'songUrl', 'songName'
  ];

  // ★ v6: الخصائص المحظور تطبيقها على currentUser (تُسرّب الإطار)
  var FRAME_PROPS = ['frameId', 'frame', 'frameUrl', 'selectedFrame'];

  // خصائص الخط والألوان (تحتاج مسح عند تغيير الحساب)
  var STYLE_PROPS = [
    'nameColor', 'nameColorHex', 'nameColorGradient',
    'nameFont', 'nameFontFamily',
    'nameSparkle', 'nameGlitter', 'nameEffect', 'nameAnimation',
    'nameShadow', 'nameShadowColor', 'nameShadowStyle',
    'nameShadowStrength', 'nameShadowThickness', 'nameShadowBlur',
    'nameOutline', 'nameOutlineColor', 'nameOutlineWidth',
    'nameGlow', 'nameGlowColor',
    'nameBold', 'nameItalic', 'nameUnderline',
    'msgColor', 'messageColor', 'chatColor', 'textColor',
    'msgFont', 'messageFont', 'chatFont',
    'msgShadow', 'msgShadowColor', 'msgShadowStyle',
    'msgShadowStrength', 'msgShadowThickness',
    'bubbleColor', 'bubbleStyle', 'bubbleTheme',
    'bubbleBg', 'bubbleBgColor', 'bubbleBorder',
    'profileBgColor', 'songUrl', 'songName',
    // ★ v6: الإطار يُمسح أيضاً عند تغيير الحساب
    'frameId', 'frame', 'frameUrl', 'selectedFrame'
  ];

  function isGuest(cu) {
    if (!cu) return true;
    if (cu.isGuest === true) return true;
    if (String(cu.type  || '').toLowerCase() === 'guest') return true;
    if (String(cu.role  || '').toLowerCase() === 'guest') return true;
    if (String(cu.group || '').toLowerCase() === 'guest') return true;
    return false;
  }

  function getUser() {
    try {
      if (typeof currentUser !== 'undefined' && currentUser && currentUser.id) return currentUser;
    } catch (e) {}
    var srcs = [window.currentUser, window.myUser, window.me, window.loggedUser, window.user, window.userData];
    for (var i = 0; i < srcs.length; i++) {
      if (srcs[i] && typeof srcs[i] === 'object' && (srcs[i].id || srcs[i].uid)) return srcs[i];
    }
    return null;
  }

  function getUserId(cu) {
    if (!cu) return null;
    return String(cu.id || cu.uid || cu.userId || '');
  }

  var _currentActiveUid = null;

  function clearStylePropsFromUser(cu) {
    if (!cu) return;
    STYLE_PROPS.forEach(function (p) {
      delete cu[p];
      cu[p] = undefined;
    });
  }

  function clearOldStylesFromDOM() {
    document.querySelectorAll('.username, .glitter-text, .glitter-name, .name-effect-text, .member-name').forEach(function (el) {
      el.style.removeProperty('color');
      el.style.setProperty('font-family', DEFAULT_FONT, 'important');
    });
    document.querySelectorAll('.msg-text').forEach(function (el) {
      el.style.removeProperty('color');
      el.style.removeProperty('font-family');
    });
    // ★ v6: مسح الإطارات من DOM عند تبديل الحساب
    document.querySelectorAll('.chat-frame-overlay').forEach(function (el) {
      el.remove();
    });
    console.log('🧹 user-persistence v6: تم مسح الأنماط والإطارات القديمة من DOM');
  }

  async function saveUserProfile() {
    var cu = getUser();
    if (!cu) return;
    if (isGuest(cu)) return;
    var uid = getUserId(cu);
    if (!uid) return;

    var data = { _v: 2, _t: Date.now(), _uid: uid };
    USER_PROPS.forEach(function (p) {
      var val = cu[p];
      if (val !== undefined && val !== null && val !== '') {
        data[p] = val;
      }
    });

    // ★ v6: لا نحفظ frame من currentUser مباشرة
    // الإطار يُحفظ ويُدار بواسطة StoreFrames فقط
    FRAME_PROPS.forEach(function(p) { delete data[p]; });
    // ★ v7: لا نحفظ الرتبة في التخزين (تُعيَّن من main.js فقط)
    ['role', 'rank', 'level', 'isOwner', 'isSuper', 'isAdmin', 'isMod'].forEach(function(p) { delete data[p]; });

    try {
      await miniappsAI.storage.setItem(STORAGE_PREFIX + uid, JSON.stringify(data));
    } catch (e) {}
  }

  async function loadUserProfile(uid) {
    try {
      var raw = await miniappsAI.storage.getItem(STORAGE_PREFIX + uid);
      if (raw) return JSON.parse(raw);
      var rawOld = await miniappsAI.storage.getItem('upd_v1_' + uid);
      if (rawOld) return JSON.parse(rawOld);
      return null;
    } catch (e) {
      return null;
    }
  }

  // ★ v6: applyToUser لا يكتب frame/frameId أبداً على currentUser
  function applyToUser(data, cu) {
    if (!data || !cu) return;
    if (data._uid && getUserId(cu) && String(data._uid) !== String(getUserId(cu))) {
      console.warn('⚠️ user-persistence v6: uid mismatch! data._uid=', data._uid, 'cu.id=', getUserId(cu));
      return;
    }
    // ★ خصائص الرتبة والدرجة لا تُكتب أبداً من التخزين (تُعيَّن من main.js فقط)
    var ROLE_PROPS = ['role', 'rank', 'level', 'isOwner', 'isSuper', 'isAdmin', 'isMod'];
    USER_PROPS.forEach(function (p) {
      if (p === 'id' || p === 'uid' || p === 'userId') return;
      // ★ v6: تخطّى خصائص الإطار - لا تُكتب على currentUser
      if (FRAME_PROPS.indexOf(p) !== -1) return;
      // ★ v7: تخطّى خصائص الرتبة - لا تُكتب من التخزين
      if (ROLE_PROPS.indexOf(p) !== -1) return;
      if (data[p] !== undefined && data[p] !== null) {
        if (!cu[p]) {
          cu[p] = data[p];
        }
      }
    });
  }

  // ★ v6: applyVisualStyles لا تستدعي applyFrame أبداً
  // الإطار يُدار بالكامل من StoreFrames + frame-engine
  function applyVisualStyles(cu) {
    if (!cu) return;
    if (isGuest(cu)) return;

    // لون وخط الاسم
    try { if (typeof applyNameStyle === 'function') applyNameStyle(cu); } catch (e) {}
    try { if (typeof window.applyNameStyle === 'function') window.applyNameStyle(cu); } catch (e) {}

    // لون وخط الرسائل
    try { if (typeof applyMessageStyle === 'function') applyMessageStyle(cu); } catch (e) {}
    try { if (typeof window.applyMessageStyle === 'function') window.applyMessageStyle(cu); } catch (e) {}

    // ★ v6: الإطار - لا نستدعي applyFrame من هنا
    // StoreFrames يتحكم فيه مستقل عبر frame-engine

    // الصورة الشخصية
    try { if (typeof updateHeaderAvatar === 'function') updateHeaderAvatar(); } catch (e) {}

    applyNameColorDom(cu);
    applyAvatarDom(cu);
  }

  function applyNameColorDom(cu) {
    if (!cu) return;
    var uid = getUserId(cu);
    if (!uid) return;

    var color = cu.nameColor || cu.nameColorHex || '';
    var font  = cu.nameFont  || cu.nameFontFamily || '';

    if (!color && !font) return;

    document.querySelectorAll('[data-author-id="' + uid + '"]').forEach(function (el) {
      if (el.classList.contains('username') || el.classList.contains('msg-author')) {
        if (color) el.style.color = color;
        if (font)  el.style.fontFamily = font;
      }
    });

    document.querySelectorAll('[data-uid="' + uid + '"]').forEach(function (el) {
      if (el.classList.contains('member-name')) {
        if (color) el.style.color = color;
        if (font)  el.style.fontFamily = font;
      }
    });
  }

  function applyAvatarDom(cu) {
    if (!cu) return;
    var avatarUrl = cu.avatarUrl || cu.avatar || cu.profilePic || cu.photo || '';
    if (!avatarUrl) return;

    var headerAv = document.getElementById('user-avatar-sm');
    if (!headerAv) return;

    var existing = headerAv.querySelector('img');
    if (existing && existing.src === avatarUrl) return;

    var name = cu.name || cu.username || '؟';
    var initial = name.charAt(0) || '؟';
    headerAv.innerHTML = '<img src="' + avatarUrl + '" style="width:100%;height:100%;border-radius:50%;object-fit:cover;" onerror="this.parentElement.textContent=\'' + initial + '\'">';
  }

  function patchSaveUserData() {
    if (typeof window.saveUserData !== 'function') return;
    if (window.saveUserData.__upPatch) return;
    var orig = window.saveUserData;
    window.saveUserData = function () {
      var result = orig.apply(this, arguments);
      setTimeout(saveUserProfile, 300);
      return result;
    };
    window.saveUserData.__upPatch = true;
  }

  function patchStyleSavers() {
    var fns = [
      'saveNameStyle', 'saveMessageStyle', 'saveNameColor', 'saveMsgColor',
      'saveBubbleStyle', 'saveUserAvatar', 'saveProfile',
      'saveUserSettings', 'saveSettings', 'updateProfile', 'updateUser'
      // ★ v6: حذف saveUserFrame من هنا - لا نريد أن يحفظ user-persistence الإطار
    ];
    fns.forEach(function (fname) {
      if (typeof window[fname] !== 'function') return;
      if (window[fname].__upPatch) return;
      var orig = window[fname];
      window[fname] = function () {
        var result = orig.apply(this, arguments);
        setTimeout(saveUserProfile, 300);
        return result;
      };
      window[fname].__upPatch = true;
    });
  }

  function watchChanges() {
    var lastSnap = '';
    setInterval(function () {
      var cu = getUser();
      if (!cu || !getUserId(cu)) return;
      var snap = USER_PROPS.slice(0, 30).map(function (p) {
        // تجاهل frame في الـ snapshot
        if (FRAME_PROPS.indexOf(p) !== -1) return '';
        return String(cu[p] || '');
      }).join('|');
      if (snap !== lastSnap) {
        lastSnap = snap;
        saveUserProfile();
      }
    }, 4000);
  }

  var _restoredFor = '';

  async function restoreOnLogin() {
    var attempts = 0;
    var timer = setInterval(async function () {
      attempts++;
      if (attempts > 120) { clearInterval(timer); return; }

      var cu = getUser();
      if (!cu) return;
      if (isGuest(cu)) { clearInterval(timer); return; }
      var uid = getUserId(cu);
      if (!uid) return;

      clearInterval(timer);

      if (_restoredFor === uid) return;

      if (_currentActiveUid && _currentActiveUid !== uid) {
        console.log('🔄 user-persistence v6: تغيير حساب من', _currentActiveUid, '←', uid);
        clearStylePropsFromUser(cu);
        clearOldStylesFromDOM();
        // ★ v6: أبلغ frame-engine بمسح الإطار الموروث
        if (window.FrameEngine && typeof window.FrameEngine.clearUserFrame === 'function') {
          window.FrameEngine.clearUserFrame(uid);
        }
        // أطلق حدث accountSwitch
        try {
          document.dispatchEvent(new CustomEvent('accountSwitch', { detail: { oldUid: _currentActiveUid, newUid: uid } }));
        } catch(e) {}
      }

      _restoredFor = uid;
      _currentActiveUid = uid;

      var saved = await loadUserProfile(uid);
      if (!saved) {
        console.log('💾 user-persistence v6: لا توجد بيانات محفوظة لـ', uid);
        setTimeout(saveUserProfile, 1000);
        return;
      }

      if (saved._uid && String(saved._uid) !== String(uid)) {
        console.warn('⚠️ user-persistence v6: بيانات uid مختلف - تجاهل!', saved._uid, '≠', uid);
        setTimeout(saveUserProfile, 1000);
        return;
      }

      applyToUser(saved, cu);
      setTimeout(function () { applyVisualStylesOnce(cu); }, 800);

      console.log('✅ user-persistence v6: استعادة بيانات', uid, '(' + Object.keys(saved).length + ' حقل)');
    }, 500);
  }

  var _visualStylesApplied = false;
  var _lastVisualUid = '';

  function applyVisualStylesOnce(cu) {
    var uid = getUserId(cu);
    if (_visualStylesApplied && _lastVisualUid === uid) return;
    _visualStylesApplied = true;
    _lastVisualUid = uid;
    applyVisualStyles(cu);
  }

  function resetForNewUser() {
    _restoredFor = '';
    _visualStylesApplied = false;
    _lastVisualUid = '';
  }

  function applyAllPatches() {
    patchSaveUserData();
    patchStyleSavers();
  }

  function init() {
    applyAllPatches();
    setTimeout(applyAllPatches, 1500);
    setTimeout(applyAllPatches, 4000);

    restoreOnLogin();
    watchChanges();

    ['userLoggedIn', 'chatReady', 'chatInit', 'userReady', 'appReady'].forEach(function (ev) {
      document.addEventListener(ev, function () {
        resetForNewUser();
        setTimeout(restoreOnLogin, 300);
      });
    });

    setInterval(function () {
      var cu = getUser();
      if (!cu) return;
      var uid = getUserId(cu);
      if (!uid) return;
      if (_currentActiveUid && _currentActiveUid !== uid) {
        console.log('🔄 user-persistence v6: كُشف تغيير حساب → مسح + إعادة استعادة');
        resetForNewUser();
        clearStylePropsFromUser(cu);
        clearOldStylesFromDOM();
        // ★ v6: مسح الإطار الموروث
        if (window.FrameEngine && typeof window.FrameEngine.clearUserFrame === 'function') {
          window.FrameEngine.clearUserFrame(uid);
        }
        try {
          document.dispatchEvent(new CustomEvent('accountSwitch', { detail: { oldUid: _currentActiveUid, newUid: uid } }));
        } catch(e) {}
        restoreOnLogin();
        _currentActiveUid = uid;
      }
    }, 2000);

    window.addEventListener('beforeunload', function () { saveUserProfile(); });
    document.addEventListener('visibilitychange', function () { if (document.hidden) saveUserProfile(); });

    console.log('✅ user-persistence-patch v6 loaded - الإطار لا يتسرب بين الحسابات');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.userPersistenceAPI = {
    save: saveUserProfile,
    load: loadUserProfile,
    reset: resetForNewUser,
    clearDOM: clearOldStylesFromDOM
  };

})();

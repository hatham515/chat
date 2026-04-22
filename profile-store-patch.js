/**
 * profile-store-patch.js v18
 * إصلاح عزل البيانات: كل ملف شخصي يعرض بيانات صاحبه فقط
 * - الأغنية: تعرض أغنية المستخدم الذي فُتح ملفه
 * - اللون: يطبق لون المستخدم الذي فُتح ملفه
 * - المتجر: يعدّل بيانات المستخدم الحالي فقط
 */
(function () {
  'use strict';
  if (window.__profileStorePatchV18) return;
  window.__profileStorePatchV18 = true;
  window.__profileStorePatchV17 = true;

  var _loadedForUid_pstore = null; // تتبع uid المحمّل

  // ✅ مفاتيح مُربوطة بـ uid - كل مستخدم له storage خاص به
  function _getKeys(uid) {
    return {
      songPurchased:  'psp_' + uid,
      songUrl:        'psu_' + uid,
      songName:       'psn_' + uid,
      colorPurchased: 'pcp_' + uid,
      colorDark:      'pcd_' + uid
    };
  }

  // للتوافق مع الكود القديم (لن تُستخدم مباشرة)
  var KEY_SONG_PURCHASED  = null;
  var KEY_SONG_URL        = null;
  var KEY_SONG_NAME       = null;
  var KEY_COLOR_PURCHASED = null;
  var KEY_COLOR_DARK      = null;

  var SONG_PRICE  = 2000;
  var COLOR_PRICE = 1000;

  var state = {
    songPurchased: false, songUrl: null, songName: null,
    colorPurchased: false,
    colorDark: 0,
    loaded: false
  };

  // =============================================
  // تتبع المستخدم الذي يُعرض ملفه حالياً
  // =============================================
  window.__viewingProfileUser = null;
  window.__viewingProfileUserId = null;

  function setViewingUser(userOrId) {
    if (!userOrId) {
      window.__viewingProfileUser   = null;
      window.__viewingProfileUserId = null;
      return;
    }
    if (typeof userOrId === 'object' && userOrId.id) {
      window.__viewingProfileUser   = userOrId;
      window.__viewingProfileUserId = String(userOrId.id);
    } else if (typeof userOrId === 'string' || typeof userOrId === 'number') {
      window.__viewingProfileUserId = String(userOrId);
      window.__viewingProfileUser   = getUserDataById(String(userOrId));
    }
  }

  function getViewedUser() {
    if (window.__viewingProfileUser) return window.__viewingProfileUser;
    if (window.__viewingProfileUserId) return getUserDataById(window.__viewingProfileUserId);
    return null;
  }

  function isViewingOwnProfile() {
    var cu = getCurrentUser();
    if (!cu) return true;
    var vid = window.__viewingProfileUserId;
    if (!vid) return true; // لا يوجد مستخدم محدد → افترض ملفي أنا
    return String(cu.id) === String(vid);
  }

  // =============================================
  // جلب بيانات مستخدم من كل المصادر
  // =============================================
  function getUserDataById(userId) {
    if (!userId) return null;
    var uid = String(userId);

    // أولاً currentUser
    try {
      var cu = (typeof currentUser !== 'undefined' && currentUser) ? currentUser : (window.currentUser || null);
      if (cu && String(cu.id) === uid) return cu;
    } catch(e) {}

    // قوائم الأعضاء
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

    return null;
  }

  var PROFILE_COLORS = [
    { id: 'rose',     label: 'وردي',      value: '#fce7f3', emoji: '🌸' },
    { id: 'pink',     label: 'بنفسجي',    value: '#f3e8ff', emoji: '💜' },
    { id: 'sky',      label: 'سماوي',     value: '#e0f2fe', emoji: '🩵' },
    { id: 'mint',     label: 'نعناعي',    value: '#d1fae5', emoji: '🍃' },
    { id: 'peach',    label: 'خوخي',      value: '#ffedd5', emoji: '🍑' },
    { id: 'lemon',    label: 'ليموني',    value: '#fef9c3', emoji: '🍋' },
    { id: 'lavender', label: 'خزامى',     value: '#ede9fe', emoji: '💐' },
    { id: 'blue',     label: 'أزرق',      value: '#dbeafe', emoji: '💙' },
    { id: 'teal',     label: 'تيل',       value: '#ccfbf1', emoji: '🩴' },
    { id: 'sand',     label: 'رملي',      value: '#fef3c7', emoji: '🏖️' },
    { id: 'gray',     label: 'رمادي',     value: '#f1f5f9', emoji: '🩶' },
    { id: 'white',    label: 'أبيض',      value: '#ffffff', emoji: '🤍' },
    { id: 'blush',    label: 'خدود',      value: '#fef2f2', emoji: '🌹' },
    { id: 'sage',     label: 'أخضر',      value: '#f0fdf4', emoji: '🌿' },
    { id: 'lilac',    label: 'ليلكي',     value: '#faf5ff', emoji: '🪻' },
    { id: 'gold',     label: 'ذهبي',      value: '#fffbeb', emoji: '✨' },
    { id: 'powder',   label: 'بودرة',     value: '#fdf2f8', emoji: '🌷' },
    { id: 'aqua',     label: 'أكوا',      value: '#ecfeff', emoji: '🌊' }
  ];

  // ===== مساعدات =====
  function getCurrentUser() {
    try { if (typeof currentUser !== 'undefined' && currentUser) return currentUser; } catch(e){}
    return null;
  }

  // ✅ جلب uid المستخدم الحالي - يرجع null للزائر
  function getCurrentUidPStore() {
    try {
      var cu = getCurrentUser();
      if (!cu) return null;
      if (cu.isGuest === true) return null;
      if (String(cu.type  || '').toLowerCase() === 'guest') return null;
      if (String(cu.role  || '').toLowerCase() === 'guest') return null;
      if (String(cu.group || '').toLowerCase() === 'guest') return null;
      var uid = String(cu.id || cu.uid || cu.userId || '').trim();
      if (!uid || uid === 'undefined' || uid === 'null' || uid === '0') return null;
      return uid;
    } catch(e) { return null; }
  }

  function getGold() {
    var cu = getCurrentUser();
    return cu ? (Number(cu.gold) || 0) : 0;
  }

  function deductGold(amount) {
    var cu = getCurrentUser();
    if (!cu) return;
    cu.gold = Math.max(0, (Number(cu.gold) || 0) - amount);
    try { if (typeof saveUserData === 'function') saveUserData(); } catch(e){}
  }

  function notify(icon, color, title, msg) {
    if (typeof showChatNotifBanner === 'function') showChatNotifBanner(icon, color, title, msg);
  }

  function darkenHex(hex, dark) {
    if (!hex || !dark || dark <= 0) return hex;
    try {
      var r = parseInt(hex.slice(1,3),16);
      var g = parseInt(hex.slice(3,5),16);
      var b = parseInt(hex.slice(5,7),16);
      var f = 1 - dark;
      r = Math.round(r * f); g = Math.round(g * f); b = Math.round(b * f);
      return '#' + [r,g,b].map(function(x){ return ('0'+x.toString(16)).slice(-2); }).join('');
    } catch(e){ return hex; }
  }

  function getMyActiveColor() {
    var cu = getCurrentUser();
    if (!cu) return null;
    return cu.profileBgColor || null;
  }

  function saveColorToUser(colorValue) {
    var cu = getCurrentUser();
    if (!cu) return;
    cu.profileBgColor = colorValue || null;
    try { if (typeof saveUserData === 'function') saveUserData(); } catch(e){}
  }

  // =============================================
  // جلب أغنية المستخدم المُعرَض ملفه
  // =============================================
  function getSongUrlForOpenProfile() {
    if (isViewingOwnProfile()) {
      // ملفي أنا: استخدم state أو currentUser
      var cu = getCurrentUser();
      if (cu && cu.songUrl) return cu.songUrl;
      if (state.songUrl) return state.songUrl;
      return null;
    }

    // ملف مستخدم آخر: استخدم بياناته هو فقط
    var viewed = getViewedUser();
    if (viewed && viewed.songUrl) return viewed.songUrl;

    // جرب من الكاشات مرة أخيرة
    if (window.__viewingProfileUserId) {
      var u = getUserDataById(window.__viewingProfileUserId);
      if (u && u.songUrl) return u.songUrl;
    }
    return null;
  }

  // =============================================
  // جلب لون الملف المُعرَض
  // =============================================
  function getColorForOpenProfile() {
    if (isViewingOwnProfile()) {
      var cu = getCurrentUser();
      return cu ? (cu.profileBgColor || null) : null;
    }

    // ملف مستخدم آخر: لونه هو فقط
    var viewed = getViewedUser();
    if (viewed && viewed.profileBgColor) return viewed.profileBgColor;

    if (window.__viewingProfileUserId) {
      var u = getUserDataById(window.__viewingProfileUserId);
      if (u && u.profileBgColor) return u.profileBgColor;
    }
    return null;
  }

  // ===== تحميل/حفظ =====
  async function loadState() {
    // ✅ الزائر: إعادة تعيين state بدون قراءة storage
    var uid = getCurrentUidPStore();
    if (!uid) {
      state.songPurchased = false; state.songUrl = null; state.songName = null;
      state.colorPurchased = false; state.colorDark = 0; state.loaded = false;
      return;
    }
    // إذا كانت البيانات محمّلة لنفس الـ uid → لا نعيد التحميل
    if (state.loaded && _loadedForUid_pstore === uid) return;
    _loadedForUid_pstore = uid;
    var keys = _getKeys(uid);
    try {
      state.songPurchased  = (await miniappsAI.storage.getItem(keys.songPurchased))  === 'true';
      state.songUrl        =  await miniappsAI.storage.getItem(keys.songUrl)         || null;
      state.songName       =  await miniappsAI.storage.getItem(keys.songName)        || null;
      state.colorPurchased = (await miniappsAI.storage.getItem(keys.colorPurchased)) === 'true';
      var d = await miniappsAI.storage.getItem(keys.colorDark);
      state.colorDark = d ? (parseInt(d) || 0) : 0;
    } catch(e){}
    var cu = getCurrentUser();
    if (cu && cu.profileBgColor) state.colorPurchased = true;
    if (cu) {
      if (!state.songUrl && cu.songUrl)   state.songUrl  = cu.songUrl;
      if (!state.songName && cu.songName) state.songName = cu.songName;
    }
    state.loaded = true;
  }

  async function saveState() {
    // ✅ الزائر: لا نحفظ شيئاً
    var uid = getCurrentUidPStore();
    if (!uid) return;
    var keys = _getKeys(uid);
    try {
      await miniappsAI.storage.setItem(keys.songPurchased,  String(state.songPurchased));
      await miniappsAI.storage.setItem(keys.songUrl,        state.songUrl  || '');
      await miniappsAI.storage.setItem(keys.songName,       state.songName || '');
      await miniappsAI.storage.setItem(keys.colorPurchased, String(state.colorPurchased));
      await miniappsAI.storage.setItem(keys.colorDark,      String(state.colorDark || 0));
    } catch(e){}
  }

  // ========================================================
  // تطبيق اللون على الملف
  // ========================================================
  var STYLE_ID = '__profileBgColorStyle';

  function injectColorStyle(colorValue) {
    var old = document.getElementById(STYLE_ID);
    if (old) old.remove();
    if (!colorValue) return;
    var style = document.createElement('style');
    style.id = STYLE_ID;
    style.textContent = [
      '#profile-container > div:last-child,',
      '#profile-container > div:nth-child(2) {',
      '  background-color: ' + colorValue + ' !important;',
      '}',
      '#profile_content #profile-tab-content,',
      '#profile_content #info-content,',
      '#profile_content #myinfo-content,',
      '#profile_content #friends-content,',
      '#profile_content #gifts-content,',
      '#profile_content #edit-account-menu-content,',
      '#profile_content #edit-more-content,',
      '#profile_content .profile-tabs-content,',
      '#profile_content .profile-body,',
      '#profile_content .profile-info-section,',
      '#profile_content .tab-content,',
      '#profile_content [class*="tab-content"],',
      '#profile_content [class*="profile-body"],',
      '#profile_content [class*="profile-tab"],',
      '#profile_content [class*="info-content"],',
      '#profile-tab-content > div[style*="background:#fff"],',
      '#profile-tab-content > div[style*="background: #fff"],',
      '#info-content,',
      '#myinfo-content,',
      '#friends-content,',
      '#gifts-content {',
      '  background-color: ' + colorValue + ' !important;',
      '}',
      '#profile_content div[style*="background:#fff"],',
      '#profile_content div[style*="background: #fff"],',
      '#profile_content div[style*="background:#f8fafc"],',
      '#profile_content div[style*="background: #f8fafc"] {',
      '  background-color: ' + colorValue + ' !important;',
      '}'
    ].join('\n');
    document.head.appendChild(style);
  }

  function removeColorStyle() {
    var old = document.getElementById(STYLE_ID);
    if (old) old.remove();
  }

  function _applyColorDirectlyToDOM(colorValue) {
    if (!colorValue) return;
    var profileContent = document.getElementById('profile_content');
    if (!profileContent) return;
    var profileContainer = document.getElementById('profile-container');
    if (profileContainer) {
      var children = profileContainer.children;
      for (var i = 1; i < children.length; i++) {
        children[i].style.setProperty('background-color', colorValue, 'important');
      }
    }
    var knownIds = [
      'profile-tab-content', 'info-content', 'myinfo-content',
      'friends-content', 'gifts-content', 'edit-account-menu-content',
      'edit-more-content'
    ];
    knownIds.forEach(function(id) {
      var el = profileContent.querySelector('#' + id);
      if (el) el.style.setProperty('background-color', colorValue, 'important');
    });
    var allDivs = profileContent.querySelectorAll('div[style]');
    allDivs.forEach(function(div) {
      var bg = div.style.backgroundColor || div.style.background;
      if (bg && (
        bg === 'white' || bg === '#ffffff' || bg === 'rgb(255, 255, 255)' ||
        bg === '#f8fafc' || bg === 'rgb(248, 250, 252)'
      )) {
        div.style.setProperty('background-color', colorValue, 'important');
      }
    });
  }
  window._applyColorDirectlyToDOM = _applyColorDirectlyToDOM;

  // =============================================
  // تطبيق اللون على الملف المفتوح
  // (يستخدم لون صاحب الملف لا لون المشاهِد)
  // =============================================
  function applyOpenProfileColor() {
    var profileModal = document.getElementById('profile_modal');
    var isOpen = profileModal && profileModal.style.display !== 'none' && profileModal.style.display !== '';
    if (!isOpen) { removeColorStyle(); return; }

    var ownerColor = getColorForOpenProfile(); // ← لون صاحب الملف المفتوح
    if (ownerColor) {
      injectColorStyle(ownerColor);
      setTimeout(function() { _applyColorDirectlyToDOM(ownerColor); }, 80);
      setTimeout(function() { _applyColorDirectlyToDOM(ownerColor); }, 300);
    } else {
      removeColorStyle();
    }
  }

  // ========================================================
  // MutationObserver للون
  // ========================================================
  var _profileObserver = null;
  var _contentObserver = null;

  function startProfileObserver() {
    var profileModal = document.getElementById('profile_modal');
    if (!profileModal || _profileObserver) return;
    _profileObserver = new MutationObserver(function() {
      setTimeout(applyOpenProfileColor, 200);
    });
    _profileObserver.observe(profileModal, { attributes: true, attributeFilter: ['style'] });
    var profileContent = document.getElementById('profile_content');
    if (profileContent && !_contentObserver) {
      _contentObserver = new MutationObserver(function() {
        var pm = document.getElementById('profile_modal');
        var isOpen = pm && pm.style.display !== 'none' && pm.style.display !== '';
        if (!isOpen) return;
        if (!document.getElementById(STYLE_ID)) setTimeout(applyOpenProfileColor, 100);
        var color = getColorForOpenProfile(); // ← لون صاحب الملف
        if (color) setTimeout(function() { _applyColorDirectlyToDOM(color); }, 80);
      });
      _contentObserver.observe(profileContent, { childList: true, subtree: false });
    }
  }

  // =============================================
  // switchStoreTab
  // =============================================
  function newSwitchStoreTab(tab) {
    ['frame','profile'].forEach(function(t) {
      var btn     = document.getElementById('store-tab-' + t);
      var content = document.getElementById('store-content-' + t);
      if (!btn || !content) return;
      if (t === tab) {
        btn.style.borderBottom = '2px solid #1e293b';
        btn.style.color        = '#1e293b';
        content.style.display  = 'block';
      } else {
        btn.style.borderBottom = '2px solid transparent';
        btn.style.color        = '#94a3b8';
        content.style.display  = 'none';
      }
    });
    if (tab === 'profile') {
      if (!state.loaded) loadState().then(function(){ renderProfileTab(); });
      else renderProfileTab();
    }
    if (tab === 'frame') {
      if (window.StoreFrames && typeof window.StoreFrames.render === 'function') window.StoreFrames.render();
    }
  }

  function installSwitchStoreTab() {
    window.switchStoreTab = newSwitchStoreTab;
    var btnFrame   = document.getElementById('store-tab-frame');
    var btnProfile = document.getElementById('store-tab-profile');
    if (btnFrame && !btnFrame.__pstoreV17) {
      btnFrame.__pstoreV17 = true;
      btnFrame.removeAttribute('onclick');
      btnFrame.addEventListener('click', function(e){ e.stopImmediatePropagation(); newSwitchStoreTab('frame'); }, true);
    }
    if (btnProfile && !btnProfile.__pstoreV17) {
      btnProfile.__pstoreV17 = true;
      btnProfile.removeAttribute('onclick');
      btnProfile.addEventListener('click', function(e){ e.stopImmediatePropagation(); newSwitchStoreTab('profile'); }, true);
    }
    var storeSidebar = document.getElementById('store-sidebar');
    if (storeSidebar && !storeSidebar.__pstoreObserverV17) {
      storeSidebar.__pstoreObserverV17 = true;
      new MutationObserver(function(muts) {
        muts.forEach(function(m){
          if (m.type === 'attributes' && m.attributeName === 'class' && storeSidebar.classList.contains('open'))
            setTimeout(function(){ installSwitchStoreTab(); }, 50);
        });
      }).observe(storeSidebar, { attributes: true });
    }
  }

  // =============================================
  // زر تشغيل/إيقاف
  // =============================================
  var _activeSongAudio = null;
  var _activeSongBtn   = null;

  function stopActiveSong() {
    if (_activeSongAudio) {
      try { _activeSongAudio.pause(); _activeSongAudio.currentTime = 0; } catch(e){}
      _activeSongAudio = null;
    }
    if (_activeSongBtn) {
      try {
        _activeSongBtn.innerHTML = '<i class="fas fa-play" style="font-size:10px;"></i> تشغيل';
        _activeSongBtn.style.background = 'linear-gradient(135deg,#0ea5e9,#38bdf8)';
      } catch(e){}
      _activeSongBtn = null;
    }
  }

  function buildPlayButton(songUrl) {
    var btn = document.createElement('button');
    btn.id = '__song_play_btn__';
    btn.style.cssText =
      'padding:5px 18px;border:none;border-radius:20px;' +
      'background:linear-gradient(135deg,#0ea5e9,#38bdf8);color:#fff;' +
      'font-family:Cairo,Almarai,sans-serif;font-size:11px;font-weight:700;' +
      'cursor:pointer;display:inline-flex;align-items:center;gap:5px;' +
      'transition:all 0.15s;box-shadow:0 2px 8px rgba(14,165,233,0.3);' +
      'vertical-align:middle;';
    btn.innerHTML = '<i class="fas fa-play" style="font-size:10px;"></i> تشغيل';

    var audio = new Audio(songUrl);
    audio.preload = 'none';

    audio.onended = function() {
      btn.innerHTML = '<i class="fas fa-play" style="font-size:10px;"></i> تشغيل';
      btn.style.background = 'linear-gradient(135deg,#0ea5e9,#38bdf8)';
      _activeSongAudio = null;
      _activeSongBtn   = null;
    };
    audio.onerror = function() {
      stopActiveSong();
      notify('fa-times-circle','#ef4444','خطأ','تعذر تشغيل الأغنية');
    };

    btn.onclick = function() {
      if (_activeSongAudio && _activeSongAudio !== audio) {
        stopActiveSong();
      }
      if (!audio.paused) {
        audio.pause();
        audio.currentTime = 0;
        btn.innerHTML = '<i class="fas fa-play" style="font-size:10px;"></i> تشغيل';
        btn.style.background = 'linear-gradient(135deg,#0ea5e9,#38bdf8)';
        _activeSongAudio = null;
        _activeSongBtn   = null;
      } else {
        audio.play().catch(function(e){ notify('fa-times-circle','#ef4444','خطأ','تعذر تشغيل الأغنية'); });
        btn.innerHTML = '<i class="fas fa-stop" style="font-size:10px;"></i> إيقاف';
        btn.style.background = 'linear-gradient(135deg,#f97316,#fb923c)';
        _activeSongAudio = audio;
        _activeSongBtn   = btn;
      }
    };

    return btn;
  }

  // =============================================
  // الحقن الذكي: ابحث عن صف الموسيقى واحقن فيه
  // =============================================
  var _injected = false;
  var _injectTimer = null;

  function clearInjected() {
    _injected = false;
    var old = document.getElementById('__song_play_btn__');
    if (old) old.remove();
    stopActiveSong();
  }

  function doInject() {
    if (_injected && document.getElementById('__song_play_btn__')) return;
    _injected = false;

    var songUrl = getSongUrlForOpenProfile(); // ← أغنية صاحب الملف المفتوح
    if (!songUrl) return;

    var roots = [
      document.getElementById('profile_content'),
      document.getElementById('profile_modal'),
      document.querySelector('.profile_modal_in'),
    ].filter(Boolean);

    for (var ri = 0; ri < roots.length; ri++) {
      if (injectInRoot(roots[ri], songUrl)) {
        _injected = true;
        return;
      }
    }
  }

  function injectInRoot(root, songUrl) {
    if (!root) return false;

    var MUSIC_WORDS = ['موسيقى', 'أغنية', 'اغنيه', 'اغنية', 'موسيقي', 'music', 'song'];

    var walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, null, false);
    var node;

    while ((node = walker.nextNode())) {
      var txt = (node.nodeValue || '').trim();
      if (!txt) continue;
      var low = txt.toLowerCase();
      var isMusic = MUSIC_WORDS.some(function(w){ return low.indexOf(w) !== -1; });
      if (!isMusic) continue;

      var el = node.parentElement;
      if (!el) continue;

      var rowCandidate = el;
      for (var lvl = 0; lvl < 6; lvl++) {
        if (!rowCandidate) break;

        var siblings = rowCandidate.parentElement ? rowCandidate.parentElement.children : [];
        for (var si = 0; si < siblings.length; si++) {
          var sib = siblings[si];
          if (sib === rowCandidate) continue;
          if (sib.id === '__song_play_btn__') return true;
          var sibTxt = (sib.textContent || '').trim();

          var isEmpty = sibTxt === '' || sibTxt === '-' || sibTxt === '—' ||
                        sibTxt === 'لا يوجد' || sibTxt === 'لايوجد' ||
                        sibTxt === 'لا توجد' || sibTxt === 'none';
          var isValueCell = sib.children.length <= 2 && sibTxt.length < 30;

          if (isEmpty || isValueCell) {
            sib.innerHTML = '';
            sib.style.display = 'flex';
            sib.style.alignItems = 'center';
            sib.appendChild(buildPlayButton(songUrl));
            console.log('✅ v17: زر التشغيل لـ', window.__viewingProfileUserId, '→', songUrl);
            return true;
          }
        }

        if (lvl === 3 && rowCandidate.parentElement) {
          if (!rowCandidate.parentElement.querySelector('#__song_play_btn__')) {
            rowCandidate.parentElement.appendChild(buildPlayButton(songUrl));
            console.log('✅ v17: زر التشغيل (fallback) لـ', window.__viewingProfileUserId);
            return true;
          }
        }

        rowCandidate = rowCandidate.parentElement;
      }
    }

    // الخطة ب: data attributes
    var dataEls = root.querySelectorAll('[data-field],[data-key],[data-label]');
    for (var di = 0; di < dataEls.length; di++) {
      var de = dataEls[di];
      var attr = (de.getAttribute('data-field') || de.getAttribute('data-key') || de.getAttribute('data-label') || '').toLowerCase();
      if (MUSIC_WORDS.some(function(w){ return attr.indexOf(w) !== -1; })) {
        if (!de.querySelector('#__song_play_btn__')) {
          de.innerHTML = '';
          de.appendChild(buildPlayButton(songUrl));
          return true;
        }
      }
    }

    return false;
  }

  function scheduleInject(delay) {
    if (_injectTimer) clearTimeout(_injectTimer);
    _injectTimer = setTimeout(function() {
      _injectTimer = null;
      doInject();
    }, delay || 300);
  }

  // =============================================
  // تحديث بعد الحفظ/الرفع
  // =============================================
  function refreshProfileSongBtn() {
    clearInjected();
    scheduleInject(200);
    setTimeout(doInject, 500);
    setTimeout(doInject, 1000);
    setTimeout(doInject, 2000);
  }
  window.refreshProfileSongBtn = refreshProfileSongBtn;

  // =============================================
  // مراقبة الملف الشخصي
  // =============================================
  function watchProfileModal() {
    var profileModal = document.getElementById('profile_modal');
    if (!profileModal) return;

    var wasOpen = false;

    new MutationObserver(function(muts) {
      muts.forEach(function(m) {
        if (m.type !== 'attributes') return;
        var isOpen = profileModal.style.display !== 'none' && profileModal.style.display !== '';
        if (isOpen && !wasOpen) {
          wasOpen = true;
          clearInjected();
          scheduleInject(300);
          setTimeout(doInject, 700);
          setTimeout(doInject, 1200);
          setTimeout(doInject, 2000);
          setTimeout(applyOpenProfileColor, 200);
          setTimeout(applyOpenProfileColor, 600);
        } else if (!isOpen && wasOpen) {
          wasOpen = false;
          clearInjected();
          removeColorStyle();
          // عند الإغلاق: أعد تعيين المستخدم المُعرَض
          window.__viewingProfileUser   = null;
          window.__viewingProfileUserId = null;
        }
      });
    }).observe(profileModal, { attributes: true, attributeFilter: ['style'] });
  }

  function watchProfileContent() {
    var profileContent = document.getElementById('profile_content');
    if (!profileContent) return;

    new MutationObserver(function(mutations) {
      var added = mutations.some(function(m){ return m.addedNodes.length > 0; });
      if (!added) return;
      var pm = document.getElementById('profile_modal');
      var isOpen = pm && pm.style.display !== 'none' && pm.style.display !== '';
      if (!isOpen) return;
      if (!document.getElementById('__song_play_btn__')) {
        scheduleInject(200);
      }
    }).observe(profileContent, { childList: true, subtree: true });
  }

  // =============================================
  // اعتراض دوال فتح الملف الشخصي
  // ← هنا يتم تحديد مَن هو المستخدم الذي فُتح ملفه
  // =============================================
  function hookOpenProfileFunctions() {
    var fnNames = [
      'showMemberPopup','showMemberProfile','showProfileModal',
      'openProfileModal','viewProfile','openProfile',
      'showSelfProfile','showMyProfile','showSelfProfilePopup'
    ];
    fnNames.forEach(function(fn) {
      var orig = window[fn];
      if (typeof orig !== 'function' || orig.__songPatchV17) return;
      window[fn] = function() {
        // ← تحديث المستخدم الذي يُعرض ملفه الآن
        var rawArg = arguments[0] || null;
        setViewingUser(rawArg);

        // مسح البيانات القديمة
        clearInjected();
        removeColorStyle();

        var r = orig.apply(this, arguments);

        // تطبيق بيانات صاحب الملف
        scheduleInject(400);
        setTimeout(doInject, 900);
        setTimeout(doInject, 1800);
        setTimeout(applyOpenProfileColor, 300);
        setTimeout(applyOpenProfileColor, 800);

        return r;
      };
      window[fn].__songPatchV17 = true;
    });
  }

  // =============================================
  // رسم تبويب المتجر (دائماً بيانات المستخدم الحالي)
  // =============================================
  function renderProfileTab() {
    var container = document.getElementById('store-content-profile');
    if (!container) return;
    container.style.display = 'block';
    var fc = document.getElementById('store-content-frame');
    if (fc) fc.style.display = 'none';
    container.innerHTML = '';

    var gold = getGold();
    var myColor = getMyActiveColor(); // دائماً لوني أنا في المتجر

    var goldBar = document.createElement('div');
    goldBar.style.cssText =
      'padding:10px 14px;' +
      'background:linear-gradient(135deg,#fef3c7,#fde68a);' +
      'border-bottom:1px solid #fcd34d;' +
      'display:flex;align-items:center;justify-content:space-between;direction:rtl;' +
      'flex-shrink:0;';
    goldBar.innerHTML =
      '<div style="display:flex;align-items:center;gap:8px;">' +
        '<div style="width:36px;height:36px;background:rgba(217,119,6,0.15);border-radius:10px;display:flex;align-items:center;justify-content:center;">' +
          '<span style="font-size:20px;">💰</span>' +
        '</div>' +
        '<div>' +
          '<div style="font-size:9px;color:#92400e;font-family:Cairo,Almarai,sans-serif;font-weight:600;letter-spacing:0.5px;">رصيدك الحالي</div>' +
          '<div style="font-size:17px;font-weight:900;color:#b45309;font-family:Cairo,Almarai,sans-serif;line-height:1.2;">' + gold.toLocaleString('ar') + ' <span style="font-size:12px;">ذهب</span></div>' +
        '</div>' +
      '</div>' +
      '<div style="background:rgba(217,119,6,0.1);border:1px solid rgba(217,119,6,0.3);border-radius:8px;padding:5px 10px;text-align:center;">' +
        '<div style="font-size:8px;color:#92400e;font-family:Cairo,Almarai,sans-serif;">مميزات</div>' +
        '<div style="font-size:11px;font-weight:800;color:#d97706;font-family:Cairo,Almarai,sans-serif;">✨ حصرية</div>' +
      '</div>';
    container.appendChild(goldBar);

    var scrollWrap = document.createElement('div');
    scrollWrap.style.cssText = 'flex:1;overflow-y:auto;padding:12px;display:flex;flex-direction:column;gap:12px;direction:rtl;';
    container.appendChild(scrollWrap);

    renderSongCard(scrollWrap, gold);
    renderColorCard(scrollWrap, gold, myColor);
  }

  // ---- قسم الأغنية ----
  function renderSongCard(parent, gold) {
    var wrap = document.createElement('div');
    wrap.style.cssText =
      'background:#fff;border-radius:14px;overflow:hidden;' +
      'box-shadow:0 1px 8px rgba(0,0,0,0.06);border:1px solid #f1f5f9;direction:rtl;';

    var hd = document.createElement('div');
    hd.style.cssText =
      'padding:12px 14px 10px;display:flex;align-items:center;gap:8px;' +
      'border-bottom:1px solid #f1f5f9;';
    hd.innerHTML =
      '<span style="font-size:18px;">🎵</span>' +
      '<div style="flex:1;">' +
        '<div style="font-size:12px;font-weight:900;color:#1e293b;font-family:Cairo,Almarai,sans-serif;">أغنية الملف الشخصي</div>' +
        '<div style="font-size:9px;color:#94a3b8;font-family:Cairo,Almarai,sans-serif;margin-top:1px;">تُشغَّل عند زيارة ملفك</div>' +
      '</div>' +
      (state.songPurchased
        ? '<div style="background:#dcfce7;border:1px solid #86efac;border-radius:20px;padding:2px 9px;font-size:9px;font-weight:700;color:#166534;font-family:Cairo,Almarai,sans-serif;">✓ مفعّل</div>'
        : '<div style="background:#fef3c7;border:1px solid #fcd34d;border-radius:20px;padding:2px 9px;font-size:9px;font-weight:700;color:#92400e;font-family:Cairo,Almarai,sans-serif;">' + SONG_PRICE.toLocaleString('ar') + ' 💰</div>'
      );
    wrap.appendChild(hd);

    var body = document.createElement('div');
    body.style.cssText = 'padding:10px 14px 12px;';

    if (!state.songPurchased) {
      var canBuy = gold >= SONG_PRICE;
      var btn = document.createElement('button');
      btn.style.cssText =
        'width:100%;padding:9px 12px;border:1px solid ' + (canBuy ? '#e2e8f0' : '#f1f5f9') + ';' +
        'border-radius:9px;background:#f8fafc;color:' + (canBuy ? '#475569' : '#cbd5e1') + ';' +
        'font-family:Cairo,Almarai,sans-serif;font-size:11px;font-weight:700;' +
        'cursor:' + (canBuy ? 'pointer' : 'not-allowed') + ';' +
        'display:flex;align-items:center;justify-content:space-between;transition:all 0.15s;';
      btn.innerHTML =
        '<span>🎵 تفعيل الأغنية</span>' +
        '<span style="font-size:10px;font-weight:900;color:' + (canBuy ? '#f59e0b' : '#cbd5e1') + ';">' + SONG_PRICE.toLocaleString('ar') + ' 💰</span>';
      if (canBuy) {
        btn.onmouseenter = function(){ this.style.background='#f1f5f9'; this.style.borderColor='#cbd5e1'; };
        btn.onmouseleave = function(){ this.style.background='#f8fafc'; this.style.borderColor='#e2e8f0'; };
      }
      btn.onclick = canBuy
        ? async function(){
            deductGold(SONG_PRICE); state.songPurchased = true;
            await saveState();
            notify('fa-music','#22c55e','🎵 تم التفعيل!','يمكنك الآن رفع أغنيتك ✨');
            renderProfileTab();
          }
        : function(){ notify('fa-coins','#ef4444','رصيد غير كافٍ','تحتاج ' + SONG_PRICE.toLocaleString('ar') + ' ذهب'); };
      body.appendChild(btn);

    } else if (state.songUrl) {
      var pBox = document.createElement('div');
      pBox.style.cssText =
        'background:#f8fafc;border:1px solid #e2e8f0;border-radius:9px;padding:10px;margin-bottom:8px;';
      pBox.innerHTML =
        '<div style="display:flex;align-items:center;gap:8px;margin-bottom:6px;">' +
          '<span style="font-size:18px;">🎶</span>' +
          '<div style="flex:1;min-width:0;">' +
            '<div style="font-size:11px;font-weight:700;color:#334155;font-family:Cairo,Almarai,sans-serif;' +
              'white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + (state.songName || 'أغنيتي') + '</div>' +
            '<div style="font-size:9px;color:#22c55e;font-family:Cairo,Almarai,sans-serif;">✓ مرفوعة وجاهزة</div>' +
          '</div>' +
        '</div>';
      var aud = document.createElement('audio');
      aud.src = state.songUrl; aud.controls = true;
      aud.style.cssText = 'width:100%;height:30px;';
      pBox.appendChild(aud);
      body.appendChild(pBox);

      var btnRow = document.createElement('div');
      btnRow.style.cssText = 'display:flex;gap:6px;';

      var chgBtn = _smallBtn('<i class="fas fa-exchange-alt" style="font-size:9px;"></i> تغيير');
      chgBtn.onclick = function(){ triggerSongUpload(); };

      var saveBtn = _smallBtn('<i class="fas fa-save" style="font-size:9px;"></i> حفظ');
      saveBtn.style.color = '#16a34a';
      saveBtn.style.borderColor = '#86efac';
      saveBtn.style.background = '#f0fdf4';
      saveBtn.onmouseenter = function(){ this.style.background='#dcfce7'; this.style.borderColor='#4ade80'; this.style.color='#15803d'; };
      saveBtn.onmouseleave = function(){ this.style.background='#f0fdf4'; this.style.borderColor='#86efac'; this.style.color='#16a34a'; };
      saveBtn.onclick = async function(){
        if (!state.songUrl) { notify('fa-info-circle','#f59e0b','لا توجد أغنية','لم يتم رفع أي أغنية بعد'); return; }
        try {
          var cu = getCurrentUser();
          if (cu) { cu.songUrl = state.songUrl; cu.songName = state.songName; if (typeof saveUserData === 'function') saveUserData(); }
          await saveState();
          var self = this;
          self.innerHTML = '<i class="fas fa-check-circle" style="font-size:9px;"></i> تم!';
          self.style.background = '#dcfce7'; self.style.borderColor = '#4ade80'; self.style.color = '#15803d';
          notify('fa-check-circle','#22c55e','تم الحفظ!','تم حفظ الأغنية في ملفك بنجاح ✅');
          refreshProfileSongBtn();
          setTimeout(function(){
            self.innerHTML = '<i class="fas fa-save" style="font-size:9px;"></i> حفظ';
            self.style.background = '#f0fdf4'; self.style.borderColor = '#86efac'; self.style.color = '#16a34a';
          }, 2000);
        } catch(e) { notify('fa-times-circle','#ef4444','خطأ','فشل حفظ الأغنية'); }
      };

      var delBtn = _smallBtn('<i class="fas fa-trash-alt" style="font-size:9px;"></i> حذف');
      delBtn.style.color = '#ef4444';
      delBtn.onmouseenter = function(){ this.style.background='#fee2e2'; this.style.borderColor='#fca5a5'; this.style.color='#ef4444'; };
      delBtn.onmouseleave = function(){ this.style.background='#f8fafc'; this.style.borderColor='#e2e8f0'; this.style.color='#ef4444'; };
      delBtn.onclick = async function(){
        state.songUrl = null; state.songName = null; await saveState();
        try { var cu = getCurrentUser(); if(cu){ cu.songUrl=null; cu.songName=null; if(typeof saveUserData==='function') saveUserData(); } }catch(e){}
        notify('fa-trash','#ef4444','تم الحذف','تم حذف الأغنية');
        clearInjected();
        renderProfileTab();
      };

      btnRow.appendChild(chgBtn);
      btnRow.appendChild(saveBtn);
      btnRow.appendChild(delBtn);
      body.appendChild(btnRow);

    } else {
      var upBtn = document.createElement('button');
      upBtn.style.cssText =
        'width:100%;padding:9px 12px;border:1px dashed #bae6fd;border-radius:9px;' +
        'background:#f0f9ff;color:#0369a1;font-family:Cairo,Almarai,sans-serif;' +
        'font-size:11px;font-weight:700;cursor:pointer;' +
        'display:flex;align-items:center;justify-content:center;gap:6px;transition:all 0.15s;';
      upBtn.innerHTML = '<i class="fas fa-cloud-upload-alt" style="font-size:12px;"></i> رفع أغنية';
      upBtn.onmouseenter = function(){ this.style.background='#e0f2fe'; this.style.borderColor='#7dd3fc'; };
      upBtn.onmouseleave = function(){ this.style.background='#f0f9ff'; this.style.borderColor='#bae6fd'; };
      upBtn.onclick = function(){ triggerSongUpload(); };
      body.appendChild(upBtn);

      var hint = document.createElement('div');
      hint.style.cssText =
        'text-align:center;font-size:9px;color:#94a3b8;font-family:Cairo,Almarai,sans-serif;margin-top:5px;';
      hint.textContent = '⏱ الحد الأقصى 30 ثانية | MP3, WAV, OGG';
      body.appendChild(hint);
    }

    wrap.appendChild(body);
    parent.appendChild(wrap);
  }

  // ---- بطاقة اللون ----
  function renderColorCard(parent, gold, myColor) {
    var card = document.createElement('div');
    card.style.cssText =
      'background:#fff;border-radius:16px;overflow:hidden;' +
      'box-shadow:0 2px 12px rgba(0,0,0,0.07);border:1px solid #f1f5f9;';

    var cardHead = document.createElement('div');
    cardHead.style.cssText =
      'background:linear-gradient(135deg,#fdf4ff,#fae8ff);' +
      'padding:12px 14px;display:flex;align-items:center;gap:10px;' +
      'border-bottom:1px solid #e9d5ff;';
    cardHead.innerHTML =
      '<div style="width:40px;height:40px;background:linear-gradient(135deg,#a855f7,#c084fc);border-radius:12px;display:flex;align-items:center;justify-content:center;box-shadow:0 4px 10px rgba(168,85,247,0.3);">' +
        '<i class="fas fa-palette" style="color:#fff;font-size:16px;"></i>' +
      '</div>' +
      '<div style="flex:1;">' +
        '<div style="font-size:13px;font-weight:900;color:#581c87;font-family:Cairo,Almarai,sans-serif;">🎨 لون الملف</div>' +
        '<div style="font-size:10px;color:#7c3aed;font-family:Cairo,Almarai,sans-serif;margin-top:1px;">يراه الجميع عند زيارة ملفك</div>' +
      '</div>' +
      (state.colorPurchased
        ? '<div style="background:' + (myColor || '#f5f3ff') + ';border:1px solid #e9d5ff;border-radius:20px;padding:3px 10px;font-size:9px;font-weight:700;color:#581c87;font-family:Cairo,Almarai,sans-serif;">' + (myColor ? '✓ مفعّل' : 'اختر لوناً') + '</div>'
        : '<div style="background:#fef3c7;border:1px solid #fcd34d;border-radius:20px;padding:3px 10px;font-size:9px;font-weight:700;color:#92400e;font-family:Cairo,Almarai,sans-serif;">' + COLOR_PRICE.toLocaleString('ar') + ' 💰</div>'
      );
    card.appendChild(cardHead);

    var cardBody = document.createElement('div');
    cardBody.style.cssText = 'padding:12px 14px;';

    if (!state.colorPurchased) {
      var canBuy = gold >= COLOR_PRICE;

      var previewRow = document.createElement('div');
      previewRow.style.cssText = 'display:flex;gap:4px;margin-bottom:10px;overflow:hidden;';
      PROFILE_COLORS.slice(0,9).forEach(function(c){
        var dot = document.createElement('div');
        dot.style.cssText = 'flex:1;height:20px;border-radius:4px;background:' + c.value + ';border:1px solid rgba(0,0,0,0.06);';
        previewRow.appendChild(dot);
      });
      cardBody.appendChild(previewRow);

      cardBody.innerHTML += '<div style="font-size:10px;color:#64748b;font-family:Cairo,Almarai,sans-serif;margin-bottom:10px;line-height:1.6;">' +
        'اختر لوناً جميلاً لخلفية ملفك 🌈<br>' +
        '<span style="color:#94a3b8;font-size:9px;">18 لوناً متاحاً مع إمكانية التغميق</span>' +
        '</div>';

      var buyBtn = document.createElement('button');
      buyBtn.style.cssText =
        'width:100%;padding:11px;border:none;border-radius:12px;' +
        (canBuy
          ? 'background:linear-gradient(135deg,#a855f7,#c084fc);color:#fff;cursor:pointer;box-shadow:0 4px 12px rgba(168,85,247,0.3);'
          : 'background:#f1f5f9;color:#94a3b8;cursor:not-allowed;') +
        'font-family:Cairo,Almarai,sans-serif;font-size:12px;font-weight:800;' +
        'display:flex;align-items:center;justify-content:center;gap:8px;transition:all 0.15s;';
      buyBtn.innerHTML =
        '<i class="fas fa-' + (canBuy ? 'shopping-cart' : 'lock') + '" style="font-size:12px;"></i>' +
        '<span>' + (canBuy ? 'شراء بـ ' + COLOR_PRICE.toLocaleString('ar') + ' ذهب' : 'رصيد غير كافٍ 🔒') + '</span>';
      buyBtn.onclick = canBuy
        ? async function(){
            deductGold(COLOR_PRICE); state.colorPurchased = true;
            await saveState();
            notify('fa-palette','#a855f7','🎨 تم التفعيل!','اختر لوناً لملفك ✨');
            renderProfileTab();
          }
        : function(){ notify('fa-coins','#ef4444','رصيد غير كافٍ','تحتاج ' + COLOR_PRICE.toLocaleString('ar') + ' ذهب'); };
      cardBody.appendChild(buyBtn);

    } else {
      var selectedColor = myColor || null;

      var previewBox = document.createElement('div');
      previewBox.id = 'color-preview-box-v12';
      previewBox.style.cssText =
        'width:100%;height:50px;border-radius:12px;' +
        'background:' + (myColor || 'linear-gradient(135deg,#f8fafc,#f1f5f9)') + ';' +
        'border:1px solid rgba(0,0,0,0.08);margin-bottom:12px;' +
        'display:flex;align-items:center;justify-content:center;' +
        'transition:background 0.25s ease;position:relative;overflow:hidden;';
      previewBox.innerHTML =
        '<div style="position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:6px;">' +
          '<div style="width:28px;height:28px;border-radius:50%;background:rgba(0,0,0,0.08);' +
            'display:flex;align-items:center;justify-content:center;">' +
            '<i class="fas fa-user" style="color:rgba(0,0,0,0.25);font-size:12px;"></i></div>' +
          '<div><div style="width:60px;height:6px;border-radius:3px;background:rgba(0,0,0,0.1);margin-bottom:4px;"></div>' +
            '<div style="width:40px;height:4px;border-radius:2px;background:rgba(0,0,0,0.07);"></div></div>' +
          '<span id="color-preview-label-v12" style="position:absolute;bottom:5px;left:8px;font-size:8px;' +
            'color:rgba(0,0,0,0.3);font-family:Cairo,sans-serif;">' +
            (myColor ? '✓ اللون الحالي' : 'معاينة اللون') + '</span>' +
        '</div>';
      cardBody.appendChild(previewBox);

      var colorTitle = document.createElement('div');
      colorTitle.style.cssText = 'font-size:10px;font-weight:700;color:#64748b;font-family:Cairo,Almarai,sans-serif;margin-bottom:8px;';
      colorTitle.textContent = 'اختر اللون:';
      cardBody.appendChild(colorTitle);

      var grid = document.createElement('div');
      grid.style.cssText = 'display:grid;grid-template-columns:repeat(9,1fr);gap:4px;margin-bottom:12px;';

      PROFILE_COLORS.forEach(function(c) {
        var isActive = selectedColor === c.value;
        var cb = document.createElement('div');
        cb.title = c.label;
        cb.setAttribute('data-colorid', c.id);
        cb.setAttribute('data-colorval', c.value);
        cb.style.cssText =
          'border-radius:6px;background:' + c.value + ';' +
          'border:' + (isActive ? '2.5px solid #7c3aed' : '1.5px solid #e2e8f0') + ';' +
          'cursor:pointer;aspect-ratio:1;' +
          'transition:all 0.15s;' +
          'box-shadow:' + (isActive ? '0 0 0 3px rgba(124,58,237,0.2)' : '0 1px 3px rgba(0,0,0,0.05)') + ';';
        cb.onmouseenter = function(){ this.style.transform='scale(1.1)'; this.style.zIndex='2'; };
        cb.onmouseleave = function(){ this.style.transform=''; this.style.zIndex=''; };
        cb.onclick = function() {
          selectedColor = c.value;
          var box = document.getElementById('color-preview-box-v12');
          var lbl = document.getElementById('color-preview-label-v12');
          if (box) box.style.background = c.value;
          if (lbl) lbl.textContent = c.label + ' ' + c.emoji;
          grid.querySelectorAll('[data-colorid]').forEach(function(el){
            var isThis = el.getAttribute('data-colorid') === c.id;
            el.style.border = isThis ? '2.5px solid #7c3aed' : '1.5px solid #e2e8f0';
            el.style.boxShadow = isThis ? '0 0 0 3px rgba(124,58,237,0.2)' : '0 1px 3px rgba(0,0,0,0.05)';
          });
          var dv = parseInt(document.getElementById('dark-slider-v12') ? document.getElementById('dark-slider-v12').value : 0);
          if (dv > 0) {
            var darkened = darkenHex(c.value, dv/100);
            var box2 = document.getElementById('color-preview-box-v12');
            if (box2) box2.style.background = darkened;
          }
        };
        grid.appendChild(cb);
      });
      cardBody.appendChild(grid);

      var darkCard = document.createElement('div');
      darkCard.style.cssText =
        'background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:10px 12px;margin-bottom:12px;';

      var darkTop = document.createElement('div');
      darkTop.style.cssText = 'display:flex;align-items:center;justify-content:space-between;margin-bottom:8px;';
      darkTop.innerHTML =
        '<span style="font-size:10px;font-weight:700;color:#475569;font-family:Cairo,Almarai,sans-serif;">' +
          '🌑 تغميق اللون' +
        '</span>' +
        '<span id="dark-val-v12" style="background:linear-gradient(135deg,#1e293b,#334155);color:#fff;' +
          'font-size:9px;font-weight:800;font-family:Cairo,sans-serif;padding:2px 8px;border-radius:10px;">' +
          (state.colorDark || 0) + '%</span>';
      darkCard.appendChild(darkTop);

      var slider = document.createElement('input');
      slider.type = 'range'; slider.id = 'dark-slider-v12';
      slider.min = '0'; slider.max = '70'; slider.step = '5';
      slider.value = String(state.colorDark || 0);
      slider.style.cssText =
        'width:100%;height:3px;border-radius:3px;outline:none;cursor:pointer;' +
        '-webkit-appearance:none;appearance:none;' +
        'background:linear-gradient(to left, #1e293b ' + (state.colorDark||0) + '%, #e2e8f0 ' + (state.colorDark||0) + '%);';
      slider.oninput = function() {
        var val = parseInt(this.value);
        state.colorDark = val;
        this.style.background = 'linear-gradient(to left, #1e293b ' + val + '%, #e2e8f0 ' + val + '%)';
        this.style.height = '3px';
        var lbl = document.getElementById('dark-val-v12');
        if (lbl) lbl.textContent = val + '%';
        if (selectedColor) {
          var f = darkenHex(selectedColor, val/100);
          var box = document.getElementById('color-preview-box-v12');
          if (box) box.style.background = f;
        }
      };
      darkCard.appendChild(slider);

      var sliderHint = document.createElement('div');
      sliderHint.style.cssText = 'display:flex;justify-content:space-between;margin-top:5px;';
      sliderHint.innerHTML =
        '<span style="font-size:8px;color:#94a3b8;font-family:Cairo,sans-serif;">فاتح</span>' +
        '<span style="font-size:8px;color:#94a3b8;font-family:Cairo,sans-serif;">داكن</span>';
      darkCard.appendChild(sliderHint);
      cardBody.appendChild(darkCard);

      var btnRow2 = document.createElement('div');
      btnRow2.style.cssText = 'display:flex;gap:8px;';

      var saveColorBtn = document.createElement('button');
      saveColorBtn.style.cssText =
        'flex:2;padding:12px 0;border:none;border-radius:12px;' +
        'background:linear-gradient(135deg,#a855f7,#7c3aed);color:#fff;' +
        'font-family:Cairo,Almarai,sans-serif;font-size:12px;font-weight:800;cursor:pointer;' +
        'display:flex;align-items:center;justify-content:center;gap:6px;' +
        'box-shadow:0 4px 12px rgba(124,58,237,0.3);transition:all 0.15s;';
      saveColorBtn.innerHTML = '<i class="fas fa-check" style="font-size:11px;"></i> حفظ اللون';
      saveColorBtn.onmouseenter = function(){ this.style.opacity='0.9'; this.style.transform='translateY(-1px)'; };
      saveColorBtn.onmouseleave = function(){ this.style.opacity='1'; this.style.transform=''; };
      saveColorBtn.onclick = async function() {
        if (!selectedColor) {
          notify('fa-info-circle','#f59e0b','اختر لوناً','لم تختر أي لون بعد');
          return;
        }
        var finalColor = darkenHex(selectedColor, (state.colorDark||0)/100);
        var cu = getCurrentUser();
        if (cu) {
          cu.profileBgColor = finalColor;
          try { if (typeof saveUserData === 'function') saveUserData(); } catch(e){}
        }
        state.colorPurchased = true;
        await saveState();
        // تطبيق اللون على ملفي أنا فقط
        applyOpenProfileColor();
        _applyColorDirectlyToDOM(finalColor);
        var saveIcon = this;
        saveIcon.innerHTML = '<i class="fas fa-check-circle" style="font-size:11px;"></i> تم الحفظ!';
        saveIcon.style.background = 'linear-gradient(135deg,#22c55e,#16a34a)';
        notify('fa-check-circle','#a855f7','🎨 تم الحفظ!','تم تطبيق اللون على ملفك الشخصي ✅');
        setTimeout(function(){
          saveIcon.innerHTML = '<i class="fas fa-check" style="font-size:11px;"></i> حفظ اللون';
          saveIcon.style.background = 'linear-gradient(135deg,#a855f7,#7c3aed)';
        }, 2000);
        setTimeout(renderProfileTab, 2200);
      };
      btnRow2.appendChild(saveColorBtn);

      if (myColor) {
        var removeBtn = document.createElement('button');
        removeBtn.style.cssText =
          'flex:1;padding:12px 0;border:1px solid #e2e8f0;border-radius:12px;' +
          'background:#f8fafc;color:#64748b;' +
          'font-family:Cairo,Almarai,sans-serif;font-size:11px;font-weight:700;cursor:pointer;transition:all 0.15s;';
        removeBtn.innerHTML = '<i class="fas fa-times" style="font-size:10px;"></i> إزالة';
        removeBtn.onmouseenter = function(){ this.style.background='#fee2e2'; this.style.color='#ef4444'; this.style.borderColor='#fca5a5'; };
        removeBtn.onmouseleave = function(){ this.style.background='#f8fafc'; this.style.color='#64748b'; this.style.borderColor='#e2e8f0'; };
        removeBtn.onclick = async function() {
          saveColorToUser(null);
          state.colorDark = 0;
          await saveState();
          removeColorStyle();
          notify('fa-times','#94a3b8','تمت الإزالة','تمت إزالة لون ملفك');
          renderProfileTab();
        };
        btnRow2.appendChild(removeBtn);
      }
      cardBody.appendChild(btnRow2);
    }

    card.appendChild(cardBody);
    parent.appendChild(card);
  }

  // ---- زر صغير ناعم ----
  function _smallBtn(html) {
    var btn = document.createElement('button');
    btn.style.cssText =
      'flex:1;padding:7px 0;border:1px solid #e2e8f0;border-radius:8px;' +
      'background:#f8fafc;color:#64748b;font-family:Cairo,Almarai,sans-serif;' +
      'font-size:10px;font-weight:700;cursor:pointer;transition:all 0.15s;' +
      'display:flex;align-items:center;justify-content:center;gap:4px;';
    btn.innerHTML = html;
    btn.onmouseenter = function(){ this.style.background='#f1f5f9'; this.style.borderColor='#cbd5e1'; };
    btn.onmouseleave = function(){ this.style.background='#f8fafc'; this.style.borderColor='#e2e8f0'; };
    return btn;
  }

  // ---- رفع الأغنية ----
  function triggerSongUpload() {
    var input = document.createElement('input');
    input.type = 'file'; input.accept = 'audio/*';
    input.style.display = 'none';
    document.body.appendChild(input);
    input.onchange = async function() {
      var file = input.files[0]; input.remove();
      if (!file) return;
      var objectUrl = URL.createObjectURL(file);
      var audioEl = document.createElement('audio');
      audioEl.src = objectUrl;
      audioEl.onloadedmetadata = async function() {
        URL.revokeObjectURL(objectUrl);
        if (audioEl.duration > 31) {
          notify('fa-times-circle','#ef4444','الأغنية طويلة','الحد الأقصى 30 ثانية - الأغنية ' + Math.round(audioEl.duration) + 'ث');
          return;
        }
        notify('fa-spinner','#3b82f6','⏳ جاري الرفع...','يرجى الانتظار');
        try {
          var uploaded = await miniappsAI.uploadFile(file);
          state.songUrl = uploaded.publicUrl;
          state.songName = file.name.replace(/\.[^.]+$/, '');
          await saveState();
          try {
            var cu = getCurrentUser();
            if (cu) {
              cu.songUrl = state.songUrl; cu.songName = state.songName;
              if (typeof saveUserData === 'function') saveUserData();
            }
          } catch(e){}
          notify('fa-check-circle','#22c55e','🎵 تم الرفع!','تمت إضافة أغنيتك بنجاح ✅');
          renderProfileTab();
          // بعد الرفع: أعد تعيين viewing للمستخدم الحالي لكي يرى زر الأغنية
          var cu2 = getCurrentUser();
          if (cu2) setViewingUser(cu2);
          refreshProfileSongBtn();
        } catch(err) {
          notify('fa-times-circle','#ef4444','فشل الرفع','حدث خطأ أثناء رفع الأغنية');
        }
      };
      audioEl.onerror = function() {
        URL.revokeObjectURL(objectUrl);
        notify('fa-times-circle','#ef4444','خطأ','تعذر قراءة ملف الصوت');
      };
    };
    input.click();
  }

  // =============================================
  // تثبيت
  // =============================================
  var _attempts = 0;
  function tryInstall() {
    window.switchStoreTab = newSwitchStoreTab;
    var f = document.getElementById('store-tab-frame');
    var p = document.getElementById('store-tab-profile');
    if (f && p) { installSwitchStoreTab(); return; }
    _attempts++;
    if (_attempts < 60) setTimeout(tryInstall, 200);
  }

  async function init() {
    await loadState();
    tryInstall();
    watchProfileModal();
    watchProfileContent();
    hookOpenProfileFunctions();
    setTimeout(function() { startProfileObserver(); }, 1500);
    setTimeout(function() { startProfileObserver(); }, 3000);
    setTimeout(applyOpenProfileColor, 2000);
    setTimeout(hookOpenProfileFunctions, 2000);
    setTimeout(hookOpenProfileFunctions, 4000);
    console.log('✅ profile-store-patch v17: جاهز - عزل البيانات مُفعَّل');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function(){ setTimeout(init, 300); });
  } else {
    setTimeout(init, 300);
  }

})();

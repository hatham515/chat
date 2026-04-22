/**
 * frame-engine.js v10 - FINAL FIX
 * ================================
 * ★ لا يلف renderMessages أبداً
 * ★ لا يستدعي renderMessages أبداً
 * ★ MutationObserver يطبق الإطارات على DOM فقط بدون إعادة render
 */
(function () {
  'use strict';
  if (window.__frameEngineV10) return;
  window.__frameEngineV10 = true;
  window.__frameEngineV9  = true;
  window.__frameEngineV8  = true;
  window.__frameEngineV7  = true;

  window.userFrames = window.userFrames || {};

  var _activeFrameUid = null;

  // ===== CSS =====
  function injectCSS() {
    if (document.getElementById('frame-engine-css')) return;
    var s = document.createElement('style');
    s.id = 'frame-engine-css';
    s.textContent = [
      '[data-frame-for] { overflow:visible !important; position:relative !important; }',
      '.chat-frame-overlay { pointer-events:none !important; user-select:none !important; }',
      '.msg-bubble-avatar { overflow:visible !important; position:relative !important; }',
      '.frame-avatar-wrap { overflow:visible !important; position:relative !important; display:inline-block !important; }',
    ].join('\n');
    document.head.appendChild(s);
  }

  // ===== جلب URL الإطار =====
  function getFrameUrl(frameId) {
    if (!frameId) return null;
    if (window.framesCache && window.framesCache[frameId]) return window.framesCache[frameId];
    if (window.FramesSystem) {
      var list = window.FramesSystem.getList ? window.FramesSystem.getList() : [];
      var f = list.find(function(x){ return x.id === frameId; });
      if (f) return f.url;
    }
    return null;
  }

  // ===== جلب currentUser =====
  function getCurrentUser() {
    try { if (typeof currentUser !== 'undefined' && currentUser) return currentUser; } catch(e) {}
    return window.currentUser || null;
  }

  function getCurrentUid() {
    var cu = getCurrentUser();
    if (!cu) return null;
    var uid = String(cu.id || cu.uid || '').trim();
    return (uid && uid !== 'undefined' && uid !== 'null') ? uid : null;
  }

  // ===== مسح إطار عند تبديل الحساب =====
  function clearFrameForUid(uid) {
    if (!uid) return;
    delete window.userFrames[uid];
    var cu = getCurrentUser();
    if (cu && String(cu.id || '') === uid) {
      cu.frame = null; cu.frameId = null;
      cu.frameUrl = null; cu.selectedFrame = null;
    }
  }

  function watchAccountSwitch() {
    setInterval(function() {
      var uid = getCurrentUid();
      if (!uid) return;
      if (_activeFrameUid && _activeFrameUid !== uid) {
        clearFrameForUid(uid);
        setTimeout(function() {
          applyToSidebars();
          applyToChatBubbles();
        }, 300);
      }
      _activeFrameUid = uid;
    }, 2000);

    document.addEventListener('accountSwitch', function(e) {
      var newUid = e && e.detail && e.detail.newUid ? e.detail.newUid : getCurrentUid();
      if (newUid) clearFrameForUid(newUid);
    });
  }

  // ===== جلب frameId للمستخدم =====
  function getUserFrameId(userId) {
    if (!userId) return null;
    var uid = String(userId);

    if (window.userFrames[uid]) return window.userFrames[uid];

    try {
      if (typeof members !== 'undefined' && Array.isArray(members)) {
        var m = members.find(function(x){ return String(x.id) === uid; });
        if (m && m.frame) return m.frame;
      }
    } catch(e) {}

    try {
      var cu = getCurrentUser();
      if (cu && cu.id && String(cu.id) === uid) {
        if (_activeFrameUid && _activeFrameUid !== uid) return null;
        var myFrame = window.StoreFrames ? window.StoreFrames.getActive() : null;
        if (myFrame) return myFrame;
      }
    } catch(e) {}

    return null;
  }

  function measureEl(el) {
    if (!el) return 0;
    var rect = el.getBoundingClientRect();
    var w = rect.width || el.offsetWidth || el.clientWidth || 0;
    var h = rect.height || el.offsetHeight || el.clientHeight || 0;
    return Math.max(w, h);
  }

  // ===== تطبيق إطار على عنصر =====
  function applyFrameToEl(el, frameUrl, framePx) {
    if (!el) return;
    if (el.id === 'user-avatar-sm') return;

    var old = el.querySelector(':scope > .chat-frame-overlay');

    if (!frameUrl) {
      if (old) old.remove();
      return;
    }

    if (old) old.remove();

    el.style.position = 'relative';
    el.style.overflow  = 'visible';

    var px = (framePx || 80) + 'px';

    var img = document.createElement('img');
    img.className = 'chat-frame-overlay';
    img.src = frameUrl;
    Object.assign(img.style, {
      position:      'absolute',
      top:           '50%',
      left:          '50%',
      transform:     'translate(-50%,-50%)',
      width:         px,
      height:        px,
      objectFit:     'contain',
      pointerEvents: 'none',
      zIndex:        '10',
      borderRadius:  '0',
      display:       'block'
    });
    img.onerror = function(){ img.remove(); };
    el.appendChild(img);
  }

  // ===== 1) القوائم الجانبية =====
  function applyToSidebars() {
    document.querySelectorAll('[data-frame-for]').forEach(function(wrap) {
      var uid = wrap.getAttribute('data-frame-for');
      if (!uid) return;
      var frameId = getUserFrameId(uid);
      if (!frameId) {
        var old = wrap.querySelector(':scope > .chat-frame-overlay');
        if (old) old.remove();
        return;
      }
      var frameUrl = getFrameUrl(frameId);
      if (!frameUrl) {
        var old2 = wrap.querySelector(':scope > .chat-frame-overlay');
        if (old2) old2.remove();
        return;
      }
      var avEl = wrap.querySelector('.member-avatar, [class*="avatar"], img');
      var avPx = measureEl(avEl) || measureEl(wrap) || 48;
      applyFrameToEl(wrap, frameUrl, avPx + 24);
      var ov = wrap.querySelector(':scope > .chat-frame-overlay');
      if (ov) ov.style.marginTop = '-4px';
    });
  }

  // ===== 2) فقاعات الشات =====
  function applyToChatBubbles() {
    var container = document.getElementById('messages-container');
    if (!container) return;

    container.querySelectorAll('.msg-bubble-avatar').forEach(function(bubbleAvatar) {
      var wrapper  = bubbleAvatar.closest('.msg-wrapper[data-author-id]');
      var authorId = wrapper ? wrapper.getAttribute('data-author-id') : null;
      if (!authorId) return;

      var frameId  = getUserFrameId(authorId);
      if (!frameId) {
        var oldF = bubbleAvatar.querySelector(':scope > .chat-frame-overlay');
        if (oldF) oldF.remove();
        return;
      }
      var frameUrl = getFrameUrl(frameId);
      if (!frameUrl) {
        var oldF2 = bubbleAvatar.querySelector(':scope > .chat-frame-overlay');
        if (oldF2) oldF2.remove();
        return;
      }

      var existingFrame = bubbleAvatar.querySelector(':scope > .chat-frame-overlay');
      var fPx = 59;
      if (existingFrame && existingFrame.src === frameUrl &&
          existingFrame.style.width === fPx + 'px') return;

      applyFrameToEl(bubbleAvatar, frameUrl, fPx);
      var ov = bubbleAvatar.querySelector(':scope > .chat-frame-overlay');
      if (ov) ov.style.marginTop = '-4px';
    });
  }

  // ===== 3) نافذة الملف الشخصي =====
  function applyToPopups() {
    var selectors = [
      '#profile_content','#profile_modal','.profile_modal_in',
      '.profile-popup','.member-profile-popup'
    ];
    selectors.forEach(function(sel) {
      try {
        document.querySelectorAll(sel).forEach(function(popup) {
          if (!popup || popup.style.display === 'none') return;
          var uid = popup.getAttribute('data-user-id') || popup.getAttribute('data-uid') ||
                    popup.getAttribute('data-id') || popup.getAttribute('data-member-id');
          var avatarEls = popup.querySelectorAll(
            '.profile-avatar, .member-avatar, .popup-avatar, ' +
            '[class*="profile-img"], [class*="avatar-wrap"], img[class*="avatar"]'
          );
          avatarEls.forEach(function(avEl) {
            if (avEl.id === 'user-avatar-sm') return;
            if (avEl.closest('#chat_head')) return;
            var resolvedUid = uid;
            if (!resolvedUid) {
              var p = avEl;
              while (p && !resolvedUid) {
                resolvedUid = p.getAttribute('data-user-id') || p.getAttribute('data-uid') ||
                              p.getAttribute('data-id') || p.getAttribute('data-member-id');
                p = p.parentElement;
              }
            }
            if (!resolvedUid) return;
            var frameId  = getUserFrameId(resolvedUid);
            var frameUrl = getFrameUrl(frameId);
            var existing = avEl.querySelector(':scope > .chat-frame-overlay');
            if (existing) {
              if (!frameUrl) { existing.remove(); return; }
              if (existing.src === frameUrl) return;
            } else if (!frameUrl) { return; }
            var avPx = measureEl(avEl) || 80;
            var wp = avEl.parentElement;
            if (wp) { wp.style.overflow = 'visible'; wp.style.position = 'relative'; }
            applyFrameToEl(avEl, frameUrl, avPx + 30);
          });
        });
      } catch(e) {}
    });
  }

  // ===== اعتراض showMemberPopup =====
  function patchPopupFunctions() {
    ['showMemberPopup','showProfilePopup','showUserPopup','showProfile',
     'openProfile','showSelfProfile','showSelfProfilePopup'].forEach(function(fnName) {
      if (typeof window[fnName] !== 'function' || window[fnName].__frameEngineV10) return;
      var orig = window[fnName];
      window[fnName] = function() {
        var result = orig.apply(this, arguments);
        setTimeout(applyToPopups, 100);
        setTimeout(applyToPopups, 400);
        return result;
      };
      window[fnName].__frameEngineV10 = true;
    });
  }

  // ===== API العامة =====
  window.FrameEngine = {
    applyMyFrame: function(frameId) {
      try {
        var cu = getCurrentUser();
        if (cu && cu.id) {
          if (frameId) { window.userFrames[String(cu.id)] = frameId; cu.frame = frameId; }
          else { delete window.userFrames[String(cu.id)]; if (cu.frame !== undefined) cu.frame = null; }
        }
      } catch(e) {}
      applyToSidebars();
      applyToChatBubbles();
      setTimeout(applyToPopups, 100);
    },
    applyUserFrame: function(userId, frameId) {
      if (!userId) return;
      if (frameId) window.userFrames[String(userId)] = frameId;
      else delete window.userFrames[String(userId)];
      applyToSidebars();
      applyToChatBubbles();
      setTimeout(applyToPopups, 100);
    },
    clearUserFrame: function(userId) {
      if (!userId) return;
      delete window.userFrames[String(userId)];
      var cu = getCurrentUser();
      if (cu && String(cu.id || '') === String(userId)) {
        cu.frame = null; cu.frameId = null;
      }
      applyToSidebars();
      applyToChatBubbles();
    },
    refresh: function() {
      applyToSidebars();
      applyToChatBubbles();
      applyToPopups();
    }
  };

  // ===== MutationObserver - يطبق الإطارات فقط على العناصر الجديدة =====
  function startObserver() {
    var pending = false;
    function flush() {
      pending = false;
      applyToSidebars();
      applyToChatBubbles();
    }
    var observer = new MutationObserver(function(mutations) {
      if (pending) return;
      var relevant = false;
      for (var i = 0; i < mutations.length; i++) {
        var added = mutations[i].addedNodes;
        for (var j = 0; j < added.length; j++) {
          var node = added[j];
          if (node.nodeType !== 1) continue;
          var cls = (node.className && typeof node.className === 'string') ? node.className : '';
          if (
            cls.indexOf('msg') !== -1 || cls.indexOf('member') !== -1 ||
            cls.indexOf('avatar') !== -1 ||
            (node.querySelector && node.querySelector('[data-frame-for],[data-author-id]'))
          ) { relevant = true; break; }
        }
        if (relevant) break;
      }
      if (relevant) {
        pending = true;
        setTimeout(flush, 150);
      }
    });
    observer.observe(document.body, { childList: true, subtree: true });
  }

  // ===== اعتراض appendMessage فقط (لا renderMessages) =====
  function patchAppendMessage() {
    var orig = window.appendMessage;
    if (typeof orig !== 'function' || orig.__frameEngineV10) return;
    window.appendMessage = function() {
      var result = orig.apply(this, arguments);
      setTimeout(applyToChatBubbles, 80);
      return result;
    };
    window.appendMessage.__frameEngineV10 = true;
  }

  // ===== تشغيل =====
  function init() {
    injectCSS();
    watchAccountSwitch();
    startObserver();

    setTimeout(function() {
      applyToSidebars();
      applyToChatBubbles();
      applyToPopups();
    }, 500);

    [1000, 3000, 6000].forEach(function(t) {
      setTimeout(function() {
        patchAppendMessage();
        patchPopupFunctions();
      }, t);
    });

    console.log('✅ frame-engine.js v10 - لا يلف renderMessages أبداً');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    setTimeout(init, 200);
  }
})();

/**
 * welcome-system-patch.js v12
 * ============================
 * ✅ لا يمس visibility أو display أبداً
 * ✅ لا يمس renderMessages أبداً
 * ✅ فقط: رسائل الترحيب + دخول/خروج أعضاء عبر DOM append مباشرة
 */
(function () {
  'use strict';
  if (window.__welcomeSystemPatchV12) return;
  window.__welcomeSystemPatchV12 = true;
  window.__welcomeSystemPatchV11 = true;
  window.__welcomeSystemPatchV10 = true;
  window.__welcomeSystemPatchV9  = true;
  window.__welcomeSystemPatchV8  = true;
  window.__welcomeSystemPatch    = true;

  var _knownMembers    = {};
  var _initialized     = false;
  var _chatVisible     = false;
  var _selfId          = null;
  var _currentRoom     = null;
  var _domObserver     = null;
  var _diffTimer       = null;
  var _lastSnapshot    = '';
  var _membersHookTimer= null;

  function getMemberName(m) {
    if (!m) return 'عضو';
    return m.name || m.username || m.displayName || m.nick || 'عضو';
  }

  function getGender(m) {
    if (!m) return 'male';
    var g = String(m.gender || m.sex || '').toLowerCase();
    if (g === 'girl' || g === 'female' || g === 'f' || g === 'أنثى') return 'female';
    return 'male';
  }

  function getCurrentRoom() {
    try { if (typeof currentRoom !== 'undefined') return currentRoom; } catch(e) {}
    return window.currentRoom || 'general';
  }

  function getSelfId() {
    try {
      var cu = window.currentUser || null;
      if (cu) return cu.id || cu.uid || _selfId;
    } catch(e) {}
    return _selfId;
  }

  function getRoomName(roomId) {
    try {
      if (typeof ROOMS !== 'undefined' && Array.isArray(ROOMS)) {
        var r = ROOMS.find(function(x) { return x.id === roomId; });
        if (r) return r.name;
      }
    } catch(e) {}
    var names = {
      general: 'الغرفة العامة',
      welcome: 'غرفة الترحيب',
      support: 'غرفة الدعم',
      vip:     'غرفة VIP',
      games:   'غرفة الألعاب'
    };
    return names[roomId] || String(roomId || 'الغرفة');
  }

  function insertMention(name) {
    var input = document.getElementById('message-input');
    if (!input) return;
    input.value = (input.value || '') + '@' + name + ' ';
    input.focus();
    try { input.dispatchEvent(new Event('input', { bubbles: true })); } catch(e) {}
  }

  function buildWelcomeHTML(text, isGreen, memberName, type, roomName) {
    var color = isGreen
      ? 'background:rgba(34,197,94,0.12);border:1px solid rgba(34,197,94,0.3);color:#15803d;'
      : 'background:rgba(239,68,68,0.10);border:1px solid rgba(239,68,68,0.25);color:#b91c1c;';

    var innerHtml = '';

    if ((type === 'join' || type === 'self') && memberName) {
      var roomLabel = roomName ? ' في ' + roomName : ' في الغرفة';
      var icon = type === 'self' ? '👋' : '🟢';
      innerHtml =
        '<span>' + icon + ' أهلاً بك </span>' +
        '<span class="ws-name-btn" ' +
          'data-ws-name="' + memberName.replace(/"/g, '') + '" ' +
          'style="cursor:pointer;text-decoration:underline;text-decoration-style:dotted;' +
          'border-radius:6px;padding:2px 7px;color:inherit;font-weight:900;background:rgba(0,0,0,0.06);">' +
          memberName +
        '</span>' +
        '<span>' + roomLabel + '</span>';
    } else {
      innerHtml = '<span>' + text + '</span>';
    }

    return (
      '<div class="ws-msg-row" data-ws="1" ' +
        'style="display:flex;align-items:center;justify-content:center;margin:4px 8px;">' +
        '<div style="display:inline-flex;align-items:center;gap:4px;flex-wrap:wrap;' +
          'justify-content:center;padding:5px 16px;border-radius:20px;' +
          'font-family:Almarai,Cairo,sans-serif;font-size:12px;font-weight:700;' +
          'direction:rtl;max-width:90%;text-align:center;' + color + '">' +
          innerHtml +
        '</div>' +
      '</div>'
    );
  }

  function bindNameClick(el) {
    if (!el) return;
    var btn = el.querySelector ? el.querySelector('.ws-name-btn') : null;
    if (btn) {
      btn.addEventListener('click', function(e) {
        e.stopPropagation();
        insertMention(this.getAttribute('data-ws-name') || this.textContent);
      });
    }
  }

  // ★ إضافة رسالة ترحيب في الأعلى - مباشرة في DOM بدون لمس renderMessages
  function prependToDom(html) {
    var c = document.getElementById('messages-container');
    if (!c) return;
    // لا تكرر نفس الرسالة
    var existing = c.querySelector('[data-ws="1"]');
    if (existing && existing.textContent === html) return;
    var tmp = document.createElement('div');
    tmp.innerHTML = html;
    var el = tmp.firstChild;
    if (!el) return;
    bindNameClick(el);
    if (c.firstChild) {
      c.insertBefore(el, c.firstChild);
    } else {
      c.appendChild(el);
    }
  }

  // ★ إضافة رسالة في الأسفل
  function appendToDom(html) {
    var c = document.getElementById('messages-container');
    if (!c) return;
    var tmp = document.createElement('div');
    tmp.innerHTML = html;
    var el = tmp.firstChild;
    if (!el) return;
    bindNameClick(el);
    c.appendChild(el);
    requestAnimationFrame(function() { c.scrollTop = c.scrollHeight; });
  }

  function showWelcomeMsg(text, isGreen, memberName, type, roomName, isTop) {
    var html = buildWelcomeHTML(text, isGreen, memberName, type, roomName);
    if (isTop) {
      prependToDom(html);
    } else {
      appendToDom(html);
    }
  }

  // ─────────────────────────────────────────────
  // قراءة الأعضاء من DOM
  // ─────────────────────────────────────────────
  function readMembersFromDOM() {
    var listEl = document.getElementById('members-list');
    if (!listEl) return null;
    var nameEls = listEl.querySelectorAll('.member-name[data-uid]');
    if (!nameEls.length) return null;

    var list = [], seen = {};
    nameEls.forEach(function(el) {
      var uid = el.getAttribute('data-uid') || '';
      if (!uid || seen[uid]) return;
      seen[uid] = true;
      var rawName = el.textContent || '';
      var name = rawName
        .replace(/[\u{1F300}-\u{1FFFF}]/gu, '')
        .replace(/[^\u0600-\u06FFa-zA-Z0-9\s_@#]/g, '')
        .trim();
      if (!name) name = rawName.trim().slice(0, 20);
      if (!name) return;
      var gender = 'male';
      var item = el.closest('.member-item');
      if (item) {
        var avEl = item.querySelector('.member-avatar');
        if (avEl && avEl.classList.contains('girl')) gender = 'female';
      }
      list.push({ id: uid, name: name, gender: gender });
    });
    return list.length > 0 ? list : null;
  }

  function diffMembers(newList) {
    if (!newList || !newList.length) return;

    if (!_initialized) {
      newList.forEach(function(m) { if (m.id) _knownMembers[m.id] = m; });
      _initialized = true;
      return;
    }

    var newMap = {};
    newList.forEach(function(m) { if (m.id) newMap[m.id] = m; });
    var selfId = getSelfId();
    var roomName = getRoomName(getCurrentRoom());

    Object.keys(newMap).forEach(function(k) {
      if (!_knownMembers[k] && k !== selfId) {
        showWelcomeMsg('', true, newMap[k].name, 'join', roomName, false);
      }
    });

    Object.keys(_knownMembers).forEach(function(k) {
      if (!newMap[k] && k !== selfId) {
        var m = _knownMembers[k];
        var g = m.gender || 'male';
        showWelcomeMsg(
          '🔴 ' + m.name + (g === 'female' ? ' غادرت الغرفة' : ' غادر الغرفة'),
          false, m.name, 'leave', '', false
        );
      }
    });

    _knownMembers = newMap;
  }

  function resetTracking() {
    _knownMembers = {};
    _initialized  = false;
  }

  function observeMembersList() {
    var listEl = document.getElementById('members-list');
    if (!listEl || _domObserver) return;

    _domObserver = new MutationObserver(function() {
      if (_diffTimer) clearTimeout(_diffTimer);
      _diffTimer = setTimeout(function() {
        _diffTimer = null;
        var nameEls = listEl.querySelectorAll('.member-name[data-uid]');
        var snapshot = Array.from(nameEls)
          .map(function(el) { return el.getAttribute('data-uid') || ''; })
          .filter(Boolean).sort().join(',');
        if (snapshot === _lastSnapshot) return;
        _lastSnapshot = snapshot;
        var list = readMembersFromDOM();
        if (list && list.length > 0) diffMembers(list);
      }, 800);
    });

    _domObserver.observe(listEl, { childList: true, subtree: true });
  }

  function hookRenderMembers() {
    var orig = window.renderMembers;
    if (typeof orig !== 'function' || orig.__wsV12Hook) return;

    window.renderMembers = function() {
      var result = orig.apply(this, arguments);
      setTimeout(function() {
        var nameEls = document.querySelectorAll('#members-list .member-name[data-uid]');
        var snapshot = Array.from(nameEls)
          .map(function(el) { return el.getAttribute('data-uid') || ''; })
          .filter(Boolean).sort().join(',');
        if (snapshot !== _lastSnapshot) {
          _lastSnapshot = snapshot;
          var list = readMembersFromDOM();
          if (list && list.length > 0) diffMembers(list);
        }
      }, 400);
      return result;
    };
    window.renderMembers.__wsV12Hook = true;
  }

  function startMembersHookTimer() {
    if (_membersHookTimer) return;
    var tries = 0;
    _membersHookTimer = setInterval(function() {
      tries++;
      hookRenderMembers();
      if ((window.renderMembers && window.renderMembers.__wsV12Hook) || tries > 150) {
        clearInterval(_membersHookTimer);
      }
    }, 400);
  }

  function showSelfWelcome() {
    try {
      var cu = window.currentUser || null;
      if (!cu) return;
      var name = getMemberName(cu);
      if (!name || name === 'عضو') return;
      _selfId = cu.id || cu.uid || null;
      showWelcomeMsg('', true, name, 'self', getRoomName(getCurrentRoom()), true);
    } catch(e) {}
  }

  function injectCSS() {
    if (document.getElementById('ws-system-css-v12')) return;
    var s = document.createElement('style');
    s.id = 'ws-system-css-v12';
    s.textContent = [
      '@keyframes wsFadeIn{from{opacity:0}to{opacity:1}}',
      '.ws-msg-row{animation:wsFadeIn 0.2s ease;}'
    ].join('');
    document.head.appendChild(s);
  }

  function watchChatVisibility() {
    var chatApp = document.getElementById('chat-app');
    if (!chatApp) { setTimeout(watchChatVisibility, 500); return; }

    function onChatShown() {
      if (_chatVisible) return;
      _chatVisible = true;
      injectCSS();
      _currentRoom = getCurrentRoom();

      startMembersHookTimer();

      setTimeout(function() {
        observeMembersList();
        var list = readMembersFromDOM();
        if (list && list.length > 0) {
          list.forEach(function(m) { if (m.id) _knownMembers[m.id] = m; });
          _initialized = true;
        }
      }, 800);

      setTimeout(showSelfWelcome, 1500);
    }

    new MutationObserver(function() {
      if (chatApp.style.display !== 'none') onChatShown();
    }).observe(chatApp, { attributes: true, attributeFilter: ['style', 'class'] });

    if (chatApp.style.display !== 'none') onChatShown();
  }

  function _rebuildSnapshot() {
    return Object.keys(_knownMembers).filter(Boolean).sort().join(',');
  }

  // ─── API العامة ───
  window.welcomeSystem = {
    join: function(m) {
      var id   = m.id || m.uid || null;
      var name = getMemberName(m);
      var room = getRoomName(getCurrentRoom());
      if (id) {
        _knownMembers[id] = { id: id, name: name, gender: getGender(m) };
        _lastSnapshot = _rebuildSnapshot();
      }
      showWelcomeMsg('', true, name, 'join', room, false);
    },
    leave: function(m) {
      var id   = m.id || m.uid || null;
      var name = getMemberName(m);
      var g    = getGender(m);
      if (id) {
        delete _knownMembers[id];
        _lastSnapshot = _rebuildSnapshot();
      }
      showWelcomeMsg(
        '🔴 ' + name + (g === 'female' ? ' غادرت الغرفة' : ' غادر الغرفة'),
        false, name, 'leave', '', false
      );
    },
    reset: resetTracking,
    roomEnter: function(roomId) {
      var room = roomId || getCurrentRoom();
      showWelcomeMsg('🏠 أهلاً بك في ' + getRoomName(room), true, '', 'room', '', true);
    }
  };

  injectCSS();
  watchChatVisibility();

  console.log('✅ welcome-system-patch v12 | لا hook على renderMessages | لا visibility | DOM append فقط');

})();

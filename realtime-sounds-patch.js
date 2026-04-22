/**
 * realtime-sounds-patch.js v8 — NO-CONFLICT FINAL
 * =================================================
 * - يستدعي window.__soundCore() مباشرةً دائماً
 * - لا يلمس window.playSound إطلاقاً (main.js يملكها)
 * - كل الفحوصات (mute/settings) داخل sound-system.js فقط
 */
(function () {
  'use strict';

  if (window.__realtimeSoundsPatchV8) return;
  window.__realtimeSoundsPatchV8 = true;
  window.__realtimeSoundsPatchV7 = true;
  window.__realtimeSoundsPatchV6 = true;
  window.__realtimeSoundsPatchV5 = true;

  // الدالة الوحيدة للاستدعاء — عبر __soundCore مباشرةً
  function _play(type) {
    try {
      if (typeof window.__soundCore === 'function') {
        window.__soundCore(type);
      }
    } catch(e) {}
  }

  // ─── hook على appendMessage ───
  function hookAppendMessage() {
    if (!window.appendMessage || window.appendMessage.__soundV8) return;
    var orig = window.appendMessage;
    window.appendMessage = function(msg) {
      var result = orig.apply(this, arguments);
      try {
        if (msg && !msg.isOwn && !msg.__fromHistory) {
          var cu = window.__currentUser || window.currentUser;
          var myName = cu && (cu.name || cu.username || '');
          var txt = (msg.text || msg.message || msg.content || '').toLowerCase();
          if (myName && txt.indexOf(myName.toLowerCase()) !== -1) {
            _play('mention');
          } else {
            _play('message');
          }
        }
      } catch(e) {}
      return result;
    };
    window.appendMessage.__soundV8 = true;
    console.log('✅ [sounds v8] hook appendMessage');
  }

  // ─── hook على addNotification ───
  function hookAddNotification() {
    if (!window.addNotification || window.addNotification.__soundV8) return;
    var orig = window.addNotification;
    window.addNotification = function() {
      var result = orig.apply(this, arguments);
      try { _play('notification'); } catch(e) {}
      return result;
    };
    window.addNotification.__soundV8 = true;
    console.log('✅ [sounds v8] hook addNotification');
  }

  // ─── hook على addFriend ───
  function hookAddFriend() {
    if (!window.addFriend || window.addFriend.__soundV8) return;
    var orig = window.addFriend;
    window.addFriend = function() {
      var result = orig.apply(this, arguments);
      try { _play('friend'); } catch(e) {}
      return result;
    };
    window.addFriend.__soundV8 = true;
    console.log('✅ [sounds v8] hook addFriend');
  }

  // ─── hook على رسائل الخاص ───
  function hookPrivateMessages() {
    if (window.simulatePrivateMessage && !window.simulatePrivateMessage.__soundV8) {
      var origSim = window.simulatePrivateMessage;
      window.simulatePrivateMessage = function() {
        var result = origSim.apply(this, arguments);
        try { _play('private'); } catch(e) {}
        return result;
      };
      window.simulatePrivateMessage.__soundV8 = true;
    }

    if (window.receivePrivateMessage && !window.receivePrivateMessage.__soundV8) {
      var origRecv = window.receivePrivateMessage;
      window.receivePrivateMessage = function() {
        var result = origRecv.apply(this, arguments);
        try { _play('private'); } catch(e) {}
        return result;
      };
      window.receivePrivateMessage.__soundV8 = true;
    }

    if (window.updatePrivateBadge && !window.updatePrivateBadge.__soundV8) {
      var origBadge = window.updatePrivateBadge;
      window.updatePrivateBadge = function() {
        var result = origBadge.apply(this, arguments);
        try {
          if (window.privateMessages) {
            var hasUnread = window.privateMessages.some(function(c) { return c && c.unread > 0; });
            if (hasUnread) _play('private');
          }
        } catch(e) {}
        return result;
      };
      window.updatePrivateBadge.__soundV8 = true;
      console.log('✅ [sounds v8] hook updatePrivateBadge');
    }
  }

  // ─── MutationObserver على حاويات الخاص ───
  function hookPMReply() {
    if (window.__pmReplySoundHookedV8) return;
    if (!window.MutationObserver) return;

    var observer = new MutationObserver(function(mutations) {
      mutations.forEach(function(mutation) {
        mutation.addedNodes.forEach(function(node) {
          if (!node || node.nodeType !== 1) return;
          var isPM = (
            (node.classList && node.classList.contains('pm-msg-wrapper') && !node.classList.contains('pm-msg-wrapper-own')) ||
            (node.classList && node.classList.contains('pm-other'))
          );
          if (isPM) _play('private');
        });
      });
    });

    function observePM() {
      document.querySelectorAll('[id^="pm-messages-"]').forEach(function(c) {
        if (!c.__soundObservedV8) {
          observer.observe(c, { childList: true });
          c.__soundObservedV8 = true;
        }
      });
    }

    var domObs = new MutationObserver(function() { observePM(); });
    domObs.observe(document.body, { childList: true, subtree: true });
    observePM();
    window.__pmReplySoundHookedV8 = true;
    console.log('✅ [sounds v8] MutationObserver على حاويات الخاص');
  }

  // ─── MutationObserver على messages-container ───
  function hookRoomMessages() {
    if (window.__roomMsgSoundHookedV8) return;
    if (!window.MutationObserver) return;

    var observer = new MutationObserver(function(mutations) {
      mutations.forEach(function(mutation) {
        mutation.addedNodes.forEach(function(node) {
          if (!node || node.nodeType !== 1) return;

          var isMsg = node.classList && (
            node.classList.contains('message-bubble') ||
            node.classList.contains('msg-item') ||
            node.classList.contains('chat-message') ||
            node.classList.contains('msg-wrapper') ||
            node.classList.contains('message-item') ||
            node.getAttribute('data-msg-id')
          );
          if (!isMsg) return;

          var isOwn = node.classList.contains('own-message') ||
                      node.classList.contains('msg-own') ||
                      node.classList.contains('own') ||
                      node.getAttribute('data-own') === 'true';
          if (isOwn) return;

          var isSystem = node.classList.contains('system-message') ||
                         node.classList.contains('sys-msg') ||
                         node.getAttribute('data-system') === 'true';
          if (isSystem) return;

          var cu = window.__currentUser || window.currentUser;
          var myName = cu && (cu.name || cu.username || '');
          var txt = (node.textContent || '').toLowerCase();
          if (myName && txt.indexOf(myName.toLowerCase()) !== -1) {
            _play('mention');
          } else {
            _play('message');
          }
        });
      });
    });

    var container = document.getElementById('messages-container');
    if (container) {
      observer.observe(container, { childList: true });
      window.__roomMsgSoundHookedV8 = true;
      console.log('✅ [sounds v8] MutationObserver على messages-container');
    } else {
      var wait = new MutationObserver(function() {
        var c = document.getElementById('messages-container');
        if (c && !window.__roomMsgSoundHookedV8) {
          observer.observe(c, { childList: true });
          window.__roomMsgSoundHookedV8 = true;
          wait.disconnect();
          console.log('✅ [sounds v8] MutationObserver على messages-container (متأخر)');
        }
      });
      wait.observe(document.body, { childList: true, subtree: true });
    }
  }

  // ─── تطبيق كل الـ hooks ───
  function applyAll() {
    hookAppendMessage();
    hookAddNotification();
    hookAddFriend();
    hookPrivateMessages();
    hookPMReply();
    hookRoomMessages();
  }

  applyAll();
  setTimeout(applyAll, 500);
  setTimeout(applyAll, 2000);
  setTimeout(applyAll, 5000);

  window.addEventListener('load', function() {
    applyAll();
    setTimeout(applyAll, 1000);
  });

  // انتظار دخول المستخدم
  var _wait = setInterval(function() {
    var cu = window.__currentUser || window.currentUser;
    if (cu && cu.id) { applyAll(); clearInterval(_wait); }
  }, 1000);
  setTimeout(function() { clearInterval(_wait); }, 120000);

  console.log('✅ realtime-sounds-patch v8 — يستدعي __soundCore مباشرةً');
})();

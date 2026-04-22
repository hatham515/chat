/**
 * login-freeze-fix.js v4 REAL
 * ===========================
 * ★ لا renderMessages في emergencyShowChat أبداً
 * ★ لا renderMembers في emergencyShowChat أبداً
 * ★ لا renderRooms في emergencyShowChat أبداً
 * ★ فقط: إظهار chat-app + إخفاء login_wrap
 */
(function () {
  'use strict';
  if (window.__loginFreezeFix) return;
  window.__loginFreezeFix = true;

  var _origSetInterval   = window.setInterval;
  var _origClearInterval = window.clearInterval;
  var _origSetTimeout    = window.setTimeout;
  var _origClearTimeout  = window.clearTimeout;

  /* ================================================================
     1. فحص رؤية الشات
     ================================================================ */
  function isChatVisible() {
    var chatApp = document.getElementById('chat-app');
    if (!chatApp) return false;
    if (chatApp.style.display === 'none') return false;
    try {
      var cs = window.getComputedStyle(chatApp);
      if (cs.display === 'none' || cs.visibility === 'hidden') return false;
    } catch (e) {}
    return true;
  }

  /* ================================================================
     2. الحصول على المستخدم الحالي
     ================================================================ */
  function getRuntimeUser() {
    try { if (typeof currentUser !== 'undefined' && currentUser && currentUser.id) return currentUser; } catch (e) {}
    return window.currentUser || window.myUser || window.me || window.loggedUser || null;
  }

  function getRuntimeUserId() {
    var cu = getRuntimeUser();
    return cu ? String(cu.id || cu.uid || '') : '';
  }

  /* ================================================================
     3. متغيرات التحكم
     ================================================================ */
  var _userLoggedIn       = false;
  var _loginWatchActive   = false;
  var _loginWatchTimer    = null;
  var _initChatInProgress = false;
  var _initChatLastCall   = 0;
  var _lastInitChatUserId = '';

  function updateLoginFlag() {
    if (_userLoggedIn) {
      var currentId = getRuntimeUserId();
      if (currentId && currentId !== _lastInitChatUserId && _lastInitChatUserId !== '') {
        _initChatLastCall   = 0;
        _initChatInProgress = false;
      }
      return;
    }
    var cu = getRuntimeUser();
    if (cu && cu.id) {
      _userLoggedIn = true;
      stopLoginWatch();
    }
    if (isChatVisible()) {
      _userLoggedIn = true;
      stopLoginWatch();
    }
  }

  _origSetInterval(updateLoginFlag, 500);

  /* ================================================================
     4. منع تعدد initChat
     ================================================================ */
  function patchInitChat() {
    if (typeof window.initChat !== 'function') return false;
    if (window.initChat.__freezePatched) return true;

    var origInitChat = window.initChat;
    window.initChat = function () {
      var now       = Date.now();
      var currentId = getRuntimeUserId();

      if (currentId && currentId !== _lastInitChatUserId) {
        _initChatLastCall   = 0;
        _initChatInProgress = false;
        console.log('[login-freeze-fix] 🔄 مستخدم جديد → السماح لـ initChat (' + currentId + ')');
      }

      if (_initChatInProgress || (now - _initChatLastCall < 1500)) {
        console.warn('[login-freeze-fix] initChat مُعلَّق (استدعاء متكرر)');

        _origSetTimeout(function () {
          if (!isChatVisible()) {
            var cu = getRuntimeUser();
            if (cu && cu.id) {
              console.warn('[login-freeze-fix] 🔴 initChat مُعلَّق + مستخدم موجود → تدخل إجباري');
              emergencyShowChat();
            }
          }
        }, 800);
        return;
      }

      _initChatInProgress = true;
      _initChatLastCall   = now;
      _lastInitChatUserId = currentId;

      var unlockTimer = _origSetTimeout(function () {
        _initChatInProgress = false;
      }, 10000);

      try {
        var result = origInitChat.apply(this, arguments);
        if (result && typeof result.then === 'function') {
          result.then(
            function ()  { _initChatInProgress = false; _origClearTimeout(unlockTimer); },
            function (e) { _initChatInProgress = false; _origClearTimeout(unlockTimer); }
          );
        } else {
          _origSetTimeout(function () {
            _initChatInProgress = false;
            _origClearTimeout(unlockTimer);
          }, 500);
        }
        return result;
      } catch (e) {
        _initChatInProgress = false;
        _origClearTimeout(unlockTimer);
        console.error('[login-freeze-fix] خطأ في initChat:', e);
        emergencyShowChat();
      }
    };

    window.initChat.__freezePatched = true;
    return true;
  }

  /* ================================================================
     5. Watchdog
     ================================================================ */
  function startLoginWatch() {
    updateLoginFlag();
    if (_userLoggedIn) return;
    if (_loginWatchActive) return;

    _loginWatchActive = true;
    _loginWatchTimer  = _origSetTimeout(function () {
      checkLoginFreeze();
    }, 8000);
  }

  function stopLoginWatch() {
    _loginWatchActive = false;
    if (_loginWatchTimer) {
      _origClearTimeout(_loginWatchTimer);
      _loginWatchTimer = null;
    }
  }

  function checkLoginFreeze() {
    if (!_loginWatchActive) return;

    updateLoginFlag();
    if (_userLoggedIn) { stopLoginWatch(); return; }
    if (isChatVisible()) { _userLoggedIn = true; stopLoginWatch(); return; }

    var cu = getRuntimeUser();
    if (cu && cu.id) {
      console.warn('[login-freeze-fix] 🔴 كُشف تجمّد عند الدخول! تدخل إجباري...');
      emergencyShowChat();
      stopLoginWatch();
      return;
    }

    _loginWatchTimer = _origSetTimeout(function () {
      updateLoginFlag();
      if (_userLoggedIn || isChatVisible()) { stopLoginWatch(); return; }
      var cu2 = getRuntimeUser();
      if (cu2 && cu2.id) {
        emergencyShowChat();
      }
      stopLoginWatch();
    }, 5000);
  }

  /* ================================================================
     6. ★★★ إظهار الشات إجبارياً - بدون renderMessages أبداً ★★★
     ================================================================ */
  function emergencyShowChat() {
    var loginWrap = document.getElementById('login_wrap');
    var chatApp   = document.getElementById('chat-app');

    if (loginWrap) {
      loginWrap.style.setProperty('display', 'none', 'important');
      loginWrap.style.pointerEvents = 'none';
    }
    if (chatApp) {
      chatApp.style.setProperty('display', 'flex', 'important');
      chatApp.style.pointerEvents = 'auto';
      chatApp.style.opacity = '1';
    }

    document.body.style.removeProperty('pointer-events');
    document.body.style.pointerEvents = 'auto';
    document.body.style.overflow = '';

    // تنظيف شريط الإدخال فقط
    var mi = document.getElementById('message-input');
    if (mi) {
      mi.value = '';
      mi.placeholder = 'اكتب رسالتك...';
    }

    // ★ لا renderMessages / لا renderMembers / لا renderRooms
    // هذه الدوال تمسح الرسائل! لا نستدعيها هنا أبداً.

    console.log('[login-freeze-fix] ✅ تم إنقاذ الشاشة من التجميد');
  }

  /* ================================================================
     7. مراقبة body pointer-events
     ================================================================ */
  function watchBodyPointerEvents() {
    var checks = 0;
    var timer = _origSetInterval(function () {
      checks++;
      if (checks > 40) { _origClearInterval(timer); return; }

      updateLoginFlag();
      if (_userLoggedIn) {
        var pe = window.getComputedStyle(document.body).pointerEvents;
        if (pe === 'none') {
          document.body.style.pointerEvents = 'auto';
          console.warn('[login-freeze-fix] 🔓 إزالة pointer-events:none عن body');
        }
        _origClearInterval(timer);
      }
    }, 500);
  }

  /* ================================================================
     8. اعتراض دوال الدخول
     ================================================================ */
  function watchLoginAttempts() {
    var loginFns = [
      'openLoginForm', 'showLoginModal',
      'showRegisterModal', 'showRealRegisterModal',
      'showGuestNameModal', 'enterAsGuest',
      'loginUser', 'doLogin', 'submitLogin',
      'registerUser', 'doRegister'
    ];

    loginFns.forEach(function (fname) {
      if (typeof window[fname] !== 'function') return;
      if (window[fname].__freezeWatched) return;

      var orig = window[fname];
      window[fname] = function () {
        if (!_userLoggedIn) {
          startLoginWatch();
        }
        try { return orig.apply(this, arguments); } catch (e) {
          console.warn('[login-freeze-fix] خطأ في ' + fname + ':', e);
          stopLoginWatch();
        }
      };
      window[fname].__freezeWatched = true;
    });
  }

  /* ================================================================
     9. أحداث نجاح الدخول
     ================================================================ */
  var LOGIN_SUCCESS_EVENTS = [
    'userLoggedIn', 'chatReady', 'chatInit', 'userReady', 'appReady',
    'loginSuccess', 'authSuccess', 'userAuthenticated', 'memberJoined'
  ];

  LOGIN_SUCCESS_EVENTS.forEach(function (evName) {
    document.addEventListener(evName, function () {
      _userLoggedIn = true;
      stopLoginWatch();
      _origSetTimeout(function () {
        var cu = getRuntimeUser();
        if (cu && cu.id && !isChatVisible()) {
          emergencyShowChat();
        }
      }, 200);
    });
  });

  /* ================================================================
     10. مراقبة تغيير حساب
     ================================================================ */
  document.addEventListener('accountSwitch', function () {
    _initChatLastCall   = 0;
    _initChatInProgress = false;
    _lastInitChatUserId = '';
  });

  var _prevUserId = '';
  _origSetInterval(function () {
    var currentId = getRuntimeUserId();
    if (currentId && _prevUserId && currentId !== _prevUserId) {
      _initChatLastCall   = 0;
      _initChatInProgress = false;
      _lastInitChatUserId = '';
    }
    if (currentId) _prevUserId = currentId;
  }, 300);

  /* ================================================================
     11. Promise مرفوضة
     ================================================================ */
  window.addEventListener('unhandledrejection', function (e) {
    if (!e || !e.reason) return;
    var msg = String(e.reason.message || e.reason || '');
    if (
      msg.includes('storage') || msg.includes('Storage') ||
      msg.includes('quota')   || msg.includes('IndexedDB') ||
      msg.includes('network') || msg.includes('fetch') ||
      msg.includes('Firebase') || msg.includes('firestore')
    ) {
      e.preventDefault();
      console.warn('[login-freeze-fix] Promise مرفوضة (تجاهل):', msg.substring(0, 80));
    }
  });

  /* ================================================================
     12. التهيئة
     ================================================================ */
  function init() {
    if (!patchInitChat()) {
      var attempts = 0;
      var patchTimer = _origSetInterval(function () {
        attempts++;
        if (patchInitChat() || attempts > 30) _origClearInterval(patchTimer);
      }, 300);
    }

    watchLoginAttempts();
    _origSetTimeout(watchLoginAttempts, 1000);
    _origSetTimeout(watchLoginAttempts, 3000);

    watchBodyPointerEvents();

    _origSetInterval(function () {
      try {
        patchInitChat();
        if (!_userLoggedIn) watchLoginAttempts();
        updateLoginFlag();
      } catch (e) {}
    }, 5000);

    console.log('✅ login-freeze-fix v4: جاهز - لا renderMessages في emergencyShowChat');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.loginFreezeFix = {
    forceShowChat:  emergencyShowChat,
    stopWatch:      stopLoginWatch,
    startWatch:     startLoginWatch,
    isLoggedIn:     function () { return _userLoggedIn; },
    isChatVisible:  isChatVisible,
    resetCooldown:  function () {
      _initChatLastCall   = 0;
      _initChatInProgress = false;
      _lastInitChatUserId = '';
    }
  };

})();

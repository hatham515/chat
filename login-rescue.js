(function () {
  if (window.__fakhrLoginRescueApplied) {
    return;
  }
  window.__fakhrLoginRescueApplied = true;

  function byId(id) {
    return document.getElementById(id);
  }

  function isVisible(el) {
    if (!el) {
      return false;
    }
    var style = window.getComputedStyle ? window.getComputedStyle(el) : null;
    if (!style) {
      return el.style.display !== 'none';
    }
    return style.display !== 'none' && style.visibility !== 'hidden';
  }

  function getRuntimeUser() {
    try {
      if (typeof currentUser !== 'undefined' && currentUser) {
        return currentUser;
      }
    } catch (error) {}
    return null;
  }

  function syncVisibleState() {
    var loginWrap = byId('login_wrap');
    var chatApp = byId('chat-app');

    if (!loginWrap || !chatApp) {
      return;
    }

    if (isVisible(chatApp)) {
      loginWrap.style.display = 'none';
      chatApp.style.display = 'flex';
      return;
    }

    if (!getRuntimeUser()) {
      loginWrap.style.display = 'flex';
      chatApp.style.display = 'none';
    }
  }

  // الدالة الأساسية: تأكد أن الأزرار قابلة للنقر دائماً
  function ensureButtonsReady() {
    var loginWrap = byId('login_wrap');
    var loginAll = byId('login_all');

    if (loginWrap) {
      loginWrap.style.pointerEvents = 'auto';
      loginWrap.style.position = 'relative';
      loginWrap.style.zIndex = '10';
    }

    if (loginAll) {
      loginAll.style.pointerEvents = 'auto';
      loginAll.style.position = 'relative';
      loginAll.style.zIndex = '11';
    }

    // الأزرار الحالية في index.html
    ['login-btn', 'register-main-btn', 'guest-btn', 'register-link'].forEach(function (id) {
      var el = byId(id);
      if (!el) return;
      el.style.pointerEvents = 'auto';
      el.style.touchAction = 'manipulation';
      el.style.webkitTapHighlightColor = 'transparent';
      el.style.position = 'relative';
      el.style.zIndex = '12';
      el.style.cursor = 'pointer';
    });

    _bindLoginButtons();
  }

  var _buttonsAlreadyBound = false;

  function _bindLoginButtons() {
    if (_buttonsAlreadyBound) return;

    var loginBtn       = byId('login-btn');
    var registerBtn    = byId('register-main-btn');   // الزر الجديد
    var guestBtn       = byId('guest-btn');            // قد لا يوجد
    var registerLink   = byId('register-link');        // قد لا يوجد

    // تحقق أن على الأقل أحد الأزرار موجود
    if (!loginBtn && !registerBtn && !guestBtn && !registerLink) return;

    _buttonsAlreadyBound = true;

    // زر دخول
    if (loginBtn) {
      loginBtn.addEventListener('click', function (e) {
        try {
          if (typeof openLoginForm === 'function') {
            openLoginForm();
          } else if (window.safeChatEntry) {
            window.safeChatEntry('login', e);
          } else if (typeof showLoginModal === 'function') {
            showLoginModal();
          }
        } catch (err) {
          console.warn('[rescue] login btn error:', err);
        }
      }, { capture: false, passive: true });
    }

    // زر إنشاء حساب (الجديد)
    if (registerBtn) {
      registerBtn.addEventListener('click', function (e) {
        try {
          if (typeof showRealRegisterModal === 'function') {
            showRealRegisterModal();
          } else if (window.safeChatEntry) {
            window.safeChatEntry('register', e);
          } else if (typeof showRegisterModal === 'function') {
            showRegisterModal();
          }
        } catch (err) {
          console.warn('[rescue] register btn error:', err);
        }
      }, { capture: false, passive: true });
    }

    // زر الزائر القديم (للتوافق إن وُجد)
    if (guestBtn) {
      guestBtn.addEventListener('click', function (e) {
        try {
          if (typeof showGuestNameModal === 'function') {
            showGuestNameModal();
          } else if (window.safeChatEntry) {
            window.safeChatEntry('guest', e);
          }
        } catch (err) {
          console.warn('[rescue] guest btn error:', err);
        }
      }, { capture: false, passive: true });
    }

    // رابط التسجيل القديم (للتوافق إن وُجد)
    if (registerLink) {
      registerLink.addEventListener('click', function (e) {
        try {
          if (typeof showRealRegisterModal === 'function') {
            showRealRegisterModal();
          } else if (window.safeChatEntry) {
            window.safeChatEntry('register', e);
          } else if (typeof showRegisterModal === 'function') {
            showRegisterModal();
          }
        } catch (err) {
          console.warn('[rescue] register link error:', err);
        }
      }, { capture: false, passive: true });
    }
  }

  window.forceGuestEntry = function () {
    if (typeof showGuestNameModal === 'function') {
      showGuestNameModal();
      return true;
    }
    return false;
  };

  function boot() {
    ensureButtonsReady();
    syncVisibleState();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }

  window.addEventListener('load', function () {
    boot();
    setTimeout(syncVisibleState, 250);
  });

  window.addEventListener('pageshow', function () {
    boot();
    setTimeout(syncVisibleState, 180);
  });

  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) {
      setTimeout(syncVisibleState, 150);
    }
  });
})();

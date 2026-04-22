(function () {
  if (window.__fakhrEntryFixApplied) {
    return;
  }
  window.__fakhrEntryFixApplied = true;

  var lastActionKey = '';
  var lastActionAt = 0;
  var lastInitAttemptAt = 0;

  function byId(id) {
    return document.getElementById(id);
  }

  function getStorageApi() {
    if (window.miniappsAI && window.miniappsAI.storage) {
      return window.miniappsAI.storage;
    }

    return {
      getItem: function (key) {
        try {
          return Promise.resolve(window.localStorage ? window.localStorage.getItem(key) : null);
        } catch (error) {
          return Promise.resolve(null);
        }
      }
    };
  }

  function storageGet(key) {
    return getStorageApi().getItem(key);
  }

  function getRuntimeUser() {
    try {
      if (typeof currentUser !== 'undefined' && currentUser) {
        return currentUser;
      }
    } catch (error) {}

    return window.__fakhrEntryPendingUser || null;
  }

  function setRuntimeUser(user) {
    try {
      if (typeof currentUser !== 'undefined') {
        currentUser = user;
        return true;
      }
    } catch (error) {}

    window.__fakhrEntryPendingUser = user;
    return false;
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

  function stopEvent(event) {
    if (!event) {
      return;
    }

    if (typeof event.preventDefault === 'function') {
      event.preventDefault();
    }
    if (typeof event.stopPropagation === 'function') {
      event.stopPropagation();
    }
    if (typeof event.stopImmediatePropagation === 'function') {
      event.stopImmediatePropagation();
    }
  }

  function shouldDebounce(actionKey) {
    var now = Date.now();
    if (lastActionKey === actionKey && now - lastActionAt < 500) {
      return true;
    }

    lastActionKey = actionKey;
    lastActionAt = now;
    return false;
  }

  function ensureLoginControlsInteractive() {
    var loginWrap = byId('login_wrap');
    var loginAll = byId('login_all');
    var controls = [
      loginWrap,
      loginAll,
      byId('login-btn'),
      byId('guest-btn'),
      byId('register-link'),
      byId('register-main-btn')
    ];

    controls.forEach(function (el) {
      if (!el) {
        return;
      }

      el.style.pointerEvents = 'auto';
      el.style.touchAction = 'manipulation';
      el.style.webkitTapHighlightColor = 'transparent';
    });

    if (loginWrap) {
      loginWrap.style.position = 'relative';
      loginWrap.style.zIndex = '1200';
      loginWrap.style.pointerEvents = 'auto';
    }

    if (loginAll) {
      loginAll.style.position = 'relative';
      loginAll.style.zIndex = '1201';
      loginAll.style.pointerEvents = 'auto';
    }

    ['login-btn', 'guest-btn', 'register-link', 'register-main-btn'].forEach(function (id) {
      var control = byId(id);
      if (!control) {
        return;
      }

      control.style.position = 'relative';
      control.style.zIndex = '1202';
      control.style.pointerEvents = 'auto';
    });
  }

  function closeTransientPanels() {
    [
      'news-sidebar',
      'store-sidebar',
      'rooms-sidebar',
      'sidebar',
      'private-dropdown-panel',
      'notif-dropdown-panel',
      'friends-dropdown-panel'
    ].forEach(function (id) {
      var el = byId(id);
      if (el && el.classList) {
        el.classList.remove('open');
        el.classList.remove('active');
      }
    });

    [
      'news-sidebar-overlay',
      'store-sidebar-overlay',
      'rooms-sidebar-overlay',
      'sidebar-overlay'
    ].forEach(function (id) {
      var overlay = byId(id);
      if (overlay && overlay.classList) {
        overlay.classList.remove('open');
        overlay.classList.remove('active');
      }
    });
  }

  function forceLoginView() {
    var loginWrap = byId('login_wrap');
    var chatApp = byId('chat-app');

    ensureLoginControlsInteractive();
    closeTransientPanels();

    if (loginWrap) {
      loginWrap.style.setProperty('display', 'flex', 'important');
      loginWrap.style.setProperty('pointer-events', 'auto', 'important');
    }

    if (chatApp && !getRuntimeUser()) {
      chatApp.style.setProperty('display', 'none', 'important');
      chatApp.style.pointerEvents = 'none';
    }
  }

  function allowChatView() {
    var loginWrap = byId('login_wrap');
    var chatApp = byId('chat-app');

    if (loginWrap && getRuntimeUser()) {
      loginWrap.style.setProperty('display', 'none', 'important');
    }

    if (chatApp) {
      chatApp.style.setProperty('display', 'flex', 'important');
      chatApp.style.pointerEvents = 'auto';
    }
  }

  function openLoginUiOnce() {
    try {
      if (typeof openLoginForm === 'function') {
        openLoginForm();
        return true;
      }
    } catch (error) {
      console.warn('[entry-fix] openLoginForm failed:', error);
    }

    try {
      if (typeof showLoginModal === 'function') {
        showLoginModal();
        return true;
      }
    } catch (error) {
      console.warn('[entry-fix] showLoginModal failed:', error);
    }

    return false;
  }

  function openRegisterUiOnce() {
    try {
      if (typeof showRealRegisterModal === 'function') {
        showRealRegisterModal();
        return true;
      }
    } catch (error) {
      console.warn('[entry-fix] showRealRegisterModal failed:', error);
    }

    try {
      if (typeof showRegisterModal === 'function') {
        showRegisterModal();
        return true;
      }
    } catch (error) {
      console.warn('[entry-fix] showRegisterModal failed:', error);
    }

    return false;
  }

  function openGuestUiFallback() {
    var modal = byId('small_modal');
    var content = byId('small_modal_content');

    if (!modal || !content) {
      return false;
    }

    content.innerHTML = '<div style="padding:24px 20px;">'
      + '<h3 style="text-align:center;color:#1e293b;font-size:20px;font-weight:800;margin-bottom:20px;">دخول كزائر</h3>'
      + '<input type="text" id="guest-name-input" placeholder="اسمك (اختياري)" autocomplete="off" maxlength="20" style="width:100%;padding:13px 14px;border:1.5px solid #e2e8f0;border-radius:12px;font-family:Almarai,sans-serif;font-size:14px;color:#1e293b;outline:none;background:#f8fafc;box-sizing:border-box;margin-bottom:16px;" />'
      + '<button onclick="enterAsGuest()" style="width:100%;padding:14px;background:linear-gradient(135deg,#64748b,#475569);color:white;border:none;border-radius:12px;font-size:15px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;"><i class="fas fa-user"></i> دخول كزائر</button>'
      + '</div>';

    modal.style.display = 'flex';
    setTimeout(function () {
      var input = byId('guest-name-input');
      if (input) {
        input.focus();
      }
    }, 80);

    return true;
  }

  function openGuestUiOnce() {
    try {
      if (typeof showGuestNameModal === 'function') {
        showGuestNameModal();
        return true;
      }
    } catch (error) {
      console.warn('[entry-fix] showGuestNameModal failed:', error);
    }

    return openGuestUiFallback();
  }

  function openUiWithRetry(kind) {
    var attempts = 0;
    var opener = kind === 'register'
      ? openRegisterUiOnce
      : kind === 'guest'
        ? openGuestUiOnce
        : openLoginUiOnce;

    function attemptOpen() {
      attempts += 1;
      if (opener()) {
        return;
      }

      if (attempts < 5) {
        setTimeout(attemptOpen, 120 * attempts);
      }
    }

    attemptOpen();
  }

  function runEntryAction(action, event) {
    stopEvent(event);
    ensureLoginControlsInteractive();
    forceLoginView();

    if (shouldDebounce(action)) {
      return false;
    }

    if (action === 'login') {
      openUiWithRetry('login');
      return false;
    }

    if (action === 'register') {
      openUiWithRetry('register');
      return false;
    }

    if (action === 'guest') {
      openUiWithRetry('guest');
      return false;
    }

    return false;
  }

  function maybeRestorePendingUser() {
    var pending = window.__fakhrEntryPendingUser;
    if (!pending) {
      return;
    }

    try {
      if (typeof currentUser !== 'undefined' && !currentUser) {
        currentUser = pending;
        delete window.__fakhrEntryPendingUser;
      }
    } catch (error) {}
  }

  function syncViewFromState() {
    maybeRestorePendingUser();
    ensureLoginControlsInteractive();

    storageGet('fakhr_user')
      .then(function (raw) {
        var storedUser = null;
        if (raw) {
          try {
            storedUser = JSON.parse(raw);
          } catch (error) {
            storedUser = null;
          }
        }

        var runtimeUser = getRuntimeUser();
        if (!runtimeUser && storedUser && storedUser.id) {
          setRuntimeUser(storedUser);
          runtimeUser = storedUser;
        }

        if (!runtimeUser || !runtimeUser.id) {
          forceLoginView();
          return;
        }

        var loginWrap = byId('login_wrap');
        var chatApp = byId('chat-app');
        var shouldInit = typeof initChat === 'function'
          && runtimeUser
          && runtimeUser.id
          && (
            (loginWrap && isVisible(loginWrap))
            || !chatApp
            || !isVisible(chatApp)
          );

        if (shouldInit && Date.now() - lastInitAttemptAt > 900) {
          lastInitAttemptAt = Date.now();
          try {
            initChat();
          } catch (error) {
            console.warn('[entry-fix] sync initChat failed:', error);
            allowChatView();
          }
          return;
        }

        allowChatView();
      })
      .catch(function () {
        forceLoginView();
      });
  }

  window.safeChatEntry = runEntryAction;
  window.forceEntryViewSync = syncViewFromState;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', syncViewFromState, { once: true });
  } else {
    syncViewFromState();
  }

  window.addEventListener('load', syncViewFromState);
  window.addEventListener('pageshow', syncViewFromState);
  document.addEventListener('visibilitychange', function () {
    if (!document.hidden) {
      setTimeout(syncViewFromState, 120);
    }
  });
})();
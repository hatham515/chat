// hamburger-fix.js v7
// إصلاح زر دخول خفي: مزامنة ثابتة للـ UI + حفظ محلي + مزامنة saveUserData

(function () {
  'use strict';

  if (window.__hamburgerFixV7) return;
  window.__hamburgerFixV7 = true;
  window.__hamburgerFixV6 = true;
  window.__hamburgerFixV5 = true;
  window.__hamburgerFixApplied = true;

  if (window.__ghostState === undefined) {
    window.__ghostState = false;
  }

  var runtime = {
    lastUserId: '',
    lastRoleSignature: '',
    lastStorageKey: '',
    lastServerSyncStamp: '',
    watcherStarted: false
  };

  function t(key, fallback, values) {
    try {
      if (window.miniappI18n && typeof window.miniappI18n.t === 'function') {
        var translated = window.miniappI18n.t(key, values);
        if (translated && translated !== key) {
          return translated;
        }
      }
    } catch (error) {}
    return fallback;
  }

  function stopEvent(event) {
    if (!event) return;
    if (typeof event.preventDefault === 'function') event.preventDefault();
    if (typeof event.stopPropagation === 'function') event.stopPropagation();
    if (typeof event.stopImmediatePropagation === 'function') event.stopImmediatePropagation();
  }

  function getStorageApi() {
    if (window.miniappsAI && window.miniappsAI.storage) {
      return window.miniappsAI.storage;
    }
    return null;
  }

  function getCurrentUser() {
    try {
      if (typeof currentUser !== 'undefined' && currentUser) {
        return currentUser;
      }
    } catch (error) {}

    return window.currentUser || window.myUser || window.me || window.loggedUser || window.user || window.userData || null;
  }

  function pushUnique(list, value) {
    if (!value || typeof value !== 'object') return;
    if (list.indexOf(value) === -1) {
      list.push(value);
    }
  }

  function getUserRefs() {
    var refs = [];
    pushUnique(refs, window.currentUser);
    pushUnique(refs, window.myUser);
    pushUnique(refs, window.me);
    pushUnique(refs, window.loggedUser);
    pushUnique(refs, window.user);
    pushUnique(refs, window.userData);

    try {
      if (typeof currentUser !== 'undefined') {
        pushUnique(refs, currentUser);
      }
    } catch (error) {}

    return refs;
  }

  function getUserId(cu) {
    if (!cu || typeof cu !== 'object') return '';
    var raw = cu.id || cu.uid || cu.userId || cu.username || cu.name || '';
    return raw ? String(raw).trim() : '';
  }

  function getRoleValues(cu) {
    if (!cu || typeof cu !== 'object') return [];

    return [
      cu.role, cu.userRole, cu.type, cu.rank, cu.level,
      cu.position, cu.status, cu.memberType, cu.accessLevel,
      cu.permission, cu.permissions, cu.group, cu.userType,
      cu.roleName, cu.roleTitle, cu.badge, cu.adminType, cu.adminLevel
    ].filter(function (value) {
      return value !== null && value !== undefined && value !== '';
    }).map(function (value) {
      return String(value).toLowerCase().trim();
    });
  }

  function hasKeyword(values, keywords) {
    return values.some(function (value) {
      return keywords.some(function (keyword) {
        return value === keyword || value.indexOf(keyword) !== -1;
      });
    });
  }

  function isAdminUser(cu) {
    if (!cu || typeof cu !== 'object') return false;

    try {
      if (typeof window._isAdminUser === 'function') {
        return !!window._isAdminUser(cu);
      }
    } catch (error) {}

    if (cu.isOwner === true || cu.isSuperAdmin === true || cu.isAdmin === true || cu.admin === true || cu.isSuperMod === true || cu.isManager === true) {
      return true;
    }

    var values = getRoleValues(cu);
    return hasKeyword(values, ['مالك', 'سوبر', 'أدمن', 'ادمن', 'owner', 'super', 'superadmin', 'super_admin', 'super-admin', 'admin', 'manager', 'root', 'supermod']);
  }

  function isOwnerOrSuperUser(cu) {
    if (!cu || typeof cu !== 'object') return false;

    if (cu.isOwner === true || cu.isSuperAdmin === true) {
      return true;
    }

    var values = getRoleValues(cu);
    if (hasKeyword(values, ['مالك', 'owner', 'root', 'سوبر', 'super', 'superadmin', 'super_admin', 'super-admin'])) {
      return true;
    }

    var numericRole = Number(cu.role);
    if (!isNaN(numericRole) && numericRole > 0 && numericRole <= 2) {
      return true;
    }

    return false;
  }

  function parseGhostValue(value) {
    if (value === true || value === 1 || value === '1' || value === 'true') return true;
    if (value === false || value === 0 || value === '0' || value === 'false') return false;
    return null;
  }

  function getGhostStorageKey(cu) {
    var userId = getUserId(cu || getCurrentUser());
    return userId ? 'ghost_' + userId : '';
  }

  function applyGhostToUserRefs(isGhost) {
    var changed = false;
    getUserRefs().forEach(function (cu) {
      if (!cu || typeof cu !== 'object') return;
      if (cu.isGhost !== isGhost) {
        changed = true;
      }
      cu.isGhost = isGhost;
    });
    return changed;
  }

  function getGhostButton() {
    return document.getElementById('menu-ghost-btn');
  }

  function prepareGhostButton() {
    var ghostBtn = getGhostButton();
    if (!ghostBtn) return null;

    ghostBtn.setAttribute('role', 'button');
    ghostBtn.setAttribute('tabindex', '0');
    ghostBtn.style.touchAction = 'manipulation';
    ghostBtn.style.webkitTapHighlightColor = 'transparent';

    return ghostBtn;
  }

  function updateGhostUI(isGhost) {
    var ghostBtn = prepareGhostButton();
    if (!ghostBtn) return;

    var ghostSpan = ghostBtn.querySelector('span');
    var ghostIcon = ghostBtn.querySelector('i');
    var enterLabel = t('app.ghost.enter', 'دخول خفي 👻');
    var exitLabel = t('app.ghost.exit', 'إيقاف التخفي 👁️');
    var currentLabel = isGhost ? exitLabel : enterLabel;

    if (ghostSpan) {
      ghostSpan.textContent = currentLabel;
      ghostSpan.style.color = '#7c3aed';
      ghostSpan.style.fontWeight = '800';
    }

    if (ghostIcon) {
      ghostIcon.className = isGhost ? 'fas fa-eye' : 'fas fa-ghost';
      ghostIcon.style.color = '#7c3aed';
    }

    ghostBtn.setAttribute('title', currentLabel);
    ghostBtn.setAttribute('aria-label', currentLabel);
    ghostBtn.setAttribute('aria-pressed', isGhost ? 'true' : 'false');
    ghostBtn.setAttribute('data-ghost-state', isGhost ? 'on' : 'off');

    ghostBtn.style.background = isGhost
      ? 'linear-gradient(135deg,rgba(124,58,237,0.28),rgba(109,40,217,0.18))'
      : 'linear-gradient(135deg,rgba(124,58,237,0.08),rgba(109,40,217,0.05))';
    ghostBtn.style.border = isGhost
      ? '2px solid rgba(124,58,237,0.75)'
      : '1px solid rgba(124,58,237,0.2)';
    ghostBtn.style.boxShadow = isGhost
      ? '0 0 12px rgba(124,58,237,0.28)'
      : 'none';
  }

  function checkAdminButtons() {
    var cu = getCurrentUser();
    var isAdmin = isAdminUser(cu);
    var allowGhost = isOwnerOrSuperUser(cu);

    var adminBtn = document.getElementById('menu-admin-btn');
    if (adminBtn) {
      adminBtn.style.display = isAdmin ? 'flex' : 'none';
    }

    var ghostBtn = prepareGhostButton();
    if (ghostBtn) {
      ghostBtn.style.display = allowGhost ? 'flex' : 'none';
      ghostBtn.setAttribute('aria-hidden', allowGhost ? 'false' : 'true');
      if (allowGhost) {
        updateGhostUI(window.__ghostState);
      }
    }
  }

  function persistGhostState(isGhost) {
    var api = getStorageApi();
    var key = getGhostStorageKey();
    if (!api || !key) return;

    runtime.lastStorageKey = key;
    api.setItem(key, isGhost ? '1' : '0').catch(function (error) {
      console.warn('ghost storage save failed:', error);
    });
  }

  function closeHamburgerMenu() {
    var menu = document.getElementById('hamburger-menu');
    if (!menu) return;
    setTimeout(function () {
      menu.style.display = 'none';
    }, 100);
  }

  function refreshGhostAffectedUi() {
    setTimeout(function () {
      if (typeof renderMembers === 'function') renderMembers();
    }, 40);

    setTimeout(function () {
      if (typeof renderFriendsSidebar === 'function') renderFriendsSidebar();
    }, 90);

    setTimeout(function () {
      if (typeof renderVipMembersSidebar === 'function') renderVipMembersSidebar();
    }, 140);
  }

  function showGhostBanner(isGhost) {
    try {
      if (typeof showChatNotifBanner !== 'function') return;

      showChatNotifBanner(
        isGhost ? 'fa-ghost' : 'fa-eye',
        '#7c3aed',
        isGhost
          ? t('app.ghost.enabledTitle', '👻 وضع التخفي مفعّل')
          : t('app.ghost.disabledTitle', '👁️ تم إيقاف التخفي'),
        isGhost
          ? t('app.ghost.enabledBody', 'أنت الآن غير مرئي للأعضاء')
          : t('app.ghost.disabledBody', 'أنت الآن مرئي للأعضاء')
      );
    } catch (error) {}
  }

  function syncGhostToServer(force) {
    var stamp = getGhostStorageKey() + ':' + (window.__ghostState ? '1' : '0');
    if (!force && stamp && runtime.lastServerSyncStamp === stamp) {
      return;
    }
    runtime.lastServerSyncStamp = stamp;

    applyGhostToUserRefs(window.__ghostState);

    var saveFns = ['saveUserData', 'updateUser', 'saveProfile', 'saveSettings'];
    for (var i = 0; i < saveFns.length; i++) {
      var fn = window[saveFns[i]];
      if (typeof fn !== 'function') continue;

      try {
        var result = fn();
        if (result && typeof result.catch === 'function') {
          result.catch(function (error) {
            console.warn('ghost sync failed:', error);
          });
        }
      } catch (error) {
        console.warn('ghost sync failed:', error);
      }
      return;
    }
  }

  function loadGhostState(force) {
    var cu = getCurrentUser();
    var key = getGhostStorageKey(cu);
    var api = getStorageApi();

    if (!cu) {
      updateGhostUI(window.__ghostState);
      return;
    }

    if (!key) {
      applyGhostToUserRefs(window.__ghostState);
      updateGhostUI(window.__ghostState);
      return;
    }

    if (!force && runtime.lastStorageKey === key) {
      applyGhostToUserRefs(window.__ghostState);
      updateGhostUI(window.__ghostState);
      return;
    }

    runtime.lastStorageKey = key;

    var fallbackFromUser = parseGhostValue(cu.isGhost);

    if (!api) {
      if (fallbackFromUser !== null) {
        window.__ghostState = fallbackFromUser;
      }
      applyGhostToUserRefs(window.__ghostState);
      updateGhostUI(window.__ghostState);
      return;
    }

    api.getItem(key).then(function (value) {
      var storedGhost = parseGhostValue(value);
      if (storedGhost !== null) {
        return storedGhost;
      }

      if (fallbackFromUser !== null) {
        api.setItem(key, fallbackFromUser ? '1' : '0').catch(function () {});
        return fallbackFromUser;
      }

      if (key === 'ghost_user') {
        return window.__ghostState;
      }

      return api.getItem('ghost_user').then(function (legacyValue) {
        var legacyGhost = parseGhostValue(legacyValue);
        if (legacyGhost !== null) {
          api.setItem(key, legacyGhost ? '1' : '0').catch(function () {});
          api.removeItem('ghost_user').catch(function () {});
          return legacyGhost;
        }
        return window.__ghostState;
      }).catch(function () {
        return window.__ghostState;
      });
    }).then(function (resolvedGhost) {
      if (getGhostStorageKey(getCurrentUser()) !== key) {
        return;
      }

      window.__ghostState = !!resolvedGhost;
      var changed = applyGhostToUserRefs(window.__ghostState);
      updateGhostUI(window.__ghostState);

      if (changed) {
        setTimeout(function () {
          syncGhostToServer(false);
        }, 160);
      }
    }).catch(function (error) {
      console.warn('ghost storage load failed:', error);
      applyGhostToUserRefs(window.__ghostState);
      updateGhostUI(window.__ghostState);
    });
  }

  function toggleGhostMode(event) {
    stopEvent(event);

    var cu = getCurrentUser();
    if (!isOwnerOrSuperUser(cu)) {
      return false;
    }

    var nextGhost = !window.__ghostState;
    window.__ghostState = nextGhost;

    applyGhostToUserRefs(nextGhost);
    updateGhostUI(nextGhost);
    persistGhostState(nextGhost);
    syncGhostToServer(true);
    refreshGhostAffectedUi();
    closeHamburgerMenu();
    showGhostBanner(nextGhost);

    try {
      document.dispatchEvent(new CustomEvent('ghostModeChanged', {
        detail: {
          isGhost: nextGhost,
          userId: getUserId(cu)
        }
      }));
    } catch (error) {}

    console.log('👻 Ghost toggled:', nextGhost ? 'ON ✅' : 'OFF ❌');
    return false;
  }

  window.toggleGhostMode = toggleGhostMode;

  function hookSaveUserData() {
    if (typeof window.saveUserData !== 'function') return false;
    if (window.saveUserData.__ghostHooked) return true;

    var originalSaveUserData = window.saveUserData;
    var wrappedSaveUserData = function () {
      applyGhostToUserRefs(window.__ghostState);
      return originalSaveUserData.apply(this, arguments);
    };

    wrappedSaveUserData.__ghostHooked = true;
    window.saveUserData = wrappedSaveUserData;

    console.log('👻 saveUserData hooked');
    return true;
  }

  function hookUserLoaders() {
    var loaderNames = ['loadUserData', 'fetchUserData', 'getUserData', 'loadProfile', 'fetchProfile', 'onUserLoaded', 'onAuthStateChanged'];

    loaderNames.forEach(function (fnName) {
      var original = window[fnName];
      if (typeof original !== 'function') return;
      if (original.__ghostHooked) return;

      var wrapped = function () {
        var result = original.apply(this, arguments);
        var afterLoad = function () {
          setTimeout(function () {
            checkAdminButtons();
            loadGhostState(true);
          }, 180);
        };

        if (result && typeof result.finally === 'function') {
          return result.finally(afterLoad);
        }

        afterLoad();
        return result;
      };

      wrapped.__ghostHooked = true;
      window[fnName] = wrapped;
    });
  }

  function installGhostDelegation() {
    if (document.__ghostDelegationBound) return;
    document.__ghostDelegationBound = true;

    document.addEventListener('click', function (event) {
      var target = event.target;
      if (!target || typeof target.closest !== 'function') return;

      var ghostBtn = target.closest('#menu-ghost-btn');
      if (!ghostBtn) return;

      stopEvent(event);
      toggleGhostMode();
    }, true);

    document.addEventListener('keydown', function (event) {
      var target = event.target;
      if (!target || typeof target.closest !== 'function') return;

      var ghostBtn = target.closest('#menu-ghost-btn');
      if (!ghostBtn) return;

      var key = event.key || event.code;
      if (key !== 'Enter' && key !== ' ' && key !== 'Spacebar') return;

      stopEvent(event);
      toggleGhostMode();
    }, true);
  }

  function computeRoleSignature(cu) {
    return getRoleValues(cu).join('|');
  }

  function watchUserContext() {
    if (runtime.watcherStarted) return;
    runtime.watcherStarted = true;

    setInterval(function () {
      hookSaveUserData();
      hookUserLoaders();
      prepareGhostButton();

      var cu = getCurrentUser();
      var userId = getUserId(cu);
      var roleSignature = computeRoleSignature(cu);

      if (userId !== runtime.lastUserId || roleSignature !== runtime.lastRoleSignature) {
        runtime.lastUserId = userId;
        runtime.lastRoleSignature = roleSignature;
        checkAdminButtons();
        loadGhostState(true);
        return;
      }

      checkAdminButtons();
      applyGhostToUserRefs(window.__ghostState);
    }, 1200);
  }

  function init() {
    prepareGhostButton();
    installGhostDelegation();
    hookSaveUserData();
    hookUserLoaders();
    checkAdminButtons();
    loadGhostState(true);
    watchUserContext();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.addEventListener('load', function () {
    init();
    setTimeout(function () {
      checkAdminButtons();
      loadGhostState(true);
      hookSaveUserData();
      hookUserLoaders();
    }, 600);
  });

  ['userLoggedIn', 'chatReady', 'chatInit', 'userReady', 'appReady', 'accountSwitch'].forEach(function (eventName) {
    document.addEventListener(eventName, function () {
      setTimeout(function () {
        checkAdminButtons();
        loadGhostState(true);
      }, 120);
    });
  });

  console.log('✅ hamburger-fix.js v7: Ghost button fixed with UI + storage + saveUserData sync');
})();

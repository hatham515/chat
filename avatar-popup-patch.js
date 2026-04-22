(function () {
  'use strict';
  if (window.__avatarPopupPatchApplied) return;
  window.__avatarPopupPatchApplied = true;

  // =====================================================
  // ===== sanitizeMember GLOBAL - يُعقَّم الكائن بـ Proxy =====
  // =====================================================
  window.__sanitizeMemberForPopup = function(member) {
    if (!member || typeof member !== 'object') {
      return { name: 'مستخدم', id: '', status: 'offline' };
    }

    // نوحّد الحقول أولاً
    var raw = member;
    var unified = {};
    // انسخ كل الحقول الموجودة
    var keys = Object.keys(raw);
    for (var i = 0; i < keys.length; i++) {
      unified[keys[i]] = raw[keys[i]];
    }

    // ضمان الحقول الأساسية بالقيم الصحيحة
    unified.id          = unified.id          || unified.uid    || unified.userId  || '';
    unified.name        = unified.name        || unified.username || unified.displayName || unified.nick || 'مستخدم';
    unified.username    = unified.username    || unified.name   || '';
    unified.displayName = unified.displayName || unified.name   || '';
    unified.avatar      = unified.avatar      || unified.avatarUrl || unified.photo || unified.photoURL || '';
    unified.avatarUrl   = unified.avatarUrl   || unified.avatar || '';
    unified.role        = unified.role        || '';
    unified.status      = unified.status      || 'offline';
    unified.bio         = unified.bio         || '';
    unified.statusText  = unified.statusText  || '';
    unified.color       = unified.color       || '';
    unified.nameColor   = unified.nameColor   || '';
    unified.msgColor    = unified.msgColor    || '';
    unified.gender      = unified.gender      || '';
    unified.country     = unified.country     || '';
    unified.frame       = unified.frame       || '';
    unified.coverUrl    = unified.coverUrl    || '';
    unified.xp          = unified.xp          || 0;
    unified.gold        = unified.gold        || 0;
    unified.nameFont    = unified.nameFont    || '';

    // Proxy يعترض أي خاصية undefined تلقائياً
    return new Proxy(unified, {
      get: function(target, prop) {
        if (typeof prop === 'symbol') return target[prop];
        var val = target[prop];
        if (typeof val === 'function') return val.bind(target);
        if (val === undefined || val === null) {
          // fallback خاص لحقول نصية مهمة
          if (prop === 'name')   return target.username || target.displayName || 'مستخدم';
          if (prop === 'username') return target.name || '';
          if (prop === 'avatarUrl') return target.avatar || '';
          if (prop === 'avatar')    return target.avatarUrl || '';
          if (prop === 'status')    return 'offline';
          return '';
        }
        return val;
      }
    });
  };

  // =====================================================
  // ===== نظام التجاهل الحقيقي =====
  // =====================================================
  window.__ignoredUsers = window.__ignoredUsers || {};

  function saveIgnoredUsers() {
    try {
      if (typeof miniappsAI !== 'undefined' && miniappsAI.storage) {
        miniappsAI.storage.setItem('ignoredUsers', JSON.stringify(window.__ignoredUsers));
      } else {
        localStorage.setItem('ignoredUsers', JSON.stringify(window.__ignoredUsers));
      }
    } catch(e) {}
  }

  function loadIgnoredUsers() {
    try {
      if (typeof miniappsAI !== 'undefined' && miniappsAI.storage) {
        miniappsAI.storage.getItem('ignoredUsers').then(function(val) {
          if (val) {
            try { window.__ignoredUsers = JSON.parse(val) || {}; } catch(e) {}
            hideAllIgnoredMessages();
          }
        });
      } else {
        var raw = localStorage.getItem('ignoredUsers');
        if (raw) window.__ignoredUsers = JSON.parse(raw) || {};
      }
    } catch(e) {}
  }

  function isIgnored(userId) {
    if (!userId) return false;
    // لا نستدعي window.isUserIgnored لأنها تشير لنفس الدالة → infinite recursion
    if (typeof window.isIgnoredUser === 'function' && window.isIgnoredUser !== isIgnored) {
      return window.isIgnoredUser(String(userId));
    }
    return !!window.__ignoredUsers[String(userId)];
  }
  window.isUserIgnored = isIgnored;

  function isInsideSidebar(el) {
    if (!el || typeof el.closest !== 'function') return false;
    return !!(el.closest('#members-list') ||
      el.closest('#friends-sidebar-list') ||
      el.closest('#vip-members-list') ||
      el.closest('#friends-panel') ||
      el.closest('#vip-members-panel') ||
      el.closest('#members-panel') ||
      el.closest('.sidebar') ||
      el.closest('#search-results-list') ||
      el.closest('#search-panel'));
  }

  function hideUserMessagesInRoom(userId) {
    var id = String(userId);
    var msgSelectors = [
      '.message-item',
      '.msg-item',
      '.chat-message',
      '.message_item',
      '.msg_row',
      '.message-row',
      '.msg-bubble',
      '.chat-msg'
    ];
    msgSelectors.forEach(function(sel) {
      document.querySelectorAll(sel).forEach(function(el) {
        if (isInsideSidebar(el)) return;
        var sid = el.dataset.senderId || el.dataset.userId || el.dataset.uid || el.dataset.memberId || el.dataset.authorId;
        if (String(sid) === id) {
          el.style.setProperty('display', 'none', 'important');
        }
      });
    });
    var msgContainer = document.getElementById('messages-container');
    if (msgContainer) {
      msgContainer.querySelectorAll('[data-sender-id="' + id + '"],[data-user-id="' + id + '"],[data-uid="' + id + '"],[data-member-id="' + id + '"],[data-author-id="' + id + '"]').forEach(function(el) {
        el.style.setProperty('display', 'none', 'important');
      });
    }
  }

  function hideUserMessagesInPM(userId) {
    var id = String(userId);
    var pmContainers = ['private_list', 'private-dropdown-content', 'pm-list'];
    pmContainers.forEach(function(containerId) {
      var container = document.getElementById(containerId);
      if (!container) return;
      var items = container.querySelectorAll('[data-user-id="' + id + '"], [data-uid="' + id + '"]');
      items.forEach(function(el) {
        el.style.setProperty('display', 'none', 'important');
      });
    });
  }

  function hideAllIgnoredMessages() {
    Object.keys(window.__ignoredUsers).forEach(function(uid) {
      if (window.__ignoredUsers[uid]) {
        hideUserMessagesInRoom(uid);
        hideUserMessagesInPM(uid);
      }
    });
  }

  function setupIgnoreObserver() {
    if (window.__ignoreObserverStarted) return;
    window.__ignoreObserverStarted = true;

    var observer = new MutationObserver(function(mutations) {
      var hasIgnored = Object.keys(window.__ignoredUsers).some(function(uid) {
        return window.__ignoredUsers[uid];
      });
      if (!hasIgnored) return;

      mutations.forEach(function(mutation) {
        mutation.addedNodes.forEach(function(node) {
          if (node.nodeType !== 1) return;
          if (isInsideSidebar(node)) return;
          var isMsgEl = (
            node.classList.contains('message-item') ||
            node.classList.contains('msg-item') ||
            node.classList.contains('chat-message') ||
            node.classList.contains('message_item') ||
            node.classList.contains('msg_row') ||
            node.classList.contains('message-row')
          );
          if (isMsgEl) {
            var sid = node.dataset && (node.dataset.senderId || node.dataset.userId || node.dataset.uid || node.dataset.memberId || node.dataset.authorId);
            if (sid && isIgnored(sid)) {
              node.style.setProperty('display', 'none', 'important');
            }
          }
        });
      });
    });

    var chatContainer = document.getElementById('messages-container');
    if (chatContainer) {
      observer.observe(chatContainer, { childList: true, subtree: true });
    }
  }

  function ignoreUserCompletely(memberId, memberName) {
    var id = String(memberId);
    window.__ignoredUsers[id] = { name: memberName, time: Date.now() };
    saveIgnoredUsers();

    try {
      if (typeof blockedUsers !== 'undefined' && Array.isArray(blockedUsers)) {
        if (!blockedUsers.includes(id)) blockedUsers.push(id);
      }
    } catch(e) {}

    try { if (typeof ignoreUser === 'function') ignoreUser(id); } catch(e) {}
    try { if (typeof blockUser  === 'function') blockUser(id);  } catch(e) {}

    hideUserMessagesInRoom(id);
    hideUserMessagesInPM(id);

    notify('fa-ban', '#ef4444', 'تجاهل', 'تم تجاهل ' + memberName + ' 🚫');
  }
  window.ignoreUserCompletely = ignoreUserCompletely;

  function unignoreUser(memberId) {
    var id = String(memberId);
    delete window.__ignoredUsers[id];
    saveIgnoredUsers();
    try {
      if (typeof blockedUsers !== 'undefined' && Array.isArray(blockedUsers)) {
        blockedUsers = blockedUsers.filter(function(uid) { return String(uid) !== id; });
      }
    } catch(e) {}
    notify('fa-check-circle', '#22c55e', 'تم الإلغاء', 'تم إلغاء تجاهل المستخدم ✅');
    setTimeout(function() {
      if (typeof renderMessages === 'function') renderMessages();
    }, 200);
  }
  window.unignoreUser = unignoreUser;

  loadIgnoredUsers();
  setTimeout(setupIgnoreObserver, 1500);
  setTimeout(hideAllIgnoredMessages, 2000);
  setInterval(hideAllIgnoredMessages, 5000);

  // =====================================================
  // ===== popup patch - مرة واحدة فقط نهائياً =====
  // =====================================================

  // ننتظر حتى تنتهي كل الـ patches الأخرى ثم نُغلّف مرة واحدة فقط
  function applyFinalPatch() {
    // إذا كانت هناك patch سابقة من ملفات أخرى — نغلّف فوقها
    var orig = window.showMemberPopup;
    if (typeof orig !== 'function') return false;

    // لا نُغلّف مرتين
    if (window.__avatarFinalPatchDone) return true;
    window.__avatarFinalPatchDone = true;

    var wrapped = function(member) {
      // عقّم العضو قبل تمريره لأي طبقة أخرى
      member = window.__sanitizeMemberForPopup(member);
      orig.call(this, member);
      setTimeout(function() {
        var overlay = document.getElementById('member-popup-overlay');
        if (overlay) {
          overlay.style.alignItems = 'flex-start';
          overlay.style.justifyContent = 'center';
          var headerEl = document.getElementById('chat_head');
          var headerH = headerEl ? headerEl.getBoundingClientRect().height : 56;
          overlay.style.paddingTop = (headerH + 8) + 'px';
          attachOverlayClose(overlay);
        }
        modifyPopup(member);
      }, 80);
    };
    wrapped.__avatarFinalPatch = true;
    window.showMemberPopup = wrapped;
    return true;
  }

  function attachOverlayClose(overlay) {
    if (overlay._closeHandler) {
      overlay.removeEventListener('click',    overlay._closeHandler);
      overlay.removeEventListener('touchend', overlay._closeHandler);
    }
    overlay._closeHandler = function (e) {
      if (e.target === overlay) {
        e.stopPropagation();
        if (typeof closeMemberPopup  === 'function') { closeMemberPopup(); }
        else if (typeof hideMemberPopup === 'function') { hideMemberPopup(); }
        else { overlay.style.display = 'none'; }
      }
    };
    overlay.addEventListener('click',    overlay._closeHandler, { passive: false });
    overlay.addEventListener('touchend', overlay._closeHandler, { passive: false });
  }

  function modifyPopup(member) {
    // ===== تطبيق الإطار على أفاتار الـ popup =====
    if (member && window.FrameEngine) {
      var uid     = member.id || member.uid || '';
      var frameId = member.frame || (window.getUserFrameId ? window.getUserFrameId(uid) : null);
      if (!frameId && window.userFrames) frameId = window.userFrames[String(uid)] || null;
      [80, 250, 500].forEach(function(delay) {
        setTimeout(function() {
          if (window.FrameEngine && window.FrameEngine.applyToPopup) {
            window.FrameEngine.applyToPopup(uid, frameId);
          }
        }, delay);
      });
    }
    var popup = document.getElementById('member-popup-overlay');
    if (!popup) return;
    if (document.getElementById('av-more-btn-added')) return;

    popup.querySelectorAll('.popup-actions, .member-popup-actions, [class*="popup-btn"], [class*="action-btn"]').forEach(function(el) {
      el.style.setProperty('background', 'transparent', 'important');
      el.style.setProperty('background-color', 'transparent', 'important');
      el.style.setProperty('box-shadow', 'none', 'important');
      el.style.setProperty('border', 'none', 'important');
    });

    var allBtns = popup.querySelectorAll('button, a, div[role="button"], span[role="button"]');
    var targetBtns = [];
    allBtns.forEach(function(btn) {
      var txt = (btn.textContent || '').trim();
      if (
        txt.indexOf('الملف الشخصي') !== -1 ||
        txt.indexOf('عرض الملف') !== -1 ||
        txt.indexOf('تعديل الملف') !== -1 ||
        txt.indexOf('تعديل الملف الشخصي') !== -1 ||
        txt.indexOf('تعديل') !== -1
      ) {
        targetBtns.push(btn);
      }
    });

    targetBtns.forEach(function(btn) {
      btn.style.setProperty('background', '#ffffff', 'important');
      btn.style.setProperty('background-color', '#ffffff', 'important');
      btn.style.setProperty('border', '1.5px solid rgba(0,0,0,0.18)', 'important');
      btn.style.setProperty('border-radius', '10px', 'important');
      btn.style.setProperty('box-shadow', 'none', 'important');
      btn.style.setProperty('color', '#1e293b', 'important');
      btn.style.setProperty('padding', '9px 16px', 'important');
      btn.style.setProperty('font-family', 'Cairo,Almarai,sans-serif', 'important');
      btn.style.setProperty('font-size', '13px', 'important');
      btn.style.setProperty('font-weight', '700', 'important');
      btn.style.setProperty('cursor', 'pointer', 'important');
      btn.style.setProperty('width', '100%', 'important');
      btn.style.setProperty('text-align', 'center', 'important');
      btn.style.setProperty('display', 'block', 'important');
      btn.style.setProperty('margin', '4px 0', 'important');

      btn.querySelectorAll('i, svg').forEach(function(icon) {
        icon.style.setProperty('color', '#475569', 'important');
      });

      var parent = btn.parentElement;
      if (parent) {
        parent.style.setProperty('background', 'transparent', 'important');
        parent.style.setProperty('background-color', 'transparent', 'important');
        parent.style.setProperty('box-shadow', 'none', 'important');
        parent.style.setProperty('border', 'none', 'important');
        parent.style.setProperty('padding', '4px 8px', 'important');
      }
    });

    var divider = document.createElement('div');
    divider.id = 'av-divider-added';
    divider.style.cssText = 'width:100%;height:1px;background:rgba(0,0,0,0.12);margin:6px 0;';

    var moreBtn = document.createElement('button');
    moreBtn.id = 'av-more-btn-added';
    moreBtn.innerHTML = '<i class="fas fa-ellipsis-h" style="margin-left:6px;font-size:12px;color:#64748b;"></i> المزيد';
    moreBtn.style.cssText = [
      'display:block',
      'width:100%',
      'padding:9px 16px',
      'background:#ffffff',
      'border:1.5px solid rgba(0,0,0,0.18)',
      'border-radius:10px',
      'box-shadow:none',
      'font-family:Cairo,Almarai,sans-serif',
      'font-size:13px',
      'font-weight:700',
      'color:#1e293b',
      'cursor:pointer',
      'text-align:center',
      'margin:4px 0',
      'direction:rtl'
    ].join(';');

    moreBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      openMoreModal(member);
    });

    if (targetBtns.length > 0) {
      var lastBtn = targetBtns[targetBtns.length - 1];
      if (lastBtn.parentNode) {
        lastBtn.parentNode.insertBefore(divider, lastBtn.nextSibling);
        lastBtn.parentNode.insertBefore(moreBtn, divider.nextSibling);
      }
    } else {
      var popupBox = popup.querySelector('.member-popup, .popup-box, .popup-content, .popup-inner');
      var container = popupBox || popup.firstElementChild || popup;
      if (container) {
        container.appendChild(divider);
        container.appendChild(moreBtn);
      }
    }
  }

  function openMoreModal(member) {
    var old = document.getElementById('av-more-modal-wrap');
    if (old) old.remove();

    var memberId = member ? (member.id || member) : null;
    var alreadyIgnored = isIgnored(memberId);

    var actions = [
      { icon: 'fas fa-envelope',  label: 'رسالة خاصة', color: '#3b82f6', fn: function() { doAction('pm', member); } },
      { icon: 'fas fa-user-plus', label: 'طلب صداقة',  color: '#10b981', fn: function() { doAction('friend', member); } },
      { icon: 'fas fa-gift',      label: 'إرسال هدية', color: '#f59e0b', fn: function() { doAction('gift', member); } },
      { icon: 'fas fa-coins',     label: 'إرسال ذهب',  color: '#eab308', fn: function() { doAction('gold', member); } },
      {
        icon:  alreadyIgnored ? 'fas fa-check-circle' : 'fas fa-ban',
        label: alreadyIgnored ? 'إلغاء التجاهل' : 'تجاهل',
        color: alreadyIgnored ? '#22c55e' : '#ef4444',
        fn: function() { doAction(alreadyIgnored ? 'unignore' : 'ignore', member); }
      }
    ];

    var wrap = document.createElement('div');
    wrap.id = 'av-more-modal-wrap';
    Object.assign(wrap.style, {
      position: 'fixed',
      top: '0', left: '0', right: '0', bottom: '0',
      zIndex: '2147483647',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'rgba(15,23,42,0.55)',
      padding: '16px',
      fontFamily: 'Almarai,Cairo,sans-serif',
      direction: 'rtl'
    });

    var box = document.createElement('div');
    Object.assign(box.style, {
      background: '#ffffff',
      borderRadius: '16px',
      width: '100%',
      maxWidth: '240px',
      boxShadow: '0 12px 40px rgba(0,0,0,0.22)',
      position: 'relative',
      padding: '10px 6px 8px'
    });

    var closeBtn = document.createElement('button');
    Object.assign(closeBtn.style, {
      position: 'absolute',
      top: '8px',
      left: '8px',
      width: '24px',
      height: '24px',
      borderRadius: '50%',
      background: 'rgba(100,116,139,0.1)',
      border: 'none',
      color: '#64748b',
      fontSize: '11px',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      lineHeight: '1'
    });
    closeBtn.innerHTML = '<i class="fas fa-times"></i>';
    closeBtn.addEventListener('click', closeModal);
    box.appendChild(closeBtn);

    actions.forEach(function(action, idx) {
      var btn = document.createElement('button');
      Object.assign(btn.style, {
        display: 'flex',
        alignItems: 'center',
        gap: '10px',
        width: '100%',
        padding: '9px 12px',
        background: 'transparent',
        border: 'none',
        borderRadius: '10px',
        cursor: 'pointer',
        fontFamily: 'Almarai,Cairo,sans-serif',
        fontSize: '13px',
        fontWeight: '700',
        color: '#1e293b',
        textAlign: 'right',
        direction: 'rtl',
        transition: 'background 0.12s'
      });

      var iconEl = document.createElement('i');
      iconEl.className = action.icon;
      Object.assign(iconEl.style, {
        color: action.color,
        fontSize: '15px',
        width: '18px',
        textAlign: 'center',
        flexShrink: '0'
      });

      var labelEl = document.createElement('span');
      labelEl.textContent = action.label;

      btn.appendChild(iconEl);
      btn.appendChild(labelEl);

      btn.addEventListener('mouseenter', function() { btn.style.background = 'rgba(0,0,0,0.04)'; });
      btn.addEventListener('mouseleave', function() { btn.style.background = 'transparent'; });
      btn.addEventListener('click', function(e) {
        e.stopPropagation();
        closeModal();
        setTimeout(function() { action.fn(); }, 200);
      });

      box.appendChild(btn);

      if (idx < actions.length - 1) {
        var sep = document.createElement('div');
        Object.assign(sep.style, {
          width: 'calc(100% - 24px)',
          margin: '0 12px',
          height: '1px',
          background: 'rgba(0,0,0,0.06)'
        });
        box.appendChild(sep);
      }
    });

    wrap.appendChild(box);

    function backdropHandler(e) {
      if (e.target === wrap) closeModal();
    }
    wrap.addEventListener('click',    backdropHandler);
    wrap.addEventListener('touchend', backdropHandler);

    document.body.appendChild(wrap);

    box.style.transform = 'scale(0.88)';
    box.style.opacity = '0';
    box.style.transition = 'transform 0.18s cubic-bezier(0.34,1.56,0.64,1), opacity 0.15s ease';
    requestAnimationFrame(function() {
      requestAnimationFrame(function() {
        box.style.transform = 'scale(1)';
        box.style.opacity = '1';
      });
    });

    function closeModal() {
      box.style.transform = 'scale(0.88)';
      box.style.opacity = '0';
      setTimeout(function() {
        var w = document.getElementById('av-more-modal-wrap');
        if (w) w.remove();
      }, 160);
    }
  }

  function doAction(type, member) {
    var memberId   = member ? (member.id || member) : null;
    var memberName = member ? (member.name || member.username || '') : '';

    switch(type) {

      case 'pm':
        (function() {
          var popupOv = document.getElementById('member-popup-overlay');
          if (popupOv) {
            if (typeof closeMemberPopup === 'function') { try { closeMemberPopup(); } catch(e) {} }
            else if (typeof hideMemberPopup === 'function') { try { hideMemberPopup(); } catch(e) {} }
            else { popupOv.style.display = 'none'; }
          }
        })();
        setTimeout(function() {
          if (typeof openPrivateChat === 'function') { openPrivateChat(memberId); }
          else if (typeof startPrivateChat === 'function') { startPrivateChat(member); }
          else if (typeof openPrivateMessage === 'function') { openPrivateMessage(member); }
          else { notify('fa-envelope', '#3b82f6', 'رسالة خاصة', 'جارٍ فتح المحادثة مع ' + memberName); }
        }, 120);
        break;

      case 'friend':
        if (typeof sendFriendRequest === 'function') { try { sendFriendRequest(memberId); } catch(e) {} }
        else if (typeof addFriend === 'function')    { try { addFriend(memberId); } catch(e) {} }
        else { notify('fa-user-plus', '#10b981', 'طلب صداقة', 'تم إرسال طلب الصداقة إلى ' + memberName); }
        break;

      case 'gift':
        if (typeof showSendGiftModal === 'function') { try { showSendGiftModal(memberId); } catch(e) {} }
        else if (typeof openGiftModal === 'function') { try { openGiftModal(member); } catch(e) {} }
        else { notify('fa-gift', '#f59e0b', 'إرسال هدية', 'سيتم قريباً إرسال الهدية إلى ' + memberName); }
        break;

      case 'gold':
        if (typeof showSendGoldModal === 'function') { try { showSendGoldModal(memberId); } catch(e) {} }
        else if (typeof openSendGoldModal === 'function') { try { openSendGoldModal(member); } catch(e) {} }
        else { notify('fa-coins', '#eab308', 'إرسال ذهب', 'سيتم قريباً إرسال الذهب إلى ' + memberName); }
        break;

      case 'ignore':
        ignoreUserCompletely(memberId, memberName);
        break;

      case 'unignore':
        if (typeof window.ignoreSystem !== 'undefined' && typeof window.ignoreSystem.unignore === 'function') {
          window.ignoreSystem.unignore(memberId, memberName);
        } else if (typeof window.unignoreUser === 'function') {
          window.unignoreUser(memberId, memberName);
        }
        break;
    }
  }

  function notify(icon, color, title, msg) {
    if (typeof showChatNotifBanner === 'function') {
      try { showChatNotifBanner(icon, color, title, msg); } catch(e) {}
    }
  }

  // ===== تطبيق الـ patch النهائي بعد كل الـ patches الأخرى =====
  // نُطبّق مرة واحدة فقط في آخر نقطة ممكنة
  setTimeout(applyFinalPatch, 100);
  setTimeout(applyFinalPatch, 600);
  setTimeout(applyFinalPatch, 1800);
  setTimeout(applyFinalPatch, 3500);

})();

// ===== إغلاق جميع النوافذ الثابتة عند اللمس على الخلفية =====
(function () {

  function safeClose(id, closeFn) {
    var el = document.getElementById(id);
    if (!el) return;
    if (el._backdropCloseAdded) return;
    el._backdropCloseAdded = true;

    function handler(e) {
      if (e.target === el) {
        e.stopPropagation();
        closeFn(el);
      }
    }
    el.addEventListener('click',    handler, { passive: false });
    el.addEventListener('touchend', handler, { passive: false });
  }

  function initAll() {

    safeClose('small_modal', function(el) {
      el.style.display = 'none';
      if (typeof closeSmallModal === 'function') closeSmallModal();
    });

    safeClose('large_modal', function(el) {
      el.style.display = 'none';
      if (typeof closeLargeModal === 'function') closeLargeModal();
    });

    safeClose('profile_modal', function() {
      if (typeof closeProfileModal === 'function') closeProfileModal();
      else {
        var m = document.getElementById('profile_modal');
        if (m) m.style.display = 'none';
      }
    });

    safeClose('private_modal', function() {
      if (typeof closePrivateModal === 'function') closePrivateModal();
      else {
        var m = document.getElementById('private_modal');
        if (m) m.style.display = 'none';
      }
    });

    var popupOv = document.getElementById('member-popup-overlay');
    if (popupOv && !popupOv._backdropCloseAdded) {
      popupOv._backdropCloseAdded = true;
      function popupHandler(e) {
        if (e.target === popupOv) {
          e.stopPropagation();
          if (typeof closeMemberPopup  === 'function') closeMemberPopup();
          else if (typeof hideMemberPopup === 'function') hideMemberPopup();
          else popupOv.style.display = 'none';
        }
      }
      popupOv.addEventListener('click',    popupHandler, { passive: false });
      popupOv.addEventListener('touchend', popupHandler, { passive: false });
    }
  }

  function initHeaderDropdownsClose() {
    if (window.__headerDropdownsCloseAdded) return;
    window.__headerDropdownsCloseAdded = true;

    var dropdownIds = [
      'private-dropdown-panel',
      'notif-dropdown-panel',
      'friends-dropdown-panel'
    ];

    var togglerIds = [
      'private-btn',
      'notif-btn',
      'friends-btn'
    ];

    function isInsideDropdownOrToggler(target) {
      for (var i = 0; i < dropdownIds.length; i++) {
        var panel = document.getElementById(dropdownIds[i]);
        if (panel && panel.contains(target)) return true;
      }
      for (var j = 0; j < togglerIds.length; j++) {
        var toggler = document.getElementById(togglerIds[j]);
        if (toggler && toggler.contains(target)) return true;
      }
      return false;
    }

    function closeOpenDropdowns() {
      dropdownIds.forEach(function(id) {
        var panel = document.getElementById(id);
        if (panel && panel.classList.contains('open')) {
          panel.classList.remove('open');
        }
      });
      if (typeof closeAllHeaderDropdowns === 'function') {
        try { closeAllHeaderDropdowns(); } catch(e) {}
      }
    }

    function handleOutside(e) {
      var anyOpen = dropdownIds.some(function(id) {
        var panel = document.getElementById(id);
        return panel && panel.classList.contains('open');
      });
      if (!anyOpen) return;
      if (isInsideDropdownOrToggler(e.target)) return;
      closeOpenDropdowns();
    }

    document.addEventListener('click',    handleOutside, { passive: true });
    document.addEventListener('touchend', handleOutside, { passive: true });
  }

  function initHamburgerClose() {
    if (window.__hamburgerCloseAdded) return;
    window.__hamburgerCloseAdded = true;

    function handleOutsideClick(e) {
      var menu = document.getElementById('hamburger-menu');
      var btn  = document.getElementById('hamburger-btn');
      if (!menu || menu.style.display === 'none') return;
      if ((btn  && btn.contains(e.target)) ||
          (menu && menu.contains(e.target))) return;
      menu.style.display = 'none';
    }

    document.addEventListener('click',    handleOutsideClick, { passive: true });
    document.addEventListener('touchend', handleOutsideClick, { passive: true });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
      setTimeout(initAll, 800);
      setTimeout(initHamburgerClose, 900);
      setTimeout(initHeaderDropdownsClose, 900);
    });
  } else {
    setTimeout(initAll, 800);
    setTimeout(initHamburgerClose, 900);
    setTimeout(initHeaderDropdownsClose, 900);
  }
  setTimeout(initAll, 2500);
  setTimeout(initHeaderDropdownsClose, 2600);

}());

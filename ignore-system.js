// ===== ignore-system.js v17 FINAL =====
// ★ لا يلف renderMessages أبداً
// ★ لا يستدعي renderMessages أبداً
// ★ لا setInterval - MutationObserver فقط
// ★ يعمل على DOM مباشرة فقط

(function () {
  if (window.__ignoreSystemV17) return;
  window.__ignoreSystemV17 = true;
  window.__ignoreSystemV16 = true;
  window.__ignoreSystemV15 = true;
  window.__ignoreSystemV14 = true;

  var STORAGE_KEY    = 'fakhr_ignoredUsers_v11';
  var PUBLIC_DB_PATH = 'ignoreLists';
  var ignored = {};

  function getCurrentUser() {
    try { if (typeof currentUser !== 'undefined' && currentUser) return currentUser; } catch(e) {}
    return window.currentUser || window.myUser || window.me || null;
  }

  function loadIgnored() {
    try {
      miniappsAI.storage.getItem(STORAGE_KEY).then(function(val) {
        if (val) {
          try { ignored = JSON.parse(val) || {}; } catch(e) { ignored = {}; }
        } else {
          ignored = {};
        }
        Object.keys(ignored).forEach(function(k) {
          var entry = ignored[k];
          if (!entry || !entry.id || String(entry.id).trim() === '' || String(entry.id) === 'unknown') {
            delete ignored[k];
          }
        });
        applyAll();
        publishMyIgnoreList();
      }).catch(function() { ignored = {}; applyAll(); });
    } catch(e) { ignored = {}; applyAll(); }
  }

  function saveIgnored() {
    try {
      miniappsAI.storage.setItem(STORAGE_KEY, JSON.stringify(ignored)).catch(function() {});
    } catch(e) {}
    try { window.__ignoredUsers = ignored; } catch(e) {}
    publishMyIgnoreList();
  }

  function publishMyIgnoreList() {
    try {
      var cu = getCurrentUser();
      if (!cu || !cu.id) return;
      var myId = String(cu.id);
      var listToPublish = {};
      Object.keys(ignored).forEach(function(uid) { listToPublish[uid] = true; });
      var db = window.database || window.db || window.firebaseDB || (window.firebase && window.firebase.database && window.firebase.database());
      if (!db) return;
      var ref = db.ref ? db.ref(PUBLIC_DB_PATH + '/' + myId + '/list') : null;
      if (!ref) return;
      ref.set(listToPublish).catch(function() {});
    } catch(e) {}
  }

  function fetchIgnoreListOf(userId, callback) {
    try {
      var db = window.database || window.db || window.firebaseDB || (window.firebase && window.firebase.database && window.firebase.database());
      if (!db) { callback({}); return; }
      var ref = db.ref ? db.ref(PUBLIC_DB_PATH + '/' + String(userId) + '/list') : null;
      if (!ref) { callback({}); return; }
      ref.once('value', function(snap) {
        var val = snap.val() || {};
        callback(val);
      }, function() { callback({}); });
    } catch(e) { callback({}); }
  }

  function isIgnored(userId) {
    if (!userId) return false;
    return !!ignored[String(userId)];
  }

  window.isIgnoredUser = isIgnored;
  window.isUserIgnored = isIgnored;

  function isInsideMembersList(el) {
    if (!el || typeof el.closest !== 'function') return false;
    return !!(
      el.closest('#members-list') || el.closest('#friends-sidebar-list') ||
      el.closest('#vip-members-list') || el.closest('#search-results-list') ||
      el.closest('#friends-panel') || el.closest('#vip-members-panel') ||
      el.closest('#members-panel') || el.closest('.sidebar') ||
      el.closest('[id="sidebar"]') || el.closest('.rooms-sidebar')
    );
  }

  function isAdminTarget(userId) {
    if (!userId) return false;
    var uid = String(userId);
    var adminKeywords = ['مالك','سوبر','أدمن','ادمن','owner','super','admin','superadmin','manager','root','مشرف','mod','moderator'];

    function checkObj(t) {
      if (!t) return false;
      if (t.isOwner === true || t.isSuperAdmin === true || t.isAdmin === true || t.admin === true || t.isMod === true) return true;
      var roleNum = Number(t.role);
      if (!isNaN(roleNum) && roleNum > 0 && roleNum <= 6) return true;
      var vals = [t.role, t.userRole, t.type, t.rank, t.level, t.position, t.memberType, t.status, t.group]
        .filter(Boolean).map(function(v){ return String(v).toLowerCase().trim(); });
      return vals.some(function(val) {
        return adminKeywords.some(function(k){ return val === k || val.indexOf(k) !== -1; });
      });
    }

    try {
      var allMembers = (typeof members !== 'undefined' ? members : null) || window.members || [];
      if (Array.isArray(allMembers) && allMembers.length > 0) {
        var t1 = allMembers.find(function(m) { return m && String(m.id) === uid; });
        if (t1 && checkObj(t1)) return true;
      }
    } catch(e) {}

    var caches = [window.usersCache, window.userCache, window.profileCache, window.membersCache, window.membersData, window.usersData, window.chatMembers, window.roomMembers];
    for (var ci = 0; ci < caches.length; ci++) {
      var cache = caches[ci];
      if (!cache) continue;
      var entry = null;
      if (Array.isArray(cache)) {
        entry = cache.find(function(m){ return m && String(m.id) === uid; });
      } else if (typeof cache === 'object') {
        entry = cache[uid];
      }
      if (entry && checkObj(entry)) return true;
    }

    try {
      var vipList = document.getElementById('vip-members-list');
      if (vipList) {
        var vipEl = vipList.querySelector('[data-uid="' + uid + '"],[data-user-id="' + uid + '"],[data-id="' + uid + '"]');
        if (vipEl) return true;
      }
    } catch(e) {}

    return false;
  }

  function ignoreUser(userId, userName) {
    if (!userId || String(userId).trim() === '' || String(userId) === 'unknown') {
      console.warn('ignore-system: لا يمكن التجاهل بدون ID صريح');
      return;
    }

    if (isAdminTarget(userId)) {
      console.log('🛡️ ignore-system: منع تجاهل إداري:', userId);
      try {
        if (typeof showChatNotifBanner === 'function') {
          showChatNotifBanner('fa-shield-alt', '#f59e0b', '⚠️ غير مسموح', 'لا يمكنك تجاهل أحد الإداريين 🛡️');
        } else {
          setTimeout(function() {
            var old = document.getElementById('ignore-block-toast');
            if (old) old.remove();
            var toast = document.createElement('div');
            toast.id = 'ignore-block-toast';
            toast.style.cssText = 'position:fixed;top:20px;left:50%;transform:translateX(-50%);z-index:2147483647;background:#f59e0b;color:white;padding:12px 20px;border-radius:12px;font-family:Almarai,Cairo,sans-serif;font-size:14px;font-weight:800;direction:rtl;box-shadow:0 4px 20px rgba(0,0,0,0.2);';
            toast.innerHTML = '<i class="fas fa-shield-alt" style="margin-left:8px;"></i>لا يمكنك تجاهل أحد الإداريين 🛡️';
            document.body.appendChild(toast);
            setTimeout(function() { if (toast.parentNode) toast.remove(); }, 3000);
          }, 0);
        }
      } catch(e) {}
      return;
    }

    var key = String(userId);
    ignored[key] = { id: key, name: userName || '', time: Date.now() };
    saveIgnored();

    closePrivateChatIfOpen(key);
    filterAllPMLists();
    applyToRoom();

    try {
      if (typeof showChatNotifBanner === 'function') {
        showChatNotifBanner('fa-ban', '#ef4444', 'تجاهل', 'تم تجاهل ' + (userName || userId) + ' - لن تظهر رسائله 🚫');
      }
    } catch(e) {}
  }

  function unignoreUser(userId, userName) {
    var key = String(userId || '');
    delete ignored[key];
    saveIgnored();

    document.querySelectorAll('[data-hidden-ignore="' + key + '"]').forEach(function(el) {
      if (!isInsideMembersList(el)) {
        el.style.display = '';
        el.removeAttribute('data-hidden-ignore');
      }
    });

    applyToRoom();

    try {
      if (typeof showChatNotifBanner === 'function') {
        showChatNotifBanner('fa-check-circle', '#22c55e', 'إلغاء التجاهل', 'تم إلغاء تجاهل المستخدم ✅');
      }
    } catch(e) {}
  }

  function filterAllPMLists() {
    if (!Object.keys(ignored).length) return;

    var pmContainerIds = ['private_list', 'private-dropdown-content', 'pm-list'];
    pmContainerIds.forEach(function(cId) {
      var container = document.getElementById(cId);
      if (!container) return;
      if (isInsideMembersList(container)) return;
      container.querySelectorAll('[data-user-id],[data-uid],[data-id],[data-member-id]').forEach(function(el) {
        if (isInsideMembersList(el)) return;
        var elUid = el.getAttribute('data-user-id') || el.getAttribute('data-uid') || el.getAttribute('data-id') || el.getAttribute('data-member-id') || '';
        if (elUid && isIgnored(elUid)) {
          el.style.setProperty('display', 'none', 'important');
          el.setAttribute('data-hidden-ignore', elUid);
        }
      });
    });

    var pmSelectors = ['.pm-list-item', '.private-item', '.pm-conv-item', '.pm-user-item', '.pm-contact', '.private-contact', '.pm-msg-wrapper', '[data-pm-user]'].join(', ');
    document.querySelectorAll(pmSelectors).forEach(function(el) {
      if (isInsideMembersList(el)) return;
      var elUid = el.getAttribute('data-user-id') || el.getAttribute('data-uid') || el.getAttribute('data-id') || el.getAttribute('data-sender-id') || '';
      if (!elUid) {
        var oc = el.getAttribute('onclick') || '';
        var m = oc.match(/openPrivateChat\s*\(\s*['"]?(\d+)['"]?\s*\)/);
        if (m) elUid = m[1];
      }
      if (elUid && isIgnored(elUid)) {
        el.style.setProperty('display', 'none', 'important');
        el.setAttribute('data-hidden-ignore', elUid);
      }
    });
  }

  function closePrivateChatIfOpen(uid) {
    try {
      var pmModal = document.getElementById('private_modal');
      if (!pmModal || pmModal.style.display === 'none') return;
      var uidStr = String(uid);
      var activeUid = String(window._activePMUserId || window.activePMUser || window.currentPMUserId || '');
      var pmContainer = document.getElementById('pm-messages-' + uidStr);
      var containerVisible = pmContainer && pmContainer.style.display !== 'none';
      if (activeUid === uidStr || containerVisible) {
        var backBtn = pmModal.querySelector('.pm-back-btn, [onclick*="showPMList"], .back-to-list');
        if (backBtn) backBtn.click();
        else if (typeof window.showPMList === 'function') window.showPMList();
        else if (typeof window.closePMChat === 'function') window.closePMChat();
        else {
          if (pmContainer) pmContainer.style.display = 'none';
          var listEl = document.getElementById('private_list');
          if (listEl) listEl.style.display = '';
        }
        window._activePMUserId = null;
        window.activePMUser    = null;
        window.currentPMUserId = null;
      }
    } catch(e) {}
    showIgnoredBanner(uid);
  }

  function showIgnoredBanner(uid) {
    var uidStr = String(uid);
    var container = document.getElementById('pm-messages-' + uidStr);
    if (!container) return;
    container.querySelectorAll('.pm-msg, .pm-message, .pm-msg-wrapper, [class*="message"]').forEach(function(msg) {
      msg.style.setProperty('display', 'none', 'important');
      msg.setAttribute('data-hidden-ignore', uidStr);
    });
    if (!container.querySelector('.ignore-pm-banner')) {
      var banner = document.createElement('div');
      banner.className = 'ignore-pm-banner';
      banner.style.cssText = 'display:flex;flex-direction:column;align-items:center;justify-content:center;padding:40px 20px;text-align:center;color:#94a3b8;font-family:Almarai,Cairo,sans-serif;gap:12px;min-height:200px;';
      banner.innerHTML = '<i class="fas fa-ban" style="font-size:40px;opacity:0.25;color:#ef4444;"></i>'
        + '<p style="font-size:14px;font-weight:700;color:#64748b;line-height:1.8;margin:0;">تم تجاهل هذا المستخدم - لن تظهر رسائله</p>'
        + '<p style="font-size:11px;color:#94a3b8;margin:0;">لإلغاء التجاهل: افتح ملفك الشخصي ← المزيد ← قائمة التجاهل</p>';
      container.appendChild(banner);
    }
  }

  function hideRoomMsg(wrapper) {
    if (!wrapper || wrapper.nodeType !== 1) return;
    if (wrapper.classList && wrapper.classList.contains('system')) return;
    if (isInsideMembersList(wrapper)) return;
    var authorId = wrapper.getAttribute('data-author-id') || wrapper.getAttribute('data-sender-id') || '';
    if (!authorId) return;
    var shouldHide = isIgnored(authorId);
    var currentlyHidden = wrapper.getAttribute('data-hidden-ignore') !== null;
    if (shouldHide && !currentlyHidden) {
      wrapper.style.setProperty('display', 'none', 'important');
      wrapper.setAttribute('data-hidden-ignore', authorId);
    } else if (!shouldHide && currentlyHidden) {
      wrapper.style.display = '';
      wrapper.removeAttribute('data-hidden-ignore');
    }
  }

  function applyToRoom() {
    var container = document.getElementById('messages-container');
    if (!container) return;
    container.querySelectorAll('.msg-wrapper').forEach(function(wrapper) {
      if (!isInsideMembersList(wrapper)) hideRoomMsg(wrapper);
    });
  }

  function applyAll() {
    applyToRoom();
    filterAllPMLists();
    Object.keys(ignored).forEach(function(uid) { showIgnoredBanner(uid); });
  }

  var BLOCKED_BTN_TEXTS = ['رسالة خاصة','رسالة','مراسلة','send message','private','طلب صداقة','إضافة صديق','صداقة','friend','إرسال هدية','هدية','gift','إرسال ذهب','ذهب','gold','كريدت','credit'];
  var BLOCKED_BTN_ICONS = ['fa-envelope','fa-paper-plane','fa-comment','fa-user-plus','fa-handshake','fa-gift','fa-coins','fa-dollar'];

  function isSensitiveBtn(btn) {
    var text = (btn.textContent || '').toLowerCase().trim();
    for (var ti = 0; ti < BLOCKED_BTN_TEXTS.length; ti++) {
      if (text.indexOf(BLOCKED_BTN_TEXTS[ti]) !== -1) return true;
    }
    var icons = btn.querySelectorAll('i[class*="fa-"]');
    for (var ii = 0; ii < icons.length; ii++) {
      var cls = icons[ii].className || '';
      for (var ici = 0; ici < BLOCKED_BTN_ICONS.length; ici++) {
        if (cls.indexOf(BLOCKED_BTN_ICONS[ici]) !== -1) return true;
      }
    }
    return false;
  }

  function hideInteractionBtnsFromPopup(profileOwnerId) {
    var popup = document.getElementById('member-popup-overlay');
    if (!popup) return;
    var moreBtn = document.getElementById('av-more-btn-added');
    if (moreBtn) {
      moreBtn.style.setProperty('display', 'none', 'important');
      moreBtn.setAttribute('data-blocked-by-ignore', profileOwnerId);
    }
    popup.querySelectorAll('button, a[role="button"], div[role="button"]').forEach(function(btn) {
      if (isSensitiveBtn(btn)) {
        btn.style.setProperty('display', 'none', 'important');
        btn.setAttribute('data-blocked-by-ignore', profileOwnerId);
      }
    });
  }

  function restoreInteractionBtnsInPopup() {
    var popup = document.getElementById('member-popup-overlay');
    if (!popup) return;
    popup.querySelectorAll('[data-blocked-by-ignore]').forEach(function(btn) {
      btn.style.removeProperty('display');
      btn.removeAttribute('data-blocked-by-ignore');
    });
  }

  function checkIfBlockedByProfileOwner(profileOwnerId) {
    if (!profileOwnerId) return;
    var cu = getCurrentUser();
    if (!cu || !cu.id) return;
    var myId = String(cu.id);
    var ownerId = String(profileOwnerId);
    if (myId === ownerId) return;
    fetchIgnoreListOf(ownerId, function(list) {
      if (list && list[myId]) hideInteractionBtnsFromPopup(ownerId);
    });
  }

  function patchShowMemberPopup() {
    var orig = window.showMemberPopup;
    if (typeof orig !== 'function' || orig.__ignoreV17) return;
    window.showMemberPopup = function(member) {
      var result = orig.apply(this, arguments);
      var profileOwnerId = member ? (member.id || member) : null;
      if (profileOwnerId) setTimeout(function() { checkIfBlockedByProfileOwner(profileOwnerId); }, 120);
      return result;
    };
    window.showMemberPopup.__ignoreV17 = true;
  }

  function watchMoreModal() {
    var obs = new MutationObserver(function(mutations) {
      mutations.forEach(function(mut) {
        mut.addedNodes.forEach(function(node) {
          if (node.nodeType !== 1) return;
          if (node.id === 'av-more-modal-wrap') {
            setTimeout(function() {
              var popup = document.getElementById('member-popup-overlay');
              if (!popup) return;
              var memberEl = popup.querySelector('[data-uid],[data-user-id],[data-member-id]');
              var profileOwnerId = memberEl ? (memberEl.getAttribute('data-uid') || memberEl.getAttribute('data-user-id') || memberEl.getAttribute('data-member-id')) : null;
              if (profileOwnerId) checkIfBlockedByProfileOwner(profileOwnerId);
            }, 60);
          }
        });
      });
    });
    obs.observe(document.body, { childList: true, subtree: false });
  }

  function renderIgnoreListInProfile(container) {
    container.innerHTML = '';
    var keys = Object.keys(ignored);
    if (!keys.length) {
      var empty = document.createElement('div');
      empty.style.cssText = 'padding:30px 16px;text-align:center;color:#94a3b8;font-family:Almarai,Cairo,sans-serif;';
      empty.innerHTML = '<i class="fas fa-check-circle" style="font-size:32px;opacity:0.3;margin-bottom:10px;display:block;color:#22c55e;"></i>'
        + '<p style="font-size:13px;font-weight:700;">قائمة التجاهل فارغة</p>'
        + '<p style="font-size:12px;margin-top:4px;opacity:0.7;">لم تقم بتجاهل أي مستخدم</p>';
      container.appendChild(empty);
      return;
    }
    keys.forEach(function(uid) {
      var entry = ignored[uid];
      if (!entry) return;
      var name    = entry.name || uid;
      var initial = (name.charAt(0) || '؟').toUpperCase();
      var item = document.createElement('div');
      item.setAttribute('data-ignore-item', uid);
      item.style.cssText = 'display:flex;align-items:center;gap:10px;padding:10px 14px;border-bottom:1px solid #f1f5f9;direction:rtl;';
      var av = document.createElement('div');
      av.style.cssText = 'width:38px;height:38px;border-radius:50%;background:linear-gradient(135deg,#ef4444,#dc2626);color:white;display:flex;align-items:center;justify-content:center;font-size:16px;font-weight:900;font-family:Almarai,sans-serif;flex-shrink:0;';
      av.textContent = initial;
      var info = document.createElement('div');
      info.style.cssText = 'flex:1;min-width:0;';
      var nameEl = document.createElement('div');
      nameEl.style.cssText = 'font-size:13px;font-weight:800;color:#1e293b;font-family:Almarai,Cairo,sans-serif;';
      nameEl.textContent = name;
      var timeEl = document.createElement('div');
      timeEl.style.cssText = 'font-size:11px;color:#94a3b8;margin-top:2px;';
      if (entry.time) {
        var d = new Date(entry.time);
        timeEl.textContent = 'منذ ' + d.toLocaleDateString('ar-SA');
      }
      info.appendChild(nameEl);
      info.appendChild(timeEl);
      var unBtn = document.createElement('button');
      unBtn.style.cssText = 'padding:6px 12px;background:#fff;border:1.5px solid #ef4444;color:#ef4444;border-radius:8px;cursor:pointer;font-family:Almarai,sans-serif;font-size:11px;font-weight:800;flex-shrink:0;';
      unBtn.innerHTML = '<i class="fas fa-times" style="margin-left:4px;"></i> إلغاء التجاهل';
      unBtn.addEventListener('mouseenter', function() { unBtn.style.background = '#ef4444'; unBtn.style.color = '#fff'; });
      unBtn.addEventListener('mouseleave', function() { unBtn.style.background = '#fff'; unBtn.style.color = '#ef4444'; });
      (function(capturedUid, capturedName, capturedItem) {
        unBtn.addEventListener('click', function() {
          unignoreUser(capturedUid, capturedName);
          capturedItem.style.opacity = '0';
          capturedItem.style.transition = 'opacity 0.2s';
          setTimeout(function() {
            capturedItem.remove();
            if (!container.querySelector('[data-ignore-item]')) renderIgnoreListInProfile(container);
          }, 200);
        });
      })(uid, name, item);
      item.appendChild(av);
      item.appendChild(info);
      item.appendChild(unBtn);
      container.appendChild(item);
    });
  }

  function showIgnoreListModal() {
    var old = document.getElementById('ignore-list-modal-wrap');
    if (old) old.remove();
    var wrap = document.createElement('div');
    wrap.id = 'ignore-list-modal-wrap';
    Object.assign(wrap.style, { position:'fixed', top:'0', left:'0', right:'0', bottom:'0', zIndex:'2147483647', display:'flex', alignItems:'center', justifyContent:'center', background:'rgba(15,23,42,0.72)', padding:'16px', fontFamily:'Almarai,Cairo,sans-serif', direction:'rtl' });
    var box = document.createElement('div');
    Object.assign(box.style, { background:'#ffffff', borderRadius:'18px', width:'100%', maxWidth:'360px', maxHeight:'80vh', display:'flex', flexDirection:'column', overflow:'hidden', boxShadow:'0 24px 60px rgba(0,0,0,0.4)' });
    var head = document.createElement('div');
    head.style.cssText = 'display:flex;align-items:center;gap:10px;padding:16px;border-bottom:1px solid #f1f5f9;flex-shrink:0;';
    head.innerHTML = '<div style="width:38px;height:38px;border-radius:11px;background:linear-gradient(135deg,#fee2e2,#fecaca);display:flex;align-items:center;justify-content:center;flex-shrink:0;"><i class="fas fa-ban" style="color:#ef4444;font-size:18px;"></i></div>'
      + '<div style="flex:1;"><div style="font-size:15px;font-weight:900;color:#1e293b;">قائمة التجاهل</div><div style="font-size:11px;color:#94a3b8;margin-top:2px;">المستخدمون الذين تم تجاهلهم</div></div>';
    var closeBtn = document.createElement('button');
    closeBtn.style.cssText = 'width:30px;height:30px;border-radius:50%;background:rgba(100,116,139,0.1);border:none;color:#64748b;font-size:13px;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;';
    closeBtn.innerHTML = '<i class="fas fa-times"></i>';
    closeBtn.addEventListener('click', function() { var w = document.getElementById('ignore-list-modal-wrap'); if (w) w.remove(); });
    head.appendChild(closeBtn);
    var body = document.createElement('div');
    body.style.cssText = 'flex:1;overflow-y:auto;';
    box.appendChild(head);
    box.appendChild(body);
    wrap.appendChild(box);
    document.body.appendChild(wrap);
    renderIgnoreListInProfile(body);
    wrap.addEventListener('click', function(e) { if (e.target === wrap) { var w = document.getElementById('ignore-list-modal-wrap'); if (w) w.remove(); } });
    box.style.transform = 'scale(0.88)'; box.style.opacity = '0';
    box.style.transition = 'transform 0.2s cubic-bezier(0.34,1.56,0.64,1), opacity 0.18s ease';
    requestAnimationFrame(function() { requestAnimationFrame(function() { box.style.transform = 'scale(1)'; box.style.opacity = '1'; }); });
  }

  window.showIgnoreList = showIgnoreListModal;

  function injectIgnoreBtn() {
    var profileModal = document.getElementById('profile_modal');
    if (!profileModal || profileModal.style.display === 'none') return;
    if (document.getElementById('ignore-list-profile-btn')) return;
    var actionArea = profileModal.querySelector('.profile-actions, .self-profile-actions, [class*="profile-action"], .settings-btns, .profile-btns');
    if (!actionArea) return;
    var cu = null;
    try { if (typeof currentUser !== 'undefined') cu = currentUser; } catch(e) {}
    if (!cu) cu = window.currentUser || window.myUser || window.me;
    if (!cu) return;
    var profileUserId = profileModal.querySelector('[data-user-id], [data-uid]');
    if (profileUserId) {
      var puid = profileUserId.getAttribute('data-user-id') || profileUserId.getAttribute('data-uid');
      if (puid && String(puid) !== String(cu.id)) return;
    }
    var btn = document.createElement('button');
    btn.id = 'ignore-list-profile-btn';
    var count = Object.keys(ignored).length;
    btn.style.cssText = 'display:flex;align-items:center;justify-content:center;gap:8px;width:100%;padding:10px 16px;background:#fff5f5;border:1.5px solid #fecaca;border-radius:10px;cursor:pointer;font-family:Almarai,Cairo,sans-serif;font-size:13px;font-weight:700;color:#dc2626;margin-top:8px;transition:all 0.15s;';
    btn.innerHTML = '<i class="fas fa-ban"></i> قائمة التجاهل'
      + (count > 0 ? ' <span style="background:#ef4444;color:white;border-radius:10px;padding:1px 7px;font-size:10px;">' + count + '</span>' : '');
    btn.addEventListener('mouseenter', function() { btn.style.background = '#fee2e2'; btn.style.borderColor = '#ef4444'; });
    btn.addEventListener('mouseleave', function() { btn.style.background = '#fff5f5'; btn.style.borderColor = '#fecaca'; });
    btn.addEventListener('click', function(e) { e.stopPropagation(); showIgnoreListModal(); });
    actionArea.appendChild(btn);
  }

  function watchProfileModal() {
    var profileModal = document.getElementById('profile_modal');
    if (!profileModal) { setTimeout(watchProfileModal, 1000); return; }
    var obs = new MutationObserver(function() {
      if (profileModal.style.display !== 'none') setTimeout(injectIgnoreBtn, 200);
    });
    obs.observe(profileModal, { attributes: true, attributeFilter: ['style'] });
    var content = document.getElementById('profile_content');
    if (content) {
      var cObs = new MutationObserver(function() { setTimeout(injectIgnoreBtn, 150); });
      cObs.observe(content, { childList: true, subtree: false });
    }
  }

  function watchRoom() {
    var container = document.getElementById('messages-container');
    if (!container) { setTimeout(watchRoom, 600); return; }
    var processing = false;
    var obs = new MutationObserver(function(mutations) {
      if (processing) return;
      processing = true;
      requestAnimationFrame(function() {
        mutations.forEach(function(mut) {
          mut.addedNodes.forEach(function(node) {
            if (!node || node.nodeType !== 1) return;
            if (isInsideMembersList(node)) return;
            if (node.classList && node.classList.contains('msg-wrapper')) hideRoomMsg(node);
          });
        });
        processing = false;
      });
    });
    obs.observe(container, { childList: true, subtree: false });
  }

  function watchPM() {
    var pmModal = document.getElementById('private_modal');
    if (!pmModal) { setTimeout(watchPM, 1000); return; }
    var modalObs = new MutationObserver(function() {
      if (pmModal.style.display !== 'none') {
        filterAllPMLists();
        Object.keys(ignored).forEach(function(uid) { showIgnoredBanner(uid); });
      }
    });
    modalObs.observe(pmModal, { attributes: true, attributeFilter: ['style'] });
    var content = document.getElementById('private_content') || pmModal;
    var contObs = new MutationObserver(function(mutations) {
      mutations.forEach(function(mut) {
        mut.addedNodes.forEach(function(node) {
          if (!node || node.nodeType !== 1) return;
          if (isInsideMembersList(node)) return;
          if (node.id && node.id.indexOf('pm-messages-') === 0) {
            var uid2 = node.id.replace('pm-messages-', '');
            if (isIgnored(uid2)) showIgnoredBanner(uid2);
          }
          var senderUid = node.getAttribute ? (node.getAttribute('data-sender-id') || node.getAttribute('data-uid') || node.getAttribute('data-user-id') || node.getAttribute('data-id') || '') : '';
          if (!senderUid && node.getAttribute) {
            var oc = node.getAttribute('onclick') || '';
            var m = oc.match(/openPrivateChat\s*\(\s*['"]?(\d+)['"]?\s*\)/);
            if (m) senderUid = m[1];
          }
          if (senderUid && isIgnored(senderUid)) {
            node.style.setProperty('display', 'none', 'important');
            node.setAttribute('data-hidden-ignore', senderUid);
          }
        });
      });
    });
    contObs.observe(content, { childList: true, subtree: true });
    var privateList = document.getElementById('private_list');
    if (privateList) {
      var listObs = new MutationObserver(function() { filterAllPMLists(); });
      listObs.observe(privateList, { childList: true, subtree: false });
    }
  }

  // ★★★ لا نلف renderMessages أبداً - نعمل على DOM فقط ★★★
  function patchMain() {
    var origOpen = window.openPrivateChat;
    if (typeof origOpen === 'function' && !origOpen.__ignoreV17) {
      window.openPrivateChat = function(userId) {
        var uidStr = String(userId);
        origOpen.apply(this, arguments);
        if (isIgnored(uidStr)) closePrivateChatIfOpen(uidStr);
      };
      window.openPrivateChat.__ignoreV17 = true;
    }

    var pmRenderFns = ['renderPMList','renderPrivateList','renderPrivateMessages','renderConversations','updatePMList','refreshPMList'];
    pmRenderFns.forEach(function(fnName) {
      var origFn = window[fnName];
      if (typeof origFn === 'function' && !origFn.__ignoreV17) {
        window[fnName] = function() {
          var result = origFn.apply(this, arguments);
          filterAllPMLists();
          return result;
        };
        window[fnName].__ignoreV17 = true;
      }
    });

    patchShowMemberPopup();

    window.ignoreUser           = function(userId, userName) { ignoreUser(userId, userName || ''); };
    window.ignoreUserPM         = function(userId) {
      var member = null;
      try { if (typeof members !== 'undefined' && Array.isArray(members)) {
        member = members.find(function(m) { return m && String(m.id) === String(userId); });
      }} catch(e) {}
      ignoreUser(userId, member ? member.name : '');
    };
    window.ignoreUserCompletely = function(memberId, memberName) { ignoreUser(memberId, memberName); };
    window.unignoreUser         = function(userId, userName) { unignoreUser(userId, userName || ''); };

    console.log('✅ ignore-system v17: تم اعتراض showMemberPopup + نشر قائمة التجاهل');
  }

  window.ignoreSystem = {
    ignore:    ignoreUser,
    unignore:  unignoreUser,
    isIgnored: isIgnored,
    getList:   function() { return ignored; },
    refresh:   applyAll,
    closeChat: closePrivateChatIfOpen,
    showList:  showIgnoreListModal,
    checkBlockedBy: checkIfBlockedByProfileOwner,
    restorePopupBtns: restoreInteractionBtnsInPopup
  };

  function init() {
    loadIgnored();
    watchRoom();
    watchPM();
    watchProfileModal();
    watchMoreModal();

    // ★ لا setInterval - فقط 3 محاولات محدودة
    setTimeout(function() { patchMain(); applyAll(); }, 500);
    setTimeout(function() { patchMain(); applyAll(); }, 1500);
    setTimeout(function() { patchMain(); }, 3000);

    document.addEventListener('roomChanged', function() {
      setTimeout(applyToRoom, 300);
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  console.log('✅ ignore-system.js v17 loaded');
})();

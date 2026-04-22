/**
 * friend-status-patch.js v3
 * =========================
 * ✅ يُظهر المستخدم الحالي في قائمة أصدقاء أي مستخدم هو صديقه
 * ✅ يُحدّث زر "طلب صداقة" ليعرض "أصدقاء ✓" إذا كانا أصدقاء بالفعل
 * ✅ البطاقة المُضافة بدون أي إطار أو لمعة (MutationObserver يحذفها فور إضافتها)
 * ✅ بدون لمس أي ملف آخر
 */
(function () {
  'use strict';
  if (window.__friendStatusPatchV3) return;
  window.__friendStatusPatchV3 = true;

  // =============================================
  // مساعدات جلب البيانات
  // =============================================
  function getCurrentUser() {
    try { if (typeof currentUser !== 'undefined' && currentUser) return currentUser; } catch(e){}
    return window.currentUser || window.myUser || window.me || null;
  }

  function getInitial(name) {
    if (!name) return '؟';
    return name.trim().charAt(0) || '؟';
  }

  function notify(icon, color, title, msg) {
    if (typeof showChatNotifBanner === 'function') {
      try { showChatNotifBanner(icon, color, title, msg); } catch(e){}
    }
  }

  // =============================================
  // فحص حالة الصداقة
  // =============================================
  function isFriendOf(memberId) {
    if (!memberId) return false;
    var cu = getCurrentUser();
    if (!cu) return false;
    var uid = String(memberId);

    if (String(cu.id) === uid) return false;

    var sources = [
      cu.friends, cu.friendsList, cu.myFriends, cu.friendsMap,
      window.friends, window.friendsList, window.myFriends
    ];

    for (var i = 0; i < sources.length; i++) {
      var src = sources[i];
      if (!src) continue;

      if (Array.isArray(src)) {
        for (var j = 0; j < src.length; j++) {
          var f = src[j];
          if (!f) continue;
          if (typeof f === 'string' || typeof f === 'number') {
            if (String(f) === uid) return true;
          } else if (typeof f === 'object') {
            var fid = String(f.id || f.uid || f.userId || f.friendId || '');
            if (fid === uid) return true;
          }
        }
      } else if (typeof src === 'object') {
        if (src[uid] !== undefined || src[memberId] !== undefined) return true;
      }
    }

    // الشريط الجانبي للأصدقاء كمصدر احتياطي
    var sidebar = document.getElementById('friends-sidebar-list');
    if (sidebar) {
      var selectors = [
        '[data-uid="' + uid + '"]',
        '[data-member-id="' + uid + '"]',
        '[data-id="' + uid + '"]',
        '[data-user-id="' + uid + '"]',
        '[data-friend-id="' + uid + '"]'
      ];
      for (var s = 0; s < selectors.length; s++) {
        if (sidebar.querySelector(selectors[s])) return true;
      }
    }

    return false;
  }

  // =============================================
  // حذف الإطارات واللمعات من بطاقة معينة
  // =============================================

  // الكلاسات/السمات التي تدل على إطار أو لمعة
  var FRAME_PATTERNS = [
    'frame', 'glitter', 'sparkle', 'glow', 'border-frame',
    'profile-frame', 'member-frame', 'avatar-frame', 'card-frame',
    'shimmer', 'shine', 'halo', 'aura', 'badge-frame'
  ];

  function isFrameOrSparkleEl(el) {
    if (!el || el.nodeType !== 1) return false;
    var cls = (el.className || '').toLowerCase();
    var id  = (el.id || '').toLowerCase();
    var tag = (el.tagName || '').toLowerCase();

    // canvas أو svg مُضاف ديناميكياً غالباً للمؤثرات
    if (tag === 'canvas' || tag === 'svg') return true;

    for (var p = 0; p < FRAME_PATTERNS.length; p++) {
      if (cls.indexOf(FRAME_PATTERNS[p]) !== -1) return true;
      if (id.indexOf(FRAME_PATTERNS[p])  !== -1) return true;
    }
    return false;
  }

  function stripFramesFromCard(card) {
    // احذف أي عناصر إطار أو لمعة موجودة الآن
    var children = Array.prototype.slice.call(card.children);
    children.forEach(function(child) {
      if (isFrameOrSparkleEl(child)) {
        card.removeChild(child);
      }
    });

    // أيضاً أزل style مباشر للإطار على البطاقة نفسها
    card.style.border    = 'none';
    card.style.boxShadow = 'none';
    card.style.outline   = 'none';
  }

  function watchCardForFrames(card) {
    // إزالة فورية
    stripFramesFromCard(card);

    // مراقبة مستمرة: إذا أضاف أي patch إطاراً أو لمعة، نحذفها فوراً
    var obs = new MutationObserver(function(muts) {
      var needsStrip = false;
      muts.forEach(function(m) {
        m.addedNodes.forEach(function(node) {
          if (isFrameOrSparkleEl(node)) needsStrip = true;
        });
        // إذا تغير الـ style (border, boxShadow)
        if (m.type === 'attributes' && m.attributeName === 'style') needsStrip = true;
      });
      if (needsStrip) stripFramesFromCard(card);
    });

    obs.observe(card, {
      childList: true,
      attributes: true,
      attributeFilter: ['style', 'class']
    });
  }

  // =============================================
  // 1) تحديث زر الصداقة في popup "المزيد"
  // =============================================
  function watchMoreModal() {
    var observer = new MutationObserver(function(muts) {
      muts.forEach(function(m) {
        m.addedNodes.forEach(function(node) {
          if (!node || node.nodeType !== 1) return;
          if (node.id === 'av-more-modal-wrap') {
            setTimeout(function() { updateFriendBtn(node); }, 60);
          }
        });
      });
    });
    observer.observe(document.body, { childList: true });
  }

  function updateFriendBtn(wrap) {
    if (!wrap) return;
    var member = window.__currentPopupMember;
    if (!member) return;
    var memberId = String(member.id || member.uid || member || '');
    if (!memberId) return;

    if (!isFriendOf(memberId)) return;

    var buttons = wrap.querySelectorAll('button');
    buttons.forEach(function(btn) {
      var txt = (btn.textContent || '').trim();
      if (txt.indexOf('طلب صداقة') === -1 && txt.indexOf('إضافة صديق') === -1) return;

      var icon = btn.querySelector('i');
      if (icon) {
        icon.className = 'fas fa-user-check';
        icon.style.setProperty('color', '#22c55e', 'important');
      }

      var label = btn.querySelector('span');
      if (label) {
        label.textContent = 'أصدقاء ✓';
      }

      btn.onclick = function(e) {
        e.stopPropagation();
        notify('fa-user-friends', '#22c55e', 'أصدقاء', 'أنتما بالفعل أصدقاء ✓');
      };
    });
  }

  // =============================================
  // 2) تتبع العضو الذي فُتح له popup
  // =============================================
  function hookShowMemberPopup() {
    var orig = window.showMemberPopup;
    if (typeof orig !== 'function' || orig.__friendStatusHooked) return;

    var wrapped = function(member) {
      window.__currentPopupMember = member;
      return orig.apply(this, arguments);
    };

    Object.keys(orig).forEach(function(k) { try { wrapped[k] = orig[k]; } catch(e){} });
    wrapped.__friendStatusHooked = true;
    window.showMemberPopup = wrapped;
    console.log('✅ friend-status-patch: hooked showMemberPopup');
  }

  // =============================================
  // 3) إظهار المستخدم الحالي في قائمة أصدقاء
  // =============================================
  function watchFriendsContent() {
    var friendsContent = document.getElementById('friends-content');
    if (!friendsContent) {
      setTimeout(watchFriendsContent, 600);
      return;
    }

    var obs = new MutationObserver(function(muts) {
      var added = muts.some(function(m) { return m.addedNodes.length > 0; });
      if (!added) return;

      var pm = document.getElementById('profile_modal');
      var isOpen = pm && pm.style.display !== 'none' && pm.style.display !== '';
      if (!isOpen) return;

      setTimeout(ensureCurrentUserVisible, 120);
      setTimeout(ensureCurrentUserVisible, 400);
    });

    obs.observe(friendsContent, { childList: true, subtree: true });
  }

  function ensureCurrentUserVisible() {
    var cu = getCurrentUser();
    if (!cu || !cu.id) return;

    var pm = document.getElementById('profile_modal');
    var isOpen = pm && pm.style.display !== 'none' && pm.style.display !== '';
    if (!isOpen) return;

    var viewedId = window.__viewingProfileUserId;
    if (!viewedId) return;
    if (String(cu.id) === String(viewedId)) return;

    var viewedUser = window.__viewingProfileUser || null;
    var areWeActuallyFriends = isFriendOf(viewedId);

    if (!areWeActuallyFriends && viewedUser) {
      var vFriends = viewedUser.friends || viewedUser.friendsList || viewedUser.myFriends || [];
      if (Array.isArray(vFriends)) {
        var cuId = String(cu.id);
        areWeActuallyFriends = vFriends.some(function(f) {
          if (!f) return false;
          if (typeof f === 'string' || typeof f === 'number') return String(f) === cuId;
          if (typeof f === 'object') return String(f.id || f.uid || f.userId || '') === cuId;
          return false;
        });
      } else if (typeof vFriends === 'object') {
        areWeActuallyFriends = !!(vFriends[String(cu.id)]);
      }
    }

    if (!areWeActuallyFriends) return;

    var friendsContent = document.getElementById('friends-content');
    if (!friendsContent) return;

    var cuIdStr = String(cu.id);

    var selectors = [
      '[data-uid="' + cuIdStr + '"]',
      '[data-member-id="' + cuIdStr + '"]',
      '[data-id="' + cuIdStr + '"]',
      '[data-user-id="' + cuIdStr + '"]'
    ];
    for (var si = 0; si < selectors.length; si++) {
      if (friendsContent.querySelector(selectors[si])) return;
    }

    var grid = friendsContent.querySelector('[id*="friends-tab-grid"]')
      || friendsContent.querySelector('[class*="friends-grid"]')
      || friendsContent.querySelector('[class*="friend-grid"]');

    if (!grid) {
      var allDivs = friendsContent.querySelectorAll('div');
      for (var di = 0; di < allDivs.length; di++) {
        if (allDivs[di].children.length >= 1) {
          var cs = window.getComputedStyle(allDivs[di]);
          if (cs.display === 'flex' || cs.display === 'grid') {
            grid = allDivs[di];
            break;
          }
        }
      }
    }

    if (!grid) return;

    injectCurrentUserCard(grid, cu);
  }

  function injectCurrentUserCard(grid, cu) {
    var cuId = String(cu.id);

    if (grid.querySelector('[data-uid="' + cuId + '"]')) return;

    // نسخ أول بطاقة موجودة كقالب
    var template = grid.querySelector('[data-uid]') || grid.firstElementChild;

    var card = document.createElement('div');
    card.setAttribute('data-uid', cuId);
    card.setAttribute('data-is-current-user', '1');
    // سمة خاصة تمنع patches الإطارات من الاستهداف
    card.setAttribute('data-no-frame', '1');
    card.setAttribute('data-no-sparkle', '1');

    // نفس class وstyle البطاقات العادية تماماً
    if (template) {
      card.className = template.className;
      card.style.cssText = template.style.cssText;
    } else {
      card.style.cssText = [
        'display:flex',
        'flex-direction:row',
        'align-items:center',
        'width:100%',
        'flex:0 0 auto',
        'min-height:48px',
        'max-height:56px',
        'padding:6px 10px',
        'margin:0 0 2px 0',
        'border-radius:12px',
        'background:transparent',
        'box-sizing:border-box',
        'gap:10px',
        'cursor:pointer',
        'direction:rtl',
        'position:relative'
      ].join(';');
    }

    // ===== الأفاتار - نسخ من القالب =====
    var av = document.createElement('div');
    av.className = 'member-avatar';

    var templateAv = template ? template.querySelector('.member-avatar') : null;
    if (templateAv) {
      av.style.cssText = templateAv.style.cssText;
    } else {
      av.style.cssText = [
        'width:36px','height:36px','min-width:36px','min-height:36px',
        'border-radius:50%','background:#e2e8f0',
        'display:flex','align-items:center','justify-content:center',
        'font-size:14px','color:#475569','font-weight:700',
        'font-family:Cairo,Almarai,sans-serif',
        'flex-shrink:0','overflow:hidden'
      ].join(';');
    }

    if (cu.avatar || cu.avatarUrl) {
      var img = document.createElement('img');
      img.src = cu.avatar || cu.avatarUrl;
      img.style.cssText = 'width:100%;height:100%;object-fit:cover;border-radius:50%;';
      img.onerror = function() { av.textContent = getInitial(cu.name || cu.username || '؟'); };
      av.appendChild(img);
    } else {
      av.textContent = getInitial(cu.name || cu.username || '؟');
    }

    // ===== الاسم فقط - بدون شارة أو زخرفة =====
    var nameEl = document.createElement('div');

    var templateName = template
      ? (template.querySelector('[class*="name"]') || template.querySelector('div:last-child'))
      : null;
    if (templateName) {
      nameEl.className = templateName.className;
      nameEl.style.cssText = templateName.style.cssText;
    } else {
      nameEl.style.cssText = [
        'flex:1','min-width:0','overflow:hidden',
        'font-size:12px','font-weight:700','color:#1e293b',
        'white-space:nowrap','text-overflow:ellipsis',
        'font-family:Cairo,Almarai,sans-serif'
      ].join(';');
    }
    nameEl.textContent = cu.name || cu.username || 'أنت';

    card.appendChild(av);
    card.appendChild(nameEl);

    // فتح ملفي الشخصي عند الضغط
    card.addEventListener('click', function() {
      if (typeof showSelfProfile === 'function') {
        try { showSelfProfile(); } catch(e){}
      } else if (typeof showMemberProfile === 'function') {
        try { showMemberProfile(cu); } catch(e){}
      }
    });

    // إضافة البطاقة أولاً
    if (grid.firstChild) {
      grid.insertBefore(card, grid.firstChild);
    } else {
      grid.appendChild(card);
    }

    // ★ مراقبة البطاقة وحذف أي إطار أو لمعة تُضاف إليها
    watchCardForFrames(card);

    // تأكيد إضافي بعد 300ms و800ms (بعد أن تنتهي patches الإطارات)
    setTimeout(function() { stripFramesFromCard(card); }, 300);
    setTimeout(function() { stripFramesFromCard(card); }, 800);
    setTimeout(function() { stripFramesFromCard(card); }, 1500);

    console.log('✅ friend-status-patch v3: أُضيف المستخدم الحالي بدون إطار/لمعة لقائمة أصدقاء', window.__viewingProfileUserId);
  }

  // =============================================
  // تطبيق + مراقبة دوال الملف الشخصي
  // =============================================
  function hookProfileFunctions() {
    [
      'showMemberProfile', 'showProfileModal',
      'openProfileModal',  'viewProfile', 'openProfile'
    ].forEach(function(fnName) {
      var orig = window[fnName];
      if (typeof orig !== 'function' || orig.__friendStatusProfileHooked) return;
      window[fnName] = function() {
        // ✅ حدّد window.__viewingProfileUserId بدقة قبل فتح الملف
        var rawArg = arguments[0] || null;
        if (rawArg) {
          if (typeof rawArg === 'object' && rawArg.id) {
            window.__viewingProfileUserId  = String(rawArg.id);
            window.__lastOpenedProfileUserId = String(rawArg.id);
          } else if (typeof rawArg === 'string' || typeof rawArg === 'number') {
            window.__viewingProfileUserId  = String(rawArg);
            window.__lastOpenedProfileUserId = String(rawArg);
          }
        }
        var r = orig.apply(this, arguments);
        setTimeout(ensureCurrentUserVisible, 400);
        setTimeout(ensureCurrentUserVisible, 900);
        setTimeout(ensureCurrentUserVisible, 1800);
        return r;
      };
      window[fnName].__friendStatusProfileHooked = true;
    });
  }

  function hookShowProfileTab() {
    var orig = window.showProfileTab;
    if (typeof orig !== 'function' || orig.__friendStatusTabHooked) return;
    window.showProfileTab = function(tab) {
      var r = orig.apply(this, arguments);
      if (tab === 'friends') {
        setTimeout(ensureCurrentUserVisible, 150);
        setTimeout(ensureCurrentUserVisible, 500);
        setTimeout(ensureCurrentUserVisible, 1000);
      }
      return r;
    };
    window.showProfileTab.__friendStatusTabHooked = true;
  }

  // =============================================
  // تثبيت
  // =============================================
  function install() {
    hookShowMemberPopup();
    hookProfileFunctions();
    hookShowProfileTab();
    watchMoreModal();
    watchFriendsContent();
    console.log('✅ friend-status-patch v3: جاهز - يُظهر المستخدم بدون إطار/لمعة');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() { setTimeout(install, 1200); });
  } else {
    setTimeout(install, 1200);
  }

  setTimeout(install, 2500);
  setTimeout(install, 4000);

})();

// ===== pm-improvements-patch.js v7 =====
(function () {
  if (window.__pmImprovementsPatchApplied) return;
  window.__pmImprovementsPatchApplied = true;

  var style = document.createElement('style');
  style.id = 'pm-improvements-style';
  style.textContent = `

/* ===== هيدر الخاص ===== */
.pm-header {
  display: flex; align-items: center; gap: 0;
  padding: 10px 14px;
  background: linear-gradient(135deg, #f8fafc, #f1f5f9);
  border-bottom: 1px solid #e2e8f0;
  position: sticky; top: 0; z-index: 20; flex-shrink: 0;
}
.pm-header-info { display: flex; align-items: center; gap: 10px; flex: 1; min-width: 0; }
.pm-avatar {
  width: 44px; height: 44px; border-radius: 50%; flex-shrink: 0;
  position: relative; display: flex; align-items: center; justify-content: center;
  font-size: 18px; font-weight: 700;
}
.pm-header-text { flex: 1; min-width: 0; }
.pm-name { font-size: 15px; font-weight: 900; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; line-height: 1.2; }
.pm-status { font-size: 11px; font-weight: 700; margin-top: 2px; display: flex; align-items: center; gap: 4px; }
.pm-header-controls { display: flex; align-items: center; gap: 4px; flex-shrink: 0; }
.pm-ctrl-btn {
  width: 32px; height: 32px; border-radius: 50%;
  background: rgba(0,0,0,0.06); border: none; color: #64748b;
  font-size: 13px; cursor: pointer;
  display: flex; align-items: center; justify-content: center; transition: all 0.2s;
}
.pm-ctrl-btn:hover { background: #e2e8f0; color: #1e293b; }
.pm-ctrl-close:hover { background: #fee2e2; color: #ef4444; }

/* ===== منطقة الرسائل ===== */
.pm-messages {
  flex: 1; overflow-y: auto;
  padding: 8px 0 8px;
  display: flex; flex-direction: column; gap: 0;
  background: #fff; scroll-behavior: smooth;
}
.pm-messages::-webkit-scrollbar { width: 3px; }
.pm-messages::-webkit-scrollbar-thumb { background: #e2e8f0; border-radius: 3px; }

/* ===== رسالة خاصة ===== */
.pm-msg-wrapper {
  padding: 4px 10px;
  display: flex; align-items: flex-start; gap: 0;
  width: 100%; box-sizing: border-box; position: relative;
}
.pm-msg-wrapper:hover .pm-msg-opts-btn { opacity: 1; }

/* الأفاتار */
.pm-msg-avatar-wrap { flex-shrink: 0; margin-top: 2px; cursor: pointer; }
.pm-msg-avatar-wrap .member-avatar {
  width: 40px !important; height: 40px !important;
  font-size: 14px !important; position: relative;
}
.pm-msg-avatar-wrap .member-avatar img {
  width: 100%; height: 100%; border-radius: 50%; object-fit: cover;
}

/* رسائلي - من اليمين */
.pm-msg-wrapper-own { flex-direction: row; }
.pm-msg-wrapper-own .pm-msg-bubble-wrap { margin-right: 0; margin-left: 6px; }
.pm-msg-bubble-own { background: #dcfce7 !important; }
.pm-msg-bubble-own.girl-bubble { background: #fce7f3 !important; }
.pm-msg-bubble-header-own { flex-direction: row-reverse; }
.pm-msg-arrow-own {
  width: 0; height: 0;
  border-top: 6px solid transparent; border-bottom: 6px solid transparent;
  border-right: 8px solid #bbf7d0; border-left: none !important;
  margin-top: 10px; flex-shrink: 0;
}

/* مثلث رسائل الطرف الثاني */
.pm-msg-arrow {
  width: 0; height: 0;
  border-top: 6px solid transparent; border-bottom: 6px solid transparent;
  border-left: 8px solid #bfdbfe;
  margin-top: 10px; flex-shrink: 0;
}
.pm-msg-arrow.girl-arrow { border-left-color: #fbcfe8; }

/* فقاعة الرسالة */
.pm-msg-bubble-wrap { flex: 1; min-width: 0; margin-right: 6px; }
.pm-msg-bubble { background: #eff6ff; border-radius: 12px; padding: 8px 12px; position: relative; }
.pm-msg-bubble.girl-bubble { background: #fdf2f8; }

/* هيدر الفقاعة */
.pm-msg-bubble-header { display: flex; align-items: center; gap: 6px; margin-bottom: 4px; }
.pm-msg-bubble-name { font-size: 12px; font-weight: 900; line-height: 1.3; display: none !important; }
.pm-msg-bubble-time { font-size: 10px; color: #94a3b8; font-weight: 600; white-space: nowrap; flex-shrink: 0; }
.pm-msg-opts-btn {
  width: 22px; height: 22px; border-radius: 50%;
  background: transparent; border: none; color: #cbd5e1;
  font-size: 10px; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0; transition: all 0.15s; opacity: 0; margin-right: auto;
}
.pm-msg-opts-btn:hover { color: #475569; background: rgba(0,0,0,0.06); }

/* نص الرسالة */
.pm-msg-text { font-size: 14px; line-height: 1.55; word-break: break-word; color: #1e293b; }

/* اقتباس الرد */
.pm-reply-quote {
  background: rgba(0,0,0,0.06); border-right: 3px solid #3b82f6;
  border-radius: 8px; padding: 5px 8px; margin-bottom: 6px; font-size: 12px; cursor: pointer;
}
.pm-reply-quote-author { font-size: 11px; font-weight: 800; color: #3b82f6; margin-bottom: 2px; }
.pm-reply-quote-text { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; color: #64748b; }

/* صورة */
.pm-msg-image-wrap {
  display: inline-flex; align-items: center; gap: 8px;
  background: rgba(0,0,0,0.06); border-radius: 10px; padding: 8px 12px;
  cursor: pointer; transition: background 0.2s;
}
.pm-msg-image-wrap:hover { background: rgba(0,0,0,0.12); }

/* هدية */
.pm-msg-gift { font-size: 26px; text-align: center; }

/* فاصل التاريخ */
.pm-date-sep {
  display: flex; align-items: center; gap: 10px;
  padding: 10px 14px 4px; font-size: 11px; font-weight: 700; color: #94a3b8;
}
.pm-date-sep::before, .pm-date-sep::after { content: ''; flex: 1; height: 1px; background: #f1f5f9; }

/* ===== قسم الإدخال ===== */
.pm-input-area { border-top: 1px solid #e2e8f0; padding: 7px 8px; background: #fff; flex-shrink: 0; overflow: hidden; }
.pm-reply-preview {
  display: flex; align-items: center; gap: 8px;
  background: #eff6ff; border-right: 3px solid #3b82f6;
  border-radius: 10px; padding: 7px 10px; margin-bottom: 8px; font-size: 12px;
}
.pm-reply-content { flex: 1; min-width: 0; }
.pm-reply-author { font-weight: 800; color: #2563eb; font-size: 11px; margin-bottom: 2px; }
.pm-reply-text { color: #64748b; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
.pm-cancel-reply {
  width: 22px; height: 22px; border-radius: 50%;
  background: rgba(0,0,0,0.08); border: none; color: #94a3b8; cursor: pointer;
  font-size: 11px; display: flex; align-items: center; justify-content: center; flex-shrink: 0;
}
.pm-input-row { display: flex; align-items: center; gap: 4px; width: 100%; overflow: hidden; }
.pm-send-btn {
  width: 34px; height: 34px; min-width: 34px; border-radius: 50%;
  background: linear-gradient(135deg, #2563eb, #1d4ed8);
  border: none; color: white; font-size: 13px; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0; transition: all 0.2s; box-shadow: 0 3px 10px rgba(37,99,235,0.3);
}
.pm-send-btn:hover { transform: scale(1.08); }
.pm-input {
  flex: 1; min-width: 0; padding: 9px 11px;
  border: 1.5px solid #e2e8f0; border-radius: 22px;
  font-family: Almarai, Cairo, sans-serif; font-size: 13px;
  color: #1e293b; outline: none; background: #f8fafc;
  direction: rtl; transition: border-color 0.2s;
  overflow: hidden; text-overflow: ellipsis; white-space: nowrap;
}
.pm-input:focus { border-color: #3b82f6; background: #fff; }
.pm-emoji-toggle {
  width: 32px; height: 32px; min-width: 32px; border-radius: 50%;
  background: transparent; border: none; font-size: 18px; cursor: pointer;
  display: flex; align-items: center; justify-content: center;
  flex-shrink: 0; transition: transform 0.2s;
}
.pm-emoji-toggle:hover { transform: scale(1.15); }
.pm-plus-btn {
  width: 32px; height: 32px; min-width: 32px; border-radius: 50%;
  background: #f1f5f9; border: none; color: #64748b; font-size: 14px;
  cursor: pointer; display: flex; align-items: center; justify-content: center;
  flex-shrink: 0; transition: all 0.2s;
}
.pm-plus-btn:hover { background: #e2e8f0; }
.pm-emoji-picker {
  display: none; flex-wrap: wrap; gap: 4px;
  padding: 8px 4px; max-height: 120px; overflow-y: auto; direction: rtl;
}
.pm-emoji-picker.open { display: flex; }

/* فارغ */
.pm-empty {
  flex: 1; display: flex; flex-direction: column;
  align-items: center; justify-content: center;
  color: #94a3b8; padding: 40px 20px; text-align: center; gap: 12px;
}
.pm-empty i { font-size: 50px; opacity: 0.2; }
.pm-empty p { font-size: 14px; font-weight: 700; }

/* مؤشر الكتابة */
.pm-typing-indicator { display: flex; align-items: center; gap: 4px; padding: 6px 12px; font-size: 11px; color: #94a3b8; }
.pm-typing-bubble { display: flex; gap: 3px; align-items: center; background: #f1f5f9; border-radius: 12px; padding: 6px 10px; }
.pm-typing-bubble .typing-dot {
  width: 6px; height: 6px; border-radius: 50%;
  background: #94a3b8; animation: pm-bounce 1.4s ease-in-out infinite;
}
.pm-typing-bubble .typing-dot:nth-child(2) { animation-delay: 0.16s; }
.pm-typing-bubble .typing-dot:nth-child(3) { animation-delay: 0.32s; }
@keyframes pm-bounce {
  0%,80%,100% { transform: translateY(0); }
  40% { transform: translateY(-5px); }
}

/* dropdown الإعدادات */
.pm-settings-dropdown {
  position: absolute; top: 60px; left: 10px;
  background: #fff; border-radius: 14px;
  box-shadow: 0 8px 28px rgba(0,0,0,0.15);
  border: 1px solid #e2e8f0; z-index: 100;
  overflow: hidden; display: none; min-width: 180px;
}
.pm-settings-dropdown.show { display: block; }
.pm-settings-item {
  padding: 11px 14px; font-size: 13px; font-weight: 700;
  color: #1e293b; cursor: pointer;
  display: flex; align-items: center; gap: 8px;
  transition: background 0.15s; border-bottom: 1px solid #f8fafc;
}
.pm-settings-item:last-child { border-bottom: none; }
.pm-settings-item:hover { background: #f8fafc; }
.pm-settings-item.danger { color: #ef4444; }
.pm-settings-item.danger:hover { background: #fff1f2; }

/* نافذة الخاص - من حافة لحافة */
#private_modal {
  padding: 0 !important;
  align-items: flex-end !important;
  justify-content: stretch !important;
}
#private_modal .private_modal_in,
.private_modal_in {
  width: 100% !important; max-width: 100% !important; min-width: 0 !important;
  height: calc(100dvh - 56px) !important; max-height: calc(100dvh - 56px) !important;
  border-radius: 0 !important; margin: 0 !important;
  position: fixed !important; top: 56px !important;
  left: 0 !important; right: 0 !important; bottom: 0 !important;
  box-shadow: none !important;
}
#private_modal .private_modal_in.pm-fullscreen,
.private_modal_in.pm-fullscreen {
  top: 0 !important; height: 100dvh !important; max-height: 100dvh !important;
}

/* dropdown خيارات الرسالة */
.pm-msg-dropdown {
  background: #fff; border-radius: 14px;
  box-shadow: 0 8px 28px rgba(0,0,0,0.18);
  border: 1px solid #e2e8f0; overflow: hidden; min-width: 170px;
}
.pm-dropdown-item {
  display: flex; align-items: center; gap: 10px;
  padding: 12px 16px; font-size: 13px; font-weight: 700; color: #1e293b;
  cursor: pointer; transition: background 0.15s; border-bottom: 1px solid #f8fafc;
}
.pm-dropdown-item:last-child { border-bottom: none; }
.pm-dropdown-item:hover { background: #f8fafc; }
.pm-dropdown-item.danger { color: #ef4444; }
.pm-dropdown-item.danger:hover { background: #fff1f2; }
.pm-dropdown-item i { color: #94a3b8; font-size: 14px; width: 16px; text-align: center; }

/* علامة القراءة */
.pm-read-receipt { font-size: 10px; color: #94a3b8; }
.pm-read-receipt.read { color: #3b82f6; }

/* إخفاء زر الإيموجي القديم في الخاص فقط */
#private_content .pm-emoji-toggle { display: none !important; }
#private_content .pm-emoji-picker { display: none !important; }
`;
  document.head.appendChild(style);

  // ===========================
  // كاش المحادثات (يُملأ عند فتح الخاص)
  // ===========================
  if (!window.__pmConvCache) window.__pmConvCache = {};

  // ===========================
  // جلب currentUser من كل المصادر
  // ===========================
  function getRealCurrentUser() {
    try { if (typeof currentUser !== 'undefined' && currentUser && currentUser.id) return currentUser; } catch(e) {}
    if (window.__currentUser && window.__currentUser.id) return window.__currentUser;
    var globals = ['currentUser','me','myProfile','loggedUser','user','myData','selfUser','loginUser','userData','profile','myUser','sessionUser','authUser'];
    for (var gi = 0; gi < globals.length; gi++) {
      var obj = window[globals[gi]];
      if (obj && typeof obj === 'object' && obj.id) return obj;
    }
    try {
      var arr;
      try { arr = typeof members !== 'undefined' ? members : null; } catch(e2) { arr = null; }
      if (!arr) arr = window.members || window.allMembers;
      if (Array.isArray(arr)) {
        var found = arr.find(function(m) { return m && (m.isOwner || m.isMyself || m.isSelf); });
        if (found) return found;
      }
    } catch(e) {}
    return null;
  }

  // ===========================
  // دوال مساعدة
  // ===========================
  function escHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function fmtTime(ts) {
    if (!ts) return '';
    var d = new Date(ts);
    return d.toLocaleTimeString('ar', { hour: '2-digit', minute: '2-digit' });
  }

  // جلب الأفاتار — يغطي كل أسماء الحقول الممكنة
  function extractAvatar(obj) {
    if (!obj) return null;
    var val = obj.avatarUrl || obj.avatar || obj.photo || obj.picture ||
              obj.profilePic || obj.profilePicture || obj.image || obj.img ||
              obj.profileImage || obj.userAvatar || obj.photoUrl ||
              obj.userAvatarUrl || obj.userPhoto || obj.userPicture ||
              obj.userProfilePic || obj.photoURL || obj.imageUrl ||
              obj.userImageUrl || obj.userImg || obj.avatarURL ||
              obj.profile_pic || obj.profile_photo || obj.user_avatar ||
              (obj.userData && (obj.userData.avatarUrl || obj.userData.avatar || obj.userData.photo)) ||
              null;
    if (!val || typeof val !== 'string' || val.length < 5) return null;
    return val;
  }

  // جلب معلومات عضو — يحاول كل المصادر
  function getMemberInfo(userId, fallbackGender, fallbackColor, fallbackName, fallbackAvatar) {
    var member = null;

    // ① الوصول المباشر لـ members (let في main.js)
    try {
      if (typeof members !== 'undefined' && Array.isArray(members)) {
        member = members.find(function(m) { return m && String(m.id) === String(userId); }) || null;
      }
    } catch(e) {}

    // ② window globals
    if (!member) {
      try {
        var sources = ['members','allMembers','chatMembers','roomMembers','onlineMembers','userList','memberList','users'];
        for (var si = 0; si < sources.length; si++) {
          var arr = window[sources[si]];
          if (arr && Array.isArray(arr)) {
            var f = arr.find(function(m) { return m && (String(m.id) === String(userId)); });
            if (f) { member = f; break; }
          }
        }
      } catch(e) {}
    }

    // ③ من كاش المحادثات
    var cachedConv = window.__pmConvCache[userId];

    var avatar = extractAvatar(member) || extractAvatar(cachedConv) || fallbackAvatar || null;

    return {
      gender:    (member && member.gender) || (cachedConv && cachedConv.userGender) || fallbackGender || 'nosex',
      color:     (member && (member.color || member.nameColor)) || (cachedConv && cachedConv.userColor) || fallbackColor || '#2563eb',
      name:      (member && member.name) || (cachedConv && cachedConv.userName) || fallbackName || '؟',
      nameColor: (member && member.nameColor) || (member && member.color) || (cachedConv && cachedConv.userColor) || fallbackColor || '#2563eb',
      nameFont:  (member && member.nameFont) || (cachedConv && cachedConv.userNameFont) || '',
      role:      (member && member.role) || (cachedConv && cachedConv.userRole) || '',
      avatarUrl: avatar,
      rawMember: member || cachedConv || null
    };
  }

  // جلب معلوماتي أنا
  function getMyInfo() {
    var cu = getRealCurrentUser();
    return {
      gender:    (cu && cu.gender) || 'nosex',
      color:     (cu && (cu.color || cu.nameColor)) || '#2563eb',
      name:      (cu && (cu.name || cu.username || cu.displayName)) || '؟',
      nameColor: (cu && cu.nameColor) || (cu && cu.color) || '#2563eb',
      nameFont:  (cu && cu.nameFont) || '',
      role:      (cu && cu.role) || '',
      avatarUrl: extractAvatar(cu),
      rawMember: cu || null
    };
  }

  // بناء الأفاتار HTML
  function buildAvatarHtml(gender, color, avatarUrl, name, uid, isOwn) {
    var genderClass = gender || 'nosex';
    var bgStyle = 'background:' + color + ';';
    var avatarContent = '';

    var hasValidAvatar = avatarUrl
      && typeof avatarUrl === 'string'
      && avatarUrl.length > 10
      && (
        avatarUrl.indexOf('data:image') === 0
        || avatarUrl.indexOf('http') === 0
        || avatarUrl.indexOf('/') === 0
      );

    if (hasValidAvatar) {
      bgStyle += 'position:relative;overflow:hidden;';
      avatarContent = '<img src="' + escHtml(avatarUrl) + '" '
        + 'style="width:100%;height:100%;border-radius:50%;object-fit:cover;position:absolute;top:0;left:0;" '
        + 'onerror="this.style.display=\'none\';">';
    } else if (gender === 'boy') {
      avatarContent = '<img src="https://www.ap9ap.com/default_images/avatar/default_male.png" '
        + 'style="width:100%;height:100%;border-radius:50%;object-fit:cover;">';
    } else if (gender === 'girl') {
      avatarContent = '<img src="https://www.ap9ap.com/default_images/avatar/default_female.png" '
        + 'style="width:100%;height:100%;border-radius:50%;object-fit:cover;">';
    } else {
      var initials = name ? name.charAt(0) : '؟';
      avatarContent = '<span style="font-size:14px;color:white;font-weight:700;">' + escHtml(initials) + '</span>';
    }

    var dataAttr = isOwn
      ? ' data-pm-avatar="self"'
      : ' data-pm-avatar="other" data-pm-uid="' + escHtml(String(uid || '')) + '"';

    return '<div class="pm-msg-avatar-wrap pm-clickable-avatar"' + dataAttr + '>'
      + '<div class="member-avatar avsex ' + genderClass + '" style="' + bgStyle + 'width:40px;height:40px;font-size:14px;display:flex;align-items:center;justify-content:center;border-radius:50%;overflow:hidden;flex-shrink:0;">'
      + avatarContent
      + '</div>'
      + '</div>';
  }

  // ===========================
  // فتح الملف الشخصي (قائمة شاملة من الدوال)
  // ===========================
  function openProfile(memberObj) {
    if (!memberObj) return;
    var fns = [
      'showMemberPopup', 'showUserPopup', 'openUserProfile',
      'showProfileModal', 'viewProfile', 'openProfile',
      'showAvatarPopup', 'showMemberProfile', 'openMemberProfile',
      'viewMemberProfile', 'showProfile', 'displayProfile'
    ];
    for (var fi = 0; fi < fns.length; fi++) {
      if (typeof window[fns[fi]] === 'function') {
        try { window[fns[fi]](memberObj); return; } catch(e) {}
      }
    }
    try {
      var avatarEl = document.querySelector('[data-uid="' + memberObj.id + '"] .member-avatar, [data-member-id="' + memberObj.id + '"] .member-avatar');
      if (avatarEl) { avatarEl.click(); }
    } catch(e) {}
  }

  // ===========================
  // معالج نقر الأفاتار (آمن - بدون eval)
  // ===========================
  document.addEventListener('click', function(e) {
    var wrap = e.target.closest('.pm-clickable-avatar');
    if (!wrap) return;
    e.stopPropagation();

    var type = wrap.getAttribute('data-pm-avatar');

    if (type === 'self') {
      try {
        var cu = getRealCurrentUser();
        if (typeof showSelfListPopup === 'function') { showSelfListPopup(); return; }
        if (cu && typeof showMemberPopup === 'function') { showMemberPopup(cu); return; }
        if (cu && typeof showProfileModal === 'function') { showProfileModal(cu); return; }
        if (typeof openMyProfile === 'function') { openMyProfile(); return; }
      } catch(err) {}
    } else {
      var uid = wrap.getAttribute('data-pm-uid');
      if (!uid) return;

      var memberObj = null;
      try {
        if (typeof members !== 'undefined' && Array.isArray(members)) {
          memberObj = members.find(function(m) { return m && String(m.id) === String(uid); }) || null;
        }
      } catch(e) {}

      if (!memberObj) {
        try {
          var sources2 = ['members','allMembers','chatMembers','roomMembers','onlineMembers','userList'];
          for (var si2 = 0; si2 < sources2.length; si2++) {
            var arr2 = window[sources2[si2]];
            if (arr2 && Array.isArray(arr2)) {
              var f2 = arr2.find(function(m) { return m && String(m.id) === String(uid); });
              if (f2) { memberObj = f2; break; }
            }
          }
        } catch(e) {}
      }

      if (!memberObj) {
        var conv = window.__pmConvCache[uid];
        if (conv) {
          memberObj = {
            id:        uid,
            name:      conv.userName || conv.name || '؟',
            gender:    conv.userGender || conv.gender || 'nosex',
            color:     conv.userColor || conv.color || '#2563eb',
            role:      conv.userRole || conv.role || '',
            avatarUrl: extractAvatar(conv) || null,
            nameColor: conv.userColor || conv.color || '#2563eb',
            nameFont:  conv.userNameFont || ''
          };
        }
      }

      if (!memberObj) {
        memberObj = { id: uid };
      }

      openProfile(memberObj);
    }
  }, true);

  // ===========================
  // رسم رسالة خاصة
  // ===========================
  function renderPMMessage(msg, index, userId) {
    var isOwn = msg.isOwn;
    var timeStr = fmtTime(msg.time);

    var conversation = window.__pmConvCache[userId] || null;
    if (!conversation) {
      try {
        if (typeof privateMessages !== 'undefined') {
          var arr3 = privateMessages;
          if (Array.isArray(arr3)) {
            conversation = arr3.find(function(c) { return c && c.userId === userId; }) || null;
          }
        }
      } catch(e) {}
      if (conversation) window.__pmConvCache[userId] = conversation;
    }

    var info;
    if (isOwn) {
      info = getMyInfo();
    } else {
      var fallbackGender = (conversation && (conversation.userGender || conversation.gender)) || 'nosex';
      var fallbackColor  = (conversation && (conversation.userColor  || conversation.color))  || '#64748b';
      var fallbackName   = (conversation && (conversation.userName   || conversation.name))   || '؟';
      var fallbackAvatar = extractAvatar(conversation) || null;
      info = getMemberInfo(userId, fallbackGender, fallbackColor, fallbackName, fallbackAvatar);
    }

    var gender    = info.gender;
    var color     = info.color;
    var name      = info.name;
    var nameColor = info.nameColor;
    var nameFont  = info.nameFont;
    var avatarUrl = info.avatarUrl;

    var isGirl = (gender === 'girl');
    var arrowColor  = isGirl ? '#fbcfe8' : '#bfdbfe';
    var bubbleClass = isGirl ? 'pm-msg-bubble girl-bubble' : 'pm-msg-bubble';
    var arrowClass  = isGirl ? 'pm-msg-arrow girl-arrow' : 'pm-msg-arrow';

    var nameFontStyle = '';
    if (nameFont) {
      nameFontStyle = 'font-family:"' + nameFont + '",Almarai,sans-serif;font-weight:900;';
    }

    var msgContent = '';
    if (msg.replyTo) {
      var replyAuthor = escHtml(msg.replyTo.author || (isOwn ? 'أنت' : name));
      var replyText   = escHtml((msg.replyTo.text || '').substring(0, 60));
      msgContent += '<div class="pm-reply-quote">'
        + '<div class="pm-reply-quote-author">' + replyAuthor + '</div>'
        + '<div class="pm-reply-quote-text">' + replyText + '</div>'
        + '</div>';
    }
    if (msg.isGift) {
      msgContent += '<div class="pm-msg-gift">' + escHtml(msg.text || '') + '</div>';
    } else if (msg.isEmoji) {
      // رسالة إيموجي — HTML جاهز لا يُهرَّب
      msgContent += '<div class="pm-msg-text" style="text-align:center;">' + (msg.text || '') + '</div>';
    } else if (msg.imageUrl) {
      msgContent += '<div class="pm-msg-image-wrap" onclick="viewPostImage(\'' + msg.imageUrl + '\')">'
        + '<div style="width:32px;height:32px;border-radius:50%;background:linear-gradient(135deg,#3b82f6,#1d4ed8);display:flex;align-items:center;justify-content:center;flex-shrink:0;">'
        + '<i class="fas fa-image" style="color:white;font-size:13px;"></i></div>'
        + '<div><div style="font-size:12px;font-weight:700;">صورة</div><div style="font-size:10px;opacity:0.6;">اضغط للعرض</div></div>'
        + '</div>';
    } else if (msg.text) {
      msgContent += '<div class="pm-msg-text">' + escHtml(msg.text) + '</div>';
    }

    var tickHtml = '';
    if (isOwn) {
      tickHtml = msg.read
        ? '<span class="pm-read-receipt read"><i class="fas fa-check-double"></i></span>'
        : '<span class="pm-read-receipt sent"><i class="fas fa-check"></i></span>';
    }

    var avatarHtml = buildAvatarHtml(gender, color, avatarUrl, name, userId, isOwn);

    var optsBtn = '<button class="pm-msg-opts-btn" data-msg-idx="' + index + '" data-pm-opts-user="' + escHtml(String(userId)) + '">'
      + '<i class="fas fa-ellipsis-v"></i></button>';

    if (isOwn) {
      var ownArrowColor  = isGirl ? '#fce7f3' : '#dcfce7';
      var ownBubbleClass = isGirl ? 'pm-msg-bubble girl-bubble pm-msg-bubble-own' : 'pm-msg-bubble pm-msg-bubble-own';
      return '<div class="pm-msg-wrapper pm-msg-wrapper-own" id="pm-msg-' + userId + '-' + index + '" data-msg-idx="' + index + '" data-pm-user="' + userId + '">'
        + '<div class="pm-msg-bubble-wrap">'
          + '<div class="' + ownBubbleClass + '">'
            + '<div class="pm-msg-bubble-header pm-msg-bubble-header-own">'
              + optsBtn
              + tickHtml
              + '<span class="pm-msg-bubble-time">' + timeStr + '</span>'
              + '<span class="pm-msg-bubble-name" style="color:' + nameColor + ';' + nameFontStyle + '">' + escHtml(name) + '</span>'
            + '</div>'
            + msgContent
          + '</div>'
        + '</div>'
        + '<div style="width:0;height:0;border-top:6px solid transparent;border-bottom:6px solid transparent;border-left:8px solid ' + ownArrowColor + ';margin-top:10px;flex-shrink:0;"></div>'
        + avatarHtml
        + '</div>';
    }

    return '<div class="pm-msg-wrapper" id="pm-msg-' + userId + '-' + index + '" data-msg-idx="' + index + '" data-pm-user="' + userId + '">'
      + avatarHtml
      + '<div class="' + arrowClass + '" style="border-left-color:' + arrowColor + ';"></div>'
      + '<div class="pm-msg-bubble-wrap">'
        + '<div class="' + bubbleClass + '">'
          + '<div class="pm-msg-bubble-header">'
            + '<span class="pm-msg-bubble-name" style="color:' + nameColor + ';' + nameFontStyle + '">' + escHtml(name) + '</span>'
            + '<span class="pm-msg-bubble-time">' + timeStr + '</span>'
            + tickHtml
            + optsBtn
          + '</div>'
          + msgContent
        + '</div>'
      + '</div>'
      + '</div>';
  }

  // ===========================
  // معالج زر خيارات رسالة الخاص
  // ===========================
  document.addEventListener('click', function(e) {
    var btn = e.target.closest('.pm-msg-opts-btn');
    if (!btn) return;
    e.stopPropagation();

    var idx     = parseInt(btn.getAttribute('data-msg-idx'), 10);
    var uid     = btn.getAttribute('data-pm-opts-user');

    var conversation = window.__pmConvCache[uid] || null;
    var msg = null;
    if (conversation && conversation.messages && !isNaN(idx)) {
      msg = conversation.messages[idx] || null;
    }

    var msgText    = (msg && msg.text)   || '';
    var isOwnMsg   = msg && msg.isOwn;

    var otherName = '؟';
    var otherInfo = getMemberInfo(uid, null, null, null, null);
    if (otherInfo && otherInfo.name) otherName = otherInfo.name;
    if (otherName === '؟' && conversation) {
      otherName = conversation.userName || conversation.name || '؟';
    }

    var cu = getRealCurrentUser();
    var reporterName = cu ? (cu.name || cu.username || 'مجهول') : 'مجهول';
    var reporterId   = cu ? (cu.id || '') : '';

    var oldDrop = document.getElementById('pm-msg-opts-dropdown');
    if (oldDrop) { oldDrop.remove(); return; }

    var rect = btn.getBoundingClientRect();
    var drop = document.createElement('div');
    drop.id = 'pm-msg-opts-dropdown';
    drop.style.cssText = [
      'position:fixed',
      'z-index:2147483647',
      'background:#ffffff',
      'border-radius:14px',
      'box-shadow:0 8px 28px rgba(0,0,0,0.18)',
      'border:1px solid #e2e8f0',
      'overflow:hidden',
      'min-width:180px',
      'font-family:Almarai,Cairo,sans-serif',
      'direction:rtl',
      'animation:msgPopupIn 0.18s ease'
    ].join(';');

    var dropTop  = rect.bottom + 4;
    var dropLeft = Math.max(6, Math.min(rect.left - 80, window.innerWidth - 190));
    if (dropTop + 180 > window.innerHeight) dropTop = rect.top - 180;
    drop.style.top  = dropTop  + 'px';
    drop.style.left = dropLeft + 'px';

    function makeItem(icon, label, color, handler, isDanger) {
      var item = document.createElement('div');
      item.className = 'pm-dropdown-item' + (isDanger ? ' danger' : '');
      item.style.cssText = 'display:flex;align-items:center;gap:10px;padding:12px 16px;font-size:13px;font-weight:700;color:' + (isDanger ? '#ef4444' : '#1e293b') + ';cursor:pointer;transition:background 0.15s;border-bottom:1px solid #f8fafc;';
      item.innerHTML = '<i class="fas ' + icon + '" style="color:' + color + ';font-size:14px;width:16px;text-align:center;"></i><span>' + label + '</span>';
      item.addEventListener('mouseover',  function() { item.style.background = isDanger ? '#fff1f2' : '#f8fafc'; });
      item.addEventListener('mouseout',   function() { item.style.background = 'transparent'; });
      item.addEventListener('click', function(ev) { ev.stopPropagation(); drop.remove(); handler(); });
      return item;
    }

    drop.appendChild(makeItem('fa-reply', 'رد على الرسالة', '#3b82f6', function() {
      var inputEl = document.getElementById('pm-input-' + uid);

      window.activePrivateReply = {
        userId: String(uid),
        msg: {
          author: isOwnMsg ? ((getRealCurrentUser() && (getRealCurrentUser().name || getRealCurrentUser().username)) || 'أنت') : otherName,
          text:   msgText,
          idx:    idx
        }
      };

      var replyPreview  = document.getElementById('pm-reply-preview-' + uid);
      var replyAuthorEl = replyPreview && document.getElementById('pm-reply-author-' + uid);
      var replyTextEl   = replyPreview && document.getElementById('pm-reply-text-' + uid);

      if (!replyPreview && inputEl) {
        var inputArea = inputEl.closest('.pm-input-area') || inputEl.parentElement;
        if (inputArea) {
          var previewBar = document.createElement('div');
          previewBar.id = 'pm-reply-preview-' + uid;
          previewBar.className = 'pm-reply-preview';
          previewBar.style.cssText = 'display:flex;align-items:center;gap:8px;background:#eff6ff;border-right:3px solid #3b82f6;border-radius:10px;padding:7px 10px;margin-bottom:8px;font-size:12px;font-family:Almarai,Cairo,sans-serif;';

          previewBar.innerHTML = '<div class="pm-reply-content" style="flex:1;min-width:0;">'
            + '<div id="pm-reply-author-' + uid + '" class="pm-reply-author" style="font-weight:800;color:#2563eb;font-size:11px;margin-bottom:2px;"></div>'
            + '<div id="pm-reply-text-' + uid + '" class="pm-reply-text" style="color:#64748b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;"></div>'
            + '</div>'
            + '<button onclick="(function(){'
            + 'var el=document.getElementById(\'pm-reply-preview-' + uid + '\');'
            + 'if(el)el.style.display=\'none\';'
            + 'window.activePrivateReply=null;'
            + '})()" style="width:22px;height:22px;border-radius:50%;background:rgba(0,0,0,0.08);border:none;color:#94a3b8;cursor:pointer;font-size:11px;display:flex;align-items:center;justify-content:center;flex-shrink:0;">'
            + '<i class="fas fa-times"></i></button>';

          var inputRow = inputArea.querySelector('.pm-input-row');
          if (inputRow) {
            inputArea.insertBefore(previewBar, inputRow);
          } else {
            inputArea.insertBefore(previewBar, inputEl);
          }

          replyPreview  = previewBar;
          replyAuthorEl = document.getElementById('pm-reply-author-' + uid);
          replyTextEl   = document.getElementById('pm-reply-text-' + uid);
        }
      }

      if (replyPreview) {
        if (replyAuthorEl) replyAuthorEl.textContent = window.activePrivateReply.msg.author;
        if (replyTextEl)   replyTextEl.textContent   = (msgText || '').substring(0, 80);
        replyPreview.style.display = 'flex';
      }

      if (inputEl) { inputEl.focus(); }
    }));

    drop.appendChild(makeItem('fa-copy', 'نسخ الرسالة', '#64748b', function() {
      if (msgText) {
        try { navigator.clipboard.writeText(msgText).then(function() {
          if (typeof showChatNotifBanner === 'function')
            showChatNotifBanner('fa-copy', '#22c55e', 'تم النسخ', 'تم نسخ الرسالة ✅');
        }); } catch(er) {}
      }
    }));

    if (!isOwnMsg) {
      drop.appendChild(makeItem('fa-flag', 'إبلاغ عن الرسالة 🚩', '#ef4444', function() {
        var privateConvo = [];
        if (conversation && Array.isArray(conversation.messages)) {
          privateConvo = conversation.messages.slice(-30).map(function(m) {
            return {
              author:   m.isOwn ? reporterName : otherName,
              authorId: m.isOwn ? reporterId   : uid,
              text:     m.text  || '',
              time:     m.time  || 0,
              imageUrl: m.imageUrl || ''
            };
          });
        }

        if (typeof window.showReportMsgModal === 'function') {
          window.showReportMsgModal(
            'pm_' + uid + '_' + idx,
            msgText,
            otherName,
            uid,
            'private',
            privateConvo
          );
        } else if (typeof window.submitChatReport === 'function') {
          window.submitChatReport({
            targetName:          otherName,
            targetId:            uid,
            msgText:             msgText,
            msgType:             'private',
            reporterName:        reporterName,
            reporterId:          reporterId,
            privateConversation: privateConvo
          });
        } else if (typeof showChatNotifBanner === 'function') {
          showChatNotifBanner('fa-flag', '#ef4444', '📢 تم إرسال البلاغ', 'سيتم مراجعته من قِبل الإدارة قريباً ✅');
        }
      }, true));
    }

    document.body.appendChild(drop);

    setTimeout(function() {
      document.addEventListener('click', function closeDrop() {
        drop.remove();
        document.removeEventListener('click', closeDrop);
      });
    }, 30);
  });

  // ===========================
  // اعتراض openPrivateChat
  // ===========================
  function applyOpenPrivateChatPatch() {
    var origOpenPrivateChat = window.openPrivateChat;
    if (!origOpenPrivateChat || origOpenPrivateChat.__pmImproved) return;

    window.openPrivateChat = function(userId) {
      if (typeof window.isIgnoredUser === 'function' && window.isIgnoredUser(String(userId))) {
        if (typeof showChatNotifBanner === 'function') {
          showChatNotifBanner('fa-ban', '#ef4444', 'تجاهل', 'هذا المستخدم في قائمة التجاهل 🚫');
        }
        return;
      }
      origOpenPrivateChat.call(this, userId);

      setTimeout(function() {
        try {
          if (typeof privateMessages !== 'undefined') {
            var conv = (Array.isArray(privateMessages) ? privateMessages : []).find(function(c) { return c && c.userId === userId; });
            if (conv) window.__pmConvCache[userId] = conv;
          }
        } catch(e) {}

        var container = document.getElementById('pm-messages-' + userId);
        if (!container) return;

        var conversation = window.__pmConvCache[userId];
        if (!conversation) return;

        if (!conversation.messages || conversation.messages.length === 0) {
          container.innerHTML = '<div class="pm-empty"><i class="fas fa-comment-dots"></i><p>ابدأ المحادثة الآن! 💬</p></div>';
        } else {
          container.innerHTML = conversation.messages
            .map(function(msg, i) { return renderPMMessage(msg, i, userId); })
            .join('');
        }

        setTimeout(function() {
          container.scrollTop = container.scrollHeight;
          var last = container.lastElementChild;
          if (last) last.scrollIntoView({ block: 'end', behavior: 'auto' });
        }, 50);

      }, 80);
    };
    window.openPrivateChat.__pmImproved = true;
  }

  // ===========================
  // اعتراض sendPrivateMessage
  // ===========================
  function applySendPrivateMessagePatch() {
    var origSend = window.sendPrivateMessage;
    if (!origSend || origSend.__pmSendImproved) return;

    window.sendPrivateMessage = function(userId) {
      if (typeof window.isIgnoredUser === 'function' && window.isIgnoredUser(String(userId))) {
        if (typeof showChatNotifBanner === 'function') {
          showChatNotifBanner('fa-ban', '#ef4444', 'تجاهل', 'لا يمكن مراسلة مستخدم متجاهَل 🚫');
        }
        return;
      }
      var input = document.getElementById('pm-input-' + userId);
      if (!input) return;
      var text = input.value.trim();
      if (!text) return;

      var conversation = window.__pmConvCache[userId];
      if (!conversation) {
        try {
          if (typeof privateMessages !== 'undefined') {
            conversation = (Array.isArray(privateMessages) ? privateMessages : []).find(function(c) { return c && c.userId === userId; }) || null;
            if (conversation) window.__pmConvCache[userId] = conversation;
          }
        } catch(e) {}
      }
      if (!conversation) return;

      var replyTo = null;
      try {
        if (window.activePrivateReply && window.activePrivateReply.userId === String(userId)) {
          replyTo = window.activePrivateReply.msg;
          var previewBarEl = document.getElementById('pm-reply-preview-' + userId);
          if (previewBarEl) previewBarEl.style.display = 'none';
          window.activePrivateReply = null;
        }
      } catch(e) {}

      var msg = { text: text, time: Date.now(), isOwn: true, read: false, replyTo: replyTo || null };
      conversation.messages.push(msg);
      input.value = '';

      var container = document.getElementById('pm-messages-' + userId);
      if (container) {
        var emptyEl = container.querySelector('.pm-empty');
        if (emptyEl) emptyEl.remove();
        var msgIndex = conversation.messages.length - 1;
        container.insertAdjacentHTML('beforeend', renderPMMessage(msg, msgIndex, userId));
        container.scrollTop = container.scrollHeight;
      }

      var picker = document.getElementById('pm-emoji-picker-' + userId);
      if (picker) picker.classList.remove('open');

      try { if (typeof showPrivateTyping === 'function') showPrivateTyping(userId); } catch(e) {}

      var replyDelay = 1500 + Math.random() * 2000;
      setTimeout(function() {
        try { if (typeof hidePrivateTyping === 'function') hidePrivateTyping(userId); } catch(e) {}

        msg.read = true;
        var tickEl = document.querySelector('#pm-msg-' + userId + '-' + (conversation.messages.length - 1) + ' .pm-read-receipt');
        if (tickEl) { tickEl.className = 'pm-read-receipt read'; tickEl.innerHTML = '<i class="fas fa-check-double"></i>'; }

        var replies = ['شكراً على رسالتك! 😊','أهلاً وسهلاً! 🌹','تشرفت بمحادثتك ❤️','سعيد بالحديث معك! 🎉','كيف حالك؟ 😄','وعليكم السلام 🌟','بالتوفيق إن شاء الله 💪','جميل الكلام 😍'];
        var reply = { text: replies[Math.floor(Math.random() * replies.length)], time: Date.now(), isOwn: false, read: true };
        conversation.messages.push(reply);

        try { if (typeof updatePrivateBadge === 'function') updatePrivateBadge(); } catch(e) {}

        if (container) {
          var replyIndex = conversation.messages.length - 1;
          container.insertAdjacentHTML('beforeend', renderPMMessage(reply, replyIndex, userId));
          container.scrollTop = container.scrollHeight;
        }
      }, replyDelay);
    };
    window.sendPrivateMessage.__pmSendImproved = true;
  }

  // ===========================
  // تفعيل
  // ===========================
  function tryApplyPatches() {
    applyOpenPrivateChatPatch();
    applySendPrivateMessagePatch();
    try {
      if (typeof renderPrivateMessage === 'function') {
        window.renderPrivateMessage = renderPMMessage;
      }
    } catch(e) {}
  }

  tryApplyPatches();
  setTimeout(tryApplyPatches, 600);
  setTimeout(tryApplyPatches, 1500);
  setTimeout(tryApplyPatches, 3000);

  window.renderPMMessage = renderPMMessage;
  window.getMyPMInfo = getMyInfo;
  window.__pmExtractAvatar = extractAvatar;

  console.log('✅ pm-improvements-patch v8: بلاغات الخاص → نظام الإدارة');
})();

// ===================================================
// اعتراض زر إيموجي داخل قائمة + في الخاص
// يفتح إيموجيات ap9ap بدون لمس أي زر أو HTML
// ===================================================
(function () {
  if (window.__pmEmojiIntercept) return;
  window.__pmEmojiIntercept = true;

  function getEmojiList() {
    // نفس الروابط المستخدمة في stickers-patch والتي تعمل بنجاح
    if (window.__stickersPatchV34 && typeof window.showStickerPicker === 'function') {
      // استخدام قائمة stickers-patch مباشرة (أرقام 23+)
    }
    return [
      'https://www.ap9ap.com/emoticon/118.gif',
      'https://www.ap9ap.com/emoticon/117.gif',
      'https://www.ap9ap.com/emoticon/116.gif',
      'https://www.ap9ap.com/emoticon/115.png',
      'https://www.ap9ap.com/emoticon/114.gif',
      'https://www.ap9ap.com/emoticon/131.gif',
      'https://www.ap9ap.com/emoticon/130.gif',
      'https://www.ap9ap.com/emoticon/129.gif',
      'https://www.ap9ap.com/emoticon/128.gif',
      'https://www.ap9ap.com/emoticon/127.gif',
      'https://www.ap9ap.com/emoticon/126.gif',
      'https://www.ap9ap.com/emoticon/125.gif',
      'https://www.ap9ap.com/emoticon/133.gif',
      'https://www.ap9ap.com/emoticon/134.gif',
      'https://www.ap9ap.com/emoticon/136.gif',
      'https://www.ap9ap.com/emoticon/137.gif',
      'https://www.ap9ap.com/emoticon/138.gif',
      'https://www.ap9ap.com/emoticon/143.gif',
      'https://www.ap9ap.com/emoticon/144.gif',
      'https://www.ap9ap.com/emoticon/23.gif',
      'https://www.ap9ap.com/emoticon/24.gif',
      'https://www.ap9ap.com/emoticon/25.gif',
      'https://www.ap9ap.com/emoticon/26.gif',
      'https://www.ap9ap.com/emoticon/27.gif',
      'https://www.ap9ap.com/emoticon/28.gif',
      'https://www.ap9ap.com/emoticon/29.gif',
      'https://www.ap9ap.com/emoticon/30.gif',
      'https://www.ap9ap.com/emoticon/37.gif',
      'https://www.ap9ap.com/emoticon/36.gif',
      'https://www.ap9ap.com/emoticon/35.gif',
      'https://www.ap9ap.com/emoticon/34.gif',
      'https://www.ap9ap.com/emoticon/33.gif',
      'https://www.ap9ap.com/emoticon/32.gif',
      'https://www.ap9ap.com/emoticon/31.gif',
      'https://www.ap9ap.com/emoticon/38.gif',
      'https://www.ap9ap.com/emoticon/39.gif',
      'https://www.ap9ap.com/emoticon/40.gif',
      'https://www.ap9ap.com/emoticon/41.gif',
      'https://www.ap9ap.com/emoticon/42.gif',
      'https://www.ap9ap.com/emoticon/43.gif',
      'https://www.ap9ap.com/emoticon/51.gif',
      'https://www.ap9ap.com/emoticon/50.gif',
      'https://www.ap9ap.com/emoticon/49.gif',
      'https://www.ap9ap.com/emoticon/48.gif',
      'https://www.ap9ap.com/emoticon/47.gif',
      'https://www.ap9ap.com/emoticon/46.gif',
      'https://www.ap9ap.com/emoticon/44.gif',
      'https://www.ap9ap.com/emoticon/52.gif',
      'https://www.ap9ap.com/emoticon/53.gif',
      'https://www.ap9ap.com/emoticon/54.gif',
      'https://www.ap9ap.com/emoticon/55.gif',
      'https://www.ap9ap.com/emoticon/56.gif',
      'https://www.ap9ap.com/emoticon/57.gif',
      'https://www.ap9ap.com/emoticon/58.gif',
      'https://www.ap9ap.com/emoticon/67.gif',
      'https://www.ap9ap.com/emoticon/76.gif',
      'https://www.ap9ap.com/emoticon/74.gif',
      'https://www.ap9ap.com/emoticon/73.gif',
      'https://www.ap9ap.com/emoticon/72.gif',
      'https://www.ap9ap.com/emoticon/63.gif',
      'https://www.ap9ap.com/emoticon/62.gif',
      'https://www.ap9ap.com/emoticon/70.gif'
    ];
  }

  function sendNewEmoji(userId, url) {
    var conversation = window.__pmConvCache && window.__pmConvCache[userId];
    if (!conversation) return;

    var imgHtml = '<img src="' + url + '" style="width:36px;height:36px;vertical-align:middle;border-radius:4px;" onerror="this.style.display=\'none\'" />';

    var msg = { text: imgHtml, time: Date.now(), isOwn: true, read: false, isEmoji: true };
    conversation.messages.push(msg);

    var container = document.getElementById('pm-messages-' + userId);
    if (container) {
      var emptyEl = container.querySelector('.pm-empty');
      if (emptyEl) emptyEl.remove();
      var idx = conversation.messages.length - 1;
      if (typeof window.renderPMMessage === 'function') {
        container.insertAdjacentHTML('beforeend', window.renderPMMessage(msg, idx, userId));
      }
      container.scrollTop = container.scrollHeight;
    }
  }

  function buildNewPicker(userId) {
    var picker = document.createElement('div');
    picker.id = 'pm-new-emoji-picker-' + userId;
    picker.style.cssText = 'display:flex;flex-wrap:wrap;gap:4px;padding:8px 6px;max-height:150px;overflow-y:auto;direction:rtl;background:#fff;border-top:1px solid #e2e8f0;';

    getEmojiList().forEach(function(url) {
      var img = document.createElement('img');
      img.src = url;
      img.style.cssText = 'width:36px;height:36px;cursor:pointer;border-radius:6px;transition:transform 0.15s;object-fit:contain;';
      img.addEventListener('mouseover', function() { img.style.transform = 'scale(1.2)'; });
      img.addEventListener('mouseout',  function() { img.style.transform = 'scale(1)'; });
      img.onerror = function() { img.style.display = 'none'; };
      img.addEventListener('click', function(e) {
        e.stopPropagation();
        sendNewEmoji(userId, url);
        picker.remove();
      });
      picker.appendChild(img);
    });
    return picker;
  }

  // اعتراض togglePrivateEmoji - يُستدعى من زر إيموجي داخل قائمة +
  var _origToggle = window.togglePrivateEmoji;
  window.togglePrivateEmoji = function(userId) {
    // أغلق قائمة + إن كانت مفتوحة
    var toolsOverlay = document.getElementById('pm-tools-overlay');
    if (toolsOverlay) toolsOverlay.remove();

    var inputEl   = document.getElementById('pm-input-' + userId);
    var inputArea = inputEl ? inputEl.closest('.pm-input-area') : null;
    if (!inputArea) {
      if (_origToggle) _origToggle(userId);
      return;
    }

    // تبديل فتح/إغلاق
    var existing = document.getElementById('pm-new-emoji-picker-' + userId);
    if (existing) { existing.remove(); return; }

    var inputRow = inputArea.querySelector('.pm-input-row');
    if (inputRow) {
      inputArea.insertBefore(buildNewPicker(userId), inputRow);
    }
  };

  console.log('✅ pm-emoji-intercept: زر إيموجي + يفتح إيموجيات ap9ap');
})();
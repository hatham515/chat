// ===== نافذة تغيير الاسم للمالك والسوبر =====

(function () {

  // ===== جلب بيانات المستخدم من كل المصادر الممكنة =====
  function getAnyUser() {
    // أولاً: الوصول المباشر لـ currentUser (let variable في main.js - لا تظهر على window)
    try {
      if (typeof currentUser !== 'undefined' && currentUser && typeof currentUser === 'object') {
        return currentUser;
      }
    } catch(e) {}

    // ثانياً: البحث في window
    var sources = [
      window.currentUser,
      window.myUser,
      window.me,
      window.loggedUser,
      window.user,
      window.userData,
      window.activeUser,
      window.sessionUser
    ];
    for (var i = 0; i < sources.length; i++) {
      if (sources[i] && typeof sources[i] === 'object') {
        return sources[i];
      }
    }
    return null;
  }

  window.openOwnerRenameModal = function () {

    // أزل النافذة القديمة إن وجدت
    var old = document.getElementById('owner-rename-modal-wrap');
    if (old) old.remove();

    // جلب بيانات المستخدم - استمر حتى لو لم يوجد
    var cu = getAnyUser();

    // ===== أخفِ profile_modal مؤقتاً =====
    var profileModal = document.getElementById('profile_modal');
    var profileModalPrevDisplay = '';
    if (profileModal) {
      profileModalPrevDisplay = profileModal.style.display;
      profileModal.style.display = 'none';
    }

    // ===== Overlay - خلفية معتمة =====
    var wrap = document.createElement('div');
    wrap.id = 'owner-rename-modal-wrap';
    Object.assign(wrap.style, {
      position: 'fixed',
      top: '0',
      left: '0',
      right: '0',
      bottom: '0',
      zIndex: '2147483647',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      background: 'rgba(15,23,42,0.75)',
      padding: '16px',
      fontFamily: 'Almarai, Cairo, sans-serif',
      direction: 'rtl'
    });

    // ===== الصندوق الرئيسي =====
    var box = document.createElement('div');
    Object.assign(box.style, {
      background: '#ffffff',
      borderRadius: '20px',
      width: '100%',
      maxWidth: '340px',
      overflow: 'hidden',
      boxShadow: '0 30px 80px rgba(0,0,0,0.5)',
      position: 'relative'
    });

    // ===== الرأس الرمادي =====
    var head = document.createElement('div');
    Object.assign(head.style, {
      background: 'linear-gradient(135deg,#f8fafc,#e2e8f0)',
      padding: '18px 18px',
      display: 'flex',
      alignItems: 'center',
      gap: '12px',
      borderBottom: '1px solid #e2e8f0'
    });

    // أيقونة القلم
    var iconWrap = document.createElement('div');
    Object.assign(iconWrap.style, {
      width: '46px',
      height: '46px',
      borderRadius: '13px',
      background: '#fff',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      boxShadow: '0 2px 10px rgba(100,116,139,0.2)',
      flexShrink: '0'
    });
    iconWrap.innerHTML = '<i class="fas fa-pen" style="color:#64748b;font-size:20px;"></i>';

    // معلومات الرأس
    var headInfo = document.createElement('div');
    headInfo.style.flex = '1';
    var currentName = (cu && (cu.name || cu.username || cu.displayName)) || '';
    headInfo.innerHTML = '<div style="font-size:16px;font-weight:900;color:#1e293b;">تغيير الاسم</div>'
      + '<div style="font-size:12px;color:#64748b;margin-top:3px;">الاسم الحالي: <strong style="color:#1e293b;">' + (currentName || 'غير محدد') + '</strong></div>';

    // زر الإغلاق
    var closeBtn = document.createElement('button');
    Object.assign(closeBtn.style, {
      width: '32px',
      height: '32px',
      borderRadius: '50%',
      background: 'rgba(0,0,0,0.08)',
      border: 'none',
      color: '#64748b',
      fontSize: '14px',
      cursor: 'pointer',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    });
    closeBtn.innerHTML = '<i class="fas fa-times"></i>';
    closeBtn.addEventListener('click', closeWindow);

    head.appendChild(iconWrap);
    head.appendChild(headInfo);
    head.appendChild(closeBtn);

    // ===== الجسم =====
    var body = document.createElement('div');
    body.style.padding = '22px 20px';

    var label = document.createElement('label');
    Object.assign(label.style, {
      display: 'block',
      fontSize: '13px',
      fontWeight: '700',
      color: '#475569',
      marginBottom: '10px'
    });
    label.textContent = 'الاسم الجديد';

    var input = document.createElement('input');
    input.type = 'text';
    input.value = currentName || '';
    input.maxLength = 20;
    input.placeholder = 'اكتب اسمك الجديد...';
    Object.assign(input.style, {
      width: '100%',
      padding: '14px 14px',
      border: '2px solid #e2e8f0',
      borderRadius: '12px',
      fontFamily: 'Almarai,Cairo,sans-serif',
      fontSize: '15px',
      color: '#1e293b',
      outline: 'none',
      background: '#f8fafc',
      boxSizing: 'border-box',
      marginBottom: '16px',
      textAlign: 'right',
      direction: 'rtl',
      display: 'block'
    });

    input.addEventListener('focus', function () {
      input.style.borderColor = '#3b82f6';
      input.style.background = '#fff';
    });
    input.addEventListener('blur', function () {
      input.style.borderColor = '#e2e8f0';
      input.style.background = '#f8fafc';
    });
    input.addEventListener('keydown', function (e) {
      if (e.key === 'Enter') saveBtn.click();
      if (e.key === 'Escape') closeWindow();
    });

    // ===== زر الحفظ =====
    var saveBtn = document.createElement('button');
    Object.assign(saveBtn.style, {
      width: '100%',
      padding: '14px',
      background: 'linear-gradient(135deg,#3b82f6,#2563eb)',
      color: 'white',
      border: 'none',
      borderRadius: '12px',
      fontSize: '15px',
      fontWeight: '900',
      cursor: 'pointer',
      fontFamily: 'Almarai,Cairo,sans-serif',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      gap: '8px',
      boxShadow: '0 4px 14px rgba(59,130,246,0.4)'
    });
    saveBtn.innerHTML = '<i class="fas fa-save"></i> حفظ الاسم';

    saveBtn.addEventListener('click', function () {
      var newName = input.value.trim();
      if (!newName || newName.length < 2) {
        input.style.borderColor = '#ef4444';
        input.style.background = '#fff5f5';
        input.focus();
        return;
      }

      // ===== الجلب المباشر لـ currentUser (let variable) =====
      var userObj = null;
      try {
        if (typeof currentUser !== 'undefined' && currentUser) {
          userObj = currentUser;
        }
      } catch(e) {}
      if (!userObj) userObj = getAnyUser();

      var oldName = userObj ? (userObj.name || userObj.username || userObj.displayName || currentName) : currentName;

      // ===== تحديث الاسم في currentUser =====
      if (userObj) {
        userObj.name = newName;
        if ('username' in userObj) userObj.username = newName;
        if ('displayName' in userObj) userObj.displayName = newName;
      }

      // ===== تحديث في قائمة members =====
      try {
        if (typeof members !== 'undefined' && Array.isArray(members) && userObj) {
          var mo = members.find(function (m) {
            return m.id === userObj.id || m.name === oldName || m.username === oldName;
          });
          if (mo) {
            mo.name = newName;
            if ('username' in mo) mo.username = newName;
            if ('displayName' in mo) mo.displayName = newName;
          }
        }
      } catch(e) {}

      // ===== تحديث أسماء المرسل في كل الرسائل المحفوظة في الذاكرة =====
      try {
        if (typeof messages !== 'undefined' && userObj) {
          Object.keys(messages).forEach(function(roomId) {
            var roomMsgs = messages[roomId];
            if (Array.isArray(roomMsgs)) {
              roomMsgs.forEach(function(msg) {
                if (msg.authorId === userObj.id || msg.author === oldName) {
                  msg.author = newName;
                }
              });
            }
          });
        }
      } catch(e) {}

      // ===== تحديث DOM - أسماء المستخدم في الشات =====
      if (userObj) {
        document.querySelectorAll('.username[data-author-id="' + userObj.id + '"]').forEach(function(el) {
          el.textContent = newName;
        });
        document.querySelectorAll('.member-name[data-uid="' + userObj.id + '"]').forEach(function(el) {
          el.textContent = newName;
        });
      }

      // ===== تحديث غلاف الملف الشخصي =====
      if (userObj) {
        var coverNameEl = document.getElementById('profile-cover-name-' + userObj.id);
        if (coverNameEl) coverNameEl.textContent = newName;
      }

      // ===== حفظ البيانات =====
      if (typeof saveUserData === 'function') {
        try { saveUserData(); } catch(e) {}
      }

      // ===== تحديث الهيدر =====
      if (typeof updateHeaderAvatar === 'function') {
        try { updateHeaderAvatar(); } catch(e) {}
      }

      // ===== إعادة رسم قائمة الأعضاء =====
      if (typeof renderMembers === 'function') {
        try { renderMembers(); } catch(e) {}
      }

      // ===== إعادة رسم رسائل الشات (لتحديث الأسماء) =====
      if (typeof renderMessages === 'function') {
        try { renderMessages(); } catch(e) {}
      }

      // ===== تحديث الأصدقاء =====
      if (typeof renderFriendsSidebar === 'function') {
        try { renderFriendsSidebar(); } catch(e) {}
      }

      // ===== رسالة النظام في الشات =====
      if (typeof addSystemMessage === 'function') {
        try { addSystemMessage('✏️ ' + oldName + ' غيّر اسمه إلى ' + newName); } catch(e) {}
      }

      // ===== إشعار =====
      if (typeof showChatNotifBanner === 'function') {
        try { showChatNotifBanner('fa-user-edit', '#3b82f6', 'تم تغيير الاسم', oldName + ' ← ' + newName + ' ✅'); } catch(e) {}
      }

      // ===== تأثير نجاح =====
      saveBtn.innerHTML = '<i class="fas fa-check"></i> تم الحفظ!';
      saveBtn.style.background = 'linear-gradient(135deg,#22c55e,#16a34a)';
      saveBtn.style.boxShadow = '0 4px 14px rgba(34,197,94,0.4)';

      setTimeout(function () {
        closeWindow();
      }, 700);
    });

    body.appendChild(label);
    body.appendChild(input);
    body.appendChild(saveBtn);

    box.appendChild(head);
    box.appendChild(body);
    wrap.appendChild(box);

    // إغلاق عند الضغط على الخلفية
    wrap.addEventListener('click', function (e) {
      if (e.target === wrap) closeWindow();
    });

    document.body.appendChild(wrap);

    // تركيز تلقائي
    setTimeout(function () {
      try {
        input.focus();
        input.select();
      } catch(e) {}
    }, 50);

    function closeWindow() {
      // أعِد profile_modal لحالته
      if (profileModal) {
        profileModal.style.display = profileModalPrevDisplay || '';
      }
      var w = document.getElementById('owner-rename-modal-wrap');
      if (w) w.remove();
    }
  };

  console.log('✅ admin-tabs-patch v18 loaded');

})();

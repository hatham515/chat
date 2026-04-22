// reports-btn-init.js v10
// زر البلاغات - يظهر للمالك والسوبر والأدمن فقط
// نسخة واحدة موحدة - بدون تعارض مع index.html

(function () {

  // ── فحص صلاحية الإدارة ─────────────────────────────────────────
  function isAdminUser(cu) {
    if (!cu) return false;

    // 1) Boolean flags
    if (cu.isOwner === true)      return true;
    if (cu.isSuperAdmin === true) return true;
    if (cu.isAdmin === true)      return true;
    if (cu.admin === true)        return true;
    if (cu.isSuperMod === true)   return true;
    if (cu.isManager === true)    return true;

    // 2) فحص نصي على كل خصائص الدور المحتملة
    var fields = [
      cu.role, cu.userRole, cu.type, cu.rank, cu.level, cu.position,
      cu.status, cu.memberType, cu.accessLevel, cu.permission, cu.permissions,
      cu.group, cu.userType, cu.roleName, cu.roleTitle, cu.badge,
      cu.adminType, cu.adminLevel, cu.member_type, cu.user_type,
      cu.user_role, cu.access_level, cu.role_name
    ];

    var values = fields
      .filter(function (v) { return v !== null && v !== undefined && v !== ''; })
      .map(function (v) { return String(v).toLowerCase().trim(); });

    var keywords = [
      'مالك', 'سوبر', 'أدمن', 'ادمن', 'ادمين', 'أدمين',
      'owner', 'super', 'superadmin', 'super_admin', 'super-admin',
      'admin', 'administrator', 'manager', 'root', 'supermod',
      'co-admin', 'coadmin', 'co_admin'
    ];

    for (var i = 0; i < values.length; i++) {
      for (var j = 0; j < keywords.length; j++) {
        if (values[i] === keywords[j] || values[i].indexOf(keywords[j]) !== -1) {
          return true;
        }
      }
    }

    // 3) فحص رقمي - نظام أ (تنازلي): مالك=1, سوبر=2, أدمن=3
    //               نظام ب (تصاعدي): أدمن=4, سوبر=5, مالك=6
    var roleNum = Number(cu.role);
    if (!isNaN(roleNum) && roleNum > 0) {
      if (roleNum >= 1 && roleNum <= 3) return true;
      if (roleNum >= 4 && roleNum <= 6) return true;
    }

    return false;
  }

  // ── حقن زر البلاغات ─────────────────────────────────────────────
  function injectBtn() {
    if (document.getElementById('dynamic-reports-btn')) return;

    var headerRight = document.querySelector('#chat_head .header-right');
    if (!headerRight) return;

    var btn = document.createElement('div');
    btn.id    = 'dynamic-reports-btn';
    btn.title = 'بلاغات الإدارة';
    btn.style.cssText = 'position:relative;display:flex;align-items:center;justify-content:center;cursor:pointer;flex-shrink:0;width:36px;height:36px;border-radius:8px;transition:background 0.2s;';

    var icon = document.createElement('i');
    icon.className = 'fas fa-flag';
    icon.style.cssText = 'color:#ef4444;font-size:16px;pointer-events:none;';

    var badge = document.createElement('div');
    badge.id = 'dynamic-reports-badge';
    badge.style.cssText = 'position:absolute;top:-4px;right:-4px;background:#ef4444;color:#fff;border-radius:50%;width:16px;height:16px;font-size:9px;font-weight:900;display:none;align-items:center;justify-content:center;border:2px solid #fff;font-family:Cairo,sans-serif;';
    badge.textContent = '0';

    btn.appendChild(icon);
    btn.appendChild(badge);

    btn.onmouseenter = function () { btn.style.background = 'rgba(239,68,68,0.12)'; };
    btn.onmouseleave = function () { btn.style.background = 'transparent'; };

    btn.addEventListener('click', function () {
      if (typeof window.openReportsPanel === 'function') window.openReportsPanel();
      else if (typeof window.showReportsModal === 'function') window.showReportsModal();
      else console.warn('[reports-btn] لا توجد دالة openReportsPanel أو showReportsModal');
    });
    btn.__reportsClickBound = true; // منع reports.js من إضافة معالج نقر مكرر

    // أدرج بعد زر الإشعارات مباشرة
    var notifBtn = document.getElementById('notif-btn');
    if (notifBtn && notifBtn.nextSibling) {
      headerRight.insertBefore(btn, notifBtn.nextSibling);
    } else {
      headerRight.appendChild(btn);
    }

    console.log('%c✅ [reports-btn] تم حقن زر البلاغات', 'color:#22c55e;font-weight:bold;font-size:13px;');
  }

  // ── إزالة الزر ──────────────────────────────────────────────────
  function removeBtn() {
    var btn = document.getElementById('dynamic-reports-btn');
    if (btn) btn.remove();
  }

  // ── منطق الفحص الرئيسي ─────────────────────────────────────────
  var _lastDecision = null;
  var _loggedOnce   = false;

  function check() {
    // جرّب كل المصادر الممكنة لـ currentUser
    var cu = null;
    try { if (typeof currentUser !== 'undefined' && currentUser) cu = currentUser; } catch (e) {}
    if (!cu) cu = window.currentUser || window.myUser || window.me || window.loggedUser || window.userData || null;

    // تحقق من ظهور واجهة الشات
    var chatApp = document.getElementById('chat-app');
    var chatVisible = false;
    if (chatApp) {
      var s = chatApp.style.display;
      chatVisible = (s !== 'none' && s !== '');
      if (!chatVisible) {
        try { chatVisible = (window.getComputedStyle(chatApp).display !== 'none'); } catch (e) {}
      }
    }

    if (!cu || !chatVisible) {
      _lastDecision = false;
      removeBtn();
      return;
    }

    // طباعة كاملة لـ currentUser مرة واحدة للتشخيص
    if (!_loggedOnce) {
      _loggedOnce = true;
      try {
        console.log('%c🔍 [reports-btn] currentUser كامل:', 'color:#3b82f6;font-weight:bold;font-size:13px;', JSON.parse(JSON.stringify(cu)));
        console.log('%c🔍 [reports-btn] isAdminUser =', 'color:#f59e0b;font-weight:bold;', isAdminUser(cu));
      } catch (e) {}
    }

    var decision = isAdminUser(cu);

    if (decision !== _lastDecision) {
      _lastDecision = decision;
      if (decision) {
        injectBtn();
        console.log('%c👑 [reports-btn] المستخدم إداري → تم إظهار الزر', 'color:#22c55e;font-weight:bold;font-size:13px;');
      } else {
        removeBtn();
        console.log('%c👤 [reports-btn] المستخدم عادي → الزر مخفي', 'color:#94a3b8;font-size:12px;');
      }
    }

    // تأكد من وجوده في DOM حتى لو قُلع بطريقة أخرى
    if (decision && !document.getElementById('dynamic-reports-btn')) {
      injectBtn();
    }
  }

  // ── الفحص الدوري كل 800ms ────────────────────────────────────────
  setInterval(check, 800);

  // ── MutationObserver على تغييرات style ──────────────────────────
  if (window.MutationObserver) {
    new MutationObserver(function (muts) {
      for (var i = 0; i < muts.length; i++) {
        var t = muts[i].target;
        if (t && (t.id === 'chat-app' || t === document.body)) {
          check();
          break;
        }
      }
    }).observe(document.body, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['style', 'class']
    });
  }

  // ── API عامة ────────────────────────────────────────────────────
  window.forceShowReportsBtn = function () { _loggedOnce = false; _lastDecision = null; check(); };
  window.refreshReportsBtn   = check;

  window.updateReportsBadge = function (count) {
    var badge = document.getElementById('dynamic-reports-badge');
    if (!badge) return;
    if (count && count > 0) {
      badge.textContent = count > 99 ? '99+' : String(count);
      badge.style.display = 'flex';
    } else {
      badge.style.display = 'none';
    }
  };

  // ── تشغيل فوري بعد تحميل DOM ────────────────────────────────────
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', check);
  } else {
    setTimeout(check, 300);
  }

  // ── فحص إضافي بعد ثوانٍ (عندما يتم تحميل main.js) ─────────────
  setTimeout(function () { _loggedOnce = false; check(); }, 2000);
  setTimeout(function () { _loggedOnce = false; check(); }, 5000);

  console.log('[reports-btn-init v10] تم التحميل ✅');

})();

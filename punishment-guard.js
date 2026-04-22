// ===== punishment-guard.js v1 =====
// نظام تطبيق العقوبات: كتم | طرد | حظر | مقبرة
// يعمل مع safeStorage (miniappsAI.storage) المستخدم في admin.js

(function () {
  'use strict';
  if (window.__punishmentGuardV1) return;
  window.__punishmentGuardV1 = true;

  // ===================================================
  // 1. بصمة الجهاز (Fingerprint)
  // ===================================================
  function generateFingerprint() {
    var parts = [
      navigator.userAgent || '',
      navigator.language || '',
      screen.width + 'x' + screen.height + 'x' + screen.colorDepth,
      new Date().getTimezoneOffset(),
      navigator.hardwareConcurrency || 0,
      navigator.platform || '',
      navigator.cookieEnabled ? '1' : '0'
    ];
    // Canvas fingerprint
    try {
      var c = document.createElement('canvas');
      var ctx = c.getContext('2d');
      ctx.font = '11pt Arial';
      ctx.fillStyle = '#f06';
      ctx.fillText('\u0634\u0627\u062a \uD83D\uDD12', 2, 15);
      parts.push(c.toDataURL().slice(-60));
    } catch (e) {}
    // WebGL
    try {
      var gl = document.createElement('canvas').getContext('webgl');
      var ext = gl && gl.getExtension('WEBGL_debug_renderer_info');
      if (ext) parts.push(gl.getParameter(ext.UNMASKED_RENDERER_WEBGL).slice(0, 20));
    } catch (e) {}
    // Hash djb2
    var str = parts.join('|');
    var h = 5381;
    for (var i = 0; i < str.length; i++) {
      h = (((h << 5) + h) + str.charCodeAt(i)) | 0;
    }
    return 'fp' + Math.abs(h).toString(36);
  }

  var FP = generateFingerprint();
  var LOCAL_FP = '';
  try {
    LOCAL_FP = localStorage.getItem('__lfp__') || '';
    if (!LOCAL_FP) {
      LOCAL_FP = 'l' + Date.now().toString(36);
      localStorage.setItem('__lfp__', LOCAL_FP);
    }
  } catch (e) {}

  window._deviceFP = FP;
  window._deviceLocalFP = LOCAL_FP;

  // ===================================================
  // 2. الخط الموحد
  // ===================================================
  var FONT = "'Noto Naskh Arabic','Noto Naskh Arabic UI',Cairo,Almarai,sans-serif";

  // ===================================================
  // 3. شاشة الحظر / المقبرة
  // ===================================================
  function showBanScreen(opts) {
    opts = opts || {};
    var loginEl = document.getElementById('login_wrap');
    var chatEl  = document.getElementById('chat-app');
    if (loginEl) loginEl.style.display = 'none';
    if (chatEl)  chatEl.style.display  = 'none';

    var scr = document.getElementById('_pun_screen');
    if (!scr) {
      scr = document.createElement('div');
      scr.id = '_pun_screen';
      document.body.appendChild(scr);
    }

    var isGrave    = opts.type === 'graveyard';
    var bgColor    = isGrave ? '#0d0d1a' : '#1a0000';
    var accent     = isGrave ? '#7c3aed' : '#dc2626';
    var icon       = isGrave ? '\u26B0\uFE0F' : '\uD83D\uDEAB';
    var title      = isGrave ? '\u0645\u0631\u062D\u0628\u0627\u064B \u0641\u064A \u0627\u0644\u0645\u0642\u0628\u0631\u0629' : '\u062A\u0645 \u062D\u0638\u0631\u0643 \u0645\u0646 \u0627\u0644\u0645\u0648\u0642\u0639';
    var subtitle   = isGrave
      ? '\u0623\u0646\u062A \u0641\u064A \u0627\u0644\u0645\u0642\u0628\u0631\u0629 \u2014 \u062D\u0638\u0631 \u062F\u0627\u0626\u0645 \u064A\u0634\u0645\u0644 \u062C\u0645\u064A\u0639 \u0623\u062C\u0647\u0632\u062A\u0643'
      : '\u062A\u0645 \u062A\u0648\u0642\u064A\u0641 \u062D\u0633\u0627\u0628\u0643 \u0645\u0646 \u0642\u0628\u0644 \u0627\u0644\u0625\u062F\u0627\u0631\u0629';

    var reasonHtml = opts.reason
      ? '<div style="background:rgba(255,255,255,0.07);border-right:3px solid ' + accent + ';border-radius:12px;padding:14px 16px;margin:20px 0;text-align:right;">'
        + '<div style="color:rgba(255,255,255,0.45);font-size:11px;margin-bottom:5px;">\u0633\u0628\u0628 \u0627\u0644\u0625\u062C\u0631\u0627\u0621:</div>'
        + '<div style="color:#fff;font-size:15px;font-weight:700;line-height:1.8;">' + escHtml(opts.reason) + '</div>'
        + '</div>'
      : '';

    var adminHtml = opts.adminName
      ? '<div style="color:rgba(255,255,255,0.35);font-size:12px;margin-bottom:16px;">\u0628\u0648\u0627\u0633\u0637\u0629: <b style="color:rgba(255,255,255,0.65);">' + escHtml(opts.adminName) + '</b></div>'
      : '';

    var timerHtml = '';
    if (!isGrave && opts.endTime && opts.endTime > 0) {
      timerHtml = '<div id="_pun_timer_wrap" style="background:' + accent + ';border-radius:14px;padding:12px 20px;color:#fff;font-size:14px;font-weight:800;font-family:' + FONT + ';">'
        + '\u23F3 \u064A\u0646\u062A\u0647\u064A \u062E\u0644\u0627\u0644: <span id="_pun_timer">...</span>'
        + '</div>';
    }

    var graveNote = isGrave
      ? '<div style="margin-top:24px;color:rgba(255,255,255,0.25);font-size:11px;line-height:2;font-family:' + FONT + ';">'
        + '\uD83D\uDD12 \u0628\u0635\u0645\u0629 \u062C\u0647\u0627\u0632\u0643 \u062A\u0645 \u062A\u0633\u062C\u064A\u0644\u0647\u0627<br>'
        + '\u26D4 \u0647\u0630\u0627 \u0627\u0644\u062D\u0638\u0631 \u064A\u062A\u0628\u0639\u0643 \u0644\u0623\u064A \u062C\u0647\u0627\u0632 \u0623\u0648 \u0634\u0628\u0643\u0629'
        + '</div>'
      : '';

    scr.innerHTML =
      '<style>#_pun_screen{position:fixed;inset:0;z-index:2147483647;}</style>'
      + '<div style="min-height:100dvh;display:flex;flex-direction:column;align-items:center;justify-content:center;background:' + bgColor + ';padding:24px;font-family:' + FONT + ';direction:rtl;">'
      + '<div style="max-width:400px;width:100%;background:rgba(255,255,255,0.04);border:1.5px solid ' + accent + ';border-radius:24px;padding:36px 28px;text-align:center;box-shadow:0 20px 60px rgba(0,0,0,0.5);">'
      + '<div style="font-size:72px;margin-bottom:12px;line-height:1.1;">' + icon + '</div>'
      + '<h1 style="color:#fff;font-size:22px;font-weight:900;margin:0 0 8px;font-family:' + FONT + ';">' + title + '</h1>'
      + '<p style="color:rgba(255,255,255,0.5);font-size:13px;margin:0 0 4px;font-family:' + FONT + ';">' + subtitle + '</p>'
      + reasonHtml
      + adminHtml
      + timerHtml
      + graveNote
      + '</div>'
      + '<div style="color:rgba(255,255,255,0.15);font-size:11px;margin-top:24px;font-family:' + FONT + ';">\xA9 2026 \u0634\u0627\u062A \u0641\u062E\u0631 \u0627\u0644\u0639\u0631\u0628</div>'
      + '</div>';

    // عداد تنازلي
    if (!isGrave && opts.endTime && opts.endTime > 0) {
      var timerEl = document.getElementById('_pun_timer');
      function tickBan() {
        var rem = opts.endTime - Date.now();
        if (rem <= 0) { window.location.reload(); return; }
        var h = Math.floor(rem / 3600000);
        var m = Math.floor((rem % 3600000) / 60000);
        var s = Math.floor((rem % 60000) / 1000);
        var txt = '';
        if (h > 0) txt += h + ' \u0633\u0627\u0639\u0629 ';
        if (m > 0) txt += m + ' \u062F\u0642\u064A\u0642\u0629 ';
        txt += s + ' \u062B\u0627\u0646\u064A\u0629';
        if (timerEl) timerEl.textContent = txt;
      }
      tickBan();
      setInterval(tickBan, 1000);
    }
  }

  function escHtml(s) {
    return String(s || '').replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
  }

  // ===================================================
  // 4. شريط الكتم (يحل محل input-area)
  // ===================================================
  var _muteInterval = null;

  function showMuteOverlay(data) {
    window._isMuted = true;
    data = data || {};

    // إخفاء منطقة الإدخال الأصلية
    var inputArea = document.querySelector('.input-area');
    if (inputArea) inputArea.style.setProperty('display', 'none', 'important');

    var ov = document.getElementById('_mute_overlay');
    if (!ov) {
      ov = document.createElement('div');
      ov.id = '_mute_overlay';
      document.body.appendChild(ov);
    }

    var isPermanent = !data.endTime || data.endTime <= 0;

    ov.style.cssText = [
      'position:fixed', 'bottom:0', 'left:0', 'right:0',
      'z-index:9100',
      'background:linear-gradient(135deg,#1e1b4b,#0f172a)',
      'border-top:2px solid #f59e0b',
      'padding:12px 20px',
      'display:flex', 'align-items:center', 'gap:14px',
      'direction:rtl',
      'font-family:' + FONT,
      'box-shadow:0 -6px 30px rgba(0,0,0,0.4)',
      'box-sizing:border-box'
    ].join(';');

    ov.innerHTML =
      '<span style="font-size:26px;flex-shrink:0;">\uD83D\uDD07</span>'
      + '<div style="flex:1;min-width:0;">'
      + '<div style="color:#f59e0b;font-size:13px;font-weight:900;margin-bottom:2px;">\u0623\u0646\u062A \u0645\u0643\u062A\u0648\u0645 \u2014 \u0644\u0627 \u064A\u0645\u0643\u0646\u0643 \u0627\u0644\u0643\u062A\u0627\u0628\u0629 \u0623\u0648 \u0627\u0644\u0625\u0631\u0633\u0627\u0644</div>'
      + (data.reason ? '<div style="color:rgba(255,255,255,0.5);font-size:11px;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;">\u0627\u0644\u0633\u0628\u0628: ' + escHtml(data.reason) + '</div>' : '')
      + '</div>'
      + (isPermanent
        ? '<div style="color:rgba(255,255,255,0.4);font-size:12px;flex-shrink:0;">\u062F\u0627\u0626\u0645</div>'
        : '<div style="flex-shrink:0;text-align:center;">'
          + '<div style="color:rgba(255,255,255,0.4);font-size:10px;">\u064A\u0646\u062A\u0647\u064A \u062E\u0644\u0627\u0644</div>'
          + '<div id="_mute_timer" style="color:#f59e0b;font-size:16px;font-weight:900;font-family:' + FONT + ';">...</div>'
          + '</div>');

    clearInterval(_muteInterval);
    if (!isPermanent) {
      function tickMute() {
        var rem = data.endTime - Date.now();
        if (rem <= 0) { hideMuteOverlay(); return; }
        var m = Math.floor(rem / 60000);
        var s = Math.floor((rem % 60000) / 1000);
        var t = document.getElementById('_mute_timer');
        if (t) t.textContent = (m > 0 ? m + '\u062F ' : '') + s + '\u062B';
      }
      tickMute();
      _muteInterval = setInterval(tickMute, 1000);
    }

    // قفل الخاص أيضاً
    lockPmInputs();
  }

  function hideMuteOverlay() {
    window._isMuted = false;
    clearInterval(_muteInterval);
    var ov = document.getElementById('_mute_overlay');
    if (ov) ov.remove();
    var inputArea = document.querySelector('.input-area');
    if (inputArea) inputArea.style.removeProperty('display');
    unlockPmInputs();
    if (window._pmMuteObs) { window._pmMuteObs.disconnect(); window._pmMuteObs = null; }
  }

  function lockPmInputs() {
    function doLock() {
      document.querySelectorAll('.pm-input, .pm-msg-input, [id*="pm-input"], textarea[placeholder*="\u0627\u0643\u062A\u0628"]').forEach(function (el) {
        if (el.closest && el.closest('.input-area')) return; // تجنب الـ main input
        el.setAttribute('disabled', 'true');
        el.setAttribute('data-mute-lock', '1');
        el._origPlaceholder = el.placeholder;
        el.placeholder = '\uD83D\uDD07 \u0623\u0646\u062A \u0645\u0643\u062A\u0648\u0645 \u2014 \u0644\u0627 \u064A\u0645\u0643\u0646\u0643 \u0627\u0644\u0625\u0631\u0633\u0627\u0644';
        el.style.opacity = '0.45';
        el.style.cursor = 'not-allowed';
      });
      document.querySelectorAll('.pm-send-btn, .pm-send, [id*="pm-send"], [class*="pm-send"]').forEach(function (el) {
        el.setAttribute('disabled', 'true');
        el.style.opacity = '0.4';
        el.style.pointerEvents = 'none';
      });
    }
    doLock();
    var obs = new MutationObserver(doLock);
    obs.observe(document.body, { childList: true, subtree: true });
    window._pmMuteObs = obs;
  }

  function unlockPmInputs() {
    document.querySelectorAll('[data-mute-lock]').forEach(function (el) {
      el.removeAttribute('disabled');
      el.removeAttribute('data-mute-lock');
      if (el._origPlaceholder !== undefined) el.placeholder = el._origPlaceholder;
      el.style.opacity = '';
      el.style.cursor = '';
      el.style.pointerEvents = '';
    });
  }

  // منع إرسال الرسائل عند الكتم (منع DOM)
  document.addEventListener('keydown', function (e) {
    if (!window._isMuted) return;
    var tgt = e.target;
    var isMain = tgt && tgt.id === 'message-input';
    var isPm   = tgt && (tgt.classList.contains('pm-input') || (tgt.getAttribute && tgt.getAttribute('data-mute-lock')));
    if ((isMain || isPm) && (e.key === 'Enter' || e.keyCode === 13)) {
      e.stopImmediatePropagation();
      e.preventDefault();
    }
  }, true);

  document.addEventListener('click', function (e) {
    if (!window._isMuted) return;
    var btn = e.target && e.target.closest && e.target.closest('#send-btn, .send-btn');
    if (!btn) return;
    e.stopImmediatePropagation();
    e.preventDefault();
    // flash overlay
    var ov = document.getElementById('_mute_overlay');
    if (ov) {
      ov.style.borderTopColor = '#ef4444';
      setTimeout(function () { if (ov) ov.style.borderTopColor = '#f59e0b'; }, 600);
    }
  }, true);

  // ===================================================
  // 5. تطبيق الطرد
  // ===================================================
  function enforceKick(kickData) {
    window._isKicked = true;
    kickData = kickData || {};

    // طرد من الغرفة الحالية بدون إخراج من الشات
    try { if (typeof leaveRoom === 'function') leaveRoom(); } catch (e) {}

    // تعطيل دوال الدخول للغرف
    var fnNames = ['joinRoom', 'switchRoom', 'enterRoom', 'changeRoom'];
    fnNames.forEach(function (fn) {
      if (typeof window[fn] !== 'function' || window[fn]._kickBlocked) return;
      var orig = window[fn];
      window[fn] = function () {
        showKickBlockModal();
        return false;
      };
      window[fn]._kickBlocked = true;
      window[fn]._orig = orig;
    });

    // تعطيل عناصر الغرف في الشريط الجانبي
    function disableRoomItems() {
      document.querySelectorAll(
        '.room-item, .rooms-list-item, #rooms-sidebar-list .room-entry, [data-room-id], [onclick*="joinRoom"], [onclick*="switchRoom"]'
      ).forEach(function (el) {
        if (el._kickDisabled) return;
        el._kickDisabled = true;
        el._kickOrigPE   = el.style.pointerEvents;
        el._kickOrigOp   = el.style.opacity;
        el._kickOrigOC   = el.onclick;
        el.style.opacity = '0.35';
        el.style.pointerEvents = 'none';
        el.title = '\uD83D\uDEAA \u0623\u0646\u062A \u0645\u0637\u0631\u0648\u062F \u0645\u0646 \u0627\u0644\u063A\u0631\u0641';
      });
    }
    disableRoomItems();
    var kickObs = new MutationObserver(disableRoomItems);
    kickObs.observe(document.body, { childList: true, subtree: true });
    window._kickRoomObs = kickObs;

    // إضافة شريط إعلام الطرد في الشات
    showKickBanner(kickData);
  }

  function liftKick() {
    window._isKicked = false;
    var fnNames = ['joinRoom', 'switchRoom', 'enterRoom', 'changeRoom'];
    fnNames.forEach(function (fn) {
      if (window[fn] && window[fn]._kickBlocked && window[fn]._orig) {
        window[fn] = window[fn]._orig;
      }
    });
    if (window._kickRoomObs) { window._kickRoomObs.disconnect(); window._kickRoomObs = null; }
    document.querySelectorAll('[data-room-id], .room-item, [onclick*="joinRoom"]').forEach(function (el) {
      if (!el._kickDisabled) return;
      el.style.opacity = el._kickOrigOp || '';
      el.style.pointerEvents = el._kickOrigPE || '';
      el.title = '';
      el._kickDisabled = false;
    });
    var banner = document.getElementById('_kick_banner');
    if (banner) banner.remove();
  }

  function showKickBanner(kickData) {
    var existing = document.getElementById('_kick_banner');
    if (existing) existing.remove();
    var banner = document.createElement('div');
    banner.id = '_kick_banner';
    banner.style.cssText = [
      'position:fixed', 'top:60px', 'left:50%', 'transform:translateX(-50%)',
      'z-index:9200',
      'background:linear-gradient(135deg,#7f1d1d,#991b1b)',
      'border:1.5px solid #ef4444', 'border-radius:16px',
      'padding:12px 20px', 'display:flex', 'align-items:center', 'gap:12px',
      'direction:rtl', 'font-family:' + FONT,
      'box-shadow:0 8px 24px rgba(220,38,38,0.4)',
      'max-width:calc(100vw - 32px)'
    ].join(';');
    banner.innerHTML =
      '<span style="font-size:22px;">\uD83D\uDEAA</span>'
      + '<div>'
      + '<div style="color:#fff;font-size:13px;font-weight:900;">\u062A\u0645 \u0637\u0631\u062F\u0643 \u0645\u0646 \u0627\u0644\u063A\u0631\u0641</div>'
      + '<div style="color:rgba(255,255,255,0.6);font-size:11px;">\u062A\u0633\u062A\u0637\u064A\u0639 \u0627\u0644\u0628\u0642\u0627\u0621 \u0641\u064A \u0627\u0644\u0634\u0627\u062A \u0644\u0643\u0646 \u0644\u0627 \u062A\u0633\u062A\u0637\u064A\u0639 \u062F\u062E\u0648\u0644 \u0623\u064A \u063A\u0631\u0641\u0629</div>'
      + '</div>';
    document.body.appendChild(banner);
    // إخفاء تلقائي بعد 6 ثواني ويبقى عند الضرورة
    setTimeout(function () { if (banner.parentNode) banner.style.opacity = '0.5'; }, 5000);
  }

  function showKickBlockModal() {
    var ex = document.getElementById('_kick_modal');
    if (ex) { ex.style.display = 'flex'; return; }
    var n = document.createElement('div');
    n.id = '_kick_modal';
    n.style.cssText = 'position:fixed;inset:0;z-index:9999;background:rgba(0,0,0,0.65);display:flex;align-items:center;justify-content:center;';
    n.innerHTML =
      '<div style="background:#7f1d1d;border:2px solid #ef4444;border-radius:22px;padding:32px 28px;text-align:center;max-width:320px;width:90%;font-family:' + FONT + ';direction:rtl;box-shadow:0 20px 60px rgba(0,0,0,0.5);">'
      + '<div style="font-size:56px;margin-bottom:12px;">\uD83D\uDEAA</div>'
      + '<div style="color:#fff;font-size:17px;font-weight:900;margin-bottom:10px;">\u0623\u0646\u062A \u0645\u0637\u0631\u0648\u062F \u0645\u0646 \u0627\u0644\u063A\u0631\u0641</div>'
      + '<div style="color:rgba(255,255,255,0.6);font-size:13px;line-height:1.8;margin-bottom:20px;">\u0644\u0627 \u064A\u0645\u0643\u0646\u0643 \u0627\u0644\u062F\u062E\u0648\u0644 \u0625\u0644\u0649 \u0623\u064A \u063A\u0631\u0641\u0629 \u062D\u062A\u0649 \u062A\u0646\u062A\u0647\u064A \u0645\u062F\u0629 \u0627\u0644\u0637\u0631\u062F</div>'
      + '<button onclick="document.getElementById(\'_kick_modal\').style.display=\'none\'" '
      + 'style="background:#ef4444;border:none;color:#fff;padding:11px 28px;border-radius:20px;font-family:' + FONT + ';font-size:14px;font-weight:800;cursor:pointer;">'
      + '\u062D\u0633\u0646\u0627\u064B</button>'
      + '</div>';
    document.body.appendChild(n);
    n.addEventListener('click', function (e) { if (e.target === n) n.style.display = 'none'; });
    setTimeout(function () { if (n.parentNode) n.style.display = 'none'; }, 5000);
  }

  // ===================================================
  // 6. قراءة العقوبات من safeStorage
  // ===================================================
  function getSafeStorage() {
    return (typeof miniappsAI !== 'undefined' && miniappsAI.storage)
      ? miniappsAI.storage
      : (typeof safeStorage !== 'undefined' ? safeStorage : null);
  }

  function waitForSafeStorage(cb, maxMs) {
    maxMs = maxMs || 20000;
    var t0 = Date.now();
    (function try_() {
      var s = getSafeStorage();
      if (s) { cb(s); return; }
      if (Date.now() - t0 > maxMs) return;
      setTimeout(try_, 300);
    })();
  }

  function waitForCurrentUser(cb, maxMs) {
    maxMs = maxMs || 40000;
    var t0 = Date.now();
    (function try_() {
      var u = window.currentUser;
      if (u && u.id) { cb(u); return; }
      if (Date.now() - t0 > maxMs) return;
      setTimeout(try_, 500);
    })();
  }

  // ===================================================
  // 7. فحص الحظر (bannedUsers)
  // ===================================================
  function checkBan(storage, userId) {
    storage.getItem('fakhr_banned').then(function (raw) {
      if (!raw) return;
      try {
        var list = JSON.parse(raw) || [];
        var entry = list.find(function (u) { return String(u.id) === String(userId); });
        if (!entry) return;
        // مكتوم في القائمة = محظور
        showBanScreen({
          type: 'ban',
          reason: entry.reason || '',
          adminName: entry.adminName || '',
          endTime: entry.endTime || 0
        });
      } catch (e) {}
    }).catch(function () {});
  }

  // ===================================================
  // 8. فحص المقبرة (graveyardUsers)
  // ===================================================
  function checkGraveyard(storage, userId) {
    storage.getItem('fakhr_graveyard').then(function (raw) {
      if (!raw) return;
      try {
        var list = JSON.parse(raw) || [];
        // فحص بـ ID
        var byId = list.find(function (u) { return String(u.id) === String(userId); });
        if (byId) { showBanScreen({ type: 'graveyard', reason: byId.reason || '', adminName: byId.adminName || '' }); return; }
        // فحص ببصمة الجهاز
        var byFp = list.find(function (u) { return u.fp && (u.fp === FP || u.fp === LOCAL_FP); });
        if (byFp) { showBanScreen({ type: 'graveyard', reason: byFp.reason || '', adminName: byFp.adminName || '' }); return; }
      } catch (e) {}
    }).catch(function () {});

    // فحص بصمة الجهاز بدون تسجيل دخول (قبل login)
    storage.getItem('fakhr_graveyard_fp').then(function (raw) {
      if (!raw) return;
      try {
        var map = JSON.parse(raw) || {};
        if (map[FP] || map[LOCAL_FP]) {
          var entry = map[FP] || map[LOCAL_FP];
          showBanScreen({ type: 'graveyard', reason: entry.reason || '', adminName: entry.adminName || '' });
        }
      } catch (e) {}
    }).catch(function () {});
  }

  // ===================================================
  // 9. فحص الكتم (mutedUsers) - مراقبة مستمرة
  // ===================================================
  var _muteWatchInterval = null;

  function startMuteWatch(storage, userId) {
    clearInterval(_muteWatchInterval);
    function check() {
      storage.getItem('fakhr_muted').then(function (raw) {
        if (!raw) { if (window._isMuted) hideMuteOverlay(); return; }
        try {
          var list = JSON.parse(raw) || [];
          var entry = list.find(function (u) { return String(u.id) === String(userId); });
          if (!entry) { if (window._isMuted) hideMuteOverlay(); return; }
          // فحص انتهاء المدة
          if (entry.endTime && entry.endTime > 0 && Date.now() > entry.endTime) {
            // انتهت مدة الكتم: أزل من القائمة
            var newList = list.filter(function (u) { return String(u.id) !== String(userId); });
            storage.setItem('fakhr_muted', JSON.stringify(newList)).catch(function () {});
            if (window._isMuted) hideMuteOverlay();
            return;
          }
          // مكتوم
          if (!window._isMuted) {
            showMuteOverlay({ reason: entry.reason || '', endTime: entry.endTime || 0 });
          } else {
            // تحديث الوقت المتبقي فقط (endTime قد يكون تغير)
          }
        } catch (e) {}
      }).catch(function () {});
    }
    check();
    _muteWatchInterval = setInterval(check, 5000);
  }

  // ===================================================
  // 10. فحص الطرد (kickedUsers) - مراقبة مستمرة
  // ===================================================
  var _kickWatchInterval = null;

  function startKickWatch(storage, userId) {
    clearInterval(_kickWatchInterval);
    function check() {
      storage.getItem('fakhr_kicked').then(function (raw) {
        if (!raw) { if (window._isKicked) liftKick(); return; }
        try {
          var list = JSON.parse(raw) || [];
          var entry = list.find(function (u) { return String(u.id) === String(userId); });
          if (!entry) { if (window._isKicked) liftKick(); return; }
          if (!window._isKicked) enforceKick(entry);
        } catch (e) {}
      }).catch(function () {});
    }
    check();
    _kickWatchInterval = setInterval(check, 8000);
  }

  // ===================================================
  // 11. تسجيل بصمة الجهاز مرتبطة بالمستخدم
  // ===================================================
  function saveFpForUser(storage, userId) {
    storage.getItem('fakhr_user_fp_map').then(function (raw) {
      try {
        var map = JSON.parse(raw || '{}') || {};
        map[String(userId)] = { fp: FP, localFp: LOCAL_FP, ts: Date.now() };
        storage.setItem('fakhr_user_fp_map', JSON.stringify(map)).catch(function () {});
      } catch (e) {}
    }).catch(function () {});
  }

  // ===================================================
  // 12. شاشة المقبرة قبل تسجيل الدخول (ببصمة الجهاز فقط)
  // ===================================================
  function preLoginGraveyardCheck(storage) {
    storage.getItem('fakhr_graveyard_fp').then(function (raw) {
      if (!raw) return;
      try {
        var map = JSON.parse(raw) || {};
        var entry = map[FP] || map[LOCAL_FP];
        if (entry && entry.active !== false) {
          showBanScreen({ type: 'graveyard', reason: entry.reason || '', adminName: entry.adminName || '' });
        }
      } catch (e) {}
    }).catch(function () {});
  }

  // ===================================================
  // 13. الدوال المساعدة للأدمن (تُستخدم من admin.js)
  // ===================================================

  // إرسال مستخدم للمقبرة مع حفظ البصمة
  window._pun_sendToGraveyard = function (userId, reason, adminName) {
    var storage = getSafeStorage();
    if (!storage) return;
    var gravData = { id: String(userId), reason: reason || '', adminName: adminName || '', time: Date.now(), active: true };

    // أضف للقائمة العادية
    storage.getItem('fakhr_graveyard').then(function (raw) {
      var list = [];
      try { list = JSON.parse(raw || '[]') || []; } catch (e) {}
      var idx = list.findIndex(function (u) { return String(u.id) === String(userId); });
      if (idx >= 0) list[idx] = gravData;
      else list.push(gravData);
      storage.setItem('fakhr_graveyard', JSON.stringify(list)).catch(function () {});
    }).catch(function () {});

    // احفظ بصمته إذا كانت معروفة
    storage.getItem('fakhr_user_fp_map').then(function (raw) {
      try {
        var map = JSON.parse(raw || '{}') || {};
        var fpEntry = map[String(userId)];
        if (fpEntry) {
          storage.getItem('fakhr_graveyard_fp').then(function (fpRaw) {
            var fpMap = {};
            try { fpMap = JSON.parse(fpRaw || '{}') || {}; } catch (e) {}
            var gData = { reason: reason || '', adminName: adminName || '', userId: String(userId), active: true };
            if (fpEntry.fp)      fpMap[fpEntry.fp]      = gData;
            if (fpEntry.localFp) fpMap[fpEntry.localFp] = gData;
            storage.setItem('fakhr_graveyard_fp', JSON.stringify(fpMap)).catch(function () {});
          }).catch(function () {});
        }
      } catch (e) {}
    }).catch(function () {});
  };

  // رفع الكتم برمجياً
  window._pun_liftMute = function () { hideMuteOverlay(); };

  // رفع الطرد برمجياً
  window._pun_liftKick = function () { liftKick(); };

  // ===================================================
  // 14. تهيئة رئيسية
  // ===================================================
  waitForSafeStorage(function (storage) {

    // مرحلة 1: فحص المقبرة (ببصمة الجهاز) قبل تسجيل الدخول
    preLoginGraveyardCheck(storage);

    // مرحلة 2: بعد تسجيل الدخول
    waitForCurrentUser(function (user) {
      var uid = String(user.id);

      // حفظ بصمة الجهاز لهذا المستخدم
      saveFpForUser(storage, uid);

      // فحص الحظر والمقبرة بالـ ID
      checkBan(storage, uid);
      checkGraveyard(storage, uid);

      // مراقبة الكتم والطرد باستمرار
      startMuteWatch(storage, uid);
      startKickWatch(storage, uid);
    });
  });

  // ===================================================
  // 15. API عامة
  // ===================================================
  window._punishmentGuard = {
    FP: FP,
    LOCAL_FP: LOCAL_FP,
    showBanScreen: showBanScreen,
    showMuteOverlay: showMuteOverlay,
    hideMuteOverlay: hideMuteOverlay,
    enforceKick: enforceKick,
    liftKick: liftKick
  };

  console.log('\u2705 punishment-guard.js v1 loaded | FP:', FP.slice(0, 8) + '...');
})();

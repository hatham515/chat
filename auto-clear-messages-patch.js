/**
 * auto-clear-messages-patch.js v6
 * =================================
 * ✅ يحذف فقط الرسائل التي عمرها أكثر من 60 دقيقة
 * ✅ لا يستدعي renderMessages أبداً (كان يسبب اختفاء الرسائل!)
 * ✅ الفحص كل 30 دقيقة فقط
 * ✅ رسائل الخاص → تُمسح كل 24 ساعة
 * ✅ رسائل النظام isSystem → لا تُحذف أبداً
 */
(function () {
  'use strict';

  if (window.__autoClearMessagesPatchV6) return;
  window.__autoClearMessagesPatchV6 = true;
  window.__autoClearMessagesPatchV5 = true;
  window.__autoClearMessagesPatchV4 = true;

  // ─── الإعدادات ───
  var ROOM_MAX_AGE_MS   = 60 * 60 * 1000;       // 60 دقيقة (رُفع من 10 دقائق)
  var ROOM_CHECK_MS     = 30 * 60 * 1000;        // فحص كل 30 دقيقة
  var PM_MAX_AGE_MS     = 24 * 60 * 60 * 1000;  // 24 ساعة
  var PM_CHECK_MS       =      60 * 60 * 1000;   // فحص كل ساعة
  var PM_LAST_CLEAR_KEY = 'auto_pm_last_clear_v6';

  // ─── الوصول لـ messages ───
  function getRoomMessages() {
    try {
      if (typeof messages !== 'undefined' && messages && typeof messages === 'object') return messages;
    } catch (e) {}
    return window.messages || null;
  }

  // ─────────────────────────────────────────────────
  // ★ الدالة الوحيدة للحذف — تعمل بـ timestamp فقط
  //   لا تستدعي renderMessages أبداً!
  // ─────────────────────────────────────────────────
  function cleanOldMessages() {
    var msgs = getRoomMessages();
    if (!msgs) return 0;

    var cutoff = Date.now() - ROOM_MAX_AGE_MS;
    var totalRemoved = 0;

    Object.keys(msgs).forEach(function (roomId) {
      var arr = msgs[roomId];
      if (!Array.isArray(arr) || arr.length === 0) return;

      var before = arr.length;
      var kept = arr.filter(function (msg) {
        // رسائل النظام → لا تُحذف أبداً
        if (msg.isSystem) return true;

        // استخراج الـ timestamp من كل الحقول الممكنة
        var t = msg.time || msg.timestamp || msg.createdAt || msg.date || msg.ts || 0;

        // إذا لم يكن للرسالة timestamp → احتفظ بها
        if (!t) return true;

        // تحويل الـ timestamp إذا كان بالثواني (Unix seconds)
        if (t > 0 && t < 1e10) t = t * 1000;

        // احتفظ بالرسالة إذا كانت حديثة (أصغر من 60 دقيقة)
        return t >= cutoff;
      });

      var removed = before - kept.length;
      if (removed > 0) {
        totalRemoved += removed;
        arr.splice(0, arr.length);
        kept.forEach(function (m) { arr.push(m); });

        // ✅ لا نستدعي renderMessages! فقط نزيل من الـ DOM مباشرة
        kept.forEach(function() {}); // placeholder
        var container = document.getElementById('messages-container');
        if (container) {
          // نزيل فقط عناصر الرسائل المحذوفة من الـ DOM بدون مسح الكل
          var allMsgEls = container.querySelectorAll('[id^="msg_el_"]');
          allMsgEls.forEach(function(el) {
            var elId = el.id.replace('msg_el_', '');
            var stillExists = kept.some(function(m) { return m.id === elId; });
            if (!stillExists) {
              el.parentNode && el.parentNode.removeChild(el);
            }
          });
        }
      }
    });

    return totalRemoved;
  }

  // ─────────────────────────────────────────────────
  // التنظيف الدوري - بدون renderMessages
  // ─────────────────────────────────────────────────
  function periodicRoomCleanup() {
    var removed = cleanOldMessages();
    if (removed > 0) {
      console.log('🗑️ auto-clear v6: حُذفت ' + removed + ' رسالة أقدم من 60 دقيقة (بدون renderMessages)');
    }
  }

  // ─────────────────────────────────────────────────
  // حذف رسائل الخاص كل 24 ساعة
  // ─────────────────────────────────────────────────
  function clearPrivateMessagesIfNeeded() {
    var now = Date.now();

    function doCheck(lastClear) {
      if (now - lastClear < PM_MAX_AGE_MS) return;

      var cleared = false;
      try {
        var pm = null;
        try { pm = typeof privateMessages !== 'undefined' ? privateMessages : null; } catch(e) {}
        if (!pm) pm = window.privateMessages;
        if (Array.isArray(pm)) {
          pm.forEach(function (conv) {
            if (conv.messages && conv.messages.length > 0) {
              conv.messages.splice(0, conv.messages.length);
              conv.unread = 0;
              cleared = true;
            }
          });
        }
      } catch (e) {}

      if (cleared) {
        console.log('🗑️ auto-clear v6 (خاص): مسح رسائل الخاص (24 ساعة)');
        if (typeof updatePrivateBadge === 'function') {
          try { updatePrivateBadge(); } catch(e) {}
        }
      }
    }

    if (typeof miniappsAI !== 'undefined' && miniappsAI.storage) {
      miniappsAI.storage.getItem(PM_LAST_CLEAR_KEY)
        .then(function (raw) {
          var lastClear = raw ? parseInt(raw) : 0;
          doCheck(lastClear);
          if (Date.now() - lastClear >= PM_MAX_AGE_MS) {
            miniappsAI.storage.setItem(PM_LAST_CLEAR_KEY, String(Date.now())).catch(function(){});
          }
        })
        .catch(function () {
          try {
            var raw = localStorage.getItem('__auto_pm_clear_v6__');
            var lastClear = raw ? parseInt(raw) : 0;
            doCheck(lastClear);
            if (Date.now() - lastClear >= PM_MAX_AGE_MS) {
              localStorage.setItem('__auto_pm_clear_v6__', String(Date.now()));
            }
          } catch(e) {}
        });
    } else {
      try {
        var raw = localStorage.getItem('__auto_pm_clear_v6__');
        var lastClear = raw ? parseInt(raw) : 0;
        doCheck(lastClear);
        if (Date.now() - lastClear >= PM_MAX_AGE_MS) {
          localStorage.setItem('__auto_pm_clear_v6__', String(Date.now()));
        }
      } catch(e) {}
    }
  }

  // ─────────────────────────────────────────────────
  // بدء التشغيل
  // ─────────────────────────────────────────────────
  function start() {
    // فحص دوري كل 30 دقيقة (بدون renderMessages!)
    setInterval(periodicRoomCleanup, ROOM_CHECK_MS);

    // حذف رسائل الخاص
    clearPrivateMessagesIfNeeded();
    setInterval(clearPrivateMessagesIfNeeded, PM_CHECK_MS);

    console.log('✅ auto-clear v6: جاهز | غرف: 60د بدون renderMessages ✅ | خاص: 24س');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(start, 500); });
  } else {
    setTimeout(start, 500);
  }

})();

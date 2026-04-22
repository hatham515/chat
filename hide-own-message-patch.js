/**
 * hide-own-message-patch.js v9 - FINAL CLEAN
 * ============================================
 * نسخة نظيفة تماماً:
 * - لا MutationObserver
 * - لا setInterval
 * - لا storage قديم
 * - لا إخفاء تلقائي عند التحميل
 * - فقط يُخفي الرسائل يدوياً عند طلب الأدمن
 */
(function () {
  'use strict';

  // منع تشغيل أي نسخة قديمة
  window.__hideOwnMsgPatchV9 = true;
  window.__hideOwnMsgPatchV8 = true;
  window.__hideOwnMsgPatchV7 = true;
  window.__hideOwnMsgPatchV6 = true;
  window.__hideOwnMsgPatchV5 = true;
  window.__hideOwnMsgPatch   = true;

  // مسح storage القديم فوراً
  try {
    if (typeof miniappsAI !== 'undefined' && miniappsAI.storage) {
      ['hiddenMsgIds_v3','hiddenMsgIds_v2','hiddenMsgIds_v1','hiddenMsgIds'].forEach(function(k){
        miniappsAI.storage.removeItem(k).catch(function(){});
      });
    }
  } catch(e) {}

  // CSS لإخفاء الرسائل المحددة يدوياً فقط
  var s = document.createElement('style');
  s.id = 'hide-msg-css-v9';
  s.textContent = '[data-hidden-msg="1"] { display:none !important; }';
  (document.head || document.documentElement).appendChild(s);

  // الدالة الوحيدة - تُستدعى من الأدمن يدوياً فقط
  window.hideMessageById = function(msgId) {
    if (!msgId) return;
    var id = String(msgId);

    // إخفاء من DOM
    var el = document.getElementById('msg_el_' + id);
    if (el) el.setAttribute('data-hidden-msg', '1');

    document.querySelectorAll('[data-msg-id="' + id + '"],[data-id="' + id + '"]')
      .forEach(function(node) { node.setAttribute('data-hidden-msg', '1'); });

    // إشعار
    try {
      if (typeof showChatNotifBanner === 'function')
        showChatNotifBanner('fa-eye-slash', '#64748b', 'تم الإخفاء', 'تم إخفاء الرسالة 🙈');
    } catch(e) {}

    console.log('✅ hideMessageById v9: إخفاء', id);
  };

  console.log('✅ hide-own-message-patch v9 FINAL: لا MutationObserver، لا setInterval، لا storage');
})();

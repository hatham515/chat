// system-msg-color-patch.js v6 — DISABLED
// تم تعطيل هذا الملف نهائياً لأنه كان يُخفي رسائل المستخدمين العاديين
// السبب: main.js أحياناً يُضيف class "system" على رسائل عادية
// الحل: لا إخفاء لأي رسالة — نترك main.js يتحكم في عرض رسائل النظام

(function () {
  window.__systemMsgColorPatchV6 = true;
  window.__systemMsgColorPatchV5 = true;
  window.__systemMsgColorPatch = true;
  console.log('✅ system-msg-color-patch v6: معطّل — لا إخفاء لأي رسالة');
})();

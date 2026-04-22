// bubble-color-patch.js v4
// ★ معطّل بالكامل — bubble-theme-patch.js يتولى كل الألوان عبر CSS
// هذا الملف كان يتسبب في تمويض (flash) عند الرسائل لأنه يطبق لون ثم يغيره

(function () {
  if (window.__bubbleColorPatchV4) return;
  window.__bubbleColorPatchV4 = true;

  // إلغاء الـ CSS القديم إن وجد
  var old = document.getElementById('bubble-arrow-colors');
  if (old) old.remove();
  var old2 = document.getElementById('bubble-others-style');
  if (old2) old2.remove();

  // bubble-theme-patch.js يتولى الألوان الآن بالكامل
  window.bubbleThemeEnabled = true;

  console.log('✅ bubble-color-patch v4 - معطّل (bubble-theme-patch يتولى الألوان)');
})();

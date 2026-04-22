// canvas-tainted-patch.js v1
// إصلاح خطأ SecurityError عند استخدام toDataURL على canvas ملوّث بصور خارجية (cross-origin)

(function () {
  'use strict';
  if (window.__canvasTaintedPatch) return;
  window.__canvasTaintedPatch = true;

  var originalToDataURL = HTMLCanvasElement.prototype.toDataURL;
  HTMLCanvasElement.prototype.toDataURL = function () {
    try {
      return originalToDataURL.apply(this, arguments);
    } catch (e) {
      if (e && e.name === 'SecurityError') {
        // صور cross-origin تُلوّث الـ canvas - نتجاهل الخطأ بأمان
        return '';
      }
      throw e;
    }
  };

  var originalGetImageData = CanvasRenderingContext2D.prototype.getImageData;
  CanvasRenderingContext2D.prototype.getImageData = function () {
    try {
      return originalGetImageData.apply(this, arguments);
    } catch (e) {
      if (e && e.name === 'SecurityError') {
        return null;
      }
      throw e;
    }
  };

  console.log('✅ canvas-tainted-patch v1: جاهز');
})();

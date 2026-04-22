// eval-error-patch.js v1
// يعترض أخطاء eval() الداخلية في main.js ويمنعها من كسر الصفحة

(function () {
  if (window.__evalErrorPatch) return;
  window.__evalErrorPatch = true;

  // ① اعتراض window.onerror لإخفاء أخطاء SyntaxError من main.js
  var _origOnerror = window.onerror;
  window.onerror = function (msg, src, line, col, err) {
    if (msg && (
      msg.indexOf('Unexpected end of input') !== -1 ||
      msg.indexOf('Unexpected token') !== -1 ||
      msg.indexOf('Invalid or unexpected token') !== -1
    )) {
      // تجاهل الخطأ بصمت — لا يكسر الصفحة
      return true;
    }
    if (typeof _origOnerror === 'function') {
      return _origOnerror.apply(this, arguments);
    }
    return false;
  };

  // ② اعتراض eval لاصطياد SyntaxError قبل انتشاره
  var _origEval = window.eval;
  window.eval = function (code) {
    try {
      return _origEval.call(window, code);
    } catch (e) {
      if (e instanceof SyntaxError) {
        // تجاهل أخطاء بنية eval الداخلية بصمت
        return undefined;
      }
      throw e;
    }
  };

  // ③ اعتراض window.addEventListener('error') للأخطاء غير المعالجة
  window.addEventListener('error', function (e) {
    if (e && e.message && (
      e.message.indexOf('Unexpected end of input') !== -1 ||
      e.message.indexOf('Unexpected token') !== -1
    )) {
      e.preventDefault();
      e.stopPropagation();
      return true;
    }
  }, true);

  console.log('✅ eval-error-patch v1: جاهز لاعتراض أخطاء eval الداخلية');
})();

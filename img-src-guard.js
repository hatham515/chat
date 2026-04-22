// ===== img-src-guard.js v2 =====
// يمنع أي <img> من تحميل src فاشل (undefined / null / إيموجي)
// يعمل على setter + setAttribute + innerHTML عبر MutationObserver

(function () {
  'use strict';
  if (window.__imgSrcGuardV2) return;
  window.__imgSrcGuardV2 = true;
  window.__imgSrcGuard   = true;

  var BAD = ['undefined', 'null', '', 'false', 'nan', 'none'];

  function isBad(val) {
    if (val === undefined || val === null) return true;
    var s = String(val).trim();
    if (!s) return true;
    if (BAD.indexOf(s.toLowerCase()) !== -1) return true;
    // إيموجي أو رمز قصير بدون http/data/slash
    if (!/^https?:\/\//i.test(s) && !/^data:/i.test(s) && !/^\//i.test(s)) return true;
    return false;
  }

  function fixImg(img) {
    if (!(img instanceof HTMLImageElement)) return;
    var src = img.getAttribute('src');
    if (src !== null && isBad(src)) {
      img.removeAttribute('src');
    }
  }

  function fixAll(root) {
    if (!root) return;
    var imgs = root.querySelectorAll ? root.querySelectorAll('img[src]') : [];
    for (var i = 0; i < imgs.length; i++) { fixImg(imgs[i]); }
    if (root instanceof HTMLImageElement) fixImg(root);
  }

  // ── 1. اعتراض src setter ────────────────────────────────
  var desc = Object.getOwnPropertyDescriptor(HTMLImageElement.prototype, 'src');
  if (desc && desc.set) {
    Object.defineProperty(HTMLImageElement.prototype, 'src', {
      get: desc.get,
      set: function (val) {
        if (isBad(val)) return;
        desc.set.call(this, val);
      },
      configurable: true
    });
  }

  // ── 2. اعتراض setAttribute ──────────────────────────────
  var origSet = Element.prototype.setAttribute;
  Element.prototype.setAttribute = function (name, val) {
    if (name === 'src' && this instanceof HTMLImageElement && isBad(val)) return;
    origSet.call(this, name, val);
  };

  // ── 3. MutationObserver للصور المُنشأة عبر innerHTML ────
  function startObserver() {
    var observer = new MutationObserver(function (mutations) {
      for (var m = 0; m < mutations.length; m++) {
        var mut = mutations[m];
        if (mut.type === 'childList') {
          for (var n = 0; n < mut.addedNodes.length; n++) {
            var node = mut.addedNodes[n];
            if (node.nodeType === 1) fixAll(node);
          }
        } else if (mut.type === 'attributes') {
          if (mut.target instanceof HTMLImageElement) fixImg(mut.target);
        }
      }
    });
    observer.observe(document.documentElement, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['src']
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () {
      fixAll(document.body);
      startObserver();
    });
  } else {
    fixAll(document.body);
    startObserver();
  }

  console.log('✅ img-src-guard v2: setter + setAttribute + MutationObserver جاهز');
})();

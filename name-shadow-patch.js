// name-shadow-patch.js v11 - حذف الظل بدون نبض
// أزلنا setInterval الذي كان يسبب الوميض
// MutationObserver فقط لمراقبة أي ظل يظهر في DOM

(function () {
  if (window.__nameShadowKillerV11) return;
  window.__nameShadowKillerV11 = true;

  function killShadowOnEl(el) {
    if (!el || !el.style) return;
    var ts = el.style.textShadow;
    var ws = el.style.webkitTextStroke;
    // لا تلمس العنصر إذا لم يكن فيه ظل فعلاً (تجنب reflow غير ضروري)
    if ((ts && ts !== 'none' && ts !== '') || (ws && ws !== '')) {
      el.style.textShadow = 'none';
      el.style.webkitTextStroke = '';
      el.style.paintOrder = '';
    }
    if (el.dataset) {
      delete el.dataset.nameShadowColor;
      delete el.dataset.nameShadowStyle;
      delete el.dataset.nameShadowStrength;
      delete el.dataset.nameShadowThickness;
    }
  }

  function killShadowOnElAndChildren(el) {
    if (!el) return;
    killShadowOnEl(el);
    if (el.childNodes) {
      for (var i = 0; i < el.childNodes.length; i++) {
        var ch = el.childNodes[i];
        if (ch && ch.nodeType === 1) killShadowOnEl(ch);
      }
    }
  }

  // تفريغ دوال الظل بـ Object.defineProperty
  var SHADOW_FN_NAMES = [
    'applyNameShadowEffect',
    'clearNameShadowEffect',
    'removeNameShadowFromElement',
    'buildNameShadowCss',
    'normalizeNameShadowConfig',
    'applyMemberShadowIfExists'
  ];

  function makeShadowKillerFn(name) {
    var fn = function () {};
    fn.__shadowKilled = true;
    fn.__name__ = name;
    return fn;
  }

  SHADOW_FN_NAMES.forEach(function (name) {
    var shadowValue = makeShadowKillerFn(name);
    try {
      Object.defineProperty(window, name, {
        get: function () { return shadowValue; },
        set: function () {},
        configurable: true
      });
    } catch (e) {
      try { window[name] = shadowValue; } catch(e2) {}
    }
  });

  // MutationObserver فقط - لا interval نهائياً
  function startShadowObserver() {
    if (typeof MutationObserver === 'undefined') return;

    var observer = new MutationObserver(function (mutations) {
      for (var i = 0; i < mutations.length; i++) {
        var mut = mutations[i];

        if (mut.type === 'attributes' && mut.attributeName === 'style') {
          var el = mut.target;
          if (!el || !el.style) continue;
          var ts = el.style.textShadow;
          var ws = el.style.webkitTextStroke;
          if ((ts && ts !== 'none' && ts !== '') || (ws && ws !== '')) {
            killShadowOnEl(el);
          }
          continue;
        }

        if (mut.type === 'childList') {
          for (var j = 0; j < mut.addedNodes.length; j++) {
            var node = mut.addedNodes[j];
            if (!node || node.nodeType !== 1) continue;
            var nts = node.style && node.style.textShadow;
            var nws = node.style && node.style.webkitTextStroke;
            if ((nts && nts !== 'none') || (nws && nws !== '')) {
              killShadowOnEl(node);
            }
          }
        }
      }
    });

    var target = document.body || document.documentElement;
    observer.observe(target, {
      subtree: true,
      childList: true,
      attributes: true,
      attributeFilter: ['style']
    });
  }

  if (document.body) {
    startShadowObserver();
  } else {
    document.addEventListener('DOMContentLoaded', startShadowObserver);
  }

  // مسح واحد بعد تحميل main.js - لا interval
  setTimeout(function () {
    SHADOW_FN_NAMES.forEach(function (name) {
      var shadowValue = makeShadowKillerFn(name);
      try {
        Object.defineProperty(window, name, {
          get: function () { return shadowValue; },
          set: function () {},
          configurable: true
        });
      } catch (e) {
        try { window[name] = shadowValue; } catch(e2) {}
      }
    });

    document.querySelectorAll('.username, .name-effect-text, [data-name-shadow-color]').forEach(function (el) {
      killShadowOnElAndChildren(el);
    });

    console.log('✅ name-shadow-patch v11: بدون interval، بدون نبض');
  }, 600);

  console.log('✅ name-shadow-patch v11 loaded');
})();

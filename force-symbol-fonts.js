/**
 * force-symbol-fonts.js v9 FINAL
 *
 * الإصلاح الجذري:
 * - لا نحذف inline font-family بعد الآن
 * - CSS variable --name-font تُقرأ من inline style وتُضبط صح
 * - خطوط الرموز تُضاف عبر CSS فقط كـ fallback بعد الخط المختار
 * - المعاينة وكل مكان: الخط المختار يظهر + رموز الزخرفة تعمل
 */
(function () {
  'use strict';

  if (window.__symbolFontsV9) return;
  window.__symbolFontsV9 = true;

  var SYMBOL_FALLBACK = ', "Noto Sans Symbols 2", "Noto Sans Symbols", "Segoe UI Symbol", "Apple Symbols", "Arial Unicode MS", sans-serif';
  var DEFAULT_NAME_FONT = 'Cairo, Almarai, "Tajawal", sans-serif';

  // =========================================
  // 1. CSS بأعلى specificity — يضيف خطوط الرموز كـ fallback
  //    المنطق: var(--name-font) أولاً (الخط المختار) ثم الرموز
  // =========================================
  function injectCSS() {
    if (document.getElementById('sfv9-css')) return;
    var s = document.createElement('style');
    s.id = 'sfv9-css';
    s.textContent = [
      /* أسماء الشات - خطوط الرموز كـ fallback بعد الخط المختار */
      'html body #messages-container .username,',
      'html body #messages-container .glitter-text,',
      'html body #messages-container .glitter-name,',
      'html body #messages-container .name-effect-text {',
      '  font-family: var(--name-font, ' + DEFAULT_NAME_FONT + ')' + SYMBOL_FALLBACK + ' !important;',
      '}',
      /* أبناء عناصر الاسم - نفس الشيء */
      'html body #messages-container .username *,',
      'html body #messages-container .glitter-text *,',
      'html body #messages-container .glitter-name *,',
      'html body #messages-container .name-effect-text * {',
      '  font-family: inherit !important;',
      '}'
    ].join('\n');
    document.head.appendChild(s);
  }

  // =========================================
  // 2. قراءة الخط الحالي من inline style وضبط --name-font
  //    بدون حذف inline font-family - فقط نضيف الـ variable
  // =========================================
  function readAndSetFontVar(el) {
    if (!el || el.nodeType !== 1) return;

    var ff = el.style.fontFamily || el.style.getPropertyValue('font-family') || '';

    if (ff) {
      // نظف خطوط الرموز من الـ variable (ستضاف عبر CSS)
      var clean = ff
        .replace(/,?\s*"?Noto Sans Symbols 2"?\s*/gi, '')
        .replace(/,?\s*"?Noto Sans Symbols"?\s*/gi, '')
        .replace(/,?\s*"?Segoe UI Symbol"?\s*/gi, '')
        .replace(/,?\s*"?Apple Symbols"?\s*/gi, '')
        .replace(/,?\s*"?Arial Unicode MS"?\s*/gi, '')
        .replace(/,\s*,/g, ',')
        .replace(/^,\s*/, '')
        .replace(/,\s*$/, '')
        .trim();

      if (clean) {
        el.style.setProperty('--name-font', clean);
      }
      // ★ لا نحذف font-family الآن - CSS سيتغلب عليها بـ !important
    } else {
      // لا يوجد inline style → استخدم الخط الرسمي الافتراضي
      el.style.setProperty('--name-font', DEFAULT_NAME_FONT);
    }
  }

  function processElement(el) {
    if (!el || el.nodeType !== 1) return;
    var cls = typeof el.className === 'string' ? el.className : '';
    if (
      cls.indexOf('username') !== -1 ||
      cls.indexOf('glitter') !== -1 ||
      cls.indexOf('name-effect-text') !== -1
    ) {
      readAndSetFontVar(el);
    }
  }

  function processDeep(el) {
    if (!el || el.nodeType !== 1) return;
    processElement(el);
    try {
      var targets = el.querySelectorAll(
        '.username, .glitter-text, .glitter-name, .name-effect-text'
      );
      for (var i = 0; i < targets.length; i++) {
        readAndSetFontVar(targets[i]);
      }
    } catch (e) {}
  }

  // =========================================
  // 3. مسح شامل مرة واحدة بعد التحميل
  // =========================================
  function sweepAll() {
    try {
      var els = document.querySelectorAll(
        '#messages-container .username,' +
        '#messages-container .glitter-text,' +
        '#messages-container .glitter-name,' +
        '#messages-container .name-effect-text'
      );
      for (var i = 0; i < els.length; i++) {
        readAndSetFontVar(els[i]);
      }
    } catch (e) {}
  }

  // =========================================
  // 4. Observer على childList فقط (لا style observer)
  // =========================================
  var _observing = false;

  function startObserver() {
    var container = document.getElementById('messages-container');
    if (!container) {
      var tries = 0;
      var t = setInterval(function () {
        var c = document.getElementById('messages-container');
        if (c || tries++ > 40) {
          clearInterval(t);
          if (c) attachObserver(c);
        }
      }, 300);
      return;
    }
    attachObserver(container);
  }

  function attachObserver(container) {
    if (_observing) return;
    _observing = true;

    var obs = new MutationObserver(function (mutations) {
      for (var i = 0; i < mutations.length; i++) {
        var mut = mutations[i];
        if (mut.type !== 'childList') continue;
        var nodes = mut.addedNodes;
        for (var j = 0; j < nodes.length; j++) {
          if (nodes[j].nodeType === 1) processDeep(nodes[j]);
        }
      }
    });

    obs.observe(container, {
      childList: true,
      subtree: true
    });
  }

  // =========================================
  // 5. اعتراض دوال main.js
  //    بعد أي تغيير خط → أعد ضبط الـ variable
  // =========================================
  function patchMainFn(name) {
    if (typeof window[name] !== 'function') return false;
    if (window[name].__sfv9) return true;
    var _orig = window[name];
    window[name] = function (el) {
      try { _orig.apply(this, arguments); } catch (e) {}
      // بعد الكتابة → أعد ضبط CSS variable من inline style الجديدة
      if (el) {
        setTimeout(function () { processDeep(el); }, 0);
      }
    };
    window[name].__sfv9 = true;
    try { eval(name + ' = window.' + name); } catch (e) {}
    return true;
  }

  function tryPatchMainFunctions() {
    var attempt = 0;
    var t = setInterval(function () {
      var s = patchMainFn('applySparkleToElement');
      var b = patchMainFn('applyNameBaseStyle');
      if ((s && b) || attempt++ > 80) clearInterval(t);
    }, 150);
  }

  // =========================================
  // 6. تشغيل
  // =========================================
  function init() {
    injectCSS();
    startObserver();
    setTimeout(sweepAll, 600);
    setTimeout(sweepAll, 1500);
    tryPatchMainFunctions();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.forceSymbolFontsAll = sweepAll;
  window.fixGlitterSymbols = processDeep;

  console.log('✅ force-symbol-fonts v9 FINAL - CSS variable + no font-family deletion');
})();

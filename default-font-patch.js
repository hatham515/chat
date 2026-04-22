/**
 * default-font-patch.js v6
 * =========================
 * النظام الأصلي — Cairo / Almarai كخطوط افتراضية
 * ✅ الأيقونات (Font Awesome) محمية ولا تُلمس إطلاقاً
 * ✅ لا يُفرض أي خط على أسماء المستخدمين (لتظهر بحجمها الطبيعي)
 */
(function () {
  'use strict';
  if (window.__defaultFontPatchV6) return;
  window.__defaultFontPatchV6 = true;

  var DEFAULT_FONT = 'Cairo, Almarai, "Tajawal", "Segoe UI", Tahoma, sans-serif';

  // ===== حماية أيقونات Font Awesome فقط =====
  var css = [

    /* حماية الأيقونات - أعلى أولوية */
    'i.fa, i.fas, i.far, i.fab, i.fal, i.fad, i.fass, i.fat,',
    'span.fa, span.fas, span.far, span.fab, span.fal,',
    '[class*="fa-"], [class^="fa "],',
    '.fa::before, .fas::before, .far::before, .fab::before,',
    '.fal::before, .fad::before, .fass::before, .fat::before {',
    '  font-family: "Font Awesome 6 Free", "Font Awesome 6 Brands",',
    '               "Font Awesome 6 Pro", "FontAwesome" !important;',
    '}',

    /* الشات الأساسي */
    '#chat-app { font-family: ' + DEFAULT_FONT + '; }',

    /* حقل الكتابة */
    '#message-input {',
    '  font-family: ' + DEFAULT_FONT + ';',
    '}',

    /* رسائل النظام */
    '.system-msg, .system-msg.admin-action {',
    '  font-family: ' + DEFAULT_FONT + ';',
    '}',

    /* إعادة حماية الأيقونات في النهاية */
    'i.fa, i.fas, i.far, i.fab, i.fal, i.fad, i.fass, i.fat,',
    'span.fa, span.fas, span.far, span.fab,',
    '[class*="fa-"]::before {',
    '  font-family: "Font Awesome 6 Free", "Font Awesome 6 Brands",',
    '               "Font Awesome 6 Pro", "FontAwesome" !important;',
    '}',

  ].join('\n');

  var styleEl = document.createElement('style');
  styleEl.id  = '__defaultFontStyleV6';
  styleEl.textContent = css;
  (document.head || document.documentElement).appendChild(styleEl);

  console.log('✅ default-font-patch v6: Cairo/Almarai الأصليين — لا تدخل في أسماء المستخدمين');
})();

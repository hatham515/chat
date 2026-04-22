/**
 * name-style-fix.js v1
 * ====================
 * إصلاح جذري لاختفاء الاسم في رسائل الشات
 *
 * الجذر الحقيقي للمشكلة:
 * 1. applySparkleToElement في main.js تضع `color: ''` (فارغة) على الاسم
 *    ثم `glitter.css` يطبق `color: transparent !important` على `.glitter-name`
 *    حتى بدون رقم لمعة → الاسم يختفي
 *
 * 2. resetNameEffectStyles تمسح كل inline styles بما فيها `color` و `visibility`
 *    مما يجعل CSS يتولى الأمر وهو يضع transparent
 *
 * الحل:
 * - اعتراض applySparkleToElement وإصلاح اللون بعدها
 * - مراقبة DOM لإصلاح أي اسم يصبح شفافاً
 * - CSS إضافي يمنع الشفافية على الأسماء بدون لمعة حقيقية
 */
(function () {
  'use strict';
  if (window.__nameStyleFixV1) return;
  window.__nameStyleFixV1 = true;

  // ===== CSS فوري يمنع اختفاء الأسماء =====
  function injectCSS() {
    var id = 'name-style-fix-css';
    if (document.getElementById(id)) return;
    var style = document.createElement('style');
    style.id = id;
    // القاعدة الأساسية: .glitter-name بدون رقم → الاسم مرئي دائماً
    // هذا يتغلب على glitter.css الذي يضع color:transparent على .glitter-name
    style.textContent = [
      // أسماء بدون رقم لمعة → مرئية
      '#messages-container .username.glitter-name:not(.glitter-1):not(.glitter-2):not(.glitter-3):not(.glitter-4):not(.glitter-5):not(.glitter-6):not(.glitter-7):not(.glitter-8):not(.glitter-9):not(.glitter-10):not(.glitter-11):not(.glitter-12):not(.glitter-13):not(.glitter-14):not(.glitter-15):not(.glitter-16):not(.glitter-17):not(.glitter-18):not(.glitter-19):not(.glitter-20):not(.glitter-21):not(.glitter-22):not(.glitter-23):not(.glitter-24):not(.glitter-25):not(.glitter-26):not(.glitter-27):not(.glitter-28):not(.glitter-29):not(.glitter-30):not(.glitter-31):not(.glitter-32):not(.glitter-33):not(.glitter-34):not(.glitter-35):not(.glitter-36):not(.glitter-37):not(.glitter-38):not(.glitter-39):not(.glitter-40):not(.glitter-41):not(.glitter-42):not(.glitter-43):not(.glitter-44):not(.glitter-45):not(.glitter-46):not(.glitter-47):not(.glitter-48):not(.glitter-49):not(.glitter-50):not(.glitter-51):not(.glitter-52):not(.glitter-53):not(.glitter-54):not(.glitter-55):not(.glitter-56):not(.glitter-57):not(.glitter-58):not(.glitter-59):not(.glitter-60):not(.glitter-61):not(.glitter-62):not(.glitter-63):not(.glitter-64):not(.glitter-65):not(.glitter-66):not(.glitter-67):not(.glitter-68) {',
      '  -webkit-text-fill-color: unset !important;',
      '  color: inherit !important;',
      '  background-image: none !important;',
      '  -webkit-background-clip: unset !important;',
      '  background-clip: unset !important;',
      '  animation: none !important;',
      '  visibility: visible !important;',
      '  opacity: 1 !important;',
      '}',
      // أسماء في قوائم الأعضاء أيضاً
      '.member-name.glitter-name:not(.glitter-1):not(.glitter-2):not(.glitter-3):not(.glitter-4):not(.glitter-5):not(.glitter-6):not(.glitter-7):not(.glitter-8):not(.glitter-9):not(.glitter-10):not(.glitter-11):not(.glitter-12):not(.glitter-13):not(.glitter-14):not(.glitter-15):not(.glitter-16):not(.glitter-17):not(.glitter-18):not(.glitter-19):not(.glitter-20):not(.glitter-21):not(.glitter-22):not(.glitter-23):not(.glitter-24):not(.glitter-25):not(.glitter-26):not(.glitter-27):not(.glitter-28):not(.glitter-29):not(.glitter-30):not(.glitter-31):not(.glitter-32):not(.glitter-33):not(.glitter-34):not(.glitter-35):not(.glitter-36):not(.glitter-37):not(.glitter-38):not(.glitter-39):not(.glitter-40):not(.glitter-41):not(.glitter-42):not(.glitter-43):not(.glitter-44):not(.glitter-45):not(.glitter-46):not(.glitter-47):not(.glitter-48):not(.glitter-49):not(.glitter-50):not(.glitter-51):not(.glitter-52):not(.glitter-53):not(.glitter-54):not(.glitter-55):not(.glitter-56):not(.glitter-57):not(.glitter-58):not(.glitter-59):not(.glitter-60):not(.glitter-61):not(.glitter-62):not(.glitter-63):not(.glitter-64):not(.glitter-65):not(.glitter-66):not(.glitter-67):not(.glitter-68) {',
      '  -webkit-text-fill-color: unset !important;',
      '  color: inherit !important;',
      '  background-image: none !important;',
      '  animation: none !important;',
      '}',
      // تأكيد أن الأسماء برقم لمعة تعمل بشكل صحيح مع gradient
      '#messages-container .username.glitter-name[class*="glitter-1"],',
      '#messages-container .username.glitter-name[class*="glitter-2"],',
      '#messages-container .username.glitter-name[class*="glitter-3"],',
      '#messages-container .username.glitter-name[class*="glitter-4"],',
      '#messages-container .username.glitter-name[class*="glitter-5"],',
      '#messages-container .username.glitter-name[class*="glitter-6"],',
      '#messages-container .username.glitter-name[class*="glitter-7"],',
      '#messages-container .username.glitter-name[class*="glitter-8"],',
      '#messages-container .username.glitter-name[class*="glitter-9"] {',
      '  visibility: visible !important;',
      '  opacity: 1 !important;',
      '}',
    ].join('\n');
    (document.head || document.documentElement).appendChild(style);
    console.log('✅ name-style-fix v1: CSS مُحقن');
  }
  injectCSS();

  // ===== دالة فحص ما إذا كان اسم مخفي بشكل غير مقصود =====
  function isInvisibleName(el) {
    if (!el) return false;
    // هل له لمعة حقيقية (رقم 1-68)?
    for (var i = 1; i <= 68; i++) {
      if (el.classList && el.classList.contains('glitter-' + i)) return false;
    }
    // هل له توهج (nameGlow)?
    if (el.style.backgroundImage && el.style.backgroundImage.includes('gradient')) return false;

    // فحص اللون المحسوب
    try {
      var cs = window.getComputedStyle(el);
      var fill = cs.getPropertyValue('-webkit-text-fill-color');
      var color = cs.color;
      // إذا كان شفافاً → مشكلة
      if (fill === 'rgba(0, 0, 0, 0)' || fill === 'transparent') return true;
      if (color === 'rgba(0, 0, 0, 0)' || color === 'transparent') return true;
    } catch (e) {}
    return false;
  }

  // ===== إصلاح اسم واحد =====
  function fixNameEl(el) {
    if (!el) return;
    // لا نتدخل في الأسماء ذات اللمعة الحقيقية
    for (var i = 1; i <= 68; i++) {
      if (el.classList && el.classList.contains('glitter-' + i)) return;
    }
    // لا نتدخل في الأسماء ذات التوهج (glow)
    if (el.style && el.style.backgroundImage && el.style.backgroundImage.includes('gradient')) return;

    if (!isInvisibleName(el)) return; // الاسم مرئي بالفعل

    // استرجاع اللون من data-namecolor أو من inline style أو لون افتراضي
    var savedColor = (el.dataset && el.dataset.nameColor)
      || (el.getAttribute && el.getAttribute('data-name-color'))
      || el.style.color
      || '#1e293b';

    if (!savedColor || savedColor === 'transparent' || savedColor === 'rgba(0,0,0,0)') {
      savedColor = '#1e293b';
    }

    el.style.setProperty('-webkit-text-fill-color', savedColor, 'important');
    el.style.setProperty('color', savedColor, 'important');
    el.style.setProperty('visibility', 'visible', 'important');
    el.style.setProperty('opacity', '1', 'important');
  }

  // ===== اعتراض applySparkleToElement =====
  function patchApplySparkle() {
    if (!window.applySparkleToElement || window.applySparkleToElement.__nameFixPatched) return false;
    var orig = window.applySparkleToElement;
    window.applySparkleToElement = function (el, sparkle, color, font, fontWeight) {
      orig.apply(this, arguments);
      // بعد التطبيق مباشرة: إذا لا لمعة حقيقية → أصلح اللون
      if (!sparkle || sparkle === 'none') {
        if (el && el.style) {
          var finalColor = color || '#1e293b';
          if (finalColor && finalColor !== 'transparent') {
            el.style.setProperty('-webkit-text-fill-color', finalColor, 'important');
            el.style.setProperty('color', finalColor, 'important');
          }
          el.style.setProperty('visibility', 'visible', 'important');
          el.style.setProperty('opacity', '1', 'important');
        }
      }
    };
    window.applySparkleToElement.__nameFixPatched = true;
    try { applySparkleToElement = window.applySparkleToElement; } catch (e) {}
    return true;
  }

  // ===== اعتراض applySavedNameEffect =====
  function patchApplySavedNameEffect() {
    if (!window.applySavedNameEffect || window.applySavedNameEffect.__nameFixPatched) return false;
    var orig = window.applySavedNameEffect;
    window.applySavedNameEffect = function (el, memberOrSparkle, color, font, fontWeight) {
      orig.apply(this, arguments);
      // بعد التطبيق: تأكد أن الاسم مرئي
      if (el) {
        setTimeout(function () { fixNameEl(el); }, 0);
        setTimeout(function () { fixNameEl(el); }, 50);
      }
    };
    window.applySavedNameEffect.__nameFixPatched = true;
    try { applySavedNameEffect = window.applySavedNameEffect; } catch (e) {}
    return true;
  }

  // ===== اعتراض appendMessage =====
  function patchAppendMessage() {
    if (!window.appendMessage || window.appendMessage.__nameFixPatched) return false;
    var orig = window.appendMessage;
    window.appendMessage = function (msg, animate) {
      var result = orig.apply(this, arguments);
      // بعد إضافة الرسالة → فحص وإصلاح الاسم
      if (msg && msg.id) {
        setTimeout(function () {
          var wrapper = document.getElementById('msg_el_' + msg.id);
          if (!wrapper) return;
          wrapper.querySelectorAll('.username').forEach(function (el) {
            fixNameEl(el);
          });
        }, 20);
        setTimeout(function () {
          var wrapper = document.getElementById('msg_el_' + msg.id);
          if (!wrapper) return;
          wrapper.querySelectorAll('.username').forEach(function (el) {
            fixNameEl(el);
          });
        }, 200);
      }
      return result;
    };
    window.appendMessage.__nameFixPatched = true;
    try { appendMessage = window.appendMessage; } catch (e) {}
    return true;
  }

  // ===== مراقب DOM =====
  function startObserver() {
    var container = document.getElementById('messages-container');
    if (!container) {
      setTimeout(startObserver, 500);
      return;
    }
    new MutationObserver(function (mutations) {
      mutations.forEach(function (mut) {
        // رسائل جديدة
        mut.addedNodes.forEach(function (node) {
          if (!node || node.nodeType !== 1) return;
          if (node.querySelectorAll) {
            setTimeout(function () {
              node.querySelectorAll('.username').forEach(fixNameEl);
            }, 10);
            setTimeout(function () {
              node.querySelectorAll('.username').forEach(fixNameEl);
            }, 150);
          }
        });
        // تغيير class أو style على الأسماء
        if (mut.type === 'attributes') {
          var target = mut.target;
          if (target && target.classList && (
            target.classList.contains('username') ||
            target.classList.contains('glitter-name')
          )) {
            setTimeout(function () { fixNameEl(target); }, 10);
          }
        }
      });
    }).observe(container, {
      childList: true,
      subtree: true,
      attributes: true,
      attributeFilter: ['class', 'style']
    });
    console.log('✅ name-style-fix v1: مراقب DOM يعمل');
  }

  // ===== إصلاح دوري للأسماء الظاهرة =====
  function periodicFix() {
    var container = document.getElementById('messages-container');
    if (!container) return;
    var names = container.querySelectorAll('.username');
    var count = 0;
    for (var i = 0; i < names.length; i++) {
      if (isInvisibleName(names[i])) {
        fixNameEl(names[i]);
        count++;
      }
    }
    if (count > 0) {
      console.log('🔧 name-style-fix: أصلح ' + count + ' اسم غير مرئي');
    }
  }

  // ===== تشغيل الكل =====
  function init() {
    injectCSS();
    startObserver();
    // محاولة patch الدوال
    var patchTimer = setInterval(function () {
      var d1 = patchApplySparkle();
      var d2 = patchApplySavedNameEffect();
      var d3 = patchAppendMessage();
      if (d1 && d2 && d3) {
        clearInterval(patchTimer);
        console.log('✅ name-style-fix v1: تم patch كل الدوال');
      }
    }, 100);
    setTimeout(function () { clearInterval(patchTimer); }, 15000);

    // إصلاح دوري كل 3 ثوانٍ
    setInterval(periodicFix, 3000);

    // إصلاح فوري للأسماء الموجودة
    setTimeout(periodicFix, 500);
    setTimeout(periodicFix, 1500);
    setTimeout(periodicFix, 3000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(init, 100); });
  } else {
    setTimeout(init, 100);
  }

})();

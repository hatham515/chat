/**
 * sidebar-fullheight-fix.js - v22
 * ================================
 * الحل النهائي: ربط onclick مباشرة على زر X كل مرة يُعاد رسم الـ DOM
 * + capture phase كطبقة ثانية
 * v22: حذف console.log من داخل bindCloseButton لمنع الفيضان في الكونسول
 */
(function () {
  'use strict';

  if (window.__sidebarFixV22) return;
  window.__sidebarFixV22 = true;

  // ===== دالة الإغلاق =====
  function closeSidebarNow() {
    var sidebar = document.getElementById('sidebar');
    var overlay = document.getElementById('sidebar-overlay');
    if (sidebar)  { sidebar.classList.remove('open'); sidebar.removeAttribute('style'); }
    if (overlay)  { overlay.classList.remove('active'); overlay.style.display = 'none'; }
  }

  function openSidebarNow() {
    var sidebar = document.getElementById('sidebar');
    var overlay = document.getElementById('sidebar-overlay');
    if (sidebar)  sidebar.classList.add('open');
    if (overlay)  { overlay.style.display = 'block'; overlay.classList.add('active'); }
  }

  // ===== تعريض على window بحماية =====
  window.closeSidebar     = closeSidebarNow;
  window.closeSidebarSafe = closeSidebarNow;
  window.openSidebar      = openSidebarNow;

  try {
    Object.defineProperty(window, 'closeSidebar', {
      get: function() { return closeSidebarNow; },
      set: function() {},
      configurable: false,
      enumerable: true
    });
  } catch(e) {}

  // ===== ربط زر X مباشرة (بدون console.log متكرر) =====
  function bindCloseButton() {
    var btns = document.querySelectorAll('.sidebar-close-tab');
    btns.forEach(function(btn) {
      btn.onclick = null;
      btn.onclick = function(e) {
        if (e) {
          e.stopImmediatePropagation();
          e.stopPropagation();
          e.preventDefault();
        }
        closeSidebarNow();
        return false;
      };
      if (!btn.__v22) {
        btn.__v22 = true;
        btn.addEventListener('click', function(e) {
          e.stopImmediatePropagation();
          e.stopPropagation();
          e.preventDefault();
          closeSidebarNow();
          return false;
        }, true);
        btn.addEventListener('touchend', function(e) {
          e.stopImmediatePropagation();
          e.stopPropagation();
          e.preventDefault();
          closeSidebarNow();
          return false;
        }, true);
      }
    });
  }

  // ===== Document capture - طبقة ثانية =====
  document.addEventListener('click', function(e) {
    var el = e.target;
    while (el && el !== document.body) {
      if (el.classList && el.classList.contains('sidebar-close-tab')) {
        e.stopImmediatePropagation();
        e.stopPropagation();
        e.preventDefault();
        closeSidebarNow();
        return;
      }
      el = el.parentElement;
    }
  }, true);

  document.addEventListener('touchend', function(e) {
    var el = e.target;
    while (el && el !== document.body) {
      if (el.classList && el.classList.contains('sidebar-close-tab')) {
        e.stopImmediatePropagation();
        e.stopPropagation();
        e.preventDefault();
        closeSidebarNow();
        return;
      }
      el = el.parentElement;
    }
  }, true);

  // ===== overlay يغلق الشريط =====
  function bindOverlay() {
    var overlay = document.getElementById('sidebar-overlay');
    if (overlay && !overlay.__v22) {
      overlay.__v22 = true;
      overlay.addEventListener('click', function(e) {
        if (e.target === overlay) closeSidebarNow();
      });
    }
  }

  // ===== MutationObserver يراقب DOM ويُعيد الربط (بدون logs) =====
  var observer = new MutationObserver(function() {
    bindCloseButton();
    bindOverlay();
  });

  function startObserver() {
    observer.observe(document.body, { childList: true, subtree: true });
  }

  // ===== تشغيل =====
  function init() {
    bindCloseButton();
    bindOverlay();
    startObserver();
    console.log('✅ sidebar-fullheight-fix v22 initialized');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  [100, 300, 600, 1000, 2000, 4000].forEach(function(t) {
    setTimeout(function() {
      bindCloseButton();
      bindOverlay();
    }, t);
  });

  window.addEventListener('load', function() {
    bindCloseButton();
    bindOverlay();
    setTimeout(bindCloseButton, 500);
    setTimeout(bindCloseButton, 1500);
  });

})();

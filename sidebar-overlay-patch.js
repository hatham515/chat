/**
 * sidebar-overlay-patch.js v3
 * ===========================
 * مساعد للشريط الجانبي - يراقب تغييرات class ويُزامن الـ overlay
 */
(function () {
  'use strict';
  if (window.__sidebarOverlayV3) return;
  window.__sidebarOverlayV3 = true;

  function syncOverlay() {
    var sidebar = document.getElementById('sidebar');
    var overlay = document.getElementById('sidebar-overlay');
    if (!sidebar || !overlay) return;

    var obs = new MutationObserver(function () {
      if (sidebar.classList.contains('open')) {
        overlay.classList.add('active');
      } else {
        overlay.classList.remove('active');
      }
    });
    obs.observe(sidebar, { attributes: true, attributeFilter: ['class'] });
  }

  function init() {
    syncOverlay();
    console.log('✅ sidebar-overlay-patch v3 loaded');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    setTimeout(init, 200);
  }

  window.addEventListener('load', function () { setTimeout(init, 500); });
})();

// ===== hamburger-emergency-fix.js =====
// إصلاح طارئ لزر الهامبرغر - يضمن عمله بشكل مباشر

(function () {
  'use strict';

  function fixHamburger() {
    var btn = document.getElementById('hamburger-btn');
    var menu = document.getElementById('hamburger-menu');
    if (!btn || !menu) return false;

    // إزالة أي event listeners قديمة عبر استنساخ الزر
    var newBtn = btn.cloneNode(true);
    btn.parentNode.replaceChild(newBtn, btn);
    btn = newBtn;

    // ضمان التنسيق الصحيح للقائمة
    function openMenu() {
      menu.style.display = 'flex';
      menu.style.flexDirection = 'column';
      menu.style.position = 'absolute';
      menu.style.top = '100%';
      menu.style.left = '0';
      menu.style.right = 'auto';
      menu.style.zIndex = '99999';
      menu.style.background = '#fff';
      menu.style.borderRadius = '12px';
      menu.style.boxShadow = '0 8px 32px rgba(0,0,0,0.18)';
      menu.style.minWidth = '180px';
      menu.style.padding = '6px 0';
      menu.style.border = '1px solid #e2e8f0';
    }

    function closeMenu() {
      menu.style.display = 'none';
    }

    function isOpen() {
      return menu.style.display === 'flex' || menu.style.display === 'block';
    }

    // إضافة event listener بسيط ومباشر
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      e.preventDefault();
      if (isOpen()) {
        closeMenu();
      } else {
        openMenu();
      }
    }, true);

    btn.addEventListener('touchend', function (e) {
      e.stopPropagation();
      e.preventDefault();
      if (isOpen()) {
        closeMenu();
      } else {
        openMenu();
      }
    }, true);

    // إغلاق عند الضغط خارجه
    document.addEventListener('click', function (e) {
      var currentBtn = document.getElementById('hamburger-btn');
      if (!currentBtn || !menu) return;
      if (currentBtn.contains(e.target)) return;
      if (menu.contains(e.target)) return;
      closeMenu();
    }, true);

    // ربط أزرار القائمة الداخلية
    if (!menu.__menuItemsBound) {
      menu.__menuItemsBound = true;

      menu.addEventListener('click', function (e) {
        var item = e.target.closest('.hamburger-menu-item');
        if (!item) return;

        var id = item.id;

        // تنفيذ الوظيفة أولاً ثم الإغلاق
        if (id === 'menu-admin-btn') {
          if (typeof openAdminPanel === 'function') {
            try { openAdminPanel(); } catch(err) { console.warn('openAdminPanel error:', err); }
          } else if (typeof window.openAdminPanel === 'function') {
            try { window.openAdminPanel(); } catch(err) {}
          }
        } else if (id === 'menu-rooms-btn') {
          if (typeof openRoomsSidebar === 'function') openRoomsSidebar();
        } else if (id === 'menu-store-btn') {
          if (typeof openStoreSidebar === 'function') openStoreSidebar();
        } else if (id === 'menu-refresh-btn') {
          if (typeof internalRefresh === 'function') internalRefresh();
        } else if (id === 'menu-ghost-btn') {
          if (typeof toggleGhostMode === 'function') toggleGhostMode();
        }

        setTimeout(closeMenu, 80);
      }, false);
    }

    console.log('✅ hamburger-emergency-fix: زر الهامبرغر تم إصلاحه');
    return true;
  }

  // محاولات متعددة للتطبيق
  if (!fixHamburger()) {
    var attempts = 0;
    var interval = setInterval(function () {
      attempts++;
      if (fixHamburger() || attempts > 20) {
        clearInterval(interval);
      }
    }, 300);
  }

  // تطبيق إضافي عند تحميل الصفحة بالكامل
  window.addEventListener('load', function () {
    setTimeout(fixHamburger, 500);
  });

})();

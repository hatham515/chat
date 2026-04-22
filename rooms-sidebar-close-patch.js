/**
 * rooms-sidebar-close-patch.js v9
 * ===================================
 * 1. CSS !important يُخفي #rooms-sidebar دائماً
 * 2. بعد دخول الغرفة → تحديث الأعضاء فقط (بدون renderMessages)
 */
(function () {
  'use strict';

  if (window.__roomsFixFinal) return;
  window.__roomsFixFinal = true;
  window.__roomsFixV9 = true;

  // ===== CSS يُخفي السايدبار دائماً =====
  var style = document.createElement('style');
  style.id = 'rooms-final-css';
  style.textContent = [
    '#rooms-sidebar {',
    '  transform: translateX(100%) !important;',
    '  visibility: hidden !important;',
    '  pointer-events: none !important;',
    '  transition: transform 0.28s ease !important;',
    '}',
    '#rooms-sidebar-overlay,',
    '#rooms-sidebar-overlay.active,',
    '#rooms-sidebar-overlay.open {',
    '  display: none !important;',
    '  opacity: 0 !important;',
    '  pointer-events: none !important;',
    '}',
    '#rooms-sidebar.user-force-open {',
    '  transform: translateX(0) !important;',
    '  visibility: visible !important;',
    '  pointer-events: auto !important;',
    '}',
    '#rooms-sidebar-overlay.user-force-open {',
    '  display: block !important;',
    '  opacity: 1 !important;',
    '  pointer-events: auto !important;',
    '}'
  ].join('\n');

  if (document.head) {
    document.head.appendChild(style);
  } else {
    document.addEventListener('DOMContentLoaded', function () {
      document.head.appendChild(style);
    });
  }

  // ===== تحديث الأعضاء فقط بعد دخول الغرفة (بدون renderMessages) =====
  function refreshMembersOnly() {
    setTimeout(function () {
      try { if (typeof renderMembers          === 'function') renderMembers();          } catch(e) {}
      try { if (typeof renderFriendsSidebar   === 'function') renderFriendsSidebar();   } catch(e) {}
      try { if (typeof renderVipMembersSidebar=== 'function') renderVipMembersSidebar();} catch(e) {}

      // تأكد أن messages-container ظاهر
      var mc = document.getElementById('messages-container');
      if (mc) {
        mc.style.removeProperty('display');
        mc.style.removeProperty('visibility');
        mc.style.removeProperty('opacity');
      }

      // تأكد أن chat-main ظاهر
      var cm = document.querySelector('.chat-main');
      if (cm) {
        cm.style.removeProperty('display');
        cm.style.removeProperty('visibility');
      }
    }, 300);
  }

  // ===== دوال الفتح والإغلاق =====
  function doOpen() {
    var el = document.getElementById('rooms-sidebar');
    var ov = document.getElementById('rooms-sidebar-overlay');
    if (el) el.classList.add('user-force-open');
    if (ov) ov.classList.add('user-force-open');
  }

  function doClose(fromRoomClick) {
    var el = document.getElementById('rooms-sidebar');
    var ov = document.getElementById('rooms-sidebar-overlay');
    if (el) el.classList.remove('user-force-open');
    if (ov) ov.classList.remove('user-force-open');

    // إذا الإغلاق جاء من ضغطة على غرفة → حدّث الأعضاء فقط
    if (fromRoomClick) {
      refreshMembersOnly();
    }
  }

  // ===== Override الدوال العامة =====
  function setupOverrides() {
    window.openRoomsSidebar  = doOpen;
    window.closeRoomsSidebar = function () { doClose(false); };
  }

  setupOverrides();
  setTimeout(setupOverrides, 500);
  setTimeout(setupOverrides, 1500);
  setTimeout(setupOverrides, 3000);

  // ===== استماع للأحداث =====

  // زر "قائمة الرومات" → افتح
  document.addEventListener('click', function (e) {
    if (e.target.closest('#menu-rooms-btn')) {
      doOpen();
    }
  }, true);

  // الضغط على غرفة → أغلق + refresh members
  document.addEventListener('click', function (e) {
    var list = document.getElementById('rooms-sidebar-list');
    if (list && list.contains(e.target)) {
      doClose(true);
    }
  }, true);

  // زر X في هيدر السايدبار → أغلق
  document.addEventListener('click', function (e) {
    if (e.target.closest('.rooms-sidebar-close')) {
      doClose(false);
    }
  }, true);

  // الضغط على الـ overlay → أغلق
  document.addEventListener('click', function (e) {
    var ov = document.getElementById('rooms-sidebar-overlay');
    if (ov && (e.target === ov || ov.contains(e.target))) {
      doClose(false);
    }
  }, true);

  window.addEventListener('load', function () {
    setupOverrides();
  });

  console.log('✅ rooms-sidebar-close-patch v9 (بدون renderMessages) loaded');

})();

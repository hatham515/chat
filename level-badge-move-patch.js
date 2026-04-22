/**
 * level-badge-move-patch.js
 * restore patch
 * يرجّع شارة المستوى/الرتبة لمكانها الأصلي داخل .member-avatar
 * بدون أي تعديل على باقي الواجهة
 */
(function () {
  'use strict';

  if (window.__levelBadgeRestoreOriginal) return;
  window.__levelBadgeRestoreOriginal = true;

  function resetBadgeStyles(badge) {
    if (!badge) return;
    badge.style.display = '';
    badge.style.alignSelf = '';
    badge.style.marginBottom = '';
    badge.style.order = '';
  }

  function restoreBadge(msgBubbleAvatar) {
    if (!msgBubbleAvatar) return;

    var memberAvatar = msgBubbleAvatar.querySelector('.member-avatar');
    if (!memberAvatar) return;

    var insideBadge = memberAvatar.querySelector('.level-badge-circle');
    var movedBadge = null;

    Array.prototype.slice.call(msgBubbleAvatar.children).forEach(function (child) {
      if (child && child.classList && child.classList.contains('level-badge-circle')) {
        movedBadge = child;
      }
    });

    if (!movedBadge) {
      if (insideBadge) resetBadgeStyles(insideBadge);
      return;
    }

    if (insideBadge && insideBadge !== movedBadge) {
      movedBadge.remove();
      resetBadgeStyles(insideBadge);
      return;
    }

    memberAvatar.appendChild(movedBadge);
    resetBadgeStyles(movedBadge);
  }

  function processNode(node) {
    if (!node || node.nodeType !== 1) return;

    if (node.classList && node.classList.contains('msg-bubble-avatar')) {
      restoreBadge(node);
    }

    if (node.querySelectorAll) {
      node.querySelectorAll('.msg-bubble-avatar').forEach(function (el) {
        restoreBadge(el);
      });
    }
  }

  function processAll() {
    document.querySelectorAll('.msg-bubble-avatar').forEach(function (avatarWrap) {
      restoreBadge(avatarWrap);
    });
  }

  function startObserver() {
    var container = document.getElementById('messages-container');
    if (!container) {
      setTimeout(startObserver, 250);
      return;
    }

    var observer = new MutationObserver(function (mutations) {
      mutations.forEach(function (mutation) {
        mutation.addedNodes.forEach(function (node) {
          processNode(node);
        });
      });
    });

    observer.observe(container, { childList: true, subtree: true });

    processAll();
    setTimeout(processAll, 150);
    setTimeout(processAll, 500);
    setTimeout(processAll, 1200);

    document.addEventListener('roomChanged', function () {
      setTimeout(processAll, 150);
    });

    window.restoreLevelBadgesOriginal = processAll;
    console.log('↩️ level-badge: restored to original position');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', startObserver);
  } else {
    startObserver();
  }
})();

// ===== friends-profile-patch.js v17 =====
// يُحوّل شبكة الأصدقاء في صفحة الملف الشخصي إلى قائمة عمودية مدمجة

(function () {

  // ===== 1) CSS إجباري يُحول أي شبكة إلى قائمة عمودية =====
  var style = document.createElement('style');
  style.id = 'friends-list-force';
  style.textContent = [

    // الحاوي الرئيسي للأصدقاء - قائمة عمودية
    '#friends-content [id="friends-tab-grid"],',
    '#friends-content > div > div,',
    '.friends-grid,',
    '[id*="friends-tab-grid"],',
    '[class*="friends-grid"],',
    '[id*="friend-grid"],',
    '[class*="friend-grid"] {',
    '  display: flex !important;',
    '  flex-direction: column !important;',
    '  flex-wrap: nowrap !important;',
    '  grid-template-columns: unset !important;',
    '  grid: unset !important;',
    '  gap: 4px !important;',
    '  max-height: 280px !important;',
    '  overflow-y: auto !important;',
    '  overflow-x: hidden !important;',
    '  width: 100% !important;',
    '  padding: 4px 0 !important;',
    '}',

    // كل بطاقة صديق - صف أفقي مدمج
    '#friends-content [id="friends-tab-grid"] > div,',
    '#friends-content > div > div > div,',
    '.friends-grid > div,',
    '[id*="friends-tab-grid"] > div,',
    '[class*="friends-grid"] > div,',
    '[id*="friend-grid"] > div,',
    '[class*="friend-grid"] > div {',
    '  display: flex !important;',
    '  flex-direction: row !important;',
    '  align-items: center !important;',
    '  width: 100% !important;',
    '  flex: 0 0 auto !important;',
    '  min-height: 48px !important;',
    '  max-height: 56px !important;',
    '  padding: 6px 10px !important;',
    '  margin: 0 0 2px 0 !important;',
    '  border-radius: 12px !important;',
    '  background: #f8fafc !important;',
    '  box-sizing: border-box !important;',
    '  gap: 10px !important;',
    '  cursor: pointer !important;',
    '  border: 1px solid #e2e8f0 !important;',
    '  transition: background 0.15s !important;',
    '}',

    // الأفاتار داخل كل صديق - حجم صغير
    '[id*="friends-tab-grid"] > div .member-avatar,',
    '[class*="friends-grid"] > div .member-avatar {',
    '  width: 36px !important;',
    '  height: 36px !important;',
    '  min-width: 36px !important;',
    '  min-height: 36px !important;',
    '  font-size: 13px !important;',
    '  flex-shrink: 0 !important;',
    '  margin: 0 !important;',
    '}',

    // الاسم - صف واحد
    '[id*="friends-tab-grid"] > div > div:last-child,',
    '[class*="friends-grid"] > div > div:last-child {',
    '  font-size: 12px !important;',
    '  white-space: nowrap !important;',
    '  overflow: hidden !important;',
    '  text-overflow: ellipsis !important;',
    '  flex: 1 !important;',
    '  text-align: right !important;',
    '  min-width: 0 !important;',
    '}',

    // منع أي flex-direction:column داخل البطاقة
    '[id*="friends-tab-grid"] > div,',
    '[class*="friends-grid"] > div {',
    '  flex-direction: row !important;',
    '}',

    // ★ إخفاء الإطارات داخل قسم الأصدقاء في الملف الشخصي
    '#friends-content .profile-frame-overlay-v12,',
    '#friends-content img[class*="frame"],',
    '#friends-content canvas,',
    '#friends-content svg {',
    '  display: none !important;',
    '  visibility: hidden !important;',
    '  opacity: 0 !important;',
    '  pointer-events: none !important;',
    '}',

  ].join('\n');
  document.head.appendChild(style);


  // ===== 2) Override دالة showProfileTab في main.js =====
  function patchShowProfileTab() {
    var orig = window.showProfileTab;
    if (typeof orig !== 'function' || orig.__friendsPatched) return;

    window.showProfileTab = function (tab) {
      orig.apply(this, arguments);

      if (tab !== 'friends') return;

      // تأخير لضمان إتمام الرسم
      setTimeout(fixFriendsLayout, 50);
      setTimeout(fixFriendsLayout, 200);
      setTimeout(fixFriendsLayout, 500);
    };
    window.showProfileTab.__friendsPatched = true;
  }

  // ===== 3) الإصلاح الفعلي للـ DOM =====
  function fixFriendsLayout() {
    var container = document.getElementById('friends-content');
    if (!container) return;

    // البحث عن الشبكة بعدة طرق
    var grid = container.querySelector('[id*="friends-tab-grid"]')
      || container.querySelector('[class*="friends-grid"]')
      || container.querySelector('[class*="friend-grid"]');

    // إذا لم نجد شبكة، نبحث عن div يحتوي عدة أطفال
    if (!grid) {
      var divs = container.querySelectorAll('div');
      for (var i = 0; i < divs.length; i++) {
        var d = divs[i];
        if (d.children.length >= 2) {
          var cs = window.getComputedStyle(d);
          if (cs.display === 'grid' || cs.gridTemplateColumns !== 'none') {
            grid = d;
            break;
          }
        }
      }
    }

    if (!grid) return;

    // فرض قائمة عمودية على الحاوي
    grid.style.setProperty('display', 'flex', 'important');
    grid.style.setProperty('flex-direction', 'column', 'important');
    grid.style.setProperty('flex-wrap', 'nowrap', 'important');
    grid.style.setProperty('grid-template-columns', 'none', 'important');
    grid.style.setProperty('grid', 'none', 'important');
    grid.style.setProperty('gap', '4px', 'important');
    grid.style.setProperty('max-height', '280px', 'important');
    grid.style.setProperty('overflow-y', 'auto', 'important');
    grid.style.setProperty('overflow-x', 'hidden', 'important');
    grid.style.setProperty('width', '100%', 'important');
    grid.style.setProperty('padding', '4px 0', 'important');

    // فرض شكل الصف على كل بطاقة صديق
    Array.from(grid.children).forEach(function (card) {
      card.style.setProperty('display', 'flex', 'important');
      card.style.setProperty('flex-direction', 'row', 'important');
      card.style.setProperty('align-items', 'center', 'important');
      card.style.setProperty('width', '100%', 'important');
      card.style.setProperty('flex', '0 0 auto', 'important');
      card.style.setProperty('min-height', '48px', 'important');
      card.style.setProperty('max-height', '56px', 'important');
      card.style.setProperty('padding', '6px 10px', 'important');
      card.style.setProperty('margin', '0 0 2px 0', 'important');
      card.style.setProperty('border-radius', '12px', 'important');
      card.style.setProperty('background', '#f8fafc', 'important');
      card.style.setProperty('box-sizing', 'border-box', 'important');
      card.style.setProperty('gap', '10px', 'important');
      card.style.setProperty('border', '1px solid #e2e8f0', 'important');

      // تصغير الأفاتار
      var av = card.querySelector('.member-avatar');
      if (av) {
        av.style.setProperty('width', '36px', 'important');
        av.style.setProperty('height', '36px', 'important');
        av.style.setProperty('min-width', '36px', 'important');
        av.style.setProperty('min-height', '36px', 'important');
        av.style.setProperty('font-size', '13px', 'important');
        av.style.setProperty('flex-shrink', '0', 'important');
        av.style.setProperty('margin', '0', 'important');
      }

      // إصلاح الاسم
      var lastDiv = card.querySelector('div:last-child');
      if (lastDiv && !lastDiv.classList.contains('member-avatar')) {
        lastDiv.style.setProperty('font-size', '12px', 'important');
        lastDiv.style.setProperty('white-space', 'nowrap', 'important');
        lastDiv.style.setProperty('overflow', 'hidden', 'important');
        lastDiv.style.setProperty('text-overflow', 'ellipsis', 'important');
        lastDiv.style.setProperty('flex', '1', 'important');
        lastDiv.style.setProperty('min-width', '0', 'important');
        lastDiv.style.setProperty('text-align', 'right', 'important');
        lastDiv.style.setProperty('flex-direction', 'row', 'important');
      }
    });
  }


  // ===== 4) MutationObserver يراقب DOM =====
  var _obs = new MutationObserver(function (mutations) {
    var shouldFix = false;

    mutations.forEach(function (m) {
      // مراقبة أي إضافة داخل friends-content
      if (m.addedNodes.length) {
        m.addedNodes.forEach(function (node) {
          if (!node || node.nodeType !== 1) return;
          var id = node.id || '';
          var cls = (node.className || '').toString();
          if (
            id.includes('friend') || cls.includes('friend') ||
            id === 'friends-content' || cls.includes('friends-content')
          ) {
            shouldFix = true;
          }
        });
      }

      // مراقبة فتح الملف الشخصي
      if (m.type === 'attributes' && m.attributeName === 'style') {
        var t = m.target;
        if (t && (t.id === 'profile_modal' || t.id === 'friends-content')) {
          if (t.style.display !== 'none') shouldFix = true;
        }
      }
    });

    if (shouldFix) {
      setTimeout(fixFriendsLayout, 60);
      setTimeout(fixFriendsLayout, 200);
    }
  });

  _obs.observe(document.body, {
    childList: true,
    subtree: true,
    attributes: true,
    attributeFilter: ['style', 'class']
  });


  // ===== 5) تطبيق الـ patch على دوال main.js =====
  function applyPatches() {
    patchShowProfileTab();

    // patch دوال الملف الشخصي
    [
      'showMemberProfile',
      'showSelfProfile',
      'openProfileModal',
      'showProfileModal'
    ].forEach(function (name) {
      var fn = window[name];
      if (typeof fn !== 'function' || fn.__friendsPatched) return;
      window[name] = function () {
        fn.apply(this, arguments);
        setTimeout(fixFriendsLayout, 100);
        setTimeout(fixFriendsLayout, 400);
      };
      window[name].__friendsPatched = true;
    });
  }

  applyPatches();
  setTimeout(applyPatches, 500);
  setTimeout(applyPatches, 1500);
  setTimeout(applyPatches, 3000);

  // مسح عام
  setTimeout(fixFriendsLayout, 800);
  setTimeout(fixFriendsLayout, 2000);

  console.log('✅ friends-profile-patch v17 (compact list) loaded');

})();

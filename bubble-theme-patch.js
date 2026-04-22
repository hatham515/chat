// bubble-theme-patch.js v4
// إصلاح التمويض (flash): تطبيق CSS ثابت فوري بدون تأخير
// لون الفقاعة الشخصي - الرسائل الجديدة فقط تأخذ اللون الجديد

(function () {
  'use strict';

  if (window.__bubbleThemePatchV4) return;
  window.__bubbleThemePatchV4 = true;

  window.bubbleThemeEnabled = true;

  // ===== القيم الافتراضية =====
  var DEFAULTS = {
    ownBg:     '#ede0d4',
    ownBorder: '#c4956a'
  };

  // ===== الألوان الجاهزة =====
  var PRESETS = [
    { name: 'بني فاتح',   bg: '#ede0d4', border: '#c4956a' },
    { name: 'أزرق',       bg: '#bfdbfe', border: '#60a5fa' },
    { name: 'أخضر',       bg: '#bbf7d0', border: '#4ade80' },
    { name: 'وردي',       bg: '#fbcfe8', border: '#f472b6' },
    { name: 'بنفسجي',    bg: '#ddd6fe', border: '#a78bfa' },
    { name: 'رمادي',     bg: '#e2e8f0', border: '#94a3b8' },
    { name: 'أبيض',      bg: '#f8fafc', border: '#cbd5e1' },
    { name: 'أصفر',      bg: '#fef08a', border: '#facc15' },
    { name: 'برتقالي',   bg: '#fed7aa', border: '#fb923c' },
    { name: 'أحمر',      bg: '#fecaca', border: '#f87171' },
    { name: 'فيروزي',    bg: '#99f6e4', border: '#2dd4bf' },
    { name: 'ذهبي',      bg: '#fef3c7', border: '#f59e0b' },
    { name: 'أسود فاتح', bg: '#6b7280', border: '#4b5563' },
    { name: 'أسود غامق', bg: '#1f2937', border: '#111827' }
  ];

  var ownTheme = Object.assign({}, DEFAULTS);
  var panelOpen = false;
  var currentPresetIdx = 0;

  // ===== تعتيم لون hex =====
  function darken(hex, amount) {
    hex = hex.replace('#', '');
    if (hex.length === 3) hex = hex[0]+hex[0]+hex[1]+hex[1]+hex[2]+hex[2];
    var r = Math.max(0, parseInt(hex.slice(0,2),16) - amount);
    var g = Math.max(0, parseInt(hex.slice(2,4),16) - amount);
    var b = Math.max(0, parseInt(hex.slice(4,6),16) - amount);
    return '#' + [r,g,b].map(function(x){ return ('0'+x.toString(16)).slice(-2); }).join('');
  }

  // ===== تطبيق ألوان الفقاعات عبر CSS — بدون تمويض =====
  // ★ هذا يعمل فوراً قبل أي render للرسائل، يمنع التمويض
  function applyBubbleCSS() {
    var styleEl = document.getElementById('bubble-theme-style-v4');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'bubble-theme-style-v4';
      (document.head || document.documentElement).appendChild(styleEl);
    }
    styleEl.textContent = [
      /* رسائل الآخرين */
      '#chat-app .msg-fullwidth-bubble {',
      '  background-color: #f5e6d3 !important;',
      '  border-color: #d4a574 !important;',
      '}',
      '#chat-app .msg-fullwidth-bubble::before {',
      '  background: #d4a574 !important;',
      '}',
      /* رسائلي */
      '#chat-app .msg-wrapper.own .msg-fullwidth-bubble {',
      '  background-color: ' + ownTheme.ownBg + ' !important;',
      '  border-color: ' + ownTheme.ownBorder + ' !important;',
      '}',
      '#chat-app .msg-wrapper.own .msg-fullwidth-bubble::before {',
      '  background: ' + ownTheme.ownBorder + ' !important;',
      '}'
    ].join('\n');
  }

  // ★ تطبيق فوري قبل أي شيء آخر — يمنع اللون الخطأ من الظهور أصلاً
  applyBubbleCSS();

  // ===== حفظ في storage =====
  function saveTheme() {
    try {
      if (window.miniappsAI && window.miniappsAI.storage) {
        window.miniappsAI.storage.setItem('myBubbleTheme_v1', JSON.stringify({
          ownTheme: ownTheme,
          presetIdx: currentPresetIdx
        }));
      }
    } catch (e) {}
  }

  // ===== تحميل من storage =====
  function loadTheme(cb) {
    try {
      if (window.miniappsAI && window.miniappsAI.storage) {
        window.miniappsAI.storage.getItem('myBubbleTheme_v1').then(function (val) {
          if (val) {
            try {
              var data = JSON.parse(val);
              if (data.ownTheme) ownTheme = Object.assign({}, DEFAULTS, data.ownTheme);
              if (typeof data.presetIdx === 'number') currentPresetIdx = data.presetIdx;
            } catch (e) {}
          }
          // ★ تطبيق الـ CSS المحفوظ فور التحميل
          applyBubbleCSS();
          if (cb) cb();
        }).catch(function () {
          applyBubbleCSS();
          if (cb) cb();
        });
      } else {
        applyBubbleCSS();
        if (cb) cb();
      }
    } catch (e) {
      applyBubbleCSS();
      if (cb) cb();
    }
  }

  // ===== CSS اللوحة =====
  function injectPanelCSS() {
    if (document.getElementById('bcp-css')) return;
    var css = document.createElement('style');
    css.id = 'bcp-css';
    css.textContent = [
      '#bcp-wrap {',
      '  position: fixed; top: 56px; left: 50%; transform: translateX(-50%) translateY(-10px);',
      '  width: 220px; max-width: 88vw; max-height: calc(100vh - 70px); overflow-y: auto;',
      '  background: #fff; border-radius: 12px;',
      '  box-shadow: 0 6px 24px rgba(0,0,0,0.16); padding: 8px 8px 6px;',
      '  z-index: 999999; direction: rtl; font-family: Cairo, Almarai, sans-serif;',
      '  opacity: 0; pointer-events: none;',
      '  transition: opacity 0.22s ease, transform 0.22s ease;',
      '}',
      '#bcp-wrap.bcp-visible {',
      '  opacity: 1; pointer-events: auto; transform: translateX(-50%) translateY(0);',
      '}',
      '.bcp-hdr {',
      '  display: flex; justify-content: space-between; align-items: center; margin-bottom: 5px;',
      '}',
      '.bcp-title {',
      '  font-size: 10px; font-weight: 900; color: #1e293b; display: flex; align-items: center; gap: 3px;',
      '}',
      '.bcp-subtitle {',
      '  font-size: 8px; color: #94a3b8; font-weight: 600;',
      '}',
      '.bcp-x {',
      '  width: 24px; height: 24px; border-radius: 50%; background: none; border: none;',
      '  color: #94a3b8; cursor: pointer; font-size: 10px;',
      '  display: flex; align-items: center; justify-content: center; transition: all 0.18s;',
      '}',
      '.bcp-x:hover { background: #fee2e2; color: #ef4444; }',
      '.bcp-grid {',
      '  display: grid; grid-template-columns: repeat(7, 1fr); gap: 3px; margin-bottom: 6px;',
      '}',
      '.bcp-prs {',
      '  display: flex; align-items: center; justify-content: center;',
      '  border-radius: 6px; border: 2px solid; padding: 0;',
      '  cursor: pointer; width: 22px; height: 22px; min-height: unset;',
      '  transition: all 0.18s;',
      '}',
      '.bcp-prs:hover { transform: scale(1.1); box-shadow: 0 2px 6px rgba(0,0,0,0.14); }',
      '.bcp-prs.bcp-sel { box-shadow: 0 0 0 2.5px #3b82f6; transform: scale(1.1); }',
      '.bcp-hr { border: none; border-top: 1px solid #f1f5f9; margin: 4px 0 5px; }',
      '.bcp-row {',
      '  display: flex; align-items: center; gap: 5px;',
      '  background: #f8fafc; border-radius: 7px; padding: 4px 6px; margin-bottom: 3px;',
      '}',
      '.bcp-lbl { font-size: 9.5px; font-weight: 700; color: #475569; }',
      '.bcp-cinput {',
      '  width: 36px; height: 26px; border: 2px solid #e2e8f0; border-radius: 6px;',
      '  cursor: pointer; padding: 2px; background: none;',
      '}',
      '.bcp-btn-apply {',
      '  padding: 4px 8px; border-radius: 7px; border: none;',
      '  background: linear-gradient(135deg, #7c3aed, #5b21b6);',
      '  color: #fff; cursor: pointer; font-family: Cairo, sans-serif;',
      '  font-weight: 800; font-size: 9px; transition: opacity 0.18s; white-space: nowrap;',
      '}',
      '.bcp-btn-apply:hover { opacity: 0.88; }',
      '.bcp-btn-reset {',
      '  width: 100%; padding: 4px; border-radius: 6px; border: 1.5px solid #e2e8f0;',
      '  background: #f8fafc; color: #64748b; cursor: pointer; font-family: Cairo, sans-serif;',
      '  font-weight: 700; font-size: 9px; transition: all 0.18s; margin-top: 3px;',
      '}',
      '.bcp-btn-reset:hover { background: #fee2e2; color: #ef4444; border-color: #fca5a5; }',
      '.bcp-hdr-btn {',
      '  display: flex; align-items: center; justify-content: center;',
      '  width: 36px; height: 36px; border-radius: 8px; cursor: pointer;',
      '  background: transparent; transition: all 0.2s; flex-shrink: 0;',
      '  color: #d4a574; font-size: 17px;',
      '}',
      '.bcp-hdr-btn:hover { background: rgba(212,165,116,0.18); color: #c4956a; }'
    ].join('\n');
    document.head.appendChild(css);
  }

  // ===== تحديث Presets في اللوحة =====
  function updatePresetsUI() {
    var grid = document.getElementById('bcp-grid');
    if (!grid) return;
    grid.querySelectorAll('.bcp-prs').forEach(function (b, i) {
      b.classList.toggle('bcp-sel', i === currentPresetIdx);
    });
  }

  // ===== بناء اللوحة =====
  function buildPanel() {
    injectPanelCSS();
    var existing = document.getElementById('bcp-wrap');
    if (existing) {
      panelOpen = !existing.classList.contains('bcp-visible');
      existing.classList.toggle('bcp-visible', panelOpen);
      if (panelOpen) updatePresetsUI();
      return;
    }

    var presetsHTML = PRESETS.map(function (p, i) {
      return '<button class="bcp-prs" data-idx="' + i + '" style="background:' + p.bg + ';border-color:' + p.border + '" title="' + p.name + '"></button>';
    }).join('');

    var panel = document.createElement('div');
    panel.id = 'bcp-wrap';
    panel.innerHTML = [
      '<div class="bcp-hdr">',
      '  <div>',
      '    <div class="bcp-title">🎨 لون فقاعتك الشخصية</div>',
      '    <div class="bcp-subtitle">يؤثر على رسائلك الجديدة فقط</div>',
      '  </div>',
      '  <button class="bcp-x" id="bcp-close-btn"><i class="fas fa-times"></i></button>',
      '</div>',
      '<div class="bcp-grid" id="bcp-grid">' + presetsHTML + '</div>',
      '<hr class="bcp-hr">',
      '<div class="bcp-row">',
      '  <span class="bcp-lbl" style="font-size:9px;">🖌️ مخصص</span>',
      '  <input type="color" class="bcp-cinput" id="bcp-mc" value="' + ownTheme.ownBg + '">',
      '  <button class="bcp-btn-apply" id="bcp-apply">✅ تطبيق</button>',
      '</div>',
      '<button class="bcp-btn-reset" id="bcp-reset">↺ إعادة التعيين</button>'
    ].join('');
    document.body.appendChild(panel);

    panel.querySelector('#bcp-close-btn').addEventListener('click', function () {
      panel.classList.remove('bcp-visible');
      panelOpen = false;
    });

    panel.querySelectorAll('.bcp-prs').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var idx = parseInt(this.dataset.idx);
        var p = PRESETS[idx];
        ownTheme.ownBg     = p.bg;
        ownTheme.ownBorder = p.border;
        currentPresetIdx = idx;
        panel.querySelectorAll('.bcp-prs').forEach(function (b) { b.classList.remove('bcp-sel'); });
        btn.classList.add('bcp-sel');
        document.getElementById('bcp-mc').value = p.bg;
        applyBubbleCSS();
        saveTheme();
        btn.style.transform = 'scale(1.12)';
        setTimeout(function(){ btn.style.transform = ''; }, 300);
      });
    });

    panel.querySelector('#bcp-apply').addEventListener('click', function () {
      var mc = document.getElementById('bcp-mc').value;
      ownTheme.ownBg     = mc;
      ownTheme.ownBorder = darken(mc, 35);
      currentPresetIdx   = -1;
      panel.querySelectorAll('.bcp-prs').forEach(function (b) { b.classList.remove('bcp-sel'); });
      applyBubbleCSS();
      saveTheme();
    });

    panel.querySelector('#bcp-reset').addEventListener('click', function () {
      ownTheme = Object.assign({}, DEFAULTS);
      currentPresetIdx = 0;
      document.getElementById('bcp-mc').value = ownTheme.ownBg;
      panel.querySelectorAll('.bcp-prs').forEach(function (b) { b.classList.remove('bcp-sel'); });
      panel.querySelector('[data-idx="0"]').classList.add('bcp-sel');
      applyBubbleCSS();
      saveTheme();
    });

    updatePresetsUI();
    setTimeout(function () {
      panel.classList.add('bcp-visible');
      panelOpen = true;
    }, 10);
  }

  // ===== إغلاق عند النقر خارج اللوحة =====
  document.addEventListener('click', function (e) {
    if (!panelOpen) return;
    var panel = document.getElementById('bcp-wrap');
    var btn   = document.getElementById('bubble-color-btn');
    if (!panel) return;
    if (!panel.contains(e.target) && btn && !btn.contains(e.target)) {
      panel.classList.remove('bcp-visible');
      panelOpen = false;
    }
  });

  // ===== إضافة زر الهيدر =====
  function addHeaderBtn() {
    if (document.getElementById('bubble-color-btn')) return;
    injectPanelCSS();
    var btn = document.createElement('div');
    btn.id = 'bubble-color-btn';
    btn.className = 'bcp-hdr-btn';
    btn.title = 'لون فقاعتك';
    btn.innerHTML = '<i class="fas fa-palette"></i>';
    btn.addEventListener('click', function (e) {
      e.stopPropagation();
      buildPanel();
    });
    var headerRight = document.querySelector('#chat_head .header-right');
    if (headerRight) {
      var notifBtn = document.getElementById('notif-btn');
      if (notifBtn && notifBtn.parentNode === headerRight) {
        headerRight.insertBefore(btn, notifBtn.nextSibling);
      } else {
        headerRight.appendChild(btn);
      }
    }
  }

  // ===== تهيئة =====
  function init() {
    loadTheme(function () {
      addHeaderBtn();
    });
  }

  var initTimer = setInterval(function () {
    if (document.getElementById('chat_head')) {
      clearInterval(initTimer);
      init();
    }
  }, 250);

  console.log('✅ bubble-theme-patch v4 - CSS فوري بدون تمويض');

})();

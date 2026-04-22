// border-color-patch.js v6
// ✅ لون خلفية بطاقات الأعضاء - شخصي للمستخدم نفسه فقط

(function () {
  'use strict';
  if (window.__borderColorPatchV6) return;
  window.__borderColorPatchV6 = true;

  var STORAGE_KEY   = 'listBorderColor_v4';
  var DEFAULT_COLOR = '#ffffff';
  var currentColor  = DEFAULT_COLOR;
  var currentIdx    = 0;
  var panelOpen     = false;

  var PRESETS = [
    { name: 'أبيض (افتراضي)', color: '#ffffff' },
    { name: 'أزرق فاتح',      color: '#eff6ff' },
    { name: 'أخضر فاتح',     color: '#f0fdf4' },
    { name: 'وردي فاتح',     color: '#fdf2f8' },
    { name: 'بنفسجي فاتح',   color: '#f5f3ff' },
    { name: 'برتقالي فاتح',  color: '#fff7ed' },
    { name: 'أحمر فاتح',     color: '#fff1f2' },
    { name: 'أصفر فاتح',     color: '#fefce8' },
    { name: 'فيروزي فاتح',   color: '#f0fdfa' },
    { name: 'ذهبي فاتح',     color: '#fffbeb' },
    { name: 'رمادي فاتح',    color: '#f8fafc' },
    { name: 'رمادي متوسط',   color: '#e2e8f0' },
    { name: 'نيلي فاتح',     color: '#eef2ff' },
    { name: 'داكن',           color: '#1e293b' }
  ];

  // ===== تطبيق اللون على بطاقة المستخدم الحالي فقط =====
  function applyCardBgNow(color) {
    [
      '#members-list .member-item-improved[data-is-me="1"]',
      '#friends-sidebar-list .member-item-improved[data-is-me="1"]',
      '#vip-members-list .member-item-improved[data-is-me="1"]',
      '#search-results-list .member-item-improved[data-is-me="1"]'
    ].forEach(function(sel) {
      document.querySelectorAll(sel).forEach(function(el) {
        var meBg = (color === '#ffffff') ? 'linear-gradient(135deg,#eff6ff,#dbeafe)' : color;
        el.style.setProperty('background', meBg, 'important');
        if (color === '#1e293b') {
          el.style.setProperty('color', '#f1f5f9', 'important');
        } else {
          el.style.removeProperty('color');
        }
      });
    });
  }

  // ===== تطبيق اللون: CSS variable + DOM مباشر + إعادة بناء القوائم =====
  function applyBorderColor(color, skipRebuild) {
    currentColor = color;

    // تصدير اللون لـ members-ui-patch
    window.__cardBgColor     = color;
    window.__cardBorderColor = color;
    window.__getBdrColor     = function() { return color; };

    // CSS على :root
    var styleEl = document.getElementById('bdr-dynamic-style');
    if (!styleEl) {
      styleEl = document.createElement('style');
      styleEl.id = 'bdr-dynamic-style';
      document.head.appendChild(styleEl);
    }
    var meBg = (color === '#ffffff') ? 'linear-gradient(135deg,#eff6ff,#dbeafe)' : color;
    styleEl.textContent = [
      ':root {',
      '  --card-bg-color: ' + color + ' !important;',
      '  --card-border-color: ' + color + ' !important;',
      '}',
      '#members-list .member-item-improved[data-is-me="1"],',
      '#friends-sidebar-list .member-item-improved[data-is-me="1"],',
      '#vip-members-list .member-item-improved[data-is-me="1"],',
      '#search-results-list .member-item-improved[data-is-me="1"] {',
      '  background: ' + meBg + ' !important;',
      '}'
    ].join('\n');

    // تطبيق فوري على الموجود
    applyCardBgNow(color);

    // تحديث المعاينة في اللوحة
    document.querySelectorAll('.bdr-preview-item').forEach(function(el) {
      el.style.background = color;
      el.style.border = '2px solid ' + (color === '#ffffff' ? '#e2e8f0' : color);
    });
    var ci = document.getElementById('bdr-custom-color');
    if (ci) ci.value = color;

    // إعادة بناء القوائم
    if (!skipRebuild) {
      setTimeout(function() {
        try { if (typeof renderMembers === 'function') renderMembers(); } catch(e) {}
        setTimeout(function() {
          try { if (typeof renderFriendsSidebar   === 'function') renderFriendsSidebar(); }   catch(e) {}
          try { if (typeof renderVipMembersSidebar === 'function') renderVipMembersSidebar(); } catch(e) {}
        }, 80);
      }, 30);
    }
  }

  // ===== حفظ اللون (شخصي فقط) =====
  function saveColor(callback) {
    var data = JSON.stringify({ color: currentColor, idx: currentIdx });
    try { localStorage.setItem(STORAGE_KEY, data); } catch(e) {}
    try {
      if (window.miniappsAI && window.miniappsAI.storage) {
        window.miniappsAI.storage.setItem(STORAGE_KEY, data)
          .then(function() { if (typeof callback === 'function') callback(true); })
          .catch(function() { if (typeof callback === 'function') callback(false); });
      } else {
        if (typeof callback === 'function') callback(false);
      }
    } catch(e) {
      if (typeof callback === 'function') callback(false);
    }
  }

  // ===== تحميل اللون الشخصي =====
  function loadColor() {
    function applyLoaded(raw) {
      if (!raw) return;
      try {
        var data = JSON.parse(raw);
        if (data && data.color) {
          currentColor = data.color;
          currentIdx   = typeof data.idx === 'number' ? data.idx : 0;
          applyBorderColor(currentColor, false);
        }
      } catch(e) {}
    }

    try {
      if (window.miniappsAI && window.miniappsAI.storage) {
        window.miniappsAI.storage.getItem(STORAGE_KEY)
          .then(function(val) {
            if (val) { applyLoaded(val); return; }
            var local = null;
            try { local = localStorage.getItem(STORAGE_KEY); } catch(e2) {}
            applyLoaded(local);
          })
          .catch(function() {
            var local = null;
            try { local = localStorage.getItem(STORAGE_KEY); } catch(e2) {}
            applyLoaded(local);
          });
      } else {
        var local = null;
        try { local = localStorage.getItem(STORAGE_KEY); } catch(e2) {}
        applyLoaded(local);
      }
    } catch(e) {}
  }

  // ===== CSS الثابت للوحة =====
  function injectCSS() {
    if (document.getElementById('bdr-patch-css')) return;
    var s = document.createElement('style');
    s.id = 'bdr-patch-css';
    s.textContent = [
      '#bdr-wrap {',
      '  position: fixed; top: 60px; left: 50%;',
      '  transform: translateX(-50%) translateY(-8px);',
      '  width: 230px; max-width: 92vw;',
      '  max-height: calc(100vh - 80px); overflow-y: auto;',
      '  background: #fff; border-radius: 14px;',
      '  box-shadow: 0 8px 30px rgba(0,0,0,0.18);',
      '  padding: 10px 10px 12px; z-index: 999999;',
      '  direction: rtl; font-family: Cairo, Almarai, sans-serif;',
      '  opacity: 0; pointer-events: none;',
      '  transition: opacity 0.22s ease, transform 0.22s ease;',
      '}',
      '#bdr-wrap.bdr-visible {',
      '  opacity: 1; pointer-events: auto;',
      '  transform: translateX(-50%) translateY(0);',
      '}',
      '.bdr-hdr { display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; }',
      '.bdr-title { font-size:11px; font-weight:900; color:#1e293b; }',
      '.bdr-x { width:24px; height:24px; border-radius:50%; background:none; border:none; color:#94a3b8; cursor:pointer; font-size:11px; display:flex; align-items:center; justify-content:center; transition:all 0.18s; }',
      '.bdr-x:hover { background:#fee2e2; color:#ef4444; }',
      '.bdr-preview { display:flex; gap:3px; margin-bottom:9px; }',
      '.bdr-preview-item { flex:1; height:30px; border-radius:8px; border:2px solid #e2e8f0; display:flex; align-items:center; justify-content:center; font-size:8px; color:#64748b; transition:all 0.25s; font-family:Cairo,sans-serif; }',
      '.bdr-grid { display:grid; grid-template-columns:repeat(7,1fr); gap:4px; margin-bottom:9px; }',
      '.bdr-btn { width:24px; height:24px; border-radius:7px; border:2.5px solid rgba(0,0,0,0.08); cursor:pointer; transition:all 0.18s; padding:0; }',
      '.bdr-btn:hover { transform:scale(1.15); box-shadow:0 2px 8px rgba(0,0,0,0.18); }',
      '.bdr-btn.bdr-sel { box-shadow:0 0 0 3px #3b82f6; transform:scale(1.12); }',
      '.bdr-hr { border:none; border-top:1px solid #f1f5f9; margin:6px 0; }',
      '.bdr-row { display:flex; align-items:center; gap:7px; background:#f8fafc; border-radius:9px; padding:6px 8px; margin-bottom:5px; }',
      '.bdr-lbl { font-size:10px; font-weight:700; color:#475569; flex:1; }',
      '.bdr-cinput { width:36px; height:26px; border:2px solid #e2e8f0; border-radius:7px; cursor:pointer; padding:2px; background:none; }',
      '.bdr-apply { padding:5px 9px; border-radius:8px; border:none; background:linear-gradient(135deg,#3b82f6,#2563eb); color:#fff; cursor:pointer; font-family:Cairo,sans-serif; font-weight:800; font-size:10px; transition:opacity 0.18s; }',
      '.bdr-apply:hover { opacity:0.88; }',
      '.bdr-reset { width:100%; padding:6px; border-radius:8px; border:1.5px solid #e2e8f0; background:#f8fafc; color:#64748b; cursor:pointer; font-family:Cairo,sans-serif; font-weight:700; font-size:10px; transition:all 0.18s; margin-top:2px; }',
      '.bdr-reset:hover { background:#fee2e2; color:#ef4444; border-color:#fca5a5; }',
      '.bdr-saved-tag { display:inline-block; font-size:8px; font-weight:900; color:#22c55e; margin-right:4px; opacity:0; transition:opacity 0.3s; }',
      '.bdr-saved-tag.show { opacity:1; }',
      '#border-color-btn { display:flex; align-items:center; justify-content:center; width:36px; height:36px; border-radius:8px; cursor:pointer; background:transparent; transition:all 0.2s; flex-shrink:0; color:#64748b; font-size:16px; border:none; }',
      '#border-color-btn:hover { background:rgba(100,116,139,0.12); color:#1e293b; }'
    ].join('\n');
    document.head.appendChild(s);
  }

  // ===== بناء اللوحة =====
  function buildPanel() {
    injectCSS();
    var existing = document.getElementById('bdr-wrap');
    if (existing) {
      panelOpen = !existing.classList.contains('bdr-visible');
      existing.classList.toggle('bdr-visible', panelOpen);
      if (panelOpen) {
        existing.querySelectorAll('.bdr-btn').forEach(function(b, i) {
          b.classList.toggle('bdr-sel', i === currentIdx);
        });
        var ci2 = existing.querySelector('#bdr-custom-color');
        if (ci2) ci2.value = currentColor;
        existing.querySelectorAll('.bdr-preview-item').forEach(function(el) {
          el.style.background = currentColor;
          el.style.border = '2px solid ' + (currentColor === '#ffffff' ? '#e2e8f0' : currentColor);
        });
      }
      return;
    }

    var presetsHTML = PRESETS.map(function(p, i) {
      var sel = (i === currentIdx) ? ' bdr-sel' : '';
      return '<button class="bdr-btn' + sel + '" data-idx="' + i + '" ' +
             'style="background:' + p.color + ';border-color:rgba(0,0,0,0.08);" ' +
             'title="' + p.name + '"></button>';
    }).join('');

    var previewBorder = currentColor === '#ffffff' ? '#e2e8f0' : currentColor;

    var panel = document.createElement('div');
    panel.id = 'bdr-wrap';
    panel.innerHTML =
      '<div class="bdr-hdr">' +
        '<div class="bdr-title">🎨 خلفية بطاقات الأعضاء</div>' +
        '<button class="bdr-x" id="bdr-close-btn"><i class="fas fa-times"></i></button>' +
      '</div>' +
      '<div class="bdr-preview" style="margin-top:6px;">' +
        '<div class="bdr-preview-item" style="background:' + currentColor + ';border-color:' + previewBorder + ';">أعضاء</div>' +
        '<div class="bdr-preview-item" style="background:' + currentColor + ';border-color:' + previewBorder + ';">أصدقاء</div>' +
        '<div class="bdr-preview-item" style="background:' + currentColor + ';border-color:' + previewBorder + ';">إدارة</div>' +
        '<div class="bdr-preview-item" style="background:' + currentColor + ';border-color:' + previewBorder + ';">بحث</div>' +
      '</div>' +
      '<div class="bdr-grid" id="bdr-grid">' + presetsHTML + '</div>' +
      '<hr class="bdr-hr">' +
      '<div class="bdr-row">' +
        '<span class="bdr-lbl">🖌️ لون مخصص</span>' +
        '<input type="color" class="bdr-cinput" id="bdr-custom-color" value="' + currentColor + '">' +
        '<button class="bdr-apply" id="bdr-apply-btn">✅ تطبيق</button>' +
      '</div>' +
      '<div style="display:flex;align-items:center;margin-top:2px;">' +
        '<button class="bdr-reset" id="bdr-reset-btn" style="flex:1;">↺ إعادة التعيين</button>' +
        '<span class="bdr-saved-tag" id="bdr-saved-tag">✅ محفوظ!</span>' +
      '</div>';

    document.body.appendChild(panel);

    panel.querySelector('#bdr-close-btn').addEventListener('click', function() {
      panel.classList.remove('bdr-visible');
      panelOpen = false;
    });

    panel.querySelectorAll('.bdr-btn').forEach(function(btn) {
      btn.addEventListener('click', function() {
        var idx = parseInt(this.dataset.idx);
        var p   = PRESETS[idx];
        currentIdx = idx;
        applyBorderColor(p.color, false);
        panel.querySelectorAll('.bdr-btn').forEach(function(b) { b.classList.remove('bdr-sel'); });
        btn.classList.add('bdr-sel');
        saveColor(function() { showSavedTag(); });
        btn.style.transform = 'scale(1.2)';
        setTimeout(function() { btn.style.transform = ''; }, 300);
      });
    });

    panel.querySelector('#bdr-apply-btn').addEventListener('click', function() {
      var val = document.getElementById('bdr-custom-color').value;
      currentIdx = -1;
      applyBorderColor(val, false);
      panel.querySelectorAll('.bdr-btn').forEach(function(b) { b.classList.remove('bdr-sel'); });
      saveColor(function() { showSavedTag(); });
    });

    panel.querySelector('#bdr-reset-btn').addEventListener('click', function() {
      currentColor = DEFAULT_COLOR;
      currentIdx   = 0;
      applyBorderColor(DEFAULT_COLOR, false);
      panel.querySelectorAll('.bdr-btn').forEach(function(b) { b.classList.remove('bdr-sel'); });
      var first = panel.querySelector('[data-idx="0"]');
      if (first) first.classList.add('bdr-sel');
      saveColor(function() { showSavedTag(); });
    });

    setTimeout(function() {
      panel.classList.add('bdr-visible');
      panelOpen = true;
    }, 10);
  }

  function showSavedTag() {
    var tag = document.getElementById('bdr-saved-tag');
    if (!tag) return;
    tag.classList.add('show');
    setTimeout(function() { tag.classList.remove('show'); }, 1500);
  }

  // ===== إغلاق عند النقر خارج اللوحة =====
  document.addEventListener('click', function(e) {
    if (!panelOpen) return;
    var panel = document.getElementById('bdr-wrap');
    var btn   = document.getElementById('border-color-btn');
    if (!panel) return;
    if (!panel.contains(e.target) && btn && !btn.contains(e.target)) {
      panel.classList.remove('bdr-visible');
      panelOpen = false;
    }
  });

  // ===== Hook: بعد كل إعادة بناء للقوائم أعد تطبيق اللون =====
  function hookRenderFunctions() {
    function wrapFn(name) {
      var orig = window[name];
      if (!orig || orig.__bgHooked) return;
      window[name] = function() {
        var result = orig.apply(this, arguments);
        if (currentColor !== DEFAULT_COLOR) {
          setTimeout(function() { applyCardBgNow(currentColor); }, 60);
        }
        return result;
      };
      window[name].__bgHooked = true;
    }
    ['renderMembers', 'renderVipMembersSidebar', 'renderFriendsSidebar'].forEach(function(n) {
      if (window[n]) wrapFn(n);
    });
  }

  // ===== MutationObserver على القوائم الأربع =====
  function watchLists() {
    var listIds = ['members-list', 'friends-sidebar-list', 'vip-members-list', 'search-results-list'];
    listIds.forEach(function(id) {
      var el = document.getElementById(id);
      if (!el || el.__bgObserver) return;
      var obs = new MutationObserver(function() {
        if (currentColor !== DEFAULT_COLOR) {
          setTimeout(function() { applyCardBgNow(currentColor); }, 30);
        }
      });
      obs.observe(el, { childList: true, subtree: false });
      el.__bgObserver = true;
    });
  }

  // ===== إضافة الزر في الهيدر =====
  function addHeaderBtn() {
    if (document.getElementById('border-color-btn')) return;
    injectCSS();

    var btn = document.createElement('button');
    btn.id        = 'border-color-btn';
    btn.title     = 'خلفية بطاقات الأعضاء';
    btn.innerHTML = '<i class="fas fa-fill-drip"></i>';
    btn.addEventListener('click', function(e) {
      e.stopPropagation();
      buildPanel();
    });

    var headerRight = document.querySelector('#chat_head .header-right');
    if (!headerRight) return;

    var bubbleBtn = document.getElementById('bubble-color-btn');
    if (bubbleBtn && bubbleBtn.parentNode === headerRight) {
      headerRight.insertBefore(btn, bubbleBtn.nextSibling);
    } else {
      var notifBtn = document.getElementById('notif-btn');
      if (notifBtn && notifBtn.parentNode === headerRight) {
        headerRight.insertBefore(btn, notifBtn.nextSibling);
      } else {
        headerRight.appendChild(btn);
      }
    }
    console.log('✅ border-color-btn v6: تم إضافة الزر');
  }

  // ===== تهيئة =====
  function init() {
    loadColor();

    // إضافة الزر
    var tries = 0;
    var timer = setInterval(function() {
      tries++;
      var headerRight = document.querySelector('#chat_head .header-right');
      if (headerRight) {
        clearInterval(timer);
        addHeaderBtn();
      }
      if (tries > 100) clearInterval(timer);
    }, 200);

    // hook دوال الرندر
    [500, 1500, 3000].forEach(function(t) {
      setTimeout(hookRenderFunctions, t);
    });

    // مراقبة القوائم
    [800, 2000, 4000].forEach(function(t) {
      setTimeout(watchLists, t);
    });

    // إعادة تطبيق بعد اكتمال الشات
    setTimeout(function() {
      if (currentColor !== DEFAULT_COLOR) applyBorderColor(currentColor, true);
    }, 3500);
  }

  // ===== مراقبة الهيدر لإعادة الزر إن اختفى =====
  var _btnObserver = new MutationObserver(function() {
    if (!document.getElementById('border-color-btn')) {
      var headerRight = document.querySelector('#chat_head .header-right');
      if (headerRight) addHeaderBtn();
    }
  });
  function watchHeader() {
    var head = document.getElementById('chat_head');
    if (head) {
      _btnObserver.observe(head, { childList: true, subtree: true });
    } else {
      setTimeout(watchHeader, 500);
    }
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function() {
      setTimeout(init, 500);
      setTimeout(watchHeader, 800);
    });
  } else {
    setTimeout(init, 500);
    setTimeout(watchHeader, 800);
  }

  window.addEventListener('load', function() {
    setTimeout(function() {
      hookRenderFunctions();
      watchLists();
    }, 1500);
    setTimeout(function() {
      if (currentColor !== DEFAULT_COLOR) applyBorderColor(currentColor, true);
    }, 3500);
  });

  // API عامة
  window.__reapplyCardBgColor = function() {
    if (currentColor !== DEFAULT_COLOR) {
      setTimeout(function() { applyCardBgNow(currentColor); }, 100);
    }
  };

  console.log('✅ border-color-patch v6: خلفية بطاقات الأعضاء - شخصي فقط');

})();

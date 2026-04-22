// name-style-cleanup-patch.js v8 — الحل النهائي
// applyFontToEl تلمس الخط فقط — لا تلمس color أبداً
// هذا يمنع تعارض اللمعة (color:transparent) مع أي override
(function () {
  if (window.__nameStyleCleanupPatchV8) return;
  window.__nameStyleCleanupPatchV8 = true;
  // إبطال النسخ القديمة
  window.__nameStyleCleanupPatchV7 = true;

  var OFFICIAL_DEFAULT_FONT = 'Cairo';
  var SYMBOL_TAIL = ', "Noto Sans Symbols 2", "Noto Sans Symbols", "Segoe UI Symbol", "Apple Symbols", "DejaVu Sans", sans-serif';

  function buildFontStack(font) {
    if (!font || font === 'inherit' || font === 'initial') {
      return '"' + OFFICIAL_DEFAULT_FONT + '", Cairo, Almarai' + SYMBOL_TAIL;
    }
    if (font.indexOf('Noto Sans Symbols 2') !== -1) return font;
    var base = font.replace(/,?\s*sans-serif\s*$/i, '').trim();
    return base + SYMBOL_TAIL;
  }

  function t(key, fallback) {
    try {
      if (window.miniappI18n && typeof window.miniappI18n.t === 'function') {
        var tr = window.miniappI18n.t(key);
        if (tr && tr !== key) return tr;
      }
    } catch (e) {}
    return fallback;
  }

  function safeEscape(val) {
    return String(val || '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  }

  function isHexColor(v) {
    return /^#[0-9a-fA-F]{6}$/.test(String(v || ''));
  }

  function resolveNameWeight(font) {
    try { if (typeof getFontWeight === 'function') return getFontWeight(font); } catch (e) {}
    return 700;
  }

  // ★★★ applyFontToEl — يلمس الخط فقط، لا يلمس color أبداً ★★★
  function applyFontToEl(el, font, weight) {
    if (!el) return;
    var fontStack = font
      ? '"' + font + '", "' + OFFICIAL_DEFAULT_FONT + '", Cairo, Almarai' + SYMBOL_TAIL
      : '"' + OFFICIAL_DEFAULT_FONT + '", Cairo, Almarai' + SYMBOL_TAIL;

    el.style.setProperty('font-family', fontStack, 'important');
    el.style.setProperty('font-weight', String(weight || resolveNameWeight(font)), 'important');
    // تأكيد الظهور فقط إذا كان مخفياً — لا نلمس color أبداً
    var vis = el.style.visibility;
    var opa = el.style.opacity;
    if (vis === 'hidden' || vis === 'collapse') el.style.setProperty('visibility', 'visible', 'important');
    if (opa === '0') el.style.setProperty('opacity', '1', 'important');
  }

  // مسح الظل فقط
  function clearShadow(el) {
    if (!el) return;
    [el].concat(Array.from(el.querySelectorAll ? el.querySelectorAll('.name-effect-text') : [])).forEach(function (node) {
      if (!node || !node.style) return;
      node.style.textShadow = 'none';
      node.style.webkitTextStroke = '';
      node.style.paintOrder = '';
      if (node.dataset) {
        delete node.dataset.nameShadowColor;
        delete node.dataset.nameShadowStyle;
        delete node.dataset.nameShadowStrength;
        delete node.dataset.nameShadowThickness;
      }
    });
  }

  // تطبيق تأثير الاسم
  function applyNameEffectClean(el, member, color, font, fontWeight) {
    if (!el) return;

    var resolvedFont   = font   || (member && member.nameFont)  || '';
    var resolvedWeight = fontWeight || resolveNameWeight(resolvedFont);
    var resolvedSparkle = (member && member.nameSparkle) || 'none';
    var resolvedColor  = color  || (member && (member.nameColor || member.color)) || '';

    // 1. طبّق اللمعة أولاً — هي التي تتولى الألوان
    if (typeof applySparkleToElement === 'function') {
      try {
        applySparkleToElement(el, resolvedSparkle, resolvedColor, resolvedFont, resolvedWeight);
      } catch (e) {}
    } else if (resolvedColor) {
      // لا لمعة: ضع اللون فقط إذا لم تكن هناك لمعة
      el.style.setProperty('color', resolvedColor, 'important');
    }

    // 2. بعد اللمعة — أعِد الخط فقط (لا تلمس color)
    applyFontToEl(el, resolvedFont, resolvedWeight);

    // 3. مسح الظل
    clearShadow(el);

    // 4. أبناء عنصر اللمعة — الخط فقط
    try {
      el.querySelectorAll('.name-effect-text, .glitter-text, span').forEach(function (child) {
        if (child.style) {
          child.style.setProperty('font-family', el.style.fontFamily, 'important');
          child.style.setProperty('font-weight', el.style.fontWeight, 'important');
        }
      });
    } catch (e) {}
  }

  window.applySavedNameEffect = applyNameEffectClean;
  try { applySavedNameEffect = applyNameEffectClean; } catch (e) {}

  // stubs للظل
  window.applyNameShadowEffect  = function () {};
  window.clearNameShadowEffect  = function () {};
  window.removeNameShadowFromElement = function () {};
  try { applyNameShadowEffect = function () {}; } catch (e) {}
  try { clearNameShadowEffect = function () {}; } catch (e) {}
  try { removeNameShadowFromElement = function () {}; } catch (e) {}

  // اعتراض applyNameBaseStyle
  function patchApplyNameBaseStyle() {
    if (typeof window.applyNameBaseStyle !== 'function') return false;
    if (window.applyNameBaseStyle.__v8Patched) return true;
    var _orig = window.applyNameBaseStyle;
    window.applyNameBaseStyle = function (el, color, font, weight) {
      try { _orig.apply(this, arguments); } catch (e) {}
      applyFontToEl(el, font, weight);
    };
    window.applyNameBaseStyle.__v8Patched = true;
    try { applyNameBaseStyle = window.applyNameBaseStyle; } catch (e) {}
    return true;
  }

  // اعتراض applySparkleToElement — بعدها أعِد الخط فقط لا اللون
  function patchApplySparkleToElement() {
    if (typeof window.applySparkleToElement !== 'function') return false;
    if (window.applySparkleToElement.__v8Patched) return true;
    var _orig = window.applySparkleToElement;
    window.applySparkleToElement = function (el, sparkle, color, font, weight) {
      try { _orig.apply(this, arguments); } catch (e) {}
      // أعِد الخط فقط — لا color
      applyFontToEl(el, font, weight);
      try {
        if (el) el.querySelectorAll('.name-effect-text, .glitter-text, span').forEach(function (child) {
          if (child.style) {
            child.style.setProperty('font-family', el.style.fontFamily, 'important');
            child.style.setProperty('font-weight', el.style.fontWeight, 'important');
          }
        });
      } catch (e) {}
    };
    window.applySparkleToElement.__v8Patched = true;
    try { applySparkleToElement = window.applySparkleToElement; } catch (e) {}
    return true;
  }

  // اعتراض applyFontToAllMessages
  function patchApplyFontToAllMessages() {
    if (typeof window.applyFontToAllMessages !== 'function') return false;
    if (window.applyFontToAllMessages.__v8Patched) return true;
    var _orig = window.applyFontToAllMessages;
    window.applyFontToAllMessages = function () {
      try { _orig.apply(this, arguments); } catch (e) {}
      setTimeout(function () {
        document.querySelectorAll(
          '#messages-container .username, #messages-container .glitter-text, #messages-container .name-effect-text'
        ).forEach(function (el) {
          var ff = el.style.fontFamily || '';
          if (ff && ff.indexOf('Noto Sans Symbols 2') === -1) {
            el.style.setProperty('font-family', buildFontStack(ff), 'important');
          }
        });
      }, 30);
    };
    window.applyFontToAllMessages.__v8Patched = true;
    try { applyFontToAllMessages = window.applyFontToAllMessages; } catch (e) {}
    return true;
  }

  var _patchInterval = setInterval(function () {
    var d1 = patchApplyNameBaseStyle();
    var d2 = patchApplySparkleToElement();
    var d3 = patchApplyFontToAllMessages();
    if (d1 && d2 && d3) {
      clearInterval(_patchInterval);
      console.log('✅ name-style-cleanup-patch v8: جاهز — لا يلمس color أبداً');
    }
  }, 100);
  setTimeout(function () { clearInterval(_patchInterval); }, 15000);

  // تحديث أسماء المستخدم الحالي
  function syncCurrentUserNames() {
    try {
      if (typeof currentUser === 'undefined' || !currentUser) return;
    } catch (e) { return; }
    var cu = currentUser;
    if (typeof applyFontToAllMessages === 'function') {
      try {
        applyFontToAllMessages(
          cu.id,
          cu.nameFont || '',
          cu.nameColor || cu.color || '#2563eb',
          cu.nameFontWeight || resolveNameWeight(cu.nameFont || ''),
          cu.nameSparkle || 'none'
        );
      } catch (e) {}
    }
  }

  // نافذة تخصيص الاسم
  function openNameColorModalClean() {
    var old = document.getElementById('namecolor-custom-overlay');
    if (old) old.remove();

    var cu = (function () {
      try { if (typeof currentUser !== 'undefined' && currentUser) return currentUser; } catch (e) {}
      return null;
    })();

    var defaultColor  = cu ? (cu.color || '#2563eb') : '#2563eb';
    var selColor      = cu ? (cu.nameColor || cu.color || '#2563eb') : '#2563eb';
    var selFont       = cu ? (cu.nameFont || '') : '';
    var selSparkle    = cu ? (cu.nameSparkle || 'none') : 'none';
    var previewName   = cu && cu.name ? cu.name : 'اسمك';
    var activeTab     = 'color';

    var _defaultFonts = [
      { name: 'Noto Naskh Arabic', label: 'نسخ عربي ★' },
      { name: 'Cairo',             label: 'القاهرة' },
      { name: 'Tajawal',           label: 'تجوال' },
      { name: 'Almarai',           label: 'الماراي' },
      { name: 'Changa',            label: 'چانجا' },
      { name: 'Amiri',             label: 'أميري' },
      { name: 'Markazi Text',      label: 'مركزي' },
      { name: 'Scheherazade New',  label: 'شهرزاد' },
      { name: 'Reem Kufi',         label: 'ريم كوفي' },
      { name: 'Kufam',             label: 'كوفام' },
      { name: 'Lalezar',           label: 'لالزار' },
      { name: 'El Messiri',        label: 'المسيري' },
      { name: 'Mada',              label: 'مدى' },
      { name: 'Harmattan',         label: 'هرمتان' },
      { name: 'Katibeh',           label: 'كاتبة' },
      { name: 'Mirza',             label: 'ميرزا' },
      { name: 'Lateef',            label: 'لطيف' },
      { name: 'Baloo Bhaijaan 2',  label: 'بالو' },
      { name: 'Lemonada',          label: 'ليمونادة' },
      { name: 'Aref Ruqaa',        label: 'عارف رقعة' },
      { name: 'Rakkas',            label: 'رقّاص' },
      { name: 'Jomhuria',          label: 'جمهورية' },
      { name: 'Reem Kufi Ink',     label: 'ريم كوفي ink' },
      { name: 'Cinzel',            label: 'سينزل' },
      { name: 'Orbitron',          label: 'أوربيترون' },
      { name: 'Pacifico',          label: 'باسيفيكو' },
      { name: 'Lobster',           label: 'لوبستر' },
      { name: 'Bebas Neue',        label: 'بيباس' },
      { name: 'Permanent Marker',  label: 'ماركر' },
      { name: 'Press Start 2P',    label: 'بكسل' }
    ];

    var fonts = (Array.isArray(window.USERNAME_FONT_OPTIONS) && window.USERNAME_FONT_OPTIONS.length > 0)
      ? window.USERNAME_FONT_OPTIONS
      : _defaultFonts;

    var overlay = document.createElement('div');
    overlay.id = 'namecolor-custom-overlay';
    overlay.style.cssText = 'position:fixed;inset:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(15,23,42,0.62);padding:16px;';

    var box = document.createElement('div');
    box.style.cssText = 'background:#fff;border:1px solid #e5e7eb;border-radius:22px;overflow:hidden;width:100%;max-width:380px;max-height:calc(100dvh - 32px);box-shadow:0 24px 64px rgba(15,23,42,0.3);display:flex;flex-direction:column;';

    var head = document.createElement('div');
    head.style.cssText = 'padding:16px 16px 0;background:#fff;flex-shrink:0;';

    var previewCard = document.createElement('div');
    previewCard.style.cssText = 'display:flex;align-items:center;gap:12px;background:linear-gradient(135deg,#0f172a,#1f2937);border-radius:18px;padding:14px 16px;margin-bottom:14px;';

    var previewIcon = document.createElement('div');
    previewIcon.style.cssText = 'width:46px;height:46px;border-radius:14px;background:rgba(255,255,255,0.08);display:flex;align-items:center;justify-content:center;color:#f8fafc;font-size:20px;flex-shrink:0;';
    previewIcon.innerHTML = '<i class="fas fa-user-edit"></i>';

    var previewTextWrap = document.createElement('div');
    previewTextWrap.style.cssText = 'flex:1;min-width:0;';

    var titleEl = document.createElement('div');
    titleEl.style.cssText = 'font-size:11px;font-weight:700;color:rgba(255,255,255,0.6);margin-bottom:4px;';
    titleEl.textContent = t('profile.nameStyle.title', 'لون إسم المستخدم');

    var previewEl = document.createElement('div');
    previewEl.id = 'nc-name-preview';
    previewEl.style.cssText = 'font-size:22px;font-weight:900;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;';
    previewEl.textContent = previewName;

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.style.cssText = 'width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.12);color:#f8fafc;font-size:14px;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;';
    closeBtn.innerHTML = '<i class="fas fa-times"></i>';

    previewTextWrap.appendChild(titleEl);
    previewTextWrap.appendChild(previewEl);
    previewCard.appendChild(previewIcon);
    previewCard.appendChild(previewTextWrap);
    previewCard.appendChild(closeBtn);
    head.appendChild(previewCard);

    var tabsBar = document.createElement('div');
    tabsBar.style.cssText = 'display:grid;grid-template-columns:repeat(3,1fr);gap:8px;margin-bottom:14px;';

    var tabButtons = {};
    var panels = {};

    function setTabState(btn, active) {
      btn.style.background = active ? '#111827' : '#374151';
      btn.style.color = '#fff';
      btn.style.fontWeight = active ? '800' : '700';
      btn.style.boxShadow = active ? '0 4px 12px rgba(15,23,42,0.22)' : 'none';
      btn.style.opacity = active ? '1' : '0.92';
    }

    function switchTab(tab) {
      activeTab = tab;
      Object.keys(tabButtons).forEach(function (k) { setTabState(tabButtons[k], k === tab); });
      Object.keys(panels).forEach(function (k) { panels[k].style.display = k === tab ? 'block' : 'none'; });
    }

    [
      { key: 'color',   icon: 'fa-palette', label: t('profile.nameStyle.tabs.color',   'اللون') },
      { key: 'font',    icon: 'fa-font',    label: t('profile.nameStyle.tabs.font',    'الخط') },
      { key: 'sparkle', icon: 'fa-star',    label: t('profile.nameStyle.tabs.sparkle', 'لمعات') }
    ].forEach(function (tab) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.style.cssText = 'padding:9px 6px;border-radius:12px;border:none;font-family:Almarai,sans-serif;font-size:12px;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px;';
      btn.innerHTML = '<i class="fas ' + tab.icon + '"></i><span>' + tab.label + '</span>';
      btn.addEventListener('click', function () { switchTab(tab.key); });
      tabButtons[tab.key] = btn;
      tabsBar.appendChild(btn);
    });
    head.appendChild(tabsBar);

    var body = document.createElement('div');
    body.style.cssText = 'flex:1 1 auto;min-height:0;overflow-y:auto;padding:0 16px 6px;';

    function hintCard(text) {
      var h = document.createElement('div');
      h.style.cssText = 'font-size:12px;color:#64748b;background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:10px 12px;margin-bottom:12px;line-height:1.7;';
      h.textContent = text;
      return h;
    }

    function refreshPreview() {
      previewEl.textContent = previewName;
      previewEl.style.cssText = 'font-size:22px;font-weight:900;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;';

      var fw = resolveNameWeight(selFont);
      var fontStack = selFont
        ? '"' + selFont + '", "' + OFFICIAL_DEFAULT_FONT + '", Cairo, Almarai, sans-serif'
        : '"' + OFFICIAL_DEFAULT_FONT + '", Cairo, Almarai, sans-serif';

      previewEl.style.setProperty('font-family', fontStack, 'important');
      previewEl.style.setProperty('font-weight', String(fw), 'important');

      if (selSparkle && selSparkle !== 'none' && typeof applySparkleToElement === 'function') {
        try { applySparkleToElement(previewEl, selSparkle, selColor, selFont, fw); } catch (e) {}
        previewEl.style.setProperty('font-family', fontStack, 'important');
        previewEl.style.setProperty('font-weight', String(fw), 'important');
        try {
          previewEl.querySelectorAll('.name-effect-text, .glitter-text, span').forEach(function (c) {
            c.style.setProperty('font-family', fontStack, 'important');
            c.style.setProperty('font-weight', String(fw), 'important');
            c.style.setProperty('color', selColor, 'important');
          });
        } catch (e) {}
      } else {
        previewEl.style.setProperty('color', selColor, 'important');
      }
      clearShadow(previewEl);
    }

    // تبويب اللون
    var colorPanel = document.createElement('div');
    colorPanel.style.cssText = 'display:block;';
    panels.color = colorPanel;
    colorPanel.appendChild(hintCard(t('profile.nameStyle.colorHint', 'اختر لون الاسم أو استخدم اللون المخصص.')));

    var colorGrid = document.createElement('div');
    colorGrid.style.cssText = 'display:grid;grid-template-columns:repeat(8,1fr);gap:6px;margin-bottom:12px;';
    colorPanel.appendChild(colorGrid);

    var colorRow = document.createElement('div');
    colorRow.style.cssText = 'display:flex;align-items:center;gap:10px;margin-bottom:12px;';

    var colorPicker = document.createElement('input');
    colorPicker.type = 'color';
    colorPicker.value = isHexColor(selColor) ? selColor : '#2563eb';
    colorPicker.style.cssText = 'width:48px;height:44px;border:none;border-radius:12px;padding:2px;background:transparent;cursor:pointer;flex-shrink:0;';

    var colorValue = document.createElement('div');
    colorValue.style.cssText = 'flex:1;padding:10px 14px;background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:12px;font-size:14px;font-weight:700;color:#1e293b;font-family:monospace;';
    colorValue.textContent = String(selColor || defaultColor).toUpperCase();

    var COLOR_PALETTE = [
      '#ef4444','#f97316','#f59e0b','#eab308',
      '#22c55e','#10b981','#06b6d4','#3b82f6',
      '#6366f1','#8b5cf6','#a855f7','#ec4899',
      '#f43f5e','#0ea5e9','#14b8a6','#84cc16',
      '#e11d48','#7c3aed','#0891b2','#059669',
      '#dc2626','#d97706','#16a34a','#1d4ed8',
      '#ffffff','#e2e8f0','#94a3b8','#475569',
      '#1e293b','#0f172a','#000000','#334155'
    ];

    function renderColorGrid() {
      colorGrid.innerHTML = '';
      COLOR_PALETTE.forEach(function (color) {
        var isLight = color === '#ffffff' || color === '#e2e8f0' || color === '#f8fafc';
        var isSel = color.toLowerCase() === String(selColor || '').toLowerCase();
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.style.cssText = 'width:100%;aspect-ratio:1;border-radius:10px;background:' + color + ';border:' + (isSel ? '3px solid #111827' : '2px solid rgba(15,23,42,0.08)') + ';cursor:pointer;display:flex;align-items:center;justify-content:center;';
        if (isSel) btn.innerHTML = '<i class="fas fa-check" style="color:' + (isLight ? '#111827' : '#ffffff') + ';font-size:10px;"></i>';
        btn.addEventListener('click', function () {
          selColor = color;
          colorPicker.value = isHexColor(color) ? color : '#2563eb';
          colorValue.textContent = color.toUpperCase();
          renderColorGrid();
          refreshPreview();
        });
        colorGrid.appendChild(btn);
      });
    }

    colorPicker.addEventListener('input', function () {
      selColor = this.value;
      colorValue.textContent = this.value.toUpperCase();
      renderColorGrid();
      refreshPreview();
    });

    colorRow.appendChild(colorPicker);
    colorRow.appendChild(colorValue);
    colorPanel.appendChild(colorRow);
    renderColorGrid();

    // تبويب الخط
    var fontPanel = document.createElement('div');
    fontPanel.style.cssText = 'display:none;';
    panels.font = fontPanel;
    fontPanel.appendChild(hintCard(t('profile.nameStyle.fontHint', 'اختر الخط الذي تحبه لاسمك.')));

    var fontList = document.createElement('div');
    fontList.style.cssText = 'display:flex;flex-direction:column;border:1px solid #f1f5f9;border-radius:14px;overflow:hidden;';
    fontPanel.appendChild(fontList);

    function renderFontList() {
      var fList = (Array.isArray(window.USERNAME_FONT_OPTIONS) && window.USERNAME_FONT_OPTIONS.length > 0)
        ? window.USERNAME_FONT_OPTIONS : _defaultFonts;
      fontList.innerHTML = '';

      var defBtn = document.createElement('button');
      defBtn.type = 'button';
      var isDefSel = !selFont || selFont === OFFICIAL_DEFAULT_FONT;
      defBtn.style.cssText = 'width:100%;padding:10px 12px;border:none;border-bottom:1px solid #f1f5f9;background:' + (isDefSel ? '#eff6ff' : '#fff') + ';cursor:pointer;text-align:right;display:flex;align-items:center;gap:10px;';
      defBtn.innerHTML =
        '<span style="font-size:13px;font-weight:700;color:' + (isDefSel ? '#2563eb' : '#1e293b') + ';flex:1;font-family:\'Noto Naskh Arabic\',Cairo,sans-serif;">نسخ عربي (الافتراضي)</span>' +
        '<span style="font-size:15px;color:' + (isDefSel ? '#2563eb' : '#475569') + ';flex-shrink:0;font-family:\'Noto Naskh Arabic\',Cairo,sans-serif;font-weight:700;">' + safeEscape(previewName) + '</span>' +
        (isDefSel ? '<i class="fas fa-check" style="color:#2563eb;font-size:12px;flex-shrink:0;"></i>' : '');
      defBtn.addEventListener('click', function () {
        selFont = '';
        renderFontList();
        refreshPreview();
      });
      fontList.appendChild(defBtn);

      fList.forEach(function (font) {
        if (font.name === OFFICIAL_DEFAULT_FONT) return;
        var fw = resolveNameWeight(font.name);
        var isSel = selFont === font.name;
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.style.cssText = 'width:100%;padding:10px 12px;border:none;border-bottom:1px solid #f1f5f9;background:' + (isSel ? '#eff6ff' : '#fff') + ';cursor:pointer;text-align:right;display:flex;align-items:center;gap:10px;';
        btn.innerHTML =
          '<span style="font-size:13px;font-weight:' + fw + ';color:' + (isSel ? '#2563eb' : '#1e293b') + ';font-family:\'' + font.name + '\',\'Noto Naskh Arabic\',Cairo,sans-serif;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + safeEscape(font.label) + '</span>' +
          '<span style="font-size:15px;color:' + (isSel ? '#2563eb' : '#475569') + ';font-family:\'' + font.name + '\',\'Noto Naskh Arabic\',Cairo,sans-serif;font-weight:' + fw + ';flex-shrink:0;max-width:50%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + safeEscape(previewName) + '</span>' +
          (isSel ? '<i class="fas fa-check" style="color:#2563eb;font-size:12px;flex-shrink:0;"></i>' : '');
        btn.addEventListener('click', function () {
          selFont = font.name;
          renderFontList();
          refreshPreview();
        });
        fontList.appendChild(btn);
      });
    }
    renderFontList();

    // تبويب اللمعات
    var sparklePanel = document.createElement('div');
    sparklePanel.style.cssText = 'display:none;';
    panels.sparkle = sparklePanel;
    sparklePanel.appendChild(hintCard(t('profile.nameStyle.sparkleHint', 'اختر لمعة لاسمك من القائمة.')));

    var sparkleGrid = document.createElement('div');
    sparkleGrid.style.cssText = 'display:grid;grid-template-columns:repeat(5,1fr);gap:6px;padding:4px 2px 12px;overflow-y:auto;max-height:300px;';
    sparklePanel.appendChild(sparkleGrid);

    var gradientMap = {
      1:'linear-gradient(90deg,#f59e0b,#fbbf24,#f59e0b,#fde68a,#f59e0b)',
      2:'linear-gradient(90deg,#ec4899,#f472b6,#db2777,#f9a8d4,#ec4899)',
      3:'linear-gradient(90deg,#3b82f6,#60a5fa,#2563eb,#93c5fd,#3b82f6)',
      4:'linear-gradient(90deg,#8b5cf6,#a78bfa,#7c3aed,#c4b5fd,#8b5cf6)',
      5:'linear-gradient(90deg,#10b981,#34d399,#059669,#6ee7b7,#10b981)',
      6:'linear-gradient(90deg,#ef4444,#f87171,#dc2626,#fca5a5,#ef4444)',
      7:'linear-gradient(90deg,#f97316,#fb923c,#ea580c,#fed7aa,#f97316)',
      8:'linear-gradient(90deg,#06b6d4,#22d3ee,#0891b2,#a5f3fc,#06b6d4)',
      9:'linear-gradient(90deg,#84cc16,#a3e635,#65a30d,#d9f99d,#84cc16)',
      10:'linear-gradient(90deg,#ec4899,#8b5cf6,#ec4899,#a78bfa,#ec4899)',
      20:'linear-gradient(90deg,#ef4444,#f97316,#eab308,#22c55e,#3b82f6,#8b5cf6,#ef4444)',
      48:'linear-gradient(90deg,#ef4444,#f97316,#eab308,#22c55e,#3b82f6,#8b5cf6,#ef4444)'
    };

    function renderSparkleGrid() {
      sparkleGrid.innerHTML = '';
      var noneSelected = !selSparkle || selSparkle === 'none';

      var noneBtn = document.createElement('button');
      noneBtn.type = 'button';
      noneBtn.style.cssText = 'width:100%;aspect-ratio:1/1;min-height:38px;border-radius:10px;background:#1e293b;border:' + (noneSelected ? '3px solid #2563eb' : '2px solid #cbd5e1') + ';cursor:pointer;display:flex;align-items:center;justify-content:center;color:#fff;flex-shrink:0;box-sizing:border-box;';
      noneBtn.innerHTML = noneSelected ? '<i class="fas fa-check" style="font-size:11px;"></i>' : '<i class="fas fa-times" style="font-size:11px;color:rgba(255,255,255,0.7);"></i>';
      noneBtn.addEventListener('click', function () { selSparkle = 'none'; renderSparkleGrid(); refreshPreview(); });
      sparkleGrid.appendChild(noneBtn);

      for (var i = 1; i <= 68; i++) {
        (function (num) {
          var isSel = String(selSparkle) === String(num);
          var btn = document.createElement('button');
          btn.type = 'button';
          btn.style.cssText = 'width:100%;aspect-ratio:1/1;min-height:38px;border-radius:10px;border:' + (isSel ? '3px solid #2563eb' : '2px solid #e2e8f0') + ';cursor:pointer;overflow:hidden;padding:0;position:relative;display:flex;align-items:center;justify-content:center;box-sizing:border-box;flex-shrink:0;';
          var grad = gradientMap[num] || ('linear-gradient(90deg,hsl(' + (num * 15) + ',80%,60%),hsl(' + (num * 20) + ',90%,70%))');
          btn.style.background = grad;
          btn.style.backgroundSize = '300% 300%';
          btn.style.animation = 'glitter-shimmer 2s ease infinite';

          var numLabel = document.createElement('span');
          numLabel.style.cssText = 'position:absolute;left:3px;bottom:3px;font-size:8px;font-weight:900;color:rgba(255,255,255,0.95);text-shadow:0 1px 2px rgba(0,0,0,0.7);z-index:2;line-height:1;';
          numLabel.textContent = String(num);
          btn.appendChild(numLabel);

          if (isSel) {
            var chk = document.createElement('div');
            chk.style.cssText = 'position:absolute;top:3px;right:3px;width:14px;height:14px;border-radius:50%;background:#2563eb;display:flex;align-items:center;justify-content:center;z-index:3;';
            chk.innerHTML = '<i class="fas fa-check" style="color:#fff;font-size:7px;"></i>';
            btn.appendChild(chk);
          }

          btn.addEventListener('click', function () { selSparkle = String(num); renderSparkleGrid(); refreshPreview(); });
          sparkleGrid.appendChild(btn);
        })(i);
      }
    }
    renderSparkleGrid();

    body.appendChild(colorPanel);
    body.appendChild(fontPanel);
    body.appendChild(sparklePanel);

    var footer = document.createElement('div');
    footer.style.cssText = 'padding:14px 16px 16px;border-top:1px solid #eef2f7;background:#fff;display:flex;gap:8px;flex-shrink:0;';

    var resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.style.cssText = 'flex:0 0 auto;padding:12px 14px;background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:14px;color:#475569;font-size:13px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;display:flex;align-items:center;gap:7px;';
    resetBtn.innerHTML = '<i class="fas fa-rotate-left"></i><span>' + t('profile.nameStyle.restore', 'إعادة تعيين') + '</span>';
    resetBtn.addEventListener('click', function () {
      selColor = defaultColor;
      selFont = '';
      selSparkle = 'none';
      colorPicker.value = isHexColor(selColor) ? selColor : '#2563eb';
      colorValue.textContent = String(selColor).toUpperCase();
      renderColorGrid(); renderFontList(); renderSparkleGrid(); refreshPreview(); switchTab('color');
    });

    var saveBtn = document.createElement('button');
    saveBtn.type = 'button';
    saveBtn.style.cssText = 'flex:1;padding:13px;background:#111827;color:#fff;border:1px solid #111827;border-radius:14px;font-size:15px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;display:flex;align-items:center;justify-content:center;gap:8px;';
    saveBtn.innerHTML = '<i class="fas fa-save"></i><span>' + t('profile.nameStyle.save', 'حفظ التغييرات') + '</span>';

    saveBtn.addEventListener('click', function () {
      if (!cu) return;
      cu.nameColor         = selColor;
      cu.nameFont          = selFont || '';
      cu.nameFontWeight    = resolveNameWeight(selFont || '');
      cu.nameSparkle       = selSparkle || 'none';
      if (cu.nameSparkle && cu.nameSparkle !== 'none') cu.nameGlow = 'none';
      cu.nameShadowColor    = '';
      cu.nameShadowStyle    = '';
      cu.nameShadowStrength = 0;
      cu.nameShadowThickness = 0;

      try {
        if (typeof members !== 'undefined' && Array.isArray(members)) {
          var mo = members.find(function (m) { return m.id === cu.id; });
          if (mo) {
            mo.nameColor      = cu.nameColor;
            mo.nameFont       = cu.nameFont;
            mo.nameFontWeight = cu.nameFontWeight;
            mo.nameSparkle    = cu.nameSparkle;
            mo.nameGlow       = cu.nameGlow;
            mo.nameShadowColor = '';
            mo.nameShadowStyle = '';
            mo.nameShadowStrength = 0;
            mo.nameShadowThickness = 0;
          }
        }
      } catch (e) {}

      document.querySelectorAll(
        '.username[data-author-id="' + cu.id + '"], .username[data-author-id="' + cu.id + '"] .name-effect-text'
      ).forEach(clearShadow);

      if (typeof saveUserData === 'function') try { saveUserData(); } catch (e) {}
      syncCurrentUserNames();

      saveBtn.innerHTML = '<i class="fas fa-check"></i><span>' + t('profile.nameStyle.saved', 'تم الحفظ!') + '</span>';
      saveBtn.style.background = '#16a34a';
      saveBtn.style.borderColor = '#16a34a';

      if (typeof showNotificationMessage === 'function') {
        showNotificationMessage(
          t('profile.nameStyle.savedTitle', 'نجاح'),
          t('profile.nameStyle.saveSuccessBasic', 'تم تطبيق اللون والخط واللمعة على اسمك ✅'),
          'success'
        );
      }

      setTimeout(function () { overlay.remove(); }, 650);
    });

    footer.appendChild(resetBtn);
    footer.appendChild(saveBtn);

    box.appendChild(head);
    box.appendChild(body);
    box.appendChild(footer);
    overlay.appendChild(box);
    document.body.appendChild(overlay);

    function closeOverlay() { overlay.remove(); }
    overlay.addEventListener('click', function (e) { if (e.target === overlay) closeOverlay(); });
    closeBtn.onclick = function (e) { e.stopPropagation(); closeOverlay(); };

    refreshPreview();
    switchTab(activeTab);
  }

  window.openNameColorModal = openNameColorModalClean;
  try { openNameColorModal = openNameColorModalClean; } catch (e) {}

  setTimeout(syncCurrentUserNames, 120);

  console.log('✅ name-style-cleanup-patch v8: لا يلمس color أبداً — الخط فقط');
})();

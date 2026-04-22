(function () {
  if (window.__messageShadowPatchApplied) {
    return;
  }
  window.__messageShadowPatchApplied = true;

  var MESSAGE_SHADOW_PRESET_COLORS = [
    '#ffffff', '#f8fafc', '#e2e8f0', '#94a3b8',
    '#1e293b', '#000000', '#ef4444', '#f97316',
    '#f59e0b', '#22c55e', '#06b6d4', '#3b82f6',
    '#8b5cf6', '#ec4899', '#14b8a6', '#84cc16',
    '#f43f5e', '#0f766e'
  ];

  function t(key, fallback, values) {
    try {
      if (window.miniappI18n && typeof window.miniappI18n.t === 'function') {
        var translated = window.miniappI18n.t(key, values || {});
        if (translated && translated !== key) {
          return translated;
        }
      }
    } catch (err) {}
    return fallback;
  }

  function isHexColor(value) {
    return /^#[0-9a-fA-F]{6}$/.test(String(value || ''));
  }

  function colorWithAlpha(color, alphaHex) {
    if (isHexColor(color)) {
      return color + (alphaHex || '55');
    }
    return color;
  }

  function normalizeMsgShadowColor(value) {
    if (!value || value === 'none') {
      return '';
    }
    return String(value).trim();
  }

  function safeEscape(value) {
    try {
      if (typeof escapeHtml === 'function') {
        return escapeHtml(String(value || ''));
      }
    } catch (err) {}
    return String(value || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function getMessageFontOptions() {
    // ★ أولاً: جرب CHAT_WRITING_FONT_OPTIONS من main.js
    if (typeof CHAT_WRITING_FONT_OPTIONS !== 'undefined' && Array.isArray(CHAT_WRITING_FONT_OPTIONS) && CHAT_WRITING_FONT_OPTIONS.length > 0) {
      return CHAT_WRITING_FONT_OPTIONS;
    }
    // ★ ثانياً: جرب window.USERNAME_FONT_OPTIONS (نفس الخطوط)
    if (Array.isArray(window.USERNAME_FONT_OPTIONS) && window.USERNAME_FONT_OPTIONS.length > 0) {
      return window.USERNAME_FONT_OPTIONS;
    }
    // ★ Fallback ثابت: 30 خطاً
    return [
      { name: 'Cairo',               label: 'القاهرة' },
      { name: 'Tajawal',             label: 'تجوال' },
      { name: 'Almarai',             label: 'الماراي' },
      { name: 'Changa',              label: 'چانجا' },
      { name: 'Noto Naskh Arabic',   label: 'نسخ عربي' },
      { name: 'Amiri',               label: 'أميري' },
      { name: 'Markazi Text',        label: 'مركزي' },
      { name: 'Scheherazade New',    label: 'شهرزاد' },
      { name: 'Reem Kufi',           label: 'ريم كوفي' },
      { name: 'Kufam',               label: 'كوفام' },
      { name: 'Lalezar',             label: 'لالزار' },
      { name: 'El Messiri',          label: 'المسيري' },
      { name: 'Mada',                label: 'مدى' },
      { name: 'Harmattan',           label: 'هرمتان' },
      { name: 'Katibeh',             label: 'كاتبة' },
      { name: 'Mirza',               label: 'ميرزا' },
      { name: 'Lateef',              label: 'لطيف' },
      { name: 'Baloo Bhaijaan 2',    label: 'بالو' },
      { name: 'Lemonada',            label: 'ليمونادة' },
      { name: 'Aref Ruqaa',          label: 'عارف رقعة' },
      { name: 'Rakkas',              label: 'رقّاص' },
      { name: 'Jomhuria',            label: 'جمهورية' },
      { name: 'Reem Kufi Ink',       label: 'ريم كوفي ink' },
      { name: 'Cinzel',              label: 'سينزل' },
      { name: 'Orbitron',            label: 'أوربيترون' },
      { name: 'Pacifico',            label: 'باسيفيكو' },
      { name: 'Lobster',             label: 'لوبستر' },
      { name: 'Bebas Neue',          label: 'بيباس' },
      { name: 'Permanent Marker',    label: 'ماركر' },
      { name: 'Press Start 2P',      label: 'بكسل' }
    ];
  }

  function resolveFontWeight(fontName) {
    try {
      if (typeof getFontWeight === 'function') {
        return getFontWeight(fontName);
      }
    } catch (err) {}
    return fontName ? 700 : 900;
  }

  function resolveMessageLineHeight(fontName) {
    try {
      if (typeof getMessageLineHeight === 'function') {
        return getMessageLineHeight(fontName);
      }
    } catch (err) {}
    return 1.7;
  }

  function clearMessageShadowEffect(el) {
    if (!el || !el.style) {
      return;
    }
    el.style.textShadow = '';
    if (el.dataset) {
      delete el.dataset.msgShadowColor;
    }
  }

  function buildMessageShadowCss(shadowColor) {
    var resolvedColor = normalizeMsgShadowColor(shadowColor);
    if (!resolvedColor) {
      return '';
    }
    return [
      '0.06em 0 0 ' + resolvedColor,
      '-0.06em 0 0 ' + resolvedColor,
      '0 0.06em 0 ' + resolvedColor,
      '0 -0.06em 0 ' + resolvedColor,
      '0.06em 0.06em 0 ' + resolvedColor,
      '-0.06em 0.06em 0 ' + resolvedColor,
      '0.06em -0.06em 0 ' + resolvedColor,
      '-0.06em -0.06em 0 ' + resolvedColor,
      '0 0 0.34em ' + colorWithAlpha(resolvedColor, '55')
    ].join(', ');
  }

  function applyMessageShadowEffect(el, shadowColor) {
    if (!el || !el.style) {
      return;
    }
    clearMessageShadowEffect(el);
    var resolvedColor = normalizeMsgShadowColor(shadowColor);
    if (!resolvedColor) {
      return;
    }
    el.style.textShadow = buildMessageShadowCss(resolvedColor);
    if (el.dataset) {
      el.dataset.msgShadowColor = resolvedColor;
    }
  }

  function applyMessagePreviewStyles(el, color, font, shadowColor) {
    if (!el || !el.style) {
      return;
    }

    var resolvedFont = font || '';
    var resolvedColor = color || '#1e293b';

    el.style.color = resolvedColor;
    el.style.fontFamily = resolvedFont ? ('"' + resolvedFont + '",Almarai,sans-serif') : 'Almarai,sans-serif';
    el.style.fontWeight = String(resolveFontWeight(resolvedFont));
    el.style.lineHeight = String(resolveMessageLineHeight(resolvedFont));
    el.style.fontSize = '18px';
    el.style.whiteSpace = 'nowrap';
    el.style.overflow = 'hidden';
    el.style.textOverflow = 'ellipsis';
    applyMessageShadowEffect(el, shadowColor);
  }

  window.applyMessageShadowEffect = applyMessageShadowEffect;

  function resolveMessageShadowForMessage(msg) {
    if (!msg || msg.isSystem) {
      return '';
    }

    if (msg.msgShadowColor !== undefined) {
      msg.msgShadowColor = normalizeMsgShadowColor(msg.msgShadowColor);
      return msg.msgShadowColor;
    }

    var sourceMember = null;
    if (typeof currentUser !== 'undefined' && currentUser && msg.authorId === currentUser.id) {
      sourceMember = currentUser;
    } else if (typeof members !== 'undefined' && Array.isArray(members)) {
      sourceMember = members.find(function (member) {
        return member.id === msg.authorId;
      }) || null;
    }

    msg.msgShadowColor = normalizeMsgShadowColor(sourceMember && sourceMember.msgShadowColor ? sourceMember.msgShadowColor : '');
    return msg.msgShadowColor;
  }

  // ===== جلب بيانات العضو من msg =====
  function resolveSourceMember(msg) {
    if (!msg) return null;
    var cu = null;
    try { if (typeof currentUser !== 'undefined' && currentUser) cu = currentUser; } catch(e) {}
    if (cu && msg.authorId && String(msg.authorId) === String(cu.id)) return cu;
    if (typeof members !== 'undefined' && Array.isArray(members)) {
      return members.find(function(m) { return m && String(m.id) === String(msg.authorId); }) || null;
    }
    return null;
  }

  // ===== تطبيق اللون + الخط + الظل على عنصر .msg-text =====
  function applyFullMessageStyle(el, msgColor, msgFont, msgShadowColor) {
    if (!el || !el.style) return;
    if (msgColor) el.style.color = msgColor;
    if (msgFont) {
      el.style.fontFamily = '"' + msgFont + '",Almarai,sans-serif';
      el.style.fontWeight = String(resolveFontWeight(msgFont));
      el.style.lineHeight = String(resolveMessageLineHeight(msgFont));
    }
    applyMessageShadowEffect(el, msgShadowColor || '');
  }

  function applyShadowToMessageWrapper(msg, wrapper) {
    if (!msg || !wrapper) {
      return;
    }

    var resolvedShadow = resolveMessageShadowForMessage(msg);
    var sourceMember = resolveSourceMember(msg);
    var resolvedColor = (sourceMember && sourceMember.msgColor) ? sourceMember.msgColor : '';
    var resolvedFont  = (sourceMember && sourceMember.msgFont)  ? sourceMember.msgFont  : '';

    wrapper.querySelectorAll('.msg-text').forEach(function (el) {
      applyFullMessageStyle(el, resolvedColor, resolvedFont, resolvedShadow);
    });
  }

  function findMessageById(messageId) {
    if (typeof messages === 'undefined' || !messages) {
      return null;
    }

    var roomIds = Object.keys(messages);
    for (var i = 0; i < roomIds.length; i++) {
      var roomMessages = messages[roomIds[i]] || [];
      for (var j = 0; j < roomMessages.length; j++) {
        if (roomMessages[j] && roomMessages[j].id === messageId) {
          return roomMessages[j];
        }
      }
    }
    return null;
  }

  if (typeof appendMessage === 'function' && !appendMessage.__messageShadowPatch) {
    var originalAppendMessage = appendMessage;
    var patchedAppendMessage = function (msg, animate) {
      if (msg && !msg.isSystem) {
        resolveMessageShadowForMessage(msg);
      }

      originalAppendMessage.call(this, msg, animate);

      if (!msg || msg.isSystem) {
        return;
      }

      var wrapper = document.getElementById('msg_el_' + msg.id);
      if (wrapper) {
        applyShadowToMessageWrapper(msg, wrapper);
      }
    };

    patchedAppendMessage.__messageShadowPatch = true;
    appendMessage = window.appendMessage = patchedAppendMessage;
  }

  setTimeout(function () {
    var wrappers = document.querySelectorAll('.msg-wrapper[id^="msg_el_"]');
    wrappers.forEach(function (wrapper) {
      var msgId = wrapper.id.replace('msg_el_', '');
      var msg = findMessageById(msgId);
      if (msg) {
        applyShadowToMessageWrapper(msg, wrapper);
      }
    });
  }, 120);

  openFontColorModal = window.openFontColorModal = function () {
    var old = document.getElementById('fontcolor-custom-overlay');
    if (old) {
      old.remove();
    }

    var fontOptions = getMessageFontOptions();
    var defaultColor = '#1e293b';
    var selectedColor = currentUser ? (currentUser.msgColor || defaultColor) : defaultColor;
    var selectedFont = currentUser ? (currentUser.msgFont || '') : '';
    if (selectedFont && !fontOptions.some(function (font) { return font.name === selectedFont; })) {
      selectedFont = '';
    }
    var selectedShadow = normalizeMsgShadowColor(currentUser ? (currentUser.msgShadowColor || '') : '');
    var previewText = t('profile.messageStyle.previewText', 'شات فخر العرب');
    var activeTab = 'color';

    var overlay = document.createElement('div');
    overlay.id = 'fontcolor-custom-overlay';
    overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(15,23,42,0.62);backdrop-filter:blur(6px);padding:16px;';

    var box = document.createElement('div');
    box.style.cssText = 'background:#ffffff;border:1px solid #e5e7eb;border-radius:22px;overflow:hidden;width:100%;max-width:380px;max-height:calc(100dvh - 32px);box-shadow:0 24px 64px rgba(15,23,42,0.3);display:flex;flex-direction:column;';

    var head = document.createElement('div');
    head.style.cssText = 'padding:16px 16px 0;background:#ffffff;';

    var previewCard = document.createElement('div');
    previewCard.style.cssText = 'display:flex;align-items:center;gap:12px;background:linear-gradient(135deg,#0f172a,#1f2937);border-radius:18px;padding:14px 16px;margin-bottom:14px;';

    var previewIcon = document.createElement('div');
    previewIcon.style.cssText = 'width:46px;height:46px;border-radius:14px;background:rgba(255,255,255,0.08);display:flex;align-items:center;justify-content:center;color:#f8fafc;font-size:20px;flex-shrink:0;';
    previewIcon.innerHTML = '<i class="fas fa-font"></i>';

    var previewWrap = document.createElement('div');
    previewWrap.style.cssText = 'flex:1;min-width:0;';

    var titleEl = document.createElement('div');
    titleEl.style.cssText = 'font-size:11px;font-weight:700;color:rgba(255,255,255,0.6);margin-bottom:6px;';
    titleEl.textContent = t('profile.messageStyle.title', 'لون خط كتابة الدردشة');

    var previewBubble = document.createElement('div');
    previewBubble.style.cssText = 'background:linear-gradient(135deg,#ffffff,#eef2ff);border-radius:15px;padding:10px 12px;border:1px solid rgba(255,255,255,0.35);box-shadow:inset 0 1px 0 rgba(255,255,255,0.75);';

    var previewEl = document.createElement('div');
    previewEl.id = 'fc-message-preview';
    previewEl.textContent = previewText;

    previewBubble.appendChild(previewEl);
    previewWrap.appendChild(titleEl);
    previewWrap.appendChild(previewBubble);

    var closeBtn = document.createElement('button');
    closeBtn.type = 'button';
    closeBtn.style.cssText = 'width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,0.08);border:1px solid rgba(255,255,255,0.12);color:#f8fafc;font-size:14px;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:all 0.2s;';
    closeBtn.innerHTML = '<i class="fas fa-times"></i>';
    closeBtn.addEventListener('mouseenter', function () {
      closeBtn.style.background = 'rgba(255,255,255,0.16)';
    });
    closeBtn.addEventListener('mouseleave', function () {
      closeBtn.style.background = 'rgba(255,255,255,0.08)';
    });

    previewCard.appendChild(previewIcon);
    previewCard.appendChild(previewWrap);
    previewCard.appendChild(closeBtn);
    head.appendChild(previewCard);

    var tabsBar = document.createElement('div');
    tabsBar.style.cssText = 'display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;margin-bottom:14px;';

    var tabButtons = {};
    var panels = {};

    function setTabState(btn, isActive) {
      if (!btn) {
        return;
      }
      btn.style.background = isActive ? '#111827' : '#374151';
      btn.style.border = '1px solid ' + (isActive ? '#111827' : '#374151');
      btn.style.color = '#ffffff';
      btn.style.fontWeight = isActive ? '800' : '700';
      btn.style.boxShadow = isActive ? '0 4px 12px rgba(15,23,42,0.22)' : 'none';
      btn.style.opacity = isActive ? '1' : '0.92';
      var icon = btn.querySelector('i');
      if (icon) {
        icon.style.color = isActive ? '#ffffff' : 'rgba(255,255,255,0.88)';
      }
    }

    function switchTab(tab) {
      activeTab = tab;
      Object.keys(tabButtons).forEach(function (key) {
        setTabState(tabButtons[key], key === tab);
      });
      Object.keys(panels).forEach(function (key) {
        panels[key].style.display = key === tab ? 'block' : 'none';
      });
    }

    [
      { key: 'color', icon: 'fa-palette', label: t('profile.messageStyle.tabs.color', 'اللون') },
      { key: 'font', icon: 'fa-font', label: t('profile.messageStyle.tabs.font', 'الخط') },
      { key: 'shadow', icon: 'fa-clone', label: t('profile.messageStyle.tabs.shadow', 'الظل') }
    ].forEach(function (tab) {
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.style.cssText = 'padding:9px 6px;border-radius:12px;font-family:Almarai,sans-serif;font-size:12px;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:6px;transition:all 0.2s;';
      btn.innerHTML = '<i class="fas ' + tab.icon + '"></i><span>' + tab.label + '</span>';
      btn.addEventListener('click', function () {
        switchTab(tab.key);
      });
      tabButtons[tab.key] = btn;
      tabsBar.appendChild(btn);
    });

    head.appendChild(tabsBar);

    var body = document.createElement('div');
    body.style.cssText = 'flex:1 1 auto;min-height:0;overflow-y:auto;padding:0 16px 6px;';

    function buildHintCard(text) {
      var hint = document.createElement('div');
      hint.style.cssText = 'font-size:12px;color:#64748b;background:#f8fafc;border:1px solid #e2e8f0;border-radius:12px;padding:10px 12px;margin-bottom:12px;line-height:1.7;';
      hint.textContent = text;
      return hint;
    }

    function refreshPreview() {
      previewEl.textContent = previewText;
      applyMessagePreviewStyles(previewEl, selectedColor, selectedFont, selectedShadow);
    }

    var colorPanel = document.createElement('div');
    panels.color = colorPanel;
    colorPanel.style.cssText = 'display:block;';
    colorPanel.appendChild(buildHintCard(t('profile.messageStyle.colorHint', 'اختر لون خط رسائلك في الدردشة.')));

    var colorGrid = document.createElement('div');
    colorGrid.style.cssText = 'display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:6px;margin-bottom:12px;';
    colorPanel.appendChild(colorGrid);

    var colorRow = document.createElement('div');
    colorRow.style.cssText = 'display:flex;align-items:center;gap:10px;margin-bottom:12px;';

    var colorPicker = document.createElement('input');
    colorPicker.type = 'color';
    colorPicker.value = isHexColor(selectedColor) ? selectedColor : defaultColor;
    colorPicker.style.cssText = 'width:48px;height:44px;border:none;border-radius:12px;padding:2px;background:transparent;cursor:pointer;flex-shrink:0;';

    var colorValue = document.createElement('div');
    colorValue.style.cssText = 'flex:1;padding:10px 14px;background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:12px;font-size:14px;font-weight:700;color:#1e293b;font-family:monospace;';
    colorValue.textContent = String(selectedColor || defaultColor).toUpperCase();

    function renderColorGrid() {
      colorGrid.innerHTML = '';
      [
        '#ef4444', '#f97316', '#f59e0b', '#eab308',
        '#22c55e', '#10b981', '#06b6d4', '#3b82f6',
        '#6366f1', '#8b5cf6', '#a855f7', '#ec4899',
        '#f43f5e', '#0ea5e9', '#14b8a6', '#84cc16',
        '#e11d48', '#7c3aed', '#0891b2', '#059669',
        '#dc2626', '#d97706', '#16a34a', '#1d4ed8',
        '#ffffff', '#e2e8f0', '#94a3b8', '#475569',
        '#1e293b', '#0f172a', '#000000', '#334155'
      ].forEach(function (color) {
        var btn = document.createElement('button');
        btn.type = 'button';
        var isSelected = color.toLowerCase() === String(selectedColor || '').toLowerCase();
        btn.style.cssText = 'width:100%;aspect-ratio:1;border-radius:10px;background:' + color + ';border:' + (isSelected ? '3px solid #111827' : '2px solid rgba(15,23,42,0.08)') + ';cursor:pointer;display:flex;align-items:center;justify-content:center;transition:transform 0.15s;';
        if (isSelected) {
          btn.innerHTML = '<i class="fas fa-check" style="color:' + ((color === '#ffffff' || color === '#e2e8f0') ? '#111827' : '#ffffff') + ';font-size:10px;"></i>';
        }
        btn.addEventListener('click', function () {
          selectedColor = color;
          colorPicker.value = isHexColor(color) ? color : defaultColor;
          colorValue.textContent = color.toUpperCase();
          renderColorGrid();
          refreshPreview();
        });
        colorGrid.appendChild(btn);
      });
    }

    colorPicker.addEventListener('input', function () {
      selectedColor = this.value;
      colorValue.textContent = this.value.toUpperCase();
      renderColorGrid();
      refreshPreview();
    });

    renderColorGrid();
    colorRow.appendChild(colorPicker);
    colorRow.appendChild(colorValue);
    colorPanel.appendChild(colorRow);

    var fontPanel = document.createElement('div');
    panels.font = fontPanel;
    fontPanel.style.cssText = 'display:none;';
    fontPanel.appendChild(buildHintCard(t('profile.messageStyle.fontHint', 'اختر الخط الذي تحبه لكتابة رسائلك.')));

    var fontList = document.createElement('div');
    fontList.style.cssText = 'display:flex;flex-direction:column;border:1px solid #f1f5f9;border-radius:14px;overflow:hidden;';
    fontPanel.appendChild(fontList);

    function buildFontRow(label, sample, fontName, isSelected) {
      var fontWeight = resolveFontWeight(fontName);
      var fontFamily = fontName ? ('"' + fontName + '",Almarai,sans-serif') : 'Almarai,sans-serif';
      return '<div style="display:flex;align-items:center;gap:10px;width:100%;">'
        + '<span style="font-size:13px;font-weight:900;color:' + (isSelected ? '#2563eb' : '#1e293b') + ';flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;font-family:' + fontFamily + ';">' + safeEscape(label) + '</span>'
        + '<span style="font-size:13px;font-weight:' + fontWeight + ';color:#475569;flex-shrink:0;max-width:50%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:' + resolveMessageLineHeight(fontName) + ';font-family:' + fontFamily + ';">' + safeEscape(sample) + '</span>'
        + (isSelected ? '<i class="fas fa-check" style="color:#2563eb;font-size:12px;"></i>' : '')
        + '</div>';
    }

    function renderFontList() {
      // ★ أعد قراءة الخطوط في كل مرة (fallback مضمون - لا يكون فارغاً أبداً)
      var fontOptions = getMessageFontOptions();
      fontList.innerHTML = '';

      var defaultBtn = document.createElement('button');
      defaultBtn.type = 'button';
      defaultBtn.style.cssText = 'width:100%;padding:10px 12px;border:none;border-bottom:1px solid #f1f5f9;background:' + (!selectedFont ? '#eff6ff' : '#ffffff') + ';cursor:pointer;text-align:right;';
      defaultBtn.innerHTML = buildFontRow('نسخ عربي (الافتراضي)', previewText, 'Noto Naskh Arabic', !selectedFont);
      defaultBtn.addEventListener('click', function () {
        selectedFont = '';
        renderFontList();
        refreshPreview();
      });
      fontList.appendChild(defaultBtn);

      fontOptions.forEach(function (font) {
        var isSelected = selectedFont === font.name;
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.style.cssText = 'width:100%;padding:10px 12px;border:none;border-bottom:1px solid #f1f5f9;background:' + (isSelected ? '#eff6ff' : '#ffffff') + ';cursor:pointer;text-align:right;';
        btn.innerHTML = buildFontRow(font.label, previewText, font.name, isSelected);
        btn.addEventListener('click', function () {
          selectedFont = font.name;
          renderFontList();
          refreshPreview();
        });
        fontList.appendChild(btn);
      });
    }

    renderFontList();

    var shadowPanel = document.createElement('div');
    panels.shadow = shadowPanel;
    shadowPanel.style.cssText = 'display:none;';
    shadowPanel.appendChild(buildHintCard(t('profile.messageStyle.shadowDescription', 'يمكنك إضافة ظل أو تحديد خفيف حول نص الدردشة.')));

    var shadowNotice = document.createElement('div');
    shadowNotice.style.cssText = 'font-size:12px;font-weight:800;color:#1e293b;margin-bottom:8px;display:flex;align-items:center;gap:6px;';
    shadowNotice.innerHTML = '<i class="fas fa-clone" style="color:#64748b;"></i><span>' + t('profile.messageStyle.shadowHint', 'اختر لوناً حول خط الرسالة ليظهر أوضح.') + '</span>';
    shadowPanel.appendChild(shadowNotice);

    var noShadowBtn = document.createElement('button');
    noShadowBtn.type = 'button';
    noShadowBtn.style.cssText = 'width:100%;padding:12px;background:#ffffff;border:1.5px solid #e2e8f0;border-radius:12px;font-family:Almarai,sans-serif;font-size:13px;font-weight:800;color:#1e293b;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:8px;margin-bottom:10px;transition:all 0.2s;';
    shadowPanel.appendChild(noShadowBtn);

    var shadowGrid = document.createElement('div');
    shadowGrid.style.cssText = 'display:grid;grid-template-columns:repeat(6,minmax(0,1fr));gap:6px;margin-bottom:12px;';
    shadowPanel.appendChild(shadowGrid);

    var shadowRow = document.createElement('div');
    shadowRow.style.cssText = 'display:flex;align-items:center;gap:10px;margin-bottom:12px;';

    var shadowPicker = document.createElement('input');
    shadowPicker.type = 'color';
    shadowPicker.value = isHexColor(selectedShadow) ? selectedShadow : '#ffffff';
    shadowPicker.style.cssText = 'width:48px;height:44px;border:none;border-radius:12px;padding:2px;background:transparent;cursor:pointer;flex-shrink:0;';

    var shadowValue = document.createElement('div');
    shadowValue.style.cssText = 'flex:1;padding:10px 14px;background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:12px;font-size:14px;font-weight:700;color:#1e293b;font-family:monospace;';

    shadowRow.appendChild(shadowPicker);
    shadowRow.appendChild(shadowValue);
    shadowPanel.appendChild(shadowRow);

    function renderShadowControls() {
      var hasShadow = !!selectedShadow;
      noShadowBtn.innerHTML = '<i class="fas ' + (hasShadow ? 'fa-circle' : 'fa-check-circle') + '" style="color:' + (hasShadow ? '#94a3b8' : '#111827') + ';"></i><span>' + t('profile.messageStyle.noShadow', 'بدون ظل') + '</span>';
      noShadowBtn.style.borderColor = hasShadow ? '#e2e8f0' : '#111827';
      noShadowBtn.style.background = hasShadow ? '#ffffff' : '#f8fafc';
      noShadowBtn.style.color = hasShadow ? '#1e293b' : '#111827';
      shadowValue.textContent = hasShadow ? selectedShadow.toUpperCase() : t('profile.messageStyle.noneValue', 'بدون');
      shadowPicker.value = isHexColor(selectedShadow) ? selectedShadow : '#ffffff';

      shadowGrid.innerHTML = '';
      MESSAGE_SHADOW_PRESET_COLORS.forEach(function (color) {
        var btn = document.createElement('button');
        btn.type = 'button';
        var isSelected = color.toLowerCase() === String(selectedShadow || '').toLowerCase();
        btn.style.cssText = 'width:100%;aspect-ratio:1;border-radius:12px;background:' + color + ';border:' + (isSelected ? '3px solid #111827' : '2px solid rgba(15,23,42,0.08)') + ';cursor:pointer;display:flex;align-items:center;justify-content:center;';
        if (isSelected) {
          btn.innerHTML = '<i class="fas fa-check" style="color:' + ((color === '#ffffff' || color === '#e2e8f0') ? '#111827' : '#ffffff') + ';font-size:10px;"></i>';
        }
        btn.addEventListener('click', function () {
          selectedShadow = color;
          renderShadowControls();
          refreshPreview();
        });
        shadowGrid.appendChild(btn);
      });
    }

    noShadowBtn.addEventListener('click', function () {
      selectedShadow = '';
      renderShadowControls();
      refreshPreview();
    });

    shadowPicker.addEventListener('input', function () {
      selectedShadow = this.value;
      renderShadowControls();
      refreshPreview();
    });

    renderShadowControls();

    body.appendChild(colorPanel);
    body.appendChild(fontPanel);
    body.appendChild(shadowPanel);

    var footer = document.createElement('div');
    footer.style.cssText = 'padding:14px 16px 16px;border-top:1px solid #eef2f7;background:#ffffff;display:flex;gap:8px;';

    var resetBtn = document.createElement('button');
    resetBtn.type = 'button';
    resetBtn.style.cssText = 'flex:0 0 auto;padding:12px 14px;background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:14px;color:#475569;font-size:13px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;display:flex;align-items:center;justify-content:center;gap:7px;transition:all 0.2s;';
    resetBtn.innerHTML = '<i class="fas fa-rotate-left"></i><span>' + t('profile.messageStyle.restore', 'إعادة تعيين') + '</span>';
    resetBtn.addEventListener('click', function () {
      selectedColor = defaultColor;
      selectedFont = 'Noto Naskh Arabic'; // الخط الرسمي عند إعادة التعيين
      selectedShadow = '';
      colorPicker.value = defaultColor;
      colorValue.textContent = defaultColor.toUpperCase();
      renderColorGrid();
      renderFontList();
      renderShadowControls();
      refreshPreview();
      switchTab('color');
    });

    var saveBtn = document.createElement('button');
    saveBtn.type = 'button';
    saveBtn.style.cssText = 'flex:1;padding:13px;background:#111827;color:#ffffff;border:1px solid #111827;border-radius:14px;font-size:15px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;display:flex;align-items:center;justify-content:center;gap:8px;transition:all 0.2s;';
    saveBtn.innerHTML = '<i class="fas fa-save"></i><span>' + t('profile.messageStyle.save', 'حفظ التغييرات') + '</span>';
    saveBtn.addEventListener('mouseenter', function () {
      saveBtn.style.background = '#1f2937';
    });
    saveBtn.addEventListener('mouseleave', function () {
      saveBtn.style.background = '#111827';
    });
    saveBtn.addEventListener('click', function () {
      if (!currentUser) {
        return;
      }

      currentUser.msgColor = selectedColor;
      currentUser.msgFont = selectedFont || '';
      currentUser.msgShadowColor = normalizeMsgShadowColor(selectedShadow);

      var memberObj = Array.isArray(members)
        ? members.find(function (member) { return member.id === currentUser.id; })
        : null;
      if (memberObj) {
        memberObj.msgColor = currentUser.msgColor;
        memberObj.msgFont = currentUser.msgFont;
        memberObj.msgShadowColor = currentUser.msgShadowColor;
      }

      if (typeof saveUserData === 'function') {
        saveUserData();
      }

      document.querySelectorAll('.msg-wrapper[data-author-id="' + currentUser.id + '"]').forEach(function (wrapper) {
        var msgId = wrapper.id ? wrapper.id.replace('msg_el_', '') : '';
        var renderedMsg = msgId ? findMessageById(msgId) : null;
        if (renderedMsg) {
          renderedMsg.msgShadowColor = currentUser.msgShadowColor;
        }
        wrapper.querySelectorAll('.msg-text').forEach(function (el) {
          applyFullMessageStyle(el, currentUser.msgColor, currentUser.msgFont, currentUser.msgShadowColor);
        });
      });

      saveBtn.innerHTML = '<i class="fas fa-check"></i><span>' + t('profile.messageStyle.saved', 'تم الحفظ!') + '</span>';
      saveBtn.style.background = '#16a34a';
      saveBtn.style.borderColor = '#16a34a';

      if (typeof showNotificationMessage === 'function') {
        showNotificationMessage(
          t('profile.messageStyle.savedTitle', 'نجاح'),
          t('profile.messageStyle.saveSuccess', 'تم حفظ لون وخط وظل الرسالة. سيظهر في رسائلك الجديدة ✅'),
          'success'
        );
      }

      setTimeout(function () {
        overlay.remove();
      }, 850);
    });

    footer.appendChild(resetBtn);
    footer.appendChild(saveBtn);

    box.appendChild(head);
    box.appendChild(body);
    box.appendChild(footer);
    overlay.appendChild(box);
    document.body.appendChild(overlay);

    function closeOverlay() {
      overlay.remove();
    }

    overlay.addEventListener('click', function (event) {
      if (event.target === overlay) {
        closeOverlay();
      }
    });
    closeBtn.addEventListener('click', closeOverlay);

    refreshPreview();
    switchTab(activeTab);
  };
})();

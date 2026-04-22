(function () {
  if (window.__bioInfoPatchApplied) {
    return;
  }
  window.__bioInfoPatchApplied = true;

  function getBioBubbleThemeConfig(themeKey) {
    var themes = {
      rose: {
        key: 'rose',
        label: 'وردي',
        bg: 'linear-gradient(135deg,#fff5f8,#fde7f1)',
        border: '#f3cad9',
        accent: '#ec4899'
      },
      gold: {
        key: 'gold',
        label: 'ذهبي',
        bg: 'linear-gradient(135deg,#fffdf6,#fef3c7)',
        border: '#f1dcaa',
        accent: '#d97706'
      },
      charcoal: {
        key: 'charcoal',
        label: 'أسود',
        bg: 'linear-gradient(135deg,#f5f6f8,#edf1f5)',
        border: '#d5dbe3',
        accent: '#374151'
      },
      sky: {
        key: 'sky',
        label: 'سماوي',
        bg: 'linear-gradient(135deg,#f3fbff,#e0f2fe)',
        border: '#c7e5f5',
        accent: '#0284c7'
      },
      lavender: {
        key: 'lavender',
        label: 'بنفسجي',
        bg: 'linear-gradient(135deg,#fbf7ff,#f3e8ff)',
        border: '#e2d4fb',
        accent: '#8b5cf6'
      },
      neutral: {
        key: 'neutral',
        label: 'محايد',
        bg: '#ffffff',
        border: '#e2e8f0',
        accent: '#94a3b8'
      }
    };

    return themes[themeKey] || themes.neutral;
  }

  function buildBioBubbleHtml(member) {
    var bioText = member && member.bioText ? String(member.bioText).trim() : '';
    if (!bioText) {
      return '<div style="text-align:center;padding:24px 10px;color:#94a3b8;"><i class="fas fa-user-edit" style="font-size:36px;opacity:0.18;display:block;margin-bottom:10px;"></i><p style="font-size:12px;">لا توجد معلومات بعد</p></div>';
    }

    var theme = getBioBubbleThemeConfig(member && member.bioBubbleTheme);

    return '<div style="font-size:13px;color:#1f2937;line-height:1.95;background:' + theme.bg + ';border-radius:14px;padding:15px 14px 14px 16px;border:1.5px solid ' + theme.border + ';box-shadow:inset -4px 0 0 ' + theme.accent + ',0 8px 18px rgba(15,23,42,0.04);white-space:pre-wrap;">'
      + escapeHtml(bioText)
      + '</div>';
  }

  function applyBioBubbleToProfile(member) {
    if (!member) {
      return;
    }

    ['myinfo-bio-display2', 'myinfo-bio-display'].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) {
        el.innerHTML = buildBioBubbleHtml(member);
      }
    });
  }

  window.getBioBubbleThemeConfig = getBioBubbleThemeConfig;
  window.buildBioBubbleHtml = buildBioBubbleHtml;
  window.applyBioBubbleToProfile = applyBioBubbleToProfile;

  if (typeof showMemberProfile === 'function' && !showMemberProfile.__bioBubblePatched) {
    var originalShowMemberProfile = showMemberProfile;
    var patchedShowMemberProfile = function (member) {
      originalShowMemberProfile(member);
      applyBioBubbleToProfile(member);
    };
    patchedShowMemberProfile.__bioBubblePatched = true;
    showMemberProfile = patchedShowMemberProfile;
    window.showMemberProfile = patchedShowMemberProfile;
  }

  if (typeof saveBioFromModal === 'function' && !saveBioFromModal.__bioBubblePatched) {
    var originalSaveBioFromModal = saveBioFromModal;
    var patchedSaveBioFromModal = function () {
      originalSaveBioFromModal.apply(this, arguments);
      if (typeof currentUser !== 'undefined' && currentUser) {
        applyBioBubbleToProfile(currentUser);
      }
    };
    patchedSaveBioFromModal.__bioBubblePatched = true;
    saveBioFromModal = patchedSaveBioFromModal;
    window.saveBioFromModal = patchedSaveBioFromModal;
  }

  if (typeof saveBioText === 'function' && !saveBioText.__bioBubblePatched) {
    var originalSaveBioText = saveBioText;
    var patchedSaveBioText = function () {
      originalSaveBioText.apply(this, arguments);
      if (typeof currentUser !== 'undefined' && currentUser) {
        applyBioBubbleToProfile(currentUser);
      }
    };
    patchedSaveBioText.__bioBubblePatched = true;
    saveBioText = patchedSaveBioText;
    window.saveBioText = patchedSaveBioText;
  }

  function openMyInfoModalPatched() {
    if (typeof currentUser === 'undefined' || !currentUser) {
      return;
    }

    var old = document.getElementById('myinfo-custom-overlay');
    if (old) {
      old.remove();
    }

    var maxChars = 200;
    var themeKeys = ['rose', 'gold', 'charcoal', 'sky', 'lavender'];
    var selectedTheme = currentUser.bioBubbleTheme || 'rose';

    var overlay = document.createElement('div');
    overlay.id = 'myinfo-custom-overlay';
    overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(15,23,42,0.58);padding:16px;';

    var box = document.createElement('div');
    box.style.cssText = 'background:#ffffff;border:1px solid #e5e7eb;border-radius:20px;overflow:hidden;width:100%;max-width:380px;box-shadow:0 24px 60px rgba(15,23,42,0.28);opacity:0;transform:translateY(14px) scale(0.98);transition:transform 0.2s ease,opacity 0.2s ease;';

    box.innerHTML = `
      <div style="padding:16px 18px;border-bottom:1px solid #eef2f7;display:flex;align-items:center;gap:10px;background:#fff;">
        <div style="width:40px;height:40px;border-radius:12px;background:#f8fafc;border:1px solid #e2e8f0;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
          <i class="fas fa-user-edit" style="color:#475569;font-size:17px;"></i>
        </div>
        <div style="flex:1;min-width:0;">
          <div style="font-size:16px;font-weight:900;color:#111827;">تحرير معلوماتي</div>
          <div style="font-size:11px;color:#6b7280;margin-top:3px;">اكتب معلوماتك واختر لوناً خفيفاً للفقاعة</div>
        </div>
        <button id="myinfo-simple-close" type="button" style="width:32px;height:32px;border-radius:50%;background:#f8fafc;border:1px solid #e2e8f0;color:#64748b;font-size:13px;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;">
          <i class="fas fa-times"></i>
        </button>
      </div>
      <div style="padding:16px 18px 18px;">
        <textarea id="bio-simple-input" maxlength="${maxChars}" placeholder="اكتب معلوماتك هنا..." style="width:100%;min-height:140px;padding:14px;border:1.5px solid #e2e8f0;border-radius:14px;font-family:Almarai,sans-serif;font-size:14px;color:#1e293b;resize:none;outline:none;line-height:1.9;box-sizing:border-box;background:#f8fafc;"></textarea>
        <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;margin-top:12px;margin-bottom:8px;">
          <div style="font-size:13px;font-weight:800;color:#111827;">لون فقاعة المعلومات</div>
          <div id="bio-simple-count" style="font-size:11px;color:#94a3b8;font-weight:700;">0 / ${maxChars}</div>
        </div>
        <div id="bio-theme-strip" style="display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:8px;"></div>
        <div id="bio-theme-label" style="font-size:11px;color:#64748b;margin-top:10px;">اللون المختار: وردي خفيف</div>
        <button id="bio-simple-save" type="button" style="width:100%;padding:14px;margin-top:14px;background:#111827;color:white;border:none;border-radius:14px;font-size:15px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;display:flex;align-items:center;justify-content:center;gap:8px;transition:all 0.2s;">
          <i class="fas fa-save"></i>
          <span>حفظ المعلومات</span>
        </button>
      </div>
    `;

    overlay.appendChild(box);
    document.body.appendChild(overlay);

    var input = document.getElementById('bio-simple-input');
    var countEl = document.getElementById('bio-simple-count');
    var themeStrip = document.getElementById('bio-theme-strip');
    var themeLabel = document.getElementById('bio-theme-label');
    var closeBtn = document.getElementById('myinfo-simple-close');
    var saveBtn = document.getElementById('bio-simple-save');

    if (input) {
      input.value = currentUser.bioText || '';
    }

    function updateCount() {
      if (!input || !countEl) {
        return;
      }
      var len = input.value.length;
      countEl.textContent = len + ' / ' + maxChars;
      if (len >= maxChars) {
        countEl.style.color = '#ef4444';
      } else if (len > 170) {
        countEl.style.color = '#f59e0b';
      } else {
        countEl.style.color = '#94a3b8';
      }
    }

    function updateThemeLabel() {
      if (!themeLabel) {
        return;
      }
      var theme = getBioBubbleThemeConfig(selectedTheme);
      themeLabel.textContent = 'اللون المختار: ' + theme.label + ' خفيف';
    }

    function renderThemeButtons() {
      if (!themeStrip) {
        return;
      }

      themeStrip.innerHTML = '';

      themeKeys.forEach(function (key) {
        var theme = getBioBubbleThemeConfig(key);
        var isSelected = selectedTheme === key;
        var btn = document.createElement('button');
        btn.type = 'button';
        btn.title = theme.label;
        btn.setAttribute('aria-label', theme.label);
        btn.style.cssText = 'height:34px;border-radius:12px;background:' + theme.bg + ';border:2px solid ' + (isSelected ? theme.accent : theme.border) + ';box-shadow:inset -12px 0 0 ' + theme.accent + ';cursor:pointer;display:flex;align-items:center;justify-content:center;transition:transform 0.18s ease,box-shadow 0.18s ease;';
        btn.innerHTML = isSelected ? '<i class="fas fa-check" style="font-size:11px;color:' + theme.accent + ';"></i>' : '';
        btn.addEventListener('click', function () {
          selectedTheme = key;
          renderThemeButtons();
          updateThemeLabel();
        });
        btn.addEventListener('mouseenter', function () {
          btn.style.transform = 'translateY(-1px)';
        });
        btn.addEventListener('mouseleave', function () {
          btn.style.transform = 'translateY(0)';
        });
        themeStrip.appendChild(btn);
      });
    }

    function closeOverlay() {
      document.removeEventListener('keydown', handleEscape, true);
      box.style.opacity = '0';
      box.style.transform = 'translateY(14px) scale(0.98)';
      setTimeout(function () {
        if (overlay && overlay.parentNode) {
          overlay.remove();
        }
      }, 180);
    }

    function handleEscape(event) {
      if (event.key === 'Escape') {
        closeOverlay();
      }
    }

    if (input) {
      input.addEventListener('input', updateCount);
      input.addEventListener('focus', function () {
        input.style.borderColor = '#111827';
        input.style.background = '#ffffff';
      });
      input.addEventListener('blur', function () {
        input.style.borderColor = '#e2e8f0';
        input.style.background = '#f8fafc';
      });
    }

    if (closeBtn) {
      closeBtn.addEventListener('click', closeOverlay);
    }

    if (saveBtn) {
      saveBtn.addEventListener('mouseenter', function () {
        saveBtn.style.transform = 'translateY(-1px)';
      });
      saveBtn.addEventListener('mouseleave', function () {
        saveBtn.style.transform = 'translateY(0)';
      });
      saveBtn.addEventListener('click', function () {
        var newBio = input ? input.value.trim() : '';

        currentUser.bioText = newBio;
        currentUser.bioBubbleTheme = selectedTheme;

        var memberObj = members.find(function (m) {
          return m.id === currentUser.id;
        });

        if (memberObj) {
          memberObj.bioText = newBio;
          memberObj.bioBubbleTheme = selectedTheme;
        }

        if (typeof saveUserData === 'function') {
          saveUserData();
        }

        applyBioBubbleToProfile(currentUser);

        saveBtn.innerHTML = '<i class="fas fa-check"></i><span>تم الحفظ</span>';
        saveBtn.style.background = '#16a34a';
        saveBtn.style.transform = 'translateY(0)';

        if (typeof showNotificationMessage === 'function') {
          showNotificationMessage('نجاح', newBio ? 'تم حفظ معلوماتك ✅' : 'تم مسح المعلومات ✅', 'success');
        }

        setTimeout(closeOverlay, 520);
      });
    }

    overlay.addEventListener('click', function (event) {
      if (event.target === overlay) {
        closeOverlay();
      }
    });

    document.addEventListener('keydown', handleEscape, true);

    renderThemeButtons();
    updateThemeLabel();
    updateCount();

    requestAnimationFrame(function () {
      box.style.opacity = '1';
      box.style.transform = 'translateY(0) scale(1)';
    });

    setTimeout(function () {
      if (input) {
        input.focus();
        input.setSelectionRange(input.value.length, input.value.length);
      }
    }, 120);
  }

  openMyInfoModal = openMyInfoModalPatched;
  window.openMyInfoModal = openMyInfoModalPatched;
})();

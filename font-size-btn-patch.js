// ===== Patch: تعديل زر حجم الخط في Preferences =====
// يُشغَّل بعد main.js لتعديل openPreferencesModal

(function() {
  var _origOpenPreferences = window.openPreferencesModal;
  if (!_origOpenPreferences) return;

  window.openPreferencesModal = function() {
    _origOpenPreferences.apply(this, arguments);

    setTimeout(function() {
      var overlay = document.getElementById('preferences-overlay');
      if (!overlay) return;
      applyNameFontSizePatch(overlay);
      applyChatFontSizePatch(overlay);
    }, 80);
  };

  // ===================================================
  // ① زر حجم خط الاسم
  // ===================================================
  function applyNameFontSizePatch(overlay) {
    if (!overlay) return;

    var textHeightIcons = overlay.querySelectorAll('.fa-text-height');
    textHeightIcons.forEach(function(icon) {
      icon.style.color = '#64748b';

      var headerRow = icon.closest('[style*="cursor:pointer"]');
      if (!headerRow) return;

      // تخطّ إذا كان هذا زر الدردشة وليس زر الاسم
      // (زر الدردشة يحتوي على id يحتوي chat أو msg)
      var rowId = (headerRow.id || '') + (headerRow.getAttribute('data-type') || '');
      if (rowId.toLowerCase().includes('chat') || rowId.toLowerCase().includes('msg')) return;

      headerRow.style.background = '#fff';

      var allSpans = headerRow.querySelectorAll('span, div');
      allSpans.forEach(function(el) {
        var txt = (el.textContent || '').trim();
        if (
          txt === 'حجم الخط' ||
          txt === 'حجم خط' ||
          txt === 'Font Size' ||
          txt === 'حجم خط الاسم'
        ) {
          if (el.children.length === 0) {
            el.textContent = 'حجم خط الاسم';
          }
        }
      });

      var badges = headerRow.querySelectorAll('[id^="pref-fs-badge"]');
      badges.forEach(function(b) { b.style.display = 'none'; });

      var allEls = headerRow.querySelectorAll('*');
      allEls.forEach(function(el) {
        var txt = (el.textContent || '').trim();
        if (/^\d+px$/.test(txt) && el.children.length === 0) {
          el.style.display = 'none';
        }
      });

      var descDivs = headerRow.querySelectorAll('div');
      descDivs.forEach(function(d) {
        var txt = d.textContent || '';
        if (txt.includes('تعديل حجم خط') || txt.includes('في الدردشة')) {
          d.style.display = 'none';
        }
      });

      var card = headerRow.parentElement;
      if (card) {
        card.style.border = '1.5px solid #e2e8f0';
        card.style.background = '#fff';
      }

      var bigIconWraps = headerRow.querySelectorAll('div[style*="border-radius:12px"], div[style*="border-radius: 12px"]');
      bigIconWraps.forEach(function(wrap) {
        if (wrap.querySelector('i.fa-text-height')) {
          wrap.style.background = '#f1f5f9';
          wrap.style.border = '1.5px solid #e2e8f0';
          var ic = wrap.querySelector('i');
          if (ic) ic.style.color = '#64748b';
        }
      });
    });

    // Slider accent رمادي - الاسم فقط (min=12)
    var sliders = overlay.querySelectorAll('input[type="range"]');
    sliders.forEach(function(sl) {
      if (sl.min === '12') {
        sl.style.accentColor = '#64748b';
      }
    });

    // أزرار الأحجام السريعة للاسم
    var quickBtns = overlay.querySelectorAll('[id^="pref-fs-quick-"]');
    quickBtns.forEach(function(btn) {
      btn.style.borderColor = '#e2e8f0';
      btn.style.background = '#f8fafc';
      btn.style.color = '#64748b';

      btn.addEventListener('click', function() {
        quickBtns.forEach(function(b) {
          b.style.borderColor = '#e2e8f0';
          b.style.background = '#f8fafc';
          b.style.color = '#64748b';
        });
        btn.style.borderColor = '#64748b';
        btn.style.background = '#f1f5f9';
        btn.style.color = '#475569';
      });
    });

    var valEl = overlay.querySelector('#pref-fs-val');
    if (valEl) valEl.style.color = '#374151';

    // زر الحفظ أسود
    var saveBtns = overlay.querySelectorAll('button');
    saveBtns.forEach(function(btn) {
      var txt = (btn.textContent || '').trim();
      if (txt.includes('حفظ')) {
        btn.style.background = 'linear-gradient(135deg,#111827,#1f2937)';
        btn.style.boxShadow = '0 4px 14px rgba(15,23,42,0.22)';
        btn.style.border = '1px solid #111827';
        btn.style.color = '#fff';
      }
    });
  }

  // ===================================================
  // ② زر حجم خط الدردشة
  // ===================================================
  function applyChatFontSizePatch(overlay) {
    if (!overlay) return;

    // البحث عن زر حجم خط الدردشة بكل الطرق الممكنة
    // يكون له id يحتوي على chat أو msg أو يحتوي نص "حجم خط الدردشة" أو "حجم خط الرسائل"
    var allHeaderRows = overlay.querySelectorAll('[style*="cursor:pointer"]');

    allHeaderRows.forEach(function(headerRow) {
      var fullText = (headerRow.textContent || '').trim();

      // تحقق أن هذا الزر يخص الدردشة
      var isChatBtn =
      fullText.includes('حجم خط الدردشة') ||
      fullText.includes('الدردشة') ||
        fullText.includes('الرسائل') ||
        fullText.includes('الرسالة') ||
        fullText.includes('chat') ||
        fullText.includes('Chat') ||
        (headerRow.id || '').toLowerCase().includes('chat') ||
        (headerRow.id || '').toLowerCase().includes('msg');

      if (!isChatBtn) return;

      // تأكد أنه يحتوي أيقونة نوع text-height
      var hasTextHeightIcon = headerRow.querySelector('.fa-text-height, .fa-font, .fa-paragraph');
      if (!hasTextHeightIcon) return;

      // ===== فرض الرمادي الكامل على جميع الأيقونات =====
      var allIcons = headerRow.querySelectorAll('i');
      allIcons.forEach(function(ic) {
        ic.style.color = '#64748b';
        ic.style.backgroundImage = 'none';
        ic.style.webkitTextFillColor = '#64748b';
        ic.style.webkitBackgroundClip = 'unset';
        ic.style.backgroundClip = 'unset';
      });

      // خلفية بيضاء بدون gradient
      headerRow.style.background = '#fff';
      headerRow.style.backgroundImage = 'none';

      // ===== تغيير الاسم إلى "حجم خط الدردشة" =====
      var allEls = headerRow.querySelectorAll('span, div');
      allEls.forEach(function(el) {
        var txt = (el.textContent || '').trim();
        if (el.children.length === 0 && (
          txt.includes('حجم') ||
          txt.includes('Font') ||
          txt.includes('خط')
        )) {
          // تأكد أنه ليس badge رقمي
          if (!/^\d+px$/.test(txt)) {
            el.textContent = 'حجم خط الدردشة';
          }
        }
      });

      // إخفاء badge رقمي (مثل 14px)
      var allChildren = headerRow.querySelectorAll('*');
      allChildren.forEach(function(el) {
        var txt = (el.textContent || '').trim();
        if (/^\d+px$/.test(txt) && el.children.length === 0) {
          el.style.display = 'none';
        }
      });

      // ===== إزالة النص الوصفي داخل headerRow =====
      var descDivs = headerRow.querySelectorAll('div, span, p');
      descDivs.forEach(function(d) {
        var txt = (d.textContent || '').trim();
        if (d.children.length === 0 && txt !== 'حجم خط الدردشة' && txt.length > 3 && !/^\d+px$/.test(txt)) {
          d.style.display = 'none';
        }
      });

      // ===== إخفاء النص من تحت الزر (خارج headerRow) =====
      var cardParent = headerRow.parentElement;
      if (cardParent) {
        var allCardEls = cardParent.querySelectorAll('div, span, p');
        allCardEls.forEach(function(el) {
          if (el === headerRow || headerRow.contains(el)) return;
          var txt = (el.textContent || '').trim();
          if (el.children.length === 0 && txt.length > 0) {
            el.style.display = 'none';
          }
        });
        // فرض الرمادي على الكارد بدون gradient
        cardParent.style.border = '1.5px solid #e2e8f0';
        cardParent.style.background = '#fff';
        cardParent.style.backgroundImage = 'none';
      }

      // ===== الأيقونة الكبيرة رمادية بالكامل =====
      var bigIconWraps = headerRow.querySelectorAll('div[style*="border-radius:12px"], div[style*="border-radius: 12px"]');
      bigIconWraps.forEach(function(wrap) {
        wrap.style.background = '#f1f5f9';
        wrap.style.backgroundImage = 'none';
        wrap.style.border = '1.5px solid #e2e8f0';
        var ic = wrap.querySelector('i');
        if (ic) {
          ic.style.color = '#64748b';
          ic.style.backgroundImage = 'none';
          ic.style.webkitTextFillColor = '#64748b';
          ic.style.webkitBackgroundClip = 'unset';
          ic.style.backgroundClip = 'unset';
        }
      });
    });

    // ===== Slider accent رمادي - الدردشة =====
    // زر الدردشة عادةً له min=10 أو min=8 أو min=11
    var sliders = overlay.querySelectorAll('input[type="range"]');
    sliders.forEach(function(sl) {
      // كل الـ sliders تصبح رمادية
      sl.style.accentColor = '#64748b';
    });

    // أزرار الأحجام السريعة للدردشة
    var chatQuickBtns = overlay.querySelectorAll('[id^="pref-chat-fs-quick-"], [id^="pref-msg-fs-quick-"], [id*="chat"][id*="quick"]');
    chatQuickBtns.forEach(function(btn) {
      btn.style.borderColor = '#e2e8f0';
      btn.style.background = '#f8fafc';
      btn.style.color = '#64748b';

      btn.addEventListener('click', function() {
        chatQuickBtns.forEach(function(b) {
          b.style.borderColor = '#e2e8f0';
          b.style.background = '#f8fafc';
          b.style.color = '#64748b';
        });
        btn.style.borderColor = '#64748b';
        btn.style.background = '#f1f5f9';
        btn.style.color = '#475569';
      });
    });

    // عداد القيمة أسود
    var chatValEl = overlay.querySelector('#pref-chat-fs-val, #pref-msg-fs-val, [id*="chat"][id*="val"]');
    if (chatValEl) chatValEl.style.color = '#374151';

    // زر الحفظ أسود
    var saveBtns = overlay.querySelectorAll('button');
    saveBtns.forEach(function(btn) {
      var txt = (btn.textContent || '').trim();
      if (txt.includes('حفظ')) {
        btn.style.background = 'linear-gradient(135deg,#111827,#1f2937)';
        btn.style.boxShadow = '0 4px 14px rgba(15,23,42,0.22)';
        btn.style.border = '1px solid #111827';
        btn.style.color = '#fff';
      }
    });
  }

  // ===================================================
  // تصغير نافذة حجم خط الاسم
  // ===================================================
  function shrinkNameFontSizePanel() {
    var overlay = document.getElementById('preferences-overlay');
    if (!overlay) return;

    var box = overlay.querySelector('div[style*="border-radius:22px"]');
    if (box) {
      box.style.maxWidth = '320px';
      box.style.width = '90vw';
    }

    var fsOptions = document.getElementById('pref-fs-options');
    if (fsOptions) {
      fsOptions.style.padding = '12px 14px 14px';
    }

    var sliderWrap = overlay.querySelector('input[type="range"][min="12"]');
    if (sliderWrap && sliderWrap.parentElement) {
      sliderWrap.parentElement.style.marginBottom = '10px';
    }

    applyNameFontSizePatch(overlay);
  }

  // ===================================================
  // تصغير نافذة حجم خط الدردشة
  // ===================================================
  function shrinkChatFontSizePanel() {
    var overlay = document.getElementById('preferences-overlay');
    if (!overlay) return;

    var box = overlay.querySelector('div[style*="border-radius:22px"]');
    if (box) {
      box.style.maxWidth = '320px';
      box.style.width = '90vw';
    }

    var chatFsOptions = document.getElementById('pref-chat-fs-options') ||
                        document.getElementById('pref-msg-fs-options');
    if (chatFsOptions) {
      chatFsOptions.style.padding = '12px 14px 14px';
    }

    applyChatFontSizePatch(overlay);
  }

  // ===================================================
  // مراقبة فتح نوافذ الخيارات
  // ===================================================
  var _fsObserver = new MutationObserver(function(mutations) {
    mutations.forEach(function(mutation) {
      if (mutation.type === 'attributes' && mutation.attributeName === 'style') {
        var target = mutation.target;
        // نافذة حجم خط الاسم
        if (target.id === 'pref-fs-options' && target.style.display !== 'none') {
          setTimeout(shrinkNameFontSizePanel, 20);
        }
        // نافذة حجم خط الدردشة
        if (
          (target.id === 'pref-chat-fs-options' || target.id === 'pref-msg-fs-options') &&
          target.style.display !== 'none'
        ) {
          setTimeout(shrinkChatFontSizePanel, 20);
        }
      }
    });
  });

  // ===================================================
  // مراقبة ظهور preferences-overlay في DOM
  // ===================================================
  var _bodyObserver = new MutationObserver(function(mutations) {
    mutations.forEach(function(mutation) {
      mutation.addedNodes.forEach(function(node) {
        if (node.id === 'preferences-overlay') {
          setTimeout(function() {
            // مراقبة فتح كلا النافذتين
            var fsOpts = document.getElementById('pref-fs-options');
            if (fsOpts) _fsObserver.observe(fsOpts, { attributes: true, attributeFilter: ['style'] });

            var chatFsOpts = document.getElementById('pref-chat-fs-options') ||
                             document.getElementById('pref-msg-fs-options');
            if (chatFsOpts) _fsObserver.observe(chatFsOpts, { attributes: true, attributeFilter: ['style'] });

            // مراقبة أي عنصر في الـ overlay يتغير (لاكتشاف الفتح)
            _fsObserver.observe(node, { childList: true, subtree: true, attributes: true, attributeFilter: ['style'] });

            applyNameFontSizePatch(node);
            applyChatFontSizePatch(node);
          }, 50);
        }
      });
    });
  });
  _bodyObserver.observe(document.body, { childList: true });

  // ===================================================
  // مراقب إضافي لإخفاء badges والنصوص الوصفية
  // ===================================================
  var _prefObserver = new MutationObserver(function(mutations) {
    mutations.forEach(function(mutation) {
      mutation.addedNodes.forEach(function(node) {
        if (node.id === 'preferences-overlay') {
          setTimeout(function() {
            // إخفاء كل badges الأرقام
            var badges = node.querySelectorAll('[id^="pref-fs-badge"], [id*="chat"][id*="badge"], [id*="msg"][id*="badge"]');
            badges.forEach(function(b) { b.style.display = 'none'; });

            // إخفاء أي عنصر نصي يحتوي فقط على رقم+px
            var allDivs = node.querySelectorAll('div, span');
            allDivs.forEach(function(d) {
              var txt = (d.textContent || '').trim();
              if (/^\d+px$/.test(txt) && d.children.length === 0) {
                d.style.display = 'none';
              }
              if (
                txt === 'تعديل حجم خط الاسم في الدردشة' ||
                txt === 'تعديل حجم خط الدردشة' ||
                txt === 'تعديل حجم خط الرسائل'
              ) {
                d.style.display = 'none';
              }
            });

            applyNameFontSizePatch(node);
            applyChatFontSizePatch(node);
          }, 10);
        }
      });
    });
  });
  _prefObserver.observe(document.body, { childList: true });

})();

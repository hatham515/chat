// stickers-patch.js v34
// ═══════════════════════════════════════════════════════════════
// الإصلاح الجذري: picker داخل .input-area بـ position:absolute
// يظهر فوق حقل الكتابة داخل الشات تماماً
// ═══════════════════════════════════════════════════════════════

(function () {
  'use strict';
  if (window.__stickersPatchV34) return;
  window.__stickersPatchV34 = true;

  // ===== قائمة الإيموجيات =====
  var EMOJIS = [
    'https://www.ap9ap.com/emoticon/118.gif',
    'https://www.ap9ap.com/emoticon/117.gif',
    'https://www.ap9ap.com/emoticon/116.gif',
    'https://www.ap9ap.com/emoticon/115.png',
    'https://www.ap9ap.com/emoticon/114.gif',
    'https://www.ap9ap.com/emoticon/131.gif',
    'https://www.ap9ap.com/emoticon/130.gif',
    'https://www.ap9ap.com/emoticon/129.gif',
    'https://www.ap9ap.com/emoticon/128.gif',
    'https://www.ap9ap.com/emoticon/127.gif',
    'https://www.ap9ap.com/emoticon/126.gif',
    'https://www.ap9ap.com/emoticon/125.gif',
    'https://www.ap9ap.com/emoticon/133.gif',
    'https://www.ap9ap.com/emoticon/134.gif',
    'https://www.ap9ap.com/emoticon/136.gif',
    'https://www.ap9ap.com/emoticon/137.gif',
    'https://www.ap9ap.com/emoticon/138.gif',
    'https://www.ap9ap.com/emoticon/143.gif',
    'https://www.ap9ap.com/emoticon/144.gif',
    'https://www.ap9ap.com/emoticon/23.gif',
    'https://www.ap9ap.com/emoticon/24.gif',
    'https://www.ap9ap.com/emoticon/25.gif',
    'https://www.ap9ap.com/emoticon/26.gif',
    'https://www.ap9ap.com/emoticon/27.gif',
    'https://www.ap9ap.com/emoticon/28.gif',
    'https://www.ap9ap.com/emoticon/29.gif',
    'https://www.ap9ap.com/emoticon/30.gif',
    'https://www.ap9ap.com/emoticon/37.gif',
    'https://www.ap9ap.com/emoticon/36.gif',
    'https://www.ap9ap.com/emoticon/35.gif',
    'https://www.ap9ap.com/emoticon/34.gif',
    'https://www.ap9ap.com/emoticon/33.gif',
    'https://www.ap9ap.com/emoticon/32.gif',
    'https://www.ap9ap.com/emoticon/31.gif',
    'https://www.ap9ap.com/emoticon/38.gif',
    'https://www.ap9ap.com/emoticon/39.gif',
    'https://www.ap9ap.com/emoticon/40.gif',
    'https://www.ap9ap.com/emoticon/41.gif',
    'https://www.ap9ap.com/emoticon/42.gif',
    'https://www.ap9ap.com/emoticon/43.gif',
    'https://www.ap9ap.com/emoticon/51.gif',
    'https://www.ap9ap.com/emoticon/50.gif',
    'https://www.ap9ap.com/emoticon/49.gif',
    'https://www.ap9ap.com/emoticon/48.gif',
    'https://www.ap9ap.com/emoticon/47.gif',
    'https://www.ap9ap.com/emoticon/46.gif',
    'https://www.ap9ap.com/emoticon/44.gif',
    'https://www.ap9ap.com/emoticon/52.gif',
    'https://www.ap9ap.com/emoticon/53.gif',
    'https://www.ap9ap.com/emoticon/54.gif',
    'https://www.ap9ap.com/emoticon/55.gif',
    'https://www.ap9ap.com/emoticon/56.gif',
    'https://www.ap9ap.com/emoticon/57.gif',
    'https://www.ap9ap.com/emoticon/58.gif',
    'https://www.ap9ap.com/emoticon/67.gif',
    'https://www.ap9ap.com/emoticon/76.gif',
    'https://www.ap9ap.com/emoticon/74.gif',
    'https://www.ap9ap.com/emoticon/73.gif',
    'https://www.ap9ap.com/emoticon/72.gif',
    'https://www.ap9ap.com/emoticon/63.gif',
    'https://www.ap9ap.com/emoticon/62.gif',
    'https://www.ap9ap.com/emoticon/70.gif',
    'https://www.ap9ap.com/emoticon/61.gif',
    'https://www.ap9ap.com/emoticon/60.gif',
    'https://www.ap9ap.com/emoticon/59.gif',
    'https://www.ap9ap.com/emoticon/69.gif',
    'https://www.ap9ap.com/emoticon/68.gif',
    'https://www.ap9ap.com/emoticon/84.gif',
    'https://www.ap9ap.com/emoticon/83.gif',
    'https://www.ap9ap.com/emoticon/82.gif',
    'https://www.ap9ap.com/emoticon/81.gif',
    'https://www.ap9ap.com/emoticon/80.gif',
    'https://www.ap9ap.com/emoticon/79.gif',
    'https://www.ap9ap.com/emoticon/78.gif',
    'https://www.ap9ap.com/emoticon/77.gif',
    'https://www.ap9ap.com/emoticon/85.gif',
    'https://www.ap9ap.com/emoticon/86.gif',
    'https://www.ap9ap.com/emoticon/87.gif',
    'https://www.ap9ap.com/emoticon/88.gif',
    'https://www.ap9ap.com/emoticon/89.gif',
    'https://www.ap9ap.com/emoticon/91.gif',
    'https://www.ap9ap.com/emoticon/92.gif',
    'https://www.ap9ap.com/emoticon/93.gif',
    'https://www.ap9ap.com/emoticon/94.gif',
    'https://www.ap9ap.com/emoticon/95.gif',
    'https://www.ap9ap.com/emoticon/96.png',
    'https://www.ap9ap.com/emoticon/97.gif',
    'https://www.ap9ap.com/emoticon/98.gif'
  ];

  var pickerVisible = false;
  var PICKER_ID = 'v34-emoji-picker';

  // ===== CSS =====
  function injectCSS() {
    if (document.getElementById('v34-emoji-css')) return;
    var s = document.createElement('style');
    s.id = 'v34-emoji-css';
    s.textContent = [
      /* الأب يجب أن يكون position:relative */
      '.input-area {',
      '  position: relative !important;',
      '}',

      /* الـ picker داخل .input-area */
      '#' + PICKER_ID + ' {',
      '  position: absolute !important;',
      '  bottom: 100% !important;',
      '  right: 4px !important;',
      '  left: auto !important;',
      '  top: auto !important;',
      '  background: #ffffff !important;',
      '  border: 1px solid #e2e8f0 !important;',
      '  border-radius: 14px !important;',
      '  box-shadow: 0 -4px 24px rgba(0,0,0,0.18), 0 2px 8px rgba(0,0,0,0.10) !important;',
      '  z-index: 99999 !important;',
      '  overflow: hidden !important;',
      '  direction: rtl !important;',
      '  width: 272px !important;',
      '  max-width: calc(100% - 8px) !important;',
      '  margin-bottom: 6px !important;',
      '  display: none;',
      '}',

      '#' + PICKER_ID + '.ep-open {',
      '  display: block !important;',
      '}',

      '#' + PICKER_ID + ' .ep-head {',
      '  display: flex !important;',
      '  align-items: center !important;',
      '  justify-content: space-between !important;',
      '  padding: 8px 10px 6px !important;',
      '  border-bottom: 1px solid #f1f5f9 !important;',
      '  background: #f8fafc !important;',
      '}',

      '#' + PICKER_ID + ' .ep-head span {',
      '  font-family: Cairo, Almarai, sans-serif !important;',
      '  font-size: 12px !important;',
      '  font-weight: 700 !important;',
      '  color: #475569 !important;',
      '}',

      '#' + PICKER_ID + ' .ep-close {',
      '  width: 22px !important; height: 22px !important;',
      '  border: none !important; background: transparent !important;',
      '  cursor: pointer !important; font-size: 14px !important;',
      '  color: #94a3b8 !important; border-radius: 50% !important;',
      '  display: flex !important; align-items: center !important;',
      '  justify-content: center !important; padding: 0 !important;',
      '}',

      '#' + PICKER_ID + ' .ep-close:hover {',
      '  background: #fee2e2 !important;',
      '  color: #ef4444 !important;',
      '}',

      '#' + PICKER_ID + ' .ep-grid {',
      '  display: grid !important;',
      '  grid-template-columns: repeat(7, 1fr) !important;',
      '  gap: 3px !important;',
      '  padding: 8px !important;',
      '  max-height: 220px !important;',
      '  overflow-y: auto !important;',
      '  box-sizing: border-box !important;',
      '}',

      '#' + PICKER_ID + ' .ep-grid::-webkit-scrollbar { width: 3px; }',
      '#' + PICKER_ID + ' .ep-grid::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 4px; }',

      '#' + PICKER_ID + ' .ep-btn {',
      '  aspect-ratio: 1 !important;',
      '  border: 1px solid transparent !important;',
      '  border-radius: 6px !important;',
      '  background: transparent !important;',
      '  cursor: pointer !important;',
      '  padding: 2px !important;',
      '  display: flex !important;',
      '  align-items: center !important;',
      '  justify-content: center !important;',
      '  transition: all 0.1s !important;',
      '}',

      '#' + PICKER_ID + ' .ep-btn:hover {',
      '  border-color: #3b82f6 !important;',
      '  background: rgba(59,130,246,0.08) !important;',
      '  transform: scale(1.18) !important;',
      '}',

      '#' + PICKER_ID + ' .ep-btn img {',
      '  width: 100% !important; height: 100% !important;',
      '  object-fit: contain !important;',
      '  border-radius: 3px !important;',
      '  pointer-events: none !important;',
      '  display: block !important;',
      '}',

      'img.chat-omoji {',
      '  width: 32px !important; height: 32px !important;',
      '  object-fit: contain !important;',
      '  vertical-align: middle !important;',
      '  cursor: pointer !important;',
      '  display: inline-block !important;',
      '}'
    ].join('\n');
    document.head.appendChild(s);
  }

  // ===== بناء الـ picker داخل .input-area =====
  function buildPicker() {
    if (document.getElementById(PICKER_ID)) return;

    // نضع الـ picker داخل .input-area مباشرة
    var inputArea = document.querySelector('.input-area');
    if (!inputArea) {
      // fallback: نحاول بعد قليل
      setTimeout(buildPicker, 500);
      return;
    }

    var picker = document.createElement('div');
    picker.id = PICKER_ID;

    // رأس القائمة
    var head = document.createElement('div');
    head.className = 'ep-head';

    var title = document.createElement('span');
    title.textContent = '😊 الإيموجيات';

    var closeBtn = document.createElement('button');
    closeBtn.className = 'ep-close';
    closeBtn.innerHTML = '✕';
    closeBtn.type = 'button';
    closeBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      hidePicker();
    });

    head.appendChild(title);
    head.appendChild(closeBtn);

    // شبكة الإيموجيات
    var grid = document.createElement('div');
    grid.className = 'ep-grid';

    EMOJIS.forEach(function (url, idx) {
      var code = ':' + (idx + 1) + '/:';
      var btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'ep-btn';
      btn.title = code;

      var img = document.createElement('img');
      img.src = url;
      img.alt = code;
      img.loading = 'lazy';
      img.onerror = function () { btn.style.display = 'none'; };

      btn.appendChild(img);
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        hidePicker();
        insertCode(code);
      });
      grid.appendChild(btn);
    });

    picker.appendChild(head);
    picker.appendChild(grid);

    // أضف الـ picker داخل .input-area كأول عنصر
    inputArea.insertBefore(picker, inputArea.firstChild);
    console.log('✅ stickers v34: picker أُنشئ داخل .input-area');
  }

  // ===== إدراج كود في الحقل =====
  function insertCode(code) {
    var input = document.getElementById('message-input');
    if (!input) return;
    var cur = input.value;
    var sep = (cur && !cur.endsWith(' ')) ? ' ' : '';
    input.value = cur + sep + code + ' ';
    input.focus();
    input.dispatchEvent(new Event('input', { bubbles: true }));
    var cc = document.getElementById('char-count');
    if (cc) {
      var max = parseInt(input.getAttribute('maxlength') || '300', 10);
      cc.textContent = max - input.value.length;
    }
  }

  // ===== إظهار/إخفاء =====
  function showPicker() {
    // تأكد أن الـ picker موجود داخل .input-area
    var existing = document.getElementById(PICKER_ID);
    if (!existing) {
      buildPicker();
      setTimeout(function () {
        var p = document.getElementById(PICKER_ID);
        if (p) { p.classList.add('ep-open'); pickerVisible = true; }
      }, 100);
      return;
    }

    // تحقق أنه داخل .input-area (لو main.js أعاد بناء الـ DOM)
    var inputArea = document.querySelector('.input-area');
    if (inputArea && !inputArea.contains(existing)) {
      existing.remove();
      buildPicker();
      setTimeout(function () {
        var p = document.getElementById(PICKER_ID);
        if (p) { p.classList.add('ep-open'); pickerVisible = true; }
      }, 100);
      return;
    }

    existing.classList.add('ep-open');
    pickerVisible = true;
    console.log('✅ stickers v34: picker مفتوح (داخل .input-area)');
  }

  function hidePicker() {
    var p = document.getElementById(PICKER_ID);
    if (p) p.classList.remove('ep-open');
    pickerVisible = false;
  }

  // ===== استبدال زر الإيموجي الأصلي بنسخة نظيفة =====
  function hijackOriginalButton() {
    var btn = document.getElementById('emoji-toggle');
    if (!btn || btn.__v34hijacked) return;

    var clone = btn.cloneNode(true);
    clone.__v34hijacked = true;
    btn.parentNode.replaceChild(clone, btn);

    clone.addEventListener('click', function (e) {
      e.stopImmediatePropagation();
      e.stopPropagation();
      e.preventDefault();
      if (pickerVisible) { hidePicker(); } else { showPicker(); }
    }, true);

    clone.addEventListener('touchend', function (e) {
      e.stopImmediatePropagation();
      e.stopPropagation();
      e.preventDefault();
      if (pickerVisible) { hidePicker(); } else { showPicker(); }
    }, { capture: true, passive: false });

    console.log('✅ stickers v34: emoji-toggle مُستبدل');
  }

  // ===== fallback على document =====
  function bindDocumentFallback() {
    if (window.__v34docBound) return;
    window.__v34docBound = true;

    document.addEventListener('click', function (e) {
      var t = e.target;
      if (!t) return;
      var isEmojiBtn = (
        t.id === 'emoji-toggle' ||
        (t.closest && t.closest('#emoji-toggle'))
      );
      if (!isEmojiBtn) return;

      e.stopImmediatePropagation();
      e.stopPropagation();
      e.preventDefault();

      if (pickerVisible) { hidePicker(); } else { showPicker(); }
    }, true);
  }

  // ===== إغلاق عند الضغط خارجاً =====
  function initOutsideClick() {
    if (window.__v34outsideBound) return;
    window.__v34outsideBound = true;

    document.addEventListener('mousedown', function (e) {
      if (!pickerVisible) return;
      var p = document.getElementById(PICKER_ID);
      var b = document.getElementById('emoji-toggle');
      if (!p) return;
      if (!p.contains(e.target) && !(b && b.contains(e.target))) hidePicker();
    }, true);

    document.addEventListener('touchstart', function (e) {
      if (!pickerVisible) return;
      var p = document.getElementById(PICKER_ID);
      var b = document.getElementById('emoji-toggle');
      if (!p) return;
      if (!p.contains(e.target) && !(b && b.contains(e.target))) hidePicker();
    }, { capture: true, passive: true });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') hidePicker();
    });
  }

  // ===== تحويل كودات الإيموجيات إلى صور =====
  function decodeOmojiCodes(text) {
    if (!text || typeof text !== 'string') return text || '';
    if (text.indexOf('/:') === -1) return text;
    if (text.indexOf('chat-omoji') !== -1) return text;
    return text.replace(/:([0-9]+)\/:[\u200c]?/g, function (match, n) {
      var idx = parseInt(n, 10);
      if (isNaN(idx) || idx < 1 || idx > EMOJIS.length) return match;
      var url = EMOJIS[idx - 1];
      return '<img src="' + url + '"'
        + ' alt=":' + idx + '/:"'
        + ' class="chat-omoji"'
        + ' data-omoji-idx="' + idx + '"'
        + ' style="width:32px;height:32px;object-fit:contain;vertical-align:middle;cursor:pointer;display:inline-block;"'
        + ' onerror="this.style.display=\'none\'"'
        + '>';
    });
  }
  window.decodeOmojiCodes = decodeOmojiCodes;

  // ===== dedup =====
  function dedup(bubble) {
    if (!bubble || bubble.__deduped) return;
    var imgs = bubble.querySelectorAll('img.chat-omoji');
    if (imgs.length < 2) return;
    var prev = null; var streak = 1;
    imgs.forEach(function (img) {
      var idx = img.getAttribute('data-omoji-idx');
      if (prev && idx && prev.idx === idx) {
        streak++;
        var sib = prev.el.nextSibling;
        while (sib) {
          if (sib === img) { if (streak > 1) { img.remove(); return; } break; }
          if (sib.nodeType === 3 && sib.textContent.trim()) break;
          sib = sib.nextSibling;
        }
      } else { streak = 1; }
      prev = { el: img, idx: idx };
    });
    bubble.__deduped = true;
  }

  // ===== تحويل عقد نصية =====
  var CODE_RE = new RegExp(':([0-9]+)/:', 'g');
  function convertTextNodes(el) {
    if (!el) return;
    var walker = document.createTreeWalker(el, 4, null, false);
    var nodes = []; var n;
    while ((n = walker.nextNode())) {
      CODE_RE.lastIndex = 0;
      if (CODE_RE.test(n.textContent)) nodes.push(n);
    }
    nodes.forEach(function (tn) {
      var html = decodeOmojiCodes(tn.textContent);
      if (html === tn.textContent) return;
      var span = document.createElement('span');
      span.innerHTML = html;
      tn.parentNode.replaceChild(span, tn);
    });
  }

  // ===== MutationObserver =====
  var cleanTimer = null; var pending = [];
  function scheduleClean(node) {
    pending.push(node);
    if (cleanTimer) return;
    cleanTimer = setTimeout(function () {
      cleanTimer = null;
      var list = pending.splice(0);
      list.forEach(function (b) {
        try { convertTextNodes(b); dedup(b); } catch (e) {}
      });
    }, 80);
  }

  function startObserver() {
    var c = document.getElementById('messages-container');
    if (!c || c.__v34obs) return;
    c.__v34obs = true;
    new MutationObserver(function (muts) {
      muts.forEach(function (m) {
        m.addedNodes.forEach(function (node) {
          if (node.nodeType !== 1) return;
          if ((node.textContent && node.textContent.indexOf('/:') !== -1) ||
              (node.querySelector && node.querySelector('img.chat-omoji'))) {
            scheduleClean(node);
          }
        });
      });
    }).observe(c, { childList: true, subtree: true });
  }

  // ===== نقر إيموجيات الدردشة → إضافة للحقل =====
  function bindChatClicks() {
    var c = document.getElementById('messages-container');
    if (!c || c.__v34delegated) return;
    c.__v34delegated = true;
    c.addEventListener('click', function (e) {
      var img = e.target;
      if (!img || img.tagName !== 'IMG') return;
      var idx = img.getAttribute('data-omoji-idx');
      if (!idx) return;
      insertCode(':' + idx + '/:');
      e.stopPropagation();
    });
  }

  // ===== مراقبة دورية: إعادة hijack لو main.js أعاد إنشاء الزر =====
  function watchAndRehijack() {
    setInterval(function () {
      // إعادة hijack الزر لو تجدد
      var btn = document.getElementById('emoji-toggle');
      if (btn && !btn.__v34hijacked) {
        hijackOriginalButton();
      }

      // إعادة بناء الـ picker لو .input-area تجددت وفقد الـ picker
      var p = document.getElementById(PICKER_ID);
      var inputArea = document.querySelector('.input-area');
      if (inputArea && (!p || !inputArea.contains(p))) {
        if (p) p.remove();
        buildPicker();
      }
    }, 1000);
  }

  // ===== تشغيل =====
  function init() {
    injectCSS();
    buildPicker();
    bindDocumentFallback();
    hijackOriginalButton();
    initOutsideClick();
    bindChatClicks();
    startObserver();
    watchAndRehijack();
    console.log('✅ stickers-patch v34: ' + EMOJIS.length + ' إيموجي | picker داخل .input-area');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function () { setTimeout(init, 500); });
  } else {
    setTimeout(init, 500);
  }

  setTimeout(function () { hijackOriginalButton(); buildPicker(); }, 2500);
  setTimeout(function () { hijackOriginalButton(); }, 4000);

  // وظائف عامة
  window.showStickerPicker = showPicker;
  window.openEmojiPicker   = showPicker;
  window.closeEmojiPicker  = hidePicker;
  window.insertOmojiCode   = insertCode;

})();

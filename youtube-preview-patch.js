/**
 * youtube-preview-patch.js v2
 * ============================
 * يحوّل روابط يوتيوب في الدردشة إلى بطاقة قابلة للنقر
 * عند الضغط: يفتح مشغّل مضمّن (inline) داخل الرسالة نفسها
 * المستخدم يرى الدردشة ويسمع الأغنية في نفس الوقت ✅
 * ✅ الدردشة العامة
 * ✅ الرسائل الخاصة (PM)
 */
(function () {
  'use strict';

  if (window.__ytPreviewPatchV2) return;
  window.__ytPreviewPatchV2 = true;

  // ─────────────────────────────────────────────
  //  نمط يوتيوب
  // ─────────────────────────────────────────────
  function freshPattern() {
    return /https?:\/\/(?:www\.|m\.)?(?:youtube\.com\/(?:watch\?(?:[^"'\s]*&)?v=|embed\/|v\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})(?:[^\s<"']*)?/gi;
  }

  function extractVideoId(url) {
    var m = url.match(/(?:youtube\.com\/(?:watch\?(?:[^"'\s]*&)?v=|embed\/|v\/|shorts\/)|youtu\.be\/)([a-zA-Z0-9_-]{11})/i);
    return m ? m[1] : null;
  }

  // ─────────────────────────────────────────────
  //  CSS
  // ─────────────────────────────────────────────
  function injectCSS() {
    if (document.getElementById('yt-preview-css')) return;
    var s = document.createElement('style');
    s.id = 'yt-preview-css';
    s.textContent = [
      /* ── البطاقة ── */
      '.yt-card {',
      '  display: inline-flex !important;',
      '  align-items: center;',
      '  gap: 9px;',
      '  background: linear-gradient(135deg,#ff1a1a,#cc0000);',
      '  border-radius: 12px;',
      '  padding: 7px 12px 7px 10px;',
      '  cursor: pointer;',
      '  margin: 4px 0;',
      '  max-width: 240px;',
      '  width: fit-content;',
      '  box-shadow: 0 3px 14px rgba(255,0,0,0.35);',
      '  transition: transform 0.18s, box-shadow 0.18s;',
      '  direction: rtl;',
      '  user-select: none;',
      '  -webkit-tap-highlight-color: transparent;',
      '}',
      '.yt-card:hover, .yt-card:active {',
      '  transform: scale(1.03);',
      '  box-shadow: 0 5px 22px rgba(255,0,0,0.5);',
      '}',
      '.yt-card-thumb {',
      '  position: relative;',
      '  width: 46px;',
      '  height: 34px;',
      '  border-radius: 7px;',
      '  overflow: hidden;',
      '  flex-shrink: 0;',
      '  background: #000;',
      '}',
      '.yt-card-thumb img {',
      '  width: 100%;',
      '  height: 100%;',
      '  object-fit: cover;',
      '  display: block;',
      '}',
      '.yt-card-play {',
      '  position: absolute;',
      '  inset: 0;',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '  background: rgba(0,0,0,0.38);',
      '}',
      '.yt-card-play-icon {',
      '  width: 0;',
      '  height: 0;',
      '  border-top: 6px solid transparent;',
      '  border-bottom: 6px solid transparent;',
      '  border-left: 10px solid white;',
      '  margin-left: 2px;',
      '  filter: drop-shadow(0 1px 3px rgba(0,0,0,0.5));',
      '}',
      '.yt-card-info { flex:1; min-width:0; }',
      '.yt-card-label {',
      '  color: #fff;',
      '  font-size: 12px;',
      '  font-weight: 800;',
      '  font-family: Cairo, Almarai, sans-serif;',
      '  display: flex;',
      '  align-items: center;',
      '  gap: 4px;',
      '}',
      '.yt-card-sub {',
      '  color: rgba(255,255,255,0.78);',
      '  font-size: 10px;',
      '  font-family: Cairo, Almarai, sans-serif;',
      '  margin-top: 2px;',
      '  white-space: nowrap;',
      '  overflow: hidden;',
      '  text-overflow: ellipsis;',
      '}',

      /* ── مشغّل مضمّن (inline player) ── */
      '.yt-inline-player {',
      '  display: block;',
      '  width: 100%;',
      '  max-width: 320px;',
      '  margin: 6px 0 2px;',
      '  border-radius: 14px;',
      '  overflow: hidden;',
      '  background: #000;',
      '  box-shadow: 0 4px 20px rgba(0,0,0,0.4);',
      '  position: relative;',
      '  animation: ytPlayerIn 0.22s ease;',
      '}',
      '@keyframes ytPlayerIn {',
      '  from { opacity:0; transform:scaleY(0.5) translateY(-10px); }',
      '  to   { opacity:1; transform:scaleY(1)   translateY(0); }',
      '}',
      '.yt-inline-player-head {',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: space-between;',
      '  background: linear-gradient(135deg,#ff1a1a,#cc0000);',
      '  padding: 5px 8px 5px 6px;',
      '  direction: rtl;',
      '}',
      '.yt-inline-player-title {',
      '  color: #fff;',
      '  font-size: 11px;',
      '  font-weight: 800;',
      '  font-family: Cairo, Almarai, sans-serif;',
      '  display: flex;',
      '  align-items: center;',
      '  gap: 5px;',
      '}',
      '.yt-inline-player-close {',
      '  background: rgba(255,255,255,0.2);',
      '  border: none;',
      '  border-radius: 50%;',
      '  width: 22px;',
      '  height: 22px;',
      '  color: #fff;',
      '  font-size: 12px;',
      '  cursor: pointer;',
      '  display: flex;',
      '  align-items: center;',
      '  justify-content: center;',
      '  transition: background 0.15s;',
      '  flex-shrink: 0;',
      '  font-family: monospace;',
      '}',
      '.yt-inline-player-close:hover { background: rgba(255,255,255,0.4); }',
      '.yt-inline-iframe-wrap {',
      '  position: relative;',
      '  padding-bottom: 56.25%;',
      '  height: 0;',
      '  overflow: hidden;',
      '}',
      '.yt-inline-iframe {',
      '  position: absolute;',
      '  top: 0; left: 0;',
      '  width: 100%;',
      '  height: 100%;',
      '  border: 0;',
      '}'
    ].join('\n');
    (document.head || document.body || document.documentElement).appendChild(s);
  }

  // ─────────────────────────────────────────────
  //  إنشاء مشغّل مضمّن (inline)
  // ─────────────────────────────────────────────
  function createInlinePlayer(videoId) {
    var wrap = document.createElement('div');
    wrap.className = 'yt-inline-player';
    wrap.setAttribute('data-yt-player', videoId);

    // شريط العنوان
    var head = document.createElement('div');
    head.className = 'yt-inline-player-head';

    var title = document.createElement('div');
    title.className = 'yt-inline-player-title';
    title.innerHTML = [
      '<svg width="14" height="10" viewBox="0 0 24 17" fill="white" style="flex-shrink:0;">',
        '<path d="M23.5 2.5S23.2.5 22.4.1C21.5-.4 20.5-.4 20 .1 16.7.4 12 .4 12 .4S7.3.4 4 .1C3.5-.4 2.5-.4 1.6.1.8.5.5 2.5.5 2.5S.2 4.8.2 8.5s.3 6 .3 6S.8 16.5 1.6 17c.9.5 2 .3 2.4.1 3.3-.3 8-.3 8-.3s4.7 0 8 .3c.4.2 1.5.4 2.4-.1.8-.4 1.1-2.4 1.1-2.4s.3-2.3.3-6-.3-6-.3-6z"/>',
        '<path d="M9.5 11.5v-6l6 3-6 3z" fill="#cc0000"/>',
      '</svg>',
      ' يوتيوب — يشتغل الآن 🎵'
    ].join('');

    var closeBtn = document.createElement('button');
    closeBtn.className = 'yt-inline-player-close';
    closeBtn.title = 'إغلاق المشغّل';
    closeBtn.textContent = '✕';

    head.appendChild(title);
    head.appendChild(closeBtn);

    // iframe
    var iframeWrap = document.createElement('div');
    iframeWrap.className = 'yt-inline-iframe-wrap';

    var iframe = document.createElement('iframe');
    iframe.className = 'yt-inline-iframe';
    iframe.src = 'https://www.youtube.com/embed/' + videoId + '?autoplay=1&rel=0&modestbranding=1';
    iframe.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; fullscreen';
    iframe.allowFullscreen = true;

    iframeWrap.appendChild(iframe);
    wrap.appendChild(head);
    wrap.appendChild(iframeWrap);

    // زر الإغلاق: يوقف الفيديو ويخفي المشغّل
    closeBtn.addEventListener('click', function () {
      iframe.src = '';
      wrap.style.animation = 'ytPlayerIn 0.18s ease reverse';
      setTimeout(function () {
        wrap.style.display = 'none';
      }, 160);
    });

    return wrap;
  }

  // ─────────────────────────────────────────────
  //  بناء بطاقة يوتيوب
  // ─────────────────────────────────────────────
  function buildCard(videoId) {
    var wrapper = document.createElement('span');
    wrapper.style.display = 'inline-block';
    wrapper.style.verticalAlign = 'top';

    var card = document.createElement('span');
    card.className = 'yt-card';
    card.setAttribute('data-yt-id', videoId);
    card.setAttribute('role', 'button');
    card.setAttribute('tabindex', '0');
    card.setAttribute('title', 'اضغط لتشغيل الفيديو هنا');

    var thumbUrl = 'https://img.youtube.com/vi/' + videoId + '/mqdefault.jpg';

    card.innerHTML = [
      '<div class="yt-card-thumb">',
        '<img src="' + thumbUrl + '" alt="" loading="lazy" onerror="this.style.display=\'none\'">',
        '<div class="yt-card-play">',
          '<div class="yt-card-play-icon"></div>',
        '</div>',
      '</div>',
      '<div class="yt-card-info">',
        '<div class="yt-card-label">',
          '<svg width="14" height="10" viewBox="0 0 24 17" fill="white" style="flex-shrink:0;">',
            '<path d="M23.5 2.5S23.2.5 22.4.1C21.5-.4 20.5-.4 20 .1 16.7.4 12 .4 12 .4S7.3.4 4 .1C3.5-.4 2.5-.4 1.6.1.8.5.5 2.5.5 2.5S.2 4.8.2 8.5s.3 6 .3 6S.8 16.5 1.6 17c.9.5 2 .3 2.4.1 3.3-.3 8-.3 8-.3s4.7 0 8 .3c.4.2 1.5.4 2.4-.1.8-.4 1.1-2.4 1.1-2.4s.3-2.3.3-6-.3-6-.3-6z"/>',
            '<path d="M9.5 11.5v-6l6 3-6 3z" fill="#cc0000"/>',
          '</svg>',
          'يوتيوب',
        '</div>',
        '<div class="yt-card-sub">اضغط لتشغيل الفيديو ▶</div>',
      '</div>'
    ].join('');

    // المشغّل المضمّن (مخفي في البداية)
    var player = createInlinePlayer(videoId);
    player.style.display = 'none';

    var playerOpen = false;

    function togglePlayer(e) {
      e.preventDefault();
      e.stopPropagation();

      if (!playerOpen) {
        // تشغيل
        player.style.display = 'block';
        // أعد السورس لو كان محذوف
        var iframe = player.querySelector('.yt-inline-iframe');
        if (iframe && !iframe.src) {
          iframe.src = 'https://www.youtube.com/embed/' + videoId + '?autoplay=1&rel=0&modestbranding=1';
        }
        card.style.opacity = '0.7';
        card.querySelector('.yt-card-sub').textContent = 'يشتغل الآن 🎵 — اضغط للإيقاف';
        playerOpen = true;
      } else {
        // إيقاف
        var iframeEl = player.querySelector('.yt-inline-iframe');
        if (iframeEl) iframeEl.src = '';
        player.style.display = 'none';
        card.style.opacity = '1';
        card.querySelector('.yt-card-sub').textContent = 'اضغط لتشغيل الفيديو ▶';
        playerOpen = false;
      }
    }

    // عند الضغط على زر الإغلاق في المشغّل → أعد حالة البطاقة
    var closeBtn = player.querySelector('.yt-inline-player-close');
    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        card.style.opacity = '1';
        card.querySelector('.yt-card-sub').textContent = 'اضغط لتشغيل الفيديو ▶';
        playerOpen = false;
      });
    }

    card.addEventListener('click', togglePlayer);
    card.addEventListener('touchend', togglePlayer, { passive: false });
    card.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') togglePlayer(e);
    });

    wrapper.appendChild(card);
    wrapper.appendChild(player);

    return wrapper;
  }

  // ─────────────────────────────────────────────
  //  معالجة عقدة نصية واحدة
  // ─────────────────────────────────────────────
  function processTextNode(textNode) {
    var text = textNode.nodeValue;
    if (!text) return false;

    var rx = freshPattern();
    if (!rx.test(text)) return false;

    var parent = textNode.parentNode;
    if (!parent) return false;

    if (parent.closest && parent.closest('.yt-card')) return false;
    if (parent.closest && parent.closest('.yt-inline-player')) return false;
    var tag = parent.tagName;
    if (tag === 'SCRIPT' || tag === 'STYLE' || tag === 'IFRAME' || tag === 'A') return false;

    var fragment = document.createDocumentFragment();
    var lastIndex = 0;

    rx.lastIndex = 0;
    var match;
    while ((match = rx.exec(text)) !== null) {
      if (match.index > lastIndex) {
        fragment.appendChild(document.createTextNode(text.slice(lastIndex, match.index)));
      }

      var videoId = extractVideoId(match[0]);
      if (videoId) {
        fragment.appendChild(buildCard(videoId));
      } else {
        fragment.appendChild(document.createTextNode(match[0]));
      }

      lastIndex = match.index + match[0].length;
    }

    if (lastIndex < text.length) {
      fragment.appendChild(document.createTextNode(text.slice(lastIndex)));
    }

    parent.replaceChild(fragment, textNode);
    return true;
  }

  // ─────────────────────────────────────────────
  //  معالجة عنصر DOM كامل
  // ─────────────────────────────────────────────
  function processElement(el) {
    if (!el || el.__ytDone) return;
    el.__ytDone = true;

    var walker = document.createTreeWalker(el, NodeFilter.SHOW_TEXT, {
      acceptNode: function (node) {
        var p = node.parentNode;
        if (!p) return NodeFilter.FILTER_REJECT;
        if (p.closest && p.closest('.yt-card')) return NodeFilter.FILTER_REJECT;
        if (p.closest && p.closest('.yt-inline-player')) return NodeFilter.FILTER_REJECT;
        var t = p.tagName;
        if (t === 'SCRIPT' || t === 'STYLE' || t === 'IFRAME') return NodeFilter.FILTER_REJECT;
        var rx = freshPattern();
        return rx.test(node.nodeValue) ? NodeFilter.FILTER_ACCEPT : NodeFilter.FILTER_SKIP;
      }
    }, false);

    var nodes = [];
    var n;
    while ((n = walker.nextNode())) nodes.push(n);
    nodes.forEach(processTextNode);
  }

  // ─────────────────────────────────────────────
  //  المعالجة الذكية لعنصر رسالة
  // ─────────────────────────────────────────────
  var TEXT_SELS = [
    '.msg-text', '.message-text', '.chat-text', '.bubble-text',
    '.msg-content', '.message-content', '.msg-body',
    '.pm-msg-text', '.pm-text', '.private-text', '.pm-content',
    '[class*="text-content"]', '[class*="msg-inner"]'
  ].join(',');

  function processMessageNode(node) {
    if (!node || node.nodeType !== 1) return;
    if (node.__ytMsgDone) return;
    node.__ytMsgDone = true;

    var textEls = node.querySelectorAll(TEXT_SELS);
    if (textEls.length) {
      textEls.forEach(function (el) {
        var rx = freshPattern();
        if (rx.test(el.textContent || '')) processElement(el);
      });
    } else {
      var rx2 = freshPattern();
      if (rx2.test(node.textContent || '')) processElement(node);
    }
  }

  // ─────────────────────────────────────────────
  //  مراقبة حاوية الرسائل العامة
  // ─────────────────────────────────────────────
  function observeContainer(containerId) {
    var container = document.getElementById(containerId);
    if (!container || container.__ytObserved) return;
    container.__ytObserved = true;

    container.querySelectorAll('[data-msg-id],[class*="message"],[class*="msg-item"],[class*="bubble"],[class*="chat-msg"]')
      .forEach(processMessageNode);

    var obs = new MutationObserver(function (mutations) {
      mutations.forEach(function (mut) {
        mut.addedNodes.forEach(function (node) {
          if (node.nodeType === 1) {
            setTimeout(function () { processMessageNode(node); }, 50);
          }
        });
      });
    });
    obs.observe(container, { childList: true });
    console.log('✅ [yt-preview v2] مراقبة ' + containerId);
  }

  // ─────────────────────────────────────────────
  //  مراقبة حاويات الخاص
  // ─────────────────────────────────────────────
  function observePMContainers() {
    document.querySelectorAll('[id^="pm-messages-"],[id^="pm-chat-"],.pm-messages-container').forEach(function (c) {
      if (c.__ytObserved) return;
      c.__ytObserved = true;

      c.querySelectorAll('[class*="pm-msg"],[class*="pm-bubble"],[class*="pm-item"]')
        .forEach(processMessageNode);

      var obs = new MutationObserver(function (mutations) {
        mutations.forEach(function (mut) {
          mut.addedNodes.forEach(function (node) {
            if (node.nodeType === 1) {
              setTimeout(function () { processMessageNode(node); }, 50);
            }
          });
        });
      });
      obs.observe(c, { childList: true });
    });
  }

  // ─────────────────────────────────────────────
  //  مراقب عام
  // ─────────────────────────────────────────────
  function startGlobalObserver() {
    if (window.__ytGlobalObs) return;
    var obs = new MutationObserver(function () {
      observeContainer('messages-container');
      observePMContainers();
    });
    obs.observe(document.body, { childList: true, subtree: true });
    window.__ytGlobalObs = obs;
  }

  // ─────────────────────────────────────────────
  //  تشغيل
  // ─────────────────────────────────────────────
  function init() {
    injectCSS();
    observeContainer('messages-container');
    observePMContainers();
    startGlobalObserver();
    console.log('✅ youtube-preview-patch v2: inline player — يشتغل داخل الرسالة مباشرة');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  setTimeout(init, 800);
  setTimeout(init, 2500);
  window.addEventListener('load', function () {
    init();
    setTimeout(init, 1000);
  });

})();

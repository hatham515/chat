(function () {
  if (window.__chatLayoutHotfixApplied) {
    return;
  }
  window.__chatLayoutHotfixApplied = true;

  var visualViewport = window.visualViewport || null;
  var rafId = 0;
  var resizeObserver = null;
  var lastCompactMobile = null;

  function smallestPositive(values) {
    var filtered = values.filter(function (value) {
      return typeof value === 'number' && isFinite(value) && value > 0;
    });

    if (!filtered.length) {
      return 0;
    }

    return Math.min.apply(null, filtered);
  }

  function getViewportMetrics() {
    var docEl = document.documentElement;

    return {
      width: smallestPositive([
        visualViewport ? Math.round(visualViewport.width) : 0,
        docEl ? Math.round(docEl.clientWidth) : 0,
        Math.round(window.innerWidth || 0)
      ]),
      height: smallestPositive([
        visualViewport ? Math.round(visualViewport.height) : 0,
        Math.round(window.innerHeight || 0),
        docEl ? Math.round(docEl.clientHeight) : 0
      ])
    };
  }

  function markFullWidth(el) {
    if (!el) {
      return;
    }

    el.style.width = '100%';
    el.style.maxWidth = '100%';
    el.style.minWidth = '0';
    el.style.boxSizing = 'border-box';
  }

  function setImportantStyle(el, property, value) {
    if (!el || !property) {
      return;
    }

    if (value === '' || value === null || value === undefined) {
      el.style.removeProperty(property);
      return;
    }

    el.style.setProperty(property, value, 'important');
  }

  function clearImportantStyles(el, properties) {
    if (!el || !properties || !properties.length) {
      return;
    }

    properties.forEach(function (property) {
      el.style.removeProperty(property);
    });
  }

  function setViewportVars(width, height) {
    var docEl = document.documentElement;
    if (!docEl) {
      return;
    }

    if (width) {
      docEl.style.setProperty('--chat-hotfix-vw', width + 'px');
    }

    if (height) {
      docEl.style.setProperty('--chat-hotfix-vh', height + 'px');
    }

    docEl.style.setProperty('--chat-safe-top', 'env(safe-area-inset-top)');
    docEl.style.setProperty('--chat-safe-right', 'env(safe-area-inset-right)');
    docEl.style.setProperty('--chat-safe-bottom', 'env(safe-area-inset-bottom)');
    docEl.style.setProperty('--chat-safe-left', 'env(safe-area-inset-left)');
  }

  function getHeaderHeight() {
    var header = document.getElementById('chat_head');
    if (!header || !header.getBoundingClientRect) {
      return 0;
    }

    return Math.max(0, Math.round(header.getBoundingClientRect().height || 0));
  }

  function isPortraitViewport(width, height) {
    return !!width && !!height && height >= width * 1.08;
  }

  function shouldUseCompactMobile(width, height) {
    if (!width) {
      return false;
    }

    if (width <= 900) {
      return true;
    }

    if (isPortraitViewport(width, height) && width <= 1400) {
      return true;
    }

    return false;
  }

  function shouldUseNarrowMobile(width) {
    return !!width && width <= 540;
  }

  function toggleClass(el, className, enabled) {
    if (!el || !className) {
      return;
    }

    if (enabled) {
      el.classList.add(className);
    } else {
      el.classList.remove(className);
    }
  }

  function closeUnclaimedSidebar(compactMobile) {
    var sidebar = document.getElementById('sidebar');
    var overlay = document.getElementById('sidebar-overlay');

    if (!compactMobile || !sidebar) {
      return;
    }

    if (sidebar.getAttribute('data-user-open') === 'true') {
      return;
    }

    sidebar.classList.remove('open');
    sidebar.setAttribute('data-user-open', 'false');

    if (overlay) {
      overlay.classList.remove('open');
      overlay.classList.remove('active');
    }
  }

  function syncSidebarState(compactMobile, viewportWidth, viewportHeight) {
    var sidebar = document.getElementById('sidebar');
    var overlay = document.getElementById('sidebar-overlay');
    var headerHeight = getHeaderHeight();

    if (sidebar && compactMobile) {
      var userOpen = sidebar.getAttribute('data-user-open') === 'true';
      var visible = userOpen && sidebar.classList.contains('open');
      var sidebarTop = Math.max(0, headerHeight);
      var sidebarHeight = viewportHeight ? Math.max(0, viewportHeight - sidebarTop) : 0;

      setImportantStyle(sidebar, 'position', 'fixed');
      setImportantStyle(sidebar, 'top', sidebarTop + 'px');
      setImportantStyle(sidebar, 'right', '0');
      setImportantStyle(sidebar, 'bottom', '0');
      setImportantStyle(sidebar, 'z-index', '240');

      if (viewportHeight && sidebarHeight) {
        setImportantStyle(sidebar, 'height', sidebarHeight + 'px');
      }

      if (viewportWidth) {
        var widthValue = viewportWidth + 'px';
        setImportantStyle(sidebar, 'width', widthValue);
        setImportantStyle(sidebar, 'max-width', widthValue);
        setImportantStyle(sidebar, 'min-width', widthValue);
      }

      setImportantStyle(sidebar, 'transform', visible ? 'translateX(0)' : 'translateX(105%)');
      setImportantStyle(sidebar, 'visibility', visible ? 'visible' : 'hidden');
      setImportantStyle(sidebar, 'pointer-events', visible ? 'auto' : 'none');
    } else if (sidebar) {
      clearImportantStyles(sidebar, [
        'position',
        'top',
        'right',
        'bottom',
        'height',
        'width',
        'max-width',
        'min-width',
        'transform',
        'visibility',
        'pointer-events',
        'z-index'
      ]);
    }

    if (overlay && compactMobile) {
      var overlayVisible = sidebar && sidebar.getAttribute('data-user-open') === 'true' && sidebar.classList.contains('open');
      setImportantStyle(overlay, 'display', overlayVisible ? 'block' : 'none');
      setImportantStyle(overlay, 'pointer-events', overlayVisible ? 'auto' : 'none');
    } else if (overlay) {
      clearImportantStyles(overlay, ['display', 'pointer-events']);
    }
  }

  function applyLayoutHotfix() {
    var docEl = document.documentElement;
    var body = document.body;

    if (!docEl || !body) {
      return;
    }

    var metrics = getViewportMetrics();
    var viewportWidth = metrics.width;
    var viewportHeight = metrics.height;
    var compactMobile = shouldUseCompactMobile(viewportWidth, viewportHeight);
    var narrowMobile = shouldUseNarrowMobile(viewportWidth);
    var portraitViewport = isPortraitViewport(viewportWidth, viewportHeight);

    setViewportVars(viewportWidth, viewportHeight);

    docEl.style.width = '100%';
    docEl.style.maxWidth = '100%';
    docEl.style.minWidth = '0';
    docEl.style.overflowX = 'hidden';

    body.style.width = '100%';
    body.style.maxWidth = '100%';
    body.style.minWidth = '0';
    body.style.margin = '0';
    body.style.overflowX = 'hidden';

    if (viewportHeight) {
      docEl.style.minHeight = 'var(--chat-hotfix-vh, 100dvh)';
      body.style.minHeight = 'var(--chat-hotfix-vh, 100dvh)';
    }

    ['login_wrap', 'chat-app'].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) {
        return;
      }

      markFullWidth(el);

      if (viewportHeight) {
        el.style.minHeight = 'var(--chat-hotfix-vh, 100dvh)';
      }

      if (id === 'chat-app' && viewportHeight) {
        el.style.height = 'var(--chat-hotfix-vh, 100dvh)';
      }
    });

    [
      document.getElementById('chat_head'),
      document.querySelector('.chat-body'),
      document.querySelector('.chat-main'),
      document.querySelector('.messages-container'),
      document.querySelector('.input-area'),
      document.querySelector('.input-row')
    ].forEach(markFullWidth);

    if (viewportWidth) {
      docEl.setAttribute('data-viewport-width', String(viewportWidth));
    } else {
      docEl.removeAttribute('data-viewport-width');
    }

    if (viewportHeight) {
      docEl.setAttribute('data-viewport-height', String(viewportHeight));
    } else {
      docEl.removeAttribute('data-viewport-height');
    }

    if (portraitViewport) {
      docEl.setAttribute('data-viewport-orientation', 'portrait');
    } else {
      docEl.setAttribute('data-viewport-orientation', 'landscape');
    }

    toggleClass(docEl, 'compact-mobile', compactMobile);
    toggleClass(body, 'compact-mobile', compactMobile);
    toggleClass(docEl, 'narrow-mobile', narrowMobile);
    toggleClass(body, 'narrow-mobile', narrowMobile);

    if (compactMobile) {
      docEl.setAttribute('data-mobile-layout', 'true');
    } else {
      docEl.removeAttribute('data-mobile-layout');
    }

    if (compactMobile && lastCompactMobile !== true) {
      closeUnclaimedSidebar(true);
    }

    syncSidebarState(compactMobile, viewportWidth, viewportHeight);

    lastCompactMobile = compactMobile;
    docEl.setAttribute('data-layout-hotfix', 'ready');
  }

  function scheduleLayoutHotfix() {
    if (rafId) {
      cancelAnimationFrame(rafId);
    }

    rafId = requestAnimationFrame(function () {
      rafId = 0;
      applyLayoutHotfix();
    });
  }

  window.__chatLayoutHotfixSync = scheduleLayoutHotfix;

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', scheduleLayoutHotfix, { once: true });
  } else {
    scheduleLayoutHotfix();
  }

  window.addEventListener('load', scheduleLayoutHotfix);
  window.addEventListener('resize', scheduleLayoutHotfix);
  window.addEventListener('pageshow', scheduleLayoutHotfix);
  window.addEventListener('orientationchange', function () {
    setTimeout(scheduleLayoutHotfix, 40);
    setTimeout(scheduleLayoutHotfix, 180);
    setTimeout(scheduleLayoutHotfix, 320);
  });

  if (visualViewport) {
    visualViewport.addEventListener('resize', scheduleLayoutHotfix);
    visualViewport.addEventListener('scroll', scheduleLayoutHotfix);
  }

  if (window.ResizeObserver) {
    resizeObserver = new ResizeObserver(scheduleLayoutHotfix);
    requestAnimationFrame(function () {
      ['chat-app', 'login_wrap', 'chat_head'].forEach(function (id) {
        var el = document.getElementById(id);
        if (el) {
          resizeObserver.observe(el);
        }
      });
    });
  }
})();

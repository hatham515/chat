// store-frames-patch.js v17
// ✅ storage مُربوط بـ uid - الزائر لا يرث الإطار
// ✅ v17: إصلاح الإطار الموروث عند إنشاء حساب جديد
(function () {
  'use strict';
  if (window.__storeFramesPatchV17) return;
  window.__storeFramesPatchV17 = true;
  window.__storeFramesPatchV16 = true;
  window.__storeFramesPatchV15 = true;

  var FRAME_PRICE     = 5000;
  var purchasedFrames = [];
  var activeFrame     = null;
  var _loadedForUid   = null;

  function getCurrentUid() {
    try {
      var cu = null;
      try { if (typeof currentUser !== 'undefined') cu = currentUser; } catch(e) {}
      cu = cu || window.currentUser || null;
      if (!cu) return null;
      if (cu.isGuest === true) return null;
      if (String(cu.type  || '').toLowerCase() === 'guest') return null;
      if (String(cu.role  || '').toLowerCase() === 'guest') return null;
      if (String(cu.group || '').toLowerCase() === 'guest') return null;
      var uid = String(cu.id || cu.uid || cu.userId || '').trim();
      if (!uid || uid === 'undefined' || uid === 'null' || uid === '0') return null;
      return uid;
    } catch(e) { return null; }
  }

  function getPurchasedKey(uid) { return 'sfp_' + uid; }
  function getActiveKey(uid)    { return 'sfa_' + uid; }

  // ★ إعادة تعيين الحالة بالكامل (عند تغيير الحساب)
  function resetState() {
    purchasedFrames = [];
    activeFrame     = null;
    _loadedForUid   = null;
    // امسح من window.userFrames - أي uid قديم
    // لا نمسح كل الإطارات بل فقط إطار currentUser الجديد
    var uid = getCurrentUid();
    if (uid && window.userFrames) {
      delete window.userFrames[uid];
    }
  }

  async function loadState() {
    var uid = getCurrentUid();
    if (!uid) { resetState(); return; }
    if (_loadedForUid === uid) return;
    _loadedForUid = uid;
    try { var p = await miniappsAI.storage.getItem(getPurchasedKey(uid)); purchasedFrames = p ? JSON.parse(p) : []; } catch(e) { purchasedFrames = []; }
    try { var a = await miniappsAI.storage.getItem(getActiveKey(uid)); activeFrame = (a && a !== '') ? a : null; } catch(e) { activeFrame = null; }
  }

  async function saveState() {
    var uid = getCurrentUid();
    if (!uid) return;
    try { await miniappsAI.storage.setItem(getPurchasedKey(uid), JSON.stringify(purchasedFrames)); } catch(e) {}
    try { await miniappsAI.storage.setItem(getActiveKey(uid), activeFrame || ''); } catch(e) {}
  }

  function getFrameState(frameId) {
    if (activeFrame === frameId) return 'active';
    if (purchasedFrames.indexOf(frameId) !== -1) return 'purchased';
    return 'notPurchased';
  }

  function getGold() {
    try { if (typeof currentUser !== 'undefined' && currentUser) return Number(currentUser.gold) || 0; } catch(e) {}
    return 0;
  }

  function deductGold(amount) {
    try {
      if (typeof currentUser !== 'undefined' && currentUser) {
        currentUser.gold = Math.max(0, (Number(currentUser.gold) || 0) - amount);
        if (typeof saveUserData === 'function') saveUserData();
      }
    } catch(e) {}
  }

  function _getFrameName(frameId) {
    if (window.FramesSystem) {
      var list = window.FramesSystem.getList ? window.FramesSystem.getList() : [];
      var f = list.find(function(x) { return x.id === frameId; });
      if (f && f.name) return f.name;
    }
    return 'اطار';
  }

  function applyActiveFrame() {
    if (!getCurrentUid()) {
      // لا حساب حالي → امسح أي إطار مطبّق
      if (window.FrameEngine) { window.FrameEngine.applyMyFrame(null); }
      return;
    }
    if (window.FrameEngine) { window.FrameEngine.applyMyFrame(activeFrame); return; }
    if (typeof window.onFrameChanged === 'function') window.onFrameChanged(activeFrame);
    if (typeof window.applyUserFrame  === 'function') window.applyUserFrame(activeFrame);
  }

  async function handleBuy(frameId) {
    if (!getCurrentUid()) {
      if (typeof showChatNotifBanner === 'function')
        showChatNotifBanner('fa-lock', '#ef4444', 'غير مسجل', 'يجب تسجيل الدخول بحساب لشراء الاطارات');
      return;
    }
    var gold = getGold();
    if (gold < FRAME_PRICE) {
      if (typeof showChatNotifBanner === 'function')
        showChatNotifBanner('fa-coins', '#ef4444', 'رصيد غير كافٍ', 'تحتاج 5,000 ذهب - لديك ' + gold.toLocaleString('ar') + ' ذهب');
      return;
    }
    if (typeof showStorePurchaseConfirm === 'function') {
      showStorePurchaseConfirm('شراء اطار', _getFrameName(frameId) + ' مقابل 5,000 ذهب', async function() {
        deductGold(FRAME_PRICE);
        if (purchasedFrames.indexOf(frameId) === -1) purchasedFrames.push(frameId);
        await saveState();
        await handleActivate(frameId);
        if (typeof showChatNotifBanner === 'function')
          showChatNotifBanner('fa-check-circle', '#22c55e', 'تم الشراء!', _getFrameName(frameId) + ' تم شراؤه وتفعيله');
      });
    } else {
      deductGold(FRAME_PRICE);
      if (purchasedFrames.indexOf(frameId) === -1) purchasedFrames.push(frameId);
      await saveState();
      await handleActivate(frameId);
    }
  }

  async function handleActivate(frameId) {
    if (!getCurrentUid()) return;
    activeFrame = frameId;
    await saveState();
    renderStoreFrames();
    applyActiveFrame();
  }

  async function handleDeactivate(frameId) {
    if (!getCurrentUid()) return;
    if (activeFrame === frameId) {
      activeFrame = null;
      await saveState();
      renderStoreFrames();
      applyActiveFrame();
    }
  }

  function buildFramePreview(imgUrl, state) {
    var sz = 56;
    var isActive = (state === 'active');
    var check = isActive ? '<div style="position:absolute;top:-2px;right:-2px;background:#22c55e;border-radius:50%;width:18px;height:18px;display:flex;align-items:center;justify-content:center;border:2px solid #fff;z-index:20;"><i class="fas fa-check" style="color:#fff;font-size:8px;"></i></div>' : '';
    return '<div style="position:relative;width:' + sz + 'px;height:' + sz + 'px;margin:0 auto 6px;overflow:visible;">'
      + '<div style="width:' + sz + 'px;height:' + sz + 'px;border-radius:50%;background:linear-gradient(135deg,#cbd5e1,#94a3b8);position:relative;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,.15);">'
      + '<div style="width:100%;height:100%;display:flex;align-items:center;justify-content:center;"><i class="fas fa-user" style="color:#fff;font-size:22px;opacity:.7;"></i></div></div>'
      + '<img src="' + imgUrl + '" style="position:absolute;top:50%;left:50%;transform:translate(-50%,-50%);width:170%;height:170%;object-fit:contain;pointer-events:none;z-index:10;" loading="lazy" onerror="this.style.display=\'none\'" />'
      + check + '</div>';
  }

  function renderStoreFrames() {
    var container = document.getElementById('store-content-frame');
    if (!container) return;

    var frames = window.FramesSystem ? window.FramesSystem.getList() : [];
    if (!frames || !frames.length) {
      container.innerHTML = '<div style="padding:40px;text-align:center;color:#94a3b8;font-family:Cairo,sans-serif;font-size:13px;"><i class="fas fa-border-all" style="font-size:40px;opacity:.3;display:block;margin-bottom:12px;"></i>لا توجد اطارات متاحة</div>';
      return;
    }

    if (!getCurrentUid()) {
      container.innerHTML = '<div style="padding:30px 20px;text-align:center;font-family:Cairo,sans-serif;direction:rtl;">'
        + '<i class="fas fa-lock" style="font-size:40px;display:block;margin-bottom:12px;color:#f59e0b;opacity:.6;"></i>'
        + '<p style="font-size:14px;font-weight:700;color:#475569;margin-bottom:6px;">متجر الاطارات</p>'
        + '<p style="font-size:12px;color:#94a3b8;">يجب تسجيل الدخول بحساب دائم لشراء الاطارات وتفعيلها</p></div>';
      return;
    }

    var gold = getGold();
    var html = '<div style="padding:10px 12px;background:linear-gradient(135deg,#fef9ee,#fef3c7);border-bottom:1px solid #fde68a;display:flex;align-items:center;justify-content:space-between;direction:rtl;">'
      + '<div style="display:flex;align-items:center;gap:8px;"><span style="font-size:20px;">💰</span>'
      + '<div><div style="font-size:10px;color:#92400e;font-family:Cairo,sans-serif;font-weight:700;">رصيدك الحالي</div>'
      + '<div style="font-size:16px;font-weight:900;color:#d97706;font-family:Cairo,sans-serif;">' + gold.toLocaleString('ar') + ' ذهب</div></div></div>'
      + '<div style="font-size:10px;color:#b45309;font-family:Cairo,sans-serif;font-weight:700;">سعر الاطار<br><span style="font-size:14px;color:#d97706;">5,000 ذهب</span></div></div>';

    html += '<div style="padding:12px;display:grid;grid-template-columns:repeat(3,1fr);gap:10px;direction:rtl;">';
    frames.forEach(function(frame) {
      var st     = getFrameState(frame.id);
      var imgUrl = (window.framesCache && window.framesCache[frame.id]) ? window.framesCache[frame.id] : frame.url;
      var canBuy = (gold >= FRAME_PRICE);
      var border, bg, bStyle, bText, bAction;
      if (st === 'active') {
        border = '2px solid #22c55e'; bg = '#f0fdf4';
        bStyle = 'background:linear-gradient(135deg,#ef4444,#dc2626);color:#fff;';
        bText = 'X الغاء'; bAction = "window.StoreFrames.deactivate('" + frame.id + "')";
      } else if (st === 'purchased') {
        border = '2px solid #f59e0b'; bg = '#fffbeb';
        bStyle = 'background:linear-gradient(135deg,#f59e0b,#d97706);color:#fff;';
        bText = 'تفعيل'; bAction = "window.StoreFrames.activate('" + frame.id + "')";
      } else {
        border = '1.5px solid #e2e8f0'; bg = '#fff';
        if (canBuy) {
          bStyle  = 'background:linear-gradient(135deg,#f7931a,#e8820c);color:#fff;';
          bText   = '5,000 ذهب'; bAction = "window.StoreFrames.buy('" + frame.id + "')";
        } else {
          bStyle  = 'background:#f1f5f9;color:#94a3b8;cursor:not-allowed;';
          bText   = '5,000 ذهب'; bAction = "window.StoreFrames._showInsufficientGold()";
        }
      }
      html += '<div style="border:' + border + ';border-radius:12px;overflow:visible;background:' + bg + ';display:flex;flex-direction:column;padding:10px 6px 8px;box-shadow:0 2px 8px rgba(0,0,0,.06);">';
      html += buildFramePreview(imgUrl, st);
      html += '<button onclick="' + bAction + '" style="width:100%;padding:7px 0;border:none;border-radius:8px;font-family:Cairo,Almarai,sans-serif;font-size:10px;font-weight:800;cursor:pointer;' + bStyle + '">' + bText + '</button>';
      html += '</div>';
    });
    html += '</div>';
    container.innerHTML = html;
  }

  function _showInsufficientGold() {
    if (typeof showChatNotifBanner === 'function')
      showChatNotifBanner('fa-coins', '#ef4444', 'رصيد غير كافٍ', 'تحتاج 5,000 ذهب - لديك ' + getGold().toLocaleString('ar') + ' ذهب');
  }

  window.StoreFrames = {
    buy:        handleBuy,
    activate:   handleActivate,
    deactivate: handleDeactivate,
    render:     renderStoreFrames,
    getActive:    function() { return getCurrentUid() ? activeFrame : null; },
    getPurchased: function() { return purchasedFrames.slice(); },
    _showInsufficientGold: _showInsufficientGold,
    reloadForCurrent: async function() {
      resetState();
      await loadState();
      renderStoreFrames();
      applyActiveFrame();
    }
  };

  // ★ مراقبة تغيير الحساب
  function watchAccountSwitch() {
    var prevUid = null;

    // حدث accountSwitch من user-persistence
    document.addEventListener('accountSwitch', function(e) {
      var newUid = e && e.detail && e.detail.newUid ? e.detail.newUid : null;
      console.log('[store-frames v17] accountSwitch → إعادة تحميل للـ uid الجديد:', newUid);
      resetState();
      setTimeout(async function() {
        await loadState();
        renderStoreFrames();
        applyActiveFrame();
      }, 400);
    });

    // فحص دوري كـ fallback
    setInterval(function() {
      var uid = getCurrentUid();
      if (!uid) return;
      if (prevUid && prevUid !== uid) {
        console.log('[store-frames v17] تغيير uid:', prevUid, '→', uid, '→ إعادة تحميل');
        resetState();
        (async function() {
          await loadState();
          renderStoreFrames();
          applyActiveFrame();
        })();
      }
      prevUid = uid;
    }, 1500);
  }

  async function init() {
    await loadState();
    if (window.framesCache) {
      renderStoreFrames();
    } else {
      document.addEventListener('framesReady', function() { renderStoreFrames(); });
    }
    // تطبيق الإطار فقط إذا كان المستخدم مسجلاً (ليس زائراً)
    setTimeout(applyActiveFrame, 1000);
    setTimeout(applyActiveFrame, 2500);

    // استمع لحدث تغيير المستخدم
    ['userLoggedIn', 'chatReady', 'userReady'].forEach(function(ev) {
      document.addEventListener(ev, function() {
        resetState();
        setTimeout(async function() {
          await loadState();
          renderStoreFrames();
          applyActiveFrame();
        }, 500);
      });
    });

    watchAccountSwitch();
    console.log('store-frames-patch v17: storage مُربوط بـ uid - الزائر لا يرث الاطار');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    setTimeout(init, 900);
  }

})();

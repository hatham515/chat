/**
 * reserved-names-patch.js v2
 * ===========================
 * الأسماء المحجوزة لا تُحجب كلياً -
 * بل تظهر نافذة "أدخل الرمز السري" للمتابعة.
 * رمز صحيح  → يُسمح بالتسجيل
 * رمز خاطئ → يُمنع
 *
 * لتغيير الرمز من console الأدمن:
 *   window.setReservedNamesCode('رمزك_الجديد')
 *
 * لإضافة اسم محجوز:
 *   window.addReservedName('الاسم')
 */
(function () {
  'use strict';
  if (window.__reservedNamesPatch) return;
  window.__reservedNamesPatch = true;

  // ===================================================
  // ★ الرمز السري الافتراضي ★
  // غيّره فوراً من console بعد التحميل:
  //   window.setReservedNamesCode('رمزك_الجديد')
  // ===================================================
  var _secretCode = 'fakhr2025';

  function getSecretCode() { return _secretCode; }

  // ===================================================
  // قائمة الأسماء المحجوزة
  // ===================================================
  var RESERVED_NAMES = [
    'المالك', 'الملك', 'مالك', 'ملك الشات',
    'فخر العرب', 'فخرالعرب', 'admin', 'administrator',
    'owner', 'مدير', 'مدير الموقع', 'ادمن', 'أدمن',
    'superadmin', 'super admin', 'root',
    'moderator', 'mod', 'مشرف',
    'system', 'bot', 'روبوت', 'نظام'
  ];

  // ===================================================
  // فحص الاسم
  // ===================================================
  function normalizeStr(s) {
    return String(s).trim().toLowerCase()
      .replace(/\s+/g, '').replace(/[_\-\.]/g, '');
  }

  function isReservedName(name) {
    if (!name) return false;
    var n = normalizeStr(name);
    for (var i = 0; i < RESERVED_NAMES.length; i++) {
      var r = normalizeStr(RESERVED_NAMES[i]);
      if (n === r) return true;
      if (r.length > 3 && (n.includes(r) || r.includes(n))) return true;
    }
    try {
      var raw = sessionStorage.getItem('__ownerNames__');
      if (raw) {
        var arr = JSON.parse(raw) || [];
        for (var j = 0; j < arr.length; j++) {
          if (n === normalizeStr(arr[j])) return true;
        }
      }
    } catch (e) {}
    return false;
  }

  // ===================================================
  // نافذة الرمز السري
  // ===================================================
  var _promptActive = false;

  function showCodePrompt(name, onSuccess) {
    if (_promptActive) return;
    _promptActive = true;

    var old = document.getElementById('_rp_overlay');
    if (old) old.remove();

    // CSS أنيميشن
    if (!document.getElementById('_rp_css')) {
      var css = document.createElement('style');
      css.id = '_rp_css';
      css.textContent = [
        '@keyframes _rpFadeIn{from{opacity:0}to{opacity:1}}',
        '@keyframes _rpSlideUp{from{transform:translateY(28px);opacity:0}to{transform:translateY(0);opacity:1}}',
        '@keyframes _rpShake{0%,100%{transform:translateX(0)}20%,60%{transform:translateX(-7px)}40%,80%{transform:translateX(7px)}}',
        '#_rp_input:focus{border-color:#3b82f6!important;box-shadow:0 0 0 3px rgba(59,130,246,0.18)!important}'
      ].join('');
      document.head.appendChild(css);
    }

    var overlay = document.createElement('div');
    overlay.id = '_rp_overlay';
    overlay.style.cssText = 'position:fixed;inset:0;z-index:999999;background:rgba(0,0,0,0.6);display:flex;align-items:center;justify-content:center;animation:_rpFadeIn 0.2s ease;';

    var nameDisplay = String(name || '').replace(/</g,'&lt;').replace(/>/g,'&gt;');

    overlay.innerHTML = '<div id="_rp_box" style="background:#fff;border-radius:18px;padding:28px 24px 24px;width:min(360px,92vw);direction:rtl;text-align:right;box-shadow:0 24px 70px rgba(0,0,0,0.28);animation:_rpSlideUp 0.25s ease;">' +

      // هيدر
      '<div style="display:flex;align-items:center;gap:12px;margin-bottom:18px;">' +
        '<div style="width:46px;height:46px;border-radius:50%;background:#fef2f2;display:flex;align-items:center;justify-content:center;flex-shrink:0;">' +
          '<i class="fas fa-lock" style="color:#ef4444;font-size:20px;"></i>' +
        '</div>' +
        '<div>' +
          '<div style="font-size:16px;font-weight:900;color:#1e293b;font-family:Almarai,Cairo,sans-serif;">اسم محجوز</div>' +
          '<div style="font-size:12px;color:#64748b;margin-top:3px;font-family:Almarai,Cairo,sans-serif;">يتطلب رمزاً سرياً للمتابعة</div>' +
        '</div>' +
      '</div>' +

      // بادج الاسم
      '<div style="background:#f1f5f9;border-radius:10px;padding:10px 14px;margin-bottom:18px;display:flex;align-items:center;gap:8px;">' +
        '<i class="fas fa-user-shield" style="color:#3b82f6;font-size:13px;"></i>' +
        '<span style="font-size:13px;font-weight:700;color:#1e293b;font-family:Almarai,Cairo,sans-serif;">' + nameDisplay + '</span>' +
      '</div>' +

      // حقل الرمز
      '<label style="font-size:12px;font-weight:800;color:#374151;display:block;margin-bottom:8px;font-family:Almarai,Cairo,sans-serif;">الرمز السري</label>' +
      '<input id="_rp_input" type="password" placeholder="أدخل الرمز..." autocomplete="off" style="' +
        'width:100%;box-sizing:border-box;border:2px solid #e2e8f0;border-radius:10px;' +
        'padding:12px 14px;font-size:15px;font-family:monospace;' +
        'outline:none;transition:border 0.2s,box-shadow 0.2s;text-align:center;' +
        'letter-spacing:3px;' +
      '"/>' +

      // رسالة الخطأ
      '<div id="_rp_err" style="color:#ef4444;font-size:12px;font-weight:700;min-height:20px;margin:7px 0 14px;font-family:Almarai,Cairo,sans-serif;text-align:center;"></div>' +

      // الأزرار
      '<div style="display:flex;gap:10px;">' +
        '<button id="_rp_confirm" style="' +
          'flex:1;padding:12px;border-radius:10px;border:none;' +
          'background:linear-gradient(135deg,#3b82f6,#2563eb);' +
          'color:#fff;font-size:14px;font-weight:800;' +
          'font-family:Almarai,Cairo,sans-serif;cursor:pointer;' +
          'transition:opacity 0.2s;' +
        '"><i class="fas fa-check" style="margin-left:6px;"></i>تأكيد</button>' +
        '<button id="_rp_cancel" style="' +
          'flex:1;padding:12px;border-radius:10px;' +
          'border:2px solid #e2e8f0;background:#f8fafc;' +
          'color:#475569;font-size:14px;font-weight:800;' +
          'font-family:Almarai,Cairo,sans-serif;cursor:pointer;' +
          'transition:all 0.2s;' +
        '"><i class="fas fa-times" style="margin-left:6px;"></i>إلغاء</button>' +
      '</div>' +

    '</div>';

    document.body.appendChild(overlay);

    setTimeout(function () {
      var inp = document.getElementById('_rp_input');
      if (inp) inp.focus();
    }, 120);

    // ---- دوال الإغلاق والتأكيد ----

    function closePrompt() {
      _promptActive = false;
      var el = document.getElementById('_rp_overlay');
      if (!el) return;
      el.style.transition = 'opacity 0.18s';
      el.style.opacity = '0';
      setTimeout(function () { if (el.parentNode) el.remove(); }, 200);
    }

    function confirmCode() {
      var inp = document.getElementById('_rp_input');
      var errEl = document.getElementById('_rp_err');
      var entered = (inp ? inp.value : '').trim();

      if (!entered) {
        if (errEl) errEl.textContent = '⚠️ الرجاء إدخال الرمز أولاً';
        return;
      }

      if (entered === getSecretCode()) {
        closePrompt();
        setTimeout(function () {
          if (typeof onSuccess === 'function') onSuccess();
        }, 50);
      } else {
        if (errEl) errEl.textContent = '❌ الرمز غير صحيح، حاول مجدداً';
        if (inp) {
          inp.style.borderColor = '#ef4444';
          inp.style.animation = '_rpShake 0.35s ease';
          inp.value = '';
          setTimeout(function () {
            inp.style.animation = '';
            inp.style.borderColor = '#e2e8f0';
            inp.focus();
          }, 400);
        }
      }
    }

    // ربط الأحداث
    var confirmBtn = document.getElementById('_rp_confirm');
    var cancelBtn  = document.getElementById('_rp_cancel');
    var inp        = document.getElementById('_rp_input');

    if (confirmBtn) confirmBtn.addEventListener('click', confirmCode);
    if (cancelBtn)  cancelBtn.addEventListener('click', closePrompt);
    if (inp) {
      inp.addEventListener('keydown', function (e) {
        if (e.key === 'Enter')  confirmCode();
        if (e.key === 'Escape') closePrompt();
      });
      inp.addEventListener('input', function () {
        var errEl = document.getElementById('_rp_err');
        if (errEl) errEl.textContent = '';
        inp.style.borderColor = '#e2e8f0';
      });
    }
    overlay.addEventListener('click', function (e) {
      if (e.target === overlay) closePrompt();
    });
  }

  // ===================================================
  // bypass flag - للسماح بالمرور بعد إدخال الرمز
  // ===================================================
  var _bypass = false;

  // ===================================================
  // اعتراض دوال التسجيل
  // ===================================================
  var REGISTER_FNS = [
    'registerUser', 'createAccount', 'signUp',
    'doRegister', 'submitRegister', 'saveNewUser', 'createUser'
  ];

  function getNameFromContext(args) {
    var name = '';
    if (typeof args[0] === 'string') {
      name = args[0];
    } else if (args[0] && typeof args[0] === 'object') {
      name = args[0].name || args[0].username || args[0].displayName || '';
    }
    if (!name) {
      var selectors = [
        '#reg-name', '#register-name', '#reg_name', '#username-input',
        'input[name="name"]', 'input[name="username"]',
        '#small_modal input[type="text"]',
        '#large_modal input[type="text"]'
      ];
      for (var i = 0; i < selectors.length; i++) {
        var el = document.querySelector(selectors[i]);
        if (el && el.value) { name = el.value; break; }
      }
    }
    return name;
  }

  function patchRegisterFunctions() {
    REGISTER_FNS.forEach(function (fnName) {
      if (typeof window[fnName] !== 'function') return;
      if (window[fnName].__reservedV2) return;
      var orig = window[fnName];
      window[fnName] = function () {
        if (_bypass) { _bypass = false; return orig.apply(this, arguments); }
        var name = getNameFromContext(arguments);
        if (!name || !isReservedName(name)) return orig.apply(this, arguments);

        var self = this, args = arguments;
        showCodePrompt(name, function () {
          _bypass = true;
          orig.apply(self, args);
        });
        return false;
      };
      window[fnName].__reservedV2 = true;
    });
  }

  // ===================================================
  // اعتراض نقر أزرار التسجيل (DOM)
  // ===================================================
  document.addEventListener('click', function (e) {
    if (_bypass) return;

    var btn = e.target && e.target.closest && e.target.closest(
      '[onclick*="register"],[onclick*="Register"],[onclick*="createAccount"],[onclick*="signUp"],' +
      '.register-btn,#register-btn,#reg-submit,.reg-submit-btn,' +
      '[data-action="register"],[data-action="submit-register"]'
    );
    if (!btn) return;

    var form = btn.closest('form,.modal_in,.small_modal_in,.large_modal_in,#small_modal,#large_modal');
    if (!form) return;

    var nameInput = form.querySelector(
      'input[type="text"][id*="name"],input[type="text"][name*="name"],' +
      'input[type="text"][placeholder*="اسم"],input[type="text"][placeholder*="الاسم"],' +
      'input[type="text"]:first-of-type'
    );
    if (!nameInput) return;

    var name = nameInput.value || '';
    if (!name || !isReservedName(name)) return;

    e.stopImmediatePropagation();
    e.preventDefault();

    showCodePrompt(name, function () {
      _bypass = true;
      btn.click();
    });
  }, true);

  // ===================================================
  // مراقبة modals التسجيل
  // ===================================================
  function watchRegisterModals() {
    ['small_modal', 'large_modal'].forEach(function (modalId) {
      var modal = document.getElementById(modalId);
      if (!modal) return;

      new MutationObserver(function () {
        if (modal.style.display === 'none') return;
        setTimeout(function () {
          var btns = modal.querySelectorAll(
            'button[onclick*="register"],button[onclick*="Register"],' +
            'button[onclick*="createAccount"],button[onclick*="signUp"],' +
            '.register-btn,#register-submit-btn,[data-action="register"]'
          );
          btns.forEach(function (btn) {
            if (btn.__reservedV2Bound) return;
            btn.__reservedV2Bound = true;
            btn.addEventListener('click', function (e) {
              if (_bypass) return;
              var container = btn.closest('.modal_in,form,div') || modal;
              var nameInput = container.querySelector(
                'input[type="text"][id*="name"],input[type="text"][name*="name"],' +
                'input[type="text"][placeholder*="اسم"],input[type="text"]:first-of-type'
              );
              if (!nameInput) return;
              var name = nameInput.value || '';
              if (!name || !isReservedName(name)) return;
              e.stopImmediatePropagation();
              e.preventDefault();
              showCodePrompt(name, function () {
                _bypass = true;
                btn.click();
              });
            }, true);
          });
        }, 300);
      }).observe(modal, { attributes: true, attributeFilter: ['style'], childList: true });
    });
  }

  // ===================================================
  // تحميل الرمز من storage
  // ===================================================
  function loadCodeFromStorage() {
    try {
      if (typeof miniappsAI !== 'undefined' && miniappsAI.storage) {
        miniappsAI.storage.getItem('fakhr_reserved_code').then(function (raw) {
          if (raw && raw.trim()) _secretCode = raw.trim();
        }).catch(function () {});
      }
    } catch (e) {}
  }

  // ===================================================
  // APIs عامة للأدمن
  // ===================================================

  /** تغيير الرمز السري */
  window.setReservedNamesCode = function (code) {
    if (!code) return;
    _secretCode = String(code).trim();
    try {
      if (typeof miniappsAI !== 'undefined' && miniappsAI.storage) {
        miniappsAI.storage.setItem('fakhr_reserved_code', _secretCode).catch(function () {});
      }
    } catch (e) {}
    console.log('✅ الرمز السري للأسماء المحجوزة تم تحديثه.');
  };

  /** إضافة اسم محجوز */
  window.addReservedName = function (name) {
    if (!name) return;
    RESERVED_NAMES.push(String(name));
    console.log('✅ reserved-names: تم إضافة:', name);
  };

  window.isReservedName = isReservedName;

  // ===================================================
  // تهيئة
  // ===================================================
  function init() {
    loadCodeFromStorage();
    watchRegisterModals();
    patchRegisterFunctions();
    setTimeout(patchRegisterFunctions, 1000);
    setTimeout(patchRegisterFunctions, 3000);
    setTimeout(patchRegisterFunctions, 6000);
    console.log('✅ reserved-names-patch v2 | الأسماء المحجوزة تتطلب رمزاً سرياً');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();

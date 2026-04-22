/**
 * register-smart-patch.js v1
 * ===========================
 * يعالج حالتين عند إنشاء الحساب:
 *
 * ① اسم مستخدم موجود + كلمة مرور خاطئة
 *    → تنبيه: "هذا الاسم مستخدم بالفعل"
 *
 * ② اسم مستخدم موجود + كلمة مرور صحيحة
 *    → دخول مباشر إلى الحساب (بدون حساب جديد)
 *
 * لا يلمس أي ملف آخر - يعمل بالاعتراض فقط.
 */
(function () {
  'use strict';
  if (window.__registerSmartPatch) return;
  window.__registerSmartPatch = true;

  /* ===================================================
     1. أدوات مساعدة
     =================================================== */
  function byId(id) { return document.getElementById(id); }

  function normalize(s) {
    return String(s || '').trim().toLowerCase().replace(/\s+/g, ' ');
  }

  /* ===================================================
     2. قراءة كل المستخدمين المحفوظين
     =================================================== */
  function getAllUsers(callback) {
    var users = [];

    // محاولة من miniappsAI.storage
    try {
      if (window.miniappsAI && miniappsAI.storage) {
        miniappsAI.storage.getItem('fakhr_users').then(function (raw) {
          if (raw) {
            try { users = JSON.parse(raw) || []; } catch (e) {}
          }
          // أيضاً جرّب fakhr_users_list و members_list
          if (!users.length) {
            return miniappsAI.storage.getItem('fakhr_users_list').then(function (r2) {
              if (r2) try { users = JSON.parse(r2) || []; } catch (e) {}
              callback(users);
            }).catch(function () { callback(users); });
          }
          callback(users);
        }).catch(function () { callback(users); });
        return;
      }
    } catch (e) {}

    // fallback: localStorage
    var keys = ['fakhr_users', 'fakhr_users_list', 'members', 'users'];
    for (var i = 0; i < keys.length; i++) {
      try {
        var raw = localStorage.getItem(keys[i]);
        if (raw) {
          var arr = JSON.parse(raw);
          if (Array.isArray(arr) && arr.length) { users = arr; break; }
        }
      } catch (e) {}
    }
    callback(users);
  }

  /* ===================================================
     3. البحث عن مستخدم بالاسم
     =================================================== */
  function findUserByName(name, users) {
    var n = normalize(name);
    for (var i = 0; i < users.length; i++) {
      var u = users[i];
      var uName = normalize(u.name || u.username || u.loginName || '');
      if (uName === n) return u;
    }
    return null;
  }

  /* ===================================================
     4. قراءة حقل الاسم من النموذج الحالي
     =================================================== */
  function getRegisterFormData(container) {
    var data = { name: '', password: '', gender: '' };

    var nameSelectors = [
      '#reg-name', '#register-name', '#reg_name', '#regName',
      'input[name="name"]', 'input[name="username"]',
      'input[placeholder*="اسم"]', 'input[placeholder*="الاسم"]',
      'input[placeholder*="الإسم"]'
    ];
    var passSelectors = [
      '#reg-pass', '#register-pass', '#reg_pass', '#regPass',
      'input[name="password"]', 'input[name="pass"]',
      'input[type="password"]',
      'input[placeholder*="كلمة"]', 'input[placeholder*="رمز"]',
      'input[placeholder*="password"]'
    ];

    var scope = container || document;

    for (var i = 0; i < nameSelectors.length; i++) {
      var el = scope.querySelector(nameSelectors[i]);
      if (el && el.value) { data.name = el.value.trim(); break; }
    }
    for (var j = 0; j < passSelectors.length; j++) {
      var pe = scope.querySelector(passSelectors[j]);
      if (pe && pe.value) { data.password = pe.value.trim(); break; }
    }

    // الجنس
    var genderEl = scope.querySelector(
      'select[name="gender"],#reg-gender,#register-gender,' +
      'input[name="gender"]:checked,[data-gender]'
    );
    if (genderEl) data.gender = genderEl.value || genderEl.getAttribute('data-gender') || '';

    return data;
  }

  /* ===================================================
     5. تنبيه "الاسم مستخدم"
     =================================================== */
  function showNameTakenAlert(name, container) {
    // أولاً: حاول تلوين حقل الاسم بالأحمر + رسالة تحته
    var nameInput = null;
    var scope = container || document;
    var nameSelectors = [
      '#reg-name','#register-name','#reg_name','#regName',
      'input[name="name"]','input[name="username"]',
      'input[placeholder*="اسم"]','input[placeholder*="الاسم"]'
    ];
    for (var i = 0; i < nameSelectors.length; i++) {
      var el = scope.querySelector(nameSelectors[i]);
      if (el && el.value) { nameInput = el; break; }
    }

    if (nameInput) {
      // تلوين الحقل بالأحمر
      nameInput.style.borderColor = '#ef4444';
      nameInput.style.boxShadow = '0 0 0 3px rgba(239,68,68,0.15)';
      nameInput.style.transition = 'all 0.2s';

      // رسالة خطأ أسفل الحقل
      var errId = '_rs_name_err';
      var existing = byId(errId);
      if (existing) existing.remove();

      var errMsg = document.createElement('div');
      errMsg.id = errId;
      errMsg.style.cssText = [
        'color:#ef4444',
        'font-size:12px',
        'font-weight:800',
        'font-family:Almarai,Cairo,sans-serif',
        'margin-top:6px',
        'margin-bottom:4px',
        'display:flex',
        'align-items:center',
        'gap:6px',
        'padding:8px 12px',
        'background:#fef2f2',
        'border-radius:8px',
        'border:1px solid #fecaca',
        'direction:rtl'
      ].join(';');
      errMsg.innerHTML = '<i class="fas fa-exclamation-circle"></i> هذا الاسم مستخدم بالفعل، اختر اسماً آخر';

      nameInput.parentNode.insertBefore(errMsg, nameInput.nextSibling);

      // إعادة الحدود للطبيعي عند الكتابة
      nameInput.addEventListener('input', function clear() {
        nameInput.style.borderColor = '';
        nameInput.style.boxShadow = '';
        var e2 = byId(errId);
        if (e2) e2.remove();
        nameInput.removeEventListener('input', clear);
      });

      nameInput.focus();
      nameInput.select();
      return;
    }

    // Fallback: تنبيه Toast منبثق
    showToast('⚠️ هذا الاسم مستخدم بالفعل، اختر اسماً مختلفاً', 'error');
  }

  /* ===================================================
     6. إشعار Toast خفيف
     =================================================== */
  function showToast(msg, type) {
    var old = byId('_rs_toast');
    if (old) old.remove();

    var toast = document.createElement('div');
    toast.id = '_rs_toast';
    var bg = type === 'error' ? 'linear-gradient(135deg,#ef4444,#dc2626)'
           : type === 'success' ? 'linear-gradient(135deg,#22c55e,#16a34a)'
           : 'linear-gradient(135deg,#3b82f6,#2563eb)';
    toast.style.cssText = [
      'position:fixed',
      'top:20px',
      'left:50%',
      'transform:translateX(-50%)',
      'z-index:9999999',
      'background:' + bg,
      'color:#fff',
      'padding:14px 24px',
      'border-radius:50px',
      'font-family:Almarai,Cairo,sans-serif',
      'font-size:14px',
      'font-weight:800',
      'box-shadow:0 8px 30px rgba(0,0,0,0.25)',
      'direction:rtl',
      'text-align:center',
      'max-width:90vw',
      'opacity:0',
      'transition:opacity 0.25s ease',
      'pointer-events:none'
    ].join(';');
    toast.textContent = msg;
    document.body.appendChild(toast);

    setTimeout(function () { toast.style.opacity = '1'; }, 10);
    setTimeout(function () {
      toast.style.opacity = '0';
      setTimeout(function () { if (toast.parentNode) toast.remove(); }, 300);
    }, 3500);
  }

  /* ===================================================
     7. دخول مباشر بحساب موجود
     =================================================== */
  function loginWithExistingUser(user) {
    // إخفاء المودالات
    ['small_modal', 'large_modal', 'profile_modal'].forEach(function (id) {
      var el = byId(id);
      if (el) el.style.display = 'none';
    });

    // تعيين currentUser
    try {
      if (typeof currentUser !== 'undefined') {
        currentUser = user;
      }
    } catch (e) {}
    window.currentUser = user;

    // حفظ في storage
    try {
      if (window.miniappsAI && miniappsAI.storage) {
        miniappsAI.storage.setItem('fakhr_user', JSON.stringify(user)).catch(function(){});
        miniappsAI.storage.setItem('fakhr_current_user', JSON.stringify(user)).catch(function(){});
      }
    } catch (e) {}
    try { localStorage.setItem('fakhr_user', JSON.stringify(user)); } catch (e) {}

    // تشغيل initChat
    setTimeout(function () {
      try {
        if (typeof initChat === 'function') {
          initChat();
          return;
        }
      } catch (e) {}
      // fallback: إظهار الشات مباشرة
      var loginWrap = byId('login_wrap');
      var chatApp   = byId('chat-app');
      if (loginWrap) loginWrap.style.setProperty('display', 'none', 'important');
      if (chatApp)   chatApp.style.setProperty('display', 'flex', 'important');
    }, 80);

    showToast('✅ مرحباً بك ' + (user.name || '') + '! تم الدخول إلى حسابك', 'success');
  }

  /* ===================================================
     8. منطق التحقق الرئيسي
     =================================================== */
  function checkRegisterAttempt(container, onAllow) {
    var data = getRegisterFormData(container);

    if (!data.name) {
      // لا اسم → اترك main.js يتعامل معه
      if (typeof onAllow === 'function') onAllow();
      return;
    }

    getAllUsers(function (users) {
      var existing = findUserByName(data.name, users);

      if (!existing) {
        // اسم جديد → اسمح بالتسجيل الطبيعي
        if (typeof onAllow === 'function') onAllow();
        return;
      }

      // الاسم موجود → فحص كلمة المرور
      var enteredPass = data.password;
      var savedPass   = existing.password || existing.pass || '';

      if (enteredPass && savedPass && normalize(enteredPass) === normalize(savedPass)) {
        // ✅ كلمة المرور صحيحة → دخول مباشر
        loginWithExistingUser(existing);
      } else {
        // ❌ كلمة المرور خاطئة أو فارغة → تنبيه الاسم مستخدم
        showNameTakenAlert(data.name, container);
      }
    });
  }

  /* ===================================================
     9. اعتراض دوال التسجيل الرئيسية
     =================================================== */
  var REGISTER_FNS = [
    'registerUser', 'createAccount', 'signUp',
    'doRegister', 'submitRegister', 'saveNewUser',
    'createUser', 'addUser', 'submitNewUser'
  ];

  function patchRegisterFunctions() {
    REGISTER_FNS.forEach(function (fnName) {
      if (typeof window[fnName] !== 'function') return;
      if (window[fnName].__smartRegV1) return;
      var orig = window[fnName];
      window[fnName] = function () {
        var self = this, args = arguments;
        checkRegisterAttempt(null, function () {
          orig.apply(self, args);
        });
      };
      window[fnName].__smartRegV1 = true;
    });
  }

  /* ===================================================
     10. اعتراض نقر أزرار التسجيل في DOM
     =================================================== */
  document.addEventListener('click', function (e) {
    var btn = e.target && e.target.closest && e.target.closest(
      '[id*="reg-submit"],[id*="register-submit"],[id*="reg_submit"],' +
      '[class*="reg-submit"],[class*="register-submit"],' +
      '[data-action="register"],[data-action="submit-register"],' +
      '[onclick*="registerUser"],[onclick*="createAccount"],[onclick*="signUp"],' +
      '[onclick*="doRegister"],[onclick*="submitRegister"],[onclick*="saveNewUser"]'
    );
    if (!btn) return;

    var container = btn.closest(
      '.modal_in,.small_modal_in,.large_modal_in,#small_modal,#large_modal,form'
    );

    // فحص سريع: هل هناك حقل اسم بقيمة؟
    var scope = container || document;
    var nameInput = scope.querySelector(
      '#reg-name,#register-name,[name="name"],[name="username"],' +
      'input[placeholder*="اسم"],input[placeholder*="الاسم"],' +
      'input[type="text"]:not([id*="pass"]):not([name*="pass"])'
    );
    if (!nameInput || !nameInput.value.trim()) return;

    e.stopImmediatePropagation();
    e.preventDefault();

    checkRegisterAttempt(container, function () {
      // إعادة النقر بدون اعتراض
      btn.__smartRegBypass = true;
      btn.click();
    });
  }, true);

  /* ===================================================
     11. مراقبة المودالات ديناميكياً
     =================================================== */
  function watchModals() {
    ['small_modal', 'large_modal'].forEach(function (modalId) {
      var modal = byId(modalId);
      if (!modal) return;

      var lastContent = '';

      new MutationObserver(function () {
        if (modal.style.display === 'none') return;
        var currentContent = modal.innerHTML.substring(0, 100);
        if (currentContent === lastContent) return;
        lastContent = currentContent;

        setTimeout(function () {
          patchRegisterFunctions();

          // ربط أزرار التأكيد داخل المودال
          var submitBtns = modal.querySelectorAll(
            'button[type="submit"],button[onclick*="register"],button[onclick*="Register"],' +
            'button[onclick*="createAccount"],button[onclick*="signUp"],' +
            'button[onclick*="doRegister"],button[onclick*="saveNewUser"],' +
            '[id*="reg-submit"],[id*="register-submit"],[class*="reg-submit"]'
          );

          submitBtns.forEach(function (btn) {
            if (btn.__smartModalBound) return;
            btn.__smartModalBound = true;

            btn.addEventListener('click', function (e) {
              if (btn.__smartRegBypass) {
                btn.__smartRegBypass = false;
                return;
              }

              var container = btn.closest('.modal_in,form,div') || modal;
              var scope = container;
              var nameInput = scope.querySelector(
                '#reg-name,#register-name,[name="name"],[name="username"],' +
                'input[placeholder*="اسم"],input[placeholder*="الاسم"],' +
                'input[type="text"]:not([id*="pass"]):not([name*="pass"])'
              );
              if (!nameInput || !nameInput.value.trim()) return;

              e.stopImmediatePropagation();
              e.preventDefault();

              checkRegisterAttempt(container, function () {
                btn.__smartRegBypass = true;
                btn.click();
              });
            }, true);
          });

          // مراقبة حقل الاسم لتحقق آني
          var nameInputs = modal.querySelectorAll(
            '#reg-name,#register-name,[name="name"],[name="username"],' +
            'input[placeholder*="اسم"],input[placeholder*="الاسم"]'
          );
          nameInputs.forEach(function (inp) {
            if (inp.__smartNameWatched) return;
            inp.__smartNameWatched = true;

            var debounceTimer = null;
            inp.addEventListener('input', function () {
              clearTimeout(debounceTimer);
              var val = inp.value.trim();
              if (!val || val.length < 2) return;

              debounceTimer = setTimeout(function () {
                getAllUsers(function (users) {
                  var existing = findUserByName(val, users);
                  if (existing) {
                    // تلوين خفيف فوري
                    inp.style.borderColor = '#f59e0b';
                    inp.style.boxShadow = '0 0 0 3px rgba(245,158,11,0.15)';

                    // رسالة تحذيرية خفيفة (لا أحمر بعد - بانتظار كلمة المرور)
                    var warnId = '_rs_name_warn';
                    var existing2 = byId(warnId);
                    if (!existing2) {
                      var warn = document.createElement('div');
                      warn.id = warnId;
                      warn.style.cssText = [
                        'color:#d97706',
                        'font-size:11px',
                        'font-weight:700',
                        'font-family:Almarai,Cairo,sans-serif',
                        'margin-top:5px',
                        'display:flex',
                        'align-items:center',
                        'gap:5px',
                        'direction:rtl'
                      ].join(';');
                      warn.innerHTML = '<i class="fas fa-info-circle"></i> هذا الاسم موجود - أدخل كلمة مروره للدخول إليه';
                      inp.parentNode.insertBefore(warn, inp.nextSibling);
                    }
                  } else {
                    // اسم متاح
                    inp.style.borderColor = '';
                    inp.style.boxShadow = '';
                    var w = byId('_rs_name_warn');
                    if (w) w.remove();
                    var e2 = byId('_rs_name_err');
                    if (e2) e2.remove();
                  }
                });
              }, 400);
            });
          });

        }, 300);
      }).observe(modal, { attributes: true, attributeFilter: ['style'], childList: true, subtree: true });
    });
  }

  /* ===================================================
     12. تهيئة
     =================================================== */
  function init() {
    patchRegisterFunctions();
    watchModals();

    setTimeout(patchRegisterFunctions, 1000);
    setTimeout(patchRegisterFunctions, 3000);

    console.log('✅ register-smart-patch v1 | اسم موجود+رمز صح = دخول | اسم موجود+رمز خاطئ = تنبيه');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();

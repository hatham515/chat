// default-colors-patch.js
// يضمن أن لون الاسم ولون خط الدردشة يكونان أسوداً (#000000)
// لكل زائر أو عضو جديد لم يختر لوناً مخصصاً بعد.
// إذا اختار المستخدم لوناً مختلفاً من الإعدادات يبقى كما هو.

(function () {

  var DEFAULT_NAME_COLOR = '#000000';
  var DEFAULT_MSG_COLOR  = '#000000';

  // ===== تطبيق القيم الافتراضية على كائن المستخدم =====
  function applyDefaultColors(user) {
    if (!user || typeof user !== 'object') return;

    // لون الاسم: نضبطه أسود فقط إذا كان غير موجود أو فارغاً
    if (!user.nameColor) {
      user.nameColor = DEFAULT_NAME_COLOR;
    }

    // لون الخط: نضبطه أسود فقط إذا كان غير موجود أو فارغاً
    if (!user.msgColor) {
      user.msgColor = DEFAULT_MSG_COLOR;
    }
  }

  // ===== 1) Hook على enterAsGuest =====
  var _origEnterAsGuest = window.enterAsGuest;
  window.enterAsGuest = function () {
    if (typeof _origEnterAsGuest === 'function') _origEnterAsGuest.apply(this, arguments);
    // بعد initChat يكون currentUser موجوداً
    setTimeout(function () {
      try {
        if (typeof currentUser !== 'undefined' && currentUser) {
          applyDefaultColors(currentUser);
          // تحديث في قائمة الأعضاء أيضاً
          if (typeof members !== 'undefined' && Array.isArray(members)) {
            var m = members.find(function (x) { return x.id === currentUser.id; });
            if (m) applyDefaultColors(m);
          }
        }
      } catch (e) {}
    }, 200);
  };

  // ===== 2) Hook على performRegister =====
  var _origPerformRegister = window.performRegister;
  window.performRegister = function () {
    if (typeof _origPerformRegister === 'function') _origPerformRegister.apply(this, arguments);
    setTimeout(function () {
      try {
        if (typeof currentUser !== 'undefined' && currentUser) {
          applyDefaultColors(currentUser);
          if (typeof members !== 'undefined' && Array.isArray(members)) {
            var m = members.find(function (x) { return x.id === currentUser.id; });
            if (m) applyDefaultColors(m);
          }
        }
      } catch (e) {}
    }, 200);
  };

  // ===== 3) Hook على performLogin =====
  var _origPerformLogin = window.performLogin;
  window.performLogin = function () {
    if (typeof _origPerformLogin === 'function') _origPerformLogin.apply(this, arguments);
    setTimeout(function () {
      try {
        if (typeof currentUser !== 'undefined' && currentUser) {
          applyDefaultColors(currentUser);
          if (typeof members !== 'undefined' && Array.isArray(members)) {
            var m = members.find(function (x) { return x.id === currentUser.id; });
            if (m) applyDefaultColors(m);
          }
        }
      } catch (e) {}
    }, 500);
  };

  // ===== 4) Hook على initChat =====
  var _origInitChat = window.initChat;
  window.initChat = function () {
    // طبّق الألوان الافتراضية قبل initChat
    try {
      if (typeof currentUser !== 'undefined' && currentUser) {
        applyDefaultColors(currentUser);
      }
    } catch (e) {}

    if (typeof _origInitChat === 'function') _origInitChat.apply(this, arguments);

    // وبعدها أيضاً للتأكد
    setTimeout(function () {
      try {
        if (typeof currentUser !== 'undefined' && currentUser) {
          applyDefaultColors(currentUser);
          if (typeof members !== 'undefined' && Array.isArray(members)) {
            var m = members.find(function (x) { return x.id === currentUser.id; });
            if (m) applyDefaultColors(m);
          }
        }
      } catch (e) {}
    }, 300);
  };

  // ===== 5) تطبيق فوري على المستخدم الحالي إن كان موجوداً =====
  setTimeout(function () {
    try {
      if (typeof currentUser !== 'undefined' && currentUser) {
        applyDefaultColors(currentUser);
        if (typeof members !== 'undefined' && Array.isArray(members)) {
          var m = members.find(function (x) { return x.id === currentUser.id; });
          if (m) applyDefaultColors(m);
        }
      }
    } catch (e) {}
  }, 800);

  console.log('✅ default-colors-patch: لون الاسم والخط الافتراضي = أسود');

})();

/**
 * avatar-cover-instant-patch.js v3
 * تم إعادة كتابته بالكامل - نهج آمن ومحدود
 *
 * المشكلة في v1/v2: كان الـ patch يراقب أي input[type=file]
 * في الصفحة ويطبّق الصورة على currentUser بدون تمييز،
 * مما يسبب تلوّث صورة الأدمن عند تغيير صورة عضو آخر.
 *
 * الحل في v3:
 * - لا نراقب input[type=file] نهائياً
 * - فقط نراقب تغييرات currentUser.avatarUrl نفسه
 *   (إذا تغيّر فعلاً للمستخدم الحالي → نعكسه في الهيدر فوراً)
 * - نستخدم MutationObserver محدود على الهيدر فقط
 */
(function () {
  'use strict';
  if (window.__avatarCoverInstantPatchV3) return;
  window.__avatarCoverInstantPatchV3 = true;

  function getCurrentUser() {
    try {
      if (typeof currentUser !== 'undefined' && currentUser) return currentUser;
    } catch (e) {}
    return window.currentUser || window.myUser || window.me || null;
  }

  /**
   * تحديث أيقونة الهيدر الصغيرة فقط (للمستخدم الحالي)
   * هذه الوظيفة الوحيدة الآمنة التي نقوم بها
   */
  function syncHeaderAvatar() {
    var cu = getCurrentUser();
    if (!cu) return;

    var headerAv = document.getElementById('user-avatar-sm');
    if (!headerAv) return;

    var avatarUrl = cu.avatarUrl || cu.avatar || cu.profilePic || cu.photo || null;
    var name = cu.name || cu.username || '؟';
    var initial = name.charAt(0) || '؟';

    if (avatarUrl) {
      // تحقق أن الصورة الحالية في الهيدر ليست هي نفسها (تجنّب reflow غير ضروري)
      var existingImg = headerAv.querySelector('img');
      if (existingImg && existingImg.src === avatarUrl) return;
      headerAv.innerHTML = '<img src="' + avatarUrl + '" style="width:100%;height:100%;border-radius:50%;object-fit:cover;" onerror="this.parentElement.textContent=\'' + initial + '\'">';
    } else {
      // لا صورة → اعرض الحرف الأول
      if (headerAv.innerHTML !== initial) {
        headerAv.textContent = initial;
      }
    }
  }

  /**
   * مراقبة تغييرات currentUser.avatarUrl بشكل دوري
   * بدلاً من مراقبة أي input في الصفحة
   */
  function watchCurrentUserAvatar() {
    var lastAvatarUrl = null;
    var lastUserId = null;

    setInterval(function () {
      var cu = getCurrentUser();
      if (!cu) return;

      var myId = String(cu.id || cu.uid || '');
      var avatarUrl = cu.avatarUrl || cu.avatar || cu.profilePic || cu.photo || null;

      // فقط إذا تغيّر الـ URL أو تغيّر المستخدم → حدّث الهيدر
      if (avatarUrl !== lastAvatarUrl || myId !== lastUserId) {
        lastAvatarUrl = avatarUrl;
        lastUserId = myId;
        syncHeaderAvatar();
      }
    }, 500);
  }

  /**
   * اعتراض saveUserData فقط (لا الدوال الأخرى)
   * لضمان تحديث الهيدر بعد الحفظ
   */
  function patchSaveUserData() {
    if (typeof window.saveUserData !== 'function' || window.saveUserData.__avatarV3Patched) return;
    var orig = window.saveUserData;
    window.saveUserData = function () {
      var result = orig.apply(this, arguments);
      // تأخير قصير لانتظار تحديث currentUser
      setTimeout(syncHeaderAvatar, 150);
      return result;
    };
    window.saveUserData.__avatarV3Patched = true;
  }

  function init() {
    syncHeaderAvatar();
    watchCurrentUserAvatar();
    patchSaveUserData();

    // محاولة إضافية بعد تحميل main.js
    setTimeout(function () {
      patchSaveUserData();
      syncHeaderAvatar();
    }, 1000);

    setTimeout(function () {
      patchSaveUserData();
      syncHeaderAvatar();
    }, 3000);

    console.log('✅ avatar-cover-instant-patch v3 loaded (safe mode)');
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

})();

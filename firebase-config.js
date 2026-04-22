// firebase-config.js v3
// ✅ Database فقط — بدون Auth SDK (يتجنب CSP errors من apis.google.com)
// ✅ UID ثابت محلي لكل مستخدم

(function () {
  'use strict';
  if (window.__firebaseInitialized) return;

  var firebaseConfig = {
    apiKey: "AIzaSyB9BCqw-8-f6RQyCkXI-kcqHaXYS4hWGHY",
    authDomain: "fakhr-alarab-chat.firebaseapp.com",
    databaseURL: "https://fakhr-alarab-chat-default-rtdb.firebaseio.com",
    projectId: "fakhr-alarab-chat",
    storageBucket: "fakhr-alarab-chat.firebasestorage.app",
    messagingSenderId: "565911836729",
    appId: "1:565911836729:web:14979e95ec54ac3578d5e8"
  };

  // ══════════════════════════════════════════
  // UID ثابت محلي — يُحفظ في localStorage
  // نفس المستخدم يحصل على نفس الـ UID دائماً
  // ══════════════════════════════════════════
  function getLocalUID() {
    var key = '__fb_local_uid';
    try {
      var uid = localStorage.getItem(key);
      if (!uid) {
        uid = 'u_' + Math.random().toString(36).substr(2, 9)
                  + Math.random().toString(36).substr(2, 9);
        localStorage.setItem(key, uid);
      }
      return uid;
    } catch (e) {
      // localStorage محجوب (private mode)
      return 'tmp_' + Math.random().toString(36).substr(2, 12);
    }
  }

  function initLocalUID() {
    var uid = getLocalUID();
    window.__fbUID      = uid;
    window.__fbAnon     = true;
    window.__fbAuthReady = true;
    document.dispatchEvent(new CustomEvent('fb-auth-ready', {
      detail: { uid: uid, isAnonymous: true, isLocal: true }
    }));
    console.log('✅ Firebase: Local UID جاهز —', uid.substr(0, 14) + '...');
  }

  // ══════════════════════════════════════════
  // تأكد من وجود Firebase SDK
  // ══════════════════════════════════════════
  if (typeof firebase === 'undefined') {
    console.error('❌ Firebase SDK غير موجود');
    initLocalUID();
    return;
  }

  // ══════════════════════════════════════════
  // تهيئة Firebase App
  // ══════════════════════════════════════════
  try {
    if (!firebase.apps.length) {
      firebase.initializeApp(firebaseConfig);
    }
    window.__fbApp = firebase.app();
    window.__firebaseInitialized = true;
    console.log('✅ Firebase App: جاهز');
  } catch (e) {
    console.error('❌ Firebase initializeApp فشل:', e.message);
    initLocalUID();
    return;
  }

  // ══════════════════════════════════════════
  // Realtime Database
  // ══════════════════════════════════════════
  try {
    window.__fbDB = firebase.database();
    console.log('✅ Firebase Database: جاهز');
  } catch (e) {
    console.warn('⚠️ Firebase Database غير متاح:', e.message);
    window.__fbDB = null;
  }

  // ══════════════════════════════════════════
  // تفعيل Local UID مباشرة (بدون Auth)
  // ══════════════════════════════════════════
  initLocalUID();

  console.log('✅ firebase-config.js v3: جاهز (Database + Local UID — بدون Auth SDK)');
})();

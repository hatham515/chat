// firebase-bridge.js v1
// ═══════════════════════════════════════════════════════════════
// الجسر بين main.js و Firebase Realtime Database
// يربط دوال main.js بـ Firebase بدون تعديل main.js مباشرة
// ═══════════════════════════════════════════════════════════════

(function () {
  'use strict';

  if (window.__firebaseBridge) return;
  window.__firebaseBridge = true;

  // ══════════════════════════════════════════
  // ① انتظار تهيئة Firebase وmain.js معاً
  // ══════════════════════════════════════════
  function waitForReady(cb) {
    var checks = 0;
    var interval = setInterval(function () {
      checks++;
      var ready =
        window.__fbDB &&
        window.__fbUID &&
        typeof window.sendMessage === 'function' &&
        typeof window.renderMessages === 'function' &&
        typeof window.members !== 'undefined';

      if (ready) {
        clearInterval(interval);
        cb();
      } else if (checks > 100) {
        clearInterval(interval);
        console.warn('⚠️ firebase-bridge: انتهى الوقت قبل اكتمال التهيئة');
      }
    }, 100);
  }

  // ══════════════════════════════════════════
  // ② الغرفة الحالية
  // ══════════════════════════════════════════
  var _currentListeningRoom = null;
  var _stopListenFn = null;

  // ══════════════════════════════════════════
  // ③ ربط renderMessages لتشغيل Firebase أيضاً
  // ══════════════════════════════════════════
  function hookRenderMessages() {
    if (window.__fbBridgeRenderHooked) return;
    window.__fbBridgeRenderHooked = true;

    var origRenderMessages = window.renderMessages;
    window.renderMessages = function () {
      // استدعاء الأصلي أولاً (يعرض الرسائل المحلية)
      if (typeof origRenderMessages === 'function') {
        origRenderMessages.apply(this, arguments);
      }
      // تحميل رسائل الغرفة من Firebase
      var roomId = window.currentRoom || 'general';
      startListeningToRoom(roomId);
    };

    console.log('✅ firebase-bridge: renderMessages مربوط');
  }

  // ══════════════════════════════════════════
  // ④ ربط sendMessage لإرسال الرسائل لـ Firebase
  // ══════════════════════════════════════════
  function hookSendMessage() {
    if (window.__fbBridgeSendHooked) return;
    window.__fbBridgeSendHooked = true;

    var origSendMessage = window.sendMessage;
    window.sendMessage = function () {
      // تنفيذ الأصلي (يضيف الرسالة محلياً ويعرضها)
      if (typeof origSendMessage === 'function') {
        origSendMessage.apply(this, arguments);
      }

      // إرسال آخر رسالة إلى Firebase
      var cu = window.currentUser;
      var cr = window.currentRoom || 'general';
      var msgs = window.messages && window.messages[cr];
      if (!cu || !msgs || msgs.length === 0) return;

      var lastMsg = msgs[msgs.length - 1];
      if (!lastMsg || lastMsg._sentToFirebase) return;

      // منع الإرسال المزدوج
      lastMsg._sentToFirebase = true;

      var msgData = {
        id: lastMsg.id,
        authorId: cu.id,
        author: cu.name,
        text: lastMsg.text || '',
        imageUrl: lastMsg.imageUrl || null,
        audioUrl: lastMsg.audioUrl || null,
        stickerUrl: lastMsg.stickerUrl || null,
        stickerName: lastMsg.stickerName || null,
        time: lastMsg.time || Date.now(),
        isSystem: lastMsg.isSystem || false,
        nameColor: lastMsg.nameColor || '',
        nameFont: lastMsg.nameFont || '',
        nameFontWeight: lastMsg.nameFontWeight || 900,
        nameSparkle: lastMsg.nameSparkle || 'none',
        msgFont: lastMsg.msgFont || '',
        msgColor: lastMsg.msgColor || '',
        replyTo: lastMsg.replyTo || null,
        gender: cu.gender || 'nosex',
        role: cu.role || 'عضو',
        avatarUrl: cu.avatarUrl || null
      };

      if (typeof window.fbSendMessage === 'function') {
        window.fbSendMessage(cr, msgData).catch(function (e) {
          console.warn('⚠️ firebase-bridge: فشل إرسال الرسالة:', e.message);
        });
      }
    };

    console.log('✅ firebase-bridge: sendMessage مربوط');
  }

  // ══════════════════════════════════════════
  // ⑤ الاستماع لرسائل غرفة من Firebase
  // ══════════════════════════════════════════
  function startListeningToRoom(roomId) {
    if (_currentListeningRoom === roomId && _stopListenFn) return;

    // إيقاف الاستماع القديم
    if (_stopListenFn) {
      _stopListenFn();
      _stopListenFn = null;
    }

    _currentListeningRoom = roomId;

    if (typeof window.fbListenRoom !== 'function') return;

    // الرسائل المحلية الموجودة (IDs)
    var localMsgIds = new Set();
    var localMsgs = (window.messages && window.messages[roomId]) || [];
    localMsgs.forEach(function (m) { if (m.id) localMsgIds.add(m.id); });

    _stopListenFn = window.fbListenRoom(roomId, function (msgKey, msgData) {
      if (!msgData) return;

      // تجنب إضافة رسائل مكررة
      var msgId = msgData.id || msgKey;
      if (localMsgIds.has(msgId)) return;
      localMsgIds.add(msgId);

      // بناء كائن الرسالة المتوافق مع main.js
      var cu = window.currentUser;
      var isOwn = cu && (msgData.authorId === cu.id || msgData.userId === cu.id);

      var msg = {
        id: msgId,
        authorId: msgData.authorId || msgData.userId || 'unknown',
        author: msgData.author || msgData.authorName || 'مجهول',
        text: msgData.text || '',
        imageUrl: msgData.imageUrl || null,
        audioUrl: msgData.audioUrl || null,
        stickerUrl: msgData.stickerUrl || null,
        stickerName: msgData.stickerName || null,
        time: msgData.time || msgData.timestamp || Date.now(),
        isOwn: isOwn,
        isSystem: msgData.isSystem || false,
        nameColor: msgData.nameColor || msgData.color || '',
        nameFont: msgData.nameFont || '',
        nameFontWeight: msgData.nameFontWeight || 900,
        nameSparkle: msgData.nameSparkle || 'none',
        msgFont: msgData.msgFont || '',
        msgColor: msgData.msgColor || '',
        replyTo: msgData.replyTo || null,
        gender: msgData.gender || 'nosex',
        role: msgData.role || 'عضو',
        avatarUrl: msgData.avatarUrl || null,
        _fromFirebase: true
      };

      // إضافة رسالة عضو آخر من الغرفة
      if (!isOwn) {
        // تحديث بيانات المرسل في قائمة الأعضاء إن كانت غير موجودة
        if (window.members) {
          var existing = window.members.find(function (m) { return m.id === msg.authorId; });
          if (!existing && msg.authorId !== 'unknown') {
            window.members.push({
              id: msg.authorId,
              name: msg.author,
              role: msg.role,
              color: msg.nameColor || '#64748b',
              gender: msg.gender,
              status: 'online',
              avatarUrl: msg.avatarUrl,
              nameColor: msg.nameColor || '',
              nameFont: msg.nameFont || '',
              nameFontWeight: msg.nameFontWeight || 900,
              nameSparkle: msg.nameSparkle || 'none',
              msgFont: msg.msgFont || '',
              msgColor: msg.msgColor || '',
              xp: 0,
              gold: 0,
              _fromFirebase: true
            });

            // تحديث قائمة الأعضاء
            if (typeof window.renderMembers === 'function') {
              setTimeout(window.renderMembers, 100);
            }
          }
        }

        // إضافة الرسالة للمصفوفة المحلية وعرضها
        if (window.messages) {
          if (!window.messages[roomId]) window.messages[roomId] = [];
          window.messages[roomId].push(msg);
        }

        // عرض الرسالة إن كانت الغرفة نفسها
        if (window.currentRoom === roomId && typeof window.appendMessage === 'function') {
          window.appendMessage(msg, true);
        }
      }
    });

    console.log('✅ firebase-bridge: يستمع لغرفة', roomId);
  }

  // ══════════════════════════════════════════
  // ⑥ ربط saveUserData لحفظ الملف الشخصي في Firebase
  // ══════════════════════════════════════════
  function hookSaveUserData() {
    if (window.__fbBridgeSaveHooked) return;
    window.__fbBridgeSaveHooked = true;

    var origSaveUserData = window.saveUserData;
    window.saveUserData = function () {
      // الأصلي أولاً
      if (typeof origSaveUserData === 'function') {
        origSaveUserData.apply(this, arguments);
      }

      // حفظ في Firebase
      var cu = window.currentUser;
      if (!cu || !cu.id || cu.role === 'زائر') return;

      var profileData = {
        id: cu.id,
        name: cu.name || '',
        role: cu.role || 'عضو',
        color: cu.color || '#64748b',
        gender: cu.gender || 'nosex',
        status: cu.isGhost ? 'ghost' : 'online',
        xp: cu.xp || 0,
        gold: cu.gold || 0,
        nameColor: cu.nameColor || '',
        nameFont: cu.nameFont || '',
        nameFontWeight: cu.nameFontWeight || 900,
        nameSparkle: cu.nameSparkle || 'none',
        msgFont: cu.msgFont || '',
        msgColor: cu.msgColor || '',
        avatarUrl: cu.avatarUrl || null,
        coverUrl: cu.coverUrl || null,
        age: cu.age || null,
        country: cu.country || '',
        statusText: cu.statusText || '',
        bioText: cu.bioText || '',
        joinDate: cu.joinDate || Date.now()
      };

      if (typeof window.fbSaveProfile === 'function') {
        window.fbSaveProfile(profileData).catch(function (e) {
          console.warn('⚠️ firebase-bridge: فشل حفظ الملف الشخصي:', e.message);
        });
      }
    };

    console.log('✅ firebase-bridge: saveUserData مربوط');
  }

  // ══════════════════════════════════════════
  // ⑦ تسجيل الحضور عند دخول الغرفة
  // ══════════════════════════════════════════
  function hookInitChat() {
    if (window.__fbBridgeInitHooked) return;
    window.__fbBridgeInitHooked = true;

    var origInitChat = window.initChat;
    window.initChat = function () {
      if (typeof origInitChat === 'function') {
        origInitChat.apply(this, arguments);
      }

      var cu = window.currentUser;
      if (!cu) return;

      // تسجيل الحضور في Firebase
      if (typeof window.fbSetOnline === 'function') {
        var cr = window.currentRoom || 'general';
        window.fbSetOnline(cr, {
          name: cu.name,
          role: cu.role || 'عضو',
          color: cu.color || '#64748b',
          gender: cu.gender || 'nosex',
          avatarUrl: cu.avatarUrl || null,
          nameColor: cu.nameColor || '',
          isGhost: cu.isGhost || false
        });
      }

      // مزامنة الملف الشخصي الأولية
      setTimeout(function () {
        if (typeof window.saveUserData === 'function') {
          window.saveUserData();
        }
      }, 1000);

      console.log('✅ firebase-bridge: تم تسجيل الحضور في Firebase');
    };

    console.log('✅ firebase-bridge: initChat مربوط');
  }

  // ══════════════════════════════════════════
  // ⑧ تسجيل المغادرة عند الخروج
  // ══════════════════════════════════════════
  function hookLogOut() {
    if (window.__fbBridgeLogoutHooked) return;
    window.__fbBridgeLogoutHooked = true;

    var origLogOut = window.logOut;
    window.logOut = function () {
      // إيقاف الاستماع للرسائل
      if (_stopListenFn) {
        _stopListenFn();
        _stopListenFn = null;
      }
      // تسجيل المغادرة
      if (typeof window.fbSetOffline === 'function') {
        window.fbSetOffline();
      }
      // الأصلي
      if (typeof origLogOut === 'function') {
        origLogOut.apply(this, arguments);
      }
    };

    console.log('✅ firebase-bridge: logOut مربوط');
  }

  // ══════════════════════════════════════════
  // ⑨ مراقبة تغيير الغرفة (currentRoom)
  // ══════════════════════════════════════════
  function watchRoomChange() {
    var lastRoom = null;
    setInterval(function () {
      var cr = window.currentRoom;
      if (cr && cr !== lastRoom) {
        lastRoom = cr;
        startListeningToRoom(cr);

        // تحديث الحضور في الغرفة الجديدة
        var cu = window.currentUser;
        if (cu && typeof window.fbSetOnline === 'function') {
          window.fbSetOnline(cr, {
            name: cu.name,
            role: cu.role || 'عضو',
            color: cu.color || '#64748b',
            gender: cu.gender || 'nosex',
            avatarUrl: cu.avatarUrl || null,
            nameColor: cu.nameColor || '',
            isGhost: cu.isGhost || false
          });
        }
      }
    }, 500);
  }

  // ══════════════════════════════════════════
  // ⑩ تشغيل الجسر
  // ══════════════════════════════════════════
  waitForReady(function () {
    hookRenderMessages();
    hookSendMessage();
    hookSaveUserData();
    hookInitChat();
    hookLogOut();
    watchRoomChange();

    console.log('✅ firebase-bridge v1: جاهز — الشات مربوط بـ Firebase 🔥');
  });

})();

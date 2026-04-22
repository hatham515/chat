// firebase-db.js v1
// طبقة قاعدة البيانات Firebase لشات فخر العرب
//
// هيكل قاعدة البيانات:
// /rooms/{roomId}/messages/{msgId}     ← رسائل الغرف
// /rooms/{roomId}/online/{uid}         ← المتواجدون في الغرفة
// /users/{uid}                         ← بيانات المستخدم والإعدادات
// /privateMessages/{chatId}/messages   ← الرسائل الخاصة (تُحذف يومياً)
// /roomsList                           ← قائمة الغرف المتاحة

(function () {
  'use strict';
  if (window.__firebaseDBLayer) return;
  window.__firebaseDBLayer = true;

  // ══════════════════════════════════════════
  // مسارات قاعدة البيانات
  // ══════════════════════════════════════════
  var PATHS = {
    roomMessages : function (id) { return 'rooms/' + id + '/messages'; },
    roomOnline   : function (id) { return 'rooms/' + id + '/online'; },
    roomInfo     : function (id) { return 'roomsList/' + id; },
    userProfile  : function (uid) { return 'users/' + uid; },
    privateChat  : function (a, b) {
      var ids = [a, b].sort();
      return 'privateMessages/' + ids[0] + '_' + ids[1] + '/messages';
    },
    privateMeta  : function (a, b) {
      var ids = [a, b].sort();
      return 'privateMessages/' + ids[0] + '_' + ids[1] + '/meta';
    }
  };

  // ══════════════════════════════════════════
  // مساعد: انتظار جاهزية Firebase
  // ══════════════════════════════════════════
  function withDB(cb) {
    if (window.__fbDB && window.__fbUID) {
      cb(window.__fbDB, window.__fbUID);
    } else {
      document.addEventListener('fb-auth-ready', function (e) {
        if (window.__fbDB) cb(window.__fbDB, e.detail.uid);
      }, { once: true });
    }
  }

  // ══════════════════════════════════════════
  // ① الملف الشخصي للمستخدم
  // ══════════════════════════════════════════

  /** حفظ بيانات المستخدم */
  window.fbSaveProfile = function (data) {
    return new Promise(function (resolve, reject) {
      withDB(function (db, uid) {
        db.ref(PATHS.userProfile(uid)).update(
          Object.assign({}, data, {
            uid: uid,
            updatedAt: firebase.database.ServerValue.TIMESTAMP
          })
        ).then(resolve).catch(reject);
      });
    });
  };

  /** تحميل بيانات مستخدم بـ UID */
  window.fbLoadProfile = function (uid) {
    return new Promise(function (resolve, reject) {
      withDB(function (db) {
        db.ref(PATHS.userProfile(uid)).once('value')
          .then(function (snap) { resolve(snap.val()); })
          .catch(reject);
      });
    });
  };

  /** تحميل ملف المستخدم الحالي */
  window.fbLoadMyProfile = function () {
    if (!window.__fbUID) return Promise.resolve(null);
    return window.fbLoadProfile(window.__fbUID);
  };

  /** مراقبة تغييرات الملف الشخصي */
  window.fbWatchProfile = function (uid, onChange) {
    withDB(function (db) {
      db.ref(PATHS.userProfile(uid)).on('value', function (snap) {
        if (onChange) onChange(snap.val());
      });
    });
    return function () {
      withDB(function (db) {
        db.ref(PATHS.userProfile(uid)).off();
      });
    };
  };

  // ══════════════════════════════════════════
  // ② رسائل الغرف
  // ══════════════════════════════════════════

  var _roomListeners = {};

  /** الاستماع لرسائل غرفة */
  window.fbListenRoom = function (roomId, onAdded, onRemoved) {
    withDB(function (db) {
      // إلغاء الاستماع السابق لنفس الغرفة
      if (_roomListeners[roomId]) {
        db.ref(PATHS.roomMessages(roomId)).off();
        delete _roomListeners[roomId];
      }

      var ref = db.ref(PATHS.roomMessages(roomId))
        .orderByChild('timestamp')
        .limitToLast(150);

      ref.on('child_added', function (snap) {
        if (onAdded) onAdded(snap.key, snap.val());
      });

      ref.on('child_changed', function (snap) {
        if (onAdded) onAdded(snap.key, snap.val());
      });

      if (onRemoved) {
        ref.on('child_removed', function (snap) {
          onRemoved(snap.key);
        });
      }

      _roomListeners[roomId] = ref;
    });

    return function () {
      withDB(function (db) {
        if (_roomListeners[roomId]) {
          db.ref(PATHS.roomMessages(roomId)).off();
          delete _roomListeners[roomId];
        }
      });
    };
  };

  /** إيقاف الاستماع لغرفة */
  window.fbStopListenRoom = function (roomId) {
    withDB(function (db) {
      db.ref(PATHS.roomMessages(roomId)).off();
      delete _roomListeners[roomId];
    });
  };

  /** إرسال رسالة في غرفة */
  window.fbSendMessage = function (roomId, msgData) {
    return new Promise(function (resolve, reject) {
      withDB(function (db, uid) {
        var ref = db.ref(PATHS.roomMessages(roomId)).push();
        ref.set(Object.assign({}, msgData, {
          userId    : uid,
          timestamp : firebase.database.ServerValue.TIMESTAMP
        })).then(function () {
          resolve(ref.key);
        }).catch(reject);
      });
    });
  };

  /** حذف رسالة من غرفة */
  window.fbDeleteMessage = function (roomId, msgId) {
    return new Promise(function (resolve, reject) {
      withDB(function (db) {
        db.ref(PATHS.roomMessages(roomId) + '/' + msgId)
          .remove().then(resolve).catch(reject);
      });
    });
  };

  /** تحميل آخر N رسالة مرة واحدة */
  window.fbLoadMessages = function (roomId, limit) {
    limit = limit || 100;
    return new Promise(function (resolve, reject) {
      withDB(function (db) {
        db.ref(PATHS.roomMessages(roomId))
          .orderByChild('timestamp')
          .limitToLast(limit)
          .once('value')
          .then(function (snap) {
            var msgs = [];
            snap.forEach(function (child) {
              msgs.push(Object.assign({ id: child.key }, child.val()));
            });
            resolve(msgs);
          }).catch(reject);
      });
    });
  };

  // ══════════════════════════════════════════
  // ③ الحضور (من هو متواجد في الغرفة)
  // ══════════════════════════════════════════

  var _presenceRef = null;

  /** تسجيل المستخدم الحالي كمتواجد */
  window.fbSetOnline = function (roomId, userData) {
    withDB(function (db, uid) {
      // احذف من الغرفة القديمة إن وجدت
      if (_presenceRef) {
        _presenceRef.onDisconnect().cancel();
        _presenceRef.remove();
      }

      _presenceRef = db.ref(PATHS.roomOnline(roomId) + '/' + uid);
      _presenceRef.set(Object.assign({}, userData, {
        uid      : uid,
        online   : true,
        joinedAt : firebase.database.ServerValue.TIMESTAMP
      }));

      // حذف تلقائي عند قطع الاتصال
      _presenceRef.onDisconnect().remove();
    });
  };

  /** مغادرة الغرفة */
  window.fbSetOffline = function () {
    if (_presenceRef) {
      _presenceRef.onDisconnect().cancel();
      _presenceRef.remove();
      _presenceRef = null;
    }
  };

  /** مراقبة المتواجدين في غرفة */
  window.fbListenOnline = function (roomId, onChange) {
    withDB(function (db) {
      db.ref(PATHS.roomOnline(roomId)).on('value', function (snap) {
        var members = [];
        snap.forEach(function (child) {
          members.push(Object.assign({ uid: child.key }, child.val()));
        });
        if (onChange) onChange(members);
      });
    });
    return function () {
      withDB(function (db) {
        db.ref(PATHS.roomOnline(roomId)).off();
      });
    };
  };

  // ══════════════════════════════════════════
  // ④ الرسائل الخاصة
  // ══════════════════════════════════════════

  var _pmListeners = {};

  /** إرسال رسالة خاصة */
  window.fbSendPrivate = function (toUid, msgData) {
    return new Promise(function (resolve, reject) {
      withDB(function (db, uid) {
        var path = PATHS.privateChat(uid, toUid);
        var ref  = db.ref(path).push();
        ref.set(Object.assign({}, msgData, {
          senderId   : uid,
          receiverId : toUid,
          timestamp  : firebase.database.ServerValue.TIMESTAMP,
          read       : false
        })).then(function () {
          // تحديث الـ meta للمحادثة
          db.ref(PATHS.privateMeta(uid, toUid)).update({
            lastMsg  : msgData.text || '📷 صورة',
            lastTime : firebase.database.ServerValue.TIMESTAMP,
            between  : [uid, toUid].sort().join('_')
          });
          resolve(ref.key);
        }).catch(reject);
      });
    });
  };

  /** الاستماع لرسائل خاصة مع شخص */
  window.fbListenPrivate = function (toUid, onMsg) {
    withDB(function (db, uid) {
      var path = PATHS.privateChat(uid, toUid);
      var key  = uid + '_' + toUid;

      if (_pmListeners[key]) {
        db.ref(path).off();
      }

      var ref = db.ref(path)
        .orderByChild('timestamp')
        .limitToLast(80);

      ref.on('child_added', function (snap) {
        if (onMsg) onMsg(snap.key, snap.val());
      });

      _pmListeners[key] = ref;
    });

    return function () {
      withDB(function (db, uid) {
        var path = PATHS.privateChat(uid, toUid);
        var key  = uid + '_' + toUid;
        db.ref(path).off();
        delete _pmListeners[key];
      });
    };
  };

  /** تحميل الرسائل الخاصة مرة واحدة */
  window.fbLoadPrivate = function (toUid, limit) {
    limit = limit || 80;
    return new Promise(function (resolve, reject) {
      withDB(function (db, uid) {
        db.ref(PATHS.privateChat(uid, toUid))
          .orderByChild('timestamp')
          .limitToLast(limit)
          .once('value')
          .then(function (snap) {
            var msgs = [];
            snap.forEach(function (child) {
              msgs.push(Object.assign({ id: child.key }, child.val()));
            });
            resolve(msgs);
          }).catch(reject);
      });
    });
  };

  /** تحديد رسائل كمقروءة */
  window.fbMarkPrivateRead = function (toUid) {
    withDB(function (db, uid) {
      var path = PATHS.privateChat(uid, toUid);
      db.ref(path).orderByChild('receiverId').equalTo(uid)
        .once('value')
        .then(function (snap) {
          var updates = {};
          snap.forEach(function (child) {
            if (!child.val().read) {
              updates[child.key + '/read'] = true;
            }
          });
          if (Object.keys(updates).length) {
            db.ref(path).update(updates);
          }
        });
    });
  };

  // ══════════════════════════════════════════
  // ⑤ تنظيف الرسائل الخاصة (أقدم من 24 ساعة)
  // ══════════════════════════════════════════
  window.fbCleanOldPrivate = function (toUid) {
    withDB(function (db, uid) {
      var path   = PATHS.privateChat(uid, toUid);
      var cutoff = Date.now() - (24 * 60 * 60 * 1000);

      db.ref(path)
        .orderByChild('timestamp')
        .endAt(cutoff)
        .once('value')
        .then(function (snap) {
          var updates = {};
          snap.forEach(function (child) { updates[child.key] = null; });
          var count = Object.keys(updates).length;
          if (count > 0) {
            db.ref(path).update(updates);
            console.log('🧹 Firebase PM: حذف', count, 'رسالة قديمة مع', toUid);
          }
        });
    });
  };

  // تنظيف تلقائي عند تحميل الصفحة (كل المحادثات الخاصة بالمستخدم الحالي)
  document.addEventListener('fb-auth-ready', function () {
    withDB(function (db, uid) {
      var cutoff = Date.now() - (24 * 60 * 60 * 1000);
      // تنظيف شامل لجميع المحادثات الخاصة التي يكون فيها المستخدم الحالي
      db.ref('privateMessages')
        .orderByKey()
        .once('value')
        .then(function (snap) {
          snap.forEach(function (chat) {
            var chatId = chat.key;
            if (!chatId.includes(uid)) return;
            var messagesRef = db.ref('privateMessages/' + chatId + '/messages');
            messagesRef.orderByChild('timestamp').endAt(cutoff).once('value')
              .then(function (msgs) {
                var updates = {};
                msgs.forEach(function (m) { updates[m.key] = null; });
                var count = Object.keys(updates).length;
                if (count > 0) {
                  messagesRef.update(updates);
                  console.log('🧹 Auto-clean PM [' + chatId + ']:', count, 'رسالة');
                }
              });
          });
        });
    });
  }, { once: true });

  // ══════════════════════════════════════════
  // ⑥ قائمة الغرف
  // ══════════════════════════════════════════

  /** تحميل قائمة الغرف */
  window.fbLoadRooms = function () {
    return new Promise(function (resolve, reject) {
      withDB(function (db) {
        db.ref('roomsList').once('value')
          .then(function (snap) {
            var rooms = [];
            snap.forEach(function (child) {
              rooms.push(Object.assign({ id: child.key }, child.val()));
            });
            resolve(rooms);
          }).catch(reject);
      });
    });
  };

  /** إنشاء أو تحديث غرفة */
  window.fbSaveRoom = function (roomId, roomData) {
    return new Promise(function (resolve, reject) {
      withDB(function (db) {
        db.ref(PATHS.roomInfo(roomId)).update(
          Object.assign({}, roomData, {
            id        : roomId,
            updatedAt : firebase.database.ServerValue.TIMESTAMP
          })
        ).then(resolve).catch(reject);
      });
    });
  };

  // ══════════════════════════════════════════
  // ⑦ دوال مساعدة عامة
  // ══════════════════════════════════════════

  /** هل Firebase جاهز؟ */
  window.fbIsReady = function () {
    return !!(window.__fbDB && window.__fbUID && window.__firebaseInitialized);
  };

  /** الـ UID الحالي */
  window.fbGetUID = function () {
    return window.__fbUID || null;
  };

  /** الـ ServerValue.TIMESTAMP */
  window.fbTimestamp = function () {
    return firebase.database.ServerValue.TIMESTAMP;
  };

  console.log('✅ firebase-db.js v1: طبقة قاعدة البيانات جاهزة');
})();

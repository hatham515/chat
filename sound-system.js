/**
 * sound-system.js v11 — FINAL NO-CONFLICT
 * =========================================
 * - لا Object.defineProperty (كان يُوقف main.js بـ SyntaxError)
 * - window.__soundCore = الدالة الداخلية المحمية (لا يمسها أي ملف)
 * - window.playSound = wrapper بسيط (main.js يكتب فوقه بعد التحميل = لا بأس)
 * - realtime-sounds-patch يستدعي window.__soundCore مباشرةً دائماً
 */
(function () {
  'use strict';

  if (window.__soundSystemV11) return;
  window.__soundSystemV11 = true;
  window.__soundSystemV10 = true;
  window.__soundSystemV9  = true;
  window.__soundSystemV8  = true;
  window.__soundSystemV7  = true;

  // ══════════════════════════════════════════════
  //  الإعدادات — الحالة الافتراضية: كل الأصوات مفعّلة
  // ══════════════════════════════════════════════
  window.__soundSettings = window.__soundSettings || {
    soundChat:    true,
    soundPrivate: true,
    soundMention: true,
    soundNotif:   true,
    soundMuteAll: false
  };

  // ══════════════════════════════════════════════
  //  قراءة الإعدادات في لحظة الاستدعاء
  // ══════════════════════════════════════════════
  function _readSettings() {
    var s = window.__soundSettings;
    try {
      var cu = window.__currentUser || window.currentUser;
      if (cu && cu.id) {
        if (cu.soundChat     !== undefined) s.soundChat     = !!cu.soundChat;
        if (cu.soundPrivate  !== undefined) s.soundPrivate  = !!cu.soundPrivate;
        if (cu.soundMention  !== undefined) s.soundMention  = !!cu.soundMention;
        if (cu.soundNotif    !== undefined) s.soundNotif    = !!cu.soundNotif;
        if (cu.soundMuteAll  !== undefined) s.soundMuteAll  = !!cu.soundMuteAll;
      }
    } catch(e) {}
    return s;
  }

  // ══════════════════════════════════════════════
  //  AudioContext
  // ══════════════════════════════════════════════
  var _ctx = null;

  function getCtx() {
    if (window.__globalAudioCtx && window.__globalAudioCtx.state !== 'closed') {
      _ctx = window.__globalAudioCtx;
      return _ctx;
    }
    if (_ctx && _ctx.state !== 'closed') return _ctx;
    try {
      _ctx = new (window.AudioContext || window.webkitAudioContext)();
      window.__globalAudioCtx = _ctx;
    } catch(e) { return null; }
    return _ctx;
  }

  function ensureRunning(ctx, cb) {
    if (!ctx) return;
    if (ctx.state === 'running') { cb(ctx); return; }
    if (ctx.state === 'suspended') {
      ctx.resume().then(function() { cb(ctx); }).catch(function(){});
    }
  }

  function playNotes(notes) {
    var ctx = getCtx();
    if (!ctx) return;
    ensureRunning(ctx, function(ctx) {
      var now = ctx.currentTime;
      notes.forEach(function(n) {
        var osc  = ctx.createOscillator();
        var gain = ctx.createGain();
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.type = n.type || 'sine';
        osc.frequency.setValueAtTime(n.freq, now + n.start);
        var attack = n.envAttack || 0.005;
        var vol    = n.vol || 0.5;
        gain.gain.setValueAtTime(0, now + n.start);
        gain.gain.linearRampToValueAtTime(vol, now + n.start + attack);
        gain.gain.exponentialRampToValueAtTime(0.001, now + n.start + n.dur);
        osc.start(now + n.start);
        osc.stop(now + n.start + n.dur + 0.02);
      });
    });
  }

  // ══════════════════════════════════════════════
  //  الأصوات
  // ══════════════════════════════════════════════
  var SOUNDS = {
    message: function() {
      playNotes([
        { freq: 1200, start: 0,    dur: 0.12, type: 'sine', vol: 0.4 },
        { freq: 900,  start: 0.11, dur: 0.18, type: 'sine', vol: 0.25 }
      ]);
    },
    private: function() {
      playNotes([
        { freq: 600,  start: 0,    dur: 0.15, type: 'sine', vol: 0.55 },
        { freq: 900,  start: 0.18, dur: 0.15, type: 'sine', vol: 0.55 },
        { freq: 1200, start: 0.36, dur: 0.25, type: 'sine', vol: 0.6  }
      ]);
    },
    pm: function() { SOUNDS.private(); },
    mention: function() {
      playNotes([
        { freq: 1400, start: 0,    dur: 0.1,  type: 'triangle', vol: 0.65 },
        { freq: 1400, start: 0.14, dur: 0.1,  type: 'triangle', vol: 0.65 },
        { freq: 1800, start: 0.28, dur: 0.22, type: 'triangle', vol: 0.7  }
      ]);
    },
    notification: function() {
      playNotes([
        { freq: 880, start: 0,    dur: 0.22, type: 'sine', vol: 0.6 },
        { freq: 660, start: 0.25, dur: 0.3,  type: 'sine', vol: 0.5 }
      ]);
    },
    friend: function() {
      playNotes([
        { freq: 523, start: 0,   dur: 0.25, type: 'sine', vol: 0.5  },
        { freq: 659, start: 0.2, dur: 0.25, type: 'sine', vol: 0.5  },
        { freq: 784, start: 0.4, dur: 0.35, type: 'sine', vol: 0.55 }
      ]);
    },
    join: function() {
      var ctx = getCtx();
      if (!ctx) return;
      ensureRunning(ctx, function(ctx) {
        var now  = ctx.currentTime;
        var osc  = ctx.createOscillator();
        var gain = ctx.createGain();
        osc.connect(gain); gain.connect(ctx.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(300, now);
        osc.frequency.linearRampToValueAtTime(700, now + 0.35);
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.45, now + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
        osc.start(now); osc.stop(now + 0.42);
      });
    },
    leave: function() {
      var ctx = getCtx();
      if (!ctx) return;
      ensureRunning(ctx, function(ctx) {
        var now  = ctx.currentTime;
        var osc  = ctx.createOscillator();
        var gain = ctx.createGain();
        osc.connect(gain); gain.connect(ctx.destination);
        osc.type = 'sine';
        osc.frequency.setValueAtTime(700, now);
        osc.frequency.linearRampToValueAtTime(280, now + 0.35);
        gain.gain.setValueAtTime(0, now);
        gain.gain.linearRampToValueAtTime(0.35, now + 0.05);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.4);
        osc.start(now); osc.stop(now + 0.42);
      });
    },
    send: function() {
      playNotes([
        { freq: 1000, start: 0, dur: 0.07, type: 'sine', vol: 0.35 }
      ]);
    }
  };

  // ══════════════════════════════════════════════
  //  الدالة الرئيسية — المحور الوحيد للأصوات
  // ══════════════════════════════════════════════
  function _playSoundCore(type) {
    var s = _readSettings();

    if (s.soundMuteAll === true) return;
    if (type === 'message'                             && s.soundChat    === false) return;
    if ((type === 'private' || type === 'pm')          && s.soundPrivate === false) return;
    if (type === 'mention'                             && s.soundMention === false) return;
    if ((type === 'notification' || type === 'friend') && s.soundNotif   === false) return;

    console.log('🔊 playSound:', type);
    var fn = SOUNDS[type];
    if (fn) fn();
  }

  // ══════════════════════════════════════════════
  //  window.__soundCore — API داخلية محمية
  //  realtime-sounds-patch يستدعي هذه مباشرةً
  //  لا تتعارض مع main.js إطلاقاً
  // ══════════════════════════════════════════════
  window.__soundCore = _playSoundCore;

  // ══════════════════════════════════════════════
  //  window.playSound — للتوافق مع زر الاختبار وأي كود قديم
  //  main.js يكتب فوقها = لا بأس (realtime-sounds-patch يستخدم __soundCore)
  // ══════════════════════════════════════════════
  window.playSound = function(type) { _playSoundCore(type); };

  // بعد تحميل كل الصفحة، نعيد تعيين window.playSound لتشمل main.js
  window.addEventListener('load', function() {
    window.playSound = function(type) { _playSoundCore(type); };
    setTimeout(function() {
      window.playSound = function(type) { _playSoundCore(type); };
    }, 500);
    setTimeout(function() {
      window.playSound = function(type) { _playSoundCore(type); };
    }, 2000);
  });

  // ══════════════════════════════════════════════
  //  Hook على saveUserData → تحديث __soundSettings فوراً
  // ══════════════════════════════════════════════
  function _hookSaveUserData() {
    if (!window.saveUserData || window.saveUserData.__soundV11) return;
    var orig = window.saveUserData;
    window.saveUserData = function(userData) {
      var res = orig.apply(this, arguments);
      try {
        var d = userData || window.__currentUser || window.currentUser;
        if (d) {
          if (d.soundChat     !== undefined) window.__soundSettings.soundChat     = !!d.soundChat;
          if (d.soundPrivate  !== undefined) window.__soundSettings.soundPrivate  = !!d.soundPrivate;
          if (d.soundMention  !== undefined) window.__soundSettings.soundMention  = !!d.soundMention;
          if (d.soundNotif    !== undefined) window.__soundSettings.soundNotif    = !!d.soundNotif;
          if (d.soundMuteAll  !== undefined) window.__soundSettings.soundMuteAll  = !!d.soundMuteAll;
        }
      } catch(e) {}
      return res;
    };
    window.saveUserData.__soundV11 = true;
    console.log('✅ [sound-system v11] hook saveUserData للمزامنة الفورية');
  }

  // ══════════════════════════════════════════════
  //  Hook على storage.setItem → تحديث __soundSettings فوراً
  // ══════════════════════════════════════════════
  function _hookStorage() {
    if (!window.miniappsAI || !window.miniappsAI.storage) return;
    if (window.miniappsAI.storage.__soundV11) return;
    var origSet = window.miniappsAI.storage.setItem.bind(window.miniappsAI.storage);
    window.miniappsAI.storage.setItem = function(key, value, opts) {
      var res = origSet(key, value, opts);
      try {
        if (typeof value === 'string' && value.indexOf('soundChat') !== -1) {
          var d = JSON.parse(value);
          if (d.soundChat     !== undefined) window.__soundSettings.soundChat     = !!d.soundChat;
          if (d.soundPrivate  !== undefined) window.__soundSettings.soundPrivate  = !!d.soundPrivate;
          if (d.soundMention  !== undefined) window.__soundSettings.soundMention  = !!d.soundMention;
          if (d.soundNotif    !== undefined) window.__soundSettings.soundNotif    = !!d.soundNotif;
          if (d.soundMuteAll  !== undefined) window.__soundSettings.soundMuteAll  = !!d.soundMuteAll;
        }
      } catch(e) {}
      return res;
    };
    window.miniappsAI.storage.__soundV11 = true;
    console.log('✅ [sound-system v11] hook storage.setItem');
  }

  function _applyHooks() {
    _hookSaveUserData();
    _hookStorage();
  }

  setTimeout(_applyHooks, 300);
  setTimeout(_applyHooks, 1000);
  setTimeout(_applyHooks, 3000);
  window.addEventListener('load', function() {
    _applyHooks();
    setTimeout(_applyHooks, 1000);
  });

  // ══════════════════════════════════════════════
  //  فتح AudioContext عند أول تفاعل
  // ══════════════════════════════════════════════
  function unlockAudio() {
    var ctx = getCtx();
    if (!ctx) return;
    if (ctx.state === 'suspended') ctx.resume().catch(function(){});
  }
  ['click','touchstart','mousedown','keydown','pointerdown'].forEach(function(ev) {
    document.addEventListener(ev, unlockAudio, { capture: true, passive: true });
  });

  // ══════════════════════════════════════════════
  //  تصدير
  // ══════════════════════════════════════════════
  window.__soundSystem = {
    playSound:   _playSoundCore,
    getCtx:      getCtx,
    unlockAudio: unlockAudio,
    sounds:      SOUNDS,
    settings:    window.__soundSettings,
    test: function() {
      ['join','message','mention','private','notification','leave','send'].forEach(function(t, i) {
        setTimeout(function(){ SOUNDS[t] && SOUNDS[t](); }, i * 800);
      });
    }
  };

  console.log('✅ sound-system v11 — __soundCore جاهز، لا تعارض مع main.js');
})();

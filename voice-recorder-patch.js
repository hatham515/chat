// ===== voice-recorder-patch.js =====
// واجهة تسجيل صوتي احترافية - Bottom Sheet أنيق
// v5: إصلاح ظهور المشغّل مرتين

(function () {
  if (window.__voiceRecorderPatchApplied) return;
  window.__voiceRecorderPatchApplied = true;

  var MAX_SECONDS = 60; // حد التسجيل: دقيقة واحدة

  // ===================================================
  // ===== CSS المشغّل الصوتي في الشات + الـ Sheet =====
  // ===================================================
  var style = document.createElement('style');
  style.id = 'voice-recorder-style';
  style.textContent = `
/* ===== Overlay & Sheet ===== */
#vr-overlay {
  position:fixed; inset:0; z-index:2000;
  background:rgba(15,23,42,0.55);
  opacity:0; transition:opacity 0.28s ease;
  backdrop-filter:blur(3px);
}
#vr-overlay.vr-show { opacity:1; }

#vr-sheet {
  position:fixed; bottom:0; left:0; right:0; z-index:2001;
  background:#fff;
  border-radius:24px 24px 0 0;
  padding:0 0 env(safe-area-inset-bottom,12px) 0;
  transform:translateY(100%);
  transition:transform 0.32s cubic-bezier(0.34,1.1,0.64,1);
  font-family:Almarai,Cairo,sans-serif;
  direction:rtl;
  box-shadow:0 -8px 40px rgba(0,0,0,0.18);
  max-width:520px; margin:0 auto;
}
#vr-sheet.vr-show { transform:translateY(0); }

#vr-handle {
  width:42px; height:5px; border-radius:3px;
  background:#e2e8f0; margin:12px auto 0;
}

#vr-idle, #vr-recording, #vr-done { padding:20px 24px 24px; }

.vr-title {
  text-align:center; font-size:15px; font-weight:900;
  color:#1e293b; margin-bottom:20px;
}

#vr-record-btn {
  width:80px; height:80px; border-radius:50%;
  background:linear-gradient(135deg,#ef4444,#dc2626);
  border:none; cursor:pointer; margin:0 auto 20px;
  display:flex; align-items:center; justify-content:center;
  box-shadow:0 6px 24px rgba(239,68,68,0.45);
  transition:transform 0.18s, box-shadow 0.18s;
  position:relative;
}
#vr-record-btn:hover { transform:scale(1.07); }
#vr-record-btn i { font-size:28px; color:#fff; }
#vr-record-btn .vr-pulse {
  position:absolute; inset:-6px; border-radius:50%;
  background:rgba(239,68,68,0.2);
  animation:vrPulse 1.5s infinite;
}
@keyframes vrPulse {
  0%,100% { transform:scale(1); opacity:0.8; }
  50% { transform:scale(1.18); opacity:0.3; }
}

.vr-hint { text-align:center; font-size:12px; color:#94a3b8; font-weight:700; }

#vr-recording { display:none; }
#vr-waveform {
  display:flex; align-items:center; justify-content:center;
  gap:4px; height:50px; margin-bottom:14px;
}
.vr-bar {
  width:4px; border-radius:4px;
  background:linear-gradient(180deg,#ef4444,#f87171);
  animation:vrBar 0.8s infinite ease-in-out;
}
@keyframes vrBar {
  0%,100% { transform:scaleY(0.3); }
  50% { transform:scaleY(1); }
}

#vr-timer {
  text-align:center; font-size:28px; font-weight:900;
  color:#ef4444; letter-spacing:2px; margin-bottom:8px;
  font-family:monospace;
}
#vr-time-progress-wrap {
  height:4px; background:#fee2e2; border-radius:4px;
  margin-bottom:18px; overflow:hidden;
}
#vr-time-progress-bar {
  height:100%; width:0%;
  background:linear-gradient(90deg,#22c55e,#ef4444);
  border-radius:4px; transition:width 0.5s linear;
}

#vr-stop-btn {
  width:64px; height:64px; border-radius:50%;
  background:linear-gradient(135deg,#ef4444,#dc2626);
  border:none; cursor:pointer; margin:0 auto 8px;
  display:flex; align-items:center; justify-content:center;
  box-shadow:0 4px 16px rgba(239,68,68,0.4);
  transition:transform 0.18s;
}
#vr-stop-btn:hover { transform:scale(1.08); }
#vr-stop-btn i { font-size:22px; color:#fff; }
.vr-stop-hint { text-align:center; font-size:11px; color:#94a3b8; font-weight:700; }

#vr-done { display:none; }
#vr-player-wrap {
  background:linear-gradient(135deg,#f8fafc,#f1f5f9);
  border-radius:16px; padding:16px 18px; margin-bottom:18px;
  border:1.5px solid #e2e8f0;
}
#vr-player-top {
  display:flex; align-items:center; gap:12px; margin-bottom:10px;
}
#vr-play-btn {
  width:44px; height:44px; border-radius:50%; border:none; cursor:pointer;
  background:linear-gradient(135deg,#3b82f6,#2563eb);
  display:flex; align-items:center; justify-content:center;
  box-shadow:0 3px 12px rgba(59,130,246,0.4);
  flex-shrink:0; transition:transform 0.15s;
}
#vr-play-btn:hover { transform:scale(1.08); }
#vr-play-btn i { font-size:16px; color:#fff; }
#vr-duration-info { flex:1; min-width:0; }
#vr-dur-label { font-size:12px; color:#64748b; font-weight:700; }
#vr-dur-val { font-size:18px; font-weight:900; color:#1e293b; letter-spacing:1px; font-family:monospace; }
#vr-progress-wrap {
  position:relative; height:6px;
  background:#e2e8f0; border-radius:6px; overflow:hidden; cursor:pointer;
}
#vr-progress-bar {
  height:100%; width:0%;
  background:linear-gradient(90deg,#3b82f6,#60a5fa);
  border-radius:6px; transition:width 0.1s linear;
}

#vr-actions {
  display:grid; grid-template-columns:1fr 1fr 1fr; gap:10px;
}
.vr-action-btn {
  display:flex; flex-direction:column; align-items:center; gap:5px;
  padding:13px 6px; border-radius:14px; border:1.5px solid;
  cursor:pointer; transition:all 0.18s; font-family:Almarai,Cairo,sans-serif;
  font-size:11px; font-weight:800;
}
.vr-action-btn i { font-size:19px; }
.vr-action-btn:disabled { opacity:0.6; cursor:not-allowed; }
.vr-btn-send {
  background:linear-gradient(135deg,#22c55e,#16a34a);
  border-color:#16a34a; color:#fff;
  box-shadow:0 3px 12px rgba(34,197,94,0.35);
}
.vr-btn-send:hover:not(:disabled) { transform:translateY(-2px); box-shadow:0 6px 18px rgba(34,197,94,0.45); }
.vr-btn-redo { background:#fff; border-color:#e2e8f0; color:#3b82f6; }
.vr-btn-redo:hover:not(:disabled) { background:#eff6ff; border-color:#3b82f6; }
.vr-btn-del { background:#fff; border-color:#e2e8f0; color:#ef4444; }
.vr-btn-del:hover:not(:disabled) { background:#fff1f2; border-color:#ef4444; }

@keyframes vrSpin { to { transform:rotate(360deg); } }
.vr-spin { animation:vrSpin 0.8s linear infinite; display:inline-block; }

/* ===== مشغّل الصوت داخل الشات ===== */
.vr-chat-player {
  display:flex;
  align-items:center;
  gap:10px;
  background:linear-gradient(135deg,#1d4ed8,#2563eb);
  border-radius:18px 18px 4px 18px;
  padding:10px 14px;
  min-width:200px;
  max-width:270px;
  direction:rtl;
  box-shadow:0 3px 14px rgba(37,99,235,0.35);
  position:relative;
  cursor:default;
}
.vr-chat-player.vr-incoming {
  background:linear-gradient(135deg,#f1f5f9,#e2e8f0);
  border-radius:18px 18px 18px 4px;
  box-shadow:0 3px 14px rgba(0,0,0,0.08);
}
.vr-chat-player.vr-incoming .vr-cp-play {
  background:rgba(59,130,246,0.15);
}
.vr-chat-player.vr-incoming .vr-cp-play:hover {
  background:rgba(59,130,246,0.28);
}
.vr-chat-player.vr-incoming .vr-cp-play i { color:#2563eb; }
.vr-chat-player.vr-incoming .vr-cp-label { color:#64748b; }
.vr-chat-player.vr-incoming .vr-cp-progress-wrap { background:rgba(0,0,0,0.1); }
.vr-chat-player.vr-incoming .vr-cp-progress-bar { background:linear-gradient(90deg,#3b82f6,#60a5fa); }
.vr-chat-player.vr-incoming .vr-cp-time { color:#1e293b; }
.vr-chat-player.vr-incoming .vr-cp-wave { background:rgba(59,130,246,0.35); }
.vr-chat-player.vr-incoming .vr-cp-wave.vr-playing { background:#3b82f6; }
.vr-cp-play {
  width:38px; height:38px; border-radius:50%;
  background:rgba(255,255,255,0.22);
  border:none; cursor:pointer;
  display:flex; align-items:center; justify-content:center;
  flex-shrink:0;
  transition:background 0.15s, transform 0.15s;
}
.vr-cp-play:hover { background:rgba(255,255,255,0.35); transform:scale(1.08); }
.vr-cp-play i { font-size:14px; color:#fff; }
.vr-cp-info { flex:1; min-width:0; }
.vr-cp-label {
  font-size:10px; color:rgba(255,255,255,0.7);
  font-weight:700; margin-bottom:4px;
  display:flex; align-items:center; gap:4px;
}
.vr-cp-progress-wrap {
  height:4px; background:rgba(255,255,255,0.2);
  border-radius:4px; overflow:hidden; cursor:pointer;
  margin-bottom:4px;
}
.vr-cp-progress-bar {
  height:100%; width:0%;
  background:#fff;
  border-radius:4px; transition:width 0.15s linear;
}
.vr-cp-time {
  font-size:11px; color:#fff;
  font-weight:900; font-family:monospace;
  letter-spacing:0.5px;
}
.vr-cp-waves {
  display:flex; align-items:center; gap:2px; height:18px;
}
.vr-cp-wave {
  width:3px; border-radius:3px;
  background:rgba(255,255,255,0.5);
}
.vr-cp-wave.vr-playing {
  animation:vrBar 0.7s infinite ease-in-out;
  background:rgba(255,255,255,0.9);
}
`;
  document.head.appendChild(style);

  // ===== State =====
  var mediaRecorder = null;
  var audioChunks = [];
  var audioBlob = null;
  var audioUrl = null;
  var audioEl = null;
  var timerInterval = null;
  var elapsed = 0;

  // ===================================================
  // ===== تحويل أي blob صوتي إلى WAV =====
  // ===================================================
  function writeString(view, offset, string) {
    for (var i = 0; i < string.length; i++) {
      view.setUint8(offset + i, string.charCodeAt(i));
    }
  }

  function audioBufferToWavBlob(buffer) {
    var numChannels = Math.min(buffer.numberOfChannels, 2);
    var sampleRate = buffer.sampleRate;
    var bitDepth = 16;
    var bytesPerSample = bitDepth / 8;
    var blockAlign = numChannels * bytesPerSample;
    var dataLength = buffer.length * numChannels * bytesPerSample;
    var headerLength = 44;
    var totalLength = headerLength + dataLength;

    var ab = new ArrayBuffer(totalLength);
    var view = new DataView(ab);

    writeString(view, 0, 'RIFF');
    view.setUint32(4, totalLength - 8, true);
    writeString(view, 8, 'WAVE');
    writeString(view, 12, 'fmt ');
    view.setUint32(16, 16, true);
    view.setUint16(20, 1, true);
    view.setUint16(22, numChannels, true);
    view.setUint32(24, sampleRate, true);
    view.setUint32(28, sampleRate * blockAlign, true);
    view.setUint16(32, blockAlign, true);
    view.setUint16(34, bitDepth, true);
    writeString(view, 36, 'data');
    view.setUint32(40, dataLength, true);

    var offset = 44;
    for (var i = 0; i < buffer.length; i++) {
      for (var ch = 0; ch < numChannels; ch++) {
        var sample = buffer.getChannelData(ch)[i];
        sample = Math.max(-1, Math.min(1, sample));
        var intVal = sample < 0 ? sample * 0x8000 : sample * 0x7FFF;
        view.setInt16(offset, intVal, true);
        offset += bytesPerSample;
      }
    }

    return new Blob([ab], { type: 'audio/wav' });
  }

  function convertBlobToWav(blob) {
    return blob.arrayBuffer().then(function(arrayBuffer) {
      var AudioCtx = window.AudioContext || window.webkitAudioContext;
      if (!AudioCtx) return blob;
      var ctx = new AudioCtx();
      return ctx.decodeAudioData(arrayBuffer).then(function(audioBuffer) {
        ctx.close();
        return audioBufferToWavBlob(audioBuffer);
      });
    }).catch(function(err) {
      console.warn('[voice-recorder] WAV conversion failed:', err);
      return blob;
    });
  }

  // ===================================================
  // ===== مشغّل الصوت في الشات =====
  // ===================================================
  var VOICE_MSG_REGEX = /🎙️\s*\[رسالة صوتية\s*-\s*([\d:]+)\]\s*(https?:\/\/\S+)/;

  function buildChatPlayer(url, duration, isMine) {
    var wrap = document.createElement('div');
    wrap.className = 'vr-chat-player' + (isMine ? '' : ' vr-incoming');

    var playBtn = document.createElement('button');
    playBtn.className = 'vr-cp-play';
    playBtn.innerHTML = '<i class="fas fa-play"></i>';

    var info = document.createElement('div');
    info.className = 'vr-cp-info';

    var wavesHtml = '';
    var heights = [6,10,14,10,16,12,8,14,10,6];
    for (var h = 0; h < heights.length; h++) {
      wavesHtml += '<div class="vr-cp-wave" style="height:' + heights[h] + 'px;animation-delay:' + (h*0.07) + 's;"></div>';
    }

    info.innerHTML =
      '<div class="vr-cp-label"><i class="fas fa-microphone" style="font-size:9px;"></i> رسالة صوتية</div>' +
      '<div class="vr-cp-progress-wrap"><div class="vr-cp-progress-bar"></div></div>' +
      '<div style="display:flex;align-items:center;justify-content:space-between;">' +
        '<div class="vr-cp-time">' + duration + '</div>' +
        '<div class="vr-cp-waves">' + wavesHtml + '</div>' +
      '</div>';

    wrap.appendChild(playBtn);
    wrap.appendChild(info);

    var audio = new Audio(url);
    var playing = false;
    var progressBar = info.querySelector('.vr-cp-progress-bar');
    var timeEl = info.querySelector('.vr-cp-time');
    var waves = info.querySelectorAll('.vr-cp-wave');

    function formatSec(s) {
      s = Math.floor(s || 0);
      var m = Math.floor(s / 60);
      var sec = s % 60;
      return m + ':' + (sec < 10 ? '0' : '') + sec;
    }

    audio.addEventListener('timeupdate', function() {
      if (!audio.duration) return;
      var pct = (audio.currentTime / audio.duration) * 100;
      progressBar.style.width = pct + '%';
      timeEl.textContent = formatSec(audio.currentTime) + ' / ' + formatSec(audio.duration);
    });

    audio.addEventListener('ended', function() {
      playing = false;
      playBtn.innerHTML = '<i class="fas fa-play"></i>';
      progressBar.style.width = '0%';
      timeEl.textContent = duration;
      waves.forEach(function(w) { w.classList.remove('vr-playing'); });
    });

    info.querySelector('.vr-cp-progress-wrap').addEventListener('click', function(e) {
      if (!audio.duration) return;
      var rect = this.getBoundingClientRect();
      var ratio = (e.clientX - rect.left) / rect.width;
      audio.currentTime = ratio * audio.duration;
    });

    playBtn.addEventListener('click', function() {
      if (playing) {
        audio.pause();
        playing = false;
        playBtn.innerHTML = '<i class="fas fa-play"></i>';
        waves.forEach(function(w) { w.classList.remove('vr-playing'); });
      } else {
        document.querySelectorAll('.vr-chat-player').forEach(function(p) {
          if (p !== wrap) {
            var otherAudio = p._vrAudio;
            var otherPlay = p.querySelector('.vr-cp-play');
            if (otherAudio && !otherAudio.paused) {
              otherAudio.pause();
              if (otherPlay) otherPlay.innerHTML = '<i class="fas fa-play"></i>';
              p.querySelectorAll('.vr-cp-wave').forEach(function(w) { w.classList.remove('vr-playing'); });
            }
          }
        });
        audio.play().catch(function(){});
        playing = true;
        playBtn.innerHTML = '<i class="fas fa-pause"></i>';
        waves.forEach(function(w) { w.classList.add('vr-playing'); });
      }
    });

    wrap._vrAudio = audio;
    return wrap;
  }

  // ===== تحويل رسالة صوتية نصية إلى مشغّل (مرة واحدة فقط) =====
  function convertVoiceTextToPlayer(msgEl) {
    if (!msgEl || msgEl.dataset.vrConverted) return;

    // ابحث في النص الكامل للعنصر
    var fullText = msgEl.textContent || msgEl.innerText || '';
    var match = VOICE_MSG_REGEX.exec(fullText);
    if (!match) return;

    // ضع العلامة فوراً لمنع أي معالجة مكررة
    msgEl.dataset.vrConverted = '1';

    var duration = match[1];
    var url = match[2].trim();

    var isMine = msgEl.classList.contains('msg-mine') ||
                 msgEl.classList.contains('my-message') ||
                 msgEl.classList.contains('sent') ||
                 msgEl.classList.contains('mine');

    var player = buildChatPlayer(url, duration, isMine);

    // ابحث عن العنصر الذي يحتوي النص مباشرة
    var targetEl = null;

    // أولاً: ابحث عن عنصر نصي محدد
    var textSelectors = ['.msg-text', '.message-text', '.chat-text', '.msg-body', '.msg-content'];
    for (var s = 0; s < textSelectors.length; s++) {
      var found = msgEl.querySelector(textSelectors[s]);
      if (found && VOICE_MSG_REGEX.test(found.textContent || '')) {
        targetEl = found;
        break;
      }
    }

    // ثانياً: إذا لم يوجد، ابحث في كل العناصر
    if (!targetEl) {
      var allEls = msgEl.querySelectorAll('*');
      for (var i = 0; i < allEls.length; i++) {
        var el = allEls[i];
        // تأكد أنه عنصر ورقي (لا أبناء نصية بداخله)
        if (VOICE_MSG_REGEX.test(el.textContent || '') &&
            el.children.length === 0) {
          targetEl = el;
          break;
        }
      }
    }

    // ثالثاً: fallback — استخدم msgEl نفسه
    if (!targetEl) targetEl = msgEl;

    // أخفِ النص وأضف المشغّل بعده
    targetEl.style.display = 'none';
    var parentEl = targetEl.parentNode;
    if (parentEl) {
      // تأكد المشغّل لم يُضَف من قبل (حماية مضاعفة)
      if (!parentEl.querySelector('.vr-chat-player')) {
        parentEl.insertBefore(player, targetEl.nextSibling);
      }
    } else {
      // إذا targetEl هو msgEl نفسه
      msgEl.innerHTML = '';
      msgEl.appendChild(player);
    }
  }

  // ===== مراقبة الشات لتحويل الرسائل الصوتية =====
  function watchChatForVoiceMessages() {
    var container = document.getElementById('messages-container');
    if (!container) {
      setTimeout(watchChatForVoiceMessages, 800);
      return;
    }

    // حوّل الموجودة مسبقاً
    container.querySelectorAll('[id^="msg_el_"], .msg-wrapper, .chat-message, .message-wrapper').forEach(function(el) {
      convertVoiceTextToPlayer(el);
    });

    // راقب الجديدة
    var observer = new MutationObserver(function(mutations) {
      mutations.forEach(function(mutation) {
        mutation.addedNodes.forEach(function(node) {
          if (!node || node.nodeType !== 1) return;

          // الرسالة نفسها
          if (node.id && node.id.startsWith('msg_el_')) {
            setTimeout(function() { convertVoiceTextToPlayer(node); }, 80);
            return;
          }

          // رسائل داخل الـ node المضاف
          if (node.querySelectorAll) {
            node.querySelectorAll('[id^="msg_el_"], .msg-wrapper').forEach(function(el) {
              setTimeout(function() { convertVoiceTextToPlayer(el); }, 80);
            });
          }

          // إذا الـ node نفسه رسالة
          if (node.classList &&
              (node.classList.contains('msg-wrapper') ||
               node.classList.contains('chat-message') ||
               node.classList.contains('message-wrapper'))) {
            setTimeout(function() { convertVoiceTextToPlayer(node); }, 80);
          }
        });
      });
    });

    observer.observe(container, { childList: true, subtree: true });
  }

  // ابدأ المراقبة
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', watchChatForVoiceMessages);
  } else {
    watchChatForVoiceMessages();
  }
  setTimeout(watchChatForVoiceMessages, 1000);

  // ===================================================
  // ===== بناء الـ Sheet =====
  // ===================================================
  function buildSheet() {
    if (document.getElementById('vr-sheet')) return;

    var overlay = document.createElement('div');
    overlay.id = 'vr-overlay';
    overlay.addEventListener('click', closeVoiceSheet);
    document.body.appendChild(overlay);

    var sheet = document.createElement('div');
    sheet.id = 'vr-sheet';
    sheet.innerHTML = [
      '<div id="vr-handle"></div>',

      // === وضع الاستعداد ===
      '<div id="vr-idle">',
      '  <div class="vr-title"><i class="fas fa-microphone" style="color:#ef4444;margin-left:6px;"></i>تسجيل رسالة صوتية</div>',
      '  <div id="vr-record-btn">',
      '    <div class="vr-pulse"></div>',
      '    <i class="fas fa-microphone"></i>',
      '  </div>',
      '  <div class="vr-hint">اضغط لبدء التسجيل</div>',
      '  <div class="vr-hint" style="margin-top:6px;color:#f59e0b;font-size:11px;">⏱️ الحد الأقصى دقيقة واحدة</div>',
      '</div>',

      // === وضع التسجيل ===
      '<div id="vr-recording">',
      '  <div class="vr-title" style="color:#ef4444;">🔴 جارٍ التسجيل...</div>',
      '  <div id="vr-waveform"></div>',
      '  <div id="vr-timer">0:00</div>',
      '  <div id="vr-time-progress-wrap"><div id="vr-time-progress-bar"></div></div>',
      '  <div id="vr-stop-btn"><i class="fas fa-stop"></i></div>',
      '  <div class="vr-stop-hint">اضغط لإيقاف التسجيل</div>',
      '</div>',

      // === وضع المعاينة ===
      '<div id="vr-done">',
      '  <div class="vr-title"><i class="fas fa-check-circle" style="color:#22c55e;margin-left:6px;"></i>جاهز للإرسال</div>',
      '  <div id="vr-player-wrap">',
      '    <div id="vr-player-top">',
      '      <button id="vr-play-btn"><i class="fas fa-play" id="vr-play-icon"></i></button>',
      '      <div id="vr-duration-info">',
      '        <div id="vr-dur-label">مدة التسجيل</div>',
      '        <div id="vr-dur-val">0:00</div>',
      '      </div>',
      '    </div>',
      '    <div id="vr-progress-wrap"><div id="vr-progress-bar"></div></div>',
      '  </div>',
      '  <div id="vr-actions">',
      '    <button class="vr-action-btn vr-btn-send" id="vr-send-btn">',
      '      <i class="fas fa-paper-plane" id="vr-send-icon"></i><span id="vr-send-label">إرسال</span>',
      '    </button>',
      '    <button class="vr-action-btn vr-btn-redo" id="vr-redo-btn">',
      '      <i class="fas fa-redo"></i><span>إعادة</span>',
      '    </button>',
      '    <button class="vr-action-btn vr-btn-del" id="vr-del-btn">',
      '      <i class="fas fa-trash"></i><span>حذف</span>',
      '    </button>',
      '  </div>',
      '</div>',
    ].join('');

    document.body.appendChild(sheet);

    // ===== بناء الأمواج =====
    var waveform = document.getElementById('vr-waveform');
    for (var w = 0; w < 16; w++) {
      var bar = document.createElement('div');
      bar.className = 'vr-bar';
      var wHeights = [16,24,32,40,32,48,36,50,38,44,30,46,28,36,22,18];
      bar.style.height = wHeights[w] + 'px';
      bar.style.animationDelay = (w * 0.06) + 's';
      waveform.appendChild(bar);
    }

    document.getElementById('vr-record-btn').addEventListener('click', startRecording);
    document.getElementById('vr-stop-btn').addEventListener('click', stopRecording);
    document.getElementById('vr-play-btn').addEventListener('click', togglePlay);
    document.getElementById('vr-send-btn').addEventListener('click', sendVoiceMessage);
    document.getElementById('vr-redo-btn').addEventListener('click', redoRecording);
    document.getElementById('vr-del-btn').addEventListener('click', closeVoiceSheet);

    document.getElementById('vr-progress-wrap').addEventListener('click', function(e) {
      if (!audioEl || !audioEl.duration) return;
      var rect = this.getBoundingClientRect();
      var ratio = (e.clientX - rect.left) / rect.width;
      audioEl.currentTime = ratio * audioEl.duration;
    });

    sheet.addEventListener('click', function(e) { e.stopPropagation(); });
  }

  // ===== عرض/إخفاء الأقسام =====
  function showSection(id) {
    ['vr-idle','vr-recording','vr-done'].forEach(function(s) {
      var el = document.getElementById(s);
      if (el) el.style.display = (s === id) ? 'block' : 'none';
    });
  }

  // ===== فتح الـ Sheet =====
  function openVoiceSheet() {
    buildSheet();
    resetState();
    showSection('vr-idle');
    setTimeout(function() {
      document.getElementById('vr-overlay').classList.add('vr-show');
      document.getElementById('vr-sheet').classList.add('vr-show');
    }, 10);
  }

  // ===== إغلاق الـ Sheet =====
  function closeVoiceSheet() {
    stopTimer();
    stopAudio();
    var overlay = document.getElementById('vr-overlay');
    var sheet = document.getElementById('vr-sheet');
    if (overlay) overlay.classList.remove('vr-show');
    if (sheet) sheet.classList.remove('vr-show');
    setTimeout(function() {
      if (overlay) overlay.remove();
      if (sheet) sheet.remove();
      window.__voiceRecorderSheetOpen = false;
    }, 320);
  }

  // ===== إعادة تهيئة الحالة =====
  function resetState() {
    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
      try { mediaRecorder.stop(); } catch(e) {}
    }
    mediaRecorder = null;
    audioChunks = [];
    stopTimer();
    stopAudio();
    elapsed = 0;
    if (audioUrl) { try { URL.revokeObjectURL(audioUrl); } catch(e) {} }
    audioBlob = null;
    audioUrl = null;
    audioEl = null;
  }

  // ===== بدء التسجيل =====
  function startRecording() {
    if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
      alert('متصفحك لا يدعم التسجيل الصوتي');
      return;
    }
    navigator.mediaDevices.getUserMedia({ audio: true })
      .then(function(stream) {
        audioChunks = [];

        var preferredTypes = [
          'audio/ogg;codecs=opus',
          'audio/ogg',
          'audio/webm;codecs=opus',
          'audio/webm',
          ''
        ];
        var chosenType = '';
        for (var t = 0; t < preferredTypes.length; t++) {
          if (!preferredTypes[t] || MediaRecorder.isTypeSupported(preferredTypes[t])) {
            chosenType = preferredTypes[t];
            break;
          }
        }

        var options = chosenType ? { mimeType: chosenType } : {};
        try {
          mediaRecorder = new MediaRecorder(stream, options);
        } catch(e) {
          try { mediaRecorder = new MediaRecorder(stream); } catch(e2) {
            alert('خطأ في بدء التسجيل');
            return;
          }
        }

        mediaRecorder.ondataavailable = function(e) {
          if (e.data && e.data.size > 0) audioChunks.push(e.data);
        };

        mediaRecorder.onstop = function() {
          stream.getTracks().forEach(function(t) { t.stop(); });
          var mimeType = (mediaRecorder && mediaRecorder.mimeType) || 'audio/webm';
          audioBlob = new Blob(audioChunks, { type: mimeType });
          audioUrl = URL.createObjectURL(audioBlob);
          audioEl = new Audio(audioUrl);
          audioEl.addEventListener('timeupdate', updateProgress);
          audioEl.addEventListener('ended', function() {
            var icon = document.getElementById('vr-play-icon');
            if (icon) icon.className = 'fas fa-play';
          });
          var durVal = document.getElementById('vr-dur-val');
          if (durVal) durVal.textContent = formatTime(elapsed);
          stopTimer();
          showSection('vr-done');
        };

        mediaRecorder.start(100);
        elapsed = 0;
        startTimer();
        showSection('vr-recording');
        var tpb = document.getElementById('vr-time-progress-bar');
        if (tpb) tpb.style.width = '0%';
      })
      .catch(function(err) {
        if (err.name === 'NotAllowedError') {
          alert('يرجى السماح للموقع باستخدام الميكروفون');
        } else {
          alert('خطأ في الوصول للميكروفون: ' + err.message);
        }
      });
  }

  // ===== إيقاف التسجيل =====
  function stopRecording() {
    if (mediaRecorder && mediaRecorder.state !== 'inactive') {
      mediaRecorder.stop();
    }
  }

  // ===== المؤقت =====
  function startTimer() {
    stopTimer();
    timerInterval = setInterval(function() {
      elapsed++;
      var timerEl = document.getElementById('vr-timer');
      if (timerEl) timerEl.textContent = formatTime(elapsed);

      var tpb = document.getElementById('vr-time-progress-bar');
      if (tpb) tpb.style.width = ((elapsed / MAX_SECONDS) * 100) + '%';

      if (timerEl && elapsed >= MAX_SECONDS - 10) {
        timerEl.style.color = '#f97316';
      }

      if (elapsed >= MAX_SECONDS) {
        stopRecording();
      }
    }, 1000);
  }

  function stopTimer() {
    if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
  }

  // ===== تشغيل/إيقاف الصوت =====
  function togglePlay() {
    if (!audioEl) return;
    var icon = document.getElementById('vr-play-icon');
    if (audioEl.paused) {
      audioEl.play();
      if (icon) icon.className = 'fas fa-pause';
    } else {
      audioEl.pause();
      if (icon) icon.className = 'fas fa-play';
    }
  }

  function stopAudio() {
    if (audioEl) {
      try { audioEl.pause(); audioEl.currentTime = 0; } catch(e) {}
    }
    var bar = document.getElementById('vr-progress-bar');
    if (bar) bar.style.width = '0%';
    var icon = document.getElementById('vr-play-icon');
    if (icon) icon.className = 'fas fa-play';
  }

  function updateProgress() {
    if (!audioEl || !audioEl.duration) return;
    var pct = (audioEl.currentTime / audioEl.duration) * 100;
    var bar = document.getElementById('vr-progress-bar');
    if (bar) bar.style.width = pct + '%';
  }

  // ===== إعادة التسجيل =====
  function redoRecording() {
    stopAudio();
    if (audioUrl) { try { URL.revokeObjectURL(audioUrl); } catch(e) {} }
    audioBlob = null; audioUrl = null; audioEl = null;
    audioChunks = [];
    elapsed = 0;
    showSection('vr-idle');
  }

  // ===== محاكاة إرسال رسالة نصية =====
  function simulateSendText(text) {
    var msgInput = document.getElementById('message-input');
    var sendBtn = document.getElementById('send-btn');
    if (msgInput && sendBtn) {
      var oldMaxLen = msgInput.maxLength;
      msgInput.value = text;
      msgInput.maxLength = 9999;
      msgInput.dispatchEvent(new Event('input', { bubbles: true }));
      msgInput.dispatchEvent(new Event('change', { bubbles: true }));
      sendBtn.click();
      setTimeout(function() {
        msgInput.maxLength = oldMaxLen;
        msgInput.value = '';
      }, 100);
      return true;
    }
    return false;
  }

  // ===== إرسال الرسالة الصوتية =====
  function sendVoiceMessage() {
    if (!audioBlob) return;

    var sendBtn = document.getElementById('vr-send-btn');
    var redoBtn = document.getElementById('vr-redo-btn');
    var delBtn  = document.getElementById('vr-del-btn');
    var playBtn = document.getElementById('vr-play-btn');

    function setLoading(on) {
      if (sendBtn) {
        sendBtn.disabled = on;
        var icon = document.getElementById('vr-send-icon');
        var label = document.getElementById('vr-send-label');
        if (on) {
          if (icon) icon.className = 'fas fa-circle-notch vr-spin';
          if (label) label.textContent = 'جاري الإرسال...';
        } else {
          if (icon) icon.className = 'fas fa-paper-plane';
          if (label) label.textContent = 'إرسال';
        }
      }
      if (redoBtn) redoBtn.disabled = on;
      if (delBtn)  delBtn.disabled  = on;
      if (playBtn) playBtn.disabled  = on;
    }

    setLoading(true);
    var recordedElapsed = elapsed;

    var needsConversion = audioBlob.type && (
      audioBlob.type.includes('webm') ||
      audioBlob.type.includes('mp4') ||
      audioBlob.type.includes('aac')
    );

    var uploadPromise;
    if (needsConversion) {
      console.log('[voice-recorder] converting', audioBlob.type, '→ audio/wav');
      uploadPromise = convertBlobToWav(audioBlob).then(function(wavBlob) {
        var file = new File([wavBlob], 'voice_' + Date.now() + '.wav', { type: 'audio/wav' });
        return miniappsAI.uploadFile(file);
      });
    } else {
      var ext = audioBlob.type.includes('ogg') ? 'ogg' : 'wav';
      var file = new File([audioBlob], 'voice_' + Date.now() + '.' + ext, { type: audioBlob.type });
      uploadPromise = miniappsAI.uploadFile(file);
    }

    // ===== إعادة المحاولة تلقائياً (retry) =====
    function withRetry(fn, retries, delay) {
      return fn().catch(function(err) {
        if (retries <= 0) return Promise.reject(err);
        return new Promise(function(resolve) { setTimeout(resolve, delay); })
          .then(function() { return withRetry(fn, retries - 1, delay * 1.5); });
      });
    }

    var uploadFn = (function(p) { return function() { return p; }; })(uploadPromise);

    withRetry(uploadFn, 2, 1500)
      .then(function(uploaded) {
        var url = uploaded.publicUrl;
        var durText = formatTime(recordedElapsed);
        var voiceText = '🎙️ [رسالة صوتية - ' + durText + '] ' + url;

        var sent = false;

        // محاولة 1: دوال مخصصة
        try {
          if (typeof sendVoiceNote === 'function') { sendVoiceNote(audioBlob, url, recordedElapsed); sent = true; }
        } catch(e) {}
        if (!sent) {
          try {
            if (typeof sendAudioMessage === 'function') { sendAudioMessage(url, recordedElapsed); sent = true; }
          } catch(e) {}
        }

        // محاولة 2: محاكاة إرسال نصي
        if (!sent) {
          sent = simulateSendText(voiceText);
        }

        // محاولة 3: دالة إرسال مباشرة
        if (!sent) {
          var candidates = ['sendChatMessage','sendMsg','sendMessage','submitMessage'];
          for (var i = 0; i < candidates.length; i++) {
            try {
              if (typeof window[candidates[i]] === 'function') {
                window[candidates[i]](voiceText);
                sent = true;
                break;
              }
            } catch(e) {}
          }
        }

        closeVoiceSheet();
        try {
          if (typeof showChatNotifBanner === 'function') {
            showChatNotifBanner('fa-microphone', '#22c55e', 'تم الإرسال', 'تم إرسال الرسالة الصوتية ✅');
          }
        } catch(e) {}
      })
      .catch(function(err) {
        setLoading(false);
        console.error('[voice-recorder] upload error:', err);
        var msg = err && err.message ? err.message : '';
        var isNetwork = msg.toLowerCase().includes('fetch') ||
                        msg.toLowerCase().includes('network') ||
                        msg.toLowerCase().includes('failed');
        if (isNetwork) {
          alert('⚠️ تعذّر رفع الرسالة الصوتية\nيبدو أن الاتصال بالخادم منقطع أو أنك غير مسجّل الدخول.\nتأكد من اتصالك بالإنترنت ثم حاول مجدداً.');
        } else {
          alert('فشل رفع الملف الصوتي.\n' + (msg || 'حاول مرة أخرى'));
        }
      });
  }

  // ===== تنسيق الوقت =====
  function formatTime(sec) {
    var m = Math.floor(sec / 60);
    var s = sec % 60;
    return m + ':' + (s < 10 ? '0' : '') + s;
  }

  // ===== اعتراض زر التسجيل الصوتي =====
  function interceptVoiceButton() {
    document.addEventListener('click', function(e) {
      var btn = e.target.closest('.vr-tool-btn, [data-tool="audio"], [data-tool="voice"]');
      if (btn) {
        e.stopPropagation();
        e.preventDefault();
        openVoiceSheet();
        return;
      }

      var toolsSheet = document.getElementById('tools-sheet-body') || document.getElementById('tools-sheet');
      if (!toolsSheet) return;
      var target = e.target.closest('button, div[data-action]');
      if (!target || !toolsSheet.contains(target)) return;
      var txt = (target.textContent || '').trim();
      var hasVoiceIcon = target.querySelector('.fa-microphone, .fa-volume-up');
      if (txt === 'صوتي' || txt.includes('صوت') || hasVoiceIcon || target.dataset.action === 'voice') {
        e.stopPropagation();
        e.preventDefault();
        var tsEl = document.getElementById('tools-sheet') || document.getElementById('tools-sheet-wrap');
        if (tsEl) tsEl.style.display = 'none';
        var tsOverlay = document.getElementById('tools-sheet-overlay');
        if (tsOverlay) tsOverlay.style.display = 'none';
        openVoiceSheet();
      }
    }, true);

    setTimeout(function() {
      if (!window.showVoiceRecorder || !window.showVoiceRecorder.__patched) {
        window.showVoiceRecorder = openVoiceSheet;
        window.showVoiceRecorder.__patched = true;
        window.openVoiceRecorder = openVoiceSheet;
        window.startVoiceRecording = openVoiceSheet;
      }
    }, 1000);
  }

  // ===== تصدير =====
  window.openVoiceSheet = openVoiceSheet;
  window.closeVoiceSheet = closeVoiceSheet;

  interceptVoiceButton();

  console.log('✅ voice-recorder-patch v5 loaded');
})();

// ===== message-actions-patch.js v22 =====
// v22: حذف النافذة القديمة (msg-actions-popup) بالكامل — إبقاء أدوات الإرسال فقط

(function () {
  if (window.__messageActionsPatchV22) return;
  window.__messageActionsPatchV22 = true;
  window.__messageActionsPatchV21 = true;
  window.__messageActionsPatchV20 = true;
  window.__messageActionsPatchApplied = true;

  // ===== تعطيل النافذة القديمة نهائياً =====
  window.showMessageActionsPopup = function() { /* disabled */ };

  // ===== حذف رسالة (إداري) — تُستخدم من msg-opts-btn-move.js =====
  function deleteMessageById(msgId) {
    var el = document.getElementById('msg_el_' + msgId);
    if (el) {
      el.style.transition = 'all 0.25s';
      el.style.opacity = '0';
      el.style.transform = 'scale(0.95)';
      setTimeout(function(){ if (el.parentNode) el.parentNode.removeChild(el); }, 250);
    }
    try {
      var msgs = null;
      try { msgs = (typeof messages !== 'undefined' ? messages : null); } catch(e) {}
      if (!msgs) msgs = window.messages;
      if (msgs) {
        Object.keys(msgs).forEach(function(rid){
          var a = msgs[rid];
          if (Array.isArray(a)) {
            for (var i = a.length - 1; i >= 0; i--) {
              if (a[i] && a[i].id === msgId) a.splice(i, 1);
            }
          }
        });
      }
    } catch(e) {}
    try { if (typeof deleteMessage === 'function') deleteMessage(msgId); } catch(e) {}
    try { if (typeof removeMessage === 'function') removeMessage(msgId); } catch(e) {}
    try {
      if (typeof showChatNotifBanner === 'function')
        showChatNotifBanner('fa-trash', '#ef4444', 'تم الحذف', 'تم حذف الرسالة 🗑️');
    } catch(e) {}
  }

  window.adminDeleteMessage = deleteMessageById;

  // ===== أدوات الإرسال =====
  window.showToolsPicker = function(){ showInputToolsSheet(); };

  function showInputToolsSheet() {
    var old = document.getElementById('input-tools-sheet');
    if (old) { old.remove(); return; }

    var overlay = document.createElement('div');
    overlay.id = 'input-tools-sheet';
    overlay.style.cssText = [
      'position:fixed;top:0;left:0;right:0;bottom:0;',
      'z-index:99999;display:flex;align-items:flex-end;',
      'justify-content:center;background:rgba(0,0,0,0.35);'
    ].join('');

    var sheet = document.createElement('div');
    sheet.style.cssText = [
      'background:#fff;border-radius:22px 22px 0 0;width:100%;',
      'max-width:480px;padding:20px 20px 36px;',
      'box-shadow:0 -8px 32px rgba(0,0,0,0.15);',
      'font-family:Almarai,Cairo,sans-serif;direction:rtl;'
    ].join('');

    var handle = document.createElement('div');
    handle.style.cssText = 'width:40px;height:4px;background:#e2e8f0;border-radius:4px;margin:0 auto 18px;';
    sheet.appendChild(handle);

    var title = document.createElement('div');
    title.style.cssText = 'font-size:15px;font-weight:800;color:#1e293b;margin-bottom:16px;text-align:center;';
    title.textContent = 'أدوات الإرسال';
    sheet.appendChild(title);

    var grid = document.createElement('div');
    grid.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:12px;';

    var tools = [
      {
        icon:'fa-image', label:'إرسال صورة',
        bg:'linear-gradient(135deg,#3b82f6,#1d4ed8)',
        action: function(){
          overlay.remove();
          var img = document.getElementById('image-input');
          if (img) { img.removeAttribute('data-pm-target'); img.click(); }
        }
      },
      {
        icon:'fa-microphone', label:'تسجيل صوتي',
        bg:'linear-gradient(135deg,#ef4444,#dc2626)',
        action: function(){
          overlay.remove();
          if (typeof window.openVoiceSheet    === 'function') { window.openVoiceSheet(); return; }
          if (typeof window.openVoiceRecorder === 'function') { window.openVoiceRecorder(); return; }
          if (typeof window.startVoiceRecording === 'function') { window.startVoiceRecording(); return; }
        }
      }
    ];

    tools.forEach(function(tool){
      var btn = document.createElement('button');
      btn.style.cssText = [
        'padding:16px;background:' + tool.bg + ';',
        'color:white;border:none;border-radius:14px;cursor:pointer;',
        'font-family:Almarai,Cairo,sans-serif;font-size:14px;font-weight:800;',
        'display:flex;flex-direction:column;align-items:center;gap:8px;',
        'transition:transform 0.2s;box-shadow:0 4px 12px rgba(0,0,0,0.15);'
      ].join('');
      btn.innerHTML = '<i class="fas ' + tool.icon + '" style="font-size:22px;"></i>' + tool.label;
      btn.addEventListener('click', tool.action);
      btn.addEventListener('mouseover', function(){ this.style.transform = 'scale(1.04)'; });
      btn.addEventListener('mouseout',  function(){ this.style.transform = 'scale(1)'; });
      grid.appendChild(btn);
    });

    sheet.appendChild(grid);
    overlay.appendChild(sheet);
    document.body.appendChild(overlay);
    overlay.addEventListener('click', function(e){ if (e.target === overlay) overlay.remove(); });
  }

  // ===== تحويل emoji-toggle لفتح picker =====
  function patchEmojiToggle() {
    var emojiToggle = document.getElementById('emoji-toggle');
    var emojiPicker = document.getElementById('emoji-picker');
    if (!emojiToggle) { setTimeout(patchEmojiToggle, 500); return; }
    if (emojiToggle.__stickerV22) return;
    emojiToggle.__stickerV22 = true;

    if (emojiPicker) { emojiPicker.innerHTML = ''; emojiPicker.classList.remove('open'); }

    emojiToggle.addEventListener('click', function(e){
      e.stopImmediatePropagation();
      e.preventDefault();
      if (emojiPicker) emojiPicker.classList.remove('open');
      if (typeof window.showStickerPicker === 'function') {
        window.showStickerPicker();
      } else {
        setTimeout(function(){
          if (typeof window.showStickerPicker === 'function') window.showStickerPicker();
        }, 300);
      }
    }, true);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', function(){ patchEmojiToggle(); });
  } else {
    patchEmojiToggle();
  }

  setTimeout(patchEmojiToggle, 800);

  console.log('✅ message-actions-patch v22 - النافذة القديمة محذوفة نهائياً');
})();

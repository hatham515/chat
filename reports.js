// ===== نظام البلاغات الإدارية - شات فخر العرب =====
(function () {
  'use strict';

  // ===== escapeHtml مشتركة =====
  function escapeHtml(s) {
    return String(s || '')
      .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
      .replace(/"/g,'&quot;').replace(/'/g,'&#39;');
  }
  if (!window.escapeHtml) window.escapeHtml = escapeHtml;

  function formatTime(ts) {
    if (!ts) return '';
    try {
      var d = new Date(ts);
      return d.toLocaleTimeString('ar', { hour: '2-digit', minute: '2-digit' });
    } catch(e) { return ''; }
  }

  if (!window.safeStorage) {
    window.safeStorage = {
      getItem: function(k) {
        if (typeof miniappsAI !== 'undefined' && miniappsAI.storage) return miniappsAI.storage.getItem(k);
        return Promise.resolve(null);
      },
      setItem: function(k, v, o) {
        if (typeof miniappsAI !== 'undefined' && miniappsAI.storage) return miniappsAI.storage.setItem(k, v, o);
        return Promise.resolve();
      },
      removeItem: function(k) {
        if (typeof miniappsAI !== 'undefined' && miniappsAI.storage) return miniappsAI.storage.removeItem(k);
        return Promise.resolve();
      }
    };
  }
  var safeStorage = window.safeStorage;

  var chatReports = [];
  var REPORTS_KEY = 'fakhr_chat_reports_v1';
  var _reportsBadgeCount = 0;
  var _reportsLoaded = false;

  function tr(key, fallback, values) {
    try {
      if (window.miniappI18n && typeof window.miniappI18n.t === 'function') {
        var translated = window.miniappI18n.t(key, values);
        if (translated && translated !== key) return translated;
      }
    } catch (error) {}
    return fallback;
  }

  function isAdminRole(role) {
    return role === 'مالك' || role === 'سوبر' || role === 'أدمن';
  }

  function markReportsLoaded() {
    _reportsLoaded = true;
    maybeSeedDemoReport();
  }

  function refreshReportsPanel() {
    var panel = document.getElementById('reports-panel');
    if (panel) renderReportsPanelContent(panel);
  }

  function buildStoredReport(opts) {
    opts = opts || {};
    return {
      id: 'rpt_' + Date.now() + '_' + Math.random().toString(36).slice(2, 7),
      targetName: opts.targetName || '؟',
      targetId: opts.targetId || '',
      msgText: opts.msgText || '',
      msgType: opts.msgType || 'public',
      reporterName: opts.reporterName || 'مجهول',
      reporterId: opts.reporterId || '',
      time: Date.now(),
      status: 'pending',
      adminAction: null,
      adminReason: '',
      adminName: '',
      resolvedAt: null,
      isDemo: !!opts.isDemo,
      roomId: opts.roomId || '',
      roomName: opts.roomName || '',
      privateConversation: opts.privateConversation || []
    };
  }

  function addReportEntry(report) {
    chatReports.unshift(report);
    saveReports();
    updateReportsBadge();
    refreshReportsPanel();
    return report;
  }

  function getReportCandidateMessages() {
    var items = [];
    if (!window.messages) return items;
    Object.keys(messages).forEach(function (roomId) {
      var roomMsgs = messages[roomId] || [];
      roomMsgs.forEach(function (msg) {
        if (!msg || msg.isSystem || !msg.authorId || msg.authorId === 'sys') return;
        items.push({ roomId: roomId, msg: msg });
      });
    });
    items.sort(function (a, b) { return (b.msg.time || 0) - (a.msg.time || 0); });
    return items;
  }

  function pickDemoReportTarget() {
    var messageCandidates = getReportCandidateMessages().filter(function (item) {
      return !currentUser || item.msg.authorId !== currentUser.id;
    });
    if (messageCandidates.length) return messageCandidates[0];
    var fallbackTarget = (Array.isArray(members) ? members : []).find(function (member) {
      return member && member.id !== 'sys' && (!currentUser || member.id !== currentUser.id);
    });
    if (!fallbackTarget) return null;
    return {
      roomId: typeof currentRoom !== 'undefined' ? currentRoom : 'general',
      msg: { authorId: fallbackTarget.id, author: fallbackTarget.name, text: 'رسالة تجريبية لاختبار نظام البلاغات' }
    };
  }

  function pickDemoReporter(targetId) {
    var memberList = Array.isArray(members) ? members.slice() : [];
    var candidates = memberList.filter(function (member) {
      if (!member || member.id === 'sys' || member.id === targetId) return false;
      if (currentUser && member.id === currentUser.id) return false;
      if (member.status === 'ghost') return false;
      return !isAdminRole(member.role);
    });
    if (!candidates.length) {
      candidates = memberList.filter(function (member) {
        if (!member || member.id === 'sys' || member.id === targetId) return false;
        if (currentUser && member.id === currentUser.id) return false;
        return member.status !== 'ghost';
      });
    }
    candidates.sort(function (a, b) {
      return (a.status === 'online' ? 0 : 1) - (b.status === 'online' ? 0 : 1);
    });
    return candidates[0] || null;
  }

  function maybeSeedDemoReport() {
    if (window.__reportsAutoSeeded || !_reportsLoaded) return;
    if (!currentUser || !isAdminRole(currentUser.role)) return;
    if (chatReports.length > 0) return;
    window.__reportsAutoSeeded = true;
    setTimeout(function () {
      if (!currentUser || !isAdminRole(currentUser.role)) return;
      if (chatReports.length > 0) return;
      window.createDemoIncomingReport();
    }, 1400);
  }

  window.createDemoIncomingReport = function () {
    var targetData = pickDemoReportTarget();
    if (!targetData || !targetData.msg) {
      if (typeof showChatNotifBanner === 'function') {
        showChatNotifBanner('fa-exclamation', '#f97316', tr('reports.demo.noneTitle', 'تعذر إنشاء البلاغ'), tr('reports.demo.noneMessage', 'لا توجد رسالة مناسبة الآن لإنشاء بلاغ تجريبي'));
      }
      return null;
    }
    var targetMsg = targetData.msg;
    var reporter = pickDemoReporter(targetMsg.authorId);
    var roomObj = typeof ROOMS !== 'undefined' && Array.isArray(ROOMS) ? ROOMS.find(function (r) { return r.id === targetData.roomId; }) : null;
    var roomName = roomObj ? roomObj.name : (targetData.roomId || '');
    var messageText = targetMsg.text ? String(targetMsg.text).trim() : '';
    if (!messageText && targetMsg.imageUrl) messageText = '📷 رسالة تحتوي على صورة';
    if (!messageText) messageText = 'رسالة تجريبية لاختبار نظام البلاغات';
    var demoNotes = ['أرجو مراجعة هذه الرسالة من الإدارة.','أشعر أن هذه الرسالة مخالفة للقوانين.','أحتاج التأكد من ملاءمة هذا المحتوى.','تم إرسال هذا البلاغ لاختبار لوحة البلاغات.'];
    var note = demoNotes[Math.floor(Math.random() * demoNotes.length)];
    var report = buildStoredReport({
      targetName: targetMsg.author || '؟',
      targetId: targetMsg.authorId || '',
      msgText: messageText + ' | ' + note + (roomName ? ' | الغرفة: ' + roomName : ''),
      msgType: 'public',
      reporterName: reporter ? reporter.name : 'عضو تجريبي',
      reporterId: reporter ? reporter.id : 'demo_reporter',
      isDemo: true,
      roomId: targetData.roomId || '',
      roomName: roomName
    });
    addReportEntry(report);
    if (typeof showChatNotifBanner === 'function') {
      showChatNotifBanner('fa-flag', '#ef4444', tr('reports.demo.receivedTitle', 'وصل بلاغ تجريبي'), tr('reports.demo.receivedMessage', '{reporter} أرسل بلاغًا على {target}', { reporter: report.reporterName, target: report.targetName }));
    }
    return report;
  };

  function loadReports() {
    safeStorage.getItem(REPORTS_KEY).then(function (raw) {
      if (raw) {
        try {
          var saved = JSON.parse(raw);
          if (Array.isArray(saved)) { chatReports = saved; updateReportsBadge(); }
        } catch (e) {}
      }
      markReportsLoaded();
    }).catch(function () { markReportsLoaded(); });
  }

  function saveReports() {
    if (chatReports.length > 100) chatReports = chatReports.slice(-100);
    safeStorage.setItem(REPORTS_KEY, JSON.stringify(chatReports)).catch(function () {});
  }

  function updateReportsBadge() {
    var pending = chatReports.filter(function (r) { return r.status === 'pending'; }).length;
    _reportsBadgeCount = pending;
    var badge = document.getElementById('dynamic-reports-badge');
    var btn = document.getElementById('dynamic-reports-btn');
    if (!btn) return;
    if (pending > 0) {
      if (badge) { badge.textContent = pending > 9 ? '9+' : String(pending); badge.style.display = 'flex'; }
      btn.classList.add('has-pending');
    } else {
      if (badge) badge.style.display = 'none';
      btn.classList.remove('has-pending');
    }
  }

  function injectReportsButton() {
    var btn = document.getElementById('dynamic-reports-btn');
    if (!btn) return;
    if (!btn.__reportsClickBound) {
      btn.__reportsClickBound = true;
      btn.addEventListener('click', function (e) { e.stopPropagation(); openReportsPanel(); });
      btn.addEventListener('mouseenter', function () { btn.style.background = 'rgba(239,68,68,0.08)'; btn.style.transform = 'scale(1.1)'; });
      btn.addEventListener('mouseleave', function () { btn.style.background = 'transparent'; btn.style.transform = 'scale(1)'; });
    }
    updateReportsBadge();
  }

  function showReportsBtn() {
    var btn = document.getElementById('dynamic-reports-btn');
    if (btn) {
      btn.style.cssText = 'position:relative;display:flex;align-items:center;justify-content:center;cursor:pointer;transition:all 0.2s;flex-shrink:0;background:transparent;border:none;width:36px;height:36px;border-radius:8px;';
      injectReportsButton();
    }
  }

  function hideReportsBtn() {
    var btn = document.getElementById('dynamic-reports-btn');
    if (btn) btn.style.display = 'none';
  }

  window.submitChatReport = function (opts) {
    if (!opts) return;
    if (!opts.targetId && !opts.targetName) return;
    var report = buildStoredReport({
      targetName: opts.targetName || '؟',
      targetId: opts.targetId,
      msgText: opts.msgText || '',
      msgType: opts.msgType || 'public',
      reporterName: opts.reporterName || 'مجهول',
      reporterId: opts.reporterId || '',
      isDemo: !!opts.isDemo,
      roomId: opts.roomId || '',
      roomName: opts.roomName || '',
      privateConversation: opts.privateConversation || []
    });
    addReportEntry(report);
    if (typeof showChatNotifBanner === 'function') {
      showChatNotifBanner('fa-flag', '#ef4444', '📢 تم إرسال البلاغ', 'سيتم مراجعته من قِبل الإدارة قريباً ✅');
    }
  };

  window.showReportMsgModal = function (msgId, msgText, authorName, authorId, msgType, privateConvo) {
    var old = document.getElementById('report-msg-overlay');
    if (old) old.remove();
    var overlay = document.createElement('div');
    overlay.id = 'report-msg-overlay';
    overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.55);padding:16px;';
    var box = document.createElement('div');
    box.style.cssText = 'background:#fff;border-radius:18px;overflow:hidden;width:100%;max-width:320px;box-shadow:0 16px 48px rgba(0,0,0,0.28);';
    var head = document.createElement('div');
    head.style.cssText = 'background:linear-gradient(135deg,#fff1f2,#fee2e2);padding:18px 20px;display:flex;align-items:center;gap:12px;';
    head.innerHTML =
      '<div style="width:48px;height:48px;border-radius:14px;background:white;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 10px rgba(239,68,68,0.2);flex-shrink:0;">' +
        '<i class="fas fa-flag" style="color:#ef4444;font-size:22px;"></i>' +
      '</div>' +
      '<div style="flex:1;">' +
        '<div style="font-size:15px;font-weight:800;color:#1e293b;">إبلاغ عن رسالة</div>' +
        '<div style="font-size:11px;color:#64748b;margin-top:2px;">من: ' + escapeHtml(authorName) + '</div>' +
      '</div>' +
      '<button id="report-close-btn" style="width:30px;height:30px;border-radius:50%;background:rgba(0,0,0,0.08);border:none;color:#64748b;font-size:13px;cursor:pointer;display:flex;align-items:center;justify-content:center;"><i class="fas fa-times"></i></button>';
    var body = document.createElement('div');
    body.style.cssText = 'padding:18px 20px 20px;';
    var preview = document.createElement('div');
    preview.style.cssText = 'background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:12px;padding:12px 14px;margin-bottom:16px;';
    preview.innerHTML =
      '<div style="font-size:10px;font-weight:700;color:#94a3b8;margin-bottom:6px;">نص الرسالة المُبلَّغ عنها:</div>' +
      '<div style="font-size:13px;color:#1e293b;line-height:1.6;word-break:break-word;">' + escapeHtml((msgText || '').slice(0, 120)) + (msgText && msgText.length > 120 ? '...' : '') + '</div>';
    var commentLabel = document.createElement('label');
    commentLabel.style.cssText = 'display:block;font-size:12px;font-weight:700;color:#64748b;margin-bottom:8px;';
    commentLabel.textContent = 'تعليق إضافي (اختياري):';
    var commentInput = document.createElement('textarea');
    commentInput.placeholder = 'وصف مختصر للمشكلة...';
    commentInput.maxLength = 150;
    commentInput.rows = 2;
    commentInput.style.cssText = 'width:100%;padding:10px 12px;border:1.5px solid #e2e8f0;border-radius:10px;font-family:Almarai,sans-serif;font-size:13px;color:#1e293b;resize:none;outline:none;background:#f8fafc;box-sizing:border-box;margin-bottom:14px;';
    commentInput.addEventListener('focus', function () { this.style.borderColor = '#ef4444'; this.style.background = '#fff'; });
    commentInput.addEventListener('blur', function () { this.style.borderColor = '#e2e8f0'; this.style.background = '#f8fafc'; });
    var sendBtn = document.createElement('button');
    sendBtn.style.cssText = 'width:100%;padding:13px;background:linear-gradient(135deg,#ef4444,#dc2626);color:white;border:none;border-radius:12px;font-size:14px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;display:flex;align-items:center;justify-content:center;gap:8px;box-shadow:0 4px 14px rgba(239,68,68,0.35);';
    sendBtn.innerHTML = '<i class="fas fa-paper-plane"></i> إرسال البلاغ';
    sendBtn.addEventListener('click', function () {
      var comment = commentInput.value.trim();
      var fullText = msgText + (comment ? ' | تعليق: ' + comment : '');
      window.submitChatReport({
        targetName: authorName,
        targetId: authorId,
        msgText: fullText,
        msgType: msgType || 'public',
        reporterName: (window.currentUser ? window.currentUser.name : 'مجهول'),
        reporterId: (window.currentUser ? window.currentUser.id : ''),
        privateConversation: privateConvo || []
      });
      overlay.remove();
    });
    body.appendChild(preview);
    body.appendChild(commentLabel);
    body.appendChild(commentInput);
    body.appendChild(sendBtn);
    box.appendChild(head);
    box.appendChild(body);
    overlay.appendChild(box);
    document.body.appendChild(overlay);
    overlay.addEventListener('click', function (e) { if (e.target === overlay) overlay.remove(); });
    document.getElementById('report-close-btn').addEventListener('click', function () { overlay.remove(); });
    setTimeout(function () { commentInput.focus(); }, 100);
  };

  window.openReportsPanel = function openReportsPanel() {
    var old = document.getElementById('reports-panel-overlay');
    if (old) { old.remove(); return; }
    var overlay = document.createElement('div');
    overlay.id = 'reports-panel-overlay';
    overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999;background:rgba(0,0,0,0.6);display:flex;align-items:stretch;justify-content:flex-end;';
    var panel = document.createElement('div');
    panel.id = 'reports-panel';
    panel.style.cssText = 'width:100%;max-width:400px;background:#f8fafc;display:flex;flex-direction:column;height:100%;overflow:hidden;box-shadow:-8px 0 32px rgba(0,0,0,0.25);animation:slideInRight 0.3s cubic-bezier(0.4,0,0.2,1);';
    renderReportsPanelContent(panel);
    overlay.appendChild(panel);
    document.body.appendChild(overlay);
    overlay.addEventListener('click', function (e) { if (e.target === overlay) overlay.remove(); });
  };

  function renderReportsPanelContent(panel) {
    var pending = chatReports.filter(function (r) { return r.status === 'pending'; });
    var resolved = chatReports.filter(function (r) { return r.status !== 'pending'; });
    panel.innerHTML =
      '<div style="background:#ffffff;padding:12px 14px;display:flex;align-items:center;gap:8px;flex-shrink:0;border-bottom:1.5px solid #f1f5f9;">' +
        '<i class="fas fa-flag" style="color:#ef4444;font-size:15px;flex-shrink:0;"></i>' +
        '<div style="flex:1;">' +
          '<div style="font-size:15px;font-weight:900;color:#0f172a;display:flex;align-items:center;gap:6px;">بلاغات <span style="background:#fee2e2;color:#dc2626;border-radius:6px;padding:1px 7px;font-weight:800;font-size:11px;">' + pending.length + '</span> <span style="background:#f0fdf4;color:#16a34a;border-radius:6px;padding:1px 7px;font-weight:800;font-size:11px;">' + resolved.length + '</span></div>' +
        '</div>' +
        '<div style="display:flex;align-items:center;gap:6px;flex-shrink:0;">' +
          (chatReports.length > 0 ? '<button onclick="deleteAllReports()" style="padding:6px 10px;border-radius:999px;background:#fff1f2;border:1.5px solid #fecaca;color:#ef4444;font-size:10px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;display:flex;align-items:center;gap:4px;transition:all 0.2s;" onmouseover="this.style.background=\'#fee2e2\'" onmouseout="this.style.background=\'#fff1f2\'"><i class="fas fa-trash-alt" style="font-size:10px;"></i>حذف الكل</button>' : '') +

          '<button onclick="document.getElementById(\'reports-panel-overlay\').remove()" style="width:32px;height:32px;border-radius:50%;background:#f1f5f9;border:1.5px solid #e2e8f0;color:#64748b;font-size:14px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all 0.2s;" onmouseover="this.style.background=\'#fee2e2\';this.style.color=\'#ef4444\'" onmouseout="this.style.background=\'#f1f5f9\';this.style.color=\'#64748b\'"><i class="fas fa-times"></i></button>' +
        '</div>' +
      '</div>' +
      '<div id="reports-list-container" style="flex:1;overflow-y:auto;padding:12px;">' +
        buildReportsListHTML(pending, resolved) +
      '</div>';
  }

  function buildReportsListHTML(pending, resolved) {
    if (chatReports.length === 0) {
      return '<div style="text-align:center;padding:56px 20px;color:#94a3b8;">' +
        '<div style="font-size:60px;margin-bottom:16px;opacity:0.3;">🚩</div>' +
        '<div style="font-size:15px;font-weight:800;color:#cbd5e1;">لا توجد بلاغات</div>' +

      '</div>';
    }
    var html = '';
    if (pending.length > 0) {
      html += '<div style="font-size:12px;font-weight:800;color:#ef4444;margin-bottom:10px;display:flex;align-items:center;gap:6px;"><i class="fas fa-circle" style="font-size:7px;"></i> بلاغات معلقة (' + pending.length + ')</div>';
      pending.forEach(function (r) { html += buildReportCard(r, true); });
    }
    if (resolved.length > 0) {
      html += '<div style="font-size:12px;font-weight:800;color:#94a3b8;margin:14px 0 10px;display:flex;align-items:center;gap:6px;border-top:1px solid #e2e8f0;padding-top:12px;"><i class="fas fa-circle" style="font-size:7px;"></i> تمت المعالجة (' + resolved.length + ')</div>';
      resolved.slice(0, 20).forEach(function (r) { html += buildReportCard(r, false); });
    }
    return html;
  }

  function buildPrivateConvoHTML(report) {
    if (!report || report.msgType !== 'private') return '';
    var convo = report.privateConversation;
    if (!convo || !convo.length) {
      return '<div style="margin-top:8px;background:#f0f9ff;border:1px solid #bae6fd;border-radius:8px;padding:8px 10px;">' +
        '<div style="font-size:10px;font-weight:700;color:#0284c7;margin-bottom:3px;"><i class="fas fa-comments"></i> سجل المحادثة الخاصة</div>' +
        '<div style="font-size:11px;color:#94a3b8;font-style:italic;">لا توجد رسائل محفوظة من هذه المحادثة</div>' +
      '</div>';
    }
    var msgsHtml = '';
    convo.forEach(function(msg) {
      var isReporter = window.currentUser && msg.authorId !== report.targetId;
      var timeStr = msg.time ? formatTime(msg.time) : '';
      var bubbleStyle = isReporter
        ? 'background:#e0f2fe;border:1px solid #bae6fd;border-radius:10px 10px 3px 10px;margin-left:20%;'
        : 'background:#fff1f2;border:1px solid #fecaca;border-radius:10px 10px 10px 3px;margin-right:20%;';
      var nameColor = isReporter ? '#0369a1' : '#dc2626';
      var content = msg.imageUrl
        ? '<div style="font-size:11px;color:#64748b;"><i class="fas fa-image" style="margin-left:4px;"></i>صورة</div>'
        : '<div style="font-size:11px;color:#1e293b;line-height:1.5;word-break:break-word;">' + escapeHtml((msg.text || '').slice(0, 150)) + '</div>';
      msgsHtml +=
        '<div style="margin-bottom:6px;">' +
          '<div style="font-size:9px;font-weight:700;color:' + nameColor + ';margin-bottom:2px;">' + escapeHtml(msg.author || '؟') + (timeStr ? ' • ' + timeStr : '') + '</div>' +
          '<div style="padding:6px 9px;' + bubbleStyle + '">' + content + '</div>' +
        '</div>';
    });
    return '<div style="margin-top:8px;">' +
      '<div style="font-size:10px;font-weight:700;color:#0284c7;margin-bottom:6px;display:flex;align-items:center;gap:4px;"><i class="fas fa-comments" style="font-size:10px;"></i> سجل المحادثة الخاصة (' + convo.length + ' رسالة)</div>' +
      '<div style="max-height:200px;overflow-y:auto;padding:8px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;">' + msgsHtml + '</div>' +
    '</div>';
  }

  function buildReportCard(report, isPending) {
    var timeStr = formatTime(report.time);
    var msgTypeLabel = report.msgType === 'private' ? '💌 خاص' : '💬 عام';
    var statusColor = isPending ? '#ef4444' : (report.status === 'resolved' ? '#22c55e' : '#94a3b8');
    var statusIcon = isPending ? 'fa-clock' : (report.status === 'resolved' ? 'fa-check-circle' : 'fa-times-circle');
    var statusLabel = isPending ? 'معلق' : (report.status === 'resolved' ? 'تم الحل' : 'مرفوض');
    var demoBadge = report.isDemo
      ? '<span style="display:inline-flex;align-items:center;gap:4px;background:#fff7ed;border:1px solid #fdba74;border-radius:999px;padding:2px 7px;font-size:9px;font-weight:800;color:#c2410c;margin-right:4px;"><i class="fas fa-vial" style="font-size:8px;"></i>' + tr('reports.card.demoBadge', 'تجريبي') + '</span>'
      : '';
    var actionBtns = '';
    if (isPending) {
      actionBtns =
        '<div style="display:flex;gap:6px;margin-top:10px;">' +
          '<button onclick="openReportActionModal(\'' + report.id + '\',\'mute\')" style="flex:1;padding:8px 4px;background:#f5f3ff;border:1.5px solid #ddd6fe;border-radius:9px;font-size:10px;font-weight:800;color:#7c3aed;cursor:pointer;font-family:Almarai,sans-serif;display:flex;align-items:center;justify-content:center;gap:4px;"><i class="fas fa-microphone-slash" style="font-size:11px;"></i>كتم</button>' +
          '<button onclick="openReportActionModal(\'' + report.id + '\',\'kick\')" style="flex:1;padding:8px 4px;background:#fff7ed;border:1.5px solid #fed7aa;border-radius:9px;font-size:10px;font-weight:800;color:#ea580c;cursor:pointer;font-family:Almarai,sans-serif;display:flex;align-items:center;justify-content:center;gap:4px;"><i class="fas fa-door-open" style="font-size:11px;"></i>طرد</button>' +
          '<button onclick="openReportActionModal(\'' + report.id + '\',\'ban\')" style="flex:1;padding:8px 4px;background:#fff1f2;border:1.5px solid #fecaca;border-radius:9px;font-size:10px;font-weight:800;color:#dc2626;cursor:pointer;font-family:Almarai,sans-serif;display:flex;align-items:center;justify-content:center;gap:4px;"><i class="fas fa-ban" style="font-size:11px;"></i>حظر</button>' +
          '<button onclick="dismissReport(\'' + report.id + '\')" style="width:34px;height:34px;background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:9px;font-size:11px;color:#94a3b8;cursor:pointer;display:flex;align-items:center;justify-content:center;" title="تجاهل البلاغ"><i class="fas fa-times"></i></button>' +
        '</div>';
    } else if (report.adminReason) {
      var actionLabel = { mute: '🔇 كتم', kick: '🚪 طرد', ban: '🚫 حظر', dismiss: '❌ تجاهل' }[report.adminAction] || report.adminAction;
      actionBtns =
        '<div style="margin-top:8px;">' +
          '<div style="background:#f0fdf4;border:1px solid #bbf7d0;border-radius:9px;padding:8px 10px;">' +
            '<div style="font-size:10px;font-weight:700;color:#15803d;margin-bottom:3px;">' + actionLabel + ' • ' + (report.adminName || 'الإدارة') + '</div>' +
            '<div style="font-size:11px;color:#16a34a;">السبب: ' + escapeHtml(report.adminReason || 'لم يُذكر') + '</div>' +
          '</div>' +
          '<div style="margin-top:8px;display:flex;justify-content:flex-end;">' +
            '<button onclick="deleteSingleReport(\'' + report.id + '\')" style="padding:6px 12px;border-radius:999px;background:#fff1f2;border:1.5px solid #fecaca;color:#ef4444;font-size:11px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;display:inline-flex;align-items:center;gap:5px;transition:all 0.2s;" onmouseover="this.style.background=\'#fee2e2\'" onmouseout="this.style.background=\'#fff1f2\'"><i class="fas fa-times" style="font-size:11px;"></i> إزالة</button>' +
          '</div>' +
        '</div>';
    } else {
      actionBtns =
        '<div style="margin-top:8px;display:flex;justify-content:flex-end;">' +
          '<button onclick="deleteSingleReport(\'' + report.id + '\')" style="padding:6px 12px;border-radius:999px;background:#fff1f2;border:1.5px solid #fecaca;color:#ef4444;font-size:11px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;display:inline-flex;align-items:center;gap:5px;transition:all 0.2s;" onmouseover="this.style.background=\'#fee2e2\'" onmouseout="this.style.background=\'#fff1f2\'"><i class="fas fa-times" style="font-size:11px;"></i> إزالة</button>' +
        '</div>';
    }
    return '<div style="background:white;border-radius:14px;margin-bottom:10px;border:1.5px solid ' + (isPending ? '#fecaca' : '#f1f5f9') + ';overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.05);">' +
      '<div style="padding:10px 13px;background:' + (isPending ? '#fff9f9' : '#f8fafc') + ';border-bottom:1px solid #f1f5f9;display:flex;align-items:center;gap:8px;">' +
        '<i class="fas fa-user" style="color:#ef4444;font-size:13px;flex-shrink:0;"></i>' +
        '<div style="flex:1;min-width:0;">' +
          '<div style="font-size:13px;font-weight:900;color:#0f172a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHtml(report.targetName) + '</div>' +
          '<div style="font-size:10px;color:#94a3b8;margin-top:1px;">' + msgTypeLabel + ' • ' + timeStr + ' • بلاغ من: ' + escapeHtml(report.reporterName) + demoBadge + '</div>' +
        '</div>' +
        '<div style="display:flex;align-items:center;gap:4px;background:' + statusColor + '18;border:1px solid ' + statusColor + '44;border-radius:20px;padding:3px 8px;flex-shrink:0;">' +
          '<i class="fas ' + statusIcon + '" style="color:' + statusColor + ';font-size:9px;"></i>' +
          '<span style="font-size:10px;font-weight:800;color:' + statusColor + ';">' + statusLabel + '</span>' +
        '</div>' +
      '</div>' +
      '<div style="padding:10px 13px;">' +
        '<div style="font-size:10px;font-weight:700;color:#94a3b8;margin-bottom:5px;">الرسالة المُبلَّغ عنها:</div>' +
        '<div style="font-size:12px;color:#1e293b;line-height:1.6;background:#f8fafc;border-radius:8px;padding:8px 10px;border:1px solid #f1f5f9;word-break:break-word;">' +
          escapeHtml((report.msgText || '').slice(0, 200)) + (report.msgText && report.msgText.length > 200 ? '...' : '') +
        '</div>' +
        buildPrivateConvoHTML(report) +
        actionBtns +
      '</div>' +
    '</div>';
  }

  window.openReportActionModal = function (reportId, actionType) {
    var report = chatReports.find(function (r) { return r.id === reportId; });
    if (!report) return;
    var old = document.getElementById('report-action-overlay');
    if (old) old.remove();
    var actionLabels = { mute: 'كتم العضو', kick: 'طرد من الغرفة', ban: 'حظر العضو' };
    var actionColors = { mute: '#7c3aed', kick: '#ea580c', ban: '#dc2626' };
    var actionIcons = { mute: 'fa-microphone-slash', kick: 'fa-door-open', ban: 'fa-ban' };
    var actionLabel = actionLabels[actionType] || actionType;
    var actionIcon = actionIcons[actionType] || 'fa-ban';
    var overlay = document.createElement('div');
    overlay.id = 'report-action-overlay';
    overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.5);padding:14px;';
    var box = document.createElement('div');
    box.style.cssText = 'background:#fff;border-radius:16px;overflow:hidden;width:100%;max-width:310px;box-shadow:0 12px 40px rgba(0,0,0,0.22);';
    var head = document.createElement('div');
    head.style.cssText = 'background:linear-gradient(135deg,#f1f5f9,#e2e8f0);padding:13px 16px;display:flex;align-items:center;gap:10px;border-bottom:1px solid #e2e8f0;';
    head.innerHTML =
      '<div style="width:38px;height:38px;border-radius:10px;background:#e2e8f0;display:flex;align-items:center;justify-content:center;flex-shrink:0;">' +
        '<i class="fas ' + actionIcon + '" style="color:#64748b;font-size:17px;"></i>' +
      '</div>' +
      '<div style="flex:1;">' +
        '<div style="font-size:14px;font-weight:800;color:#1e293b;">' + actionLabel + '</div>' +
        '<div style="font-size:10px;color:#94a3b8;margin-top:1px;">ضد: ' + escapeHtml(report.targetName) + '</div>' +
      '</div>' +
      '<button id="action-overlay-close" style="width:26px;height:26px;border-radius:50%;background:rgba(0,0,0,0.07);border:none;color:#94a3b8;font-size:12px;cursor:pointer;display:flex;align-items:center;justify-content:center;"><i class="fas fa-times"></i></button>';
    var body = document.createElement('div');
    body.style.cssText = 'padding:13px 15px 15px;display:flex;flex-direction:column;gap:10px;';
    var msgPreview = document.createElement('div');
    msgPreview.style.cssText = 'background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:8px 10px;';
    msgPreview.innerHTML =
      '<div style="font-size:9px;font-weight:700;color:#94a3b8;margin-bottom:3px;">الرسالة المُبلَّغ عنها:</div>' +
      '<div style="font-size:11px;color:#475569;line-height:1.5;word-break:break-word;">' + escapeHtml((report.msgText || '').slice(0, 100)) + '</div>';
    var durationRow = null;
    var durationSelect = null;
    if (actionType === 'mute') {
      durationRow = document.createElement('div');
      durationRow.innerHTML = '<label style="display:block;font-size:11px;font-weight:700;color:#64748b;margin-bottom:5px;">مدة الكتم:</label>';
      durationSelect = document.createElement('select');
      durationSelect.style.cssText = 'width:100%;padding:8px 10px;border:1.5px solid #e2e8f0;border-radius:8px;font-family:Almarai,sans-serif;font-size:12px;color:#374151;outline:none;background:#f8fafc;box-sizing:border-box;cursor:pointer;';
      [['5','5 دقائق'],['15','15 دقيقة'],['30','30 دقيقة'],['60','ساعة واحدة'],['360','6 ساعات'],['1440','24 ساعة'],['-1','دائم']].forEach(function (d) {
        var opt = document.createElement('option');
        opt.value = d[0];
        opt.textContent = d[1];
        durationSelect.appendChild(opt);
      });
      durationRow.appendChild(durationSelect);
    }
    var reasonContainer = document.createElement('div');
    var reasonLabel = document.createElement('label');
    reasonLabel.style.cssText = 'display:block;font-size:11px;font-weight:700;color:#475569;margin-bottom:5px;';
    reasonLabel.innerHTML = 'سبب الإجراء <span style="color:#ef4444;">*</span>';
    var reasonInput = document.createElement('textarea');
    reasonInput.placeholder = 'اكتب السبب هنا...';
    reasonInput.rows = 2;
    reasonInput.maxLength = 200;
    reasonInput.style.cssText = 'width:100%;padding:8px 10px;border:1.5px solid #e2e8f0;border-radius:8px;font-family:Almarai,sans-serif;font-size:12px;color:#1e293b;resize:none;outline:none;background:#f8fafc;box-sizing:border-box;';
    reasonInput.addEventListener('focus', function () { this.style.borderColor = '#94a3b8'; this.style.background = '#fff'; });
    reasonInput.addEventListener('blur', function () { this.style.borderColor = '#e2e8f0'; this.style.background = '#f8fafc'; });
    reasonContainer.appendChild(reasonLabel);
    reasonContainer.appendChild(reasonInput);
    var executeBtn = document.createElement('button');
    executeBtn.style.cssText = 'width:100%;padding:11px;background:linear-gradient(135deg,#64748b,#475569);color:white;border:none;border-radius:10px;font-size:13px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;display:flex;align-items:center;justify-content:center;gap:7px;box-shadow:0 3px 10px rgba(100,116,139,0.3);';
    executeBtn.innerHTML = '<i class="fas ' + actionIcon + '"></i> تنفيذ ' + actionLabel;
    executeBtn.addEventListener('click', function () {
      var reason = reasonInput.value.trim();
      if (!reason) {
        reasonInput.style.borderColor = '#ef4444';
        reasonInput.focus();
        if (typeof showChatNotifBanner === 'function') showChatNotifBanner('fa-exclamation', '#f97316', 'تنبيه', 'يجب كتابة سبب الإجراء');
        return;
      }
      var duration = durationSelect ? durationSelect.value : null;
      overlay.remove();
      executeReportAction(reportId, actionType, reason, duration);
    });
    body.appendChild(msgPreview);
    if (durationRow) body.appendChild(durationRow);
    body.appendChild(reasonContainer);
    body.appendChild(executeBtn);
    box.appendChild(head);
    box.appendChild(body);
    overlay.appendChild(box);
    document.body.appendChild(overlay);
    overlay.addEventListener('click', function (e) { if (e.target === overlay) { e.stopPropagation(); overlay.remove(); } });
    var closeBtn = document.getElementById('action-overlay-close');
    if (closeBtn) closeBtn.addEventListener('click', function (e) { e.stopPropagation(); overlay.remove(); });
    setTimeout(function () { reasonInput.focus(); }, 100);
  };

  function executeReportAction(reportId, actionType, reason, duration) {
    var report = chatReports.find(function (r) { return r.id === reportId; });
    if (!report) return;
    var targetId = report.targetId;
    var targetName = report.targetName;
    var adminName = window.currentUser ? window.currentUser.name : 'الإدارة';
    var member = window.members ? window.members.find(function (m) { return m.id === targetId; }) : null;
    if (actionType === 'mute') {
      if (member) member.isMuted = true;
      if (window.mutedUsers && !window.mutedUsers.find(function (u) { return u.id === targetId; })) {
        window.mutedUsers.push({ id: targetId, name: targetName, gender: (member ? member.gender : 'nosex'), color: (member ? member.color : '#64748b'), role: (member ? member.role : 'عضو'), duration: duration || '0', time: Date.now() });
        if (typeof savePunishmentsToStorage === 'function') savePunishmentsToStorage();
      }
      if (typeof addSystemMessage === 'function') addSystemMessage('🔇 تم كتم ' + targetName + ' بسبب: ' + reason);
      if (typeof showChatNotifBanner === 'function') showChatNotifBanner('fa-microphone-slash', '#7c3aed', '🔇 تم الكتم', targetName + ' - السبب: ' + reason);
      if (typeof renderMembers === 'function') renderMembers();
    } else if (actionType === 'kick') {
      if (member) member.status = 'kicked';
      if (window.kickedUsers && !window.kickedUsers.find(function (u) { return u.id === targetId; })) {
        window.kickedUsers.push({ id: targetId, name: targetName, gender: (member ? member.gender : 'nosex'), color: (member ? member.color : '#64748b'), role: (member ? member.role : 'عضو'), reason: reason, time: Date.now() });
        if (typeof savePunishmentsToStorage === 'function') savePunishmentsToStorage();
      }
      if (typeof addSystemMessage === 'function') addSystemMessage('🚪 تم طرد ' + targetName + ' بسبب: ' + reason);
      if (typeof showChatNotifBanner === 'function') showChatNotifBanner('fa-door-open', '#ea580c', '🚪 تم الطرد', targetName + ' - السبب: ' + reason);
      if (typeof renderMembers === 'function') renderMembers();
    } else if (actionType === 'ban') {
      if (member) member.status = 'banned';
      if (window.bannedUsers && !window.bannedUsers.find(function (u) { return u.id === targetId; })) {
        window.bannedUsers.push({ id: targetId, name: targetName, gender: (member ? member.gender : 'nosex'), color: (member ? member.color : '#64748b'), role: (member ? member.role : 'عضو'), reason: reason, time: Date.now() });
        if (typeof savePunishmentsToStorage === 'function') savePunishmentsToStorage();
      }
      if (window.blockedUsers && !window.blockedUsers.includes(targetId)) window.blockedUsers.push(targetId);
      if (typeof addSystemMessage === 'function') addSystemMessage('🚫 تم حظر ' + targetName + ' بسبب: ' + reason);
      if (typeof showChatNotifBanner === 'function') showChatNotifBanner('fa-ban', '#dc2626', '🚫 تم الحظر', targetName + ' - السبب: ' + reason);
      if (typeof renderMembers === 'function') renderMembers();
    }
    _sendActionNotificationToTarget(targetId, targetName, actionType, reason, adminName);
    report.status = 'resolved';
    report.adminAction = actionType;
    report.adminReason = reason;
    report.adminName = adminName;
    report.resolvedAt = Date.now();
    saveReports();
    updateReportsBadge();
    var listContainer = document.getElementById('reports-list-container');
    if (listContainer) {
      var pending = chatReports.filter(function (r) { return r.status === 'pending'; });
      var resolved = chatReports.filter(function (r) { return r.status !== 'pending'; });
      listContainer.innerHTML = buildReportsListHTML(pending, resolved);
    }
  }

  window.deleteAllReports = function () {
    var overlay = document.createElement('div');
    overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.5);padding:14px;';
    var box = document.createElement('div');
    box.style.cssText = 'background:#fff;border-radius:16px;overflow:hidden;width:100%;max-width:300px;box-shadow:0 12px 40px rgba(0,0,0,0.22);';
    box.innerHTML =
      '<div style="background:linear-gradient(135deg,#fff1f2,#fee2e2);padding:18px 20px;text-align:center;">' +
        '<div style="width:52px;height:52px;border-radius:50%;background:#fee2e2;border:3px solid #fca5a5;display:flex;align-items:center;justify-content:center;margin:0 auto 10px;">' +
          '<i class="fas fa-trash-alt" style="color:#ef4444;font-size:22px;"></i>' +
        '</div>' +
        '<div style="font-size:16px;font-weight:900;color:#0f172a;">حذف كل البلاغات؟</div>' +
        '<div style="font-size:11px;color:#64748b;margin-top:6px;line-height:1.6;">سيتم حذف جميع البلاغات نهائياً<br>ولا يمكن التراجع عن هذه العملية</div>' +
      '</div>' +
      '<div style="padding:14px 16px;display:flex;gap:8px;">' +
        '<button id="delete-all-cancel" style="flex:1;padding:10px;border-radius:10px;border:1.5px solid #e2e8f0;background:#f8fafc;color:#64748b;font-size:13px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;">إلغاء</button>' +
        '<button id="delete-all-confirm" style="flex:1;padding:10px;border-radius:10px;border:none;background:linear-gradient(135deg,#ef4444,#dc2626);color:#fff;font-size:13px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;">حذف الكل</button>' +
      '</div>';
    overlay.appendChild(box);
    document.body.appendChild(overlay);
    overlay.addEventListener('click', function (e) { if (e.target === overlay) { e.stopPropagation(); overlay.remove(); } });
    document.getElementById('delete-all-cancel').addEventListener('click', function () { overlay.remove(); });
    document.getElementById('delete-all-confirm').addEventListener('click', function () {
      overlay.remove();
      chatReports = [];
      saveReports();
      updateReportsBadge();
      var panel = document.getElementById('reports-panel');
      if (panel) renderReportsPanelContent(panel);
      if (typeof showChatNotifBanner === 'function') {
        showChatNotifBanner('fa-trash-alt', '#ef4444', 'تم الحذف', 'تم حذف جميع البلاغات بنجاح 🗑️');
      }
    });
  };

  window.deleteSingleReport = function (reportId) {
    var idx = chatReports.findIndex(function (r) { return r.id === reportId; });
    if (idx === -1) return;
    var reportName = chatReports[idx].targetName;
    chatReports.splice(idx, 1);
    saveReports();
    updateReportsBadge();
    var listContainer = document.getElementById('reports-list-container');
    if (listContainer) {
      var pending = chatReports.filter(function (r) { return r.status === 'pending'; });
      var resolved = chatReports.filter(function (r) { return r.status !== 'pending'; });
      listContainer.innerHTML = buildReportsListHTML(pending, resolved);
    }
    var panel = document.getElementById('reports-panel');
    if (panel) renderReportsPanelContent(panel);
    if (typeof showChatNotifBanner === 'function') {
      showChatNotifBanner('fa-times-circle', '#64748b', 'تم الحذف', 'تم حذف البلاغ الخاص بـ ' + escapeHtml(reportName) + ' 🗑️');
    }
  };

  window.dismissReport = function (reportId) {
    var report = chatReports.find(function (r) { return r.id === reportId; });
    if (!report) return;
    report.status = 'dismissed';
    report.adminAction = 'dismiss';
    report.adminReason = 'تم تجاهل البلاغ';
    report.adminName = window.currentUser ? window.currentUser.name : 'الإدارة';
    report.resolvedAt = Date.now();
    saveReports();
    updateReportsBadge();
    var listContainer = document.getElementById('reports-list-container');
    if (listContainer) {
      var pending = chatReports.filter(function (r) { return r.status === 'pending'; });
      var resolved = chatReports.filter(function (r) { return r.status !== 'pending'; });
      listContainer.innerHTML = buildReportsListHTML(pending, resolved);
    }
    if (typeof showChatNotifBanner === 'function') {
      showChatNotifBanner('fa-times-circle', '#94a3b8', 'تم التجاهل', 'البلاغ ضد ' + escapeHtml(report.targetName) + ' تم تجاهله');
    }
  };

  function _sendActionNotificationToTarget(targetId, targetName, actionType, reason, adminName) {
    if (!window.notifications) return;
    var titles = { mute: '🔇 تم كتمك من قِبل الإدارة', kick: '🚪 تم طردك من الغرفة', ban: '🚫 تم حظرك من قِبل الإدارة' };
    var notif = { type: actionType === 'mute' ? 'mute' : 'system', title: titles[actionType] || '⚠️ إجراء إداري', message: '📋 السبب: ' + reason + ' | 👮 بواسطة: ' + adminName, time: Date.now(), read: false };
    window.notifications.unshift(notif);
    if (typeof updateNotifBadge === 'function') updateNotifBadge();
    if (window.currentUser && targetId === window.currentUser.id) {
      var msgs = { mute: '🔇 لقد تم كتمك. السبب: ', kick: '🚪 لقد تم طردك من الغرفة. السبب: ', ban: '🚫 لقد تم حظرك. السبب: ' };
      var msg = (msgs[actionType] || 'إجراء إداري. السبب: ') + reason;
      if (typeof showChatNotifBanner === 'function') showChatNotifBanner('fa-gavel', '#ef4444', '⚠️ إشعار إداري', msg);
    }
  }

  function updateReportsBtnVisibility() {
    var btn = document.getElementById('reports-admin-btn');
    if (!btn) return;
    if (window.currentUser && isAdminRole(window.currentUser.role)) {
      showReportsBtn();
      maybeSeedDemoReport();
    } else {
      hideReportsBtn();
    }
  }

  function _overrideReportMsg() {
    window.reportMsg = function (msgId) {
      var allMsgs = [];
      if (window.messages) {
        Object.values(window.messages).forEach(function (arr) { allMsgs = allMsgs.concat(arr); });
      }
      var msg = allMsgs.find(function (m) { return m.id === msgId; });
      if (!msg) {
        if (typeof showChatNotifBanner === 'function') showChatNotifBanner('fa-flag', '#ef4444', 'بلاغ', 'تم إرسال البلاغ ✅');
        return;
      }
      if (window.currentUser && msg.authorId === window.currentUser.id) {
        if (typeof showChatNotifBanner === 'function') showChatNotifBanner('fa-info-circle', '#94a3b8', 'تنبيه', 'لا يمكنك الإبلاغ عن رسائلك');
        return;
      }
      window.showReportMsgModal(msg.id, msg.text || '', msg.author || '؟', msg.authorId || '', 'public');
    };
  }

  function _overrideShowMsgOptionsCenter() {
    window.showMsgOptionsCenter = function(e, msgId, isOwn) {
      e.stopPropagation();
      document.querySelectorAll('.msg-options-center-overlay').forEach(function(el) { el.remove(); });
      var overlay = document.createElement('div');
      overlay.className = 'msg-options-center-overlay';
      overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.25);';
      var menu = document.createElement('div');
      menu.style.cssText = 'background:#fff;border-radius:16px;overflow:hidden;min-width:200px;max-width:250px;box-shadow:0 8px 28px rgba(0,0,0,0.18);border:1px solid #f1f5f9;';
      var header = document.createElement('div');
      header.style.cssText = 'padding:10px 14px;background:linear-gradient(135deg,#f8fafc,#f1f5f9);border-bottom:1px solid #e2e8f0;display:flex;align-items:center;gap:8px;';
      header.innerHTML = '<i class="fas fa-ellipsis-h" style="color:#94a3b8;font-size:12px;"></i><div style="font-size:11px;font-weight:800;color:#64748b;">خيارات الرسالة</div>';
      menu.appendChild(header);
      var items = [
        { icon: 'fa-reply', label: 'رد على الرسالة', color: '#3b82f6', action: function() { overlay.remove(); if (typeof replyToMsg === 'function') replyToMsg(msgId); } },
        { icon: 'fa-eye-slash', label: 'إخفاء الرسالة', color: '#64748b', action: function() { overlay.remove(); if (typeof hideMsg === 'function') hideMsg(msgId); } }
      ];
      if (!isOwn) {
        items.push({ icon: 'fa-flag', label: 'بلاغ عن الرسالة 🚩', color: '#ef4444', action: function() { overlay.remove(); window.reportMsg(msgId); } });
      }
      items.forEach(function(item, idx) {
        var row = document.createElement('div');
        row.style.cssText = 'display:flex;align-items:center;gap:12px;padding:12px 16px;cursor:pointer;transition:background 0.15s;' + (idx < items.length - 1 ? 'border-bottom:1px solid #f1f5f9;' : '');
        row.innerHTML =
          '<div style="width:34px;height:34px;border-radius:9px;background:' + item.color + '18;display:flex;align-items:center;justify-content:center;flex-shrink:0;">' +
            '<i class="fas ' + item.icon + '" style="color:' + item.color + ';font-size:14px;"></i>' +
          '</div>' +
          '<span style="font-size:13px;font-weight:700;color:#374151;">' + item.label + '</span>';
        row.addEventListener('mouseover', function() { this.style.background = '#f8fafc'; });
        row.addEventListener('mouseout', function() { this.style.background = 'transparent'; });
        row.addEventListener('click', item.action);
        menu.appendChild(row);
      });
      overlay.appendChild(menu);
      document.body.appendChild(overlay);
      overlay.addEventListener('click', function(ev) { if (ev.target === overlay) overlay.remove(); });
    };
  }

  window.reportUserPM = function (userId) {
    var member = window.members ? window.members.find(function (m) { return m.id === userId; }) : null;
    var name = member ? member.name : userId;
    var privateConvo = [];
    try {
      var pmKey = 'pm_' + userId;
      var pmKeyAlt = 'pm_' + (window.currentUser ? window.currentUser.id : '') + '_' + userId;
      var pmKeyAlt2 = 'pm_' + userId + '_' + (window.currentUser ? window.currentUser.id : '');
      var pmSources = [pmKey, pmKeyAlt, pmKeyAlt2];
      var foundMsgs = [];
      if (window.messages) {
        pmSources.forEach(function(k) {
          if (window.messages[k] && Array.isArray(window.messages[k])) foundMsgs = foundMsgs.concat(window.messages[k]);
        });
        Object.keys(window.messages).forEach(function(k) {
          if (k.indexOf('pm') !== -1 || k.indexOf(userId) !== -1) {
            var arr = window.messages[k];
            if (Array.isArray(arr)) {
              arr.forEach(function(msg) {
                if (msg.authorId === userId || (window.currentUser && msg.authorId === window.currentUser.id)) {
                  if (!foundMsgs.find(function(m) { return m.id === msg.id; })) foundMsgs.push(msg);
                }
              });
            }
          }
        });
      }
      if (window.privateMessages) {
        pmSources.forEach(function(k) {
          if (window.privateMessages[k] && Array.isArray(window.privateMessages[k])) {
            window.privateMessages[k].forEach(function(msg) {
              if (!foundMsgs.find(function(m) { return m.id === msg.id; })) foundMsgs.push(msg);
            });
          }
        });
        Object.keys(window.privateMessages).forEach(function(k) {
          if (k.indexOf(userId) !== -1) {
            var arr = window.privateMessages[k];
            if (Array.isArray(arr)) {
              arr.forEach(function(msg) {
                if (!foundMsgs.find(function(m) { return m.id === msg.id; })) foundMsgs.push(msg);
              });
            }
          }
        });
      }
      foundMsgs.sort(function(a, b) { return (a.time || 0) - (b.time || 0); });
      privateConvo = foundMsgs.slice(-30).map(function(msg) {
        return { author: msg.author || msg.senderName || '؟', authorId: msg.authorId || msg.senderId || '', text: msg.text || msg.content || msg.message || '', time: msg.time || 0, imageUrl: msg.imageUrl || msg.image || '' };
      });
    } catch(e) { privateConvo = []; }
    window.showReportMsgModal('pm_' + userId, 'رسالة خاصة من ' + name, name, userId, 'private', privateConvo);
  };

  (function watchCurrentUser() {
    var _cu = window.currentUser;
    try {
      Object.defineProperty(window, 'currentUser', {
        configurable: true, enumerable: true,
        get: function() { return _cu; },
        set: function(val) {
          _cu = val;
          if (val && isAdminRole(val.role)) {
            setTimeout(function() { showReportsBtn(); injectReportsButton(); maybeSeedDemoReport(); }, 100);
          } else {
            setTimeout(hideReportsBtn, 100);
          }
        }
      });
    } catch(e) { startAdminButtonWatcher(); }
  })();

  (function watchChatApp() {
    var chatApp = document.getElementById('chat-app');
    if (!chatApp) return;
    var lastDisplay = chatApp.style.display;
    var observer = new MutationObserver(function () {
      var newDisplay = chatApp.style.display;
      if (newDisplay === lastDisplay) return;
      lastDisplay = newDisplay;
      if (newDisplay !== 'none') {
        setTimeout(function () { injectReportsButton(); updateReportsBtnVisibility(); _overrideShowMsgOptionsCenter(); startAdminButtonWatcher(); }, 300);
      }
    });
    observer.observe(chatApp, { attributes: true, attributeFilter: ['style'] });
  })();

  function startAdminButtonWatcher() {
    var maxTries = 60;
    var tries = 0;
    var interval = setInterval(function () {
      tries++;
      if (tries > maxTries) { clearInterval(interval); return; }
      var chatApp = document.getElementById('chat-app');
      if (!chatApp || chatApp.style.display === 'none') return;
      if (!window.currentUser) return;
      if (isAdminRole(window.currentUser.role)) {
        clearInterval(interval);
        showReportsBtn();
        injectReportsButton();
        maybeSeedDemoReport();
      }
    }, 500);
  }

  function init() {
    loadReports();
    _overrideReportMsg();
    _overrideShowMsgOptionsCenter();
    var chatApp = document.getElementById('chat-app');
    if (chatApp && chatApp.style.display !== 'none') {
      injectReportsButton();
      updateReportsBtnVisibility();
    }
    startAdminButtonWatcher();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init, { once: true });
  } else {
    setTimeout(init, 500);
  }

  var _origInitChat = window.initChat;
  window.initChat = function () {
    if (_origInitChat) _origInitChat.apply(this, arguments);
    setTimeout(function () { injectReportsButton(); updateReportsBtnVisibility(); _overrideReportMsg(); _overrideShowMsgOptionsCenter(); startAdminButtonWatcher(); }, 400);
  };

  var _origUpdateAdminButton = window.updateAdminButton;
  window.updateAdminButton = function () {
    if (_origUpdateAdminButton) _origUpdateAdminButton.apply(this, arguments);
    updateReportsBtnVisibility();
  };

})();

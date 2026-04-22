// ===== لوحة تحكم المالك والسوبر - شات فخر العرب =====

var ADMIN_RANKS = {
  'مالك':  { label: 'مالك',  icon: '👑', color: '#ef4444', bg: '#fff1f2', border: '#fecaca', order: 1 },
  'سوبر':  { label: 'سوبر',  icon: '⭐', color: '#f97316', bg: '#fff7ed', border: '#fed7aa', order: 2 },
  'أدمن':  { label: 'أدمن',  icon: '🛡️', color: '#8b5cf6', bg: '#f5f3ff', border: '#ddd6fe', order: 3 },
  'ملكي':  { label: 'ملكي',  icon: '💎', color: '#f59e0b', bg: '#fefce8', border: '#fde68a', order: 4 },
  'ماسي':  { label: 'ماسي',  icon: '💠', color: '#0891b2', bg: '#ecfeff', border: '#a5f3fc', order: 5 },
  'عضو':   { label: 'عضو',   icon: '👤', color: '#64748b', bg: '#f8fafc', border: '#e2e8f0', order: 6 },
  'زائر':  { label: 'زائر',  icon: '👁️', color: '#94a3b8', bg: '#f8fafc', border: '#e2e8f0', order: 7 },
};

// ===== دالة مساعدة: هل المستخدم مالك؟ =====
function _isOwner(user) {
  if (!user) return false;
  return user.role === 'مالك' || user.isOwner === true;
}

// ===== دالة مساعدة: هل المستخدم سوبر؟ =====
function _isSuper(user) {
  if (!user) return false;
  return user.role === 'سوبر' || user.isSuper === true;
}

// ===== دالة مساعدة: هل المستخدم أدمن؟ =====
function _isAdmin(user) {
  if (!user) return false;
  return user.role === 'أدمن' || user.isAdmin === true;
}

// ===== دالة مساعدة: هل المستخدم مالك أو سوبر؟ =====
function _isOwnerOrSuper(user) {
  return _isOwner(user) || _isSuper(user);
}

// ===== دالة مساعدة: هل المستخدم مالك أو سوبر أو أدمن؟ =====
function _isOwnerSuperOrAdmin(user) {
  return _isOwner(user) || _isSuper(user) || _isAdmin(user);
}

// ===== دالة: ترتيب الرتبة (كلما قل الرقم كلما كانت الرتبة أعلى) =====
function _getRankLevel(user) {
  if (!user) return 99;
  if (_isOwner(user)) return 1;  // مالك
  if (_isSuper(user)) return 2;  // سوبر
  if (_isAdmin(user)) return 3;  // أدمن
  return 10; // عضو عادي
}

// ===== دالة: هل يمكن لـ actor اتخاذ إجراء ضد target؟ =====
// القاعدة: يجب أن تكون رتبة actor أعلى (رقم أقل) من رتبة target
function canActOn(actor, target) {
  if (!actor || !target) return false;
  var actorLevel  = _getRankLevel(actor);
  var targetLevel = _getRankLevel(target);
  return actorLevel < targetLevel;
}

// ===== دالة: رسالة رفض الإجراء =====
function _denyAction(targetName) {
  showChatNotifBanner('fa-shield-alt', '#ef4444', 'غير مسموح', 'لا يمكنك اتخاذ إجراء ضد ' + (targetName || 'هذا العضو') + ' 🚫');
}

// safeStorage معرف في main.js كمتغير عالمي
// ===== حفظ وتحميل الغرف =====
function saveRoomsToStorage() {
  var roomsToSave = ROOMS.map(function(r) {
    return { id: r.id, icon: r.icon, iconImg: r.iconImg || null, name: r.name, description: r.description, roomCode: r.roomCode || null };
  });
  safeStorage.setItem('fakhr_rooms', JSON.stringify(roomsToSave)).catch(function() {});
}
window.saveRoomsToStorage = saveRoomsToStorage;

function loadRoomsFromStorage() {
  safeStorage.getItem('fakhr_rooms').then(function(raw) {
    if (!raw) return;
    try {
      var saved = JSON.parse(raw);
      if (!Array.isArray(saved) || saved.length === 0) return;
      ROOMS.length = 0;
      saved.forEach(function(r) {
        if (r.id && r.name) {
          ROOMS.push({ id: r.id, icon: r.icon || '💬', iconImg: r.iconImg || null, name: r.name, description: r.description || '' });
          if (!messages[r.id]) messages[r.id] = [];
        }
      });
      if (typeof renderRooms === 'function') renderRooms();
      if (typeof renderMessages === 'function') renderMessages();
    } catch(e) {}
  }).catch(function() {});
}
window.loadRoomsFromStorage = loadRoomsFromStorage;

// ===== فتح لوحة التحكم =====
function openAdminPanel() {
  if (!currentUser || !_isOwnerSuperOrAdmin(currentUser)) {
    showChatNotifBanner('fa-ban', '#ef4444', 'رفض الوصول', 'هذه اللوحة للإدارة فقط 👑');
    return;
  }
  var old = document.getElementById('admin-panel-overlay');
  if (old) { old.remove(); return; }

  var overlay = document.createElement('div');
  overlay.id = 'admin-panel-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999;background:rgba(0,0,0,0.6);display:flex;align-items:stretch;justify-content:flex-end;';

  var panel = document.createElement('div');
  panel.id = 'admin-panel';
  panel.style.cssText = 'width:100%;max-width:420px;background:#f8fafc;display:flex;flex-direction:column;height:100%;overflow:hidden;box-shadow:-8px 0 32px rgba(0,0,0,0.25);animation:slideInRight 0.3s cubic-bezier(0.4,0,0.2,1);';

  panel.innerHTML = _buildAdminPanelHTML();
  overlay.appendChild(panel);
  document.body.appendChild(overlay);

  overlay.addEventListener('click', function(e) {
    if (e.target === overlay) closeAdminPanel();
  });

  setTimeout(function() { adminSwitchTab('dashboard'); }, 50);
}
window.openAdminPanel = openAdminPanel;

function closeAdminPanel() {
  var el = document.getElementById('admin-panel-overlay');
  if (el) {
    el.style.animation = 'slideOutRight 0.25s ease forwards';
    setTimeout(function() { el.remove(); }, 250);
  }
}
window.closeAdminPanel = closeAdminPanel;

// ===== بناء HTML اللوحة =====
function _buildAdminPanelHTML() {
  var isOwner = _isOwner(currentUser);
  var isSuper = _isSuper(currentUser);
  var isAdmin = _isAdmin(currentUser);
  var roleLabel = isOwner ? '👑 مالك شات فخر العرب' : isSuper ? '⭐ سوبر أدمن' : '🛡️ أدمن';
  var roleIcon  = isOwner ? 'fa-crown' : isSuper ? 'fa-star' : 'fa-shield-alt';
  var roleColor = isOwner ? '#ef4444' : isSuper ? '#f97316' : '#8b5cf6';
  var roleBg    = isOwner ? 'rgba(239,68,68,0.2)' : isSuper ? 'rgba(249,115,22,0.2)' : 'rgba(139,92,246,0.2)';

  return '<div style="display:flex;flex-direction:column;height:100%;overflow:hidden;">'
    + '<div style="background:linear-gradient(135deg,#1e293b,#0f172a);padding:16px 18px;display:flex;align-items:center;gap:12px;flex-shrink:0;">'
    + '<div style="width:44px;height:44px;border-radius:12px;background:' + roleBg + ';display:flex;align-items:center;justify-content:center;flex-shrink:0;">'
    + '<i class="fas ' + roleIcon + '" style="color:' + roleColor + ';font-size:20px;"></i>'
    + '</div>'
    + '<div style="flex:1;">'
    + '<div style="font-size:16px;font-weight:800;color:white;">لوحة التحكم</div>'
    + '<div style="font-size:11px;color:rgba(255,255,255,0.5);margin-top:1px;">' + roleLabel + '</div>'
    + '</div>'
    + '<button onclick="closeAdminPanel()" style="width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,0.1);border:none;color:rgba(255,255,255,0.7);font-size:14px;cursor:pointer;display:flex;align-items:center;justify-content:center;"><i class="fas fa-times"></i></button>'
    + '</div>'
    + '<div style="background:#1e293b;padding:0 8px 10px;display:flex;gap:4px;flex-shrink:0;overflow-x:auto;">'
    + _adminTabBtn('dashboard', 'fa-chart-line',       'الرئيسية',  true)
    + _adminTabBtn('rooms',     'fa-door-open',        'الغرف',     false)
    + _adminTabBtn('punish',    'fa-skull-crossbones', 'العقوبات',  false)
    + '</div>'
    + '<div id="admin-tab-content" style="flex:1;overflow-y:auto;padding:14px;"></div>'
    + '</div>';
}

function _adminTabBtn(id, icon, label, active) {
  return '<button id="admin-tab-btn-' + id + '" onclick="adminSwitchTab(\'' + id + '\')" style="'
    + 'flex:1;padding:8px 4px;border:none;border-radius:10px;cursor:pointer;'
    + 'font-family:Almarai,sans-serif;font-size:10px;font-weight:700;'
    + 'display:flex;flex-direction:column;align-items:center;gap:3px;transition:all 0.2s;'
    + (active ? 'background:rgba(239,68,68,0.2);color:#ef4444;' : 'background:transparent;color:rgba(255,255,255,0.5);')
    + '">'
    + '<i class="fas ' + icon + '" style="font-size:14px;"></i>'
    + '<span>' + label + '</span>'
    + '</button>';
}

// ===== تبديل التبويبات =====
function adminSwitchTab(tab) {
  ['dashboard','rooms','punish'].forEach(function(t) {
    var btn = document.getElementById('admin-tab-btn-' + t);
    if (!btn) return;
    btn.style.background = t === tab ? 'rgba(239,68,68,0.2)' : 'transparent';
    btn.style.color = t === tab ? '#ef4444' : 'rgba(255,255,255,0.5)';
  });
  var content = document.getElementById('admin-tab-content');
  if (!content) return;
  switch(tab) {
    case 'dashboard': content.innerHTML = _buildDashboardTab(); break;
    case 'rooms':     content.innerHTML = _buildRoomsTab(); break;
    case 'punish':    content.innerHTML = _buildPunishTab(); break;
    default: break;
  }
}
window.adminSwitchTab = adminSwitchTab;

// ===== تبويب الرئيسية =====
function _buildDashboardTab() {
  var totalMembers = members.filter(function(m) { return m.id !== 'sys'; }).length;
  var onlineMembers = members.filter(function(m) { return m.status === 'online' && m.id !== 'sys'; }).length;
  var totalMsgs = Object.values(messages).reduce(function(t, arr) { return t + arr.length; }, 0);
  var totalRooms = ROOMS.length;
  var adminCount = members.filter(function(m) { return m.role === 'مالك' || m.role === 'سوبر' || m.role === 'أدمن'; }).length;
  var friendsCount = friends.length;

  var html = '<div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:16px;">';
  html += _statCard('fa-users', '#3b82f6', 'إجمالي الأعضاء', totalMembers, '#eff6ff');
  html += _statCard('fa-circle', '#22c55e', 'متصل الآن', onlineMembers, '#f0fdf4');
  html += _statCard('fa-comment', '#8b5cf6', 'الرسائل', totalMsgs, '#f5f3ff');
  html += _statCard('fa-door-open', '#f59e0b', 'الغرف', totalRooms, '#fefce8');
  html += _statCard('fa-user-shield', '#ef4444', 'الإداريون', adminCount, '#fff1f2');
  html += _statCard('fa-user-friends', '#0891b2', 'الأصدقاء', friendsCount, '#ecfeff');
  html += '</div>';

  html += '<div style="background:white;border-radius:14px;padding:14px;margin-bottom:12px;border:1px solid #e2e8f0;">';
  html += '<div style="font-size:13px;font-weight:800;color:#1e293b;margin-bottom:10px;"><i class="fas fa-fire" style="color:#ef4444;margin-left:6px;"></i>نشاط الغرف</div>';
  ROOMS.forEach(function(room) {
    var count = messages[room.id] ? messages[room.id].length : 0;
    var pct = totalMsgs > 0 ? Math.round((count / totalMsgs) * 100) : 0;
    html += '<div style="margin-bottom:8px;">';
    html += '<div style="display:flex;justify-content:space-between;font-size:11px;font-weight:700;color:#475569;margin-bottom:3px;">';
    html += '<span>' + room.icon + ' ' + room.name + '</span><span>' + count + ' رسالة (' + pct + '%)</span>';
    html += '</div>';
    html += '<div style="background:#f1f5f9;border-radius:20px;height:5px;overflow:hidden;">';
    html += '<div style="height:100%;border-radius:20px;background:linear-gradient(90deg,#3b82f6,#8b5cf6);width:' + pct + '%;transition:width 0.5s;"></div>';
    html += '</div></div>';
  });
  html += '</div>';

  html += '<div style="background:white;border-radius:14px;padding:14px;border:1px solid #e2e8f0;">';
  html += '<div style="font-size:13px;font-weight:800;color:#1e293b;margin-bottom:10px;"><i class="fas fa-bolt" style="color:#f59e0b;margin-left:6px;"></i>إجراءات سريعة</div>';
  html += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;">';
  html += _quickActionBtn('fa-bullhorn', '#ef4444', 'إرسال إعلان', 'adminShowAnnouncement()');
  html += _quickActionBtn('fa-broom', '#8b5cf6', 'مسح الشات', 'adminClearChat()');
  html += '</div></div>';
  return html;
}

function _statCard(icon, color, label, value, bg) {
  return '<div style="background:' + bg + ';border-radius:12px;padding:12px;border:1px solid ' + color + '22;">'
    + '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;">'
    + '<div style="width:32px;height:32px;border-radius:9px;background:' + color + '22;display:flex;align-items:center;justify-content:center;">'
    + '<i class="fas ' + icon + '" style="color:' + color + ';font-size:14px;"></i>'
    + '</div>'
    + '<div style="font-size:22px;font-weight:900;color:' + color + ';font-family:Cairo,sans-serif;">' + value + '</div>'
    + '</div>'
    + '<div style="font-size:11px;font-weight:700;color:#64748b;">' + label + '</div>'
    + '</div>';
}

function _quickActionBtn(icon, color, label, onclick) {
  return '<button onclick="' + onclick + '" style="'
    + 'padding:10px;background:white;border:1.5px solid #e2e8f0;border-radius:11px;'
    + 'cursor:pointer;font-family:Almarai,sans-serif;font-size:11px;font-weight:700;color:#475569;'
    + 'display:flex;align-items:center;gap:7px;transition:all 0.2s;width:100%;text-align:right;">'
    + '<i class="fas ' + icon + '" style="color:' + color + ';font-size:13px;flex-shrink:0;"></i>'
    + label
    + '</button>';
}

// ===== عرض ملف العضو - داخل لوحة التحكم =====
function adminShowMemberProfile(memberId) {
  var member = members.find(function(m) { return m.id === memberId; });
  if (!member) return;
  var rankCfg = ADMIN_RANKS[member.role] || ADMIN_RANKS['زائر'];

  var isMuted  = member.isMuted || !!mutedUsers.find(function(u){ return u.id === memberId; });
  var isKicked = !!kickedUsers.find(function(u){ return u.id === memberId; });
  var isBanned = !!bannedUsers.find(function(u){ return u.id === memberId; });
  var isOnline = member.status === 'online';

  var content = document.getElementById('admin-tab-content');
  if (!content) return;

  // تمييز زر الرئيسية عند عرض ملف العضو
  ['dashboard','rooms','punish'].forEach(function(t) {
    var btn = document.getElementById('admin-tab-btn-' + t);
    if (!btn) return;
    btn.style.background = 'transparent';
    btn.style.color = 'rgba(255,255,255,0.5)';
  });

  var coverColor = rankCfg.color;
  var coverGradient = 'linear-gradient(135deg,' + coverColor + 'cc 0%,' + coverColor + '33 100%)';

  var html = '';

  // ===== زر الرجوع =====
  html += '<button onclick="adminSwitchTab(\'dashboard\')" style="display:flex;align-items:center;gap:6px;padding:7px 12px;background:white;border:1.5px solid #e2e8f0;border-radius:10px;font-family:Almarai,sans-serif;font-size:12px;font-weight:700;color:#475569;cursor:pointer;margin-bottom:12px;">';
  html += '<i class="fas fa-arrow-right" style="font-size:11px;"></i> رجوع للأعضاء</button>';

  // ===== بطاقة الملف الشخصي =====
  html += '<div style="background:white;border-radius:18px;overflow:hidden;border:1px solid #e2e8f0;margin-bottom:12px;box-shadow:0 4px 16px rgba(0,0,0,0.07);">';

  // --- صورة الغلاف ---
  html += '<div style="position:relative;height:88px;background:' + coverGradient + ';overflow:hidden;">';
  if (member.coverUrl) {
    html += '<img src="' + member.coverUrl + '" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover;" />';
  }
  // شارة الحالة
  html += '<div style="position:absolute;top:10px;left:10px;display:flex;align-items:center;gap:5px;background:rgba(0,0,0,0.45);border-radius:20px;padding:4px 10px;">';
  html += '<div style="width:7px;height:7px;border-radius:50%;background:' + (isOnline ? '#4ade80' : '#94a3b8') + ';"></div>';
  html += '<span style="font-size:10px;color:white;font-weight:700;">' + (isOnline ? 'متصل' : 'غير متصل') + '</span>';
  html += '</div>';
  // رتبة العضو
  html += '<div style="position:absolute;top:10px;right:10px;background:' + rankCfg.color + 'dd;border-radius:20px;padding:4px 10px;">';
  html += '<span style="font-size:10px;color:white;font-weight:800;">' + rankCfg.icon + ' ' + rankCfg.label + '</span>';
  html += '</div>';
  html += '</div>'; // end cover

  // --- الأفاتار والاسم ---
  html += '<div style="padding:0 16px 16px;margin-top:-34px;position:relative;">';
  html += '<div style="display:flex;align-items:flex-end;gap:12px;margin-bottom:10px;">';

  // الأفاتار
  html += '<div class="member-avatar avsex ' + member.gender + '" style="background:' + member.color + ';width:64px;height:64px;font-size:24px;flex-shrink:0;border:3px solid white;box-shadow:0 4px 12px rgba(0,0,0,0.2);">';
  if (member.avatarUrl) {
    html += '<img src="' + member.avatarUrl + '" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">';
  } else if (member.gender === 'boy') {
    html += '<img src="https://www.ap9ap.com/default_images/avatar/default_male.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">';
  } else if (member.gender === 'girl') {
    html += '<img src="https://www.ap9ap.com/default_images/avatar/default_female.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">';
  } else {
    html += '<span style="font-size:22px;color:white;font-weight:900;">' + member.name.charAt(0) + '</span>';
  }
  html += '</div>';

  // الاسم
  html += '<div style="flex:1;padding-bottom:4px;">';
  html += '<div style="font-size:15px;font-weight:900;color:#0f172a;margin-bottom:4px;">' + escapeHtml(member.name) + '</div>';
  html += '<div style="font-size:10px;color:#64748b;">⭐ ' + (member.xp || 0) + ' XP &nbsp;|&nbsp; 💰 ' + (member.gold || 0) + ' ذهب</div>';
  html += '</div>';
  html += '</div>'; // end avatarRow

  // شارة العقوبة
  if (isBanned || isKicked || isMuted) {
    var pColor = isMuted && !isKicked && !isBanned ? '#f97316' : '#ef4444';
    var pIcon  = isBanned ? 'fa-ban' : isKicked ? 'fa-door-open' : 'fa-microphone-slash';
    var pText  = isBanned ? 'هذا العضو محظور 🚫' : isKicked ? 'هذا العضو مطرود 🚶' : 'هذا العضو مكتوم 🔇';
    html += '<div id="punish-banner-' + memberId + '" style="background:' + pColor + '15;border:2px solid ' + pColor + '55;border-radius:10px;padding:9px 12px;margin-bottom:10px;display:flex;align-items:center;gap:8px;">';
    html += '<i class="fas ' + pIcon + '" style="color:' + pColor + ';font-size:14px;"></i>';
    html += '<span style="font-size:12px;font-weight:800;color:' + pColor + ';">' + pText + '</span>';
    html += '</div>';
  }

  // الإحصائيات
  html += '<div style="display:grid;grid-template-columns:1fr 1fr 1fr;gap:7px;margin-bottom:12px;">';
  html += '<div style="background:#fefce8;border-radius:10px;padding:9px;text-align:center;">';
  html += '<div style="font-size:16px;font-weight:900;color:#f59e0b;">' + (member.gold || 0) + '</div>';
  html += '<div style="font-size:9px;color:#94a3b8;margin-top:2px;">💰 ذهب</div></div>';
  html += '<div style="background:#eff6ff;border-radius:10px;padding:9px;text-align:center;">';
  html += '<div style="font-size:16px;font-weight:900;color:#3b82f6;">' + (member.xp || 0) + '</div>';
  html += '<div style="font-size:9px;color:#94a3b8;margin-top:2px;">⭐ XP</div></div>';
  html += '<div style="background:' + (isOnline ? '#f0fdf4' : '#f8fafc') + ';border-radius:10px;padding:9px;text-align:center;">';
  html += '<div style="font-size:16px;font-weight:900;color:' + (isOnline ? '#22c55e' : '#94a3b8') + ';">' + (isOnline ? '●' : '○') + '</div>';
  html += '<div style="font-size:9px;color:#94a3b8;margin-top:2px;">' + (isOnline ? 'متصل' : 'غير متصل') + '</div></div>';
  html += '</div>';

  // زر عرض الملف الشخصي الكامل
  html += '<button id="admin-view-full-profile-btn" style="width:100%;padding:11px;background:linear-gradient(135deg,#1e293b,#334155);color:white;border:none;border-radius:12px;font-size:13px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;display:flex;align-items:center;justify-content:center;gap:8px;transition:opacity 0.2s;" onmouseover="this.style.opacity=\'0.85\'" onmouseout="this.style.opacity=\'1\'">';
  html += '<i class="fas fa-user-circle" style="font-size:15px;"></i> عرض الملف الشخصي الكامل</button>';

  html += '</div>'; // end padding
  html += '</div>'; // end card

  // ===== أوامر الإدارة =====
  html += '<div style="background:white;border-radius:14px;overflow:hidden;border:1px solid #e2e8f0;">';
  html += '<div style="padding:10px 14px;background:linear-gradient(135deg,#f8fafc,#f1f5f9);border-bottom:1px solid #e2e8f0;display:flex;align-items:center;gap:6px;">';
  html += '<i class="fas fa-shield-alt" style="color:#ef4444;font-size:11px;"></i>';
  html += '<span style="font-size:11px;font-weight:800;color:#475569;">أوامر الإدارة</span>';
  html += '</div>';

  var isCurrentAdmin = _isAdmin(currentUser);
  var isCurrentSuper = _isSuper(currentUser);
  var isCurrentOwner = _isOwner(currentUser);

  // فحص هل يمكن تنفيذ إجراءات ضد هذا العضو
  var targetMemberObj = members.find(function(m) { return m.id === memberId; });
  var canAct = canActOn(currentUser, targetMemberObj);

  // إذا كان الهدف أعلى رتبة أو مساوية: نظهر تحذيراً
  if (!canAct) {
    html += '<div style="background:#fff7ed;border:1.5px solid #fed7aa;border-radius:12px;padding:12px 14px;display:flex;align-items:center;gap:10px;">';
    html += '<i class="fas fa-shield-alt" style="color:#f97316;font-size:18px;flex-shrink:0;"></i>';
    html += '<div><div style="font-size:12px;font-weight:800;color:#c2410c;margin-bottom:2px;">لا يمكنك اتخاذ إجراءات ضد هذا العضو</div>';
    html += '<div style="font-size:10px;color:#9a3412;">رتبته أعلى من رتبتك — فقط من هو أعلى رتبة يمكنه اتخاذ إجراءات</div>';
    html += '</div></div>';
    content.innerHTML = html;
    return;
  }

  var actions = [
    // تغيير الرتبة: المالك فقط
    ...(!isCurrentAdmin ? [{ icon: 'fa-crown', color: '#f59e0b', label: 'تغيير الرتبة', fn: 'adminChangeRank(\'' + memberId + '\')' }] : []),
    { icon: 'fa-key',                  color: '#d97706', label: 'تغيير الرمز السري', fn: 'adminChangePassword(\'' + memberId + '\')' },
    { icon: isMuted ? 'fa-microphone' : 'fa-microphone-slash', color: isMuted ? '#22c55e' : '#8b5cf6', label: isMuted ? 'فك الكتم' : 'كتم العضو', fn: 'adminMuteUser(\'' + memberId + '\')' },
    { icon: 'fa-door-open',            color: '#f97316', label: 'طرد من الغرفة', fn: 'adminKickUser(\'' + memberId + '\')' },
    { icon: 'fa-ban',                  color: '#dc2626', label: 'حظر العضو',     fn: 'adminBanUser(\'' + memberId + '\')' },
    { icon: 'fa-coins',                color: '#eab308', label: 'منح ذهب',       fn: 'adminGiveGold(\'' + memberId + '\')' },
    { icon: 'fa-exclamation-triangle', color: '#f97316', label: 'تحذير رسمي',    fn: 'adminWarnUser(\'' + memberId + '\')' },
    // تغيير الاسم: المالك والسوبر فقط (لا الأدمن)
    ...(!isCurrentAdmin ? [{ icon: 'fa-user-edit', color: '#3b82f6', label: 'تغيير الاسم', fn: 'adminChangeUsername(\'' + memberId + '\')' }] : []),
    { icon: 'fa-user-slash',           color: '#ef4444', label: 'حذف الحساب',    fn: 'adminDeleteMemberAccount(\'' + memberId + '\')' },
  ];

  actions.forEach(function(a, i) {
    html += '<div onclick="' + a.fn + '" style="display:flex;align-items:center;gap:10px;padding:11px 14px;cursor:pointer;transition:background 0.15s;' + (i < actions.length - 1 ? 'border-bottom:1px solid #f8fafc;' : '') + '" onmouseover="this.style.background=\'#f8fafc\'" onmouseout="this.style.background=\'transparent\'">';
    html += '<div style="width:36px;height:36px;border-radius:10px;background:' + a.color + '18;display:flex;align-items:center;justify-content:center;flex-shrink:0;">';
    html += '<i class="fas ' + a.icon + '" style="color:' + a.color + ';font-size:13px;"></i></div>';
    html += '<span style="font-size:12px;font-weight:700;color:#1e293b;flex:1;">' + a.label + '</span>';
    html += '<i class="fas fa-chevron-left" style="color:#cbd5e1;font-size:10px;"></i>';
    html += '</div>';
  });

  html += '</div>'; // end actions

  content.innerHTML = html;

  // ربط زر عرض الملف الشخصي الكامل
  var profileBtn = document.getElementById('admin-view-full-profile-btn');
  if (profileBtn) {
    profileBtn.addEventListener('click', function() {
      var targetMember = members.find(function(m) { return m.id === memberId; });
      if (!targetMember && currentUser && currentUser.id === memberId) targetMember = currentUser;
      if (targetMember && typeof showMemberProfile === 'function') {
        showMemberProfile(targetMember);
      } else {
        showChatNotifBanner('fa-user', '#ef4444', 'خطأ', 'تعذر فتح الملف الشخصي');
      }
    });
  }
}
window.adminShowMemberProfile = adminShowMemberProfile;

// ===== تغيير الرتبة =====
function adminChangeRank(memberId) {
  // الأدمن لا يملك صلاحية تغيير الرتب
  if (_isAdmin(currentUser)) {
    showChatNotifBanner('fa-ban', '#ef4444', 'غير مسموح', 'الأدمن لا يملك صلاحية تغيير الرتب 🚫');
    return;
  }
  var member = members.find(function(m) { return m.id === memberId; });
  if (!member) return;

  var isCurrentOwner = _isOwner(currentUser);
  var isCurrentSuper = _isSuper(currentUser);

  var old = document.getElementById('admin-change-rank-overlay');
  if (old) old.remove();

  var overlay = document.createElement('div');
  overlay.id = 'admin-change-rank-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:999999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.55);padding:16px;';

  var box = document.createElement('div');
  box.style.cssText = 'background:white;border-radius:16px;overflow:hidden;width:100%;max-width:240px;box-shadow:0 12px 36px rgba(0,0,0,0.22);';

  var html = '<div style="padding:10px;">';

  // المالك: يظهر كل الرتب ما عدا مالك
  // السوبر: يظهر فقط أدمن، ملكي، ماسي، عضو، زائر (لا مالك ولا سوبر)
  var ranksToShow;
  if (isCurrentOwner) {
    ranksToShow = Object.keys(ADMIN_RANKS).filter(function(r) { return r !== 'مالك'; });
  } else {
    // السوبر لا يستطيع الترقية لمالك أو سوبر
    ranksToShow = Object.keys(ADMIN_RANKS).filter(function(r) { return r !== 'مالك' && r !== 'سوبر'; });
  }

  ranksToShow.forEach(function(rank) {
    var cfg = ADMIN_RANKS[rank];
    var isCurrent = member.role === rank;
    html += '<div onclick="adminSetRank(\'' + memberId + '\',\'' + rank + '\')" style="'
      + 'display:flex;align-items:center;gap:10px;padding:10px 12px;border-radius:10px;cursor:pointer;'
      + 'background:' + (isCurrent ? cfg.bg : 'white') + ';border:1.5px solid ' + (isCurrent ? cfg.border : '#f1f5f9') + ';'
      + 'margin-bottom:6px;transition:all 0.2s;">'
      + '<span style="font-size:18px;">' + cfg.icon + '</span>'
      + '<span style="font-size:13px;font-weight:800;color:' + cfg.color + ';flex:1;">' + cfg.label + '</span>'
      + (isCurrent ? '<i class="fas fa-check-circle" style="color:' + cfg.color + ';font-size:14px;"></i>' : '')
      + '</div>';
  });

  // ملاحظة للسوبر
  if (isCurrentSuper) {
    html += '<div style="background:#fff7ed;border:1px solid #fed7aa;border-radius:8px;padding:8px 10px;margin-top:4px;font-size:10px;color:#92400e;text-align:center;">'
      + '⚡ السوبر لا يمكنه الترقية لـ مالك أو سوبر'
      + '</div>';
  }

  html += '</div>'
    + '<div style="padding:0 12px 12px;">'
    + '<button onclick="document.getElementById(\'admin-change-rank-overlay\').remove()" style="width:100%;padding:11px;background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:10px;font-size:13px;font-weight:700;color:#64748b;cursor:pointer;font-family:Almarai,sans-serif;">إلغاء</button>'
    + '</div>';

  box.innerHTML = html;
  overlay.appendChild(box);
  document.body.appendChild(overlay);
  overlay.addEventListener('click', function(e) { if (e.target === overlay) overlay.remove(); });
}
window.adminChangeRank = adminChangeRank;

function adminSetRank(memberId, newRank) {
  // منع الأدمن من تعيين أي رتبة
  if (_isAdmin(currentUser)) {
    showChatNotifBanner('fa-ban', '#ef4444', 'غير مسموح', 'الأدمن لا يملك صلاحية تغيير الرتب 🚫');
    return;
  }
  // منع السوبر من تعيين رتبة مالك أو سوبر
  if (_isSuper(currentUser) && (newRank === 'مالك' || newRank === 'سوبر')) {
    showChatNotifBanner('fa-ban', '#ef4444', 'غير مسموح', 'السوبر لا يمكنه تعيين رتبة مالك أو سوبر 🚫');
    return;
  }

  var member = members.find(function(m) { return m.id === memberId; });
  if (!member) return;
  member.role = newRank;
  member.isOwner = newRank === 'مالك';
  member.isSuper = newRank === 'سوبر';
  member.isAdmin = newRank === 'أدمن';
  member.isMod   = false;
  if (currentUser && memberId === currentUser.id) {
    currentUser.role = newRank;
    saveUserData();
  }
  var overlay = document.getElementById('admin-change-rank-overlay');
  if (overlay) overlay.remove();
  renderMembers();
  renderVipMembersSidebar();
  var rankCfg = ADMIN_RANKS[newRank] || {};
  addSystemMessage('🔔 تم ترقية ' + member.name + ' إلى رتبة ' + rankCfg.icon + ' ' + newRank);
  showChatNotifBanner('fa-crown', '#f59e0b', 'تم تغيير الرتبة', member.name + ' ← ' + rankCfg.icon + ' ' + newRank);
  setTimeout(function() { adminShowMemberProfile(memberId); }, 300);
}
window.adminSetRank = adminSetRank;

// ===== كتم العضو =====
function adminMuteUser(memberId) {
  var member = members.find(function(m) { return m.id === memberId; });
  if (!member) return;
  // فحص التسلسل الهرمي
  if (!canActOn(currentUser, member)) { _denyAction(member.name); return; }

  // إذا كان مكتوماً → فك الكتم مباشرة
  var isMuted = member.isMuted || !!mutedUsers.find(function(u){ return u.id === memberId; });
  if (isMuted) {
    member.isMuted = false;
    var mi = mutedUsers.findIndex(function(u) { return u.id === memberId; });
    if (mi !== -1) { mutedUsers.splice(mi, 1); savePunishmentsToStorage(); }
    addSystemMessage('🔊 تم فك الكتم عن ' + member.name);
    showChatNotifBanner('fa-microphone', '#22c55e', 'تم فك الكتم', member.name + ' يمكنه الكلام الآن');
    if (currentUser && String(currentUser.id) === String(memberId) && window._pun_liftMute) window._pun_liftMute();
    setTimeout(function() { adminShowMemberProfile(memberId); }, 200);
    return;
  }

  _showActionForm({
    title: 'كتم العضو',
    icon: 'fa-microphone-slash',
    color: '#f97316',
    hasDuration: true,
    onConfirm: function(duration, reason) {
      member.isMuted = true;
      var dMap = { '5':'5 دقائق','15':'15 دقيقة','30':'30 دقيقة','60':'ساعة','360':'6 ساعات','1440':'24 ساعة','-1':'دائم' };
      var durationLabel = duration && duration !== '0' ? ' - ' + (dMap[duration] || duration + ' دقيقة') : '';
      var endTime = 0;
      if (duration && duration !== '0' && duration !== '-1') {
        endTime = Date.now() + (parseInt(duration) * 60000);
      }
      var muteEntry = { id: member.id, name: member.name, gender: member.gender, color: member.color, role: member.role, reason: reason || '', adminName: currentUser ? currentUser.name : '', duration: duration, endTime: endTime, time: Date.now() };
      if (!mutedUsers.find(function(u) { return u.id === memberId; })) {
        mutedUsers.push(muteEntry);
      } else {
        var mi2 = mutedUsers.findIndex(function(u){ return u.id === memberId; });
        if (mi2 >= 0) mutedUsers[mi2] = muteEntry;
      }
      savePunishmentsToStorage();
      var reasonTxt = reason ? ' (السبب: ' + reason + ')' : '';
      addSystemMessage('🔇 تم كتم ' + member.name + durationLabel + reasonTxt);
      showChatNotifBanner('fa-microphone-slash', '#f97316', 'تم الكتم', member.name + durationLabel);
      renderMembers();
      adminShowMemberProfile(memberId);
    }
  });
}
window.adminMuteUser = adminMuteUser;

// ===== منح ذهب =====
function adminGiveGold(memberId) {
  var member = members.find(function(m) { return m.id === memberId; });
  if (!member) return;

  var old = document.getElementById('admin-give-gold-overlay');
  if (old) old.remove();

  var overlay = document.createElement('div');
  overlay.id = 'admin-give-gold-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:9999999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.5);';

  var box = document.createElement('div');
  box.style.cssText = 'background:#fff;border-radius:14px;width:220px;overflow:hidden;box-shadow:0 8px 28px rgba(0,0,0,0.18);';

  var head = document.createElement('div');
  head.style.cssText = 'padding:11px 14px;border-bottom:1px solid #f1f5f9;display:flex;align-items:center;gap:8px;';
  head.innerHTML = '<i class="fas fa-coins" style="color:#eab308;font-size:13px;"></i>'
    + '<span style="font-size:12px;font-weight:800;color:#1e293b;flex:1;">منح ذهب لـ ' + escapeHtml(member.name) + '</span>'
    + '<button id="give-gold-close" style="width:22px;height:22px;border-radius:50%;background:#f1f5f9;border:none;color:#94a3b8;font-size:10px;cursor:pointer;display:flex;align-items:center;justify-content:center;"><i class="fas fa-times"></i></button>';

  var body = document.createElement('div');
  body.style.cssText = 'padding:10px 12px 12px;display:flex;flex-direction:column;gap:7px;';

  var goldInput = document.createElement('input');
  goldInput.type = 'number';
  goldInput.min = '1';
  goldInput.max = '99999';
  goldInput.placeholder = 'مقدار الذهب...';
  goldInput.style.cssText = 'width:100%;padding:6px 10px;border:1.5px solid #e2e8f0;border-radius:8px;font-family:Almarai,sans-serif;font-size:13px;color:#1e293b;outline:none;background:#f8fafc;box-sizing:border-box;height:32px;transition:border-color 0.2s;';
  goldInput.addEventListener('focus', function() { this.style.borderColor='#eab308'; this.style.background='#fff'; });
  goldInput.addEventListener('blur', function() { this.style.borderColor='#e2e8f0'; this.style.background='#f8fafc'; });

  var confirmBtn = document.createElement('button');
  confirmBtn.style.cssText = 'width:100%;padding:7px;background:#eab308;color:white;border:none;border-radius:8px;font-size:12px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;';
  confirmBtn.textContent = 'منح الذهب';
  confirmBtn.addEventListener('click', function() {
    var gold = parseInt(goldInput.value);
    if (!gold || gold < 1) { goldInput.style.borderColor='#ef4444'; return; }
    member.gold = (member.gold || 0) + gold;
    if (currentUser && memberId === currentUser.id) { currentUser.gold = member.gold; saveUserData(); }
    overlay.remove();
    sendChatNotification('gold', { from: 'الإدارة', amount: gold });
    showChatNotifBanner('fa-coins', '#eab308', 'تم منح الذهب', 'تم إعطاء ' + member.name + ' ← ' + gold + ' ذهب 💰');
    setTimeout(function() { adminShowMemberProfile(memberId); }, 200);
  });

  body.appendChild(goldInput);
  body.appendChild(confirmBtn);
  box.appendChild(head);
  box.appendChild(body);
  overlay.appendChild(box);
  document.body.appendChild(overlay);
  overlay.addEventListener('click', function(e) { if (e.target === overlay) overlay.remove(); });
  document.getElementById('give-gold-close').addEventListener('click', function() { overlay.remove(); });
  setTimeout(function() { goldInput.focus(); }, 80);
}
window.adminGiveGold = adminGiveGold;

// ===== تحذير العضو =====
function adminWarnUser(memberId) {
  var member = members.find(function(m) { return m.id === memberId; });
  if (!member) return;
  // فحص التسلسل الهرمي
  if (!canActOn(currentUser, member)) { _denyAction(member.name); return; }

  var old = document.getElementById('admin-warn-overlay');
  if (old) old.remove();

  var overlay = document.createElement('div');
  overlay.id = 'admin-warn-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.5);padding:16px;';

  var box = document.createElement('div');
  box.style.cssText = 'background:#fff;border-radius:16px;overflow:hidden;width:100%;max-width:300px;box-shadow:0 12px 36px rgba(0,0,0,0.2);';

  var head = document.createElement('div');
  head.style.cssText = 'padding:16px 18px;border-bottom:1px solid #f1f5f9;display:flex;align-items:center;gap:10px;';
  head.innerHTML = '<div style="width:36px;height:36px;border-radius:10px;background:#fff7ed;display:flex;align-items:center;justify-content:center;flex-shrink:0;"><i class="fas fa-exclamation-triangle" style="color:#f97316;font-size:16px;"></i></div>'
    + '<div><div style="font-size:14px;font-weight:800;color:#1e293b;">تحذير رسمي</div>'
    + '<div style="font-size:11px;color:#64748b;margin-top:1px;">إلى: ' + escapeHtml(member.name) + '</div></div>'
    + '<button onclick="document.getElementById(\'admin-warn-overlay\').remove()" style="margin-right:auto;width:28px;height:28px;border-radius:50%;background:#f1f5f9;border:none;color:#64748b;font-size:12px;cursor:pointer;display:flex;align-items:center;justify-content:center;"><i class="fas fa-times"></i></button>';

  var body = document.createElement('div');
  body.style.padding = '16px';

  var label = document.createElement('label');
  label.style.cssText = 'display:block;font-size:12px;font-weight:700;color:#475569;margin-bottom:8px;';
  label.textContent = 'سبب التحذير';

  var textarea = document.createElement('textarea');
  textarea.placeholder = 'اكتب سبب التحذير...';
  textarea.rows = 3;
  textarea.style.cssText = 'width:100%;padding:10px 12px;border:1.5px solid #e2e8f0;border-radius:10px;font-family:Almarai,sans-serif;font-size:13px;color:#1e293b;resize:none;outline:none;background:#f8fafc;box-sizing:border-box;margin-bottom:14px;';
  textarea.addEventListener('focus', function() { this.style.borderColor = '#f97316'; this.style.background = '#fff'; });
  textarea.addEventListener('blur', function() { this.style.borderColor = '#e2e8f0'; this.style.background = '#f8fafc'; });

  var btnRow = document.createElement('div');
  btnRow.style.cssText = 'display:flex;gap:8px;';

  var sendBtn = document.createElement('button');
  sendBtn.style.cssText = 'flex:1;padding:11px;background:linear-gradient(135deg,#f97316,#ea580c);color:white;border:none;border-radius:10px;font-size:13px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;';
  sendBtn.innerHTML = '<i class="fas fa-paper-plane"></i> إرسال التحذير';
  sendBtn.addEventListener('click', function() {
    var reason = textarea.value.trim() || 'مخالفة القوانين';
    addSystemMessage('⚠️ تحذير رسمي لـ ' + member.name + ': ' + reason);
    showChatNotifBanner('fa-exclamation-triangle', '#f97316', 'تحذير رسمي', member.name + ': ' + reason);
    overlay.remove();
  });

  var cancelBtn = document.createElement('button');
  cancelBtn.style.cssText = 'padding:11px 14px;background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:10px;font-size:13px;font-weight:700;color:#64748b;cursor:pointer;font-family:Almarai,sans-serif;';
  cancelBtn.textContent = 'إلغاء';
  cancelBtn.addEventListener('click', function() { overlay.remove(); });

  btnRow.appendChild(sendBtn);
  btnRow.appendChild(cancelBtn);
  body.appendChild(label);
  body.appendChild(textarea);
  body.appendChild(btnRow);
  box.appendChild(head);
  box.appendChild(body);
  overlay.appendChild(box);
  document.body.appendChild(overlay);
  overlay.addEventListener('click', function(e) { if (e.target === overlay) overlay.remove(); });
  setTimeout(function() { textarea.focus(); }, 100);
}
window.adminWarnUser = adminWarnUser;

// ===== تغيير الاسم =====
function adminChangeUsername(memberId) {
  // الأدمن لا يملك صلاحية تغيير الاسم
  if (_isAdmin(currentUser)) {
    showChatNotifBanner('fa-ban', '#ef4444', 'غير مسموح', 'الأدمن لا يملك صلاحية تغيير الاسم 🚭');
    return;
  }
  var member = members.find(function(m) { return m.id === memberId; });
  if (!member) return;
  // فحص التسلسل الهرمي
  if (!canActOn(currentUser, member)) { _denyAction(member.name); return; }

  var old = document.getElementById('admin-change-name-overlay');
  if (old) old.remove();

  var overlay = document.createElement('div');
  overlay.id = 'admin-change-name-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:9999999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.5);';

  var box = document.createElement('div');
  box.style.cssText = 'background:#fff;border-radius:14px;width:220px;overflow:hidden;box-shadow:0 8px 28px rgba(0,0,0,0.18);';

  var head = document.createElement('div');
  head.style.cssText = 'padding:11px 14px;border-bottom:1px solid #f1f5f9;display:flex;align-items:center;gap:8px;';
  head.innerHTML = '<i class="fas fa-user-edit" style="color:#3b82f6;font-size:13px;"></i>'
    + '<span style="font-size:12px;font-weight:800;color:#1e293b;flex:1;">تغيير اسم ' + escapeHtml(member.name) + '</span>'
    + '<button id="change-name-close" style="width:22px;height:22px;border-radius:50%;background:#f1f5f9;border:none;color:#94a3b8;font-size:10px;cursor:pointer;display:flex;align-items:center;justify-content:center;"><i class="fas fa-times"></i></button>';

  var body = document.createElement('div');
  body.style.cssText = 'padding:10px 12px 12px;display:flex;flex-direction:column;gap:7px;';

  var nameInput = document.createElement('input');
  nameInput.type = 'text';
  nameInput.value = member.name;
  nameInput.maxLength = 20;
  nameInput.placeholder = 'الاسم الجديد...';
  nameInput.style.cssText = 'width:100%;padding:6px 10px;border:1.5px solid #e2e8f0;border-radius:8px;font-family:Almarai,sans-serif;font-size:13px;color:#1e293b;outline:none;background:#f8fafc;box-sizing:border-box;height:32px;transition:border-color 0.2s;';
  nameInput.addEventListener('focus', function() { this.style.borderColor='#3b82f6'; this.style.background='#fff'; });
  nameInput.addEventListener('blur', function() { this.style.borderColor='#e2e8f0'; this.style.background='#f8fafc'; });

  var confirmBtn = document.createElement('button');
  confirmBtn.style.cssText = 'width:100%;padding:7px;background:#3b82f6;color:white;border:none;border-radius:8px;font-size:12px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;';
  confirmBtn.textContent = 'حفظ الاسم';
  confirmBtn.addEventListener('click', function() {
    var newName = nameInput.value.trim();
    if (!newName) { nameInput.style.borderColor='#ef4444'; return; }
    var oldName = member.name;
    member.name = newName;
    if (currentUser && memberId === currentUser.id) { currentUser.name = newName; saveUserData(); updateHeaderAvatar(); }
    overlay.remove();
    addSystemMessage('✏️ تم تغيير اسم ' + oldName + ' إلى ' + newName);
    sendChatNotification('name_change', { newName: newName });
    renderMembers();
    showChatNotifBanner('fa-user-edit', '#3b82f6', 'تم تغيير الاسم', oldName + ' ← ' + newName);
    setTimeout(function() { adminShowMemberProfile(memberId); }, 300);
  });

  body.appendChild(nameInput);
  body.appendChild(confirmBtn);
  box.appendChild(head);
  box.appendChild(body);
  overlay.appendChild(box);
  document.body.appendChild(overlay);
  overlay.addEventListener('click', function(e) { if (e.target === overlay) overlay.remove(); });
  document.getElementById('change-name-close').addEventListener('click', function() { overlay.remove(); });
  setTimeout(function() { nameInput.focus(); nameInput.select(); }, 80);
}
window.adminChangeUsername = adminChangeUsername;

// ===== تبويب الغرف =====
function _buildRoomsTab() {
  var html = '';

  html += '<button onclick="adminAddRoom()" style="width:100%;padding:13px;background:linear-gradient(135deg,#1e293b,#334155);color:white;border:none;border-radius:14px;font-size:13px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;display:flex;align-items:center;justify-content:center;gap:8px;margin-bottom:14px;box-shadow:0 4px 12px rgba(30,41,59,0.25);transition:opacity 0.2s;" onmouseover="this.style.opacity=\'0.88\'" onmouseout="this.style.opacity=\'1\'">';
  html += '<i class="fas fa-plus-circle" style="font-size:15px;"></i> إضافة غرفة جديدة';
  html += '</button>';

  ROOMS.forEach(function(room) {
    var msgCount = messages[room.id] ? messages[room.id].length : 0;
    var isActive = room.id === currentRoom;

    html += '<div style="background:white;border-radius:16px;margin-bottom:10px;border:' + (isActive ? '2px solid #3b82f6' : '1px solid #e2e8f0') + ';overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.05);">';
    html += '<div style="display:flex;align-items:center;gap:12px;padding:12px 14px;background:' + (isActive ? 'linear-gradient(135deg,#eff6ff,#dbeafe)' : '#f8fafc') + ';border-bottom:1px solid ' + (isActive ? '#bfdbfe' : '#f1f5f9') + ';">';

    html += '<div style="width:46px;height:46px;border-radius:13px;background:' + (isActive ? '#dbeafe' : '#f1f5f9') + ';display:flex;align-items:center;justify-content:center;font-size:22px;flex-shrink:0;border:2px solid ' + (isActive ? '#93c5fd' : '#e2e8f0') + ';overflow:hidden;">';
    if (room.iconImg) {
      html += '<img src="' + room.iconImg + '" style="width:100%;height:100%;object-fit:cover;" />';
    } else {
      html += room.icon || '💬';
    }
    html += '</div>';

    html += '<div style="flex:1;min-width:0;">';
    html += '<div style="display:flex;align-items:center;gap:6px;margin-bottom:3px;">';
    html += '<span style="font-size:13px;font-weight:900;color:#0f172a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHtml(room.name) + '</span>';
    if (isActive) html += '<span style="font-size:9px;font-weight:800;color:#2563eb;background:#dbeafe;padding:2px 8px;border-radius:20px;flex-shrink:0;">● نشطة</span>';
    html += '</div>';
    html += '<div style="font-size:10px;color:#94a3b8;display:flex;align-items:center;gap:6px;">';
    html += '<span><i class="fas fa-comment" style="font-size:9px;margin-left:3px;"></i>' + msgCount + ' رسالة</span>';
    if (room.description) html += '<span style="color:#cbd5e1;">|</span><span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100px;">' + escapeHtml(room.description) + '</span>';
    html += '</div>';
    html += '</div>';

    html += '<button onclick="adminSwitchRoom(\'' + room.id + '\')" title="الانتقال للغرفة" style="width:32px;height:32px;border-radius:9px;background:' + (isActive ? '#bfdbfe' : '#e2e8f0') + ';border:none;color:' + (isActive ? '#1d4ed8' : '#64748b') + ';font-size:12px;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:all 0.15s;" onmouseover="this.style.background=\'#bfdbfe\';this.style.color=\'#1d4ed8\'" onmouseout="this.style.background=\'' + (isActive ? '#bfdbfe' : '#e2e8f0') + '\';this.style.color=\'' + (isActive ? '#1d4ed8' : '#64748b') + '\'">';
    html += '<i class="fas fa-arrow-left"></i>';
    html += '</button>';
    html += '</div>';

    var hasCode = !!room.roomCode;
    html += '<div style="display:grid;grid-template-columns:1fr 1fr 1fr 1fr' + (isActive ? '' : ' 1fr') + ';gap:0;">';

    html += '<button onclick="adminSetRoomCode(\'' + room.id + '\')" style="padding:10px 6px;background:white;border:none;border-left:1px solid #f1f5f9;color:#475569;font-size:10px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;display:flex;flex-direction:column;align-items:center;gap:4px;transition:background 0.15s;" onmouseover="this.style.background=\'#fef9ee\'" onmouseout="this.style.background=\'white\'">';
    html += '<div style="width:28px;height:28px;border-radius:8px;background:' + (hasCode ? '#fef3c7' : '#f1f5f9') + ';display:flex;align-items:center;justify-content:center;"><i class="fas fa-' + (hasCode ? 'lock' : 'lock-open') + '" style="color:' + (hasCode ? '#f59e0b' : '#94a3b8') + ';font-size:12px;"></i></div>';
    html += '<span style="color:' + (hasCode ? '#f59e0b' : '#94a3b8') + ';">' + (hasCode ? 'مقفلة' : 'رمز') + '</span>';
    html += '</button>';

    var hasImg = !!room.iconImg;
    html += '<button onclick="adminChangeRoomIcon(\'' + room.id + '\')" style="padding:10px 6px;background:white;border:none;border-left:1px solid #f1f5f9;color:#475569;font-size:10px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;display:flex;flex-direction:column;align-items:center;gap:4px;transition:background 0.15s;" onmouseover="this.style.background=\'#f0f9ff\'" onmouseout="this.style.background=\'white\'">';
    html += '<div style="width:28px;height:28px;border-radius:8px;background:' + (hasImg ? '#dcfce7' : '#e0f2fe') + ';display:flex;align-items:center;justify-content:center;overflow:hidden;">';
    if (hasImg) {
      html += '<img src="' + room.iconImg + '" style="width:100%;height:100%;object-fit:cover;" />';
    } else {
      html += '<i class="fas fa-image" style="color:#0891b2;font-size:12px;"></i>';
    }
    html += '</div>';
    html += '<span style="color:' + (hasImg ? '#16a34a' : '#0891b2') + ';">' + (hasImg ? 'صورة ✓' : 'صورة') + '</span>';
    html += '</button>';

    html += '<button onclick="adminChangeRoomName(\'' + room.id + '\')" style="padding:10px 6px;background:white;border:none;border-left:1px solid #f1f5f9;color:#475569;font-size:10px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;display:flex;flex-direction:column;align-items:center;gap:4px;transition:background 0.15s;" onmouseover="this.style.background=\'#f0fdf4\'" onmouseout="this.style.background=\'white\'">';
    html += '<div style="width:28px;height:28px;border-radius:8px;background:#dcfce7;display:flex;align-items:center;justify-content:center;"><i class="fas fa-pen" style="color:#16a34a;font-size:12px;"></i></div>';
    html += '<span style="color:#16a34a;">اسم</span>';
    html += '</button>';

    html += '<button onclick="adminClearRoomMessages(\'' + room.id + '\')" style="padding:10px 6px;background:white;border:none;border-left:1px solid #f1f5f9;color:#475569;font-size:10px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;display:flex;flex-direction:column;align-items:center;gap:4px;transition:background 0.15s;" onmouseover="this.style.background=\'#fdf4ff\'" onmouseout="this.style.background=\'white\'">';
    html += '<div style="width:28px;height:28px;border-radius:8px;background:#f3e8ff;display:flex;align-items:center;justify-content:center;"><i class="fas fa-broom" style="color:#9333ea;font-size:12px;"></i></div>';
    html += '<span style="color:#9333ea;">مسح الشات</span>';
    html += '</button>';

    if (!isActive) {
      html += '<button onclick="adminDeleteRoom(\'' + room.id + '\')" style="padding:10px 6px;background:white;border:none;border-left:1px solid #f1f5f9;color:#475569;font-size:10px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;display:flex;flex-direction:column;align-items:center;gap:4px;transition:background 0.15s;" onmouseover="this.style.background=\'#fff1f2\'" onmouseout="this.style.background=\'white\'">';
      html += '<div style="width:28px;height:28px;border-radius:8px;background:#fee2e2;display:flex;align-items:center;justify-content:center;"><i class="fas fa-trash-alt" style="color:#ef4444;font-size:12px;"></i></div>';
      html += '<span style="color:#ef4444;">حذف</span>';
      html += '</button>';
    }

    html += '</div>';
    html += '</div>';
  });

  return html;
}

// ===== ضبط الرمز السري للغرفة =====
function adminSetRoomCode(roomId) {
  var room = ROOMS.find(function(r) { return r.id === roomId; });
  if (!room) return;

  var old = document.getElementById('admin-room-code-overlay');
  if (old) old.remove();

  var overlay = document.createElement('div');
  overlay.id = 'admin-room-code-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:999999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.55);padding:16px;';

  var box = document.createElement('div');
  box.style.cssText = 'background:white;border-radius:18px;overflow:hidden;width:100%;max-width:300px;box-shadow:0 16px 48px rgba(0,0,0,0.25);';

  var hasCode = !!room.roomCode;

  var head = document.createElement('div');
  head.style.cssText = 'background:linear-gradient(135deg,#fefce8,#fef3c7);padding:16px;display:flex;align-items:center;gap:12px;';
  head.innerHTML =
    '<div style="width:44px;height:44px;border-radius:12px;background:white;display:flex;align-items:center;justify-content:center;font-size:22px;border:2px solid #fde68a;">' + (room.icon || '💬') + '</div>'
    + '<div style="flex:1;">'
    + '<div style="font-size:14px;font-weight:900;color:#78350f;margin-bottom:2px;">رمز الغرفة</div>'
    + '<div style="font-size:11px;color:#92400e;">' + escapeHtml(room.name) + '</div>'
    + '</div>'
    + '<button onclick="document.getElementById(\'admin-room-code-overlay\').remove()" style="width:28px;height:28px;border-radius:50%;background:rgba(0,0,0,0.07);border:none;color:#78350f;font-size:12px;cursor:pointer;display:flex;align-items:center;justify-content:center;"><i class="fas fa-times"></i></button>';

  var body = document.createElement('div');
  body.style.cssText = 'padding:16px;';

  var descEl = document.createElement('div');
  descEl.style.cssText = 'background:#fef9ee;border:1px solid #fde68a;border-radius:10px;padding:10px 12px;margin-bottom:14px;font-size:11px;color:#92400e;line-height:1.6;text-align:center;';
  descEl.innerHTML = '🔐 عند وضع رمز للغرفة<br>لا يستطيع الدخول إلا من يعرف الرمز<br><strong>المالك والسوبر يدخلان بدون رمز 👑⭐</strong>';

  var label = document.createElement('label');
  label.style.cssText = 'display:block;font-size:12px;font-weight:700;color:#475569;margin-bottom:8px;';
  label.textContent = hasCode ? 'الرمز الحالي (عدل أو احذف):' : 'أدخل الرمز السري:';

  var codeInput = document.createElement('input');
  codeInput.type = 'text';
  codeInput.value = room.roomCode || '';
  codeInput.maxLength = 20;
  codeInput.placeholder = 'مثال: 1234 أو abc123...';
  codeInput.style.cssText = 'width:100%;padding:12px 14px;border:2px solid #e2e8f0;border-radius:12px;font-family:Almarai,sans-serif;font-size:16px;color:#1e293b;outline:none;background:#f8fafc;box-sizing:border-box;margin-bottom:14px;text-align:center;transition:border-color 0.2s;';
  codeInput.addEventListener('focus', function() { this.style.borderColor = '#f59e0b'; this.style.background = '#fff'; });
  codeInput.addEventListener('blur', function() { this.style.borderColor = '#e2e8f0'; this.style.background = '#f8fafc'; });

  var btnRow = document.createElement('div');
  btnRow.style.cssText = 'display:flex;gap:8px;';

  var saveBtn = document.createElement('button');
  saveBtn.style.cssText = 'flex:1;padding:12px;background:linear-gradient(135deg,#f59e0b,#d97706);color:white;border:none;border-radius:11px;font-size:13px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;display:flex;align-items:center;justify-content:center;gap:6px;';
  saveBtn.innerHTML = '<i class="fas fa-lock"></i> حفظ الرمز';
  saveBtn.addEventListener('click', function() {
    var code = codeInput.value.trim();
    if (!code) { showChatNotifBanner('fa-exclamation', '#f97316', 'تنبيه', 'أدخل رمزاً للغرفة'); return; }
    room.roomCode = code;
    overlay.remove();
    saveRoomsToStorage();
    showChatNotifBanner('fa-lock', '#f59e0b', 'تم القفل', room.name + ' محمية برمز 🔐');
    setTimeout(function() { adminSwitchTab('rooms'); }, 200);
  });

  var removeBtn = document.createElement('button');
  removeBtn.style.cssText = 'padding:12px 14px;background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:11px;font-size:13px;font-weight:700;color:#64748b;cursor:pointer;font-family:Almarai,sans-serif;display:flex;align-items:center;gap:5px;';
  removeBtn.innerHTML = '<i class="fas fa-lock-open"></i> إزالة';
  removeBtn.addEventListener('click', function() {
    room.roomCode = null;
    overlay.remove();
    saveRoomsToStorage();
    showChatNotifBanner('fa-lock-open', '#22c55e', 'فتح الغرفة', room.name + ' مفتوحة للجميع 🔓');
    setTimeout(function() { adminSwitchTab('rooms'); }, 200);
  });

  btnRow.appendChild(saveBtn);
  btnRow.appendChild(removeBtn);
  body.appendChild(descEl);
  body.appendChild(label);
  body.appendChild(codeInput);
  body.appendChild(btnRow);
  box.appendChild(head);
  box.appendChild(body);
  overlay.appendChild(box);
  document.body.appendChild(overlay);
  overlay.addEventListener('click', function(e) { if (e.target === overlay) overlay.remove(); });
  setTimeout(function() { codeInput.focus(); codeInput.select(); }, 100);
}
window.adminSetRoomCode = adminSetRoomCode;

// ===== تغيير صورة الغرفة =====
function adminChangeRoomIcon(roomId) {
  var room = ROOMS.find(function(r) { return r.id === roomId; });
  if (!room) return;

  var old = document.getElementById('admin-room-icon-overlay');
  if (old) old.remove();

  var overlay = document.createElement('div');
  overlay.id = 'admin-room-icon-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:999999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.55);padding:16px;';

  var box = document.createElement('div');
  box.style.cssText = 'background:white;border-radius:18px;overflow:hidden;width:100%;max-width:300px;box-shadow:0 16px 48px rgba(0,0,0,0.25);';

  var head = document.createElement('div');
  head.style.cssText = 'background:linear-gradient(135deg,#e0f2fe,#bae6fd);padding:16px;display:flex;align-items:center;gap:12px;';

  var iconPreview = document.createElement('div');
  iconPreview.id = 'room-icon-preview';
  iconPreview.style.cssText = 'width:56px;height:56px;border-radius:14px;background:white;display:flex;align-items:center;justify-content:center;font-size:26px;flex-shrink:0;border:2px solid #7dd3fc;overflow:hidden;box-shadow:0 2px 8px rgba(0,0,0,0.1);';
  if (room.iconImg) {
    iconPreview.innerHTML = '<img src="' + room.iconImg + '" style="width:100%;height:100%;object-fit:cover;" />';
  } else {
    iconPreview.textContent = room.icon || '💬';
  }

  var headInfo = document.createElement('div');
  headInfo.style.flex = '1';
  headInfo.innerHTML = '<div style="font-size:14px;font-weight:900;color:#0c4a6e;margin-bottom:2px;">تغيير صورة الغرفة</div>'
    + '<div style="font-size:11px;color:#0369a1;">' + escapeHtml(room.name) + '</div>';

  var closeBtn = document.createElement('button');
  closeBtn.style.cssText = 'width:28px;height:28px;border-radius:50%;background:rgba(255,255,255,0.7);border:none;color:#0369a1;font-size:12px;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;';
  closeBtn.innerHTML = '<i class="fas fa-times"></i>';
  closeBtn.onclick = function() { overlay.remove(); };

  head.appendChild(iconPreview);
  head.appendChild(headInfo);
  head.appendChild(closeBtn);

  var body = document.createElement('div');
  body.style.padding = '16px';

  var uploadArea = document.createElement('div');
  uploadArea.style.cssText = 'border:2px dashed #7dd3fc;border-radius:14px;padding:24px 16px;text-align:center;cursor:pointer;background:#f0f9ff;margin-bottom:14px;transition:all 0.2s;';
  uploadArea.innerHTML = '<div style="font-size:32px;margin-bottom:8px;">🖼️</div>'
    + '<div style="font-size:13px;font-weight:800;color:#0369a1;margin-bottom:4px;">اضغط لرفع صورة</div>'
    + '<div style="font-size:10px;color:#64748b;">PNG, JPG, GIF - حجم أقصى 2MB</div>';

  var fileInput = document.createElement('input');
  fileInput.type = 'file';
  fileInput.accept = 'image/*';
  fileInput.style.display = 'none';

  uploadArea.addEventListener('click', function() { fileInput.click(); });
  uploadArea.addEventListener('dragover', function(e) { e.preventDefault(); uploadArea.style.borderColor = '#0891b2'; uploadArea.style.background = '#e0f2fe'; });
  uploadArea.addEventListener('dragleave', function() { uploadArea.style.borderColor = '#7dd3fc'; uploadArea.style.background = '#f0f9ff'; });
  uploadArea.addEventListener('drop', function(e) {
    e.preventDefault();
    uploadArea.style.borderColor = '#7dd3fc';
    uploadArea.style.background = '#f0f9ff';
    var file = e.dataTransfer.files[0];
    if (file) handleRoomImageFile(file);
  });
  fileInput.addEventListener('change', function() { var file = this.files[0]; if (file) handleRoomImageFile(file); });

  function handleRoomImageFile(file) {
    if (!file.type.startsWith('image/')) { showChatNotifBanner('fa-exclamation', '#f97316', 'تنبيه', 'الملف المختار ليس صورة'); return; }
    if (file.size > 2 * 1024 * 1024) { showChatNotifBanner('fa-exclamation', '#f97316', 'تنبيه', 'حجم الصورة يجب أن يكون أقل من 2MB'); return; }
    var reader = new FileReader();
    reader.onload = function(e) {
      var dataUrl = e.target.result;
      iconPreview.innerHTML = '<img src="' + dataUrl + '" style="width:100%;height:100%;object-fit:cover;border-radius:14px;" />';
      uploadArea.innerHTML = '<img src="' + dataUrl + '" style="width:60px;height:60px;border-radius:12px;object-fit:cover;margin-bottom:8px;" />'
        + '<div style="font-size:12px;font-weight:700;color:#16a34a;">✅ ' + file.name + '</div>'
        + '<div style="font-size:10px;color:#64748b;margin-top:2px;">اضغط لتغيير الصورة</div>';
      uploadArea.style.borderColor = '#86efac';
      uploadArea.style.background = '#f0fdf4';
      fileInput._selectedDataUrl = dataUrl;
    };
    reader.readAsDataURL(file);
  }

  var removeRow = document.createElement('div');
  removeRow.style.cssText = 'margin-bottom:14px;';
  if (room.iconImg) {
    var removeImgBtn = document.createElement('button');
    removeImgBtn.style.cssText = 'width:100%;padding:9px;background:#fff1f2;border:1.5px solid #fecaca;border-radius:10px;font-size:12px;font-weight:700;color:#ef4444;cursor:pointer;font-family:Almarai,sans-serif;display:flex;align-items:center;justify-content:center;gap:6px;';
    removeImgBtn.innerHTML = '<i class="fas fa-trash-alt"></i> إزالة الصورة الحالية';
    removeImgBtn.addEventListener('click', function() {
      room.iconImg = null;
      iconPreview.innerHTML = '';
      iconPreview.textContent = room.icon || '💬';
      uploadArea.innerHTML = '<div style="font-size:32px;margin-bottom:8px;">🖼️</div>'
        + '<div style="font-size:13px;font-weight:800;color:#0369a1;margin-bottom:4px;">اضغط لرفع صورة</div>'
        + '<div style="font-size:10px;color:#64748b;">PNG, JPG, GIF - حجم أقصى 2MB</div>';
      uploadArea.style.borderColor = '#7dd3fc';
      uploadArea.style.background = '#f0f9ff';
      removeRow.style.display = 'none';
      renderRooms();
      saveRoomsToStorage();
      showChatNotifBanner('fa-trash', '#ef4444', 'تم الحذف', 'تم إزالة صورة الغرفة');
    });
    removeRow.appendChild(removeImgBtn);
  } else {
    removeRow.style.display = 'none';
  }

  var btnRow = document.createElement('div');
  btnRow.style.cssText = 'display:flex;gap:8px;';

  var saveBtn = document.createElement('button');
  saveBtn.style.cssText = 'flex:1;padding:12px;background:linear-gradient(135deg,#0891b2,#0369a1);color:white;border:none;border-radius:11px;font-size:13px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;display:flex;align-items:center;justify-content:center;gap:6px;';
  saveBtn.innerHTML = '<i class="fas fa-check"></i> حفظ الصورة';
  saveBtn.addEventListener('click', function() {
    var dataUrl = fileInput._selectedDataUrl;
    if (!dataUrl) { showChatNotifBanner('fa-exclamation', '#f97316', 'تنبيه', 'اختر صورة أولاً'); return; }
    room.iconImg = dataUrl;
    overlay.remove();
    renderRooms();
    saveRoomsToStorage();
    showChatNotifBanner('fa-image', '#0891b2', 'تم تغيير الصورة', room.name + ' 🖼️');
    setTimeout(function() { adminSwitchTab('rooms'); }, 200);
  });

  var cancelBtn = document.createElement('button');
  cancelBtn.style.cssText = 'padding:12px 16px;background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:11px;font-size:13px;font-weight:700;color:#64748b;cursor:pointer;font-family:Almarai,sans-serif;';
  cancelBtn.textContent = 'إلغاء';
  cancelBtn.addEventListener('click', function() { overlay.remove(); });

  btnRow.appendChild(saveBtn);
  btnRow.appendChild(cancelBtn);
  body.appendChild(uploadArea);
  body.appendChild(fileInput);
  body.appendChild(removeRow);
  body.appendChild(btnRow);
  box.appendChild(head);
  box.appendChild(body);
  overlay.appendChild(box);
  document.body.appendChild(overlay);
  overlay.addEventListener('click', function(e) { if (e.target === overlay) overlay.remove(); });
}
window.adminChangeRoomIcon = adminChangeRoomIcon;

// ===== تغيير اسم الغرفة =====
function adminChangeRoomName(roomId) {
  var room = ROOMS.find(function(r) { return r.id === roomId; });
  if (!room) return;

  var old = document.getElementById('admin-room-name-overlay');
  if (old) old.remove();

  var overlay = document.createElement('div');
  overlay.id = 'admin-room-name-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:999999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.55);padding:16px;';

  var box = document.createElement('div');
  box.style.cssText = 'background:white;border-radius:18px;overflow:hidden;width:100%;max-width:300px;box-shadow:0 16px 48px rgba(0,0,0,0.25);';

  var head = document.createElement('div');
  head.style.cssText = 'background:linear-gradient(135deg,#dcfce7,#bbf7d0);padding:16px;display:flex;align-items:center;gap:12px;';
  head.innerHTML = '<div style="width:44px;height:44px;border-radius:12px;background:white;display:flex;align-items:center;justify-content:center;font-size:22px;border:2px solid #86efac;">' + (room.icon || '💬') + '</div>'
    + '<div style="flex:1;"><div style="font-size:14px;font-weight:900;color:#14532d;margin-bottom:2px;">تغيير اسم الغرفة</div><div style="font-size:11px;color:#16a34a;">' + escapeHtml(room.name) + '</div></div>'
    + '<button onclick="document.getElementById(\'admin-room-name-overlay\').remove()" style="width:28px;height:28px;border-radius:50%;background:rgba(255,255,255,0.7);border:none;color:#16a34a;font-size:12px;cursor:pointer;display:flex;align-items:center;justify-content:center;"><i class="fas fa-times"></i></button>';

  var body = document.createElement('div');
  body.style.padding = '16px';

  var nameLabel = document.createElement('label');
  nameLabel.style.cssText = 'display:block;font-size:12px;font-weight:700;color:#475569;margin-bottom:8px;';
  nameLabel.textContent = 'الاسم الجديد للغرفة';

  var nameInput = document.createElement('input');
  nameInput.type = 'text';
  nameInput.value = room.name;
  nameInput.maxLength = 30;
  nameInput.placeholder = 'اسم الغرفة...';
  nameInput.style.cssText = 'width:100%;padding:12px 14px;border:2px solid #e2e8f0;border-radius:12px;font-family:Almarai,sans-serif;font-size:14px;color:#1e293b;outline:none;background:#f8fafc;box-sizing:border-box;margin-bottom:14px;transition:border-color 0.2s;';
  nameInput.addEventListener('focus', function() { this.style.borderColor = '#16a34a'; this.style.background = '#fff'; });
  nameInput.addEventListener('blur', function() { this.style.borderColor = '#e2e8f0'; this.style.background = '#f8fafc'; });

  var btnRow = document.createElement('div');
  btnRow.style.cssText = 'display:flex;gap:8px;';

  var saveBtn = document.createElement('button');
  saveBtn.style.cssText = 'flex:1;padding:12px;background:linear-gradient(135deg,#16a34a,#15803d);color:white;border:none;border-radius:11px;font-size:13px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;display:flex;align-items:center;justify-content:center;gap:6px;';
  saveBtn.innerHTML = '<i class="fas fa-check"></i> حفظ الاسم';
  saveBtn.addEventListener('click', function() {
    var newName = nameInput.value.trim();
    if (!newName) { showChatNotifBanner('fa-exclamation', '#f97316', 'تنبيه', 'أدخل اسم الغرفة أولاً'); return; }
    var oldName = room.name;
    room.name = newName;
    overlay.remove();
    renderRooms();
    saveRoomsToStorage();
    showChatNotifBanner('fa-pen', '#16a34a', 'تم تغيير الاسم', oldName + ' ← ' + newName);
    setTimeout(function() { adminSwitchTab('rooms'); }, 200);
  });

  var cancelBtn = document.createElement('button');
  cancelBtn.style.cssText = 'padding:12px 16px;background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:11px;font-size:13px;font-weight:700;color:#64748b;cursor:pointer;font-family:Almarai,sans-serif;';
  cancelBtn.textContent = 'إلغاء';
  cancelBtn.addEventListener('click', function() { overlay.remove(); });

  btnRow.appendChild(saveBtn);
  btnRow.appendChild(cancelBtn);
  body.appendChild(nameLabel);
  body.appendChild(nameInput);
  body.appendChild(btnRow);
  box.appendChild(head);
  box.appendChild(body);
  overlay.appendChild(box);
  document.body.appendChild(overlay);
  overlay.addEventListener('click', function(e) { if (e.target === overlay) overlay.remove(); });
  setTimeout(function() { nameInput.focus(); nameInput.select(); }, 100);
}
window.adminChangeRoomName = adminChangeRoomName;

function adminEditRoom(roomId) { adminChangeRoomIcon(roomId); }
window.adminEditRoom = adminEditRoom;

function adminSwitchRoom(roomId) {
  // المالك والسوبر يدخلان بدون رمز
  currentRoom = roomId;
  renderMessages();
  renderRooms();
  closeAdminPanel();
  var room = ROOMS.find(function(r){ return r.id === roomId; }) || {};
  showChatNotifBanner('fa-door-open', '#475569', 'تم الانتقال', 'انتقلت إلى ' + room.name);
}
window.adminSwitchRoom = adminSwitchRoom;

// ===== التحقق من الرمز السري عند الدخول =====
function checkRoomCodeAndEnter(roomId, onSuccess) {
  var room = ROOMS.find(function(r) { return r.id === roomId; });
  if (!room) return;

  // المالك والسوبر يدخلان بدون رمز
  if (currentUser && _isOwnerOrSuper(currentUser)) {
    onSuccess();
    return;
  }

  if (!room.roomCode) {
    onSuccess();
    return;
  }

  var old = document.getElementById('room-code-prompt-overlay');
  if (old) old.remove();

  var overlay = document.createElement('div');
  overlay.id = 'room-code-prompt-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.6);padding:16px;';

  var box = document.createElement('div');
  box.style.cssText = 'background:white;border-radius:20px;overflow:hidden;width:100%;max-width:300px;box-shadow:0 20px 60px rgba(0,0,0,0.3);';

  var head = document.createElement('div');
  head.style.cssText = 'background:linear-gradient(135deg,#1e293b,#0f172a);padding:22px 20px 18px;text-align:center;';
  head.innerHTML =
    '<div style="font-size:48px;margin-bottom:10px;">🔐</div>'
    + '<div style="font-size:16px;font-weight:800;color:white;margin-bottom:4px;">' + escapeHtml(room.name) + '</div>'
    + '<div style="font-size:12px;color:rgba(255,255,255,0.55);">هذه الغرفة محمية برمز سري</div>';

  var body = document.createElement('div');
  body.style.cssText = 'padding:20px;';

  var label = document.createElement('div');
  label.style.cssText = 'font-size:13px;font-weight:700;color:#475569;margin-bottom:10px;text-align:center;';
  label.textContent = 'أدخل الرمز للدخول:';

  var codeInput = document.createElement('input');
  codeInput.type = 'text';
  codeInput.placeholder = 'الرمز السري...';
  codeInput.maxLength = 20;
  codeInput.style.cssText = 'width:100%;padding:14px;border:2px solid #e2e8f0;border-radius:13px;font-family:Almarai,sans-serif;font-size:18px;color:#1e293b;outline:none;background:#f8fafc;box-sizing:border-box;margin-bottom:6px;text-align:center;transition:border-color 0.2s;';
  codeInput.addEventListener('focus', function() { this.style.borderColor = '#f59e0b'; this.style.background = '#fff'; });
  codeInput.addEventListener('blur', function() { this.style.borderColor = '#e2e8f0'; this.style.background = '#f8fafc'; });

  var errEl = document.createElement('div');
  errEl.style.cssText = 'font-size:12px;font-weight:700;color:#ef4444;text-align:center;margin-bottom:12px;min-height:18px;';

  var enterBtn = document.createElement('button');
  enterBtn.style.cssText = 'width:100%;padding:14px;background:linear-gradient(135deg,#f59e0b,#d97706);color:white;border:none;border-radius:13px;font-size:15px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;display:flex;align-items:center;justify-content:center;gap:8px;margin-bottom:8px;';
  enterBtn.innerHTML = '<i class="fas fa-door-open"></i> دخول';

  var cancelBtn = document.createElement('button');
  cancelBtn.style.cssText = 'width:100%;padding:11px;background:transparent;border:1.5px solid #e2e8f0;border-radius:12px;font-size:13px;font-weight:700;color:#64748b;cursor:pointer;font-family:Almarai,sans-serif;';
  cancelBtn.textContent = 'إلغاء';

  function tryEnter() {
    var entered = codeInput.value.trim();
    if (!entered) { errEl.textContent = 'أدخل الرمز أولاً!'; codeInput.style.borderColor = '#ef4444'; return; }
    if (entered === room.roomCode) {
      overlay.remove();
      onSuccess();
    } else {
      errEl.textContent = '⚠️ الرمز غير صحيح!';
      codeInput.style.borderColor = '#ef4444';
      codeInput.value = '';
    }
  }

  enterBtn.addEventListener('click', tryEnter);
  cancelBtn.addEventListener('click', function() { overlay.remove(); });
  codeInput.addEventListener('keydown', function(e) { if (e.key === 'Enter') tryEnter(); });

  body.appendChild(label);
  body.appendChild(codeInput);
  body.appendChild(errEl);
  body.appendChild(enterBtn);
  body.appendChild(cancelBtn);
  box.appendChild(head);
  box.appendChild(body);
  overlay.appendChild(box);
  document.body.appendChild(overlay);
  overlay.addEventListener('click', function(e) { if (e.target === overlay) overlay.remove(); });
  setTimeout(function() { codeInput.focus(); }, 100);

  if (!document.getElementById('shake-style')) {
    var shakeStyle = document.createElement('style');
    shakeStyle.id = 'shake-style';
    shakeStyle.textContent = '@keyframes shake { 0%,100% { transform: translateX(0); } 25% { transform: translateX(-8px); } 75% { transform: translateX(8px); } }';
    document.head.appendChild(shakeStyle);
  }
}
window.checkRoomCodeAndEnter = checkRoomCodeAndEnter;

function adminClearRoomMessages(roomId) {
  var room = ROOMS.find(function(r) { return r.id === roomId; });
  var roomName = room ? room.name : 'الغرفة';
  _adminConfirmDialog({
    id: 'admin-clear-room-confirm',
    emoji: '🧹',
    title: 'مسح رسائل الغرفة',
    subtitle: (room ? (room.icon + ' ') : '') + roomName,
    warning: '⚠️ سيتم مسح جميع رسائل هذه الغرفة<br>لا يمكن التراجع عن هذا الإجراء',
    confirmText: 'مسح الرسائل',
    confirmColor: 'linear-gradient(135deg,#8b5cf6,#7c3aed)',
    onConfirm: function() {
      messages[roomId] = [];
      if (currentRoom === roomId) renderMessages();
      renderRooms();
      showChatNotifBanner('fa-trash', '#475569', 'تم المسح', 'تم مسح رسائل الغرفة');
      setTimeout(function() { adminSwitchTab('rooms'); }, 200);
    }
  });
}
window.adminClearRoomMessages = adminClearRoomMessages;

function adminDeleteRoom(roomId) {
  var room = ROOMS.find(function(r) { return r.id === roomId; });
  if (!room) return;

  _adminConfirmDialog({
    id: 'admin-delete-room-confirm',
    emoji: '🗑️',
    title: 'حذف الغرفة',
    subtitle: room.icon + ' ' + room.name,
    warning: '⚠️ سيتم حذف الغرفة ورسائلها نهائياً<br>لا يمكن التراجع عن هذا الإجراء',
    confirmText: 'حذف نهائياً',
    confirmColor: 'linear-gradient(135deg,#ef4444,#dc2626)',
    onConfirm: function() {
      var idx = ROOMS.findIndex(function(r) { return r.id === roomId; });
      if (idx !== -1) ROOMS.splice(idx, 1);
      delete messages[roomId];
      if (currentRoom === roomId && ROOMS.length > 0) { currentRoom = ROOMS[0].id; renderMessages(); }
      renderRooms();
      saveRoomsToStorage();
      showChatNotifBanner('fa-times-circle', '#ef4444', 'تم الحذف', 'تم حذف غرفة: ' + room.name);
      setTimeout(function() { adminSwitchTab('rooms'); }, 200);
    }
  });
}
window.adminDeleteRoom = adminDeleteRoom;

function adminAddRoom() {
  var old = document.getElementById('admin-add-room-overlay');
  if (old) old.remove();

  var overlay = document.createElement('div');
  overlay.id = 'admin-add-room-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:999999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.6);padding:16px;';

  var box = document.createElement('div');
  box.style.cssText = 'background:white;border-radius:20px;overflow:hidden;width:100%;max-width:340px;box-shadow:0 20px 60px rgba(0,0,0,0.3);';

  var head = document.createElement('div');
  head.style.cssText = 'background:linear-gradient(135deg,#1e293b,#0f172a);padding:20px;display:flex;align-items:center;gap:12px;';
  head.innerHTML = '<div style="width:48px;height:48px;border-radius:14px;background:rgba(255,255,255,0.1);display:flex;align-items:center;justify-content:center;font-size:24px;">🏠</div>'
    + '<div style="flex:1;"><div style="font-size:16px;font-weight:900;color:white;margin-bottom:3px;">إضافة غرفة جديدة</div>'
    + '<div style="font-size:11px;color:rgba(255,255,255,0.5);">أنشئ غرفة دردشة جديدة</div></div>'
    + '<button id="add-room-close" style="width:32px;height:32px;border-radius:50%;background:rgba(255,255,255,0.1);border:none;color:rgba(255,255,255,0.7);font-size:14px;cursor:pointer;display:flex;align-items:center;justify-content:center;"><i class="fas fa-times"></i></button>';

  var body = document.createElement('div');
  body.style.cssText = 'padding:20px;display:flex;flex-direction:column;gap:14px;';

  var iconRow = document.createElement('div');
  iconRow.innerHTML = '<label style="display:block;font-size:12px;font-weight:700;color:#475569;margin-bottom:8px;">أيقونة الغرفة</label>';
  var iconGrid = document.createElement('div');
  iconGrid.style.cssText = 'display:grid;grid-template-columns:repeat(8,1fr);gap:6px;';
  var icons = ['💬','🎮','🎵','🌍','🔥','💎','⚽','🎭','📚','🌙','☀️','🎨','🏆','💡','🎤','🌸','🦁','🐉','🎯','🎪','🌊','❤️','⭐','🎲','🏠','🎸','🌺','🦋','🎉','🏅','💫','🌈'];
  var selectedIcon = '💬';
  icons.forEach(function(ic) {
    var btn = document.createElement('button');
    btn.textContent = ic;
    btn.style.cssText = 'width:100%;aspect-ratio:1;border-radius:10px;border:2px solid #e2e8f0;background:#f8fafc;font-size:18px;cursor:pointer;transition:all 0.15s;display:flex;align-items:center;justify-content:center;';
    btn.addEventListener('click', function() {
      selectedIcon = ic;
      iconGrid.querySelectorAll('button').forEach(function(b) { b.style.borderColor='#e2e8f0'; b.style.background='#f8fafc'; b.style.transform='scale(1)'; });
      btn.style.borderColor='#3b82f6'; btn.style.background='#eff6ff'; btn.style.transform='scale(1.15)';
    });
    if (ic === '💬') { btn.style.borderColor='#3b82f6'; btn.style.background='#eff6ff'; }
    iconGrid.appendChild(btn);
  });
  iconRow.appendChild(iconGrid);

  var nameRow = document.createElement('div');
  nameRow.innerHTML = '<label style="display:block;font-size:12px;font-weight:700;color:#475569;margin-bottom:8px;">اسم الغرفة <span style="color:#ef4444;">*</span></label>';
  var nameInput = document.createElement('input');
  nameInput.type = 'text'; nameInput.maxLength = 30; nameInput.placeholder = 'مثال: غرفة الترفيه...';
  nameInput.style.cssText = 'width:100%;padding:12px 14px;border:2px solid #e2e8f0;border-radius:12px;font-family:Almarai,sans-serif;font-size:14px;color:#1e293b;outline:none;background:#f8fafc;box-sizing:border-box;transition:border-color 0.2s;';
  nameInput.addEventListener('focus', function() { this.style.borderColor='#3b82f6'; this.style.background='#fff'; });
  nameInput.addEventListener('blur', function() { this.style.borderColor='#e2e8f0'; this.style.background='#f8fafc'; });
  nameRow.appendChild(nameInput);

  var descRow = document.createElement('div');
  descRow.innerHTML = '<label style="display:block;font-size:12px;font-weight:700;color:#475569;margin-bottom:8px;">وصف الغرفة</label>';
  var descInput = document.createElement('input');
  descInput.type = 'text'; descInput.maxLength = 60; descInput.placeholder = 'وصف مختصر للغرفة...';
  descInput.style.cssText = 'width:100%;padding:12px 14px;border:2px solid #e2e8f0;border-radius:12px;font-family:Almarai,sans-serif;font-size:14px;color:#1e293b;outline:none;background:#f8fafc;box-sizing:border-box;transition:border-color 0.2s;';
  descInput.addEventListener('focus', function() { this.style.borderColor='#3b82f6'; this.style.background='#fff'; });
  descInput.addEventListener('blur', function() { this.style.borderColor='#e2e8f0'; this.style.background='#f8fafc'; });
  descRow.appendChild(descInput);

  var errEl = document.createElement('div');
  errEl.style.cssText = 'font-size:12px;font-weight:700;color:#ef4444;text-align:center;min-height:18px;display:none;';

  var btnRow = document.createElement('div');
  btnRow.style.cssText = 'display:flex;gap:8px;';

  var createBtn = document.createElement('button');
  createBtn.style.cssText = 'flex:1;padding:13px;background:linear-gradient(135deg,#1e293b,#334155);color:white;border:none;border-radius:12px;font-size:14px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;display:flex;align-items:center;justify-content:center;gap:8px;transition:opacity 0.2s;';
  createBtn.innerHTML = '<i class="fas fa-plus-circle"></i> إنشاء الغرفة';
  createBtn.addEventListener('mouseenter', function() { this.style.opacity='0.88'; });
  createBtn.addEventListener('mouseleave', function() { this.style.opacity='1'; });

  var cancelBtn = document.createElement('button');
  cancelBtn.style.cssText = 'padding:13px 16px;background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:12px;font-size:13px;font-weight:700;color:#64748b;cursor:pointer;font-family:Almarai,sans-serif;';
  cancelBtn.textContent = 'إلغاء';

  createBtn.addEventListener('click', function() {
    var name = nameInput.value.trim();
    if (!name) { errEl.textContent='⚠️ يجب إدخال اسم الغرفة!'; errEl.style.display='block'; nameInput.style.borderColor='#ef4444'; nameInput.focus(); return; }
    var desc = descInput.value.trim() || 'غرفة دردشة';
    var id = 'room_' + Date.now();
    ROOMS.push({ id: id, icon: selectedIcon, name: name, description: desc });
    messages[id] = [];
    renderRooms();
    saveRoomsToStorage();
    overlay.remove();
    showChatNotifBanner('fa-plus-circle', '#22c55e', 'تمت الإضافة', 'تم إنشاء غرفة: ' + name + ' ' + selectedIcon);
    setTimeout(function() { adminSwitchTab('rooms'); }, 200);
  });
  cancelBtn.addEventListener('click', function() { overlay.remove(); });

  btnRow.appendChild(createBtn); btnRow.appendChild(cancelBtn);
  body.appendChild(iconRow); body.appendChild(nameRow); body.appendChild(descRow);
  body.appendChild(errEl); body.appendChild(btnRow);
  box.appendChild(head); box.appendChild(body);
  overlay.appendChild(box); document.body.appendChild(overlay);
  overlay.addEventListener('click', function(e) { if (e.target === overlay) overlay.remove(); });
  setTimeout(function() {
    var closeBtn = document.getElementById('add-room-close');
    if (closeBtn) closeBtn.addEventListener('click', function() { overlay.remove(); });
    nameInput.focus();
  }, 50);
}
window.adminAddRoom = adminAddRoom;

// ===== إجراءات الإعدادات =====
function adminShowAnnouncement() {
  closeAdminPanel();
  setTimeout(function() {
    var old = document.getElementById('admin-announcement-overlay');
    if (old) old.remove();
    var overlay = document.createElement('div');
    overlay.id = 'admin-announcement-overlay';
    overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.55);padding:16px;';
    var box = document.createElement('div');
    box.style.cssText = 'background:white;border-radius:18px;overflow:hidden;width:100%;max-width:380px;box-shadow:0 16px 48px rgba(0,0,0,0.25);';
    box.innerHTML = '<div style="background:linear-gradient(135deg,#fef9ee,#fef3c7);padding:16px;text-align:center;">'
      + '<div style="font-size:28px;margin-bottom:4px;">📢</div>'
      + '<div style="font-size:15px;font-weight:800;color:#1e293b;">إرسال إعلان عام</div>'
      + '</div>'
      + '<div style="padding:16px;">'
      + '<textarea id="admin-ann-input" placeholder="اكتب نص الإعلان..." style="width:100%;min-height:100px;padding:12px;border:1.5px solid #e2e8f0;border-radius:12px;font-family:Almarai,sans-serif;font-size:14px;color:#1e293b;resize:none;outline:none;box-sizing:border-box;background:#f8fafc;margin-bottom:12px;"></textarea>'
      + '<button onclick="adminSendAnnouncement()" style="width:100%;padding:13px;background:linear-gradient(135deg,#ef4444,#dc2626);color:white;border:none;border-radius:12px;font-size:14px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;margin-bottom:8px;"><i class="fas fa-paper-plane"></i> إرسال الإعلان</button>'
      + '<button onclick="document.getElementById(\'admin-announcement-overlay\').remove()" style="width:100%;padding:11px;background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:12px;font-size:13px;font-weight:700;color:#64748b;cursor:pointer;font-family:Almarai,sans-serif;">إلغاء</button>'
      + '</div>';
    overlay.appendChild(box);
    document.body.appendChild(overlay);
    overlay.addEventListener('click', function(e) { if (e.target === overlay) overlay.remove(); });
    setTimeout(function() { var t = document.getElementById('admin-ann-input'); if (t) t.focus(); }, 100);
  }, 300);
}
window.adminShowAnnouncement = adminShowAnnouncement;

function adminSendAnnouncement() {
  var input = document.getElementById('admin-ann-input') || document.getElementById('admin-announcement-text');
  if (!input) return;
  var text = input.value.trim();
  if (!text) { showChatNotifBanner('fa-exclamation', '#f97316', 'تنبيه', 'أدخل نص الإعلان أولاً'); return; }
  addSystemMessage('📢 إعلان رسمي: ' + text);
  addAnnouncementNotification(text);
  input.value = '';
  var overlay = document.getElementById('admin-announcement-overlay');
  if (overlay) overlay.remove();
  showChatNotifBanner('fa-bullhorn', '#22c55e', 'تم الإرسال', 'تم نشر الإعلان في الشات ✅');
}
window.adminSendAnnouncement = adminSendAnnouncement;

function adminClearChat() {
  var roomName = (ROOMS.find(function(r){ return r.id === currentRoom; }) || {}).name || 'الغرفة';
  _adminConfirmDialog({
    id: 'admin-clear-chat-confirm',
    emoji: '🧹',
    title: 'مسح رسائل الغرفة',
    subtitle: roomName,
    warning: '⚠️ سيتم مسح جميع رسائل هذه الغرفة<br>لا يمكن التراجع عن هذا الإجراء',
    confirmText: 'مسح الرسائل',
    confirmColor: 'linear-gradient(135deg,#8b5cf6,#7c3aed)',
    onConfirm: function() {
      messages[currentRoom] = [];
      renderMessages();
      showChatNotifBanner('fa-broom', '#8b5cf6', 'تم المسح', 'تم مسح رسائل ' + roomName);
    }
  });
}
window.adminClearChat = adminClearChat;

function adminClearAllChats() {
  _adminConfirmDialog({
    id: 'admin-clear-all-confirm',
    emoji: '🗑️',
    title: 'مسح رسائل كل الغرف',
    subtitle: ROOMS.length + ' غرفة',
    warning: '⚠️ سيتم مسح رسائل جميع الغرف نهائياً<br>لا يمكن التراجع عن هذا الإجراء',
    confirmText: 'مسح الكل',
    confirmColor: 'linear-gradient(135deg,#ef4444,#dc2626)',
    onConfirm: function() {
      Object.keys(messages).forEach(function(k) { messages[k] = []; });
      renderMessages();
      showChatNotifBanner('fa-trash-alt', '#dc2626', 'تم المسح الكامل', 'تم مسح رسائل جميع الغرف');
    }
  });
}
window.adminClearAllChats = adminClearAllChats;

function adminToggleRoomLock() {
  showChatNotifBanner('fa-lock', '#f97316', 'قفل الغرفة', 'هذه الميزة ستتوفر قريباً 🔒');
}
window.adminToggleRoomLock = adminToggleRoomLock;

// ===== دالة مساعدة: إضافة رسالة نظام =====
function addSystemMessage(text) {
  var msg = {
    id: 'sys_' + Date.now(),
    authorId: 'sys',
    author: 'النظام',
    text: text,
    time: Date.now(),
    isSystem: true
  };
  if (!messages[currentRoom]) messages[currentRoom] = [];
  messages[currentRoom].push(msg);
  appendMessage(msg);
}
window.addSystemMessage = addSystemMessage;

// ===== دالة تأكيد داخلية مشتركة =====
function _adminConfirmDialog(opts) {
  var old = document.getElementById(opts.id);
  if (old) old.remove();

  var overlay = document.createElement('div');
  overlay.id = opts.id;
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:9999999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.6);padding:20px;';

  var box = document.createElement('div');
  box.style.cssText = 'background:white;border-radius:18px;overflow:hidden;width:100%;max-width:280px;box-shadow:0 20px 60px rgba(0,0,0,0.3);';

  var head = document.createElement('div');
  head.style.cssText = 'background:linear-gradient(135deg,#fef2f2,#fee2e2);padding:18px 16px;text-align:center;';
  head.innerHTML = '<div style="font-size:34px;margin-bottom:6px;">' + opts.emoji + '</div>'
    + '<div style="font-size:14px;font-weight:800;color:#991b1b;margin-bottom:3px;">' + opts.title + '</div>'
    + '<div style="font-size:12px;color:#b91c1c;font-weight:700;">' + opts.subtitle + '</div>';

  var body = document.createElement('div');
  body.style.cssText = 'padding:14px 16px;';

  var warn = document.createElement('div');
  warn.style.cssText = 'background:#fef9c3;border:1px solid #fde68a;border-radius:10px;padding:10px 12px;margin-bottom:14px;font-size:11px;color:#92400e;font-weight:700;line-height:1.7;text-align:center;';
  warn.innerHTML = opts.warning;

  var btnRow = document.createElement('div');
  btnRow.style.cssText = 'display:flex;gap:8px;';

  var confirmBtn = document.createElement('button');
  confirmBtn.style.cssText = 'flex:1;padding:11px;background:' + opts.confirmColor + ';color:white;border:none;border-radius:10px;font-size:13px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;';
  confirmBtn.textContent = opts.confirmText;
  confirmBtn.addEventListener('click', function() { overlay.remove(); opts.onConfirm(); });

  var cancelBtn = document.createElement('button');
  cancelBtn.style.cssText = 'padding:11px 14px;background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:10px;font-size:13px;font-weight:700;color:#64748b;cursor:pointer;font-family:Almarai,sans-serif;';
  cancelBtn.textContent = 'إلغاء';
  cancelBtn.addEventListener('click', function() { overlay.remove(); });

  btnRow.appendChild(confirmBtn); btnRow.appendChild(cancelBtn);
  body.appendChild(warn); body.appendChild(btnRow);
  box.appendChild(head); box.appendChild(body);
  overlay.appendChild(box);
  document.body.appendChild(overlay);
  overlay.addEventListener('click', function(e) { if (e.target === overlay) overlay.remove(); });
}

// ===== CSS للأنيميشن =====
(function injectAdminCSS() {
  if (document.getElementById('admin-panel-css')) return;
  var style = document.createElement('style');
  style.id = 'admin-panel-css';
  style.textContent = [
    '@keyframes slideInRight { from { transform: translateX(100%); opacity: 0; } to { transform: translateX(0); opacity: 1; } }',
    '@keyframes slideOutRight { from { transform: translateX(0); opacity: 1; } to { transform: translateX(100%); opacity: 0; } }',
    '#admin-tab-content::-webkit-scrollbar { width: 4px; }',
    '#admin-tab-content::-webkit-scrollbar-track { background: #f1f5f9; }',
    '#admin-tab-content::-webkit-scrollbar-thumb { background: #cbd5e1; border-radius: 4px; }',
  ].join('\n');
  document.head.appendChild(style);
})();

// ===== منع الأدمن من دخول الغرف المقفلة بدون رمز (المالك والسوبر فقط) =====
function checkRoomCodeAndEnterAdmin(roomId, onSuccess) {
  var room = ROOMS.find(function(r) { return r.id === roomId; });
  if (!room) return;
  // المالك والسوبر يدخلان بدون رمز
  if (currentUser && _isOwnerOrSuper(currentUser)) {
    onSuccess();
    return;
  }
  // الأدمن يحتاج رمز كالأعضاء العاديين
  checkRoomCodeAndEnter(roomId, onSuccess);
}
window.checkRoomCodeAndEnterAdmin = checkRoomCodeAndEnterAdmin;

// ===== تبديل وضع الدخول الخفي (المالك فقط) =====
function toggleGhostMode() {
  if (!currentUser || !_isOwner(currentUser)) {
    showChatNotifBanner('fa-ban', '#ef4444', 'غير مسموح', 'الدخول الخفي للمالك فقط 👑');
    return;
  }
  var isGhost = currentUser.isGhost;
  if (isGhost) {
    currentUser.isGhost = false;
    var existingM = members.find(function(m) { return m.id === currentUser.id; });
    if (!existingM) {
      members.push({ id: currentUser.id, name: currentUser.name, role: currentUser.role || 'مالك', status: 'online', color: currentUser.color, gender: currentUser.gender || 'nosex', avatarUrl: currentUser.avatarUrl || null, nameColor: currentUser.nameColor || null, nameFont: currentUser.nameFont || '', nameSparkle: currentUser.nameSparkle || 'none', xp: currentUser.xp || 0, gold: currentUser.gold || 0, isOwner: true });
    } else {
      existingM.status = 'online';
    }
    safeStorage.setItem('fakhr_user', JSON.stringify(currentUser)).catch(function() {});
    renderMembers();
    showChatNotifBanner('fa-eye', '#22c55e', 'تم إيقاف الوضع الخفي', 'أنت الآن مرئي للجميع 👁️');
  } else {
    currentUser.isGhost = true;
    var existingM2 = members.find(function(m) { return m.id === currentUser.id; });
    if (existingM2) existingM2.status = 'ghost';
    safeStorage.setItem('fakhr_user', JSON.stringify(currentUser)).catch(function() {});
    renderMembers();
    showChatNotifBanner('fa-ghost', '#7c3aed', 'تم تفعيل الوضع الخفي', 'أنت الآن غير مرئي 👻');
  }
  updateGhostBtn();
}
window.toggleGhostMode = toggleGhostMode;

function updateGhostBtn() {
  var btn = document.getElementById('menu-ghost-btn');
  // الزر يظهر فقط للمالك
  if (!btn || !currentUser || !_isOwner(currentUser)) {
    if (btn) btn.style.display = 'none';
    return;
  }
  var isGhost = currentUser.isGhost;
  btn.innerHTML = isGhost
    ? '<i class="fas fa-eye" style="color:#22c55e;"></i><span style="color:#22c55e;font-weight:800;">إيقاف الوضع الخفي</span>'
    : '<i class="fas fa-ghost" style="color:#7c3aed;"></i><span style="color:#7c3aed;font-weight:800;">دخول خفي 👻</span>';
  btn.style.background = isGhost ? 'linear-gradient(135deg,rgba(34,197,94,0.08),rgba(22,163,74,0.05))' : 'linear-gradient(135deg,rgba(124,58,237,0.08),rgba(109,40,217,0.05))';
  btn.style.border = isGhost ? '1px solid rgba(34,197,94,0.2)' : '1px solid rgba(124,58,237,0.2)';
  btn.style.display = 'flex';
}
window.updateGhostBtn = updateGhostBtn;

(function patchGhostModeOnReload() {
  var _origInitChat = window.initChat;
  window.initChat = function() {
    _origInitChat.apply(this, arguments);
    if (window.currentUser && window.currentUser.isGhost) {
      var existingM = members.find(function(m) { return m.id === window.currentUser.id; });
      if (existingM) existingM.status = 'ghost';
      renderMembers();
    }
  };
})();

// ===== قوائم العقوبات =====
var kickedUsers    = window.kickedUsers    || [];
var bannedUsers    = window.bannedUsers    || [];
var graveyardUsers = window.graveyardUsers || [];
var mutedUsers     = window.mutedUsers     || [];
window.kickedUsers    = kickedUsers;
window.bannedUsers    = bannedUsers;
window.graveyardUsers = graveyardUsers;
window.mutedUsers     = mutedUsers;

function savePunishmentsToStorage() {
  safeStorage.setItem('fakhr_kicked',    JSON.stringify(kickedUsers)).catch(function(){});
  safeStorage.setItem('fakhr_banned',    JSON.stringify(bannedUsers)).catch(function(){});
  safeStorage.setItem('fakhr_graveyard', JSON.stringify(graveyardUsers)).catch(function(){});
  safeStorage.setItem('fakhr_muted',     JSON.stringify(mutedUsers)).catch(function(){});
}
window.savePunishmentsToStorage = savePunishmentsToStorage;

function loadPunishmentsFromStorage() {
  if (typeof safeStorage === 'undefined') return;
  safeStorage.getItem('fakhr_kicked').then(function(r){
    if(r) try{ var d=JSON.parse(r); kickedUsers.length=0; d.forEach(function(x){kickedUsers.push(x);}); }catch(e){}
  }).catch(function(){});
  safeStorage.getItem('fakhr_banned').then(function(r){
    if(r) try{ var d=JSON.parse(r); bannedUsers.length=0; d.forEach(function(x){bannedUsers.push(x);}); }catch(e){}
  }).catch(function(){});
  safeStorage.getItem('fakhr_graveyard').then(function(r){
    if(r) try{ var d=JSON.parse(r); graveyardUsers.length=0; d.forEach(function(x){graveyardUsers.push(x);}); }catch(e){}
  }).catch(function(){});
  safeStorage.getItem('fakhr_muted').then(function(r){
    if(r) try{ var d=JSON.parse(r); mutedUsers.length=0; d.forEach(function(x){mutedUsers.push(x);}); }catch(e){}
  }).catch(function(){});
}
window.loadPunishmentsFromStorage = loadPunishmentsFromStorage;

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', loadPunishmentsFromStorage);
} else {
  loadPunishmentsFromStorage();
}

// ===== تبويب العقوبات =====
function _buildPunishTab() {
  var activeSection = window._punishActiveSection || 'kicked';
  var html = '';
  html += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:6px;margin-bottom:14px;">';
  html += _punishSectionBtn('kicked',    'fa-door-open',        'المطرودين',  '#f97316', activeSection === 'kicked');
  html += _punishSectionBtn('banned',    'fa-ban',              'المحظورين',  '#ef4444', activeSection === 'banned');
  html += _punishSectionBtn('muted',     'fa-microphone-slash', 'المكتومين',  '#8b5cf6', activeSection === 'muted');
  html += _punishSectionBtn('graveyard', 'fa-skull',            'المقبرة',    '#64748b', activeSection === 'graveyard');
  html += '</div>';
  if (activeSection === 'kicked')    html += _renderPunishList(kickedUsers,    'kicked');
  if (activeSection === 'banned')    html += _renderPunishList(bannedUsers,    'banned');
  if (activeSection === 'muted')     html += _renderPunishList(mutedUsers,     'muted');
  if (activeSection === 'graveyard') html += _renderPunishList(graveyardUsers, 'graveyard');
  return html;
}

function _punishSectionBtn(id, icon, label, color, active) {
  var bg     = active ? color + '18' : 'white';
  var border = active ? color : '#e2e8f0';
  var tc     = active ? color : '#64748b';
  return '<button onclick="window._punishActiveSection=\'' + id + '\';adminSwitchTab(\'punish\')" style="'
    + 'padding:10px 6px;border:1.5px solid ' + border + ';border-radius:11px;background:' + bg + ';'
    + 'cursor:pointer;font-family:Almarai,sans-serif;font-size:11px;font-weight:800;color:' + tc + ';'
    + 'display:flex;flex-direction:column;align-items:center;gap:4px;transition:all 0.2s;width:100%;">'
    + '<i class="fas ' + icon + '" style="font-size:16px;"></i>'
    + '<span>' + label + '</span>'
    + '</button>';
}

function _renderPunishList(list, type) {
  var cfgMap = {
    kicked:    { title: 'المطرودين',  icon: '🚪', color: '#f97316', emptyMsg: 'لا يوجد مطرودون',  emptyIcon: '🚪' },
    banned:    { title: 'المحظورين',  icon: '🚫', color: '#ef4444', emptyMsg: 'لا يوجد محظورون',  emptyIcon: '🚫' },
    muted:     { title: 'المكتومين',  icon: '🔇', color: '#8b5cf6', emptyMsg: 'لا يوجد مكتومون',  emptyIcon: '🔇' },
    graveyard: { title: 'المقبرة',    icon: '⚰️', color: '#64748b', emptyMsg: 'المقبرة فارغة',    emptyIcon: '⚰️' }
  };
  var cfg = cfgMap[type];

  var html = '<div style="background:white;border-radius:14px;overflow:hidden;border:1px solid #e2e8f0;">';
  html += '<div style="display:flex;align-items:center;justify-content:space-between;padding:12px 14px;background:linear-gradient(135deg,#f8fafc,#f1f5f9);border-bottom:1px solid #e2e8f0;">';
  html += '<div style="display:flex;align-items:center;gap:7px;">';
  html += '<span style="font-size:18px;">' + cfg.icon + '</span>';
  html += '<span style="font-size:13px;font-weight:800;color:#1e293b;">' + cfg.title + '</span>';
  html += '<span style="background:' + cfg.color + '18;color:' + cfg.color + ';font-size:10px;font-weight:800;padding:2px 8px;border-radius:20px;border:1px solid ' + cfg.color + '30;">' + list.length + '</span>';
  html += '</div>';
  if (list.length > 0 && type !== 'graveyard') {
    html += '<button onclick="adminClearPunishList(\'' + type + '\')" style="font-size:10px;font-weight:700;color:#94a3b8;background:none;border:none;cursor:pointer;font-family:Almarai,sans-serif;display:flex;align-items:center;gap:4px;"><i class="fas fa-trash-alt" style="font-size:9px;"></i> مسح الكل</button>';
  }
  html += '</div>';

  if (list.length === 0) {
    html += '<div style="text-align:center;padding:40px 16px;color:#94a3b8;">';
    html += '<div style="font-size:48px;margin-bottom:12px;opacity:0.3;">' + cfg.emptyIcon + '</div>';
    html += '<div style="font-size:13px;font-weight:800;color:#cbd5e1;">' + cfg.emptyMsg + '</div>';
    html += '</div>';
  } else {
    list.forEach(function(u, idx) {
      var isLast = idx === list.length - 1;
      var rankCfg = ADMIN_RANKS[u.role] || ADMIN_RANKS['زائر'];
      var avatarColor = u.color || '#64748b';
      var userName = u.name || '؟';
      var userInitial = userName.charAt(0);

      html += '<div style="padding:12px 14px;' + (isLast ? '' : 'border-bottom:1px solid #f1f5f9;') + '">';
      html += '<div style="display:flex;align-items:center;gap:10px;">';

      html += '<div style="position:relative;flex-shrink:0;">';
      html += '<div class="member-avatar avsex ' + (u.gender || 'nosex') + '" style="background:' + avatarColor + ';width:46px;height:46px;font-size:18px;border:2.5px solid ' + cfg.color + '44;box-shadow:0 2px 8px ' + cfg.color + '30;">';
      if (u.avatarUrl) {
        html += '<img src="' + u.avatarUrl + '" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">';
      } else if (u.gender === 'boy') {
        html += '<img src="https://www.ap9ap.com/default_images/avatar/default_male.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">';
      } else if (u.gender === 'girl') {
        html += '<img src="https://www.ap9ap.com/default_images/avatar/default_female.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">';
      } else {
        html += '<span style="font-size:16px;color:white;font-weight:900;">' + userInitial + '</span>';
      }
      html += '</div>';
      html += '<div style="position:absolute;bottom:-2px;left:-2px;width:18px;height:18px;border-radius:50%;background:' + cfg.color + ';border:2px solid white;display:flex;align-items:center;justify-content:center;font-size:8px;">';
      if (type === 'kicked')    html += '<i class="fas fa-door-open" style="color:white;"></i>';
      if (type === 'banned')    html += '<i class="fas fa-ban" style="color:white;"></i>';
      if (type === 'muted')     html += '<i class="fas fa-microphone-slash" style="color:white;"></i>';
      if (type === 'graveyard') html += '<i class="fas fa-skull" style="color:white;"></i>';
      html += '</div>';
      html += '</div>';

      html += '<div style="flex:1;min-width:0;">';
      html += '<div style="display:flex;align-items:center;gap:5px;margin-bottom:3px;flex-wrap:wrap;">';
      html += '<span style="font-size:13px;font-weight:900;color:#0f172a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:120px;">' + escapeHtml(userName) + '</span>';
      html += '<span style="font-size:9px;font-weight:700;padding:2px 6px;border-radius:20px;background:' + rankCfg.bg + ';color:' + rankCfg.color + ';border:1px solid ' + rankCfg.border + ';flex-shrink:0;white-space:nowrap;">' + rankCfg.icon + ' ' + rankCfg.label + '</span>';
      html += '</div>';
      if (u.time || u.graveyardTime) {
        var ts = u.graveyardTime || u.time;
        html += '<div style="font-size:9px;color:#94a3b8;">🕐 ' + new Date(ts).toLocaleDateString('ar-EG', { year:'numeric', month:'short', day:'numeric' }) + '</div>';
      }
      html += '</div>';

      html += '<div style="display:flex;flex-direction:column;align-items:flex-start;gap:4px;flex-shrink:0;">';

      if (type === 'kicked') {
        html += '<button onclick="adminUnkickUser(' + idx + ')" style="display:flex;align-items:center;gap:4px;padding:5px 10px;background:#f0fdf4;border:1px solid #bbf7d0;border-radius:8px;font-size:10px;font-weight:800;color:#16a34a;cursor:pointer;font-family:Almarai,sans-serif;white-space:nowrap;width:100%;"><i class="fas fa-door-open" style="font-size:9px;"></i> سماح</button>';
        html += '<div style="display:flex;gap:4px;">';
        html += '<button onclick="adminMoveToGraveyard(\'kicked\',' + idx + ')" style="flex:1;padding:4px 8px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:7px;font-size:9px;font-weight:700;color:#64748b;cursor:pointer;font-family:Almarai,sans-serif;display:flex;align-items:center;gap:3px;"><i class="fas fa-skull" style="font-size:8px;"></i> مقبرة</button>';
        html += '<button onclick="adminRemoveFromList(\'kicked\',' + idx + ')" style="width:26px;height:26px;border-radius:7px;background:#fff1f2;border:1px solid #fecaca;color:#ef4444;font-size:11px;cursor:pointer;display:flex;align-items:center;justify-content:center;"><i class="fas fa-times"></i></button>';
        html += '</div>';
      } else if (type === 'banned') {
        html += '<button onclick="adminUnbanUser(' + idx + ')" style="display:flex;align-items:center;gap:4px;padding:5px 10px;background:#eff6ff;border:1px solid #bfdbfe;border-radius:8px;font-size:10px;font-weight:800;color:#2563eb;cursor:pointer;font-family:Almarai,sans-serif;white-space:nowrap;width:100%;"><i class="fas fa-unlock" style="font-size:9px;"></i> فك حظر</button>';
        html += '<div style="display:flex;gap:4px;">';
        html += '<button onclick="adminMoveToGraveyard(\'banned\',' + idx + ')" style="flex:1;padding:4px 8px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:7px;font-size:9px;font-weight:700;color:#64748b;cursor:pointer;font-family:Almarai,sans-serif;display:flex;align-items:center;gap:3px;"><i class="fas fa-skull" style="font-size:8px;"></i> مقبرة</button>';
        html += '<button onclick="adminRemoveFromList(\'banned\',' + idx + ')" style="width:26px;height:26px;border-radius:7px;background:#fff1f2;border:1px solid #fecaca;color:#ef4444;font-size:11px;cursor:pointer;display:flex;align-items:center;justify-content:center;"><i class="fas fa-times"></i></button>';
        html += '</div>';
      } else if (type === 'muted') {
        html += '<button onclick="adminUnmuteFromList(' + idx + ')" style="display:flex;align-items:center;gap:4px;padding:5px 10px;background:#f5f3ff;border:1px solid #ddd6fe;border-radius:8px;font-size:10px;font-weight:800;color:#7c3aed;cursor:pointer;font-family:Almarai,sans-serif;white-space:nowrap;width:100%;"><i class="fas fa-microphone" style="font-size:9px;"></i> فك كتم</button>';
        html += '<button onclick="adminRemoveFromList(\'muted\',' + idx + ')" style="padding:4px 8px;background:#fff1f2;border:1px solid #fecaca;border-radius:7px;font-size:9px;font-weight:700;color:#ef4444;cursor:pointer;font-family:Almarai,sans-serif;display:flex;align-items:center;gap:3px;width:100%;margin-top:4px;"><i class="fas fa-times" style="font-size:9px;"></i> إزالة</button>';
      } else if (type === 'graveyard') {
        html += '<button onclick="adminRestoreFromGraveyard(' + idx + ')" style="display:flex;align-items:center;gap:4px;padding:5px 10px;background:#fefce8;border:1px solid #fde68a;border-radius:8px;font-size:10px;font-weight:800;color:#92400e;cursor:pointer;font-family:Almarai,sans-serif;white-space:nowrap;width:100%;"><i class="fas fa-undo" style="font-size:9px;"></i> استعادة</button>';
        html += '<button onclick="adminDeleteFromGraveyard(' + idx + ')" style="padding:4px 8px;background:#fff1f2;border:1px solid #fecaca;border-radius:7px;font-size:9px;font-weight:700;color:#ef4444;cursor:pointer;font-family:Almarai,sans-serif;display:flex;align-items:center;gap:3px;width:100%;margin-top:4px;"><i class="fas fa-times" style="font-size:9px;"></i> حذف نهائي</button>';
      }

      html += '</div>';
      html += '</div>';
      html += '</div>';
    });
  }

  html += '</div>';
  return html;
}

// ===== إجراءات العقوبات =====
function adminRemoveFromList(type, idx) {
  var listMap = { kicked: kickedUsers, banned: bannedUsers, muted: mutedUsers };
  var list = listMap[type];
  if (!list) return;
  var u = list[idx];
  if (!u) return;
  list.splice(idx, 1);
  if (type === 'banned') { var bi = (window.blockedUsers || []).indexOf(u.id); if (bi !== -1) blockedUsers.splice(bi, 1); }
  if (type === 'muted') { var mem = members.find(function(m){ return m.id === u.id; }); if (mem) mem.isMuted = false; }
  savePunishmentsToStorage();
  showChatNotifBanner('fa-times-circle', '#64748b', 'تمت الإزالة', u.name + ' تمت إزالته من القائمة');
  adminSwitchTab('punish');
}
window.adminRemoveFromList = adminRemoveFromList;

function adminUnkickUser(idx) {
  var u = kickedUsers[idx];
  if (!u) return;
  kickedUsers.splice(idx, 1);
  var existing = members.find(function(m){ return m.id === u.id; });
  if (existing) existing.status = 'online';
  savePunishmentsToStorage();
  addSystemMessage('🚪 تم السماح لـ ' + u.name + ' بالعودة للغرفة');
  showChatNotifBanner('fa-door-open', '#16a34a', 'تم السماح', u.name + ' يمكنه الدخول الآن ✅');
  adminSwitchTab('punish');
}
window.adminUnkickUser = adminUnkickUser;

function adminUnbanUser(idx) {
  var u = bannedUsers[idx];
  if (!u) return;
  bannedUsers.splice(idx, 1);
  var bi = (window.blockedUsers || []).indexOf(u.id);
  if (bi !== -1) blockedUsers.splice(bi, 1);
  var existing = members.find(function(m){ return m.id === u.id; });
  if (existing) existing.status = 'online';
  savePunishmentsToStorage();
  addSystemMessage('🔓 تم فك الحظر عن ' + u.name);
  showChatNotifBanner('fa-unlock', '#2563eb', 'تم فك الحظر', u.name + ' تم رفع الحظر عنه ✅');
  adminSwitchTab('punish');
}
window.adminUnbanUser = adminUnbanUser;

function adminUnmuteFromList(idx) {
  var u = mutedUsers[idx];
  if (!u) return;
  mutedUsers.splice(idx, 1);
  var mem = members.find(function(m){ return m.id === u.id; });
  if (mem) mem.isMuted = false;
  savePunishmentsToStorage();
  addSystemMessage('🔊 تم فك الكتم عن ' + u.name);
  showChatNotifBanner('fa-microphone', '#7c3aed', 'تم فك الكتم', u.name + ' يمكنه الكلام الآن ✅');
  adminSwitchTab('punish');
}
window.adminUnmuteFromList = adminUnmuteFromList;

function adminMoveToGraveyard(type, idx) {
  var srcList = type === 'kicked' ? kickedUsers : bannedUsers;
  var u = srcList[idx];
  if (!u) return;
  var reason = window.prompt ? (window.prompt('سبب المقبرة (اختياري):', '') || '') : '';
  srcList.splice(idx, 1);
  var gravEntry = Object.assign({}, u, { graveyardTime: Date.now(), reason: reason || u.reason || '', adminName: currentUser ? currentUser.name : '' });
  graveyardUsers.push(gravEntry);
  savePunishmentsToStorage();
  if (typeof window._pun_sendToGraveyard === 'function') {
    window._pun_sendToGraveyard(u.id, gravEntry.reason, gravEntry.adminName);
  }
  addSystemMessage('⚰️ تم إرسال ' + u.name + ' إلى المقبرة - حظر دائم');
  showChatNotifBanner('fa-skull', '#64748b', 'تم النقل للمقبرة', u.name + ' ⚰️');
  adminSwitchTab('punish');
}
window.adminMoveToGraveyard = adminMoveToGraveyard;

function adminRestoreFromGraveyard(idx) {
  var u = graveyardUsers[idx];
  if (!u) return;
  graveyardUsers.splice(idx, 1);
  var existing = members.find(function(m){ return m.id === u.id; });
  if (existing) existing.status = 'online';
  var bi = (window.blockedUsers || []).indexOf(u.id);
  if (bi !== -1) blockedUsers.splice(bi, 1);
  savePunishmentsToStorage();
  addSystemMessage('♻️ تم استعادة ' + u.name + ' من المقبرة');
  showChatNotifBanner('fa-undo', '#f59e0b', 'تم الاستعادة', u.name + ' تمت استعادته من المقبرة ♻️');
  adminSwitchTab('punish');
}
window.adminRestoreFromGraveyard = adminRestoreFromGraveyard;

function adminDeleteFromGraveyard(idx) {
  var u = graveyardUsers[idx];
  if (!u) return;
  _adminConfirmDialog({
    id: 'admin-graveyard-delete-confirm',
    emoji: '💀',
    title: 'حذف نهائي من المقبرة',
    subtitle: u.name,
    warning: '⚠️ سيتم حذف هذا العضو نهائياً من كل السجلات<br>لا يمكن التراجع عن هذا الإجراء',
    confirmText: 'حذف نهائياً',
    confirmColor: 'linear-gradient(135deg,#475569,#334155)',
    onConfirm: function() {
      graveyardUsers.splice(idx, 1);
      var mi = members.findIndex(function(m){ return m.id === u.id; });
      if (mi !== -1) members.splice(mi, 1);
      savePunishmentsToStorage();
      showChatNotifBanner('fa-skull', '#475569', 'تم الحذف النهائي', u.name + ' 💀');
      adminSwitchTab('punish');
    }
  });
}
window.adminDeleteFromGraveyard = adminDeleteFromGraveyard;

function adminClearPunishList(type) {
  var names = { kicked: 'المطرودين', banned: 'المحظورين', muted: 'المكتومين' };
  _adminConfirmDialog({
    id: 'admin-clear-punish-confirm',
    emoji: '🗑️',
    title: 'مسح قائمة ' + (names[type] || type),
    subtitle: 'سيتم مسح جميع العناصر',
    warning: '⚠️ لا يمكن التراجع عن هذا الإجراء',
    confirmText: 'مسح الكل',
    confirmColor: 'linear-gradient(135deg,#ef4444,#dc2626)',
    onConfirm: function() {
      if (type === 'kicked') kickedUsers.length = 0;
      if (type === 'banned') { bannedUsers.length = 0; if(window.blockedUsers) blockedUsers.length = 0; }
      if (type === 'muted') {
        mutedUsers.forEach(function(u) { var mem = members.find(function(m){ return m.id === u.id; }); if (mem) mem.isMuted = false; });
        mutedUsers.length = 0;
      }
      savePunishmentsToStorage();
      showChatNotifBanner('fa-trash', '#ef4444', 'تم المسح', 'تم مسح قائمة ' + (names[type] || type));
      adminSwitchTab('punish');
    }
  });
}
window.adminClearPunishList = adminClearPunishList;

// ===== نافذة الإجراء =====
function _showActionForm(opts) {
  var old = document.getElementById('admin-action-form-overlay');
  if (old) old.remove();

  var overlay = document.createElement('div');
  overlay.id = 'admin-action-form-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:9999999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.55);';

  var box = document.createElement('div');
  box.style.cssText = 'background:#fff;border-radius:16px;width:300px;overflow:hidden;box-shadow:0 8px 32px rgba(0,0,0,0.25);';

  var head = document.createElement('div');
  head.style.cssText = 'padding:16px;display:flex;align-items:center;gap:10px;background:linear-gradient(135deg,' + opts.color + '18,' + opts.color + '08);';
  var iconBox = document.createElement('div');
  iconBox.style.cssText = 'width:44px;height:44px;border-radius:12px;background:' + opts.color + '22;display:flex;align-items:center;justify-content:center;flex-shrink:0;';
  iconBox.innerHTML = '<i class="fas ' + opts.icon + '" style="color:' + opts.color + ';font-size:20px;"></i>';
  var titleEl = document.createElement('span');
  titleEl.style.cssText = 'font-size:15px;font-weight:800;color:#1e293b;flex:1;font-family:Almarai,sans-serif;';
  titleEl.textContent = opts.title;
  var closeX = document.createElement('button');
  closeX.style.cssText = 'width:28px;height:28px;border-radius:50%;background:#f1f5f9;border:none;color:#94a3b8;font-size:13px;cursor:pointer;display:flex;align-items:center;justify-content:center;';
  closeX.innerHTML = '<i class="fas fa-times"></i>';
  closeX.onclick = function() { overlay.remove(); };
  head.appendChild(iconBox); head.appendChild(titleEl); head.appendChild(closeX);

  var body = document.createElement('div');
  body.style.cssText = 'padding:16px;display:flex;flex-direction:column;gap:12px;';

  var reasonLabel = document.createElement('div');
  reasonLabel.style.cssText = 'font-size:12px;font-weight:700;color:#64748b;font-family:Almarai,sans-serif;';
  reasonLabel.textContent = 'سبب الإجراء';
  body.appendChild(reasonLabel);

  var reasonInput = document.createElement('input');
  reasonInput.type = 'text';
  reasonInput.placeholder = 'اكتب سبباً (اختياري)...';
  reasonInput.style.cssText = 'width:100%;padding:10px 12px;border:1.5px solid #e2e8f0;border-radius:10px;font-family:\'Noto Naskh Arabic\',Almarai,sans-serif;font-size:13px;color:#1e293b;outline:none;background:#f8fafc;box-sizing:border-box;';
  reasonInput.addEventListener('focus', function() { this.style.borderColor = opts.color; this.style.background = '#fff'; });
  reasonInput.addEventListener('blur', function() { this.style.borderColor = '#e2e8f0'; this.style.background = '#f8fafc'; });
  body.appendChild(reasonInput);

  var durationSelect = null;
  if (opts.hasDuration) {
    var durLabel = document.createElement('div');
    durLabel.style.cssText = 'font-size:12px;font-weight:700;color:#64748b;font-family:Almarai,sans-serif;';
    durLabel.textContent = 'مدة الكتم';
    body.appendChild(durLabel);
    durationSelect = document.createElement('select');
    durationSelect.style.cssText = 'width:100%;padding:10px 12px;border:1.5px solid #e2e8f0;border-radius:10px;font-family:Almarai,sans-serif;font-size:13px;color:#1e293b;outline:none;background:#f8fafc;box-sizing:border-box;cursor:pointer;';
    [['0','غير محدد'],['5','5 دقائق'],['15','15 دقيقة'],['30','30 دقيقة'],['60','ساعة واحدة'],['360','6 ساعات'],['1440','24 ساعة'],['-1','دائم']].forEach(function(d) {
      var opt = document.createElement('option');
      opt.value = d[0]; opt.textContent = d[1];
      durationSelect.appendChild(opt);
    });
    body.appendChild(durationSelect);
  }

  var confirmBtn = document.createElement('button');
  confirmBtn.style.cssText = 'width:100%;padding:14px;background:' + opts.color + ';color:white;border:none;border-radius:12px;font-size:15px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;display:flex;align-items:center;justify-content:center;gap:8px;';
  confirmBtn.innerHTML = '<i class="fas ' + opts.icon + '"></i> موافق';
  confirmBtn.onclick = function() {
    var dur = durationSelect ? durationSelect.value : null;
    var reason = reasonInput.value.trim();
    overlay.remove();
    opts.onConfirm(dur, reason);
  };
  body.appendChild(confirmBtn);

  box.appendChild(head); box.appendChild(body);
  overlay.appendChild(box); document.body.appendChild(overlay);
  overlay.addEventListener('click', function(e) { if (e.target === overlay) overlay.remove(); });
  setTimeout(function() { reasonInput.focus(); }, 80);
}

// ===== adminKickUser =====
window.adminKickUser = function(memberId) {
  var member = members.find(function(m) { return m.id === memberId; });
  if (!member) return;
  // فحص التسلسل الهرمي
  if (!canActOn(currentUser, member)) { _denyAction(member.name); return; }
  _showActionForm({
    title: 'طرد من الغرف',
    icon: 'fa-door-open',
    color: '#ef4444',
    hasDuration: false,
    onConfirm: function(dur, reason) {
      member.status = 'kicked';
      var kickEntry = { id: member.id, name: member.name, gender: member.gender, color: member.color, role: member.role, reason: reason || '', time: Date.now() };
      var kiIdx = kickedUsers.findIndex(function(u){ return u.id === memberId; });
      if (kiIdx >= 0) kickedUsers[kiIdx] = kickEntry; else kickedUsers.push(kickEntry);
      savePunishmentsToStorage();
      var reasonTxt = reason ? ' (السبب: ' + reason + ')' : '';
      addSystemMessage('🚶 تم طرد ' + member.name + ' من الغرف' + reasonTxt);
      showChatNotifBanner('fa-door-open', '#ef4444', 'تم الطرد', member.name + reasonTxt);
      renderMembers();
      adminShowMemberProfile(memberId);
    }
  });
};

// ===== adminBanUser =====
window.adminBanUser = function(memberId) {
  var member = members.find(function(m) { return m.id === memberId; });
  if (!member) return;
  // فحص التسلسل الهرمي
  if (!canActOn(currentUser, member)) { _denyAction(member.name); return; }
  _showActionForm({
    title: 'حظر العضو',
    icon: 'fa-ban',
    color: '#ef4444',
    hasDuration: false,
    onConfirm: function(dur, reason) {
      member.status = 'banned';
      var banEntry = { id: member.id, name: member.name, gender: member.gender, color: member.color, role: member.role, reason: reason || '', adminName: currentUser ? currentUser.name : '', time: Date.now() };
      var biIdx = bannedUsers.findIndex(function(u){ return u.id === memberId; });
      if (biIdx >= 0) bannedUsers[biIdx] = banEntry; else bannedUsers.push(banEntry);
      if (!blockedUsers.includes(memberId)) blockedUsers.push(memberId);
      savePunishmentsToStorage();
      var reasonTxt = reason ? ' (السبب: ' + reason + ')' : '';
      addSystemMessage('🚫 تم حظر ' + member.name + ' من قِبَل الإدارة' + reasonTxt);
      showChatNotifBanner('fa-ban', '#ef4444', 'تم الحظر', member.name + reasonTxt);
      renderMembers();
      adminShowMemberProfile(memberId);
    }
  });
};

// ===== حذف حساب العضو =====
function adminDeleteMemberAccount(memberId) {
  var member = members.find(function(m) { return m.id === memberId; });
  if (!member) return;
  // فحص التسلسل الهرمي
  if (!canActOn(currentUser, member)) { _denyAction(member.name); return; }

  _adminConfirmDialog({
    id: 'admin-delete-member-confirm',
    emoji: '🗑️',
    title: 'حذف الحساب نهائياً',
    subtitle: escapeHtml(member.name),
    warning: '⚠️ سيتم حذف هذا الحساب فوراً ونهائياً<br>لن يتمكن العضو من الدخول مجدداً<br><strong style="color:#ef4444;">لا يمكن التراجع عن هذا الإجراء</strong>',
    confirmText: '🗑️ حذف الحساب نهائياً',
    confirmColor: 'linear-gradient(135deg,#ef4444,#dc2626)',
    onConfirm: function() {
      var mi = members.findIndex(function(m) { return m.id === memberId; });
      if (mi !== -1) members.splice(mi, 1);
      if (!blockedUsers.includes(memberId)) blockedUsers.push(memberId);
      kickedUsers    = kickedUsers.filter(function(u)    { return u.id !== memberId; });
      bannedUsers    = bannedUsers.filter(function(u)    { return u.id !== memberId; });
      mutedUsers     = mutedUsers.filter(function(u)     { return u.id !== memberId; });
      graveyardUsers = graveyardUsers.filter(function(u) { return u.id !== memberId; });
      safeStorage.removeItem('fakhr_user_' + memberId).catch(function() {});
      savePunishmentsToStorage();
      addSystemMessage('🗑️ تم حذف حساب ' + member.name + ' بواسطة الإدارة');
      renderMembers();
      showChatNotifBanner('fa-user-slash', '#ef4444', '🗑️ تم حذف الحساب', member.name + ' تم حذف حسابه نهائياً');
      adminSwitchTab('dashboard');
    }
  });
}
window.adminDeleteMemberAccount = adminDeleteMemberAccount;

// ===== تغيير الرمز السري للعضو =====
function adminChangePassword(memberId) {
  var member = members.find(function(m) { return m.id === memberId; });
  if (!member) return;
  // فحص التسلسل الهرمي
  if (!canActOn(currentUser, member)) { _denyAction(member.name); return; }

  var old = document.getElementById('admin-change-pwd-overlay');
  if (old) old.remove();

  var overlay = document.createElement('div');
  overlay.id = 'admin-change-pwd-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:999999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.55);padding:16px;';

  var box = document.createElement('div');
  box.style.cssText = 'background:#fff;border-radius:20px;overflow:hidden;width:100%;max-width:320px;box-shadow:0 20px 60px rgba(0,0,0,0.3);';

  var head = document.createElement('div');
  head.style.cssText = 'background:linear-gradient(135deg,#fffbeb,#fef3c7);padding:18px 20px;display:flex;align-items:center;gap:12px;';
  head.innerHTML =
    '<div style="width:46px;height:46px;border-radius:13px;background:#fff;display:flex;align-items:center;justify-content:center;box-shadow:0 2px 10px rgba(245,158,11,0.2);flex-shrink:0;">'
    + '<i class="fas fa-key" style="color:#f59e0b;font-size:20px;"></i>'
    + '</div>'
    + '<div style="flex:1;">'
    + '<div style="font-size:15px;font-weight:800;color:#1e293b;">تغيير الرمز السري</div>'
    + '<div style="font-size:11px;color:#64748b;margin-top:2px;">للعضو: ' + escapeHtml(member.name) + '</div>'
    + '</div>'
    + '<button id="admin-pwd-close" style="width:30px;height:30px;border-radius:50%;background:rgba(0,0,0,0.07);border:none;color:#64748b;font-size:13px;cursor:pointer;display:flex;align-items:center;justify-content:center;"><i class="fas fa-times"></i></button>';

  var body = document.createElement('div');
  body.style.cssText = 'padding:18px 20px 20px;display:flex;flex-direction:column;gap:12px;';

  var newPwdWrap = document.createElement('div');
  newPwdWrap.style.cssText = 'position:relative;';
  var newPwdInput = document.createElement('input');
  newPwdInput.type = 'password';
  newPwdInput.id = 'admin-new-pwd-input';
  newPwdInput.placeholder = 'الرمز الجديد...';
  newPwdInput.autocomplete = 'off';
  newPwdInput.style.cssText = 'width:100%;padding:12px 42px 12px 14px;border:1.5px solid #e2e8f0;border-radius:12px;font-family:Almarai,sans-serif;font-size:14px;color:#1e293b;outline:none;background:#f8fafc;box-sizing:border-box;transition:border-color 0.2s;';
  newPwdInput.addEventListener('focus', function() { this.style.borderColor = '#f59e0b'; this.style.background = '#fff'; });
  newPwdInput.addEventListener('blur', function() { this.style.borderColor = '#e2e8f0'; this.style.background = '#f8fafc'; });
  var keyIcon = document.createElement('i');
  keyIcon.className = 'fas fa-key';
  keyIcon.style.cssText = 'position:absolute;right:13px;top:50%;transform:translateY(-50%);color:#f59e0b;font-size:14px;pointer-events:none;';
  var eyeBtn = document.createElement('button');
  eyeBtn.type = 'button';
  eyeBtn.style.cssText = 'position:absolute;left:12px;top:50%;transform:translateY(-50%);background:transparent;border:none;color:#94a3b8;cursor:pointer;font-size:13px;display:flex;align-items:center;';
  eyeBtn.innerHTML = '<i class="fas fa-eye"></i>';
  eyeBtn.addEventListener('click', function() {
    var isPass = newPwdInput.type === 'password';
    newPwdInput.type = isPass ? 'text' : 'password';
    eyeBtn.innerHTML = isPass ? '<i class="fas fa-eye-slash"></i>' : '<i class="fas fa-eye"></i>';
  });
  newPwdWrap.appendChild(newPwdInput);
  newPwdWrap.appendChild(keyIcon);
  newPwdWrap.appendChild(eyeBtn);

  var alertBox = document.createElement('div');
  alertBox.style.cssText = 'background:#fef9ee;border:1px solid #fde68a;border-radius:10px;padding:10px 12px;font-size:11px;color:#92400e;line-height:1.6;text-align:center;';
  alertBox.innerHTML = '⚠️ سيتم تغيير رمز العضو فوراً<br>وعند دخوله التالي سيحتاج الرمز الجديد<br><strong>سيخرج العضو من حسابه تلقائياً 🔐</strong>';

  var saveBtn = document.createElement('button');
  saveBtn.style.cssText = 'width:100%;padding:13px;background:linear-gradient(135deg,#f59e0b,#d97706);color:white;border:none;border-radius:12px;font-size:14px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;display:flex;align-items:center;justify-content:center;gap:8px;transition:all 0.2s;';
  saveBtn.innerHTML = '<i class="fas fa-save"></i> حفظ الرمز الجديد';
  saveBtn.addEventListener('click', function() {
    var newPwd = newPwdInput.value.trim();
    if (!newPwd || newPwd.length < 4) {
      newPwdInput.style.borderColor = '#ef4444';
      showChatNotifBanner('fa-exclamation', '#ef4444', 'تنبيه', 'الرمز يجب أن يكون 4 أحرف على الأقل');
      return;
    }
    member.password = newPwd;
    var isCurrentUser = currentUser && memberId === currentUser.id;
    safeStorage.setItem('fakhr_user_' + (member.name || memberId), JSON.stringify(member)).catch(function() {});
    if (isCurrentUser) {
      currentUser.password = newPwd;
      safeStorage.setItem('fakhr_user', JSON.stringify(currentUser)).catch(function() {});
    }
    overlay.remove();
    showChatNotifBanner('fa-key', '#22c55e', '✅ تم تغيير الرمز', member.name + ' - الرمز الجديد: ' + newPwd);
    if (isCurrentUser) {
      setTimeout(function() { logOut(); }, 1500);
    } else {
      setTimeout(function() { adminShowMemberProfile(memberId); }, 300);
    }
  });

  body.appendChild(newPwdWrap);
  body.appendChild(alertBox);
  body.appendChild(saveBtn);
  box.appendChild(head);
  box.appendChild(body);
  overlay.appendChild(box);
  document.body.appendChild(overlay);
  overlay.addEventListener('click', function(e) { if (e.target === overlay) overlay.remove(); });
  document.getElementById('admin-pwd-close').addEventListener('click', function() { overlay.remove(); });
  setTimeout(function() { newPwdInput.focus(); }, 100);
}
window.adminChangePassword = adminChangePassword;

// ===== تحديث شريط العقوبة في الملف الشخصي =====
function _refreshPunishBannerInProfile(memberId) {
  var content = document.getElementById('admin-tab-content');
  if (content) adminShowMemberProfile(memberId);
}
window._refreshPunishBannerInProfile = _refreshPunishBannerInProfile;

console.log('✅ Admin Panel loaded - شات فخر العرب (المالك + السوبر + الأدمن)');

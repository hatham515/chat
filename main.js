// شات فخر العرب - النظام الاحترافي الكامل v3 - cache-bust

// ===== safeStorage - طبقة توافق للتخزين =====
var safeStorage = {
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

// ===== نظام التحقق التلقائي =====
const DEBUG_MODE = false; // 🔧 تغيير إلى false عند النشر النهائي

// دالة التسجيل الذكية
function debugLog(message, type = 'info', data = null) {
  if (!DEBUG_MODE) return;
  
  const timestamp = new Date().toLocaleTimeString('ar');
  const emoji = {
    'info': '📝',
    'success': '✅', 
    'warn': '⚠️',
    'error': '❌',
    'user': '👤',
    'message': '💬',
    'system': '🔧'
  }[type] || '📝';
  
  console.log(`${emoji} [${timestamp}] ${message}`, data || '');
}

// تتبع الأخطاء التلقائي
window.addEventListener('error', function(e) {
  debugLog(`خطأ JavaScript: ${e.message}`, 'error', {
    file: e.filename,
    line: e.lineno,
    column: e.colno
  });
});

// تتبع أخطاء Promise
window.addEventListener('unhandledrejection', function(e) {
  debugLog(`خطأ Promise: ${e.reason}`, 'error');
});

// إحصائيات التطبيق
function showDebugStats() {
  if (!DEBUG_MODE) return;
  debugLog('إحصائيات التطبيق:', 'system', {
    مستخدمين: members.length,
    رسائل: Object.values(messages).reduce((total, msgs) => total + msgs.length, 0),
    غرف: Object.keys(messages).length,
    أصدقاء: friends.length,
    رسائل_خاصة: privateMessages.length,
    إشعارات: notifications.length
  });
}

// لوحة تحكم المطور
function createDevPanel() {
  if (!DEBUG_MODE) return;
  
  const devPanel = document.createElement('div');
  devPanel.id = 'dev-panel';
  devPanel.style.cssText = `
    position: fixed; bottom: 15px; left: 15px; 
    background: linear-gradient(135deg, #1e293b, #334155);
    color: white; padding: 12px; border-radius: 12px; 
    font-size: 12px; z-index: 9999; max-width: 250px;
    box-shadow: 0 8px 25px rgba(0,0,0,0.3);
    border: 1px solid #475569;
    font-family: 'Almarai', sans-serif;
  `;
  
  function updatePanel() {
    const onlineUsers = members.filter(m => m.status === 'online').length;
    const totalMessages = Object.values(messages).reduce((total, msgs) => total + msgs.length, 0);
    
    devPanel.innerHTML = `
      <div style="display: flex; align-items: center; gap: 8px; margin-bottom: 10px; color: #f59e0b; font-weight: 700;">
        <span>🔧</span> لوحة المطور
        <button onclick="this.parentElement.parentElement.remove()" style="background: #ef4444; border: none; color: white; padding: 2px 6px; border-radius: 4px; cursor: pointer; margin-right: auto;">✕</button>
      </div>
      <div style="line-height: 1.6; color: #e2e8f0;">
        <div>👤 متصل: <span style="color: #22c55e; font-weight: 600;">${onlineUsers}</span></div>
        <div>💬 رسائل: <span style="color: #3b82f6; font-weight: 600;">${totalMessages}</span></div>
        <div>🏠 غرفة: <span style="color: #8b5cf6; font-weight: 600;">${currentRoom}</span></div>
        <div>🔄 محاكاة: <span style="color: ${simTimer ? '#22c55e' : '#ef4444'}; font-weight: 600;">${simTimer ? 'نشطة' : 'متوقفة'}</span></div>
      </div>
      <div style="margin-top: 10px; display: flex; gap: 5px;">
        <button onclick="showDebugStats()" style="background: #3b82f6; border: none; color: white; padding: 4px 8px; border-radius: 6px; cursor: pointer; font-size: 11px;">📊 إحصائيات</button>
        <button onclick="console.clear(); debugLog('تم مسح وحدة التحكم', 'system')" style="background: #6b7280; border: none; color: white; padding: 4px 8px; border-radius: 6px; cursor: pointer; font-size: 11px;">🗑️ مسح</button>
      </div>
    `;
  }
  
  updatePanel();
  document.body.appendChild(devPanel);
  
  // تحديث كل 5 ثوانِ
  setInterval(updatePanel, 5000);
}

debugLog('🚀 تم تحميل نظام التحقق التلقائي', 'system');

// ===== نظام الخطوط المركزي =====
const GLOBAL_FONT_WEIGHTS = {
  // خطوط عالمية مشهورة
  'Roboto': 400,
  'Open Sans': 400,
  'Lato': 400,
  'Montserrat': 700,
  'Poppins': 400,
  'Nunito': 700,
  'Raleway': 700,
  'Ubuntu': 400,
  'Oswald': 700,
  'Merriweather': 400,
  'Playfair Display': 700,
  'Pacifico': 400,
  'Dancing Script': 700,
  'Lobster': 400,
  'Righteous': 400,
  'Fredoka One': 400,
  'Exo 2': 700,
  'Quicksand': 700,
  'Josefin Sans': 700,
  'Comfortaa': 700,
  'Bebas Neue': 400,
  'Anton': 400,
  'Permanent Marker': 400,
  'Shadows Into Light': 400,
  'Indie Flower': 400,
  'Special Elite': 400,
  'Courier Prime': 400,
  'Source Code Pro': 400,
  'Press Start 2P': 400,
  'Signika': 700,
  'Averia Libre': 700,
  'Comic Neue': 700,
  'Kalam': 700,
  'Amita': 700,
  'Pathway Gothic One': 400,
  'Grand Hotel': 400,
  'Uncial Antiqua': 400,
  'Rubik Dirt': 400,
  'Rubik Distressed': 400,
  'Orbitron': 900,
  'Cinzel': 900,
  'Kanit': 900,

  // خطوط عربية مختارة
  'Cairo': 900,
  'Changa': 800,
  'Tajawal': 900,
  'Almarai': 800,
  'El Messiri': 700,
  'Reem Kufi': 700,
  'Reem Kufi Ink': 400,
  'Lalezar': 400,
  'Kufam': 700,
  'Lemonada': 700,
  'Amiri': 700,
  'Mada': 700,
  'Noto Naskh Arabic': 700,
  'Scheherazade New': 700,
  'Aref Ruqaa': 400,
  'Katibeh': 400,
  'Rakkas': 400,
  'Mirza': 700,
  'Jomhuria': 400,
  'Baloo Bhaijaan 2': 800,
  'Markazi Text': 700,
  'Harmattan': 700,
  'Lateef': 400,
};

function getFontWeight(fontName) {
  if (!fontName) return 900;
  return GLOBAL_FONT_WEIGHTS[fontName] || 900;
}

function getFontStyle(fontName, fallback) {
  if (!fontName) return fallback || 'font-weight:900;font-family:Almarai,sans-serif;font-size-adjust:0.58;line-height:1.35;';
  const w = getFontWeight(fontName);
  return 'font-family:"' + fontName + '",Almarai,sans-serif;font-weight:' + w + ';font-size-adjust:0.58;line-height:1.35;';
}

const FONT_VISUAL_SIZE_ADJUSTMENTS = {
  'Changa': 0.98,
  'Noto Naskh Arabic': 1.06,
  'Amiri': 1.08,
  'Markazi Text': 1.12,
  'Scheherazade New': 1.14,
  'Aref Ruqaa': 1.08,
  'Mada': 1.03,
  'Harmattan': 1.04,
  'Katibeh': 1.12,
  'Mirza': 1.06,
  'Lateef': 1.16,
  'Lalezar': 0.96
};

function getUniformNameSize(fontName, baseSize) {
  var base = Number(baseSize) || 13;
  var factor = FONT_VISUAL_SIZE_ADJUSTMENTS[fontName] || 1;
  return Math.round(base * factor * 10) / 10;
}

const MESSAGE_FONT_LINE_HEIGHTS = {
  'Aref Ruqaa': 2.05,
  'Amiri': 1.85,
  'Scheherazade New': 1.9,
  'Markazi Text': 1.82,
  'Lateef': 1.95,
  'Noto Naskh Arabic': 1.78
};

function getMessageLineHeight(fontName) {
  return MESSAGE_FONT_LINE_HEIGHTS[fontName] || 1.7;
}

function sanitizeRemovedFontsForUser(user) {
  if (!user || typeof user !== 'object') return false;
  var changed = false;
  ['msgFont'].forEach(function(key) {
    if (user[key] === 'Aref Ruqaa') {
      user[key] = '';
      changed = true;
    }
  });
  return changed;
}

function getFontPreviewName() {
  return currentUser && currentUser.name ? currentUser.name : 'اسمك';
}

function buildFontItemHTML(font, isSelected, fw) {
  var wrapper = document.createElement('div');
  wrapper.style.cssText = 'display:flex;align-items:center;gap:10px;width:100%;';

  var labelSpan = document.createElement('span');
  labelSpan.style.cssText = 'font-size:13px;font-weight:900;color:' + (isSelected ? '#2563eb' : '#1e293b') + ';flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.35;';
  labelSpan.style.fontFamily = '"' + font.name + '",Almarai,sans-serif';
  labelSpan.textContent = font.label;

  var sampleSpan = document.createElement('span');
  sampleSpan.style.cssText = 'font-size:' + getUniformNameSize(font.name, 14) + 'px;font-weight:' + fw + ';color:#475569;margin-right:8px;flex-shrink:0;max-width:45%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.35;';
  sampleSpan.style.fontFamily = '"' + font.name + '",Almarai,sans-serif';
  sampleSpan.textContent = getFontPreviewName();

  wrapper.appendChild(labelSpan);
  wrapper.appendChild(sampleSpan);
  if (isSelected) {
    var check = document.createElement('i');
    check.className = 'fas fa-check';
    check.style.cssText = 'color:#2563eb;font-size:13px;flex-shrink:0;';
    wrapper.appendChild(check);
  }
  return wrapper.outerHTML;
}



// تطبيق خط ولون نص الرسائل - فقط على الرسائل الجديدة (لا نعدل القديمة)
// هذه الدالة أصبحت فارغة - كل رسالة تحتفظ بخطها ولونها وقت الإرسال
function applyMsgFontToAllMessages(userId, msgFont, msgColor) {
  // لا نطبق على الرسائل القديمة - كل رسالة لها خطها ولونها المحفوظ
}

// تطبيق الخط والألوان على كل عناصر الاسم في الشات مباشرةً
function applyFontToAllMessages(userId, nameFont, nameColor, nameFontWeight, nameSparkle) {
  // تحديث جميع أسماء المستخدم في رسائل الشات
  var resolvedMember = (currentUser && currentUser.id === userId)
    ? currentUser
    : members.find(function(m) { return m.id === userId; }) || null;
  document.querySelectorAll('.username[data-author-id="' + userId + '"]').forEach(function(el) {
    applySavedNameEffect(
      el,
      resolvedMember || {
        nameSparkle: nameSparkle,
        nameColor: nameColor,
        color: nameColor,
        nameFont: nameFont,
        nameFontWeight: nameFontWeight
      },
      nameColor,
      nameFont,
      nameFontWeight
    );
  });
  // تحديث قائمة الأعضاء
  renderMembers();
  // تحديث شريط الأصدقاء إن كان مفتوحاً
  if (sidebarTab === 'friends') renderFriendsSidebar();
  if (sidebarTab === 'vip-members') renderVipMembersSidebar();
}

// تطبيق اللمعة أو اللون العادي على عنصر الاسم
var GLITTER_CODES_MAP = [
  'W5Xw','9uDh','sj2','fy5Z','8bIv','A4qM','8RJH','7ZJX',
  'AIq8','R6sm','5GpM','AFc1','1VLy','BHXl','FR1n','YLtA',
  '8D9G','8fvm','3HeZ','2M2E','AIui','HZwp','YENm','xSo',
  'J8Kz','2xAI','RhSt','1YjV','8WbS','79hc','ZLIf','46iw',
  '4emu','fxac','8Mi8','HSxe','BBMj','7SBh','9Nos','QXuv',
  '3vBh','FPTU','R0tn','68m','MKuM','1fqv','SKZi','Orlq',
  'CpAg','y0','F73T','TLjf','L8b6','NIbp','248j','747m',
  'S2Vi','QVkR','2V0W','O9CH','LUxB','HBx8','QNWp','1uUv'
];

function applyNameBaseStyle(el, color, font, fontWeight) {
  if (!el) return;

  var linkedId = el.getAttribute ? (el.getAttribute('data-author-id') || el.getAttribute('data-uid') || '') : '';
  var sizeOverride = null;
  if (currentUser && linkedId && linkedId === currentUser.id && currentUser.chatFontSize) {
    sizeOverride = Number(currentUser.chatFontSize) || null;
  }

  var baseSize = sizeOverride || parseFloat(el.getAttribute('data-base-font-size'));
  if (!baseSize) {
    var computedSize = 13;
    try {
      if (window.getComputedStyle) {
        computedSize = parseFloat(window.getComputedStyle(el).fontSize) || computedSize;
      }
    } catch (err) {}
    if (!computedSize && el.style && el.style.fontSize) {
      computedSize = parseFloat(el.style.fontSize) || 13;
    }
    baseSize = computedSize || 13;
    el.setAttribute('data-base-font-size', String(baseSize));
  }

  el.style.fontSize = getUniformNameSize(font, baseSize) + 'px';
  el.style.lineHeight = '1.35';
  el.style.fontSizeAdjust = '0.58';

  if (font) {
    el.style.fontFamily = '"' + font + '",Almarai,sans-serif';
    el.style.fontWeight = fontWeight || getFontWeight(font);
  } else {
    el.style.fontFamily = 'Almarai,sans-serif';
    el.style.fontWeight = '900';
  }

  el.style.color = color || '';
}

function clearNameEffectClasses(el) {
  if (!el || !el.className) return;
  el.className = el.className
    .replace(/\bglitter-\d+\b/g, '')
    .replace(/\bglitter-name\b/g, '')
    .replace(/\bname-effect-(?:active|glow|sparkle)\b/g, '')
    .replace(/\s{2,}/g, ' ')
    .trim();
}

function resetNameEffectStyles(el) {
  if (!el) return;
  clearNameEffectClasses(el);
  el.style.backgroundImage = '';
  el.style.webkitBackgroundClip = '';
  el.style.backgroundClip = '';
  el.style.backgroundSize = '';
  el.style.backgroundPosition = '';
  el.style.animation = '';
  el.style.display = '';
  el.style.transform = '';
  el.style.filter = '';
  el.style.webkitTextFillColor = '';
  el.style.textShadow = '';
  el.style.backgroundRepeat = '';
  el.style.backgroundOrigin = '';
}

function applySparkleToElement(el, sparkle, color, font, fontWeight) {
  if (!el) return;

  applyNameBaseStyle(el, color, font, fontWeight);
  resetNameEffectStyles(el);

  if (sparkle && sparkle !== 'none') {
    var sparkleNum = parseInt(sparkle);
    if (sparkleNum >= 1 && sparkleNum <= 68) {
      el.className += (el.className ? ' ' : '') + 'name-effect-active name-effect-sparkle glitter-name glitter-' + sparkleNum;
      el.style.color = '';
      el.style.webkitTextFillColor = 'transparent';
      return;
    }
  }

  el.style.webkitTextFillColor = '';
  el.style.color = color || '';
}

function applySavedNameEffect(el, memberOrSparkle, color, font, fontWeight) {
  if (!el) return;

  if (memberOrSparkle && typeof memberOrSparkle === 'object' && !Array.isArray(memberOrSparkle)) {
    var member = memberOrSparkle;
    var resolvedColor = color || member.nameColor || member.color || '';
    var resolvedFont = font || member.nameFont || '';
    var resolvedWeight = fontWeight || member.nameFontWeight || getFontWeight(resolvedFont);

    if (member.nameGlow && member.nameGlow !== 'none' && typeof _applyGlowToElement === 'function') {
      applyNameBaseStyle(el, resolvedColor, resolvedFont, resolvedWeight);
      resetNameEffectStyles(el);
      _applyGlowToElement(el, member.nameGlow, {
        nameColor: resolvedColor,
        color: member.color || resolvedColor,
        nameFont: resolvedFont,
        nameFontWeight: resolvedWeight
      });
      return;
    }

    applySparkleToElement(el, member.nameSparkle || 'none', resolvedColor, resolvedFont, resolvedWeight);
    return;
  }

  applySparkleToElement(el, memberOrSparkle || 'none', color, font, fontWeight);
}

// ===== الحالة العامة =====
let currentUser = null;
let currentRoom = 'general';
let messages = {
  general: [],
  welcome: [],
  support: [],
  vip: [],
  games: []
};
let members = [];
let privateMessages = [];
let notifications = [];
let friends = [];
let blockedUsers = [];
let friendRequests = [];
let sidebarTab = 'members';
let typingUsers = new Set();
let onlineCount = 0;
let activeReply = null;
let activePrivateReply = null;
let activePrivateChat = null;

// ===== الثوابت =====
// ===== جدول XP والمستويات (مُعرَّف مبكراً لأنه يُستخدم في renderMembers) =====
const LEVEL_XP_TABLE_EARLY = [
  0,100,250,450,700,1100,1600,2300,3200,4500,
  6500,9000,12000,16000,21000,28000,37000,48000,62000,80000,
  100000,125000,155000,190000,230000,280000,340000,410000,490000,580000,
  680000,800000,940000,1100000,1280000,1480000,1700000,1950000,2230000,2540000,
  2880000,3260000,3680000,4150000,4670000,5250000,5900000,6630000,7450000,8380000,
  9500000,11000000,13000000,15500000,18500000,22000000,26000000,30500000,35500000,41000000,
  47500000,55000000,63500000,73000000,84000000,96500000,110000000,126000000,144000000,165000000,
  189000000,216000000,247000000,282000000,321000000,365000000,415000000,472000000,537000000,610000000,
  693000000,787000000,893000000,1013000000,1150000000,1305000000,1480000000,1680000000,1905000000,2160000000,
  2450000000,2780000000,3150000000,3570000000,4050000000,4600000000,5220000000,5920000000,6710000000,7600000000,
];

function calculateLevelEarly(xp) {
  if (xp === undefined || xp === null || xp < 0) return 1;
  let level = 1;
  for (let i = LEVEL_XP_TABLE_EARLY.length - 1; i >= 0; i--) {
    if (xp >= LEVEL_XP_TABLE_EARLY[i]) { level = i + 1; break; }
  }
  if (xp >= LEVEL_XP_TABLE_EARLY[LEVEL_XP_TABLE_EARLY.length - 1]) {
    const baseXp = LEVEL_XP_TABLE_EARLY[LEVEL_XP_TABLE_EARLY.length - 1];
    const extraLevels = Math.floor((xp - baseXp) / 10000000000);
    level = 100 + extraLevels;
  }
  return Math.max(1, level);
}

function getLevelCircleColorEarly(level) {
  if (level >= 1000) return 'linear-gradient(135deg, #7c3aed, #a855f7, #ec4899, #f59e0b)';
  if (level >= 500)  return 'linear-gradient(135deg, #7c3aed, #a855f7, #ec4899)';
  if (level >= 200)  return 'linear-gradient(135deg, #f59e0b, #fbbf24, #fde68a)';
  if (level >= 100)  return 'linear-gradient(135deg, #1e293b, #334155, #0f172a)';
  if (level >= 51)   return '#8b5cf6';
  if (level >= 26)   return '#ef4444';
  if (level >= 16)   return '#f97316';
  if (level >= 11)   return '#92400e';
  if (level >= 6)    return '#3b82f6';
  return '#22c55e';
}

function buildLevelBadge(xp) {
  return buildLevelBadgeEarly(xp);
}
function calculateLevel(xp) {
  return calculateLevelEarly(xp);
}
function getLevelCircleColor(level) {
  return getLevelCircleColorEarly(level);
}
function buildLevelBadgeEarly(xp) {
  if (xp === undefined || xp === null) xp = 0;
  const level = calculateLevelEarly(xp);
  const color = getLevelCircleColorEarly(level);
  const displayNum = level >= 1000 ? (Math.floor(level/100) + 'k') : level;
  return '<span class="level-badge-circle" style="background:' + color + ';" title="المستوى ' + level + '"><span>' + displayNum + '</span></span>';
}

// ===== escapeHtml - تعريف مُبكر (قبل أي استخدام) =====
function escapeHtml(text) {
  if (text === null || text === undefined) return '';
  return String(text)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}
window.escapeHtml = escapeHtml;

// ===== getInitials - تعريف مُبكر =====
function getInitials(name) {
  if (!name) return '؟';
  var parts = String(name).trim().split(/\s+/);
  if (parts.length >= 2) return parts[0][0] + parts[1][0];
  return String(name)[0] || '؟';
}
window.getInitials = getInitials;

// ===== formatTime - تعريف مُبكر (قبل appendMessage) =====
function formatTime(timestamp) {
  if (!timestamp) return '';
  try {
    var d = new Date(typeof timestamp === 'number' ? timestamp : Number(timestamp));
    if (isNaN(d.getTime())) return '';
    var h = d.getHours();
    var m = d.getMinutes();
    var ampm = h >= 12 ? 'م' : 'ص';
    h = h % 12;
    if (h === 0) h = 12;
    return h + ':' + (m < 10 ? '0' : '') + m + ' ' + ampm;
  } catch(e) { return ''; }
}
window.formatTime = formatTime;

// ===== buildRankIcon - تعريف مُبكر (قبل أي استخدام) =====
var RANK_CONFIG = window.RANK_CONFIG || {};
function buildRankIcon(role, size) {
  if (!role) return '';
  var cfg = RANK_CONFIG[role];
  if (!cfg || !cfg.icon) return '';
  var s = size || 14;
  return '<img src="' + cfg.icon + '" style="width:' + s + 'px;height:' + s + 'px;object-fit:contain;vertical-align:middle;flex-shrink:0;" title="' + (cfg.label || role) + '" />';
}
window.buildRankIcon = buildRankIcon;

// ===== buildDefaultAvatarStyle - تعريف مُبكر =====
function buildDefaultAvatarStyle(gender, color) {
  if (gender === 'boy') {
    return 'background:linear-gradient(135deg,#bfdbfe,#93c5fd);';
  } else if (gender === 'girl') {
    return 'background:linear-gradient(135deg,#fbcfe8,#f9a8d4);';
  } else {
    return 'background:' + (color || '#64748b') + ';';
  }
}
window.buildDefaultAvatarStyle = buildDefaultAvatarStyle;

// ===== buildRankIconForMsg - تعريف مُبكر =====
function buildRankIconForMsg(role, size) {
  return buildRankIcon ? buildRankIcon(role, size || 14) : '';
}
window.buildRankIconForMsg = buildRankIconForMsg;

// ===== updateHeaderAvatar - تعريف مُبكر =====
function updateHeaderAvatar() {
  var el = document.getElementById('user-avatar-sm');
  if (!el || !currentUser) return;
  el.innerHTML = '';
  el.removeAttribute('style');
  el.className = 'user-avatar-sm header-avatar';
  if (currentUser.avatarUrl) {
    el.style.background = currentUser.color || '#2563eb';
    el.innerHTML = '<img src="' + currentUser.avatarUrl + '" style="width:100%;height:100%;border-radius:50%;object-fit:cover;z-index:1;">';
  } else if (currentUser.gender === 'boy') {
    el.innerHTML = '<img src="https://www.ap9ap.com/default_images/avatar/default_male.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">';
  } else if (currentUser.gender === 'girl') {
    el.innerHTML = '<img src="https://www.ap9ap.com/default_images/avatar/default_female.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">';
  } else {
    el.style.background = currentUser.color || '#2563eb';
    el.innerHTML = '<span style="font-size:18px;color:white;font-weight:700;">' + getInitials(currentUser.name) + '</span>';
  }
}
window.updateHeaderAvatar = updateHeaderAvatar;

// ===== الثوابت =====
const COLORS = ['#2563eb', '#7c3aed', '#db2777', '#059669', '#d97706', '#dc2626', '#0891b2', '#8b5cf6', '#ec4899', '#f59e0b'];
const EMOJIS = ['😀', '😂', '🥰', '😎', '🤔', '😢', '😡', '👍', '👏', '❤️', '🔥', '⭐', '🎉', '🎊', '🌹', '🌙', '☀️', '💯', '🤣', '😊', '🙏', '💪', '✨', '🎵', '🎶', '😁', '🥳', '🤩', '😍', '🤗', '😘', '💕', '💖', '💗', '💝', '🎁', '🎈', '🎀', '🌺', '🌸', '🌼'];

const ROOMS = [
  { id: 'general', icon: '🏠', name: 'الغرفة العامة', description: 'للدردشة العامة' },
  { id: 'welcome', icon: '👋', name: 'غرفة الترحيب', description: 'للأعضاء الجدد' },
  { id: 'support', icon: '🛟', name: 'غرفة الدعم', description: 'للمساعدة والدعم الفني' },
  { id: 'vip', icon: '👑', name: 'غرفة VIP', description: 'للأعضاء المميزين' },
  { id: 'games', icon: '🎮', name: 'غرفة الألعاب', description: 'للعب والمرح' }
];

const DEMO_MEMBERS = [];

const DEMO_MESSAGES = {
  general: [],
  welcome: [],
  support: [],
  vip: [],
  games: []
};

// ===== رسم الرسائل =====
function appendMessage(msg, animate) {
  if (animate === undefined) animate = true;
  if (!messagesContainer) return;
  if (!msg || (!msg.text && !msg.imageUrl && !msg.audioUrl)) return;

  const noMsgEl = messagesContainer.querySelector('.no-messages');
  if (noMsgEl) noMsgEl.remove();

  const member = members.find(m => m.id === msg.authorId);
  const isOwn = msg.isOwn || (currentUser && msg.authorId === currentUser.id);
  const isSystem = msg.isSystem;

  let authorColor = msg.nameColor || (member ? (member.nameColor || member.color) : '#64748b');
  let authorFont = msg.nameFont || (member ? member.nameFont : '');
  let authorFontWeight = msg.nameFontWeight || (member ? member.nameFontWeight : 900) || 900;

  let msgFont = msg.msgFont || (member ? member.msgFont : '') || '';
  let msgColor = msg.msgColor || (member ? member.msgColor : '') || '';

  let msgFontStyle = '';
  let msgColorStyle = '';
  if (msgFont) msgFontStyle = 'font-family:"' + msgFont + '",Almarai,sans-serif;font-weight:' + (GLOBAL_FONT_WEIGHTS[msgFont] || 400) + ';line-height:' + getMessageLineHeight(msgFont) + ';';
  if (msgColor) msgColorStyle = 'color:' + msgColor + ';';

  const wrapper = document.createElement('div');
  wrapper.className = 'msg-wrapper' + (isOwn ? ' own' : isSystem ? ' system' : '');
  wrapper.id = 'msg_el_' + msg.id;
  if (!isSystem) wrapper.setAttribute('data-author-id', msg.authorId);

  let replyHtml = '';
  if (msg.replyTo) {
    // تصميم الرد يختلف حسب نوع الرسالة (زرقاء للمستخدم، رمادية للآخرين)
    var replyBg = isOwn ? 'rgba(255,255,255,0.18)' : 'rgba(37,99,235,0.08)';
    var replyBorder = isOwn ? 'rgba(255,255,255,0.65)' : '#2563eb';
    var replyAuthorColor = '#000000';
    var replyTextColor = '#000000';
    replyHtml = '<div class="reply-quote" onclick="highlightMsg(\'' + msg.replyTo.id + '\')" style="cursor:pointer;margin-bottom:7px;background:' + replyBg + ';border-right:3px solid ' + replyBorder + ';border-radius:8px;padding:6px 10px;">'
      + '<div class="reply-quote-author" style="font-size:11px;font-weight:800;color:' + replyAuthorColor + ';margin-bottom:2px;">' + escapeHtml(msg.replyTo.author || '') + '</div>'
      + '<div class="reply-quote-text" style="font-size:12px;color:' + replyTextColor + ';white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:220px;">' + escapeHtml(msg.replyTo.text) + '</div>'
      + '</div>';
  }

  if (isSystem) {
    wrapper.innerHTML = '<div class="system-msg">' + escapeHtml(msg.text) + '</div>';
  } else {
    // ===== رسم موحد لجميع الرسائل (المستخدم الحالي والآخرين) من نفس الجانب =====
    var authorMember = isOwn ? currentUser : member;
    var authorGender = authorMember ? (authorMember.gender || 'nosex') : 'nosex';
    var authorColor2 = authorMember ? (authorMember.color || '#64748b') : '#64748b';
    var authorAvatar = authorMember ? (authorMember.avatarUrl || null) : null;
    var authorName2 = isOwn ? (currentUser ? currentUser.name : msg.author) : msg.author;
    var authorId2 = isOwn ? (currentUser ? currentUser.id : msg.authorId) : msg.authorId;
    var authorRole2 = authorMember ? (authorMember.role || '') : '';
    var authorXp2 = authorMember ? (authorMember.xp || 0) : 0;

    // بناء محتوى الأفاتار
    var avatarContent2 = '';
    if (authorAvatar) {
      avatarContent2 = '<img src="' + authorAvatar + '" style="width:100%;height:100%;border-radius:50%;object-fit:cover;z-index:1;">';
    } else if (authorGender === 'boy') {
      avatarContent2 = '<img src="https://www.ap9ap.com/default_images/avatar/default_male.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">';
    } else if (authorGender === 'girl') {
      avatarContent2 = '<img src="https://www.ap9ap.com/default_images/avatar/default_female.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">';
    } else {
      avatarContent2 = getInitials(authorName2);
    }

    // أيقونة الرتبة (تظهر بين الأفاتار والاسم)
    var rankCfg2 = RANK_CONFIG[authorRole2];
    var rankIconHtml2 = rankCfg2
      ? '<img src="' + rankCfg2.icon + '" style="width:14px;height:14px;object-fit:contain;vertical-align:middle;margin-left:3px;" title="' + rankCfg2.label + '" />'
      : '';

    // لون خلفية الفقاعة - موحد لجميع المستخدمين (المستخدم الحالي والآخرين)
    // لا يوجد فرق بين رسالة المستخدم ورسائل الآخرين
    var bubbleBg = '';
    var bubbleSexClass = authorGender === 'girl' ? 'msg-bubble-girl' : 'msg-bubble-boy';

    // أكشن كليك الأفاتار
    var avatarClick2 = isOwn
      ? 'showSelfListPopup()'
      : "showMemberPopup(members.find(function(m){return m.id==='" + authorId2 + "';}))";

    // بناء الأفاتار خارج الفقاعة
    var avatarInBubble = '<div class="msg-bubble-avatar" onclick="' + avatarClick2 + '" style="cursor:pointer;flex-shrink:0;margin-top:2px;">'
      + '<div class="member-avatar avsex ' + authorGender + '" style="' +
        (authorAvatar ? 'background:' + authorColor2 + ';' : buildDefaultAvatarStyle(authorGender, authorColor2)) +
        'width:46px;height:46px;font-size:16px;position:relative;">'
      + avatarContent2
      + buildLevelBadge(authorXp2)
      + '</div>'
      + '</div>';

    wrapper.innerHTML = '<div class="msg-fullwidth-wrap" style="display:flex;align-items:flex-start;gap:0;width:100%;">'
      // الأفاتار خارج الفقاعة
      + avatarInBubble
      // مثلث يشير للأفاتار (لونه حسب جنس المرسل)
      + (function(){
          var arrowColor = isOwn
            ? (authorGender === 'girl' ? '#be185d' : '#1d4ed8')
            : (authorGender === 'girl' ? '#fbcfe8' : '#bfdbfe');
          return '<div class="msg-bubble-arrow" style="border-left-color:' + arrowColor + ';"></div>';
        })()
      // الفقاعة بجانب الأفاتار (مع margin للمسافة)
      + '<div style="flex:1;min-width:0;margin-right:8px;">'

      + '<div class="my_text msg-fullwidth-bubble ' + bubbleSexClass + '" style="' + bubbleBg + '">'
      // هيدر داخل الفقاعة: اسم + رتبة + وقت + زر الرد - بدون أفاتار
      + '<div class="msg-bubble-header">'
      + '<div class="msg-bubble-name-row">'
      + rankIconHtml2
      + '<span class=\"username\" data-author-id=\"' + authorId2 + '\" style=\"' + getFontStyle(authorFont) + 'color:' + authorColor + ';font-size:13px;line-height:1.35;\">' + escapeHtml(authorName2) + '</span>'
      + '</div>'
      + '<span class="cdate" style="font-size:10px;opacity:0.65;white-space:nowrap;flex-shrink:0;">' + formatTime(msg.time) + '</span>'
      + '<button class="msg-action-btn-sm msg-action-opts-sm" onclick="showMsgOptionsCenter(event, \'' + msg.id + '\', ' + (isOwn ? 'true' : 'false') + ')" title="خيارات" style="padding:0;background:transparent;border:none;cursor:pointer;width:22px;height:22px;display:flex;align-items:center;justify-content:center;margin-right:auto;">⋯</button>'
      + '</div>'
      // محتوى الرسالة
      + replyHtml
      + (msg.imageUrl ? '<div class="msg-image-wrap" onclick="viewPostImage(\'' + msg.imageUrl + '\')" style="cursor:pointer;margin-bottom:4px;display:inline-flex;align-items:center;gap:8px;background:rgba(0,0,0,0.07);border-radius:10px;padding:8px 12px;transition:background 0.2s;" onmouseover="this.style.background=\'rgba(0,0,0,0.13)\'" onmouseout="this.style.background=\'rgba(0,0,0,0.07)\'"><div style="width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,#3b82f6,#1d4ed8);display:flex;align-items:center;justify-content:center;flex-shrink:0;"><i class="fas fa-image" style="color:white;font-size:15px;"></i></div><div><div style="font-size:12px;font-weight:700;color:#1e293b;">صورة</div><div style="font-size:10px;color:#94a3b8;margin-top:1px;">اضغط لعرض الصورة</div></div></div>' : '')
      + (msg.text ? '<div class="msg-text' + (isOwn ? ' own-text' : '') + '" style="' + msgFontStyle + msgColorStyle + '">' + escapeHtml(msg.text) + '</div>' : '')
            + '</div>'
      + '</div>';
  }

  messagesContainer.appendChild(wrapper);
  // تطبيق اللون على نص الرسائل
  if (!isSystem) {
    var ownTextEl = wrapper.querySelector('.own-text');
    if (ownTextEl && isOwn) {
      if (msgFont) {
        ownTextEl.style.setProperty('font-family', '"' + msgFont + '",Almarai,sans-serif', 'important');
        ownTextEl.style.setProperty('font-weight', String(GLOBAL_FONT_WEIGHTS[msgFont] || 400), 'important');
        ownTextEl.style.setProperty('line-height', String(getMessageLineHeight(msgFont)), 'important');
      }
      if (msgColor && msgColor !== '#1e293b') {
        ownTextEl.style.setProperty('color', msgColor, 'important');
      } else {
        ownTextEl.style.setProperty('color', 'white', 'important');
      }
      if (currentUser && currentUser.chatMsgFontSize) {
        ownTextEl.style.setProperty('font-size', currentUser.chatMsgFontSize + 'px', 'important');
      }
    }
    var msgTextEl2 = wrapper.querySelector('.msg-text:not(.own-text)');
    if (msgTextEl2) {
      if (msgFont) {
        msgTextEl2.style.setProperty('font-family', '"' + msgFont + '",Almarai,sans-serif', 'important');
        msgTextEl2.style.setProperty('font-weight', String(GLOBAL_FONT_WEIGHTS[msgFont] || 400), 'important');
        msgTextEl2.style.setProperty('line-height', String(getMessageLineHeight(msgFont)), 'important');
      }
      if (msgColor) msgTextEl2.style.setProperty('color', msgColor, 'important');
    }
    // تطبيق اللمعة على اسم المستخدم
    var usernameEl = wrapper.querySelector('.username[data-author-id]');
    if (usernameEl) {
      var effectMember = isOwn ? currentUser : member;
      applySavedNameEffect(
        usernameEl,
        effectMember || {
          nameSparkle: msg.nameSparkle || 'none',
          nameGlow: msg.nameGlow || 'none',
          nameColor: authorColor,
          color: authorColor,
          nameFont: authorFont,
          nameFontWeight: authorFontWeight
        },
        authorColor,
        authorFont,
        authorFontWeight
      );
    }
  }
  if (animate) {
    scrollToBottom();
    if (!isOwn && !isSystem) {
      playSound('message');
    }
  }
}

function scrollToBottom() {
  messagesContainer.scrollTop = messagesContainer.scrollHeight;
}

// ===== إرسال رسالة =====
function sendMessage() {
  debugLog('📤 محاولة إرسال رسالة...', 'message');
  if (!messageInput || !currentUser) return;
  const text = messageInput.value.trim();
  if (!text) return;

  // ===== فحص رمز الملصق :رقم: =====
  var stickerMatch = text.match(/^:(\d+):$/);
  if (stickerMatch) {
    var stickerId = parseInt(stickerMatch[1]);
    var allStickers = window.STICKERS || [];
    var foundSticker = allStickers.find(function(s) { return s.id === stickerId; });
    if (foundSticker) {
      messageInput.value = '';
      updateCharCount();
      sendStickerMessage(foundSticker);
      return;
    }
  }

  // الزائر لا يرسل روابط يوتيوب
  if (currentUser.role === 'زائر') {
    var youtubePattern = /(?:https?:\/\/)?(?:www\.)?(?:youtube\.com|youtu\.be)\//i;
    if (youtubePattern.test(text)) {
      showNotificationMessage('تنبيه', 'الزوار لا يمكنهم إرسال روابط يوتيوب. سجّل حسابك لتفعيل هذه الميزة!', 'info');
      return;
    }
  }

    const msg = {
    id: 'msg_' + Date.now(),
    authorId: currentUser.id,
    author: currentUser.name,
    text,
    time: Date.now(),
    isOwn: true,
    nameColor: currentUser.nameColor || currentUser.color,
    nameFont: currentUser.nameFont || '',
    nameFontWeight: currentUser.nameFontWeight || 900,
    nameSparkle: currentUser.nameSparkle || 'none',
    msgFont: currentUser.msgFont || '',
    msgColor: currentUser.msgColor || ''
  };

  if (activeReply) {
    msg.replyTo = activeReply;
    cancelReply();
  }

  // ===== نظام XP والذهب =====
  if (currentUser) {
    currentUser.xp = (currentUser.xp || 0) + 1;
    currentUser.gold = (currentUser.gold || 0) + 1;
    // تحديث في قائمة الأعضاء
    const memberObj = members.find(m => m.id === currentUser.id);
    if (memberObj) {
      memberObj.xp = currentUser.xp;
      memberObj.gold = currentUser.gold;
    }
    // حفظ بدون sync لأداء أفضل
    safeStorage.setItem('fakhr_user', JSON.stringify(currentUser), { sync: false }).catch(() => {});
    // تحديث عرض الذهب في المتجر
    setTimeout(updateStoreGoldDisplay, 200);
    // تحديث الفقاعة في القوائم إذا تغير المستوى
    var newLevel = calculateLevel(currentUser.xp);
    var oldLevel = calculateLevel(currentUser.xp - 1);
    if (newLevel !== oldLevel) {
      // ارتفع المستوى! تحديث القوائم وإرسال إشعار
      renderMembers();
      if (typeof sidebarTab !== 'undefined' && sidebarTab === 'friends') renderFriendsSidebar();
      if (typeof sidebarTab !== 'undefined' && sidebarTab === 'vip-members') renderVipMembersSidebar();
      sendChatNotification('level_up', { level: newLevel });
    }
  }

  if (!messages[currentRoom]) messages[currentRoom] = [];
  messages[currentRoom].push(msg);
  appendMessage(msg);

  if (messageInput) messageInput.value = '';
  updateCharCount();
  if (emojiPicker) emojiPicker.classList.remove('open');
  
  playSound('send');
  
  // محاكاة الكتابة من مستخدمين آخرين
  simulateTyping();
}

// ===== عداد الأحرف =====
function updateCharCount() {
  if (!messageInput || !charCount) return;
  const remaining = 300 - messageInput.value.length;
  charCount.textContent = remaining;
  charCount.style.color = remaining < 50 ? '#ef4444' : remaining < 100 ? '#f59e0b' : '#94a3b8';
}

// ===== منتقي الإيموجي =====
var emojiPicker = document.getElementById('emoji-picker');
if (emojiPicker) {
  EMOJIS.forEach(emoji => {
    const btn = document.createElement('button');
    btn.className = 'emoji-btn';
    btn.textContent = emoji;
    btn.addEventListener('click', () => {
      if (messageInput) { messageInput.value += emoji; messageInput.focus(); }
      updateCharCount();
    });
    emojiPicker.appendChild(btn);
  });
}

// ===== القائمة الجانبية =====
function openSidebar() {
  if (!sidebar) return;
  sidebar.classList.add('open');
  sidebar.setAttribute('data-user-open', 'true');
  if (sidebarOverlay) sidebarOverlay.classList.add('open');
  if (window.__chatLayoutHotfixSync) window.__chatLayoutHotfixSync();
}

function closeSidebar() {
  if (!sidebar) return;
  sidebar.classList.remove('open');
  sidebar.setAttribute('data-user-open', 'false');
  if (sidebarOverlay) sidebarOverlay.classList.remove('open');
  if (window.__chatLayoutHotfixSync) window.__chatLayoutHotfixSync();
}

// ===== شريط قائمة الغرف (يسار) =====
function openRoomsSidebar() {
  const roomsSidebar = document.getElementById('rooms-sidebar');
  const roomsOverlay = document.getElementById('rooms-sidebar-overlay');
  if (roomsSidebar) roomsSidebar.classList.add('open');
  if (roomsOverlay) roomsOverlay.classList.add('open');
  renderRooms();
}

function closeRoomsSidebar() {
  const roomsSidebar = document.getElementById('rooms-sidebar');
  const roomsOverlay = document.getElementById('rooms-sidebar-overlay');
  if (roomsSidebar) roomsSidebar.classList.remove('open');
  if (roomsOverlay) roomsOverlay.classList.remove('open');
}

window.openRoomsSidebar = openRoomsSidebar;
window.closeRoomsSidebar = closeRoomsSidebar;

// ===== متجر الدردشة (شاشة كاملة) =====
function openStoreSidebar() {
  // المتجر للملكي والماسي فقط
  if (!canUserDoAction('canStore')) {
    showNotificationMessage('تنبيه', 'المتجر متاح للأعضاء الملكيين والماسيين فقط 💎', 'info');
    return;
  }
  const storeSidebar = document.getElementById('store-sidebar');
  const storeOverlay = document.getElementById('store-sidebar-overlay');
  if (storeSidebar) storeSidebar.classList.add('open');
  if (storeOverlay) storeOverlay.classList.add('open');
  renderStoreSidebar();
}

function closeStoreSidebar() {
  const storeSidebar = document.getElementById('store-sidebar');
  const storeOverlay = document.getElementById('store-sidebar-overlay');
  if (storeSidebar) storeSidebar.classList.remove('open');
  if (storeOverlay) storeOverlay.classList.remove('open');
}

window.openStoreSidebar = openStoreSidebar;
window.closeStoreSidebar = closeStoreSidebar;





// ===== الملف الشخصي =====
function buildProfileTabsHTML(isMe, showFriends, showGifts, member) {
  var html = '';

  // ===== تبويب الأصدقاء =====
  html += '<div style="background:#f8fafc;border-radius:16px;text-align:right;margin-bottom:20px;display:none;box-shadow:0 2px 10px rgba(0,0,0,0.03);" id="friends-content">';
  if (!showFriends && !isMe) {
    html += '<div style="text-align:center;padding:30px 10px;color:#94a3b8;"><i class="fas fa-lock" style="font-size:40px;opacity:0.2;display:block;margin-bottom:12px;"></i><p style="font-size:13px;">هذا العضو أخفى قائمة أصدقائه</p></div>';
  } else {
    var friendsCount = isMe ? friends.length : (member.friendsCount || 0);
    html += '<div style="padding:16px;border-bottom:1px solid #e2e8f0;display:flex;align-items:center;justify-content:space-between;">';
    html += '<h4 style="color:#1e293b;margin:0;font-size:15px;font-weight:800;"><i class="fas fa-user-friends" style="color:#2563eb;margin-left:8px;"></i>قائمة الأصدقاء</h4>';
    html += '<span style="background:#e0e7ff;color:#3730a3;padding:4px 12px;border-radius:20px;font-size:12px;font-weight:800;">' + friendsCount + ' صديق</span>';
    html += '</div>';
    html += '<div style="padding:16px;">' + buildFriendsTabContent(isMe, member) + '</div>';
  }
  html += '</div>';

  // ===== تبويب الهدايا =====
  html += '<div style="background:#f8fafc;border-radius:16px;text-align:right;margin-bottom:20px;display:none;box-shadow:0 2px 10px rgba(0,0,0,0.03);" id="gifts-content">';
  if (!showGifts && !isMe) {
    html += '<div style="text-align:center;padding:30px 10px;color:#94a3b8;"><i class="fas fa-lock" style="font-size:40px;opacity:0.2;display:block;margin-bottom:12px;"></i><p style="font-size:13px;">هذا العضو أخفى قائمة هداياه</p></div>';
  } else {
    html += buildGiftsTabContent(member);
  }
  html += '</div>';

  return html;
}
window.buildProfileTabsHTML = buildProfileTabsHTML;

function closeAccountPopup() {
  const p = document.getElementById('my-account-popup');
  if (p) p.remove();
}
window.closeAccountPopup = closeAccountPopup;

function showMyAccountPopup() {
  const old = document.getElementById('my-account-popup');
  if (old) { old.remove(); return; }

  const user = currentUser;
  if (!user) return;

  const popup = document.createElement('div');
  popup.id = 'my-account-popup';
  popup.style.cssText = [
    'position:fixed',
    'top:62px',
    'right:8px',
    'width:190px',
    'z-index:99999',
    'background:#fff',
    'border-radius:16px',
    'box-shadow:0 12px 40px rgba(0,0,0,0.22)',
    'border:1px solid #e9eef4',
    'overflow:hidden',
    'transform:translateY(-6px) scale(0.97)',
    'opacity:0',
    'transition:transform 0.22s cubic-bezier(0.4,0,0.2,1),opacity 0.16s ease',
    'pointer-events:auto'
  ].join(';');

  const avatarInner = currentUser.avatarUrl
    ? '<img src="' + currentUser.avatarUrl + '" style="width:100%;height:100%;border-radius:50%;object-fit:cover;z-index:1;">'
    : (currentUser.gender === 'boy' ? '<img src="https://www.ap9ap.com/default_images/avatar/default_male.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">' : currentUser.gender === 'girl' ? '<img src="https://www.ap9ap.com/default_images/avatar/default_female.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">' : '<span style="font-size:14px;color:white;font-weight:700;">' + getInitials(currentUser.name) + '</span>');
  const avatarBg = currentUser.avatarUrl ? 'background:' + currentUser.color + ';' : buildDefaultAvatarStyle(currentUser.gender, currentUser.color);

  popup.innerHTML = `
    <div style="display:flex;align-items:center;gap:10px;padding:10px 12px 8px;background:linear-gradient(135deg,#f8fafc,#f1f5f9);border-bottom:1px solid #e9eef4;">
      <div class="member-avatar avsex ${currentUser.gender}" style="${avatarBg}width:36px;height:36px;font-size:14px;flex-shrink:0;">${avatarInner}</div>
      <div style="flex:1;min-width:0;">
        <div id="mmp-name-el" style="font-size:12px;font-weight:900;color:#1e293b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(user.name)}</div>
        <div style="font-size:10px;color:#94a3b8;margin-top:1px;">${user.role || 'عضو'}</div>
      </div>
    </div>

    <!-- الأزرار الأربعة -->
    <div style="padding:4px 6px 6px;display:flex;flex-direction:column;gap:1px;">

      <!-- معلومات المستوى -->
      <button onclick="document.getElementById('my-account-popup').remove(); showUserLevelModal();" style="
        background:transparent;color:#374151;border:none;
        border-radius:8px;padding:6px 10px; font-family:Almarai,sans-serif;font-size:11px;font-weight:700;
        cursor:pointer;display:flex;align-items:center;justify-content:space-between;
        transition:background 0.18s;width:100%;text-align:right;
      " onmouseover="this.style.background='#f3f4f6'" onmouseout="this.style.background='transparent'">
        <i class="fas fa-chevron-left" style="color:#d1d5db;font-size:9px;"></i>
        <div style="display:flex;align-items:center;gap:7px;">
          <i class="fas fa-star" style="color:#9ca3af;font-size:12px;width:16px;text-align:center;"></i>
          <span>معلومات المستوى</span>
        </div>
      </button>

      <!-- المحفظة -->
      <button onclick="document.getElementById('my-account-popup').remove(); showWalletPopup();" style="
        background:transparent;color:#374151;border:none;
        border-radius:8px;padding:6px 10px; font-family:Almarai,sans-serif;font-size:11px;font-weight:700;
        cursor:pointer;display:flex;align-items:center;justify-content:space-between;
        transition:background 0.18s;width:100%;text-align:right;
      " onmouseover="this.style.background='#f3f4f6'" onmouseout="this.style.background='transparent'">
        <i class="fas fa-chevron-left" style="color:#d1d5db;font-size:9px;"></i>
        <div style="display:flex;align-items:center;gap:7px;">
          <i class="fas fa-wallet" style="color:#9ca3af;font-size:12px;width:16px;text-align:center;"></i>
          <span>المحفظة</span>
        </div>
      </button>

      <!-- تعديل الملف الشخصي -->
      <button onclick="document.getElementById('my-account-popup').remove(); openMyProfile();" style="
        background:transparent;color:#374151;border:none;
        border-radius:8px;padding:6px 10px; font-family:Almarai,sans-serif;font-size:11px;font-weight:700;
        cursor:pointer;display:flex;align-items:center;justify-content:space-between;
        transition:background 0.18s;width:100%;text-align:right;
      " onmouseover="this.style.background='#f3f4f6'" onmouseout="this.style.background='transparent'">
        <i class="fas fa-chevron-left" style="color:#d1d5db;font-size:9px;"></i>
        <div style="display:flex;align-items:center;gap:7px;">
          <i class="fas fa-pen-to-square" style="color:#9ca3af;font-size:12px;width:16px;text-align:center;"></i>
          <span>تعديل الملف الشخصي</span>
        </div>
      </button>

      <!-- فاصل -->
      <div style="height:1px;background:#f1f5f9;margin:3px 6px;"></div>

      <!-- تسجيل خروج -->
      <button onclick="document.getElementById('my-account-popup').remove(); logOut();" style="
        background:transparent;color:#1e293b;border:1.5px solid #e2e8f0;
        border-radius:10px;padding:7px 10px; font-family:Almarai,sans-serif;font-size:11px;font-weight:800;
        cursor:pointer;display:flex;align-items:center;gap:8px;
        transition:all 0.2s;width:100%;margin:4px 0 2px;
      " onmouseover="this.style.background='#f8fafc';this.style.borderColor='#94a3b8'" onmouseout="this.style.background='transparent';this.style.borderColor='#e2e8f0'">
        <i class="fas fa-sign-out-alt" style="font-size:13px;color:#9ca3af;flex-shrink:0;"></i>
        <span>تسجيل خروج</span>
      </button>

    </div>
  `;

  document.body.appendChild(popup);

  // تطبيق الأنيميشن بعد الإضافة
  requestAnimationFrame(function() {
    popup.style.transform = 'translateY(0) scale(1)';
    popup.style.opacity = '1';
  });

  // إغلاق عند الضغط خارج النافذة
  function handleOutsideClickMyProfile(e) {
    var popupEl = document.getElementById('my-account-popup');
    if (!popupEl) { document.removeEventListener('click', handleOutsideClickMyProfile, true); return; }
    if (popupEl.contains(e.target)) return;
    var avatarEl = document.getElementById('user-avatar-sm');
    if (avatarEl && avatarEl.contains(e.target)) return;
    popupEl.remove();
    document.removeEventListener('click', handleOutsideClickMyProfile, true);
  }
  setTimeout(function() {
    document.addEventListener('click', handleOutsideClickMyProfile, true);
  }, 350);

  // تطبيق اللمعة على الاسم
  setTimeout(function() {
    var nameEl = document.getElementById('mmp-name-el');
    if (nameEl) {
      applySparkleToElement(nameEl, user.nameSparkle || 'none', user.nameColor || '#1e293b', user.nameFont, user.nameFontWeight);
    }
  }, 60);
}
function showSelfListPopup() {
  if (!currentUser) return;
  closeMyAccountPopup();

  const old = document.getElementById('member-popup-overlay');
  if (old) { old.remove(); return; }

  const member = currentUser;
  const coverBg = member.coverUrl ? 'url(' + member.coverUrl + ')' : '#cbd5e1';
  const avatarContent = member.avatarUrl
    ? '<img src="' + member.avatarUrl + '" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">'
    : ((member.gender === 'boy') ? '<img src="https://www.ap9ap.com/default_images/avatar/default_male.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">'
    : (member.gender === 'girl') ? '<img src="https://www.ap9ap.com/default_images/avatar/default_female.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">'
    : getInitials(member.name));

  const genderText = member.gender === 'boy' ? '♂ ذكر' : member.gender === 'girl' ? '♀ أنثى' : '';
  const ageText = member.age ? member.age + ' سنة' : '';
  const countryObj = member.country ? WORLD_COUNTRIES.find(function(c){ return c.code === member.country; }) : null;
  const countryText = countryObj ? countryObj.flag + ' ' + countryObj.name : '';
  const popupInfoHtml = buildMemberPopupInfoHtml(genderText, ageText, countryText);

  const popup = document.createElement('div');
  popup.id = 'member-popup-overlay';
  popup.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:999999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.45);pointer-events:auto;';

  popup.innerHTML = `
    <div style="
      background:#fff;
      border-radius:18px;
      overflow:hidden;
      width:72%;
      max-width:220px;
      position:relative;
      box-shadow:0 14px 40px rgba(0,0,0,0.26);
      pointer-events:auto;
    ">
      <button onclick="document.getElementById('member-popup-overlay').remove()" style="
        position:absolute;top:9px;left:9px;z-index:20;
        width:28px;height:28px;border-radius:50%;
        background:rgba(0,0,0,0.32);border:none;color:white;
        font-size:12px;cursor:pointer;
        display:flex;align-items:center;justify-content:center;
        transition:background 0.2s;
      " onmouseover="this.style.background='rgba(239,68,68,0.72)'" onmouseout="this.style.background='rgba(0,0,0,0.32)'">
        <i class="fas fa-times"></i>
      </button>

      <div style="
        min-height:175px;
        background:${coverBg};
        background-size:cover;
        background-position:center;
        position:relative;
        display:flex;
        flex-direction:column;
        align-items:center;
        justify-content:flex-end;
        padding-bottom:12px;
      ">
        <div style="position:absolute;bottom:0;left:0;right:0;height:110px;background:linear-gradient(to top,rgba(0,0,0,0.68),transparent);pointer-events:none;"></div>

        <div style="position:relative;z-index:5;margin-bottom:5px;">
          <div class="member-avatar avsex ${member.gender}" style="
            ${member.avatarUrl ? 'background:' + member.color + ';' : buildDefaultAvatarStyle(member.gender, member.color)}
            width:60px;height:60px;font-size:22px;
            border:2.5px solid rgba(255,255,255,0.85);
            box-shadow:0 3px 12px rgba(0,0,0,0.28);
            margin:0;
          ">${avatarContent}${buildLevelBadge(member.xp || 0)}</div>
        </div>

        <div style="position:relative;z-index:5;text-align:center;padding:0 12px;">
          <div id="self-member-popup-name" style="font-size:14px;font-weight:900;color:white;text-shadow:0 2px 6px rgba(0,0,0,0.5);${member.nameFont ? 'font-family:"' + member.nameFont + '",Almarai,sans-serif;' : ''}white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(member.name)}</div>
          <div style="font-size:10px;color:rgba(255,255,255,0.72);margin-top:1px;font-weight:600;">${member.role || 'عضو'} • هذا أنت</div>
        </div>

        ${popupInfoHtml}
      </div>

      <div style="padding:8px 12px 12px;display:flex;flex-direction:column;gap:6px;background:#fff;">
        <button onclick="document.getElementById('member-popup-overlay').remove(); showMemberProfile(currentUser);" style="
          background:transparent;color:#1e293b;border:1.5px solid #e2e8f0;
          border-radius:10px;padding:9px 12px;
          font-family:Almarai,sans-serif;font-size:13px;font-weight:800;
          cursor:pointer;display:flex;align-items:center;gap:8px;
          transition:all 0.2s;width:100%;
        " onmouseover="this.style.background='#f8fafc';this.style.borderColor='#94a3b8'" onmouseout="this.style.background='transparent';this.style.borderColor='#e2e8f0'">
          <i class="fas fa-user-circle" style="font-size:15px;color:#64748b;flex-shrink:0;"></i>
          <span>عرض الملف الشخصي</span>
        </button>

        <button onclick="document.getElementById('member-popup-overlay').remove(); openMyProfile();" style="
          background:linear-gradient(135deg,rgba(37,99,235,0.08),rgba(29,78,216,0.04));color:#2563eb;border:1.5px solid rgba(37,99,235,0.22);
          border-radius:10px;padding:9px 12px;
          font-family:Almarai,sans-serif;font-size:13px;font-weight:800;
          cursor:pointer;display:flex;align-items:center;gap:8px;
          transition:all 0.2s;width:100%;
        " onmouseover="this.style.background='rgba(37,99,235,0.12)';this.style.borderColor='rgba(37,99,235,0.4)'" onmouseout="this.style.background='linear-gradient(135deg,rgba(37,99,235,0.08),rgba(29,78,216,0.04))';this.style.borderColor='rgba(37,99,235,0.22)'">
          <i class="fas fa-pen-to-square" style="font-size:14px;flex-shrink:0;"></i>
          <span>تعديل الملف الشخصي</span>
        </button>
      </div>
    </div>
  `;

  document.body.appendChild(popup);

  function handleOutsideClickSelfPopup(e) {
    const popupEl = document.getElementById('member-popup-overlay');
    if (!popupEl) { document.removeEventListener('click', handleOutsideClickSelfPopup, true); return; }
    if (popupEl.contains(e.target)) return;
    popupEl.remove();
    document.removeEventListener('click', handleOutsideClickSelfPopup, true);
  }
  setTimeout(function() {
    document.addEventListener('click', handleOutsideClickSelfPopup, true);
  }, 50);

  setTimeout(function() {
    var nameEl = document.getElementById('self-member-popup-name');
    if (nameEl) {
      applySparkleToElement(nameEl, member.nameSparkle || 'none', 'white', member.nameFont, member.nameFontWeight);
    }
  }, 60);
}
window.showSelfListPopup = showSelfListPopup;

function buildMemberPopupInfoHtml(genderText, ageText, countryText) {
  var topItems = [];
  if (genderText) topItems.push(genderText);
  if (ageText) topItems.push(ageText);
  if (!topItems.length && !countryText) return '';

  var chipStyle = 'font-size:10px;font-weight:700;color:white;background:rgba(255,255,255,0.18);border-radius:20px;padding:3px 10px;border:1px solid rgba(255,255,255,0.28);backdrop-filter:blur(4px);display:inline-flex;align-items:center;justify-content:center;max-width:100%;text-align:center;';
  var html = '<div style="position:relative;z-index:5;display:flex;flex-direction:column;align-items:center;gap:6px;padding:7px 12px 0;">';

  if (topItems.length) {
    html += '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px;max-width:100%;">'
      + topItems.map(function(it) {
          return '<span style="' + chipStyle + '">' + it + '</span>';
        }).join('')
      + '</div>';
  }

  if (countryText) {
    html += '<span style="' + chipStyle + '">' + countryText + '</span>';
  }

  html += '</div>';
  return html;
}
window.buildMemberPopupInfoHtml = buildMemberPopupInfoHtml;

function buildProfileCoverInfoHtml(accent, genderText, ageText, countryText) {
  var topItems = [];
  if (genderText) topItems.push(genderText);
  if (ageText) topItems.push(ageText);
  if (!topItems.length && !countryText) return '';

  var accentMap = {
    boy: {
      text: '#dbeafe',
      bg: 'rgba(37,99,235,0.26)',
      border: 'rgba(96,165,250,0.45)'
    },
    girl: {
      text: '#fce7f3',
      bg: 'rgba(236,72,153,0.26)',
      border: 'rgba(244,114,182,0.45)'
    },
    neutral: {
      text: 'white',
      bg: 'rgba(255,255,255,0.18)',
      border: 'rgba(255,255,255,0.28)'
    }
  };

  var activeAccent = accentMap[accent] || accentMap.neutral;
  var infoChipStyle = 'font-size:10px;font-weight:800;color:' + activeAccent.text + ';background:' + activeAccent.bg + ';border-radius:20px;padding:4px 11px;border:1px solid ' + activeAccent.border + ';backdrop-filter:blur(4px);display:inline-flex;align-items:center;justify-content:center;max-width:100%;text-align:center;';
  var countryChipStyle = 'font-size:10px;font-weight:700;color:white;background:rgba(15,23,42,0.3);border-radius:20px;padding:4px 11px;border:1px solid rgba(255,255,255,0.18);backdrop-filter:blur(4px);display:inline-flex;align-items:center;justify-content:center;max-width:100%;text-align:center;';
  var html = '<div style="position:relative;z-index:5;display:flex;flex-direction:column;align-items:center;gap:5px;margin-top:14px;padding:0;transform:translateY(16px);">';

  if (topItems.length) {
    html += '<div style="display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:6px;max-width:100%;">'
      + topItems.map(function(it) {
          return '<span style="' + infoChipStyle + '">' + it + '</span>';
        }).join('')
      + '</div>';
  }

  if (countryText) {
    html += '<span style="' + countryChipStyle + '">' + countryText + '</span>';
  }

  html += '</div>';
  return html;
}
window.buildProfileCoverInfoHtml = buildProfileCoverInfoHtml;

function buildProfileDemographicsRow(genderText, ageText) {
  var cards = [];
  if (genderText) {
    cards.push({
      icon: 'fa-venus-mars',
      color: '#3b82f6',
      label: 'الجنس',
      value: genderText
    });
  }
  if (ageText) {
    cards.push({
      icon: 'fa-birthday-cake',
      color: '#ec4899',
      label: 'العمر',
      value: ageText
    });
  }
  if (!cards.length) return '';

  return '<div style="display:flex;flex-wrap:wrap;gap:10px;padding:11px 0;border-bottom:1px solid #e2e8f0;">'
    + cards.map(function(card) {
        return '<div style="flex:1 1 140px;min-width:0;background:#fff;border:1px solid #e2e8f0;border-radius:12px;padding:10px 12px;display:flex;align-items:center;justify-content:space-between;gap:8px;">'
          + '<span style="color:#64748b;font-weight:700;font-size:13px;display:flex;align-items:center;gap:6px;min-width:0;"><i class="fas ' + card.icon + '" style="color:' + card.color + ';font-size:13px;flex-shrink:0;"></i><span>' + card.label + '</span></span>'
          + '<span style="color:#1e293b;font-weight:800;font-size:13px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + card.value + '</span>'
          + '</div>';
      }).join('')
    + '</div>';
}
window.buildProfileDemographicsRow = buildProfileDemographicsRow;

// دالة showMySimpleProfilePopup - تفتح نافذة الحساب المنبثقة للمستخدم الحالي
function showMySimpleProfilePopup() {
  showMyAccountPopup();
}
window.showMySimpleProfilePopup = showMySimpleProfilePopup;
window.showMyProfilePopup = showMySimpleProfilePopup;
window.showMyAccountPopup = showMyAccountPopup;

function showMemberProfile(member) {
  if (!member) return;
  member.statusText = sanitizeStatusText(member.statusText || '');
  closeMyAccountPopup();
  var modal = document.getElementById('profile_modal');
  var content = document.getElementById('profile_content');
  var isMe = currentUser && member.id === currentUser.id;
  var memberPrivacy = member.privacy || {};
  var showAge      = memberPrivacy.age      !== undefined ? memberPrivacy.age      : true;
  var showGender   = memberPrivacy.gender   !== undefined ? memberPrivacy.gender   : true;
  var showLocation = memberPrivacy.location !== undefined ? memberPrivacy.location : true;
  var showFriends  = memberPrivacy.friends  !== undefined ? memberPrivacy.friends  : true;
  var showGifts    = memberPrivacy.gifts    !== undefined ? memberPrivacy.gifts    : true;
  var joinDate = member.joinDate ? new Date(member.joinDate).toLocaleDateString('ar') : 'غير معروف';
  var coverImage = member.coverUrl ? 'url(' + member.coverUrl + ')' : '#cbd5e1';
  content.style.padding = '0';
  content.style.overflowY = 'auto';
  content.style.maxHeight = '100dvh';

  // المالك والسوبر يمكنهم تعديل ملفات الآخرين
  var canEditOthers = currentUser && (currentUser.role === 'مالك' || currentUser.role === 'سوبر');
  var showEditBtn = isMe ? (currentUser && currentUser.role !== 'زائر') : false; // زر التعديل لصاحب الملف فقط هنا
  var editBtn = showEditBtn
    ? '<button id="profile-edit-toggle-btn" onclick="event.stopPropagation(); toggleProfileEditMode(event, \'' + member.id + '\');" data-no-close="true" style="position:absolute;left:50px;top:12px;z-index:300;cursor:pointer;border:none;outline:none;background:rgba(0,0,0,0.28);color:white;border-radius:50%;width:32px;height:32px;font-size:15px;display:flex;align-items:center;justify-content:center;transition:all 0.2s;" title="وضع التعديل"><i class="fas fa-pen-to-square"></i></button>'
    : '';

  // المالك والسوبر يمكنهم تعديل صور الغلاف والأفاتار للآخرين
  var canEditPhotos = isMe || canEditOthers;
  var _coverTargetUid = isMe ? (currentUser ? currentUser.id : null) : member.id;
  var coverEditHTML = canEditPhotos
    ? '<div class="edit-overlay" style="position:absolute;top:15px;right:20px;display:flex;gap:15px;opacity:0;transition:0.3s;pointer-events:none;z-index:5;">'
      + '<button onclick="document.getElementById(\'cover-img-upload\').click()" style="background:rgba(0,0,0,0.4);color:white;border:none;cursor:pointer;font-size:22px;width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;" title="تغيير الغلاف"><i class="fas fa-camera"></i></button>'
      + '<button onclick="deleteCoverImage()" style="background:rgba(0,0,0,0.4);color:#fff;border:none;cursor:pointer;font-size:20px;width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;" title="حذف الغلاف"><i class="fas fa-times"></i></button>'
      + '</div>'
      + '<input type="file" id="cover-img-upload" accept="image/*" style="display:none;" onchange="handleCoverUpload(event)" data-target-uid="' + _coverTargetUid + '">'
    : '';

  var _editTargetIdForPhotos = isMe ? (currentUser ? currentUser.id : null) : member.id;
  var avatarEditHTML = canEditPhotos
    ? '<div class="avatar-actions" style="position:absolute;bottom:8px;left:0;width:100%;display:flex;justify-content:center;align-items:center;gap:15px;opacity:0;transition:0.3s;z-index:5;pointer-events:none;">'
      + '<button onclick="document.getElementById(\'profile-img-upload\').click()" style="background:rgba(0,0,0,0.5);color:white;border:none;cursor:pointer;font-size:20px;width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;" title="تغيير الصورة"><i class="fas fa-camera"></i></button>'
      + '<button onclick="deleteProfileImage()" style="background:rgba(0,0,0,0.5);color:#fff;border:none;cursor:pointer;font-size:18px;width:38px;height:38px;border-radius:50%;display:flex;align-items:center;justify-content:center;" title="حذف الصورة"><i class="fas fa-times"></i></button>'
      + '</div>'
      + '<input type="file" id="profile-img-upload" accept="image/*" style="display:none;" onchange="handleProfileImageUpload(event)" data-target-uid="' + _editTargetIdForPhotos + '">'
    : '';

  // أزرار أعلى الملف (للأعضاء الآخرين)
  var profileTopBtns = !isMe
    ? '<button onclick="showProfileHamburgerMenu(event, \'' + member.id + '\')" style="position:absolute;left:' + (canEditOthers ? '90px' : '90px') + ';top:12px;z-index:300;cursor:pointer;border:none;outline:none;background:rgba(0,0,0,0.28);color:white;border-radius:50%;width:32px;height:32px;font-size:15px;display:flex;align-items:center;justify-content:center;" title="القائمة"><i class="fas fa-bars"></i></button>'
      + (canEditOthers ? '<button id="profile-edit-toggle-btn" onclick="event.stopPropagation(); toggleProfileEditMode(event, \'' + member.id + '\');" data-no-close="true" style="position:absolute;left:50px;top:12px;z-index:300;cursor:pointer;border:none;outline:none;background:rgba(0,0,0,0.28);color:white;border-radius:50%;width:32px;height:32px;font-size:15px;display:flex;align-items:center;justify-content:center;transition:all 0.2s;" title="تعديل العضو"><i class="fas fa-pen-to-square"></i></button>' : '')
      + (!canEditOthers ? '<button onclick="reportProfileMember(\'' + member.id + '\')" style="position:absolute;left:50px;top:12px;z-index:300;cursor:pointer;border:none;outline:none;background:transparent;color:white;border-radius:50%;width:32px;height:32px;font-size:15px;display:flex;align-items:center;justify-content:center;" title="بلاغ"><i class="fas fa-flag"></i></button>' : '')
    : '';

  var avatarImg = member.avatarUrl
    ? '<img src="' + member.avatarUrl + '" style="width:100%;height:100%;object-fit:cover;z-index:1;border-radius:50%;position:relative;">'
    : ((member.gender === 'boy') ? '<img src="https://www.ap9ap.com/default_images/avatar/default_male.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;position:relative;z-index:2;">' : (member.gender === 'girl') ? '<img src="https://www.ap9ap.com/default_images/avatar/default_female.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;position:relative;z-index:2;">' : '<span style="position:relative;z-index:2;font-size:46px;">' + getInitials(member.name) + '</span>');

  var rankCfgForProfile = RANK_CONFIG[member.role];
  var rankImgForProfile = rankCfgForProfile
    ? '<img src="' + rankCfgForProfile.icon + '" style="width:18px;height:18px;object-fit:contain;margin-left:4px;vertical-align:middle;" title="' + rankCfgForProfile.label + '" />'
    : '';

  var coverNameStyle = 'color:white;margin:0;font-size:20px;font-weight:900;line-height:1.2;text-shadow:0 2px 8px rgba(0,0,0,0.5);'
    + (member.nameFont ? 'font-family:"' + member.nameFont + '",Almarai,sans-serif;' : '');

  var memberAge = (member.age !== undefined && member.age !== null && member.age !== '') ? member.age : null;
  var ageRow = (showAge && memberAge !== null)
    ? '<div style="display:flex;align-items:center;justify-content:space-between;padding:11px 0;border-bottom:1px solid #e2e8f0;"><span style="color:#64748b;font-weight:700;font-size:13px;"><i class="fas fa-birthday-cake" style="width:20px;color:#ec4899;"></i> العمر</span><span style="color:#1e293b;font-weight:800;font-size:13px;">' + memberAge + ' سنة</span></div>'
    : '';

  var genderVal = member.gender === 'boy' ? 'ذكر ♂' : member.gender === 'girl' ? 'أنثى ♀' : (member.gender === 'nosex' ? 'غير محدد' : null);
  var genderRow = (showGender && genderVal !== null)
    ? '<div style="display:flex;align-items:center;justify-content:space-between;padding:11px 0;border-bottom:1px solid #e2e8f0;"><span style="color:#64748b;font-weight:700;font-size:13px;"><i class="fas fa-venus-mars" style="width:20px;color:#3b82f6;"></i> الجنس</span><span style="color:#1e293b;font-weight:800;font-size:13px;">' + genderVal + '</span></div>'
    : '';

  var memberCountryObj = (member.country && showLocation) ? WORLD_COUNTRIES.find(function(c) { return c.code === member.country; }) : null;
  var locationRow = memberCountryObj
    ? '<div style="display:flex;align-items:center;justify-content:space-between;padding:11px 0;border-bottom:1px solid #e2e8f0;"><span style="color:#64748b;font-weight:700;font-size:13px;"><i class="fas fa-map-marker-alt" style="width:20px;color:#10b981;"></i> الدولة</span><span style="color:#1e293b;font-weight:800;font-size:13px;">' + memberCountryObj.flag + ' ' + memberCountryObj.name + '</span></div>'
    : '';
  var memberAgeLabel = (showAge && memberAge !== null) ? (memberAge + ' سنة') : '';
  var genderLabel = (showGender && genderVal !== null) ? genderVal : '';
  var demographicsRow = genderRow + ageRow;
  var profileCoverAccent = (showGender && member.gender === 'boy')
    ? 'boy'
    : (showGender && member.gender === 'girl')
      ? 'girl'
      : 'neutral';
  var profileCoverInfoHtml = buildProfileCoverInfoHtml(
    profileCoverAccent,
    (showGender && genderVal !== null) ? genderVal : '',
    (showAge && memberAge !== null) ? (memberAge + ' سنة') : '',
    memberCountryObj ? (memberCountryObj.flag + ' ' + memberCountryObj.name) : ''
  );

  var currentRoomObj = ROOMS.find(function(r) { return r.id === currentRoom; });
  var lastSeenColor = member.status === 'online' ? '#22c55e' : '#94a3b8';
  var lastSeenText = member.status === 'online' ? 'متصل الآن' : 'منذ فترة قصيرة';
  var roomNameStr = member.status === 'online' ? (currentRoomObj ? currentRoomObj.name : 'الغرفة العامة') : 'غير متصل';

  var bioContent = member.bioText
    ? '<div style="font-size:13px;color:#1e293b;line-height:1.9;background:#fff;border-radius:12px;padding:14px;border:1.5px solid #e2e8f0;white-space:pre-wrap;">' + escapeHtml(member.bioText) + '</div>'
    : '<div style="text-align:center;padding:24px 10px;color:#94a3b8;"><i class="fas fa-user-edit" style="font-size:36px;opacity:0.18;display:block;margin-bottom:10px;"></i><p style="font-size:12px;">لا توجد معلومات بعد</p></div>';

  var bannerHtmlForProfile = member.bannerUrl
    ? '<div style="width:100%;border-radius:12px;overflow:hidden;margin:10px 0;border:2px solid #e2e8f0;"><img src="' + member.bannerUrl + '" style="width:100%;max-height:130px;object-fit:cover;display:block;" /></div>'
    : '';

  var myInfoTabBtn = isMe
    ? '<div style="color:#666;font-weight:600;font-size:11px;cursor:pointer;padding:4px 5px;border-radius:7px;display:flex;align-items:center;gap:2px;white-space:nowrap;" onclick="showProfileTab(\'myinfo\')" id="tab-myinfo"><i class="fas fa-user-edit"></i><span class="tab-label-text">معلوماتي</span></div>'
    : '';
  var friendsTabBtn = (showFriends || isMe)
    ? '<div style="color:#666;font-weight:600;font-size:11px;cursor:pointer;padding:4px 5px;border-radius:7px;display:flex;align-items:center;gap:2px;white-space:nowrap;" onclick="showProfileTab(\'friends\')" id="tab-friends"><i class="fas fa-user-friends"></i><span class="tab-label-text">الأصدقاء</span></div>'
    : '';
  var giftsTabBtn = '<div style="color:#666;font-weight:600;font-size:11px;cursor:pointer;padding:4px 5px;border-radius:7px;display:flex;align-items:center;gap:2px;white-space:nowrap;" onclick="showProfileTab(\'gifts\')" id="tab-gifts"><i class="fas fa-gift"></i><span class="tab-label-text">الهدايا</span></div>';

  // ===== بناء HTML الملف الشخصي =====
  content.innerHTML = '<div id="profile-container" style="display:flex;flex-direction:column;">' + '<div style="position:relative;background:' + coverImage + ';background-size:cover;background-position:center;overflow:hidden;padding:0;margin:0;height:290px;min-height:290px;max-height:290px;display:block;flex-shrink:0;">'

    + '<div style="position:absolute;inset:0;background:linear-gradient(to bottom,transparent 30%,rgba(0,0,0,0.72) 100%);pointer-events:none;"></div>'
    + coverEditHTML
    + editBtn
    + profileTopBtns
    // زر الإغلاق
    + '<button onclick="closeProfileModal()" style="position:absolute;top:12px;left:' + (isMe ? '10px' : '10px') + ';z-index:300;cursor:pointer;border:none;outline:none;background:rgba(0,0,0,0.28);color:white;border-radius:50%;width:32px;height:32px;font-size:15px;display:flex;align-items:center;justify-content:center;transition:all 0.2s;" onmouseover="this.style.background=\'rgba(239,68,68,0.7)\'" onmouseout="this.style.background=\'rgba(0,0,0,0.28)\'"><i class="fas fa-times"></i></button>'
    // الأفاتار - داخل الغلاف في الأسفل
    + '<div style="position:absolute;bottom:12px;right:14px;z-index:20;">'
    + '<div style="position:relative;display:inline-block;flex-shrink:0;">'
    + '<div class="member-avatar avsex ' + member.gender + '" style="' + (member.avatarUrl ? 'background:' + member.color + ';' : buildDefaultAvatarStyle(member.gender, member.color)) + 'width:110px;height:110px;font-size:40px;border:4px solid white;box-shadow:0 8px 26px rgba(0,0,0,0.4);position:relative;">'

    + avatarImg
    + '</div>'
    + avatarEditHTML
    + '</div>'
    + '</div>'
    // الاسم والرتبة - في أسفل الغلاف مع مسافة كافية
    + '<div style="position:absolute;bottom:70px;right:142px;z-index:20;flex:1;min-width:0;">'

    + '<div style="display:flex;align-items:center;gap:5px;margin-bottom:6px;transform:translateY(12px);">' + rankImgForProfile + '<span style="font-size:12px;color:rgba(255,255,255,0.9);font-weight:800;">' + (member.role || 'عضو') + '</span></div>'
    + '<div style="display:flex;align-items:center;gap:6px;position:relative;transform:translateY(12px);">'
    + '<div id="profile-cover-name-' + member.id + '" style="' + coverNameStyle + '">' + escapeHtml(member.name) + '</div>'
    + (canEditOthers && !isMe ? '<button onclick="event.stopPropagation();_inlineEditName(\'' + member.id + '\')" id="inline-name-pencil-btn" title="تغيير الاسم" style="display:none;background:rgba(255,255,255,0.15);border:1px solid rgba(255,255,255,0.3);border-radius:50%;width:24px;height:24px;color:rgba(255,255,255,0.8);font-size:10px;cursor:pointer;align-items:center;justify-content:center;flex-shrink:0;transition:all 0.2s;" onmouseover="this.style.background=\'rgba(255,255,255,0.35)\'" onmouseout="this.style.background=\'rgba(255,255,255,0.15)\'"><i class="fas fa-pen"></i></button>' : '')
    
    + '</div>'
    + profileCoverInfoHtml
    + '</div>'
    + '<div id="profile-cover-status-wrap-' + member.id + '" style="position:absolute;bottom:14px;right:142px;left:56px;z-index:20;text-align:right;' + (member.statusText ? '' : 'display:none;') + '"><div id="profile-cover-status-' + member.id + '" style="font-size:11px;color:rgba(255,255,255,0.82);background:rgba(0,0,0,0.28);border-radius:16px;padding:5px 10px;display:inline-block;max-width:100%;white-space:normal;overflow-wrap:anywhere;word-break:break-word;line-height:1.55;">' + escapeHtml(member.statusText || '') + '</div></div>'
    + '</div>'

    // ===== المحتوى الرئيسي =====
    + '<div style="background:#fff;margin-top:0;flex:1;">'
    // الشريط المحذوف
        + (function() { return ''; })()
    // شريط التبويبات العادي
        + '<div id="profile-tabs-normal" style="display:flex;gap:0;border-bottom:2px solid #f1f5f9;background:#fff;padding:0 4px;overflow-x:auto;flex-shrink:0;margin-top:0;padding-top:0;">'
    + '<button onclick="showProfileTab(\'info\')" id="tab-info" style="flex:1;padding:10px 4px;background:transparent;border:none;border-bottom:2.5px solid #64748b;margin-bottom:-2px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all 0.2s;"><i class=\"fas fa-info-circle\" style=\\\"font-size:16px;color:#64748b;\\\"></i></button>'
        + (isMe ? '<button onclick="showProfileTab(\'myinfo\')" id="tab-myinfo" style="flex:1;padding:10px 4px;background:transparent;border:none;border-bottom:2.5px solid transparent;margin-bottom:-2px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all 0.2s;"><i class=\"fas fa-user-edit\" style=\\\"font-size:16px;color:#94a3b8;\\\"></i></button>' : '')
        + ((showFriends || isMe) ? '<button onclick="showProfileTab(\'friends\')" id="tab-friends" style="flex:1;padding:10px 4px;background:transparent;border:none;border-bottom:2.5px solid transparent;margin-bottom:-2px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all 0.2s;"><i class=\"fas fa-user-friends\" style=\\\"font-size:16px;color:#94a3b8;\\\"></i></button>' : '')
        + '<button onclick="showProfileTab(\'gifts\')" id="tab-gifts" style="flex:1;padding:10px 4px;background:transparent;border:none;border-bottom:2.5px solid transparent;margin-bottom:-2px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all 0.2s;"><i class=\"fas fa-gift\" style=\\\"font-size:16px;color:#94a3b8;\\\"></i></button>'
        + '</div>'
    // شريط تبويبات وضع التعديل
    + '<div id="profile-tabs-edit" style="display:none;gap:6px;margin-bottom:14px;">'
    + '<button id="edit-tab-account" onclick="switchEditTab(\'account\')" style="flex:1;padding:8px 6px;background:#f1f5f9;color:#475569;border:none;border-radius:12px;font-family:Almarai,sans-serif;font-size:11px;font-weight:800;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:4px;"><i class=\"fas fa-user-cog\\\"></i> ' + (isMe ? 'حساب' : 'إجراءات') + '</button>'
    + '<button id="edit-tab-more" onclick="switchEditTab(\'more\')" style="flex:1;padding:8px 6px;background:#f1f5f9;color:#64748b;border:none;border-radius:12px;font-family:Almarai,sans-serif;font-size:11px;font-weight:700;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:4px;"><i class="fas fa-ellipsis-h"></i> المزيد</button>'
    + '</div>'
    // محتوى التبويبات
    + '<div id="profile-tab-content" style="padding:0 12px 16px;margin-top:0;">'
    // تبويب المعلومات
    + '<div id="info-content" style="background:#f8fafc;border-radius:14px;padding:0;margin-bottom:16px;box-shadow:0 2px 8px rgba(0,0,0,0.04);">'
    + '<div style="padding:14px;margin-top:12px;">'
    + '<div id="profile-song-row-info-' + member.id + '" style="display:flex;align-items:center;justify-content:space-between;padding:11px 0;border-bottom:1px solid #e2e8f0;"><span style="color:#64748b;font-weight:700;font-size:13px;"><i class="fas fa-music" style="width:20px;color:#8b5cf6;"></i> موسيقى الملف</span>' + (member.profileSong ? '<button id="profile-info-song-btn-' + member.id + '" onclick="_toggleProfileInfoSong(\'' + member.id + '\')" style="width:34px;height:34px;border-radius:50%;background:linear-gradient(135deg,#8b5cf6,#7c3aed);border:none;color:white;font-size:13px;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(139,92,246,0.4);transition:all 0.25s;"><i id="profile-info-song-icon-' + member.id + '" class="fas fa-play"></i></button>' : '<span style="font-size:12px;color:#94a3b8;font-weight:600;">لا يوجد</span>') + '</div>'
    + (false ? '<div id="profile-song-row-info" style="display:flex;align-items:center;justify-content:space-between;padding:11px 0;border-bottom:1px solid #e2e8f0;"><span style="color:#64748b;font-weight:700;font-size:13px;"><i class="fas fa-music" style="width:20px;color:#8b5cf6;"></i> موسيقى الملف</span><button id="profile-info-song-btn-' + member.id + '" onclick="_toggleProfileInfoSong(\'' + member.id + '\')" style="width:34px;height:34px;border-radius:50%;background:linear-gradient(135deg,#8b5cf6,#7c3aed);border:none;color:white;font-size:13px;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(139,92,246,0.4);transition:all 0.25s;"><i id="profile-info-song-icon-' + member.id + '" class="fas fa-play"></i></button></div>' : '')
    + (false ? '<div style="display:flex;align-items:center;justify-content:space-between;padding:10px 0;border-bottom:1px solid #e2e8f0;"><span style="font-size:13px;color:#64748b;font-weight:700;"><i class="fas fa-circle-dot" style="width:20px;color:#22c55e;"></i> الحالة</span><span id="profile-status-text-' + member.id + '" style="font-size:13px;color:#1e293b;font-weight:800;">' + escapeHtml(member.statusText) + '</span></div>' : '')
    + demographicsRow + locationRow
    + '<div style="display:flex;align-items:center;justify-content:space-between;padding:10px 0;border-bottom:1px solid #e2e8f0;"><span style="color:#64748b;font-weight:700;font-size:13px;"><i class="fas fa-calendar-alt" style="width:20px;color:#f59e0b;"></i> الانضمام</span><span style="color:#1e293b;font-weight:800;font-size:13px;">' + joinDate + '</span></div>'
    + '<div style="display:flex;align-items:center;justify-content:space-between;padding:10px 0;' + (!isMe ? 'border-bottom:1px solid #e2e8f0;' : '') + '"><span style="color:#64748b;font-weight:700;font-size:13px;"><i class="fas fa-circle" style="width:20px;color:' + lastSeenColor + ';font-size:9px;"></i> الحالة</span><span style="color:' + lastSeenColor + ';font-weight:800;font-size:13px;">' + lastSeenText + '</span></div>'
    + (!isMe ? '<div style="display:flex;align-items:center;justify-content:space-between;padding:10px 0;"><span style="color:#64748b;font-weight:700;font-size:13px;"><i class="fas fa-door-open" style="width:20px;color:#2563eb;"></i> الغرفة</span><span style="color:#1e293b;font-weight:800;font-size:13px;">' + roomNameStr + '</span></div>' : '')
    + '</div>'
    // Bio - تم حذف قسم معلوماتي من هنا لأنه يظهر في تبويب منفصل
    // بانر
    + (bannerHtmlForProfile ? '<div style="padding:0 14px 14px;">' + bannerHtmlForProfile + '</div>' : '')
    // أغنية الملف
    + (member.profileSong ? '<div id="profile-song-row" style="padding:0 14px 14px;"></div>' : '')
    + '</div>'
    // تبويب معلوماتي
    + '<div id="myinfo-content" style="display:none;background:#f8fafc;border-radius:14px;padding:14px;margin-bottom:16px;box-shadow:0 2px 8px rgba(0,0,0,0.04);">'
    + '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:10px;">'
    + '<h4 style="color:#1e293b;margin:0;font-size:14px;font-weight:800;"><i class="fas fa-user-edit" style="color:#7c3aed;margin-left:7px;"></i>معلوماتي</h4>'
    + '</div>'
    + '<div id="myinfo-bio-display2">' + bioContent + '</div>'
    + '</div>'
    // تبويبات الأصدقاء والهدايا
    + buildProfileTabsHTML(isMe, showFriends, showGifts, member)
    + '</div>'
    + '</div>'
    + '</div>';

  // ===== حقن شريط العقوبة =====
  var isAdmin = currentUser && (currentUser.role === 'مالك' || currentUser.role === 'سوبر' || currentUser.role === 'أدمن');
  // نحقن شريط العقوبة بعد بناء المحتوى مباشرة
  setTimeout(function() {
    var punishBannerHTML = buildPunishBannerHTML(member.id, isAdmin);
    if (punishBannerHTML) {
      var tabsBar = document.getElementById('profile-tabs-normal');
      if (tabsBar && tabsBar.parentNode) {
        var existing = document.getElementById('punish-banner-' + member.id);
        if (!existing) {
          var bannerDiv = document.createElement('div');
          bannerDiv.innerHTML = punishBannerHTML;
          var bannerNode = bannerDiv.firstChild;
          tabsBar.parentNode.insertBefore(bannerNode, tabsBar);
        }
      }
    }
  }, 100);


  modal.style.display = 'flex';
  modal.style.zIndex = '99999';
  modal.style.position = 'fixed';
  var modalIn = modal.querySelector('.profile_modal_in');
  if (modalIn) {
    modalIn.style.zIndex = '99999';
    modalIn.style.position = 'relative';
    modalIn.style.width = '100%';
    modalIn.style.maxWidth = '100%';
    modalIn.style.height = '100%';
    modalIn.style.maxHeight = '100dvh';
    modalIn.style.borderRadius = '0';
    modalIn.style.overflowY = 'auto';
  }

  // تفعيل تبويب المعلومات
  showProfileTab('info');

  // حقن زر اللايك داخل الغلاف (أسفل اليسار) - يظهر لجميع المستخدمين
  if (true) {
    setTimeout(function() {
      // محاولة إيجاد div الغلاف بعدة طرق
      var coverDiv = null;
      var profileContainer = document.getElementById('profile-container');
      if (profileContainer) {
        // البحث عن غلاف الملف الشخصي بعدة طرق
        coverDiv = profileContainer.querySelector('div[style*="height:290px"]');
        if (!coverDiv) coverDiv = profileContainer.querySelector('div[style*="min-height:290px"]');
        if (!coverDiv) coverDiv = profileContainer.querySelector('div[style*="max-height:290px"]');
        if (!coverDiv) coverDiv = profileContainer.firstElementChild;
        if (!coverDiv) {
          var divs = profileContainer.querySelectorAll('div');
          for (var di = 0; di < divs.length; di++) {
            var dStyle = divs[di].style;
            if (dStyle.minHeight === '290px' || dStyle.height === '290px' || dStyle.maxHeight === '290px') {
              coverDiv = divs[di]; break;
            }
          }
        }
        // طريقة أخيرة: أول child مباشر للـ profile-container
        if (!coverDiv && profileContainer.children.length > 0) {
          coverDiv = profileContainer.children[0];
        }
      }
      if (coverDiv) {
        var existingLikeBtn = document.getElementById('cover-like-btn-' + member.id);
        if (existingLikeBtn) existingLikeBtn.remove();
        var alreadyLiked = member.likedBy && currentUser && member.likedBy.includes(currentUser.id);
        var likeBtnWrap = document.createElement('div');
        likeBtnWrap.id = 'cover-like-btn-' + member.id;
        likeBtnWrap.style.cssText = 'position:absolute;bottom:14px;left:14px;z-index:25;display:flex;flex-direction:column;align-items:center;gap:3px;cursor:pointer;transition:transform 0.2s;';
        likeBtnWrap.title = 'إعجاب';
        likeBtnWrap.innerHTML = '<img id="like-icon-' + member.id + '" src="' + (alreadyLiked ? 'https://www.ap9ap.com/default_images/prolike/proliked.svg' : 'https://www.ap9ap.com/default_images/prolike/prolike.svg') + '" style="width:20px;height:20px;object-fit:contain;filter:drop-shadow(0 1px 3px rgba(0,0,0,0.6));transition:transform 0.2s;border-radius:50%;display:block;"/><span id="like-count-profile-' + member.id + '" style="font-size:10px;font-weight:900;color:white;text-shadow:0 1px 4px rgba(0,0,0,0.7);line-height:1;background:rgba(0,0,0,0.38);padding:2px 7px;border-radius:20px;margin-top:1px;">' + (member.likes || 0) + '</span>';
        likeBtnWrap.addEventListener('click', function() { toggleLikeMember(member.id); });
        likeBtnWrap.addEventListener('mouseover', function() { this.style.transform='scale(1.15)'; });
        likeBtnWrap.addEventListener('mouseout', function() { this.style.transform='scale(1)'; });
                coverDiv.style.position = 'relative';
          coverDiv.appendChild(likeBtnWrap);
      }
    }, 120);
  }

  // تطبيق اللمعة + أغنية الملف
  setTimeout(function() {
    var coverNameEl = document.getElementById('profile-cover-name-' + member.id);
    if (coverNameEl) {
      applySparkleToElement(coverNameEl, member.nameSparkle || 'none', 'white', member.nameFont, member.nameFontWeight);
    }
    if (member.profileSong) {
      _injectSongButtonInProfile(member);
    }
  }, 120);
}

function buildGiftsTabContent(member) {
  if (!member) return '<div style="text-align:center;padding:30px 10px;color:#94a3b8;"><i class="fas fa-gift" style="font-size:40px;opacity:0.2;display:block;margin-bottom:12px;"></i><p style="font-size:13px;">لا توجد هدايا بعد</p></div>';
  var gifts = member.receivedGifts || [];
  if (gifts.length === 0) {
    return '<div style="text-align:center;padding:30px 10px;color:#94a3b8;"><i class="fas fa-gift" style="font-size:40px;opacity:0.2;display:block;margin-bottom:12px;"></i><p style="font-size:13px;">لا توجد هدايا بعد</p></div>';
  }

  // إجمالي الهدايا = مجموع العدادات
  var totalCount = gifts.reduce(function(sum, g) { return sum + (g.count || 1); }, 0);

  var html = '<div style="padding:16px;border-bottom:1px solid #e2e8f0;display:flex;align-items:center;justify-content:space-between;">';
  html += '<h4 style="color:#1e293b;margin:0;font-size:15px;font-weight:800;"><i class="fas fa-gift" style="color:#f59e0b;margin-left:8px;"></i>الهدايا المستلمة</h4>';
  html += '<span style="background:#fef3c7;color:#92400e;padding:4px 12px;border-radius:20px;font-size:12px;font-weight:800;">' + totalCount + ' هدية</span>';
  html += '</div>';
  html += '<div style="padding:14px;display:flex;flex-wrap:wrap;gap:10px;">';

  gifts.slice(0, 20).forEach(function(g) {
    var count = g.count || 1;
    html += '<div style="display:flex;flex-direction:column;align-items:center;gap:5px;background:#fef9ee;border:1.5px solid #fde68a;border-radius:14px;padding:10px 12px;min-width:70px;max-width:80px;position:relative;">';
    // العداد في الزاوية
    if (count > 1) {
      html += '<div style="position:absolute;top:-8px;right:-8px;background:#ef4444;color:white;border-radius:50%;width:20px;height:20px;font-size:10px;font-weight:900;display:flex;align-items:center;justify-content:center;border:2px solid white;font-family:Cairo,sans-serif;">×' + count + '</div>';
    }
    // الإيموجي
    html += '<span style="font-size:28px;line-height:1;">' + (g.emoji || '🎁') + '</span>';
    // اسم الهدية
    html += '<span style="font-size:10px;font-weight:700;color:#92400e;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;">' + escapeHtml(g.name || 'هدية') + '</span>';
    // اسم المرسل
    html += '<span style="font-size:9px;color:#64748b;text-align:center;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;max-width:100%;">من: <strong>' + escapeHtml(g.from || '؟') + '</strong></span>';
    html += '</div>';
  });

  html += '</div>';
  return html;
}
window.buildGiftsTabContent = buildGiftsTabContent;

function buildFriendsTabContent(isMe, member) {
  var listItems = isMe ? friends.slice() : friends.filter(function(f) {
    return f.id !== (member && member.id) && f.id !== (currentUser && currentUser.id);
  });

  if (listItems.length === 0) {
    return '<div style="color:#94a3b8;font-size:13px;text-align:center;padding:20px 0;"><i class="fas fa-user-friends" style="font-size:40px;opacity:0.2;display:block;margin-bottom:10px;"></i>لا يوجد أصدقاء</div>';
  }

  // شبكة أيقونات: كل صديق = أفاتار + اسم مقتطع
  var html = '<div id="friends-tab-grid" style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px;padding:4px 0;">';

  listItems.forEach(function(f) {
    var statusColor = f.status === 'online' ? '#22c55e' : f.status === 'away' ? '#f59e0b' : '#ef4444';
    var avatarInner = '';
    if (f.avatarUrl) {
      avatarInner = '<img src="' + f.avatarUrl + '" style="width:100%;height:100%;border-radius:50%;object-fit:cover;z-index:1;">';
    } else if (f.gender === 'boy') {
      avatarInner = '<img src="https://www.ap9ap.com/default_images/avatar/default_male.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">';
    } else if (f.gender === 'girl') {
      avatarInner = '<img src="https://www.ap9ap.com/default_images/avatar/default_female.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">';
    } else {
      avatarInner = '<span style="font-size:13px;color:white;font-weight:700;">' + getInitials(f.name) + '</span>';
    }

    html += '<div class="friend-tab-item" data-friend-id="' + f.id + '" data-is-me="' + (f.isMe ? '1' : '0') + '" style="display:flex;flex-direction:column;align-items:center;gap:5px;cursor:pointer;padding:6px 4px;border-radius:12px;transition:background 0.15s;" onmouseover="this.style.background=\'#f1f5f9\'" onmouseout="this.style.background=\'transparent\'">';
    // الأفاتار
    html += '<div style="position:relative;flex-shrink:0;">';
    html += '<div class="member-avatar avsex ' + f.gender + '" style="' + (f.avatarUrl ? 'background:' + f.color + ';' : buildDefaultAvatarStyle(f.gender, f.color)) + 'width:46px;height:46px;font-size:16px;margin:0;position:relative;">';
    html += avatarInner;
    html += buildLevelBadge(f.xp || 0);
    html += '</div>';
    // نقطة الحالة
    html += '<span style="position:absolute;bottom:0;right:0;width:11px;height:11px;border-radius:50%;background:' + statusColor + ';border:2px solid #fff;"></span>';
    html += '</div>';
    // الاسم المقتطع
    html += '<div style="font-size:' + getUniformNameSize(f.nameFont, 11) + 'px;font-weight:' + (f.nameFont ? getFontWeight(f.nameFont) : 700) + ';color:#1e293b;text-align:center;width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.35;' + (f.nameFont ? 'font-family:\'' + f.nameFont + '\',Almarai,sans-serif;font-size-adjust:0.58;' : '') + '">' + escapeHtml(f.name) + '</div>';
    html += '</div>';
  });

  html += '</div>';
  return html;
}
window.buildFriendsTabContent = buildFriendsTabContent;

function buildFriendsList() {
  if (friends.length === 0) return '<div style="color: #94a3b8; font-size: 13px; text-align: center; padding: 20px 0;"><i class="fas fa-user-friends" style="font-size: 40px; opacity: 0.2; display: block; margin-bottom: 10px;"></i>لا يوجد أصدقاء بعد</div>';
  let html = '<div style="display: flex; flex-direction: column; gap: 6px;">';
  friends.forEach(function(f) {
    const member = members.find(m => m.id === f.id);
    const statusColor = f.status === 'online' ? '#22c55e' : f.status === 'away' ? '#f59e0b' : '#ef4444';
    const statusText = f.status === 'online' ? 'متصل' : f.status === 'away' ? 'بعيد' : 'مشغول';
    const safeName = f.name.replace(/\\/g, '').replace(/'/g, '');
    html += '<div style="display:flex;align-items:center;gap:10px;padding:8px 10px;border-radius:10px;background:#fff;border:1px solid #f1f5f9;cursor:pointer;transition:background 0.15s;" onmouseover="this.style.background=\'#f8fafc\'" onmouseout="this.style.background=\'#fff\'" onclick="showMemberPopup(members.find(function(x){return x.id===\'' + f.id + '\';}) || {id:\'' + f.id + '\',name:\'' + safeName + '\',color:\'' + f.color + '\',gender:\'' + f.gender + '\'})">';
    html += '<div style="position:relative;flex-shrink:0;">';
    html += '<div class="member-avatar avsex ' + f.gender + '" style="' + (f.avatarUrl ? 'background:' + f.color + ';' : buildDefaultAvatarStyle(f.gender, f.color)) + 'width:34px;height:34px;font-size:13px;margin:0;position:relative;">';
    html += f.avatarUrl ? '<img src="' + f.avatarUrl + '" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">' : ((f.gender === 'boy') ? '<img src="https://www.ap9ap.com/default_images/avatar/default_male.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">' : (f.gender === 'girl') ? '<img src="https://www.ap9ap.com/default_images/avatar/default_female.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">' : getInitials(f.name));
    html += buildLevelBadge(f.xp || 0);
    html += '</div>';
    html += '<span style="position:absolute;bottom:-1px;right:-1px;width:9px;height:9px;border-radius:50%;background:' + statusColor + ';border:1.5px solid #fff;"></span>';
    html += '</div>';
    html += '<div style="flex:1;min-width:0;">';
    html += '<div style="display:flex;align-items:center;gap:4px;"><div style="font-size:' + getUniformNameSize(f.nameFont, 13) + 'px;font-weight:' + (f.nameFont ? getFontWeight(f.nameFont) : 900) + ';color:#1e293b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:1;min-width:0;line-height:1.35;' + (f.nameFont ? 'font-family:\'' + f.nameFont + '\',Almarai,sans-serif;font-size-adjust:0.58;' : '') + '">' + escapeHtml(f.name) + '</div>' + buildRankIcon(f.role || 'عضو', 13) + '</div>';
    html += '<div style="font-size:11px;color:' + statusColor + ';font-weight:700;margin-top:1px;">' + statusText + '</div>';
    html += '</div>';
    html += '<i class="fas fa-comment" style="color:#cbd5e1;font-size:12px;flex-shrink:0;"></i>';
    html += '</div>';
  });
  html += '</div>';
  return html;
}

function closeProfileModal() {
  var profileModal = document.getElementById('profile_modal');
  profileModal.style.display = 'none';
  profileModal.style.zIndex = '';
  profileModal.style.position = '';
  // إيقاف أغنية الملف الشخصي عند الإغلاق
  if (typeof _stopProfileSong === 'function') _stopProfileSong();
}

// إغلاق نافذة الحساب المنبثثة إن كانت مفتوحة
function closeMyAccountPopup() {
  const p = document.getElementById('my-account-popup');
  if (p) p.remove();
}
window.closeMyAccountPopup = closeMyAccountPopup;

// ===== الرسائل الخاصة المحسّنة =====
function openPrivateChat(userId) {
  closeProfileModal();
  closeAllHeaderDropdowns();
  closeMyAccountPopup();
  const member = members.find(m => m.id === userId);
  if (!member) return;

  const modal = document.getElementById('private_modal');
  const content = document.getElementById('private_content');

  let conversation = privateMessages.find(c => c.userId === userId);
  if (!conversation) {
    conversation = {
      userId: userId,
      userName: member.name,
      userColor: member.color,
      userGender: member.gender,
      userRole: member.role || 'عضو',
      messages: [],
      unread: 0
    };
    privateMessages.push(conversation);
  }

  activePrivateChat = userId;
  conversation.unread = 0;
  updatePrivateBadge();

  const statusText = member.status === 'online' ? 'متصل الآن' : member.status === 'away' ? 'بعيد' : 'مشغول';
  const statusColor = member.status === 'online' ? '#22c55e' : member.status === 'away' ? '#f59e0b' : '#ef4444';

  content.innerHTML = `
    <div class="pm-header">
      <div class="pm-header-info">
        <div class="pm-avatar avsex ${member.gender}" style="${member.avatarUrl ? 'background:' + member.color + ';' : buildDefaultAvatarStyle(member.gender, member.color)} cursor:pointer;" onclick="closePrivateModal(); setTimeout(() => showMemberProfile(members.find(m => m.id === '${member.id}') || ${JSON.stringify(member).replace(/"/g, '&quot;')}), 100);">
          ${member.avatarUrl ? '<img src="' + member.avatarUrl + '" style="width:100%;height:100%;border-radius:50%;object-fit:cover;z-index:1;">' : (member.gender === 'boy') ? '<img src="https://www.ap9ap.com/default_images/avatar/default_male.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">' : (member.gender === 'girl') ? '<img src="https://www.ap9ap.com/default_images/avatar/default_female.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">' : getInitials(member.name)}
        </div>
        <div class="pm-header-text">
          <div class="pm-name" id="pm-name-${member.id}" style="${member.nameFont ? getFontStyle(member.nameFont) : ''}font-weight:900;color:${member.nameColor || member.color};">${escapeHtml(member.name)}</div>
          <div class="pm-status" style="color:${statusColor};">
            <i class="fas fa-circle" style="font-size:7px;"></i> ${statusText}
          </div>
        </div>
      </div>
      <div class="pm-header-controls">
        <button class="pm-ctrl-btn" id="pm-maximize-btn-${userId}" onclick="togglePMFullscreen('${userId}')" title="تكبير">
          <i class="fas fa-expand"></i>
        </button>
        <button class="pm-ctrl-btn" onclick="togglePMSettings(event, '${userId}')" title="إعدادات">
          <i class="fas fa-cog"></i>
        </button>
        <button class="pm-ctrl-btn pm-ctrl-close" onclick="closePrivateModal()" title="إغلاق"><i class="fas fa-times"></i></button>
      </div>
      <div class="pm-settings-dropdown" id="pm-settings-dropdown-${userId}">
        <div class="pm-settings-item" onclick="ignoreUserPM('${userId}')">
          <i class="fas fa-ban"></i> إضافة للتجاهل
        </div>
        <div class="pm-settings-item danger" onclick="reportUserPM('${userId}')">
          <i class="fas fa-flag"></i> إبلاغ عن المستخدم
        </div>
        <div class="pm-settings-item danger" onclick="deletePMConversationFromHeader('${userId}')">
          <i class="fas fa-trash"></i> حذف المحادثة
        </div>
      </div>
    </div>

    <div class="pm-messages" id="pm-messages-${userId}">
      ${conversation.messages.length === 0
        ? '<div class="pm-empty"><i class="fas fa-comment-dots"></i><p>ابدأ المحادثة الآن!</p></div>'
        : conversation.messages.map((msg, i) => renderPrivateMessage(msg, i, userId)).join('')
      }
    </div>

    <div class="pm-reply-preview" id="pm-reply-preview-${userId}" style="display:none;">
      <div class="pm-reply-content">
        <div class="pm-reply-author" id="pm-reply-author-${userId}"></div>
        <div class="pm-reply-text" id="pm-reply-text-${userId}"></div>
      </div>
      <button onclick="cancelPrivateReply('${userId}')" class="pm-cancel-reply">
        <i class="fas fa-times"></i>
      </button>
    </div>

    <div class="pm-input-area">
      <div class="pm-emoji-picker" id="pm-emoji-picker-${userId}"></div>
      <div class="pm-input-row">
        <button class="pm-send-btn" onclick="sendPrivateMessage('${userId}')">
          <i class="fas fa-paper-plane"></i>
        </button>
        <input type="text"
               id="pm-input-${userId}"
               class="pm-input"
               placeholder="اكتب رسالتك الخاصة..."
               onkeydown="if(event.key==='Enter') sendPrivateMessage('${userId}')"
               autocomplete="off" />
        <button class="pm-emoji-toggle" onclick="togglePrivateEmoji('${userId}')">😊</button>
        <button class="pm-plus-btn" onclick="showPMTools('${userId}')" title="أدوات"><i class="fas fa-plus"></i></button>
      </div>
    </div>
  `;

  const pmEmojiPicker = document.getElementById('pm-emoji-picker-' + userId);
  if (pmEmojiPicker) {
    EMOJIS.forEach(emoji => {
      const btn = document.createElement('button');
      btn.className = 'emoji-btn';
      btn.textContent = emoji;
      btn.onclick = () => {
        const input = document.getElementById('pm-input-' + userId);
        if (input) { input.value += emoji; input.focus(); }
      };
      pmEmojiPicker.appendChild(btn);
    });
  }

  // دردشة خاصة - الشات العام مرئي في الخلفية
  modal.style.display = 'flex';
  const privCloseBtn = document.getElementById('private-modal-close-btn');
  if (privCloseBtn) privCloseBtn.style.display = 'none';
  // تطبيق اللمعة على اسم العضو في هيدر الخاص
  setTimeout(function() {
    var pmNameEl2 = document.getElementById('pm-name-' + userId);
    if (pmNameEl2) {
      applySparkleToElement(pmNameEl2, member.nameSparkle || 'none', member.nameColor || member.color, member.nameFont, member.nameFontWeight);
    }
  }, 80);
  setTimeout(() => {
    const container = document.getElementById('pm-messages-' + userId);
    if (container) container.scrollTop = container.scrollHeight;
    const input = document.getElementById('pm-input-' + userId);
    if (input) input.focus();
  }, 100);
}

function renderPrivateMessage(msg, index, userId) {
  const isOwn = msg.isOwn;
  const timeStr = formatTime(msg.time);
  const conversation = privateMessages.find(c => c.userId === userId);

  // محتوى الرسالة
  var msgContent = '';
  if (msg.imageUrl) {
    msgContent = '<div onclick="viewPostImage(\'' + msg.imageUrl + '\')" style="cursor:pointer;display:inline-flex;align-items:center;gap:8px;background:rgba(0,0,0,0.06);border-radius:10px;padding:8px 12px;transition:background 0.2s;" onmouseover="this.style.background=\'rgba(0,0,0,0.12)\'" onmouseout="this.style.background=\'rgba(0,0,0,0.06)\'">' 
      + '<div style="width:36px;height:36px;border-radius:50%;background:linear-gradient(135deg,#3b82f6,#1d4ed8);display:flex;align-items:center;justify-content:center;flex-shrink:0;"><i class="fas fa-image" style="color:white;font-size:15px;"></i></div>'
      + '<div><div style="font-size:12px;font-weight:700;color:#1e293b;">صورة</div><div style="font-size:10px;color:#94a3b8;margin-top:1px;">اضغط لعرض الصورة</div></div>'
      + '</div>';
  } else if (msg.text) {
    msgContent = '<div style="font-size:14px;line-height:1.5;word-break:break-word;">' + escapeHtml(msg.text) + '</div>';
  }

  let replyHtml = '';
  if (msg.replyTo) {
    replyHtml = '<div class="pm-replied-msg">'
      + '<div class="pm-replied-author">' + escapeHtml(msg.replyTo.author || '') + '</div>'
      + '<div class="pm-replied-text">' + escapeHtml(msg.replyTo.text) + '</div>'
      + '</div>';
  }

  const readIcon = isOwn
    ? (msg.read
        ? '<span class="pm-read-receipt read"><i class="fas fa-check-double"></i></span>'
        : '<span class="pm-read-receipt sent"><i class="fas fa-check"></i></span>')
    : '';

  function buildAvatar(gender, color, avatarUrl, name) {
    const avatarStyle = avatarUrl
      ? 'background:' + color + ';'
      : buildDefaultAvatarStyle(gender, color);
    let avatarInner;
    if (avatarUrl) {
      avatarInner = '<img src="' + avatarUrl + '" style="width:100%;height:100%;border-radius:50%;object-fit:cover;z-index:1;">';
    } else if (gender === 'boy') {
      avatarInner = '<img src="https://www.ap9ap.com/default_images/avatar/default_male.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">';
    } else if (gender === 'girl') {
      avatarInner = '<img src="https://www.ap9ap.com/default_images/avatar/default_female.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">';
    } else {
      avatarInner = getInitials(name || '?');
    }
    return '<div class="pm-msg-avatar avsex ' + (gender || 'nosex') + '" style="' + avatarStyle + 'width:36px;height:36px;font-size:14px;flex-shrink:0 !important;">'
      + avatarInner + '</div>';
  }

  // أفاتار المستخدم الحالي (أنا) - ثابت في اليمين
  let myAvatar = '';
  if (currentUser) {
    myAvatar = buildAvatar(currentUser.gender, currentUser.color, currentUser.avatarUrl, currentUser.name);
  }

  // أفاتار المراسل - ثابت في اليسار
  let otherAvatar = '';
  if (conversation) {
    const otherMember = members.find(m => m.id === conversation.userId);
    const gender = otherMember ? (otherMember.gender || conversation.userGender || 'nosex') : (conversation.userGender || 'nosex');
    const color = otherMember ? (otherMember.color || conversation.userColor || '#64748b') : (conversation.userColor || '#64748b');
    const avatarUrl = otherMember ? (otherMember.avatarUrl || null) : null;
    const name = conversation.userName || '?';
    otherAvatar = buildAvatar(gender, color, avatarUrl, name);
  }

  // ===== رسائلي (isOwn): أفاتاري ثابت في اليمين =====
  if (isOwn) {
    return '<div class="pm-msg pm-own" id="pm-msg-' + userId + '-' + index + '" style="display:flex;flex-direction:row;align-items:center;justify-content:flex-end;gap:5px;margin-bottom:0;padding:8px 0;border-bottom:1px solid rgba(0,0,0,0.08);">'
      + '<button class="pm-msg-opts-btn" onclick="showPrivateMsgOptions(event,' + index + ',\'' + userId + '\')" style="flex-shrink:0;align-self:center;"><i class="fas fa-ellipsis-v"></i></button>'
      + '<div style="max-width:60%;word-break:break-word;">'
      + replyHtml
      + '<div style="font-size:13px;line-height:1.5;color:#1e293b;text-align:right;">'
      + msgContent
      + '</div>'
      + '<div style="display:flex;align-items:center;justify-content:flex-end;gap:4px;margin-top:1px;"><span style="font-size:10px;color:#94a3b8;">' + timeStr + '</span>' + readIcon + '</div>'
      + '</div>'
      + '<div style="flex-shrink:0;align-self:flex-start;margin-top:2px;">'
      + myAvatar
      + '</div>'
      + '</div>';
  }

  // ===== رسائل الطرف الآخر: أفاتاره يسار =====
  return '<div class="pm-msg pm-other" id="pm-msg-' + userId + '-' + index + '" style="display:flex;flex-direction:row;align-items:center;justify-content:flex-start;gap:5px;margin-bottom:0;padding:8px 0;border-bottom:1px solid rgba(0,0,0,0.08);">'
    + '<div style="flex-shrink:0;align-self:flex-start;margin-top:2px;">'
    + otherAvatar
    + '</div>'
    + '<div style="max-width:60%;word-break:break-word;">'
    + replyHtml
    + '<div style="font-size:13px;line-height:1.5;color:#1e293b;text-align:right;">'
    + msgContent
    + '</div>'
    + '<div style="display:flex;align-items:center;justify-content:flex-start;gap:4px;margin-top:1px;"><span style="font-size:10px;color:#94a3b8;">' + timeStr + '</span></div>'
    + '</div>'
    + '<button class="pm-msg-opts-btn" onclick="showPrivateMsgOptions(event,' + index + ',\'' + userId + '\')" style="flex-shrink:0;align-self:center;"><i class="fas fa-ellipsis-v"></i></button>'
    + '</div>';
}

function showPrivateMsgOptions(e, msgIndex, userId) {
  e.stopPropagation();
  document.querySelectorAll('.pm-options-overlay').forEach(el => el.remove());

  const conversation = privateMessages.find(c => c.userId === userId);
  if (!conversation) return;
  const msg = conversation.messages[msgIndex];
  if (!msg) return;

  // أوفرلي مركزي ثابت في وسط الشاشة دائماً
  const overlay = document.createElement('div');
  overlay.className = 'pm-options-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.35);';

  const menu = document.createElement('div');
  menu.className = 'pm-msg-dropdown';
  menu.style.cssText = 'position:static;display:block;opacity:1;pointer-events:auto;min-width:210px;transform:none;box-shadow:0 12px 40px rgba(0,0,0,0.25);border-radius:14px;overflow:hidden;';

  menu.innerHTML =
    '<div class="pm-dropdown-item" onclick="replyToPrivateMsg(' + msgIndex + ',\'' + userId + '\');document.querySelectorAll(\'.pm-options-overlay\').forEach(el=>el.remove())"><i class="fas fa-reply"></i> رد</div>'
    + '<div class="pm-dropdown-item" onclick="copyPrivateMsg(' + msgIndex + ',\'' + userId + '\');document.querySelectorAll(\'.pm-options-overlay\').forEach(el=>el.remove())"><i class="fas fa-copy"></i> نسخ</div>'
    + (msg.isOwn ? '<div class="pm-dropdown-item danger" onclick="deletePrivateMsg(' + msgIndex + ',\'' + userId + '\');document.querySelectorAll(\'.pm-options-overlay\').forEach(el=>el.remove())"><i class="fas fa-trash"></i> حذف</div>' : '');

  overlay.appendChild(menu);
  overlay.addEventListener('click', ev => { if (ev.target === overlay) overlay.remove(); });
  document.body.appendChild(overlay);
}

function replyToPrivateMsg(msgIndex, userId) {
  const conversation = privateMessages.find(c => c.userId === userId);
  if (!conversation) return;
  const msg = conversation.messages[msgIndex];
  if (!msg) return;

  activePrivateReply = { userId, msg: { ...msg, author: msg.isOwn ? 'أنت' : conversation.userName } };

  const preview = document.getElementById('pm-reply-preview-' + userId);
  const authorEl = document.getElementById('pm-reply-author-' + userId);
  const textEl = document.getElementById('pm-reply-text-' + userId);
  if (preview) preview.style.display = 'flex';
  if (authorEl) authorEl.textContent = 'رد على: ' + (msg.isOwn ? 'أنت' : conversation.userName);
  if (textEl) textEl.textContent = msg.text;

  const input = document.getElementById('pm-input-' + userId);
  if (input) input.focus();
}

function cancelPrivateReply(userId) {
  activePrivateReply = null;
  const preview = document.getElementById('pm-reply-preview-' + userId);
  if (preview) preview.style.display = 'none';
}

function copyPrivateMsg(msgIndex, userId) {
  const conversation = privateMessages.find(c => c.userId === userId);
  if (!conversation) return;
  const msg = conversation.messages[msgIndex];
  if (!msg) return;
  navigator.clipboard.writeText(msg.text).then(() => {
    showNotificationMessage('نسخ', 'تم نسخ الرسالة ✓', 'success');
  }).catch(() => {
    showNotificationMessage('خطأ', 'فشل نسخ الرسالة', 'error');
  });
}

function deletePrivateMsg(msgIndex, userId) {
  const conversation = privateMessages.find(c => c.userId === userId);
  if (!conversation) return;
  conversation.messages.splice(msgIndex, 1);
  openPrivateChat(userId);
}

function togglePrivateEmoji(userId) {
  const picker = document.getElementById('pm-emoji-picker-' + userId);
  if (picker) picker.classList.toggle('open');
}

function showPrivateTyping(userId) {
  const container = document.getElementById('pm-messages-' + userId);
  if (!container || document.getElementById('pm-typing-' + userId)) return;
  const typing = document.createElement('div');
  typing.id = 'pm-typing-' + userId;
  typing.className = 'pm-typing-indicator';
  typing.innerHTML = '<div class="pm-typing-bubble"><div class="typing-dot"></div><div class="typing-dot"></div><div class="typing-dot"></div></div>';
  container.appendChild(typing);
  container.scrollTop = container.scrollHeight;
}

function hidePrivateTyping(userId) {
  const typing = document.getElementById('pm-typing-' + userId);
  if (typing) typing.remove();
}

function updateReadReceipts(userId) {
  const conversation = privateMessages.find(c => c.userId === userId);
  if (!conversation) return;
  conversation.messages.forEach((msg, i) => {
    if (msg.isOwn) {
      msg.read = true;
      const readEl = document.querySelector('#pm-msg-' + userId + '-' + i + ' .pm-read-receipt');
      if (readEl) {
        readEl.className = 'pm-read-receipt read';
        readEl.innerHTML = '<i class="fas fa-check-double"></i>';
      }
    }
  });
}

function reportPrivateMsg(msgIndex, userId) {
  showNotificationMessage('بلاغ', 'تم الإبلاغ عن الرسالة بنجاح، سيتم مراجعتها من قِبل الإدارة.', 'success');
  document.querySelectorAll('.pm-msg-dropdown').forEach(el => el.remove());
}
window.reportPrivateMsg = reportPrivateMsg;

window.replyToPrivateMsg = replyToPrivateMsg;
window.cancelPrivateReply = cancelPrivateReply;
window.copyPrivateMsg = copyPrivateMsg;
window.deletePrivateMsg = deletePrivateMsg;
window.togglePrivateEmoji = togglePrivateEmoji;
window.showPrivateMsgOptions = showPrivateMsgOptions;

// ===== المحاكاة =====
let simTimer = null;
let typingTimer = null;

function simulateMessage() {
  // تم حذف المحاكاة - لا أعضاء تجريبيين
}

function simulateTyping() {
  // تم حذف المحاكاة
}

function showTypingIndicator() {
  if (typingUsers.size > 0) {
    const names = Array.from(typingUsers).join('، ');
    document.getElementById('typing-user').textContent = `${names} يكتب...`;
    typingIndicator.classList.add('visible');
  }
}

function hideTypingIndicator() {
  typingIndicator.classList.remove('visible');
}

// ===== XP كل 10 دقائق =====
let xpTimer = null;
function startXpTimer() {
  if (xpTimer) clearInterval(xpTimer);
  xpTimer = setInterval(function() {
    if (!currentUser) return;
    currentUser.xp = (currentUser.xp || 0) + 2;
    currentUser.gold = (currentUser.gold || 0) + 5;
    const memberObj = members.find(m => m.id === currentUser.id);
    if (memberObj) { memberObj.xp = currentUser.xp; memberObj.gold = currentUser.gold; }
    safeStorage.setItem('fakhr_user', JSON.stringify(currentUser), { sync: false }).catch(() => {});
    // تحديث القوائم لتحديث فقاعة المستوى
    renderMembers();
    if (typeof sidebarTab !== 'undefined' && sidebarTab === 'friends') renderFriendsSidebar();
    if (typeof sidebarTab !== 'undefined' && sidebarTab === 'vip-members') renderVipMembersSidebar();
  }, 10 * 60 * 1000); // كل 10 دقائق
}

function startSimulation() {
  stopSimulation();
  startXpTimer();
  
  const delay = 8000 + Math.random() * 7000;
  simTimer = setTimeout(function tick() {
    if (!currentUser) return;
    simulateMessage();
    const next = 10000 + Math.random() * 15000;
    simTimer = setTimeout(tick, next);
  }, delay);
  
  // محاكاة الرسائل الخاصة - معطلة
}

function simulatePrivateMessage() {
  // تم حذف المحاكاة
}

function stopSimulation() {
  if (simTimer) {
    clearTimeout(simTimer);
    simTimer = null;
  }
  if (typingTimer) {
    clearTimeout(typingTimer);
    typingTimer = null;
  }
}

// ===== حفظ سجل الحسابات المستخدمة من هذا الجهاز =====
function saveAccountToHistory(user) {
  if (!user || !user.id || !user.name) return;
  safeStorage.getItem('fakhr_accounts_history').then(function(raw) {
    var history = [];
    try { if (raw) history = JSON.parse(raw) || []; } catch(e) {}
    // إزالة أي سجل قديم لنفس الـ id
    history = history.filter(function(a) { return a.id !== user.id; });
    // إضافة السجل الجديد في أول القائمة
    history.unshift({
      id: user.id,
      name: user.name,
      role: user.role || 'عضو',
      gender: user.gender || 'nosex',
      color: user.color || '#64748b',
      lastLogin: Date.now(),
      device: navigator.userAgent.includes('Mobile') ? 'هاتف ذكي' : 'كمبيوتر',
      browser: (function() {
        var ua = navigator.userAgent;
        if (ua.includes('Chrome') && !ua.includes('Edg')) return 'Chrome';
        if (ua.includes('Firefox')) return 'Firefox';
        if (ua.includes('Safari') && !ua.includes('Chrome')) return 'Safari';
        if (ua.includes('Edg')) return 'Edge';
        return 'متصفح';
      })()
    });
    // نحتفظ بأحدث 10 حسابات فقط
    if (history.length > 10) history = history.slice(0, 10);
    safeStorage.setItem('fakhr_accounts_history', JSON.stringify(history)).catch(function() {});
  }).catch(function() {});
}
window.saveAccountToHistory = saveAccountToHistory;

// ===== دالة دخول الزوار =====
function showGuestNameModal() {
  var modal = document.getElementById('small_modal');
  var content = document.getElementById('small_modal_content');
  if (!modal || !content) return;
  content.innerHTML = '<div style="padding:24px 20px;">'
    + '<h3 style="text-align:center;color:#1e293b;font-size:20px;font-weight:800;margin-bottom:20px;">دخول كزائر</h3>'
    + '<input type="text" id="guest-name-input" placeholder="اسمك (اختياري)" autocomplete="off" maxlength="20" style="width:100%;padding:13px 14px;border:1.5px solid #e2e8f0;border-radius:12px;font-family:Almarai,sans-serif;font-size:14px;color:#1e293b;outline:none;background:#f8fafc;box-sizing:border-box;margin-bottom:16px;" />'
    + '<button onclick="enterAsGuest()" style="width:100%;padding:14px;background:linear-gradient(135deg,#64748b,#475569);color:white;border:none;border-radius:12px;font-size:15px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;"><i class="fas fa-user"></i> دخول كزائر</button>'
    + '</div>';
  modal.style.display = 'flex';
  setTimeout(function() { var u = document.getElementById('guest-name-input'); if (u) u.focus(); }, 100);
}

function enterAsGuest() {
  // إغلاق المودال إن كان مفتوحاً
  var modal = document.getElementById('small_modal');
  if (modal) modal.style.display = 'none';
  // الاسم من حقل الإدخال أو عشوائي
  var nameInput = document.getElementById('guest-name-input');
  var guestName = (nameInput && nameInput.value.trim()) ? nameInput.value.trim() : 'زائر_' + Math.floor(Math.random() * 9000 + 1000);
  var guestColor = COLORS[Math.floor(Math.random() * COLORS.length)];
  currentUser = {
    id: 'guest_' + Date.now(),
    name: guestName,
    role: 'زائر',
    color: guestColor,
    gender: 'nosex',
    status: 'online',
    xp: 0,
    gold: 0,
    joinDate: Date.now()
  };
  safeStorage.setItem('fakhr_user', JSON.stringify(currentUser), { sync: false }).catch(function() {});
  saveAccountToHistory(currentUser);
  initChat();
}
window.enterAsGuest = enterAsGuest;
window.showGuestNameModal = showGuestNameModal;

// ===== دالة showRegisterModal =====
function showRegisterModal() {
  showRealRegisterModal();
}
window.showRegisterModal = showRegisterModal;

// ===== دالة showRealRegisterModal =====
function showRealRegisterModal() {
  var modal = document.getElementById('small_modal');
  var content = document.getElementById('small_modal_content');
  if (!modal || !content) return;
  content.innerHTML = '<div style="padding:24px 20px;">'
    + '<h3 style="text-align:center;color:#1e293b;font-size:20px;font-weight:800;margin-bottom:20px;">تسجيل حساب جديد</h3>'
    + '<input type="text" id="reg-username" placeholder="اسم المستخدم" autocomplete="off" maxlength="20" style="width:100%;padding:13px 14px;border:1.5px solid #e2e8f0;border-radius:12px;font-family:Almarai,sans-serif;font-size:14px;color:#1e293b;outline:none;background:#f8fafc;box-sizing:border-box;margin-bottom:12px;" />'
    + '<input type="password" id="reg-password" placeholder="كلمة المرور" autocomplete="off" style="width:100%;padding:13px 14px;border:1.5px solid #e2e8f0;border-radius:12px;font-family:Almarai,sans-serif;font-size:14px;color:#1e293b;outline:none;background:#f8fafc;box-sizing:border-box;margin-bottom:12px;" />'
    + '<select id="reg-gender" style="width:100%;padding:13px 14px;border:1.5px solid #e2e8f0;border-radius:12px;font-family:Almarai,sans-serif;font-size:14px;color:#1e293b;outline:none;background:#f8fafc;box-sizing:border-box;margin-bottom:16px;">'
    + '<option value="nosex">جنس غير محدد</option>'
    + '<option value="boy">ذكر</option>'
    + '<option value="girl">أنثى</option>'
    + '</select>'
    + '<button onclick="performRegister()" style="width:100%;padding:14px;background:linear-gradient(135deg,#22c55e,#16a34a);color:white;border:none;border-radius:12px;font-size:15px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;"><i class="fas fa-user-plus"></i> تسجيل</button>'
    + '</div>';
  modal.style.display = 'flex';
  setTimeout(function() { var u = document.getElementById('reg-username'); if (u) u.focus(); }, 100);
}
window.showRealRegisterModal = showRealRegisterModal;

// ===== دالة performRegister إن لم تكن معرفة =====
if (typeof performRegister === 'undefined') {
  function performRegister() {
    var username = document.getElementById('reg-username') ? document.getElementById('reg-username').value.trim() : '';
    var password = document.getElementById('reg-password') ? document.getElementById('reg-password').value.trim() : '';
    var gender   = document.getElementById('reg-gender')   ? document.getElementById('reg-gender').value           : 'nosex';
    if (!username) { showNotificationMessage('تنبيه', 'يرجى إدخال اسم المستخدم', 'error'); return; }
    if (!password || password.length < 4) { showNotificationMessage('تنبيه', 'يرجى إدخال كلمة مرور (4 أحرف على الأقل)', 'error'); return; }
    var modal = document.getElementById('small_modal');
    if (modal) modal.style.display = 'none';
    currentUser = {
      id: 'user_' + Date.now(),
      name: username,
      role: 'عضو',
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      gender: gender,
      status: 'online',
      password: password,
      xp: 0, gold: 0,
      joinDate: Date.now(),
      loginName: username
    };
    saveUserData();
    saveAccountToHistory(currentUser);
    initChat();
  }
  window.performRegister = performRegister;
}

if (typeof performLogin === 'undefined') {
  function performLogin() {
    var username = document.getElementById('login-username') ? document.getElementById('login-username').value.trim() : '';
    var password = document.getElementById('login-password') ? document.getElementById('login-password').value.trim() : '';
    if (!username) { showNotificationMessage('تنبيه', 'يرجى إدخال اسم المستخدم', 'error'); return; }
    if (!password) { showNotificationMessage('تنبيه', 'يرجى إدخال كلمة المرور', 'error'); return; }

    // ===== التحقق من بيانات المالك =====
    if (username === 'admin' && password === 'admin123') {
      var modal = document.getElementById('small_modal');
      if (modal) modal.style.display = 'none';
      var ownerMember = DEMO_MEMBERS.find(function(m) { return m.isOwner; });
      currentUser = {
        id: ownerMember ? ownerMember.id : 'owner1',
        name: ownerMember ? ownerMember.name : 'فخر العرب',
        role: 'مالك',
        color: ownerMember ? ownerMember.color : '#ef4444',
        gender: ownerMember ? ownerMember.gender : 'boy',
        status: 'online',
        password: password,
        xp: 999999999,
        gold: 99999,
        joinDate: Date.now(),
        isOwner: true
      };
      // التحقق من وضع الدخول الخفي
      var isGhostMode = document.getElementById('ghost-mode-checkbox') && document.getElementById('ghost-mode-checkbox').checked;
      currentUser.isGhost = isGhostMode ? true : false;
      safeStorage.setItem('fakhr_user', JSON.stringify(currentUser)).catch(function() {});
      saveAccountToHistory(currentUser);
      // فحص المقبرة
      checkGraveyardOnLogin(currentUser.id).then(function(isGraved) {
        if (isGraved && currentUser.role !== 'مالك') {
          showGraveyardScreen();
        } else {
          initChat();
        }
      });
      return;
    }

    // ===== التحقق من بيانات مخزنة =====
    safeStorage.getItem('fakhr_user_' + username)
      .then(function(raw) {
        if (raw) {
          try {
            var saved = JSON.parse(raw);
            if (saved && saved.password === password) {
              var modal = document.getElementById('small_modal');
              if (modal) modal.style.display = 'none';
              currentUser = saved;
              currentUser.loginName = currentUser.loginName || username;
              saveUserData();
              // فحص المقبرة
              checkGraveyardOnLogin(currentUser.id).then(function(isGraved) {
                if (isGraved) { showGraveyardScreen(); } else { initChat(); }
              });
              return;
            } else {
              showNotificationMessage('خطأ', 'كلمة المرور غير صحيحة', 'error');
              return;
            }
          } catch(e) {}
        }
        // مستخدم جديد - إنشاء حساب
        var modal = document.getElementById('small_modal');
        if (modal) modal.style.display = 'none';
        currentUser = {
          id: 'user_' + Date.now(),
          name: username,
          role: 'عضو',
          color: COLORS[Math.floor(Math.random() * COLORS.length)],
          gender: 'nosex',
          status: 'online',
          password: password,
          xp: 0, gold: 0,
          joinDate: Date.now(),
          loginName: username
        };
        saveUserData();
        saveAccountToHistory(currentUser);
        initChat();
      })
      .catch(function() {
        showNotificationMessage('خطأ', 'حدث خطأ أثناء تسجيل الدخول', 'error');
      });
  }
  window.performLogin = performLogin;
}

// ===== دالة showLoginModal =====
function showLoginModal() {
  openLoginForm();
}
window.showLoginModal = showLoginModal;

function checkGhostOption() {
  var usernameInput = document.getElementById('login-username');
  var ghostOption = document.getElementById('ghost-mode-option');
  if (!usernameInput || !ghostOption) return;
  // إظهار خيار الدخول الخفي فقط للمالك (admin)
  var val = usernameInput.value.trim().toLowerCase();
  ghostOption.style.display = (val === 'admin') ? 'flex' : 'none';
}
window.checkGhostOption = checkGhostOption;

function openLoginForm() {
  var modal = document.getElementById('small_modal');
  var content = document.getElementById('small_modal_content');
  if (!modal || !content) return;
  // فحص هل المستخدم admin لإظهار خيار الدخول الخفي
  var isAdminUser = false; // سيتم التحقق لاحقاً
  content.innerHTML = '<div style="padding:24px 20px;">'
    + '<h3 style="text-align:center;color:#1e293b;font-size:20px;font-weight:800;margin-bottom:20px;">تسجيل الدخول</h3>'
    + '<input type="text" id="login-username" placeholder="اسم المستخدم" autocomplete="off" oninput="checkGhostOption()" style="width:100%;padding:13px 14px;border:1.5px solid #e2e8f0;border-radius:12px;font-family:Almarai,sans-serif;font-size:14px;color:#1e293b;outline:none;background:#f8fafc;box-sizing:border-box;margin-bottom:12px;" />'
    + '<input type="password" id="login-password" placeholder="كلمة المرور" autocomplete="off" style="width:100%;padding:13px 14px;border:1.5px solid #e2e8f0;border-radius:12px;font-family:Almarai,sans-serif;font-size:14px;color:#1e293b;outline:none;background:#f8fafc;box-sizing:border-box;margin-bottom:12px;" />'
    + '<div id="ghost-mode-option" style="display:none;align-items:center;gap:10px;padding:10px 14px;background:linear-gradient(135deg,#1e293b,#0f172a);border-radius:12px;margin-bottom:12px;cursor:pointer;" onclick="var cb=document.getElementById(\'ghost-mode-checkbox\');cb.checked=!cb.checked;this.style.background=cb.checked?\'linear-gradient(135deg,#7c3aed,#6d28d9)\':\'linear-gradient(135deg,#1e293b,#0f172a)\';" title="دخول خفي - لا تظهر في قائمة الأعضاء">'
    + '<input type="checkbox" id="ghost-mode-checkbox" style="width:16px;height:16px;cursor:pointer;accent-color:#a78bfa;" onclick="event.stopPropagation();this.closest(\'#ghost-mode-option\').style.background=this.checked?\'linear-gradient(135deg,#7c3aed,#6d28d9)\':\'linear-gradient(135deg,#1e293b,#0f172a)\'" />'
    + '<div style="flex:1;"><div style="font-size:13px;font-weight:800;color:white;">👻 دخول خفي</div><div style="font-size:10px;color:rgba(255,255,255,0.5);margin-top:1px;">لا تظهر في قائمة الأعضاء ولا تُرسل إشعار دخول</div></div>'
    + '<i class="fas fa-ghost" style="color:rgba(255,255,255,0.3);font-size:18px;"></i>'
    + '</div>'
    + '<button onclick="performLogin()" style="width:100%;padding:14px;background:linear-gradient(135deg,#2563eb,#1d4ed8);color:white;border:none;border-radius:12px;font-size:15px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;"><i class="fas fa-paper-plane"></i> دخول</button>'
    + '</div>';
  modal.style.display = 'flex';
  setTimeout(function() { var u = document.getElementById('login-username'); if (u) u.focus(); }, 100);
}
window.showLoginModal = showLoginModal;

// ===== عناصر DOM =====
var loginBtn        = document.getElementById('login-btn');
var guestBtn        = document.getElementById('guest-btn');
var registerLink    = document.getElementById('register-main-btn');
var sendBtn         = document.getElementById('send-btn');
var messageInput    = document.getElementById('message-input');
var messagesContainer = document.getElementById('messages-container');
var charCount       = document.getElementById('char-count');
var emojiToggle     = document.getElementById('emoji-toggle');
var menuBtn         = document.getElementById('menu-btn');
var sidebar         = document.getElementById('sidebar');
var sidebarOverlay  = document.getElementById('sidebar-overlay');
var notifBtn        = document.getElementById('notif-btn');
var privateBtn      = document.getElementById('private-btn');
var friendsBtn      = document.getElementById('friends-btn');
var userAvatarSm    = document.getElementById('user-avatar-sm');
var imageInput      = document.getElementById('image-input');
var toolsToggle     = document.getElementById('tools-toggle');
var typingIndicator = document.getElementById('typing-indicator');

// ===== الأحداث =====
if (loginBtn) loginBtn.addEventListener('click', function() { showLoginModal(); });
if (guestBtn) guestBtn.addEventListener('click', showGuestNameModal);
if (registerLink) registerLink.addEventListener('click', function() { showRegisterModal(); });
if (sendBtn) sendBtn.addEventListener('click', sendMessage);

if (messageInput) messageInput.addEventListener('keydown', e => {
  if (e.key === 'Enter' && !e.shiftKey) {
    e.preventDefault();
    sendMessage();
  }
});

if (messageInput) messageInput.addEventListener('input', updateCharCount);

if (emojiToggle) emojiToggle.addEventListener('click', () => {
  if (emojiPicker) emojiPicker.classList.toggle('open');
});

if (menuBtn) menuBtn.addEventListener('click', openSidebar);
if (sidebarOverlay) sidebarOverlay.addEventListener('click', closeSidebar);

// logout moved to hamburger menu (future placement)
function logOut() {
  currentUser = null;
  stopSimulation();
  var chatApp = document.getElementById('chat-app');
  var loginPage = document.getElementById('login_wrap');
  if (chatApp) chatApp.style.display = 'none';
  if (loginPage) loginPage.style.display = '';
  if (messageInput) messageInput.value = '';
  if (messagesContainer) messagesContainer.innerHTML = '';
  safeStorage.removeItem('fakhr_user').catch(() => {});
  const accPop = document.getElementById('my-account-popup');
  if (accPop) accPop.remove();
}
window.logOut = logOut;

// نافذة قريباً
function showComingSoon(title, icon, color) {
  const modal = document.getElementById('small_modal');
  const content = document.getElementById('small_modal_content');
  content.innerHTML = `
    <div style="padding: 40px 20px; text-align: center;">
      <div style="width: 80px; height: 80px; border-radius: 50%; background: ${color}20; display: flex; align-items: center; justify-content: center; margin: 0 auto 20px;">
        <i class="fas ${icon}" style="font-size: 36px; color: ${color};"></i>
      </div>
      <h3 style="color: ${color}; font-size: 22px; font-weight: 800; margin-bottom: 12px;">${title}</h3>
      <p style="color: var(--text-secondary); font-size: 15px; line-height: 1.7;">سيتوفر قريباً ✨<br>نحن نعمل على تطوير هذه الميزة</p>
    </div>
  `;
  modal.style.display = 'flex';
}
window.showComingSoon = showComingSoon;

// حدث النقر على الأفاتار - معالج احتياطي
if (userAvatarSm) userAvatarSm.addEventListener('click', function(e) {
  e.stopPropagation();
  e.stopImmediatePropagation();
  e.preventDefault();
  if (!currentUser) return;
  var existing = document.getElementById('my-account-popup');
  if (existing) { existing.remove(); return; }
  showMyAccountPopup();
});

if (privateBtn) privateBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  showPrivateDropdown();
});

if (friendsBtn) friendsBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  showFriendRequestsDropdown();
});

if (notifBtn) notifBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  showNotificationsDropdown();
});

if (imageInput) imageInput.addEventListener('change', (e) => {
  const file = e.target.files[0];
  if (!file) return;
  const targetUserId = imageInput.getAttribute('data-pm-target');
  const reader = new FileReader();
  reader.onload = function(ev) {
    const dataUrl = ev.target.result;
    // ضغط الصورة أولاً ثم إرسالها
    compressImage(dataUrl, 800, 0.7, function(compressedUrl) {
      if (targetUserId) {
        // صورة في الخاص فقط
        sendPrivateImageMessage(targetUserId, compressedUrl);
        imageInput.removeAttribute('data-pm-target');
      } else {
        // صورة في الشات العام فقط
        sendImageMessage(compressedUrl, file.name);
      }
    });
  };
  reader.readAsDataURL(file);
  imageInput.value = '';
});

if (toolsToggle) toolsToggle.addEventListener('click', () => {
  if (currentUser && currentUser.role === 'زائر') {
    showNotificationMessage('تنبيه', 'الزوار لا يمكنهم استخدام أدوات الرسائل. سجّل حسابك أولاً!', 'info');
    return;
  }
  if (typeof window.showToolsPicker === 'function') {
    window.showToolsPicker();
  } else if (typeof showStickerPicker === 'function') {
    showStickerPicker();
  }
});

// ===== قائمة الهامبرغر =====
const hamburgerBtn = document.getElementById('hamburger-btn');
const hamburgerMenu = document.getElementById('hamburger-menu');
if (hamburgerBtn) {
  hamburgerBtn.addEventListener('click', (e) => {
    e.stopPropagation();
    if (hamburgerMenu) hamburgerMenu.style.display = hamburgerMenu.style.display === 'none' ? 'block' : 'none';
  });
}

// ===== تحديث قائمة الهامبرغر حسب الرتبة =====
function updateHamburgerMenu() {
  const menu = document.getElementById('hamburger-menu');
  if (!menu || !currentUser) return;

  const isGuest = currentUser.role === 'زائر';
  const canStore = canUserDoAction('canStore');

  // إظهار/إخفاء زر المتجر
  const storeBtn = document.getElementById('menu-store-btn');
  if (storeBtn) storeBtn.style.display = canStore ? 'flex' : 'none';

  // إضافة/إزالة زر التسجيل للزوار
  var regBtn = document.getElementById('menu-register-btn');
  if (isGuest) {
    if (!regBtn) {
      regBtn = document.createElement('div');
      regBtn.id = 'menu-register-btn';
      regBtn.className = 'hamburger-menu-item';
      regBtn.style.cssText = 'background:linear-gradient(135deg,#22c55e,#16a34a);color:white;border-radius:10px;margin:4px 8px;';
      regBtn.innerHTML = '<i class="fas fa-user-plus"></i><span>سجّل حسابك</span>';
      regBtn.addEventListener('click', function() {
        if (hamburgerMenu) hamburgerMenu.style.display = 'none';
        showRealRegisterModal();
      });
      // إضافة في أعلى القائمة
      menu.insertBefore(regBtn, menu.firstChild);
    }
    regBtn.style.display = 'flex';
  } else {
    if (regBtn) regBtn.style.display = 'none';
  }
}
// ===== إظهار/إخفاء زر لوحة التحكم للمالك =====
function updateAdminButton() {
  var adminBtn = document.getElementById('menu-admin-btn');
  var ghostBtn = document.getElementById('menu-ghost-btn');
  if (!adminBtn) return;
  if (currentUser && currentUser.role === 'مالك') {
    adminBtn.style.display = 'flex';
    if (ghostBtn) {
      ghostBtn.style.display = 'flex';
      // تحديث شكل الزر حسب الحالة الحالية
      if (typeof updateGhostBtn === 'function') updateGhostBtn();
    }
  } else {
    adminBtn.style.display = 'none';
    if (ghostBtn) ghostBtn.style.display = 'none';
  }
}
window.updateAdminButton = updateAdminButton;

// ربط زر الدخول الخفي
var menuGhostBtn = document.getElementById('menu-ghost-btn');
if (menuGhostBtn) {
  menuGhostBtn.addEventListener('click', function() {
    if (hamburgerMenu) hamburgerMenu.style.display = 'none';
    if (typeof toggleGhostMode === 'function') toggleGhostMode();
  });
}

window.updateHamburgerMenu = updateHamburgerMenu;

// زر لوحة التحكم
var menuAdminBtn = document.getElementById('menu-admin-btn');
if (menuAdminBtn) {
  menuAdminBtn.addEventListener('click', function() {
    if (hamburgerMenu) hamburgerMenu.style.display = 'none';
    if (typeof openAdminPanel === 'function') openAdminPanel();
  });
}

// أزرار قائمة الهامبرغر
const menuRoomsBtn = document.getElementById('menu-rooms-btn');
const menuStoreBtn = document.getElementById('menu-store-btn');
if (menuRoomsBtn) menuRoomsBtn.addEventListener('click', () => {
  if (hamburgerMenu) hamburgerMenu.style.display = 'none';
  openRoomsSidebar();
});

if (menuStoreBtn) menuStoreBtn.addEventListener('click', () => {
  if (hamburgerMenu) hamburgerMenu.style.display = 'none';
  openStoreSidebar();
});



// تبديل التبويبات
const sidebarTabs = document.querySelectorAll('.sidebar-tab[data-tab]');
sidebarTabs.forEach(tab => {
  tab.addEventListener('click', () => {
    document.querySelectorAll('.sidebar-tab[data-tab]').forEach(t => t.classList.remove('active'));
    tab.classList.add('active');
    sidebarTab = tab.dataset.tab;
    document.getElementById('members-panel').style.display = sidebarTab === 'members' ? 'block' : 'none';
    document.getElementById('friends-panel').style.display = sidebarTab === 'friends' ? 'block' : 'none';
    document.getElementById('vip-members-panel').style.display = sidebarTab === 'vip-members' ? 'block' : 'none';
    document.getElementById('search-panel').style.display = sidebarTab === 'search' ? 'block' : 'none';
    
    if (sidebarTab === 'members') {
      renderMembers();
    } else if (sidebarTab === 'friends') {
      renderFriendsSidebar();
    } else if (sidebarTab === 'vip-members') {
      renderVipMembersSidebar();
    } else if (sidebarTab === 'search') {
      renderSearchPanel();
    }
  });
});

// البحث عن الأعضاء
document.addEventListener('input', (e) => {
  if (e.target.id === 'global-member-search') {
    renderSearchResults(e.target.value);
  }
});

// إغلاق المودالات
document.addEventListener('click', function(e) {
  const closeBtn = e.target.closest('.cancel_modal, .modal_close');
  if (closeBtn) {
    // تجاهل أي زر يحمل data-no-close أو id يبدأ بـ profile-edit
    if (closeBtn.dataset.noClose || closeBtn.id === 'profile-edit-toggle-btn') return;
    const modal = closeBtn.closest('.modal_back');
    if (modal) modal.style.display = 'none';
  }
});

// ===== دالة closeModal =====
function closeModal() {
  var smallModal = document.getElementById('small_modal');
  var largeModal = document.getElementById('large_modal');
  if (smallModal) smallModal.style.display = 'none';
  if (largeModal) largeModal.style.display = 'none';
}
window.closeModal = closeModal;

// جعل الوظائف عامة
window.performLogin = performLogin;
window.performRegister = performRegister;
window.closeProfileModal = closeProfileModal;

// buildRankIconForMsg stub - تعريف آمن
if (typeof buildRankIconForMsg === 'undefined') {
  function buildRankIconForMsg(role, size) {
    return buildRankIcon(role, size || 14);
  }
}
window.buildRankIconForMsg = typeof buildRankIconForMsg !== 'undefined' ? buildRankIconForMsg : function(role, size) { return buildRankIcon(role, size || 14); };
window.showMemberProfile = showMemberProfile;
window.openPrivateChat = openPrivateChat;
window.addFriend = addFriend;

function addFriend(userId) {
  if (!userId || userId === currentUser?.id) return;
  const member = members.find(m => m.id === userId);
  if (!member) return;

  // التحقق إذا كان صديقاً بالفعل
  if (friends.find(f => f.id === userId)) {
    showNotificationMessage('تنبيه', `${member.name} موجود بالفعل في قائمة أصدقائك`, 'info');
    return;
  }

  // التحقق إذا كان هناك طلب معلق مسبقاً
  if (friendRequests.find(r => r.id === userId)) {
    showNotificationMessage('تنبيه', `تم إرسال طلب صداقة إلى ${member.name} مسبقاً، في انتظار الموافقة`, 'info');
    return;
  }

  // إرسال طلب صداقة بدلاً من الإضافة المباشرة
  friendRequests.push({
    id: member.id,
    name: member.name,
    color: member.color,
    gender: member.gender,
    status: member.status || 'online',
    role: member.role || 'عضو',
    avatarUrl: member.avatarUrl || null,
    nameFont: member.nameFont || null,
    nameColor: member.nameColor || null,
    nameSparkle: member.nameSparkle || 'none',
    xp: member.xp || 0,
    sentAt: Date.now(),
    isSent: true  // طلب أرسله المستخدم الحالي
  });

  updateFriendRequestsBadge();
  showNotificationMessage('تم الإرسال', `تم إرسال طلب صداقة إلى ${member.name} 📨`, 'success');
  playSound('friend');
  showChatNotifBanner('fa-user-clock', '#3b82f6', 'طلب صداقة', `طلب صداقة أُرسل إلى ${member.name} - في انتظار الموافقة ⏳`);
}

// ===== إرسال رسالة خاصة =====
function sendPrivateMessage(userId) {
  const input = document.getElementById('pm-input-' + userId);
  if (!input) return;
  const text = input.value.trim();
  if (!text) return;

  const conversation = privateMessages.find(c => c.userId === userId);
  if (!conversation) return;

  let replyTo = null;
  if (activePrivateReply && activePrivateReply.userId === userId) {
    replyTo = activePrivateReply.msg;
    cancelPrivateReply(userId);
  }

  const msg = {
    text,
    time: Date.now(),
    isOwn: true,
    read: false,
    replyTo
  };

  conversation.messages.push(msg);
  input.value = '';

  const container = document.getElementById('pm-messages-' + userId);
  if (container) {
    const emptyEl = container.querySelector('.pm-empty');
    if (emptyEl) emptyEl.remove();
    const msgIndex = conversation.messages.length - 1;
    container.insertAdjacentHTML('beforeend', renderPrivateMessage(msg, msgIndex, userId));
    container.scrollTop = container.scrollHeight;
  }

  const picker = document.getElementById('pm-emoji-picker-' + userId);
  if (picker) picker.classList.remove('open');

  showPrivateTyping(userId);

  const replyDelay = 1500 + Math.random() * 2000;
  setTimeout(() => {
    hidePrivateTyping(userId);
    msg.read = true;
    updateReadReceipts(userId);

    const replies = [
      'شكراً على رسالتك! 😊',
      'أهلاً وسهلاً! 🌹',
      'تشرفت بمحادثتك ❤️',
      'سعيد بالحديث معك! 🎉',
      'كيف حالك؟ 😄',
      'وعليكم السلام 🌟',
      'بالتوفيق إن شاء الله 💪',
      'جميل الكلام 😍'
    ];

    const reply = {
      text: replies[Math.floor(Math.random() * replies.length)],
      time: Date.now(),
      isOwn: false,
      read: true
    };
    conversation.messages.push(reply);
    conversation.unread++;
    updatePrivateBadge();

    if (container) {
      const msgIndex = conversation.messages.length - 1;
      container.insertAdjacentHTML('beforeend', renderPrivateMessage(reply, msgIndex, userId));
      container.scrollTop = container.scrollHeight;
    }

    playSound('message');
    showNotification('رسالة خاصة جديدة', conversation.userName + ': ' + reply.text);
  }, replyDelay);

  playSound('send');
}

// ===== عرض قائمة الرسائل الخاصة =====
function showPrivateMessagesModal() {
  const modal = document.getElementById('private_modal');
  const content = document.getElementById('private_content');

  const modalIn = modal.querySelector('.private_modal_in');
  if (modalIn) {
    modalIn.style.background = '#ffffff';
    modalIn.style.color = '#1e293b';
    modalIn.style.borderRadius = '18px';
    modalIn.style.overflow = 'hidden';
    modalIn.style.boxShadow = '0 20px 60px rgba(0,0,0,0.18)';
    modalIn.style.position = 'relative';
  }
  const privateCloseBtn = document.getElementById('private-modal-close-btn');
  if (privateCloseBtn) privateCloseBtn.style.display = 'flex';

  if (privateMessages.length === 0) {
    content.innerHTML = `
      <div style="background:linear-gradient(135deg,#f1f5f9,#e2e8f0);padding:18px 20px 16px;">
        <div style="display:flex;align-items:center;gap:10px;padding-right:50px;">
          <div style="width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,0.8);display:flex;align-items:center;justify-content:center;">
            <i class="fas fa-envelope" style="font-size:16px;color:#64748b;"></i>
          </div>
          <div>
            <div style="color:#1e293b;font-weight:800;font-size:15px;">الرسائل الخاصة</div>
            <div style="color:#64748b;font-size:11px;margin-top:1px;">لا توجد محادثات</div>
          </div>
        </div>
      </div>
      <div style="padding:50px 20px;text-align:center;color:#94a3b8;background:#fff;">
        <i class="fas fa-envelope-open" style="font-size:60px;opacity:0.2;display:block;margin-bottom:15px;"></i>
        <p style="font-size:14px;">لا توجد محادثات خاصة بعد</p>
        <p style="font-size:13px;margin-top:8px;">ابدأ محادثة خاصة مع أي عضو من قائمة الأعضاء</p>
      </div>
    `;
  } else {
    const listHtml = privateMessages.map(conv => {
      const member = members.find(m => m.id === conv.userId);
      const lastMsg = conv.messages[conv.messages.length - 1];
      const unreadBadge = conv.unread > 0 ? `<span style="background:#ef4444;color:white;border-radius:50%;width:20px;height:20px;font-size:11px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;margin-right:6px;">${conv.unread}</span>` : '';

      return `
        <div style="display:flex;align-items:center;gap:12px;padding:12px 16px;border-bottom:1px solid #f1f5f9;transition:background 0.2s;" onmouseover="this.style.background='#f8fafc'" onmouseout="this.style.background='transparent'">
          
          <!-- الصورة الشخصية -->
          <div style="position:relative;flex-shrink:0;cursor:pointer;" onclick="openPrivateChat('${conv.userId}')">
            <div class="member-avatar avsex ${conv.userGender}" style="${member?.avatarUrl ? 'background:' + conv.userColor + ';' : buildDefaultAvatarStyle(conv.userGender, conv.userColor)}width:48px;height:48px;font-size:19px;">
              ${member?.avatarUrl ? `<img src="${member.avatarUrl}" style="width:100%;height:100%;border-radius:50%;object-fit:cover;z-index:1;">` : ((conv.userGender === 'boy') ? '<img src="https://www.ap9ap.com/default_images/avatar/default_male.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">' : (conv.userGender === 'girl') ? '<img src="https://www.ap9ap.com/default_images/avatar/default_female.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">' : getInitials(conv.userName))}
            </div>
            <span class="status-dot ${member?.status || 'online'}" style="width:12px;height:12px;border:2px solid #fff;"></span>
          </div>

          <!-- الاسم والرسالة الأخيرة -->
          <div style="flex:1;min-width:0;cursor:pointer;" onclick="openPrivateChat('${conv.userId}')">
            <div style="display:flex;align-items:center;gap:6px;margin-bottom:4px;">
              ${unreadBadge}
              <span style="font-size:14px;font-weight:800;color:#0f172a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${conv.userName}</span>
            </div>
            <div style="font-size:12px;color:#94a3b8;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">
              ${lastMsg ? (lastMsg.isOwn ? 'أنت: ' : '') + lastMsg.text.substring(0, 35) + (lastMsg.text.length > 35 ? '...' : '') : 'لا توجد رسائل'}
            </div>
          </div>

          <!-- الوقت وزر الحذف -->
          <div style="display:flex;flex-direction:column;align-items:center;gap:8px;flex-shrink:0;">
            <div style="font-size:10px;color:#94a3b8;">${lastMsg ? formatTime(lastMsg.time) : ''}</div>
            <button onclick="deletePrivateConversation('${conv.userId}')"
              style="width:28px;height:28px;border-radius:50%;background:transparent;border:none;color:#94a3b8;font-size:13px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all 0.25s;"
              onmouseover="this.style.color='#ef4444';this.style.background='#fff1f2'"
              onmouseout="this.style.color='#94a3b8';this.style.background='transparent'"
              title="حذف المحادثة">
              <i class="fas fa-times"></i>
            </button>
          </div>
        </div>
      `;
    }).join('');

    content.innerHTML = `
      <div style="background:#fff;border-radius:18px;overflow:hidden;">

        <!-- رأس النافذة رمادي/أبيض -->
        <div style="background:linear-gradient(135deg,#f1f5f9,#e2e8f0);padding:18px 20px 16px;">
          <div style="display:flex;align-items:center;justify-content:space-between;padding-right:50px;">
            <div style="display:flex;align-items:center;gap:10px;">
              <div style="width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,0.8);display:flex;align-items:center;justify-content:center;">
                <i class="fas fa-envelope" style="font-size:16px;color:#64748b;"></i>
              </div>
              <div>
                <div style="color:#1e293b;font-weight:800;font-size:15px;">الرسائل الخاصة</div>
                <div style="color:#64748b;font-size:11px;margin-top:1px;">${privateMessages.length} محادثة</div>
              </div>
            </div>
            <span style="background:rgba(0,0,0,0.08);color:#475569;font-size:12px;font-weight:800;padding:4px 12px;border-radius:20px;">${privateMessages.length}</span>
          </div>
        </div>

        <!-- قائمة المحادثات -->
        <div style="max-height:360px;overflow-y:auto;background:#fff;">
          ${listHtml}
        </div>

        <!-- زر مسح الكل -->
        ${privateMessages.length > 1 ? `
        <div style="padding:12px 16px;background:#fff;border-top:1px solid #f1f5f9;">
          <button onclick="clearAllPrivateMessages()"
            style="width:100%;padding:10px;background:transparent;border:none;border-radius:10px;color:#94a3b8;cursor:pointer;font-family:'Almarai',sans-serif;font-size:13px;font-weight:700;transition:all 0.25s;display:flex;align-items:center;justify-content:center;gap:8px;"
            onmouseover="this.style.color='#ef4444';this.style.background='#fff1f2'"
            onmouseout="this.style.color='#94a3b8';this.style.background='transparent'">
            <i class="fas fa-trash"></i> مسح جميع المحادثات
          </button>
        </div>` : ''}
      </div>
    `;
  }

  modal.style.display = 'flex';
}

function closePrivateModal() {
  document.getElementById('private_modal').style.display = 'none';
}

function updatePrivateBadge(count) { /* badges removed */ }

// ===== عرض قائمة الأصدقاء =====
function showFriendsModal() {
  const modal = document.getElementById('large_modal');
  const content = document.getElementById('large_modal_content');

  if (safeFriends.length === 0) {
    content.innerHTML = `
      <div class="modal_close cancel_modal"><i class="fa fa-times"></i></div>
      <div style="padding: 40px; text-align: center; color: var(--text-secondary);">
        <i class="fas fa-user-friends" style="font-size: 80px; opacity: 0.3; display: block; margin-bottom: 20px;"></i>
        <h3 style="color: var(--accent); margin-bottom: 15px;">قائمة الأصدقاء</h3>
        <p style="font-size: 16px;">لا يوجد أصدقاء في قائمتك بعد</p>
        <p style="font-size: 14px; margin-top: 10px;">أضف أصدقاء جدد من قائمة الأعضاء</p>
      </div>
    `;
  } else {
    const friendsHtml = friends.map(friend => {
      const member = members.find(m => m.id === friend.id);
      return `
      <div class="member-item" style="border-bottom: 1px solid var(--border); padding: 15px;">
        <div class="member-avatar avsex ${friend.gender}" style="${member?.avatarUrl ? 'background:' + friend.color + ';' : buildDefaultAvatarStyle(friend.gender, friend.color)}width:50px;height:50px;font-size:20px;">
          ${member?.avatarUrl ? '<img src="' + member.avatarUrl + '" style="width:100%;height:100%;border-radius:50%;object-fit:cover;z-index:1;">' : ((friend.gender === 'boy' || friend.gender === 'girl') ? '' : getInitials(friend.name))}
          <span class="status-dot ${friend.status}"></span>
        </div>
        <div class="member-info" style="flex: 1;">
          <div class="member-name" style="${getFontStyle(friend.nameFont)}">${friend.name}</div>
          <div style="font-size: 12px; color: var(--text-secondary); margin-top: 5px;">
            ${friend.status === 'online' ? 'متصل الآن' : friend.status === 'away' ? 'بعيد' : 'مشغول'}
          </div>
        </div>
        <button onclick="openPrivateChat('${friend.id}')" class="icon-btn" style="margin-left: 10px;" title="رسالة خاصة">
          <i class="fas fa-comment"></i>
        </button>
        <button onclick="removeFriend('${friend.id}')" class="icon-btn" title="حذف من الأصدقاء">
          <i class="fas fa-user-times"></i>
        </button>
      </div>
    `;
    }).join('');

    content.innerHTML = `
      <div class="modal_close cancel_modal"><i class="fa fa-times"></i></div>
      <div style="padding: 30px;">
        <h3 style="color: var(--accent); margin-bottom: 20px; text-align: center; font-size: 24px;">
          <i class="fas fa-user-friends"></i> قائمة الأصدقاء (${friends.length})
        </h3>
        <div style="max-height: 500px; overflow-y: auto;">
          ${friendsHtml}
        </div>
      </div>
    `;
  }

  modal.style.display = 'flex';
}

function removeFriend(userId) {
  const friend = friends.find(f => f.id === userId);
  if (!friend) return;
  
  if (confirm(`هل تريد حذف ${friend.name} من قائمة الأصدقاء؟`)) {
    friends = friends.filter(f => f.id !== userId);
    showFriendsModal();
    playSound('remove');
    safeStorage.setItem('fakhr_friends', JSON.stringify(friends)).catch(() => {});
  }
}

// ===== الإشعارات =====
// الأنواع المسموح بها في قائمة الإشعارات
const ALLOWED_NOTIF_TYPES = ['gift', 'gold', 'level_up', 'name_change', 'mute', 'unmute', 'announcement'];

function addNotification(notif) {
  // نضيف جميع الأنواع: like، إدارية (mute/unmute/kick/warn)، هدايا، ذهب، مستوى، تغيير اسم، إعلانات
  // لا نضيف فقط رسائل النظام العادية (system بدون isAnnouncement)
  if (notif.type === 'system' && !notif.isAnnouncement) return;
  notifications.unshift(notif);
  updateNotifBadge();
  playSound('notification');
}

function updateNotifBadge(count) { /* badges removed */ }

function showNotificationsModal() {
  const modal = document.getElementById('large_modal');
  const content = document.getElementById('large_modal_content');

  // وضع علامة مقروء على جميع الإشعارات
  notifications.forEach(n => n.read = true);
  updateNotifBadge();

  if (notifications.length === 0) {
    content.innerHTML = `
      <div class="modal_close cancel_modal"><i class="fa fa-times"></i></div>
      <div style="background:#fff;border-radius:15px;overflow:hidden;">
        <div style="background:linear-gradient(135deg,#f1f5f9,#e2e8f0);padding:18px 20px 16px;">
          <div style="display:flex;align-items:center;gap:10px;padding-right:50px;">
            <div style="width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,0.8);display:flex;align-items:center;justify-content:center;">
              <i class="fas fa-bell" style="font-size:16px;color:#64748b;"></i>
            </div>
            <div>
              <div style="color:#1e293b;font-weight:800;font-size:15px;">الإشعارات</div>
              <div style="color:#64748b;font-size:11px;margin-top:1px;">لا توجد إشعارات</div>
            </div>
          </div>
        </div>
        <div style="padding:50px 20px;text-align:center;color:#94a3b8;">
          <i class="fas fa-bell" style="font-size:60px;opacity:0.2;display:block;margin-bottom:15px;"></i>
          <p style="font-size:14px;">لا توجد إشعارات حالياً</p>
        </div>
      </div>
    `;
  } else {
    const notifsHtml = notifications.map(notif => {
      let icon = 'fa-bell';
      let color = '#64748b';
      if (notif.type === 'friend') {
        icon = 'fa-user-plus'; color = '#22c55e';
      } else if (notif.type === 'message') {
        icon = 'fa-envelope'; color = '#3b82f6';
      } else if (notif.type === 'system') {
        icon = 'fa-info-circle'; color = '#f59e0b';
      } else if (notif.type === 'gift') {
        icon = 'fa-gift'; color = '#f59e0b';
      } else if (notif.type === 'gold') {
        icon = 'fa-coins'; color = '#eab308';
      } else if (notif.type === 'level_up') {
        icon = 'fa-arrow-up'; color = '#22c55e';
      } else if (notif.type === 'name_change') {
        icon = 'fa-user-edit'; color = '#3b82f6';
      } else if (notif.type === 'mute') {
        icon = 'fa-microphone-slash'; color = '#ef4444';
      } else if (notif.type === 'unmute') {
        icon = 'fa-microphone'; color = '#22c55e';
      } else if (notif.type === 'like') {
        icon = 'fa-heart'; color = '#ef4444';
      }

      return `
        <div style="display:flex;gap:15px;padding:14px 16px;border-bottom:1px solid #f1f5f9;transition:background 0.2s;" onmouseover="this.style.background='#f8fafc'" onmouseout="this.style.background='transparent'">
          <div style="width:42px;height:42px;border-radius:50%;background:${color}18;display:flex;align-items:center;justify-content:center;color:${color};font-size:18px;flex-shrink:0;">
            <i class="fas ${icon}"></i>
          </div>
          <div style="flex:1;min-width:0;">
            <div style="font-weight:800;margin-bottom:4px;color:#0f172a;font-size:14px;">${notif.title}</div>
            <div style="font-size:13px;color:#64748b;margin-bottom:4px;line-height:1.4;">${notif.message}</div>
            <div style="font-size:11px;color:#94a3b8;">${formatTime(notif.time)}</div>
          </div>
        </div>
      `;
    }).join('');

    content.innerHTML = `
      <div class="modal_close cancel_modal"><i class="fa fa-times"></i></div>
      <div style="background:#fff;border-radius:15px;overflow:hidden;">

        <div style="background:linear-gradient(135deg,#f1f5f9,#e2e8f0);padding:18px 20px 16px;">
          <div style="display:flex;align-items:center;justify-content:space-between;padding-right:50px;">
            <div style="display:flex;align-items:center;gap:10px;">
              <div style="width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,0.8);display:flex;align-items:center;justify-content:center;">
                <i class="fas fa-bell" style="font-size:16px;color:#64748b;"></i>
              </div>
              <div>
                <div style="color:#1e293b;font-weight:800;font-size:15px;">الإشعارات</div>
                <div style="color:#64748b;font-size:11px;margin-top:1px;">${notifications.length} إشعار</div>
              </div>
            </div>
            <span style="background:rgba(0,0,0,0.08);color:#475569;font-size:12px;font-weight:800;padding:4px 12px;border-radius:20px;">${notifications.length}</span>
          </div>
        </div>

        <div style="max-height:360px;overflow-y:auto;">
          ${notifsHtml}
        </div>

        <div style="padding:12px 16px;background:#fff;border-top:1px solid #f1f5f9;">
          <button onclick="clearNotifications()"
            style="width:100%;padding:10px;background:transparent;border:none;border-radius:10px;color:#94a3b8;cursor:pointer;font-family:'Almarai',sans-serif;font-size:13px;font-weight:700;transition:all 0.25s;display:flex;align-items:center;justify-content:center;gap:8px;"
            onmouseover="this.style.color='#ef4444';this.style.background='#fff1f2'"
            onmouseout="this.style.color='#94a3b8';this.style.background='transparent'">
            <i class="fas fa-trash"></i> مسح جميع الإشعارات
          </button>
        </div>
      </div>
    `;
  }

  modal.style.display = 'flex';
}

function clearNotifications() {
  notifications = [];
  showNotificationsDropdown();
}

function showNotificationMessage(title, message, type = 'info') {
  // عرض toast فقط بدون إضافة للإشعارات
  const icon = type === 'success' ? 'fa-check-circle' : type === 'error' ? 'fa-times-circle' : type === 'info' ? 'fa-info-circle' : 'fa-bell';
  const color = type === 'success' ? '#22c55e' : type === 'error' ? '#ef4444' : type === 'info' ? '#3b82f6' : '#f59e0b';
  showChatNotifBanner(icon, color, title, message);
}

// إضافة إعلان لقائمة الإشعارات (يظهر بالنقطة الحمراء وعند الفتح يظهر بالكامل)
function addAnnouncementNotification(message) {
  const notif = {
    type: 'system',
    isAnnouncement: true,
    title: '📢 إعلان',
    message: message,
    time: Date.now(),
    read: false
  };
  notifications.unshift(notif);
  updateNotifBadge();
  playSound('notification');
  showChatNotifBanner('fa-bullhorn', '#f59e0b', '📢 إعلان', message);
}
window.addAnnouncementNotification = addAnnouncementNotification;

// ===== التسجيل الصوتي =====
let mediaRecorder = null;
let audioChunks = [];

function startVoiceRecording() {
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
    alert('المتصفح لا يدعم تسجيل الصوت');
    return;
  }

  if (mediaRecorder && mediaRecorder.state === 'recording') {
    stopVoiceRecording();
    return;
  }

  navigator.mediaDevices.getUserMedia({ audio: true })
    .then(stream => {
      mediaRecorder = new MediaRecorder(stream);
      audioChunks = [];

      mediaRecorder.ondataavailable = event => {
        audioChunks.push(event.data);
      };

      mediaRecorder.onstop = () => {
        const audioBlob = new Blob(audioChunks, { type: 'audio/webm' });
        const audioUrl = URL.createObjectURL(audioBlob); // blob: URL - not data:
        
        // إرسال رسالة صوتية
        const msg = {
          id: 'voice_' + Date.now(),
          authorId: currentUser.id,
          author: currentUser.name,
          text: '🎤 رسالة صوتية',
          audioUrl: audioUrl,
          time: Date.now(),
          isOwn: true
        };

        if (!messages[currentRoom]) messages[currentRoom] = [];
        messages[currentRoom].push(msg);
        appendMessage(msg);
        debugLog(`🎤 تم إرسال رسالة صوتية`, 'success');
        playSound('send');

        stream.getTracks().forEach(track => track.stop());
      };

      mediaRecorder.start();
      
      showNotificationMessage('تسجيل صوتي', 'جاري التسجيل... اضغط مرة أخرى للإيقاف', 'info');
    })
    .catch(err => {
      console.error('خطأ في التسجيل:', err);
      alert('فشل الوصول للميكروفون');
    });
}

function stopVoiceRecording() {
  if (mediaRecorder && mediaRecorder.state === 'recording') {
    mediaRecorder.stop();
  }
}

// ===== منتقي GIF =====
function showGifPicker() {
  const modal = document.getElementById('large_modal');
  const content = document.getElementById('large_modal_content');

  const gifs = [
    '🎉', '🎊', '🎈', '🎁', '🌟', '⭐', '✨', '💫',
    '❤️', '💕', '💖', '💗', '💝', '💘', '💓', '💞',
    '😂', '🤣', '😍', '🥰', '😘', '😎', '🤩', '🥳',
    '👍', '👏', '🙌', '💪', '🤝', '🙏', '✌️', '🤟'
  ];

  const gifsHtml = gifs.map(gif => `
    <button onclick="insertGif('${gif}')" 
            style="font-size: 40px; padding: 15px; background: var(--bg-input); border: 2px solid var(--border); border-radius: 12px; cursor: pointer; transition: all 0.3s;"
            onmouseover="this.style.transform='scale(1.2)'; this.style.background='var(--primary)20'"
            onmouseout="this.style.transform='scale(1)'; this.style.background='var(--bg-input)'">
      ${gif}
    </button>
  `).join('');

  content.innerHTML = `
    <div class="modal_close cancel_modal"><i class="fa fa-times"></i></div>
    <div style="padding: 30px;">
      <h3 style="color: var(--accent); margin-bottom: 20px; text-align: center; font-size: 24px;">
        <i class="fas fa-file-image"></i> اختر GIF
      </h3>
      <div style="display: grid; grid-template-columns: repeat(auto-fill, minmax(80px, 1fr)); gap: 10px; max-height: 400px; overflow-y: auto;">
        ${gifsHtml}
      </div>
    </div>
  `;

  modal.style.display = 'flex';
}

function insertGif(gif) {
  if (messageInput) { messageInput.value += gif; messageInput.focus(); }
  updateCharCount();
  closeModal();
}

// ===== قائمة الملصقات العامة =====
var STICKERS = [
  { id: 1, url: 'https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExOW81ZHZjdGNrOXJpYmNxcWR4Y3p0eDBxbDl0NW1nZ2F3dTZpM3p5OSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/U7dgEsDFVWiFnS1EnQ/giphy.gif', name: 'ملصق 1' },
  { id: 2, url: 'https://media1.giphy.com/media/v1.Y2lkPTZjMDliOTUyZGhvYXd3M3dlZ3lnNGY3ZTVpdWhwNGU1cjg0ejgwZmlyZ2k1NGE0aCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/cegWQ66TiGYDK/giphy.gif', name: 'قرد مرح' }
];
window.STICKERS = STICKERS;

// ===== منتقي الملصقات =====
function showStickerPicker() {
  var old = document.getElementById('sticker-picker-overlay');
  if (old) { old.remove(); return; }

  // قائمة الملصقات
  var STICKERS = [
    { id: 1, url: 'https://media3.giphy.com/media/v1.Y2lkPTc5MGI3NjExOW81ZHZjdGNrOXJpYmNxcWR4Y3p0eDBxbDl0NW1nZ2F3dTZpM3p5OSZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9cw/U7dgEsDFVWiFnS1EnQ/giphy.gif', name: 'ملصق 1' },
    { id: 2, url: 'https://media1.giphy.com/media/v1.Y2lkPTZjMDliOTUyZGhvYXd3M3dlZ3lnNGY3ZTVpdWhwNGU1cjg0ejgwZmlyZ2k1NGE0aCZlcD12MV9pbnRlcm5hbF9naWZfYnlfaWQmY3Q9Zw/cegWQ66TiGYDK/giphy.gif', name: 'قرد مرح' }
  ];

  var overlay = document.createElement('div');
  overlay.id = 'sticker-picker-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999;display:flex;align-items:flex-end;justify-content:center;background:rgba(0,0,0,0.35);';

  var sheet = document.createElement('div');
  sheet.style.cssText = [
    'background:#fff',
    'border-radius:22px 22px 0 0',
    'width:100%',
    'max-width:480px',
    'padding:0 0 env(safe-area-inset-bottom,0px)',
    'box-shadow:0 -8px 32px rgba(15,23,42,0.18)',
    'font-family:Almarai,Cairo,sans-serif',
    'direction:rtl',
    'display:flex',
    'flex-direction:column',
    'max-height:60vh'
  ].join(';');

  var handle = document.createElement('div');
  handle.style.cssText = 'width:40px;height:4px;background:#e2e8f0;border-radius:4px;margin:12px auto 0;flex-shrink:0;';

  var titleRow = document.createElement('div');
  titleRow.style.cssText = 'display:flex;align-items:center;justify-content:space-between;padding:6px 10px 6px;flex-shrink:0;border-bottom:1px solid #f1f5f9;gap:4px;';

  // زر الملصقات
  var stickerTabBtn = document.createElement('button');
  stickerTabBtn.id = 'sticker-tab-btn';
  stickerTabBtn.title = 'الملصقات';
  stickerTabBtn.style.cssText = 'flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;padding:7px 4px;border:none;border-bottom:2px solid #1e293b;background:transparent;color:#1e293b;font-size:10px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;transition:all 0.18s;';
  stickerTabBtn.innerHTML = '<i class="fas fa-smile" style="font-size:16px;color:#64748b;"></i><span>الملصقات</span>';

  // زر الإيموجيات
  var emojiTabBtn2 = document.createElement('button');
  emojiTabBtn2.id = 'sticker-emoji-tab-btn';
  emojiTabBtn2.title = 'إيموجيات متحركة';
  emojiTabBtn2.style.cssText = 'flex:1;display:flex;flex-direction:column;align-items:center;gap:3px;padding:7px 4px;border:none;border-bottom:2px solid transparent;background:transparent;color:#94a3b8;font-size:10px;font-weight:700;cursor:pointer;font-family:Almarai,sans-serif;transition:all 0.18s;';
  emojiTabBtn2.innerHTML = '<i class="fas fa-magic" style="font-size:16px;color:#94a3b8;"></i><span>إيموجيات</span>';

  // زر الإغلاق
  var closeTabBtn = document.createElement('button');
  closeTabBtn.id = 'sticker-close-btn';
  closeTabBtn.style.cssText = 'width:28px;height:28px;border-radius:50%;background:#f1f5f9;border:none;color:#64748b;font-size:12px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all 0.18s;flex-shrink:0;';
  closeTabBtn.innerHTML = '<i class="fas fa-times"></i>';
  closeTabBtn.onmouseover = function(){ this.style.background='#fee2e2'; this.style.color='#ef4444'; };
  closeTabBtn.onmouseout  = function(){ this.style.background='#f1f5f9'; this.style.color='#64748b'; };

  titleRow.appendChild(stickerTabBtn);
  titleRow.appendChild(emojiTabBtn2);
  titleRow.appendChild(closeTabBtn);

  // منطقة القائمة القابلة للتمرير
  var scrollArea = document.createElement('div');
  scrollArea.style.cssText = 'flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:12px 14px 16px;';

  if (STICKERS.length === 0) {
    scrollArea.style.cssText += 'display:flex;flex-direction:column;align-items:center;justify-content:center;min-height:160px;';
    scrollArea.innerHTML = '<div style="font-size:48px;margin-bottom:16px;">🎉</div>'
      + '<div style="font-size:15px;font-weight:700;color:#1e293b;margin-bottom:8px;">ملصقاتك هنا قريباً!</div>'
      + '<div style="font-size:13px;color:#94a3b8;text-align:center;line-height:1.7;">سيتم إضافة الملصقات الخاصة بك<br>في أقرب وقت 🌟</div>';
  } else {
    var grid = document.createElement('div');
    grid.style.cssText = 'display:grid;grid-template-columns:repeat(4,1fr);gap:8px;';
    STICKERS.forEach(function(sticker) {
      var btn = document.createElement('button');
      btn.style.cssText = 'background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:12px;cursor:pointer;padding:6px;display:flex;align-items:center;justify-content:center;transition:all 0.2s;aspect-ratio:1;overflow:hidden;min-height:60px;';
      btn.title = sticker.name;
      var img = document.createElement('img');
      img.src = sticker.url;
      img.alt = sticker.name;
      img.style.cssText = 'width:54px;height:54px;object-fit:contain;display:block;';
      img.loading = 'lazy';
      btn.appendChild(img);
      btn.addEventListener('mouseover', function() { this.style.borderColor='#3b82f6';this.style.background='#eff6ff'; });
      btn.addEventListener('mouseout', function() { this.style.borderColor='#e2e8f0';this.style.background='#f8fafc'; });
      btn.addEventListener('click', function() { overlay.remove(); insertStickerCode(sticker); });
      grid.appendChild(btn);
    });
    scrollArea.appendChild(grid);
  }

  // === منطقة الإيموجيات المتحركة (مخفية افتراضياً) ===
  var emojiArea = document.createElement('div');
  emojiArea.id = 'sticker-emoji-area';
  emojiArea.style.cssText = 'display:none;flex:1;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:30px 20px 40px;text-align:center;';
  emojiArea.innerHTML = '<div style="font-size:56px;margin-bottom:16px;animation:glowPulse 2s linear infinite;">✨</div>'
    + '<div style="font-size:16px;font-weight:800;color:#1e293b;margin-bottom:8px;">إيموجيات متحركة</div>'
    + '<div style="font-size:13px;color:#94a3b8;line-height:1.8;">سيتم إضافة الإيموجيات المتحركة قريباً 🤩<br>أخبرنا بأنواع الإيموجي التي تريدها!</div>'
    + '<div style="margin-top:18px;background:#f5f3ff;border:1.5px dashed #c4b5fd;border-radius:12px;padding:12px;font-size:11px;color:#7c3aed;">🔔 سيتم إطلاقها مع التحديث القادم</div>';

  sheet.appendChild(handle);
  sheet.appendChild(titleRow);
  sheet.appendChild(scrollArea);
  sheet.appendChild(emojiArea);
  overlay.appendChild(sheet);
  document.body.appendChild(overlay);

  // === منطق التبويبات ===
  function switchToStickers() {
    scrollArea.style.display = 'block';
    emojiArea.style.display = 'none';
    stickerTabBtn.style.borderBottomColor = '#1e293b';
    stickerTabBtn.style.color = '#1e293b';
    stickerTabBtn.querySelector('i').style.color = '#1e293b';
    emojiTabBtn2.style.borderBottomColor = 'transparent';
    emojiTabBtn2.style.color = '#94a3b8';
    emojiTabBtn2.querySelector('i').style.color = '#94a3b8';
  }

  function switchToEmoji() {
    scrollArea.style.display = 'none';
    emojiArea.style.display = 'block';
    emojiTabBtn2.style.borderBottomColor = '#1e293b';
    emojiTabBtn2.style.color = '#1e293b';
    emojiTabBtn2.querySelector('i').style.color = '#64748b';
    stickerTabBtn.style.borderBottomColor = 'transparent';
    stickerTabBtn.style.color = '#94a3b8';
    stickerTabBtn.querySelector('i').style.color = '#94a3b8';
  }

  stickerTabBtn.addEventListener('click', switchToStickers);

  overlay.addEventListener('click', function(e) { if (e.target === overlay) overlay.remove(); });
  var closeBtn = document.getElementById('sticker-close-btn');
  if (closeBtn) closeBtn.addEventListener('click', function() { overlay.remove(); });
  // زر الإيموجيات المتحركة
  var emojiTabBtn = document.getElementById('sticker-emoji-tab-btn');
  if (emojiTabBtn) {
    emojiTabBtn.addEventListener('click', function() {
      switchToEmoji(); return;
      // نافذة الإيموجيات المتحركة (disabled) (قادمة قريباً)
      var old2 = document.getElementById('animated-emoji-overlay');
      if (old2) { old2.remove(); return; }
      var ov2 = document.createElement('div');
      ov2.id = 'animated-emoji-overlay';
      ov2.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999;display:flex;align-items:flex-end;justify-content:center;background:rgba(0,0,0,0.35);padding:0;';
      var sh2 = document.createElement('div');
      sh2.style.cssText = 'background:#fff;border-radius:22px 22px 0 0;width:100%;max-width:480px;padding:0 0 env(safe-area-inset-bottom,0px);box-shadow:0 -8px 32px rgba(15,23,42,0.18);font-family:Almarai,Cairo,sans-serif;direction:rtl;';
      var handle2 = document.createElement('div');
      handle2.style.cssText = 'width:40px;height:4px;background:#e2e8f0;border-radius:4px;margin:12px auto 0;';
      var titleRow2 = document.createElement('div');
      titleRow2.style.cssText = 'display:flex;align-items:center;justify-content:space-between;padding:10px 14px 10px;border-bottom:1px solid #f1f5f9;';
      titleRow2.innerHTML = '<span style="font-size:13px;font-weight:800;color:#1e293b;">✨ إيموجيات متحركة</span>'
        + '<button id="anim-emoji-close" style="width:28px;height:28px;border-radius:50%;background:#f1f5f9;border:none;color:#64748b;font-size:12px;cursor:pointer;display:flex;align-items:center;justify-content:center;"><i class="fas fa-times"></i></button>';
      var body2 = document.createElement('div');
      body2.style.cssText = 'padding:30px 20px 40px;text-align:center;';
      body2.innerHTML = '<div style="font-size:56px;margin-bottom:16px;animation:glowPulse 2s linear infinite;">✨</div>'
        + '<div style="font-size:16px;font-weight:800;color:#7c3aed;margin-bottom:8px;">إيموجيات متحركة</div>'
        + '<div style="font-size:13px;color:#94a3b8;line-height:1.8;">سيتم إضافة الإيموجيات المتحركة قريباً 🤩<br>أخبرنا بأنواع الإيموجي التي تريدها!</div>'
        + '<div style="margin-top:18px;background:#f5f3ff;border:1.5px dashed #c4b5fd;border-radius:12px;padding:12px;font-size:11px;color:#7c3aed;">🔔 سيتم إطلاقها مع التحديث القادم</div>';
      sh2.appendChild(handle2);
      sh2.appendChild(titleRow2);
      sh2.appendChild(body2);
      ov2.appendChild(sh2);
      document.body.appendChild(ov2);
      ov2.addEventListener('click', function(e) { if (e.target === ov2) ov2.remove(); });
      var closeBtn2 = document.getElementById('anim-emoji-close');
      if (closeBtn2) closeBtn2.addEventListener('click', function() { ov2.remove(); });
    });
  }
}

// إرسال ملصق GIF كرسالة
function sendStickerMessage(sticker) {
  if (!currentUser) return;
  const msg = {
    id: 'sticker_' + Date.now(),
    authorId: currentUser.id,
    author: currentUser.name,
    text: '',
    stickerUrl: sticker.url,
    stickerName: sticker.name,
    time: Date.now(),
    isOwn: true,
    nameColor: currentUser.nameColor || currentUser.color,
    nameFont: currentUser.nameFont || '',
    nameFontWeight: currentUser.nameFontWeight || 900,
    nameSparkle: currentUser.nameSparkle || 'none',
    msgFont: currentUser.msgFont || '',
    msgColor: currentUser.msgColor || ''
  };
  if (!messages[currentRoom]) messages[currentRoom] = [];
  messages[currentRoom].push(msg);
  appendStickerMessage(msg);
  playSound('send');
  simulateTyping();
}
window.sendStickerMessage = sendStickerMessage;

// رسم رسالة الملصق في الشات
function appendStickerMessage(msg) {
  if (!messagesContainer) return;
  const noMsgEl = messagesContainer.querySelector('.no-messages');
  if (noMsgEl) noMsgEl.remove();
  const member = members.find(function(m) { return m.id === msg.authorId; });
  const isOwn = msg.isOwn || (currentUser && msg.authorId === currentUser.id);
  var authorColor = msg.nameColor || (member ? (member.nameColor || member.color) : '#64748b');
  var authorFont = msg.nameFont || (member ? member.nameFont : '');
  var authorMember = isOwn ? currentUser : member;
  var authorGender = authorMember ? (authorMember.gender || 'nosex') : 'nosex';
  var authorColor2 = authorMember ? (authorMember.color || '#64748b') : '#64748b';
  var authorAvatar = authorMember ? (authorMember.avatarUrl || null) : null;
  var authorName2 = isOwn ? (currentUser ? currentUser.name : msg.author) : msg.author;
  var authorId2 = isOwn ? (currentUser ? currentUser.id : msg.authorId) : msg.authorId;
  var authorRole2 = authorMember ? (authorMember.role || '') : '';
  var authorXp2 = authorMember ? (authorMember.xp || 0) : 0;

  var avatarContent2 = '';
  if (authorAvatar) {
    avatarContent2 = '<img src="' + authorAvatar + '" style="width:100%;height:100%;border-radius:50%;object-fit:cover;z-index:1;">';
  } else if (authorGender === 'boy') {
    avatarContent2 = '<img src="https://www.ap9ap.com/default_images/avatar/default_male.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">';
  } else if (authorGender === 'girl') {
    avatarContent2 = '<img src="https://www.ap9ap.com/default_images/avatar/default_female.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">';
  } else {
    avatarContent2 = getInitials(authorName2);
  }

  var rankCfg2 = RANK_CONFIG[authorRole2];
  var rankIconHtml2 = rankCfg2
    ? '<img src="' + rankCfg2.icon + '" style="width:14px;height:14px;object-fit:contain;vertical-align:middle;margin-left:3px;" title="' + rankCfg2.label + '" />'
    : '';

  var bubbleSexClass = authorGender === 'girl' ? 'msg-bubble-girl' : 'msg-bubble-boy';
  var avatarClick2 = isOwn
    ? 'showSelfListPopup()'
    : "showMemberPopup(members.find(function(m){return m.id==='" + authorId2 + "';}))"
;

  var avatarInBubble = '<div class="msg-bubble-avatar" onclick="' + avatarClick2 + '" style="cursor:pointer;flex-shrink:0;margin-top:2px;">'
    + '<div class="member-avatar avsex ' + authorGender + '" style="' +
      (authorAvatar ? 'background:' + authorColor2 + ';' : buildDefaultAvatarStyle(authorGender, authorColor2)) +
      'width:46px;height:46px;font-size:16px;position:relative;">'
    + avatarContent2
    + buildLevelBadge(authorXp2)
    + '</div>'
    + '</div>';

  var arrowColor = isOwn
    ? (authorGender === 'girl' ? '#be185d' : '#1d4ed8')
    : (authorGender === 'girl' ? '#fbcfe8' : '#bfdbfe');

  const wrapper = document.createElement('div');
  wrapper.className = 'msg-wrapper' + (isOwn ? ' own' : '');
  wrapper.id = 'msg_el_' + msg.id;
  wrapper.setAttribute('data-author-id', msg.authorId);

  wrapper.innerHTML = '<div class="msg-fullwidth-wrap" style="display:flex;align-items:flex-start;gap:0;width:100%;">'
    + avatarInBubble
    + '<div class="msg-bubble-arrow" style="border-left-color:' + arrowColor + ';"></div>'
    + '<div style="flex:1;min-width:0;margin-right:8px;">'
    + '<div class="my_text msg-fullwidth-bubble ' + bubbleSexClass + '">'
    + '<div class="msg-bubble-header">'
    + '<div class="msg-bubble-name-row">'
    + rankIconHtml2
    + '<span class="username" data-author-id="' + authorId2 + '" style="' + getFontStyle(authorFont) + 'color:' + authorColor + ';font-size:13px;line-height:1.35;">' + escapeHtml(authorName2) + '</span>'
    + '</div>'
    + '<span class="cdate" style="font-size:10px;opacity:0.65;white-space:nowrap;flex-shrink:0;">' + formatTime(msg.time) + '</span>'
    + '</div>'
    + '<div style="padding:6px 0;display:inline-block;">'
    + '<img src="' + msg.stickerUrl + '" alt="' + escapeHtml(msg.stickerName || 'ملصق') + '" style="max-width:140px;max-height:140px;border-radius:10px;display:block;cursor:pointer;transition:transform 0.15s;" onmouseover="this.style.transform=\'scale(1.06)\'" onmouseout="this.style.transform=\'scale(1)\'" onclick="reSendSticker(\'' + msg.stickerUrl.replace(/'/g, '') + '\',\'' + (msg.stickerName||'ملصق').replace(/'/g, '') + '\')" title="اضغط لإعادة إرسال الملصق" />'
    + '</div>'
    + '</div>'
    + '</div>';

  messagesContainer.appendChild(wrapper);

  var usernameEl = wrapper.querySelector('.username[data-author-id]');
  if (usernameEl) {
    var effectMember = isOwn ? currentUser : member;
    applySavedNameEffect(
      usernameEl,
      effectMember || { nameSparkle: msg.nameSparkle || 'none', nameGlow: 'none', nameColor: authorColor, color: authorColor, nameFont: authorFont, nameFontWeight: msg.nameFontWeight || 900 },
      authorColor, authorFont, msg.nameFontWeight || 900
    );
  }

  scrollToBottom();
  if (!isOwn) playSound('message');
}
window.appendStickerMessage = appendStickerMessage;

function insertSticker(sticker) {
  if (messageInput) { messageInput.value += sticker; messageInput.focus(); }
  updateCharCount();
}

// إدراج رمز الملصق في شريط الإدخال (شكل :رقم:)
function insertStickerCode(sticker) {
  if (!messageInput) return;
  var code = ':' + (sticker.id || sticker.name || '1') + ':';
  messageInput.value += code;
  messageInput.focus();
  updateCharCount();
}
window.insertStickerCode = insertStickerCode;
window.STICKERS = STICKERS;

// إدراج رمز الملصق في شريط الإدخال عند الضغط عليه في الشات
function reSendSticker(url, name) {
  if (!currentUser || !messageInput) return;
  // ابحث عن الملصق في القائمة
  var sticker = null;
  if (window.STICKERS) {
    sticker = window.STICKERS.find(function(s) { return s.url === url; });
  }
  // في حال عدم الوجود نجرب STICKERS محلي
  if (!sticker) {
    try {
      var allStickers = (typeof STICKERS !== 'undefined') ? STICKERS : [];
      sticker = allStickers.find(function(s) { return s.url === url; });
    } catch(e) {}
  }
  var code = sticker ? ':' + sticker.id + ':' : ':' + (name || '1') + ':';
  messageInput.value += code;
  messageInput.focus();
  updateCharCount();
}
window.reSendSticker = reSendSticker;

function reportMsg(msgId) {
  // إرسال الرسالة للإداريين فقط بدون حذفها
  var reportedMsg = null;
  var allMsgs = [];
  Object.values(messages).forEach(function(arr) { allMsgs = allMsgs.concat(arr); });
  reportedMsg = allMsgs.find(function(m) { return m.id === msgId; });
  
  // حفظ البلاغ في قائمة الإشعارات للإداريين
  notifications.unshift({
    type: 'system',
    isAnnouncement: false,
    _isReport: true,
    title: '\uD83D\uDEA8 بلاغ جديد',
    message: 'رسالة مبلغ عنها: "' + (reportedMsg ? reportedMsg.text.substring(0, 40) : msgId) + '"',
    time: Date.now(),
    read: false
  });
  
  showNotificationMessage('بلاغ', 'تم إرسال البلاغ بنجاح للإداريين وسيتم مراجعتها قريباً ✅', 'success');
  // لا يتم حذف الرسالة - فقط إرسالها للإدارة
}

function highlightMsg(msgId) {
  const el = document.getElementById('msg_el_' + msgId);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    el.style.backgroundColor = 'rgba(37, 99, 235, 0.2)';
    el.style.borderRadius = '8px';
    el.style.transition = 'background-color 0.5s';
    setTimeout(() => {
      el.style.backgroundColor = '';
    }, 1500);
  }
}

// replyToMsg - تعريف آمن لدالة الرد على الرسالة
function replyToMsg(msgId) {
  var msgEl = document.getElementById('msg_el_' + msgId);
  var author = '';
  var text = '';
  if (msgEl) {
    var authorEl = msgEl.querySelector('.username');
    var textEl = msgEl.querySelector('.msg-text');
    if (authorEl) author = authorEl.textContent || '';
    if (textEl) text = textEl.textContent || '';
  }
  activeReply = { id: msgId, author: author, text: text };
  var rp = document.getElementById('reply-preview');
  var ra = document.getElementById('reply-preview-author');
  var rt = document.getElementById('reply-preview-text');
  if (rp) rp.style.display = 'flex';
  if (ra) ra.textContent = author;
  if (rt) rt.textContent = text.substring(0, 60);
  var input = document.getElementById('message-input');
  if (input) input.focus();
}

// hideMsg - إخفاء رسالة
function hideMsg(msgId) {
  var el = document.getElementById('msg_el_' + msgId);
  if (el) { el.style.opacity = '0.3'; el.style.pointerEvents = 'none'; }
}

// toggleMsgOptions - تعريف آمن للدالة القديمة
function toggleMsgOptions(msgId, isOwn) {
  // دالة موروثة - تحويل للنسخة الجديدة
  if (typeof showMsgOptionsCenter === 'function') {
    showMsgOptionsCenter({ stopPropagation: function(){} }, msgId, isOwn);
  }
}
window.toggleMsgOptions = toggleMsgOptions;

// ===== خيارات الرسالة - لافتة مركزية ثابتة =====
function showMsgOptionsCenter(e, msgId, isOwn) {
  e.stopPropagation();
  document.querySelectorAll('.msg-options-center-overlay').forEach(function(el) { el.remove(); });

  var overlay = document.createElement('div');
  overlay.className = 'msg-options-center-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.25);';

  var menu = document.createElement('div');
  menu.style.cssText = 'background:#fff;border-radius:14px;overflow:hidden;min-width:170px;max-width:220px;box-shadow:0 8px 28px rgba(0,0,0,0.18);border:1px solid #f1f5f9;';

  var items = [
    { icon: 'fa-reply',    label: 'رد على الرسالة',  action: function() { overlay.remove(); replyToMsg(msgId); } },
    { icon: 'fa-eye-slash', label: 'إخفاء الرسالة',  action: function() { overlay.remove(); hideMsg(msgId); } },
  ];
  if (!isOwn) {
    items.push({ icon: 'fa-flag', label: 'بلاغ عن الرسالة', action: function() { overlay.remove(); reportMsg(msgId); } });
  }

  items.forEach(function(item, idx) {
    var row = document.createElement('div');
    row.style.cssText = 'display:flex;align-items:center;gap:12px;padding:12px 16px;cursor:pointer;transition:background 0.15s;' + (idx < items.length - 1 ? 'border-bottom:1px solid #f1f5f9;' : '');
    row.innerHTML = '<i class="fas ' + item.icon + '" style="color:#94a3b8;font-size:14px;width:18px;text-align:center;flex-shrink:0;"></i>'
      + '<span style="font-size:13px;font-weight:700;color:#374151;">' + item.label + '</span>';
    row.addEventListener('mouseover', function() {
      this.style.background = '#f8fafc';
      this.querySelector('i').style.color = '#475569';
    });
    row.addEventListener('mouseout', function() {
      this.style.background = 'transparent';
      this.querySelector('i').style.color = '#94a3b8';
    });
    row.addEventListener('click', item.action);
    menu.appendChild(row);
  });

  overlay.appendChild(menu);
  document.body.appendChild(overlay);
  overlay.addEventListener('click', function(ev) { if (ev.target === overlay) overlay.remove(); });
}
window.showMsgOptionsCenter = showMsgOptionsCenter;
window.replyToMsg = replyToMsg;
window.cancelReply = cancelReply;
window.hideMsg = hideMsg;
window.reportMsg = reportMsg;
window.highlightMsg = highlightMsg;

// ===== تعديل الملف الشخصي =====
function editProfileModal() {
  closeProfileModal();
  const modal = document.getElementById('small_modal');
  const content = document.getElementById('small_modal_content');
  
  content.innerHTML = `
    <div style="padding: 20px; text-align: center;">
      <h3 style="margin-bottom: 20px; color: var(--accent); font-size: 22px; font-weight: 800;">تعديل الملف الشخصي</h3>

      <select id="edit-gender" style="width: 100%; padding: 14px; margin-bottom: 20px; border: 2px solid var(--border); border-radius: 10px; background: var(--bg-input); color: var(--text-primary); font-family: 'Almarai', sans-serif; text-align: right; font-size: 15px;">
        <option value="boy" ${currentUser.gender === 'boy' ? 'selected' : ''}>ذكر</option>
        <option value="girl" ${currentUser.gender === 'girl' ? 'selected' : ''}>أنثى</option>
        <option value="nosex" ${currentUser.gender === 'nosex' ? 'selected' : ''}>غير محدد</option>
      </select>
      <button onclick="saveProfile()" style="width: 100%; padding: 14px; background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); color: white; border: none; border-radius: 10px; font-size: 17px; font-weight: 700; cursor: pointer; font-family: 'Almarai', sans-serif;">
        <i class="fas fa-save"></i> حفظ التعديلات
      </button>
    </div>
  `;
  
  modal.style.display = 'flex';
}

function saveProfile() {
  const newGender = document.getElementById('edit-gender').value;
  const newName = currentUser.name;
  currentUser.gender = newGender;
  
  const memberObj = members.find(m => m.id === currentUser.id);
  if (memberObj) {
    memberObj.name = newName;
    memberObj.gender = newGender;
  }
  
  updateHeaderAvatar();
  
  renderMembers();
  
  saveUserData();
  
  closeModal();
  showNotificationMessage('نجاح', 'تم تحديث الملف الشخصي بنجاح', 'success');
}

function handleProfileImageUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  // تحديد هدف التعديل (المستخدم الحالي أو عضو آخر)
  var targetUid = event.target.getAttribute('data-target-uid') || (currentUser ? currentUser.id : null);
  var isEditingOther = targetUid && currentUser && targetUid !== currentUser.id;
  var targetMemberObj = isEditingOther ? members.find(function(m){ return m.id === targetUid; }) : null;
  // الزائر لا يمكنه تغيير الصورة
  if (currentUser && currentUser.role === 'زائر' && !isEditingOther) {
    showNotificationMessage('تنبيه', 'الزوار لا يمكنهم تغيير الصورة. سجّل حسابك أولاً!', 'info');
    return;
  }
  
  const reader = new FileReader();
  reader.onload = function(e) {
    const dataUrl = e.target.result;
    if (isEditingOther && targetMemberObj) {
      // تعديل صورة عضو آخر
      targetMemberObj.avatarUrl = dataUrl;
      showNotificationMessage('نجاح', 'تم تغيير صورة ' + targetMemberObj.name, 'success');
      renderMembers();
      return;
    }
    currentUser.avatarUrl = dataUrl;
    
    const memberObj = members.find(m => m.id === currentUser.id);
    if (memberObj) memberObj.avatarUrl = dataUrl;
    
    saveUserData();
    
    // تحديث أيقونة الهيدر
    updateHeaderAvatar();
    
    showNotificationMessage('نجاح', 'تم تحديث الصورة الشخصية', 'success');
    renderMembers();

    // تحديث الصورة مباشرة في DOM بدون إعادة رسم الملف الشخصي
    const avatarEl = document.querySelector('#profile-container .member-avatar.avsex');
    if (avatarEl) {
      const existingImg = avatarEl.querySelector('img[style*="border-radius:50%"]');
      if (existingImg) {
        existingImg.src = dataUrl;
      } else {
        // إزالة النص وإضافة الصورة
        Array.from(avatarEl.childNodes).forEach(n => {
          if (n.nodeType === Node.TEXT_NODE) n.remove();
        });
        const img = document.createElement('img');
        img.src = dataUrl;
        img.style.cssText = 'width:100%;height:100%;object-fit:cover;z-index:1;border-radius:50%;';
        avatarEl.insertBefore(img, avatarEl.firstChild);
      }
    }
  };
  reader.readAsDataURL(file);
}

function toggleProfileEditMode(e, targetMemberId) {
  if (e && e.stopPropagation) e.stopPropagation();
  if (e && e.preventDefault) e.preventDefault();
  const container = document.getElementById('profile-container');
  if (!container) return;

  // تحديد هل نعدل ملف شخص آخر أم ملفنا
  var editingMemberId = targetMemberId || (currentUser ? currentUser.id : null);
  var isEditingOther = editingMemberId && currentUser && editingMemberId !== currentUser.id;
  var editTarget = isEditingOther ? members.find(function(m){ return m.id === editingMemberId; }) : currentUser;
  if (!editTarget) editTarget = currentUser;
  const overlays = container.querySelectorAll('.edit-overlay, .avatar-actions');
  const isEditing = container.getAttribute('data-editing') === 'true';
  const newState = !isEditing;

  container.setAttribute('data-editing', newState);

  overlays.forEach(el => {
    el.style.opacity = newState ? '1' : '0';
    el.style.pointerEvents = newState ? 'auto' : 'none';
  });

  // تحويل شريط التبويبات
  const tabsNormal = document.getElementById('profile-tabs-normal');
  const tabsEdit = document.getElementById('profile-tabs-edit');
  if (tabsNormal && tabsEdit) {
    tabsNormal.style.display = newState ? 'none' : 'flex';
    tabsEdit.style.display = newState ? 'flex' : 'none';
  }

  // تغيير أيقونة الزر: قلم → عين
  const editBtn = document.getElementById('profile-edit-toggle-btn');
  if (editBtn) {
    if (newState) {
      editBtn.innerHTML = '<i class="fas fa-eye"></i>';
      editBtn.style.background = 'rgba(0,0,0,0.28)';
      editBtn.style.color = 'white';
      // إظهار زر القلم بجانب الاسم عند تفعيل وضع التعديل
      var pencilBtn = document.getElementById('inline-name-pencil-btn');
      if (pencilBtn) { pencilBtn.style.display = 'flex'; }
      // تفعيل تبويب حساب تلقائياً
      switchEditTab('account', editingMemberId);
      // عند تعديل عضو آخر - إخفاء تبويبات غير ضرورية
      if (editingMemberId && currentUser && editingMemberId !== currentUser.id) {
        // حفظ معرف العضو المستهدف في الحاوي
        var pc2 = document.getElementById('profile-container');
        if (pc2) pc2.setAttribute('data-edit-target', editingMemberId);
        var moreTabBtn2 = document.getElementById('edit-tab-more');
        if (moreTabBtn2) moreTabBtn2.style.display = 'none';
        
      }
    } else {
      // عند الضغط على العين → حفظ تلقائي لبيانات العمر والجنس إن كان النموذج مفتوحاً
      const genderHidden = document.getElementById('gender-hidden-val');
      if (genderHidden) {
        const newAge = drumCurrentAge;
        const newGender = genderHidden.value;
        currentUser.age = newAge;
        currentUser.gender = newGender;
        const memberObj = members.find(m => m.id === currentUser.id);
        if (memberObj) { memberObj.age = newAge; memberObj.gender = newGender; }
        if (userAvatarSm) {
    userAvatarSm.innerHTML = '';
    userAvatarSm.removeAttribute('style');
    userAvatarSm.className = 'user-avatar-sm header-avatar';
    if (newGender === 'boy') {
      updateHeaderAvatar(); // boy avatar
    } else if (newGender === 'girl') {
      updateHeaderAvatar(); // girl avatar
    } else {
      userAvatarSm.style.background = currentUser ? currentUser.color : '#2563eb';
      userAvatarSm.innerHTML = '<span style="font-size:18px;color:white;font-weight:700;">' + (currentUser ? getInitials(currentUser.name) : '؟') + '</span>';
    }
  }
        renderMembers();
        saveUserData();
        showNotificationMessage('نجاح', 'تم حفظ البيانات بنجاح ✅', 'success');
      }
      editBtn.innerHTML = '<i class="fas fa-pen-to-square"></i>';
      editBtn.style.background = 'rgba(0,0,0,0.28)';
      editBtn.style.color = 'white';
      
      // إخفاء زر القلم عند الخروج من وضع التعديل
      var pencilBtnHide = document.getElementById('inline-name-pencil-btn');
      if (pencilBtnHide) { pencilBtnHide.style.display = 'none'; }
      // إعادة تبويب المعلومات
      const myInfoForm = document.getElementById('edit-myinfo-form');
      if (myInfoForm) myInfoForm.remove();
      const bioForm = document.getElementById('edit-bio-form');
      if (bioForm) bioForm.remove();
      const dataForm = document.getElementById('edit-data-form-content');
      if (dataForm) dataForm.remove();
      const accMenu = document.getElementById('edit-account-menu-content');
      if (accMenu) accMenu.style.display = 'none';
      const moreMenu = document.getElementById('edit-more-content');
      if (moreMenu) moreMenu.style.display = 'none';
      
      showProfileTab('info');
    }
  }
}
window.toggleProfileEditMode = toggleProfileEditMode;

// ===== بناء HTML لتبويب المزيد =====
function buildMoreTabHTML() {
  return '<div style="border-radius:14px;overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,0.06);margin-bottom:16px;background:#fff;">'
    // إدارة التجاهل
    + '<div style="display:flex;align-items:center;gap:13px;padding:14px 16px;background:#fff;border-bottom:1px solid #f1f5f9;cursor:pointer;transition:background 0.18s;" onmouseover="this.style.background=\'#f8fafc\'" onmouseout="this.style.background=\'#fff\'" onclick="openIgnoreManager()">'
    + '<div style="width:40px;height:40px;border-radius:11px;background:#f8fafc;border:1.5px solid #e2e8f0;display:flex;align-items:center;justify-content:center;flex-shrink:0;"><i class="fas fa-ban" style="color:#64748b;font-size:16px;"></i></div>'
    + '<div style="flex:1;"><div style="font-size:14px;font-weight:800;color:#1e293b;">إدارة التجاهل</div><div style="font-size:11px;color:#94a3b8;margin-top:2px;">المستخدمون المحظورون</div></div>'
    + '<i class="fas fa-chevron-left" style="color:#cbd5e1;font-size:12px;"></i>'
    + '</div>'
    // Preferences
    + '<div style="display:flex;align-items:center;gap:13px;padding:14px 16px;background:#fff;border-bottom:1px solid #f1f5f9;cursor:pointer;transition:background 0.18s;" onmouseover="this.style.background=\'#f8fafc\'" onmouseout="this.style.background=\'#fff\'" onclick="openPreferencesModal()">'
    + '<div style="width:40px;height:40px;border-radius:11px;background:#f8fafc;border:1.5px solid #e2e8f0;display:flex;align-items:center;justify-content:center;flex-shrink:0;"><i class="fas fa-user-tie" style="color:#64748b;font-size:16px;"></i></div>'
    + '<div style="flex:1;"><div style="font-size:14px;font-weight:800;color:#1e293b;">Preferences</div><div style="font-size:11px;color:#94a3b8;margin-top:2px;">تفضيلات وإعدادات متقدمة</div></div>'
    + '<i class="fas fa-chevron-left" style="color:#cbd5e1;font-size:12px;"></i>'
    + '</div>'
    // إعدادات الخصوصية
    + '<div style="display:flex;align-items:center;gap:13px;padding:14px 16px;background:#fff;border-bottom:1px solid #f1f5f9;cursor:pointer;transition:background 0.18s;" onmouseover="this.style.background=\'#f8fafc\'" onmouseout="this.style.background=\'#fff\'" onclick="openPrivacyModal()">'
    + '<div style="width:40px;height:40px;border-radius:11px;background:#f8fafc;border:1.5px solid #e2e8f0;display:flex;align-items:center;justify-content:center;flex-shrink:0;"><i class="fas fa-shield-halved" style="color:#64748b;font-size:16px;"></i></div>'
    + '<div style="flex:1;"><div style="font-size:14px;font-weight:800;color:#1e293b;">إعدادات الخصوصية</div><div style="font-size:11px;color:#94a3b8;margin-top:2px;">تحكم بمن يرى معلوماتك</div></div>'
    + '<i class="fas fa-chevron-left" style="color:#cbd5e1;font-size:12px;"></i>'
    + '</div>'
    // اللغة والموقع
    + '<div style="display:flex;align-items:center;gap:13px;padding:14px 16px;background:#fff;border-bottom:1px solid #f1f5f9;cursor:pointer;transition:background 0.18s;" onmouseover="this.style.background=\'#f8fafc\'" onmouseout="this.style.background=\'#fff\'" onclick="openLocationLanguageModal()">'
    + '<div style="width:40px;height:40px;border-radius:11px;background:#f8fafc;border:1.5px solid #e2e8f0;display:flex;align-items:center;justify-content:center;flex-shrink:0;"><i class="fas fa-globe" style="color:#64748b;font-size:16px;"></i></div>'
    + '<div style="flex:1;"><div style="font-size:14px;font-weight:800;color:#1e293b;">اللغة / الموقع</div><div style="font-size:11px;color:#94a3b8;margin-top:2px;">تغيير اللغة والمنطقة الجغرافية</div></div>'
    + '<i class="fas fa-chevron-left" style="color:#cbd5e1;font-size:12px;"></i>'
    + '</div>'
    // تغيير الباسورد
    + '<div style="display:flex;align-items:center;gap:13px;padding:14px 16px;background:#fff;border-bottom:1px solid #f1f5f9;cursor:pointer;transition:background 0.18s;" onmouseover="this.style.background=\'#f8fafc\'" onmouseout="this.style.background=\'#fff\'" onclick="openChangePasswordModal()">'
    + '<div style="width:40px;height:40px;border-radius:11px;background:#f8fafc;border:1.5px solid #e2e8f0;display:flex;align-items:center;justify-content:center;flex-shrink:0;"><i class="fas fa-key" style="color:#64748b;font-size:16px;"></i></div>'
    + '<div style="flex:1;"><div style="font-size:14px;font-weight:800;color:#1e293b;">تغيير الباسوورد</div><div style="font-size:11px;color:#94a3b8;margin-top:2px;">تحديث كلمة المرور الخاصة بك</div></div>'
    + '<i class="fas fa-chevron-left" style="color:#cbd5e1;font-size:12px;"></i>'
    + '</div>'
    // الأصدقاء
    + '<div style="display:flex;align-items:center;gap:13px;padding:14px 16px;background:#fff;border-bottom:1px solid #f1f5f9;">'
    + '<div style="width:40px;height:40px;border-radius:11px;background:#f8fafc;border:1.5px solid #e2e8f0;display:flex;align-items:center;justify-content:center;flex-shrink:0;"><i class="fas fa-user-friends" style="color:#64748b;font-size:16px;"></i></div>'
    + '<div style="flex:1;"><div style="font-size:14px;font-weight:800;color:#1e293b;">الأصدقاء</div><div style="font-size:11px;color:#94a3b8;margin-top:2px;">قائمة أصدقائك</div></div>'
    + '<span style="background:#f1f5f9;color:#64748b;font-size:12px;font-weight:800;padding:4px 13px;border-radius:20px;">' + friends.length + '</span>'
    + '</div>'
    + '</div>'
    // زر حذف الحساب
    + '<button onclick="openDeleteAccountModal();"'
    + ' style="width:100%;padding:14px;background:linear-gradient(135deg,#fff1f2,#ffe4e6);border:1.5px solid #fecaca;border-radius:13px;color:#ef4444;font-size:14px;font-weight:800;cursor:pointer;font-family:\'Almarai\',sans-serif;display:flex;align-items:center;justify-content:center;gap:9px;transition:all 0.2s;box-shadow:0 2px 8px rgba(239,68,68,0.1);"'
    + ' onmouseover="this.style.background=\'linear-gradient(135deg,#fecaca,#fca5a5)\';this.style.borderColor=\'#f87171\'" onmouseout="this.style.background=\'linear-gradient(135deg,#fff1f2,#ffe4e6)\';this.style.borderColor=\'#fecaca\'">'  
    + '<i class="fas fa-trash"></i> حذف الحساب</button>';
}
window.buildMoreTabHTML = buildMoreTabHTML;

// ===== تبديل تبويبات وضع التعديل =====
function switchEditTab(tab, targetMemberId) {
  const tabAccount = document.getElementById('edit-tab-account');
  const tabMore    = document.getElementById('edit-tab-more');
  const profileTabContent = document.getElementById('profile-tab-content');

  // إخفاء كل المحتويات أولاً
  ['info','myinfo','friends','gifts'].forEach(id => {
    const el = document.getElementById(id + '-content');
    if (el) el.style.display = 'none';
  });
  const moreContent = document.getElementById('edit-more-content');
  if (moreContent) moreContent.style.display = 'none';
  const accountMenuContent = document.getElementById('edit-account-menu-content');
  if (accountMenuContent) accountMenuContent.style.display = 'none';
  const profileEditContent = document.getElementById('edit-profile-content');
  if (profileEditContent) profileEditContent.style.display = 'none';

    var _editTargetForProfile = targetMemberId || (currentUser ? currentUser.id : null);
    var _isEditingOtherForProfile = _editTargetForProfile && currentUser && _editTargetForProfile !== currentUser.id;

  if (tab === 'account') {
    // ===== تبويب حساب: قائمة الخيارات الستة =====
    if (tabAccount) {
      tabAccount.style.background = '#475569';
    tabAccount.style.color = 'white';
    tabAccount.style.boxShadow = '0 2px 8px rgba(71,85,105,0.25)';
    }
    if (tabMore) {
      tabMore.style.background = '#f1f5f9';
      tabMore.style.color = '#64748b';
      tabMore.style.boxShadow = 'none';
    }

    // تحديد العضو المستهدف (نفسه أو عضو آخر)
    var _editTargetId = targetMemberId || (currentUser ? currentUser.id : null);
    var _isEditingOther = _editTargetId && currentUser && _editTargetId !== currentUser.id;
    var _editTargetMember = _isEditingOther ? members.find(function(m){ return m.id === _editTargetId; }) : null;

    let accountMenu = document.getElementById('edit-account-menu-content');
    if (!accountMenu) {
      accountMenu = document.createElement('div');
      accountMenu.id = 'edit-account-menu-content';

      // إذا كنا نعدل عضو آخر - نبني قائمة الأوامر الإدارية
      if (_isEditingOther && _editTargetMember) {
        var _adminActionsHTML = _buildAdminActionsForMember(_editTargetMember);
        accountMenu.innerHTML = _adminActionsHTML;
        if (profileTabContent) profileTabContent.appendChild(accountMenu);
        return;
      }

      accountMenu.innerHTML = `
        <div style="border-radius: 14px; overflow: hidden; box-shadow: 0 2px 12px rgba(0,0,0,0.06); margin-bottom: 16px; background: #fff;">

          ${(currentUser && (currentUser.role === 'مالك' || currentUser.role === 'سوبر')) ? `
          <div style="display:flex;align-items:center;gap:13px;padding:14px 16px;background:#fff;border-bottom:1px solid #f1f5f9;cursor:pointer;transition:background 0.18s;" onmouseover="this.style.background='#f8fafc'" onmouseout="this.style.background='#fff'" onclick="event.stopPropagation(); var _oldClose = document.getElementById('profile_modal'); if(_oldClose) _oldClose.style.zIndex='9000'; openOwnerRenameModal();">
            <div style="width:40px;height:40px;border-radius:11px;background:#eff6ff;border:1.5px solid #bfdbfe;display:flex;align-items:center;justify-content:center;flex-shrink:0;"><i class="fas fa-pen" style="color:#2563eb;font-size:16px;"></i></div>
            <div style="flex:1;"><div style="font-size:14px;font-weight:800;color:#1e293b;">تغيير الاسم</div><div style="font-size:11px;color:#94a3b8;margin-top:2px;">تغيير اسمك في الشات</div></div>
            <i class="fas fa-chevron-left" style="color:#cbd5e1;font-size:12px;"></i>
          </div>` : ''}

          <div style="display:flex;align-items:center;gap:13px;padding:14px 16px;background:#fff;border-bottom:1px solid #f1f5f9;cursor:pointer;transition:background 0.18s;" onmouseover="this.style.background='#f8fafc'" onmouseout="this.style.background='#fff'" onclick="openEditDataModal()">
            <div style="width:40px;height:40px;border-radius:11px;background:#f8fafc;border:1.5px solid #e2e8f0;display:flex;align-items:center;justify-content:center;flex-shrink:0;"><i class="fas fa-id-card" style="color:#64748b;font-size:16px;"></i></div>
            <div style="flex:1;"><div style="font-size:14px;font-weight:800;color:#1e293b;">تحرير البيانات</div><div style="font-size:11px;color:#94a3b8;margin-top:2px;">العمر والجنس</div></div>
            <i class="fas fa-chevron-left" style="color:#cbd5e1;font-size:12px;"></i>
          </div>

          <div style="display:flex;align-items:center;gap:13px;padding:14px 16px;background:#fff;border-bottom:1px solid #f1f5f9;cursor:pointer;transition:background 0.18s;" onmouseover="this.style.background='#f8fafc'" onmouseout="this.style.background='#fff'" onclick="openMyInfoModal()">
            <div style="width:40px;height:40px;border-radius:11px;background:#f8fafc;border:1.5px solid #e2e8f0;display:flex;align-items:center;justify-content:center;flex-shrink:0;"><i class="fas fa-user-edit" style="color:#64748b;font-size:16px;"></i></div>
            <div style="flex:1;"><div style="font-size:14px;font-weight:800;color:#1e293b;">تحرير معلوماتي</div><div style="font-size:11px;color:#94a3b8;margin-top:2px;">اكتب نبذة عن نفسك</div></div>
            <i class="fas fa-chevron-left" style="color:#cbd5e1;font-size:12px;"></i>
          </div>

          <div style="display:flex;align-items:center;gap:13px;padding:14px 16px;background:#fff;border-bottom:1px solid #f1f5f9;cursor:pointer;transition:background 0.18s;" onmouseover="this.style.background='#f8fafc'" onmouseout="this.style.background='#fff'" onclick="openStatusModal()">
            <div style="width:40px;height:40px;border-radius:11px;background:#f8fafc;border:1.5px solid #e2e8f0;display:flex;align-items:center;justify-content:center;flex-shrink:0;"><i class="fas fa-circle-dot" style="color:#64748b;font-size:16px;"></i></div>
            <div style="flex:1;"><div style="font-size:14px;font-weight:800;color:#1e293b;">تعديل الحالة</div><div style="font-size:11px;color:#94a3b8;margin-top:2px;">متصل / بعيد / مشغول</div></div>
            <i class="fas fa-chevron-left" style="color:#cbd5e1;font-size:12px;"></i>
          </div>

          <div style="display:flex;align-items:center;gap:13px;padding:14px 16px;background:#fff;border-bottom:1px solid #f1f5f9;cursor:pointer;transition:background 0.18s;" onmouseover="this.style.background='#f8fafc'" onmouseout="this.style.background='#fff'" onclick="switchToSubSection('edit-namecolor')">
            <div style="width:40px;height:40px;border-radius:11px;background:#f8fafc;border:1.5px solid #e2e8f0;display:flex;align-items:center;justify-content:center;flex-shrink:0;"><i class="fas fa-palette" style="color:#64748b;font-size:16px;"></i></div>
            <div style="flex:1;"><div style="font-size:14px;font-weight:800;color:#1e293b;">لون إسم المستخدم</div><div style="font-size:11px;color:#94a3b8;margin-top:2px;">خصّص لون اسمك في الشات</div></div>
            <i class="fas fa-chevron-left" style="color:#cbd5e1;font-size:12px;"></i>
          </div>

          <div style="display:flex;align-items:center;gap:13px;padding:14px 16px;background:#fff;border-bottom:1px solid #f1f5f9;cursor:pointer;transition:background 0.18s;" onmouseover="this.style.background='#f8fafc'" onmouseout="this.style.background='#fff'" onclick="switchToSubSection('edit-fontcolor')">
            <div style="width:40px;height:40px;border-radius:11px;background:#f8fafc;border:1.5px solid #e2e8f0;display:flex;align-items:center;justify-content:center;flex-shrink:0;"><i class="fas fa-font" style="color:#64748b;font-size:16px;"></i></div>
            <div style="flex:1;"><div style="font-size:14px;font-weight:800;color:#1e293b;">لون خط كتابة الدردشة</div><div style="font-size:11px;color:#94a3b8;margin-top:2px;">لون نص رسائلك في الشات</div></div>
            <i class="fas fa-chevron-left" style="color:#cbd5e1;font-size:12px;"></i>
          </div>

          <div style="display:flex;align-items:center;gap:13px;padding:14px 16px;background:#fff;cursor:pointer;transition:background 0.18s;" onmouseover="this.style.background='#f8fafc'" onmouseout="this.style.background='#fff'" onclick="switchToSubSection('edit-sounds')">
            <div style="width:40px;height:40px;border-radius:11px;background:#f8fafc;border:1.5px solid #e2e8f0;display:flex;align-items:center;justify-content:center;flex-shrink:0;"><i class="fas fa-volume-high" style="color:#64748b;font-size:16px;"></i></div>
            <div style="flex:1;"><div style="font-size:14px;font-weight:800;color:#1e293b;">الأصوات</div><div style="font-size:11px;color:#94a3b8;margin-top:2px;">إعدادات أصوات الإشعارات</div></div>
            <i class="fas fa-chevron-left" style="color:#cbd5e1;font-size:12px;"></i>
          </div>
          </div>
      `;
      if (profileTabContent) profileTabContent.appendChild(accountMenu);
    } else {
      accountMenu.style.display = 'block';
    }

  } else {
    // ===== تبويب المزيد =====
    if (tabMore) {
      tabMore.style.background = 'linear-gradient(135deg, #475569, #334155)';
      tabMore.style.color = 'white';
      tabMore.style.boxShadow = '0 3px 12px rgba(71,85,105,0.3)';
    }
    if (tabAccount) {
      tabAccount.style.background = '#f1f5f9';
      tabAccount.style.color = '#64748b';
      tabAccount.style.boxShadow = 'none';
    }

    let moreContainer = document.getElementById('edit-more-content');
    if (!moreContainer) {
      const div = document.createElement('div');
      div.id = 'edit-more-content';
      div.innerHTML = buildMoreTabHTML();
      if (profileTabContent) profileTabContent.appendChild(div);
      moreContainer = div;
    } else {
      moreContainer.style.display = 'block';
    }
    // إزالة الأزرار القديمة بعد الرسم
    setTimeout(function() {
      var mc = document.getElementById('edit-more-content');
      if (!mc) return;
      mc.querySelectorAll('[style*="display:flex"]').forEach(function(el) {
        var txt = el.textContent || '';
        if (txt.includes('\u0642\u0627\u0626\u0645\u0629 \u0623\u0635\u062f\u0642\u0627\u0626\u0643') ||
            txt.includes('\u062d\u0627\u0644\u0629 \u0627\u0644\u062d\u0633\u0627\u0628') ||
            txt.includes('\u062a\u062d\u062f\u064a\u062b \u0628\u064a\u0627\u0646\u0627\u062a \u0627\u0644\u062f\u062e\u0648\u0644') ||
            txt.includes('\u062a\u063a\u064a\u064a\u0631 \u0643\u0644\u0645\u0629 \u0627\u0644\u0645\u0631\u0648\u0631 \u0627\u0644\u0642\u062f\u064a\u0645') ||
            txt.includes('\u0625\u0639\u062f\u0627\u062f\u0627\u062a \u0627\u0644\u062e\u0635\u0648\u0635\u064a\u0629 \u0627\u0644\u0642\u062f\u064a\u0645\u0629')) {
          el.style.display = 'none';
        }
      });
    }, 50);
  }
}
window.switchEditTab = switchEditTab;

// ===== الانتقال للأقسام الفرعية في الحساب =====
function switchToSubSection(section) {
  if (section === 'edit-myinfo') {
    showMyInfoForm();
    return;
  }
  if (section === 'edit-data') {
    openEditDataModal();
    return;
  }
  if (section === 'edit-status') {
    showEditStatusForm();
    return;
  }
  if (section === 'edit-namecolor') {
    openNameColorModal();
    return;
  }
  if (section === 'edit-fontcolor') {
    openFontColorModal();
    return;
  }
  if (section === 'edit-sounds') {
    openSoundsModal();
    return;
  }
  showComingSoon(
    section === 'edit-status' ? 'تعديل الحالة' :
    section === 'edit-namecolor' ? 'لون إسم المستخدم' :
    section === 'edit-fontcolor' ? 'لون الخط' :
    section === 'edit-sounds' ? 'الأصوات' : section,
    section === 'edit-status' ? 'fa-circle-dot' :
    section === 'edit-namecolor' ? 'fa-palette' :
    section === 'edit-fontcolor' ? 'fa-font' : 'fa-volume-high',
    section === 'edit-status' ? '#22c55e' :
    section === 'edit-namecolor' ? '#d97706' :
    section === 'edit-fontcolor' ? '#db2777' : '#0891b2'
  );
}
window.switchToSubSection = switchToSubSection;

// ===== لوحة تعديل الحالة =====
function showEditStatusForm() {
  const profileTabContent = document.getElementById('profile-tab-content');
  if (!profileTabContent) return;

  // إخفاء كل المحتويات
  ['info','myinfo','friends','gifts'].forEach(id => {
    const el = document.getElementById(id + '-content');
    if (el) el.style.display = 'none';
  });
  const accMenu = document.getElementById('edit-account-menu-content');
  if (accMenu) accMenu.style.display = 'none';
  const moreMenu = document.getElementById('edit-more-content');
  if (moreMenu) moreMenu.style.display = 'none';

  // إزالة أي نموذج قديم
  const oldForm = document.getElementById('edit-status-form');
  if (oldForm) oldForm.remove();

  const currentStatus = sanitizeStatusText(currentUser.statusText || '');
  const MAX_CHARS = 20;

  const form = document.createElement('div');
  form.id = 'edit-status-form';
  form.innerHTML = `
    <div style="background:#fff;border-radius:14px;box-shadow:0 2px 12px rgba(0,0,0,0.06);margin-bottom:16px;overflow:hidden;">

      <!-- رأس النموذج -->
      <div style="background:linear-gradient(135deg,#f0fdf4,#dcfce7);padding:14px 16px;display:flex;align-items:center;gap:10px;">
        <button onclick="switchEditTab('account')" style="background:transparent;border:none;color:#16a34a;cursor:pointer;font-size:18px;padding:4px;border-radius:8px;transition:background 0.2s;" onmouseover="this.style.background='rgba(22,163,74,0.1)'" onmouseout="this.style.background='transparent'" title="رجوع">
          <i class="fas fa-chevron-right"></i>
        </button>
        <div style="width:36px;height:36px;border-radius:10px;background:#f0fdf4;border:1.5px solid rgba(22,163,74,0.25);display:flex;align-items:center;justify-content:center;">
          <i class="fas fa-circle-dot" style="color:#22c55e;font-size:16px;"></i>
        </div>
        <div>
          <div style="font-size:15px;font-weight:800;color:#1e293b;">تعديل الحالة</div>
          <div style="font-size:11px;color:#64748b;margin-top:1px;">تظهر تحت اسمك في الملف الشخصي</div>
        </div>
      </div>

      <div style="padding:20px 16px 22px;">

        <!-- معاينة الحالة -->
        <div style="background:#f8fafc;border-radius:12px;padding:14px 16px;margin-bottom:18px;display:flex;align-items:center;gap:12px;border:1.5px solid #e2e8f0;">
          <div class="member-avatar avsex ${currentUser.gender}" style="${currentUser.avatarUrl ? 'background:' + currentUser.color + ';' : buildDefaultAvatarStyle(currentUser.gender, currentUser.color)}width:46px;height:46px;font-size:18px;flex-shrink:0;">
            ${currentUser.avatarUrl ? '<img src="' + currentUser.avatarUrl + '" style="width:100%;height:100%;border-radius:50%;object-fit:cover;z-index:1;">' : ((currentUser.gender === 'boy' || currentUser.gender === 'girl') ? '' : getInitials(currentUser.name))}
          </div>
          <div style="flex:1;min-width:0;">
            <div style="font-size:15px;font-weight:900;color:#1e293b;margin-bottom:4px;${currentUser.nameFont ? getFontStyle(currentUser.nameFont) : ''}">${escapeHtml(currentUser.name)}</div>
            <div id="status-preview-text" style="font-size:12px;color:rgba(255,255,255,0.75);background:linear-gradient(135deg,#334155,#475569);padding:4px 10px;border-radius:20px;display:inline-block;max-width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:60px;min-height:22px;">
              ${currentStatus ? escapeHtml(currentStatus) : '<span style="opacity:0.5;">لا توجد حالة...</span>'}
            </div>
          </div>
        </div>

        <!-- حقل الكتابة -->
        <div style="position:relative;margin-bottom:16px;">
          <textarea
            id="status-text-input"
            maxlength="${MAX_CHARS}"
            placeholder="اكتب حالتك هنا... مثال: سعيد بوجودي 😊"
            style="width:100%;min-height:90px;padding:13px 14px;border:2px solid #e2e8f0;border-radius:12px;font-family:'Almarai',sans-serif;font-size:14px;color:#1e293b;resize:none;outline:none;line-height:1.7;transition:border-color 0.2s;box-sizing:border-box;background:#f8fafc;"
            onfocus="this.style.borderColor='#22c55e';this.style.background='#fff'"
            onblur="this.style.borderColor='#e2e8f0';this.style.background='#f8fafc'"
            oninput="updateStatusPreview(this.value)">${escapeHtml(currentStatus)}</textarea>
          <!-- عداد الأحرف -->
          <div style="position:absolute;bottom:10px;left:12px;font-size:11px;color:#94a3b8;font-weight:700;" id="status-char-counter">${currentStatus.length} / ${MAX_CHARS}</div>
        </div>

        <!-- اقتراحات سريعة -->
        <div style="margin-bottom:18px;">
          <div style="font-size:12px;font-weight:700;color:#64748b;margin-bottom:8px;">اقتراحات سريعة:</div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            ${[
              'في قمة النشاط 🔥',
              'سعيد بوجودي هنا 😊',
              'المزاج رايق 😎',
              'الحمد لله دائمًا 🤍',
              'الحياة جميلة ✨'
            ].map(s => `<button onclick="setStatusSuggestion('${s.replace(/'/g, "\\'")}')"
              style="padding:5px 11px;background:#f1f5f9;border:1.5px solid #e2e8f0;border-radius:20px;font-family:'Almarai',sans-serif;font-size:11px;color:#475569;cursor:pointer;transition:all 0.2s;white-space:nowrap;"
              onmouseover="this.style.background='#dcfce7';this.style.borderColor='#22c55e';this.style.color='#166534'"
              onmouseout="this.style.background='#f1f5f9';this.style.borderColor='#e2e8f0';this.style.color='#475569'">${s}</button>`).join('')}
          </div>
        </div>

        <!-- أزرار الحفظ والمسح -->
        <div style="display:flex;gap:10px;">
          <button onclick="clearStatusText()" style="flex:0 0 auto;padding:13px 16px;background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:12px;color:#64748b;font-family:'Almarai',sans-serif;font-size:14px;font-weight:700;cursor:pointer;transition:all 0.2s;display:flex;align-items:center;gap:6px;"
            onmouseover="this.style.background='#fff1f2';this.style.borderColor='#fecaca';this.style.color='#ef4444'"
            onmouseout="this.style.background='#f8fafc';this.style.borderColor='#e2e8f0';this.style.color='#64748b'">
            <i class="fas fa-eraser"></i> مسح
          </button>
          <button onclick="saveStatusText()" style="flex:1;padding:13px;background:linear-gradient(135deg,#f97316,#ea580c);color:white;border:none;border-radius:12px;font-size:15px;font-weight:800;cursor:pointer;font-family:'Almarai',sans-serif;box-shadow:0 4px 14px rgba(249,115,22,0.35);transition:all 0.2s;display:flex;align-items:center;justify-content:center;gap:8px;"
            onmouseover="this.style.transform='translateY(-2px)';this.style.boxShadow='0 6px 20px rgba(249,115,22,0.45)'"
            onmouseout="this.style.transform='translateY(0)';this.style.boxShadow='0 4px 14px rgba(249,115,22,0.35)'">
            <i class="fas fa-save"></i> حفظ الحالة
          </button>
        </div>

      </div>
    </div>
  `;

  profileTabContent.appendChild(form);

  // تحديث عداد الأحرف مباشرة
  const textarea = document.getElementById('status-text-input');
  if (textarea) {
    textarea.addEventListener('input', function() {
      const counter = document.getElementById('status-char-counter');
      if (counter) {
        counter.textContent = this.value.length + ' / ' + MAX_CHARS;
        counter.style.color = this.value.length > MAX_CHARS * 0.85 ? '#f97316' : '#94a3b8';
      }
    });
    setTimeout(() => textarea.focus(), 100);
  }
}
window.showEditStatusForm = showEditStatusForm;

// ===== نافذة تعديل الحالة (overlay مستقل) =====
function openStatusModal() {
  const old = document.getElementById('status-custom-overlay');
  if (old) old.remove();

  const currentStatus = sanitizeStatusText(currentUser ? (currentUser.statusText || '') : '');
  const MAX_CHARS = 30;

  const overlay = document.createElement('div');
  overlay.id = 'status-custom-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(15,23,42,0.62);padding:16px;';

  const box = document.createElement('div');
  box.style.cssText = 'background:#ffffff;border:1px solid #e5e7eb;border-radius:18px;width:100%;max-width:300px;box-shadow:0 24px 60px rgba(15,23,42,0.28);overflow:hidden;opacity:0;transform:translateY(12px) scale(0.98);transition:transform 0.18s ease,opacity 0.18s ease;';

  box.innerHTML = `
    <div style="position:relative;padding:14px 16px 10px;border-bottom:1px solid #f1f5f9;background:#ffffff;">
      <button id="status-overlay-close" type="button" style="position:absolute;top:12px;left:12px;width:30px;height:30px;border-radius:50%;background:#f8fafc;border:1px solid #e2e8f0;color:#64748b;font-size:13px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all 0.18s;">
        <i class="fas fa-times"></i>
      </button>
      <div style="text-align:center;padding:0 28px;">
        <div style="font-size:15px;font-weight:900;color:#111827;">تعديل الحالة</div>
        <div style="font-size:11px;color:#6b7280;margin-top:4px;">الحد الأقصى 30 حرفاً</div>
      </div>
    </div>
    <div style="padding:14px 14px 16px;">
      <label for="status-modal-input" style="display:block;font-size:12px;font-weight:800;color:#374151;margin-bottom:8px;">النص</label>
      <div style="position:relative;margin-bottom:14px;">
        <textarea id="status-modal-input" maxlength="${MAX_CHARS}" placeholder="اكتب حالتك هنا..." style="width:100%;min-height:88px;padding:12px 12px 34px;border:1.5px solid #e2e8f0;border-radius:12px;font-family:Almarai,sans-serif;font-size:14px;color:#1e293b;resize:none;outline:none;line-height:1.8;box-sizing:border-box;background:#f8fafc;display:block;transition:border-color 0.18s,background 0.18s;"></textarea>
        <div id="status-modal-counter" style="position:absolute;left:10px;bottom:9px;font-size:11px;font-weight:700;color:#94a3b8;">0 / ${MAX_CHARS}</div>
      </div>
      <button id="status-modal-save" type="button" style="width:100%;padding:13px;background:#111827;color:#ffffff;border:1px solid #111827;border-radius:12px;font-size:14px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;display:flex;align-items:center;justify-content:center;gap:8px;transition:all 0.18s;">
        <i class="fas fa-save"></i>
        <span>حفظ</span>
      </button>
    </div>
  `;

  overlay.appendChild(box);
  document.body.appendChild(overlay);

  const textarea = document.getElementById('status-modal-input');
  const counter = document.getElementById('status-modal-counter');
  const closeBtn = document.getElementById('status-overlay-close');
  const saveBtn = document.getElementById('status-modal-save');

  function updateCounter() {
    if (!textarea || !counter) return;
    counter.textContent = textarea.value.length + ' / ' + MAX_CHARS;
    counter.style.color = textarea.value.length >= MAX_CHARS ? '#4b5563' : '#94a3b8';
  }

  function closeOverlay() {
    box.style.opacity = '0';
    box.style.transform = 'translateY(12px) scale(0.98)';
    setTimeout(function() {
      if (overlay && overlay.parentNode) overlay.remove();
    }, 160);
  }

  if (textarea) {
    textarea.value = currentStatus;
    updateCounter();
    textarea.addEventListener('focus', function() {
      textarea.style.borderColor = '#111827';
      textarea.style.background = '#ffffff';
    });
    textarea.addEventListener('blur', function() {
      textarea.style.borderColor = '#e2e8f0';
      textarea.style.background = '#f8fafc';
    });
    textarea.addEventListener('input', function() {
      if (textarea.value.length > MAX_CHARS) {
        textarea.value = textarea.value.slice(0, MAX_CHARS);
      }
      updateCounter();
    });
  }

  if (closeBtn) {
    closeBtn.addEventListener('mouseenter', function() {
      closeBtn.style.background = '#eef2f7';
      closeBtn.style.color = '#111827';
    });
    closeBtn.addEventListener('mouseleave', function() {
      closeBtn.style.background = '#f8fafc';
      closeBtn.style.color = '#64748b';
    });
    closeBtn.addEventListener('click', closeOverlay);
  }

  if (saveBtn) {
    saveBtn.addEventListener('mouseenter', function() {
      saveBtn.style.background = '#1f2937';
      saveBtn.style.borderColor = '#1f2937';
    });
    saveBtn.addEventListener('mouseleave', function() {
      saveBtn.style.background = '#111827';
      saveBtn.style.borderColor = '#111827';
    });
    saveBtn.addEventListener('click', function() {
      const newStatus = sanitizeStatusText(textarea ? textarea.value : '');
      if (textarea) {
        textarea.value = newStatus;
      }
      if (currentUser) {
        currentUser.statusText = newStatus;
        const memberObj = members.find(function(m) { return m.id === currentUser.id; });
        if (memberObj) memberObj.statusText = newStatus;
        saveUserData();
        const statusEl = document.getElementById('profile-status-text-' + currentUser.id);
        if (statusEl) statusEl.textContent = newStatus;
        const coverStatusEl = document.getElementById('profile-cover-status-' + currentUser.id);
        const coverStatusWrapEl = document.getElementById('profile-cover-status-wrap-' + currentUser.id);
        if (coverStatusEl) coverStatusEl.textContent = newStatus;
        if (coverStatusWrapEl) coverStatusWrapEl.style.display = newStatus ? 'block' : 'none';
      }
      updateCounter();
      saveBtn.innerHTML = '<i class="fas fa-check"></i><span>تم الحفظ</span>';
      saveBtn.style.background = '#374151';
      saveBtn.style.borderColor = '#374151';
      showNotificationMessage('نجاح', newStatus ? 'تم حفظ حالتك ✅' : 'تم مسح حالتك ✅', 'success');
      setTimeout(closeOverlay, 420);
    });
  }

  overlay.addEventListener('click', function(e) {
    if (e.target === overlay) closeOverlay();
  });

  requestAnimationFrame(function() {
    box.style.opacity = '1';
    box.style.transform = 'translateY(0) scale(1)';
  });

  setTimeout(function() {
    if (!textarea) return;
    textarea.focus();
    textarea.setSelectionRange(textarea.value.length, textarea.value.length);
  }, 120);
}
window.openStatusModal = openStatusModal;

function saveStatusFromModal() {
  const ta = document.getElementById('status-modal-input');
  if (!ta) return;
  const newStatus = sanitizeStatusText(ta.value);
    ta.value = newStatus;

  currentUser.statusText = newStatus;
  const memberObj = members.find(m => m.id === currentUser.id);
  if (memberObj) memberObj.statusText = newStatus;
  saveUserData();

  // تحديث الحالة في الملف الشخصي إن كان مفتوحاً
  const statusEl = document.getElementById('profile-status-text-' + currentUser.id);
  if (statusEl) statusEl.textContent = newStatus;
  const coverStatusEl = document.getElementById('profile-cover-status-' + currentUser.id);
  const coverStatusWrapEl = document.getElementById('profile-cover-status-wrap-' + currentUser.id);
  if (coverStatusEl) coverStatusEl.textContent = newStatus;
  if (coverStatusWrapEl) coverStatusWrapEl.style.display = newStatus ? 'block' : 'none';

  // تأثير نجاح على الزر
  const btn = document.querySelector('button[onclick="saveStatusFromModal()"]');
  if (btn) {
    btn.innerHTML = '<i class="fas fa-check"></i> تم الحفظ!';
    btn.style.background = 'linear-gradient(135deg,#22c55e,#16a34a)';
    btn.style.boxShadow = '0 4px 14px rgba(34,197,94,0.4)';
    setTimeout(() => closeModal(), 1200);
  }

  showNotificationMessage('نجاح', newStatus ? 'تم حفظ حالتك ✅' : 'تم مسح حالتك ✅', 'success');
}
window.saveStatusFromModal = saveStatusFromModal;

// ===== نافذة تحرير معلوماتي (overlay مستقل) =====
function openMyInfoModal() {
  const old = document.getElementById('myinfo-custom-overlay');
  if (old) old.remove();

  const currentBio = currentUser ? (currentUser.bioText || '') : '';
  const MAX_CHARS = 200;
  const suggestions = [
    'أحب التعارف والحديث الراقي ✨',
    'متواجد للونسة والكلام الجميل 🌸',
    'أقدّر الاحترام وأحب الأجواء الهادئة 💜',
    'أحب الصداقات الصادقة والقلوب الطيبة 🌟',
    'مرح وأحب الضحك والدردشة اللطيفة 😄'
  ];

  const suggestionStyles = [
    'background:linear-gradient(135deg,#fdf2f8,#fce7f3);border-color:#f9a8d4;color:#be185d;',
    'background:linear-gradient(135deg,#eff6ff,#dbeafe);border-color:#93c5fd;color:#1d4ed8;',
    'background:linear-gradient(135deg,#f5f3ff,#ede9fe);border-color:#c4b5fd;color:#6d28d9;',
    'background:linear-gradient(135deg,#ecfeff,#cffafe);border-color:#67e8f9;color:#0f766e;',
    'background:linear-gradient(135deg,#fff7ed,#ffedd5);border-color:#fdba74;color:#c2410c;'
  ];

  const suggestionsHtml = suggestions.map(function(text, index) {
    return `<button type='button' data-bio-suggestion='${index}' style='padding:8px 12px;border:1.5px solid transparent;border-radius:999px;font-family:Almarai,sans-serif;font-size:11px;font-weight:800;cursor:pointer;transition:transform 0.18s ease, box-shadow 0.18s ease;${suggestionStyles[index % suggestionStyles.length]}'>${text}</button>`;
  }).join('');

  const overlay = document.createElement('div');
  overlay.id = 'myinfo-custom-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:linear-gradient(180deg,rgba(76,29,149,0.24),rgba(15,23,42,0.7));backdrop-filter:blur(6px);padding:16px;';

  const box = document.createElement('div');
  box.style.cssText = 'position:relative;background:#fff;border-radius:24px;overflow:hidden;width:100%;max-width:440px;max-height:calc(100dvh - 32px);box-shadow:0 28px 80px rgba(15,23,42,0.35);border:1px solid rgba(255,255,255,0.4);display:flex;flex-direction:column;transform:translateY(18px) scale(0.98);opacity:0;transition:transform 0.22s ease,opacity 0.22s ease;';

  box.innerHTML = `
    <div style='position:relative;padding:20px 20px 18px;background:linear-gradient(135deg,#7c3aed 0%,#ec4899 48%,#f59e0b 100%);overflow:hidden;'>
      <div style='position:absolute;top:-30px;left:-18px;width:110px;height:110px;border-radius:50%;background:rgba(255,255,255,0.14);'></div>
      <div style='position:absolute;bottom:-36px;right:-24px;width:128px;height:128px;border-radius:50%;background:rgba(255,255,255,0.12);'></div>
      <div style='position:relative;display:flex;align-items:flex-start;gap:14px;'>
        <div style='width:58px;height:58px;border-radius:18px;background:rgba(255,255,255,0.18);backdrop-filter:blur(4px);display:flex;align-items:center;justify-content:center;box-shadow:inset 0 1px 0 rgba(255,255,255,0.24),0 8px 24px rgba(0,0,0,0.15);flex-shrink:0;'>
          <i class='fas fa-user-edit' style='color:white;font-size:26px;'></i>
        </div>
        <div style='flex:1;min-width:0;'>
          <div style='font-size:19px;font-weight:900;color:white;line-height:1.2;'>تحرير معلوماتي</div>
          <div style='font-size:12px;color:rgba(255,255,255,0.88);margin-top:4px;line-height:1.6;'>خلي نبذتك ملوّنة ومرتبة وتظهر بشكل أجمل داخل ملفك الشخصي.</div>
          <div style='display:flex;flex-wrap:wrap;gap:6px;margin-top:12px;'>
            <span style='padding:4px 10px;border-radius:999px;background:rgba(255,255,255,0.18);color:white;font-size:10px;font-weight:800;'>200 حرف</span>
            <span style='padding:4px 10px;border-radius:999px;background:rgba(255,255,255,0.18);color:white;font-size:10px;font-weight:800;'>ألوان زاهية</span>
            <span style='padding:4px 10px;border-radius:999px;background:rgba(255,255,255,0.18);color:white;font-size:10px;font-weight:800;'>معاينة مباشرة</span>
          </div>
        </div>
        <button id='myinfo-overlay-close' type='button' style='width:34px;height:34px;border-radius:50%;background:rgba(255,255,255,0.18);border:none;color:white;font-size:15px;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:transform 0.18s ease,background 0.18s ease;'>
          <i class='fas fa-times'></i>
        </button>
      </div>
    </div>

    <div style='padding:16px 16px 18px;overflow:auto;'>
      <div style='background:linear-gradient(135deg,#eff6ff 0%,#fdf2f8 50%,#fff7ed 100%);border:1px solid rgba(203,213,225,0.9);border-radius:18px;padding:14px;margin-bottom:12px;box-shadow:0 12px 26px rgba(15,23,42,0.05);'>
        <div style='display:flex;align-items:center;gap:10px;margin-bottom:10px;'>
          <div style='width:42px;height:42px;border-radius:14px;background:${currentUser ? (currentUser.nameColor || currentUser.color || '#7c3aed') : '#7c3aed'};display:flex;align-items:center;justify-content:center;color:white;font-size:16px;font-weight:900;box-shadow:0 8px 20px rgba(124,58,237,0.22);flex-shrink:0;'>${currentUser ? getInitials(currentUser.name) : '؟'}</div>
          <div style='flex:1;min-width:0;'>
            <div style='font-size:13px;font-weight:900;color:#1e293b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;'>${escapeHtml(currentUser ? currentUser.name : 'عضو')}</div>
            <div style='font-size:10px;color:#64748b;margin-top:2px;'>هكذا ستظهر نبذتك عند الحفظ</div>
          </div>
          <div id='bio-modal-counter' style='padding:5px 10px;border-radius:999px;background:white;color:#7c3aed;font-size:11px;font-weight:900;box-shadow:0 6px 16px rgba(124,58,237,0.12);'>${currentBio.length} / ${MAX_CHARS}</div>
        </div>
        <div id='bio-live-preview' style='min-height:72px;background:rgba(255,255,255,0.78);border:1px dashed rgba(168,85,247,0.35);border-radius:14px;padding:12px 13px;font-size:13px;color:#1e293b;line-height:1.9;white-space:pre-wrap;word-break:break-word;box-shadow:inset 0 1px 0 rgba(255,255,255,0.7);'></div>
      </div>

      <div style='font-size:12px;font-weight:800;color:#475569;margin-bottom:8px;display:flex;align-items:center;gap:6px;'>
        <i class='fas fa-wand-magic-sparkles' style='color:#ec4899;'></i>
        <span>اقتراحات جاهزة</span>
      </div>
      <div style='display:flex;flex-wrap:wrap;gap:8px;margin-bottom:14px;'>
        ${suggestionsHtml}
      </div>

      <div style='position:relative;margin-bottom:14px;'>
        <textarea id='bio-modal-input' maxlength='${MAX_CHARS}' placeholder='اكتب معلوماتك هنا... وخليها تعبر عن شخصيتك ✨' style='width:100%;min-height:170px;padding:16px 16px 18px;border:2px solid #e2e8f0;border-radius:18px;font-family:Almarai,sans-serif;font-size:15px;color:#1e293b;resize:none;outline:none;line-height:1.85;box-sizing:border-box;background:linear-gradient(180deg,#ffffff,#f8fafc);display:block;box-shadow:inset 0 1px 0 rgba(255,255,255,0.7),0 10px 24px rgba(15,23,42,0.04);transition:border-color 0.2s ease, box-shadow 0.2s ease, transform 0.2s ease;'>${escapeHtml(currentBio)}</textarea>
      </div>

      <div style='display:flex;gap:8px;'>
        <button id='bio-modal-clear' type='button' style='flex:0 0 auto;padding:13px 16px;background:linear-gradient(135deg,#eef2ff,#e0e7ff);border:1.5px solid #c7d2fe;border-radius:14px;color:#4f46e5;font-family:Almarai,sans-serif;font-size:13px;font-weight:800;cursor:pointer;display:flex;align-items:center;gap:7px;transition:transform 0.18s ease, box-shadow 0.18s ease;'>
          <i class='fas fa-eraser'></i>
          <span>مسح</span>
        </button>
        <button id='bio-modal-save' type='button' style='flex:1;padding:14px;background:linear-gradient(135deg,#7c3aed 0%,#db2777 55%,#f97316 100%);color:white;border:none;border-radius:14px;font-size:15px;font-weight:900;cursor:pointer;font-family:Almarai,sans-serif;box-shadow:0 16px 30px rgba(219,39,119,0.28);display:flex;align-items:center;justify-content:center;gap:9px;transition:transform 0.18s ease, box-shadow 0.18s ease;'>
          <i class='fas fa-save'></i>
          <span>حفظ المعلومات</span>
        </button>
      </div>
    </div>
  `;

  overlay.appendChild(box);
  document.body.appendChild(overlay);

  const textarea = document.getElementById('bio-modal-input');
  const preview = document.getElementById('bio-live-preview');
  const counter = document.getElementById('bio-modal-counter');
  const closeBtn = document.getElementById('myinfo-overlay-close');
  const saveBtn = document.getElementById('bio-modal-save');
  const clearBtn = document.getElementById('bio-modal-clear');

  function updateBioState(value) {
    const safeValue = String(value || '');
    const trimmed = safeValue.trim();
    const length = safeValue.length;

    if (preview) {
      if (trimmed) {
        preview.innerHTML = `<span style='color:#1e293b;'>${escapeHtml(trimmed)}</span>`;
      } else {
        preview.innerHTML = `<span style='color:#94a3b8;font-style:italic;'>اكتب نبذة جميلة عنك... مثال: أحب التعارف والاحترام والكلام الراقي ✨</span>`;
      }
    }

    if (counter) {
      counter.textContent = length + ' / ' + MAX_CHARS;
      if (length >= MAX_CHARS) {
        counter.style.background = 'linear-gradient(135deg,#fee2e2,#fecaca)';
        counter.style.color = '#b91c1c';
      } else if (length > MAX_CHARS * 0.75) {
        counter.style.background = 'linear-gradient(135deg,#fff7ed,#ffedd5)';
        counter.style.color = '#c2410c';
      } else {
        counter.style.background = 'white';
        counter.style.color = '#7c3aed';
      }
    }
  }

  function renderSavedBio(target, value) {
    if (!target) return;
    target.innerHTML = value
      ? `<div style='font-size:14px;color:#1e293b;line-height:1.9;background:linear-gradient(135deg,#ffffff,#fff7ed 65%,#fdf2f8);border-radius:14px;padding:16px;border:1.5px solid #f3e8ff;white-space:pre-wrap;box-shadow:0 10px 24px rgba(124,58,237,0.05);'>${escapeHtml(value)}</div>`
      : `<div style='text-align:center;padding:30px 10px;color:#94a3b8;'><i class='fas fa-user-edit' style='font-size:40px;opacity:0.18;display:block;margin-bottom:12px;'></i><p style='font-size:13px;'>لا توجد معلومات بعد</p></div>`;
  }

  function closeOverlay() {
    box.style.transform = 'translateY(18px) scale(0.98)';
    box.style.opacity = '0';
    setTimeout(function() {
      if (overlay && overlay.parentNode) overlay.remove();
    }, 180);
  }

  if (closeBtn) {
    closeBtn.addEventListener('mouseenter', function() {
      closeBtn.style.background = 'rgba(255,255,255,0.28)';
      closeBtn.style.transform = 'scale(1.08)';
    });
    closeBtn.addEventListener('mouseleave', function() {
      closeBtn.style.background = 'rgba(255,255,255,0.18)';
      closeBtn.style.transform = 'scale(1)';
    });
    closeBtn.addEventListener('click', closeOverlay);
  }

  if (textarea) {
    textarea.addEventListener('focus', function() {
      this.style.borderColor = '#db2777';
      this.style.boxShadow = '0 0 0 4px rgba(219,39,119,0.10), inset 0 1px 0 rgba(255,255,255,0.85), 0 10px 24px rgba(15,23,42,0.05)';
      this.style.transform = 'translateY(-1px)';
    });
    textarea.addEventListener('blur', function() {
      this.style.borderColor = '#e2e8f0';
      this.style.boxShadow = 'inset 0 1px 0 rgba(255,255,255,0.7), 0 10px 24px rgba(15,23,42,0.04)';
      this.style.transform = 'translateY(0)';
    });
    textarea.addEventListener('input', function() {
      updateBioState(this.value);
    });
  }

  box.querySelectorAll('[data-bio-suggestion]').forEach(function(btn) {
    btn.addEventListener('mouseenter', function() {
      btn.style.transform = 'translateY(-2px)';
      btn.style.boxShadow = '0 10px 18px rgba(15,23,42,0.08)';
    });
    btn.addEventListener('mouseleave', function() {
      btn.style.transform = 'translateY(0)';
      btn.style.boxShadow = 'none';
    });
    btn.addEventListener('click', function() {
      const index = parseInt(btn.getAttribute('data-bio-suggestion'), 10);
      const text = suggestions[index] || '';
      if (textarea) {
        textarea.value = text;
        updateBioState(text);
        textarea.focus();
      }
    });
  });

  if (clearBtn) {
    clearBtn.addEventListener('mouseenter', function() {
      clearBtn.style.transform = 'translateY(-2px)';
      clearBtn.style.boxShadow = '0 12px 20px rgba(99,102,241,0.12)';
    });
    clearBtn.addEventListener('mouseleave', function() {
      clearBtn.style.transform = 'translateY(0)';
      clearBtn.style.boxShadow = 'none';
    });
    clearBtn.addEventListener('click', function() {
      if (!textarea) return;
      textarea.value = '';
      updateBioState('');
      textarea.focus();
    });
  }

  if (saveBtn) {
    saveBtn.addEventListener('mouseenter', function() {
      saveBtn.style.transform = 'translateY(-2px)';
      saveBtn.style.boxShadow = '0 20px 34px rgba(219,39,119,0.34)';
    });
    saveBtn.addEventListener('mouseleave', function() {
      saveBtn.style.transform = 'translateY(0)';
      saveBtn.style.boxShadow = '0 16px 30px rgba(219,39,119,0.28)';
    });
    saveBtn.addEventListener('click', function() {
      const newBio = textarea ? textarea.value.trim() : '';
      if (currentUser) {
        currentUser.bioText = newBio;
        const memberObj = members.find(function(m) { return m.id === currentUser.id; });
        if (memberObj) memberObj.bioText = newBio;
        saveUserData();

        ['myinfo-bio-display2', 'myinfo-bio-display'].forEach(function(id) {
          renderSavedBio(document.getElementById(id), newBio);
        });
      }

      saveBtn.innerHTML = `<i class='fas fa-check'></i><span>تم الحفظ!</span>`;
      saveBtn.style.background = 'linear-gradient(135deg,#22c55e,#16a34a)';
      saveBtn.style.boxShadow = '0 16px 30px rgba(34,197,94,0.24)';
      showNotificationMessage('نجاح', newBio ? 'تم حفظ معلوماتك ✅' : 'تم مسح المعلومات ✅', 'success');
      setTimeout(closeOverlay, 900);
    });
  }

  overlay.addEventListener('click', function(e) {
    if (e.target === overlay) closeOverlay();
  });

  updateBioState(currentBio);
  requestAnimationFrame(function() {
    box.style.transform = 'translateY(0) scale(1)';
    box.style.opacity = '1';
  });

  setTimeout(function() {
    if (!textarea) return;
    textarea.focus();
    textarea.setSelectionRange(textarea.value.length, textarea.value.length);
  }, 140);
}
window.openMyInfoModal = openMyInfoModal;

function saveBioFromModal() {
  const ta = document.getElementById('bio-modal-input');
  if (!ta) return;
  const newBio = ta.value.trim();

  currentUser.bioText = newBio;
  const memberObj = members.find(m => m.id === currentUser.id);
  if (memberObj) memberObj.bioText = newBio;
  saveUserData();

  // تحديث محتوى تبويب معلوماتي إن كان مفتوحاً
  const bioDisplay = document.getElementById('myinfo-bio-display');
  if (bioDisplay) {
    bioDisplay.innerHTML = newBio
      ? `<div style="font-size:14px;color:#1e293b;line-height:1.9;background:#fff;border-radius:12px;padding:16px;border:1.5px solid #e2e8f0;white-space:pre-wrap;">${escapeHtml(newBio)}</div>`
      : `<div style="text-align:center;padding:30px 10px;color:#94a3b8;"><i class="fas fa-user-edit" style="font-size:40px;opacity:0.18;display:block;margin-bottom:12px;"></i><p style="font-size:13px;">لا توجد معلومات بعد</p></div>`;
  }

  // تأثير نجاح على الزر
  const btn = document.querySelector('button[onclick="saveBioFromModal()"]');
  if (btn) {
    btn.innerHTML = '<i class="fas fa-check"></i> تم الحفظ!';
    btn.style.background = 'linear-gradient(135deg,#22c55e,#16a34a)';
    btn.style.boxShadow = '0 4px 16px rgba(34,197,94,0.4)';
    setTimeout(() => closeModal(), 1200);
  }

  showNotificationMessage('نجاح', newBio ? 'تم حفظ معلوماتك ✅' : 'تم مسح المعلومات ✅', 'success');
}
window.saveBioFromModal = saveBioFromModal;

// ===== لوحة تحرير معلوماتي (Bio) =====
function showEditBioForm() {
  const profileTabContent = document.getElementById('profile-tab-content');
  if (!profileTabContent) return;

  // إخفاء كل المحتويات
  ['info','myinfo','friends','gifts'].forEach(id => {
    const el = document.getElementById(id + '-content');
    if (el) el.style.display = 'none';
  });
  const accMenu = document.getElementById('edit-account-menu-content');
  if (accMenu) accMenu.style.display = 'none';

  // إزالة أي نموذج قديم
  const oldForm = document.getElementById('edit-bio-form');
  if (oldForm) oldForm.remove();

  const currentBio = currentUser.bioText || '';
  const MAX_CHARS = 200;

  const form = document.createElement('div');
  form.id = 'edit-bio-form';
  form.innerHTML = `
    <div style="background:#fff;border-radius:14px;box-shadow:0 2px 12px rgba(0,0,0,0.06);margin-bottom:16px;overflow:hidden;">

      <!-- رأس النموذج -->
      <div style="background:linear-gradient(135deg,#f5f3ff,#ede9fe);padding:14px 16px;display:flex;align-items:center;gap:10px;">
        <button onclick="showProfileTab('myinfo')" style="background:transparent;border:none;color:#7c3aed;cursor:pointer;font-size:18px;padding:4px;border-radius:8px;transition:background 0.2s;" onmouseover="this.style.background='rgba(124,58,237,0.1)'" onmouseout="this.style.background='transparent'" title="رجوع">
          <i class="fas fa-chevron-right"></i>
        </button>
        <div style="width:36px;height:36px;border-radius:10px;background:#f5f3ff;border:1.5px solid rgba(124,58,237,0.25);display:flex;align-items:center;justify-content:center;">
          <i class="fas fa-user-edit" style="color:#7c3aed;font-size:16px;"></i>
        </div>
        <div>
          <div style="font-size:15px;font-weight:800;color:#1e293b;">تحرير معلوماتي</div>
          <div style="font-size:11px;color:#64748b;margin-top:1px;">تظهر في تبويب معلوماتي بالملف الشخصي</div>
        </div>
      </div>

      <div style="padding:20px 16px 22px;">

        <!-- معاينة مباشرة -->
        <div style="background:#f8fafc;border-radius:12px;padding:14px 16px;margin-bottom:18px;border:1.5px solid #e2e8f0;">
          <div style="font-size:11px;font-weight:700;color:#94a3b8;margin-bottom:8px;">معاينة مباشرة</div>
          <div id="bio-preview-text" style="font-size:14px;color:#1e293b;line-height:1.8;min-height:40px;white-space:pre-wrap;word-break:break-word;">
            ${currentBio ? escapeHtml(currentBio) : '<span style="color:#94a3b8;font-style:italic;">لا توجد معلومات...</span>'}
          </div>
        </div>

        <!-- حقل الكتابة -->
        <div style="position:relative;margin-bottom:16px;">
          <textarea
            id="bio-text-input"
            maxlength="${MAX_CHARS}"
            placeholder="اكتب معلوماتك هنا... مثال: لا ننافس أحداً فنحن في الصدارة"
            style="width:100%;min-height:110px;padding:13px 14px;border:2px solid #e2e8f0;border-radius:12px;font-family:'Almarai',sans-serif;font-size:14px;color:#1e293b;resize:none;outline:none;line-height:1.7;transition:border-color 0.2s;box-sizing:border-box;background:#f8fafc;"
            onfocus="this.style.borderColor='#7c3aed';this.style.background='#fff'"
            onblur="this.style.borderColor='#e2e8f0';this.style.background='#f8fafc'"
            oninput="updateBioPreview(this.value)">${escapeHtml(currentBio)}</textarea>
          <!-- عداد الأحرف -->
          <div style="position:absolute;bottom:10px;left:12px;font-size:11px;color:#94a3b8;font-weight:700;" id="bio-char-counter">${currentBio.length} / ${MAX_CHARS}</div>
        </div>

        <!-- اقتراحات سريعة -->
        <div style="margin-bottom:18px;">
          <div style="font-size:12px;font-weight:700;color:#64748b;margin-bottom:8px;">اقتراحات سريعة:</div>
          <div style="display:flex;flex-wrap:wrap;gap:6px;">
            ${[
              'في قمة النشاط 🔥',
              'محب للتواصل وبناء الصداقات 🤝',
              'أعيش لحظتي بكل تفاصيلها ✨',
              'المزاج رايق 😎',
              'الحمد لله دائمًا 🤍'
            ].map(s => `<button onclick="setBioSuggestion('${s.replace(/'/g, "\\'")}')"
              style="padding:5px 11px;background:#f5f3ff;border:1.5px solid #ede9fe;border-radius:20px;font-family:'Almarai',sans-serif;font-size:11px;color:#6d28d9;cursor:pointer;transition:all 0.2s;white-space:nowrap;"
              onmouseover="this.style.background='#ede9fe';this.style.borderColor='#7c3aed'"
              onmouseout="this.style.background='#f5f3ff';this.style.borderColor='#ede9fe'">${s}</button>`).join('')}
          </div>
        </div>

        <!-- أزرار الحفظ والمسح -->
        <div style="display:flex;gap:10px;">
          <button onclick="clearBioText()" style="flex:0 0 auto;padding:13px 16px;background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:12px;color:#64748b;font-family:'Almarai',sans-serif;font-size:14px;font-weight:700;cursor:pointer;transition:all 0.2s;display:flex;align-items:center;gap:6px;"
            onmouseover="this.style.background='#fff1f2';this.style.borderColor='#fecaca';this.style.color='#ef4444'"
            onmouseout="this.style.background='#f8fafc';this.style.borderColor='#e2e8f0';this.style.color='#64748b'">
            <i class="fas fa-eraser"></i> مسح
          </button>
          <button onclick="saveBioText()" style="flex:1;padding:13px;background:linear-gradient(135deg,#7c3aed,#6d28d9);color:white;border:none;border-radius:12px;font-size:15px;font-weight:800;cursor:pointer;font-family:'Almarai',sans-serif;box-shadow:0 4px 14px rgba(124,58,237,0.35);transition:all 0.2s;display:flex;align-items:center;justify-content:center;gap:8px;"
            onmouseover="this.style.transform='translateY(-2px)';this.style.boxShadow='0 6px 20px rgba(124,58,237,0.45)'"
            onmouseout="this.style.transform='translateY(0)';this.style.boxShadow='0 4px 14px rgba(124,58,237,0.35)'">
            <i class="fas fa-save"></i> حفظ المعلومات
          </button>
        </div>

      </div>
    </div>
  `;

  profileTabContent.appendChild(form);

  const textarea = document.getElementById('bio-text-input');
  if (textarea) {
    textarea.addEventListener('input', function() {
      const counter = document.getElementById('bio-char-counter');
      if (counter) {
        counter.textContent = this.value.length + ' / ' + MAX_CHARS;
        counter.style.color = this.value.length > MAX_CHARS * 0.85 ? '#7c3aed' : '#94a3b8';
      }
    });
    setTimeout(() => textarea.focus(), 100);
  }
}
window.showEditBioForm = showEditBioForm;

function updateBioPreview(val) {
  const preview = document.getElementById('bio-preview-text');
  if (!preview) return;
  if (val.trim()) {
    preview.innerHTML = escapeHtml(val.trim());
  } else {
    preview.innerHTML = '<span style="color:#94a3b8;font-style:italic;">لا توجد معلومات...</span>';
  }
}
window.updateBioPreview = updateBioPreview;

function setBioSuggestion(text) {
  const textarea = document.getElementById('bio-text-input');
  if (!textarea) return;
  textarea.value = text;
  updateBioPreview(text);
  const counter = document.getElementById('bio-char-counter');
  if (counter) counter.textContent = text.length + ' / 200';
  textarea.focus();
}
window.setBioSuggestion = setBioSuggestion;

function clearBioText() {
  const textarea = document.getElementById('bio-text-input');
  if (!textarea) return;
  textarea.value = '';
  updateBioPreview('');
  const counter = document.getElementById('bio-char-counter');
  if (counter) counter.textContent = '0 / 200';
  textarea.focus();
}
window.clearBioText = clearBioText;

function saveBioText() {
  const textarea = document.getElementById('bio-text-input');
  if (!textarea) return;
  const newBio = textarea.value.trim();

  currentUser.bioText = newBio;
  const memberObj = members.find(m => m.id === currentUser.id);
  if (memberObj) memberObj.bioText = newBio;
  saveUserData();

  // تحديث محتوى معلوماتي مباشرة
  const bioDisplay = document.getElementById('myinfo-bio-display');
  if (bioDisplay) {
    bioDisplay.innerHTML = newBio
      ? `<div style="font-size:14px;color:#1e293b;line-height:1.9;background:#fff;border-radius:12px;padding:16px;border:1.5px solid #e2e8f0;white-space:pre-wrap;">${escapeHtml(newBio)}</div>`
      : `<div style="text-align:center;padding:30px 10px;color:#94a3b8;"><i class="fas fa-user-edit" style="font-size:40px;opacity:0.18;display:block;margin-bottom:12px;"></i><p style="font-size:13px;">لا توجد معلومات بعد</p></div>`;
  }

  // تأثير نجاح
  const btn = document.querySelector('button[onclick="saveBioText()"]');
  if (btn) {
    btn.innerHTML = '<i class="fas fa-check"></i> تم الحفظ!';
    btn.style.background = 'linear-gradient(135deg,#22c55e,#16a34a)';
    setTimeout(() => {
      if (btn) {
        btn.innerHTML = '<i class="fas fa-save"></i> حفظ المعلومات';
        btn.style.background = 'linear-gradient(135deg,#7c3aed,#6d28d9)';
      }
      // عودة لتبويب معلوماتي
      const oldForm = document.getElementById('edit-bio-form');
      if (oldForm) oldForm.remove();
      showProfileTab('myinfo');
    }, 1500);
  }

  showNotificationMessage('نجاح', newBio ? 'تم حفظ معلوماتك ✅' : 'تم مسح المعلومات ✅', 'success');
}
window.saveBioText = saveBioText;

function updateStatusPreview(val) {
  const preview = document.getElementById('status-preview-text');
  if (!preview) return;
  if (val.trim()) {
    preview.innerHTML = escapeHtml(val.trim());
  } else {
    preview.innerHTML = '<span style="opacity:0.5;">لا توجد حالة...</span>';
  }
}
window.updateStatusPreview = updateStatusPreview;

function setStatusSuggestion(text) {
  const textarea = document.getElementById('status-text-input');
  if (!textarea) return;
  text = sanitizeStatusText(text);
  textarea.value = text;
  updateStatusPreview(text);
  const counter = document.getElementById('status-char-counter');
  if (counter) counter.textContent = sanitizeStatusText(text).length + ' / 20';
  textarea.focus();
}
window.setStatusSuggestion = setStatusSuggestion;

function clearStatusText() {
  const textarea = document.getElementById('status-text-input');
  if (!textarea) return;
  textarea.value = '';
  updateStatusPreview('');
  const counter = document.getElementById('status-char-counter');
  if (counter) counter.textContent = '0 / 20';
  textarea.focus();
}
window.clearStatusText = clearStatusText;

function saveStatusText() {
  const textarea = document.getElementById('status-text-input');
  if (!textarea) return;
  const newStatus = sanitizeStatusText(textarea.value);
  textarea.value = newStatus;

  // حفظ في المستخدم الحالي
  currentUser.statusText = newStatus;
  const memberObj = members.find(m => m.id === currentUser.id);
  if (memberObj) memberObj.statusText = newStatus;
  saveUserData();

  // تحديث الحالة مباشرة في الملف الشخصي المفتوح
  const statusEl = document.getElementById('profile-status-text-' + currentUser.id);
  if (statusEl) statusEl.textContent = newStatus;
  const coverStatusEl = document.getElementById('profile-cover-status-' + currentUser.id);
  const coverStatusWrapEl = document.getElementById('profile-cover-status-wrap-' + currentUser.id);
  if (coverStatusEl) coverStatusEl.textContent = newStatus;
  if (coverStatusWrapEl) coverStatusWrapEl.style.display = newStatus ? 'block' : 'none';

  // تأثير نجاح على الزر
  const btn = document.querySelector('button[onclick="saveStatusText()"]');
  if (btn) {
    btn.innerHTML = '<i class="fas fa-check"></i> تم الحفظ!';
    btn.style.background = 'linear-gradient(135deg,#22c55e,#16a34a)';
    btn.style.boxShadow = '0 4px 14px rgba(34,197,94,0.35)';
    setTimeout(() => {
      btn.innerHTML = '<i class="fas fa-save"></i> حفظ الحالة';
      btn.style.background = 'linear-gradient(135deg,#f97316,#ea580c)';
      btn.style.boxShadow = '0 4px 14px rgba(249,115,22,0.35)';
    }, 2000);
  }

  showNotificationMessage('نجاح', newStatus ? 'تم حفظ حالتك: ' + newStatus + ' ✅' : 'تم مسح حالتك ✅', 'success');
}
window.saveStatusText = saveStatusText;

// ===== تحرير معلوماتي =====
function showMyInfoForm() {
  const profileTabContent = document.getElementById('profile-tab-content');
  if (!profileTabContent) return;

  ['info','myinfo','friends','gifts'].forEach(id => {
    const el = document.getElementById(id + '-content');
    if (el) el.style.display = 'none';
  });
  const accMenu = document.getElementById('edit-account-menu-content');
  if (accMenu) accMenu.style.display = 'none';
  const moreMenu = document.getElementById('edit-more-content');
  if (moreMenu) moreMenu.style.display = 'none';

  const oldForm = document.getElementById('edit-myinfo-form');
  if (oldForm) oldForm.remove();

  const currentAge = currentUser.age || 25;
  const currentGender = currentUser.gender || 'nosex';
  drumCurrentAge = currentAge; 

  const form = document.createElement('div');
  form.id = 'edit-myinfo-form';
  form.innerHTML = `
    <div style="background:#fff;border-radius:14px;box-shadow:0 2px 12px rgba(0,0,0,0.06);margin-bottom:16px;">
      
      <div style="background:linear-gradient(135deg,#eff6ff,#dbeafe);padding:14px 16px;display:flex;align-items:center;gap:10px;">
        <button onclick="switchEditTab('account')" style="background:transparent;border:none;color:#2563eb;cursor:pointer;font-size:18px;padding:4px;border-radius:8px;transition:background 0.2s;" onmouseover="this.style.background='rgba(37,99,235,0.1)'" onmouseout="this.style.background='transparent'" title="رجوع">
          <i class="fas fa-chevron-right"></i>
        </button>
        <div style="width:36px;height:36px;border-radius:10px;background:#eff6ff;border:1.5px solid rgba(37,99,235,0.2);display:flex;align-items:center;justify-content:center;">
          <i class="fas fa-id-card" style="color:#2563eb;font-size:16px;"></i>
        </div>
        <div>
          <div style="font-size:15px;font-weight:800;color:#1e293b;">تحرير معلوماتي</div>
          <div style="font-size:11px;color:#64748b;margin-top:1px;">العمر والجنس</div>
        </div>
      </div>

      <div style="padding: 20px 16px;">
        
        <div style="margin-bottom: 20px; position: relative;">
          <label style="display:block; font-size:13px; font-weight:800; color:#1e293b; margin-bottom:8px;">العمر</label>
          <div id="myinfo-age-box" onclick="toggleMyInfoAgePicker()" style="background:#f8fafc; border:1.5px solid #e2e8f0; border-radius:12px; padding:12px 16px; display:flex; align-items:center; justify-content:space-between; cursor:pointer; transition:all 0.2s;">
            <div style="display:flex; align-items:center; gap:10px;">
              <i class="fas fa-birthday-cake" style="color:#94a3b8; font-size:16px;"></i>
              <span id="myinfo-age-display" style="font-size:15px; font-weight:800; color:#1e293b;">${currentAge} سنة</span>
            </div>
            <i class="fas fa-chevron-down" id="myinfo-age-chevron" style="color:#cbd5e1; font-size:13px; transition:transform 0.2s;"></i>
          </div>

          <div id="myinfo-age-picker-container" style="display:none; margin-top:10px; background:#fff; border:1.5px solid #e2e8f0; border-radius:12px; padding:10px 0; overflow:hidden; position:relative;">
            <div style="text-align:center; margin-bottom:8px; font-size:12px; color:#64748b; font-weight:700;">اسحب للأعلى والأسفل لاختيار العمر</div>
            <div style="height:140px; position:relative; overflow:hidden; touch-action:none;" id="myinfo-age-drum-wrapper">
              <div style="position:absolute; top:0; left:0; right:0; height:50px; background:linear-gradient(to bottom, #fff 0%, rgba(255,255,255,0) 100%); z-index:2; pointer-events:none;"></div>
              <div style="position:absolute; bottom:0; left:0; right:0; height:50px; background:linear-gradient(to top, #fff 0%, rgba(255,255,255,0) 100%); z-index:2; pointer-events:none;"></div>
              <div style="position:absolute; top:50%; left:0; right:0; height:40px; margin-top:-20px; border-top:1px solid #e2e8f0; border-bottom:1px solid #e2e8f0; background:rgba(241,245,249,0.5); z-index:1; pointer-events:none;"></div>
              <div id="myinfo-age-drum-list" style="position:absolute; top:0; left:0; right:0; transition:transform 0.15s ease-out; z-index:3;"></div>
            </div>
            <div style="padding:10px 16px 0;">
              <button onclick="confirmMyInfoAge()" style="width:100%; padding:10px; background:#f8fafc; border:1px solid #e2e8f0; border-radius:8px; color:#2563eb; font-weight:800; font-family:'Almarai',sans-serif; cursor:pointer;">موافق</button>
            </div>
          </div>
          <input type="hidden" id="myinfo-age-hidden" value="${currentAge}" />
        </div>

        <div style="margin-bottom: 24px;">
          <label style="display:block; font-size:13px; font-weight:800; color:#1e293b; margin-bottom:8px;">الجنس</label>
          <div style="display:grid; grid-template-columns:1fr 1fr; gap:12px;">
            <div onclick="selectMyInfoGender('boy')" id="myinfo-gender-boy" style="border:2px solid ${currentGender === 'boy' ? '#3b82f6' : '#e2e8f0'}; background:${currentGender === 'boy' ? '#eff6ff' : '#fff'}; border-radius:12px; padding:12px; display:flex; flex-direction:column; align-items:center; gap:8px; cursor:pointer; transition:all 0.2s;">
              <div style="width:40px; height:40px; border-radius:50%; background:linear-gradient(135deg, #bfdbfe, #93c5fd); display:flex; align-items:center; justify-content:center; color:#1d4ed8; font-size:20px; font-weight:900;">♂</div>
              <div style="font-size:14px; font-weight:800; color:${currentGender === 'boy' ? '#1d4ed8' : '#64748b'};">ذكر</div>
            </div>
            <div onclick="selectMyInfoGender('girl')" id="myinfo-gender-girl" style="border:2px solid ${currentGender === 'girl' ? '#ec4899' : '#e2e8f0'}; background:${currentGender === 'girl' ? '#fdf2f8' : '#fff'}; border-radius:12px; padding:12px; display:flex; flex-direction:column; align-items:center; gap:8px; cursor:pointer; transition:all 0.2s;">
              <div style="width:40px; height:40px; border-radius:50%; background:linear-gradient(135deg, #fbcfe8, #f9a8d4); display:flex; align-items:center; justify-content:center; color:#be185d; font-size:20px; font-weight:900;">♀</div>
              <div style="font-size:14px; font-weight:800; color:${currentGender === 'girl' ? '#be185d' : '#64748b'};">أنثى</div>
            </div>
          </div>
          <input type="hidden" id="myinfo-gender-hidden" value="${currentGender}" />
        </div>

        <button onclick="saveMyInfoData()" id="myinfo-save-btn" style="width:100%; padding:14px; background:linear-gradient(135deg,#2563eb,#1d4ed8); color:white; border:none; border-radius:12px; font-size:15px; font-weight:800; cursor:pointer; font-family:'Almarai',sans-serif; box-shadow:0 4px 12px rgba(37,99,235,0.25); transition:all 0.2s; display:flex; align-items:center; justify-content:center; gap:8px;">
          <i class="fas fa-save"></i> حفظ التغييرات
        </button>
      </div>
    </div>
  `;
  profileTabContent.appendChild(form);

  setTimeout(() => buildMyInfoDrumPicker(currentAge), 50);
}
window.showMyInfoForm = showMyInfoForm;

function buildMyInfoDrumPicker(initAge) {
  drumCurrentAge = initAge;
  const list = document.getElementById('myinfo-age-drum-list');
  const wrapper = document.getElementById('myinfo-age-drum-wrapper');
  if (!list || !wrapper) return;
  const itemH = 40; 
  list.innerHTML = '';
  for (let a = 13; a <= 80; a++) {
    const item = document.createElement('div');
    item.dataset.age = a;
    item.style.cssText = `height:${itemH}px;display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:700;color:#94a3b8;transition:color 0.15s,font-size 0.15s;cursor:pointer;`;
    item.textContent = a;
    item.addEventListener('click', () => setMyInfoDrumAge(a));
    list.appendChild(item);
  }
  scrollMyInfoDrumTo(drumCurrentAge, false);

  let isDragging = false, startY = 0, startOffset = 0;
  wrapper.addEventListener('mousedown', (e) => {
    isDragging = true; startY = e.clientY;
    const match = list.style.transform.match(/translateY\((-?[\d.]+)px\)/);
    startOffset = match ? parseFloat(match[1]) : getMyInfoTargetOffset(drumCurrentAge);
    list.style.transition = 'none'; list.style.cursor = 'grabbing'; e.preventDefault();
  });
  document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const dy = e.clientY - startY;
    const newOffset = startOffset + dy;
    const clampedOffset = Math.max(getMyInfoTargetOffset(80), Math.min(getMyInfoTargetOffset(13), newOffset));
    list.style.transform = `translateY(${clampedOffset}px)`;
    const approxAge = Math.round(13 + (getMyInfoTargetOffset(13) - clampedOffset) / itemH);
    updateMyInfoDrumHighlight(Math.max(13, Math.min(80, approxAge)));
  });
  document.addEventListener('mouseup', (e) => {
    if (!isDragging) return;
    isDragging = false; list.style.cursor = 'grab'; list.style.transition = 'transform 0.15s ease-out';
    const match = list.style.transform.match(/translateY\((-?[\d.]+)px\)/);
    const currentOffset = match ? parseFloat(match[1]) : getMyInfoTargetOffset(drumCurrentAge);
    const approxAge = Math.round(13 + (getMyInfoTargetOffset(13) - currentOffset) / itemH);
    setMyInfoDrumAge(Math.max(13, Math.min(80, approxAge)));
  });

  let touchStartY = 0, touchStartOffset = 0;
  wrapper.addEventListener('touchstart', (e) => {
    touchStartY = e.touches[0].clientY;
    const match = list.style.transform.match(/translateY\((-?[\d.]+)px\)/);
    touchStartOffset = match ? parseFloat(match[1]) : getMyInfoTargetOffset(drumCurrentAge);
    list.style.transition = 'none'; e.preventDefault();
  }, { passive: false });
  wrapper.addEventListener('touchmove', (e) => {
    const dy = e.touches[0].clientY - touchStartY;
    const newOffset = touchStartOffset + dy;
    const clampedOffset = Math.max(getMyInfoTargetOffset(80), Math.min(getMyInfoTargetOffset(13), newOffset));
    list.style.transform = `translateY(${clampedOffset}px)`;
    const approxAge = Math.round(13 + (getMyInfoTargetOffset(13) - clampedOffset) / itemH);
    updateMyInfoDrumHighlight(Math.max(13, Math.min(80, approxAge)));
    e.preventDefault();
  }, { passive: false });
  wrapper.addEventListener('touchend', (e) => {
    list.style.transition = 'transform 0.15s ease-out';
    const match = list.style.transform.match(/translateY\((-?[\d.]+)px\)/);
    const currentOffset = match ? parseFloat(match[1]) : getMyInfoTargetOffset(drumCurrentAge);
    const approxAge = Math.round(13 + (getMyInfoTargetOffset(13) - currentOffset) / itemH);
    setMyInfoDrumAge(Math.max(13, Math.min(80, approxAge)));
  });
}

function getMyInfoTargetOffset(age) {
  return (140 / 2) - (40 / 2) - ((age - 13) * 40);
}

function scrollMyInfoDrumTo(age, animate = true) {
  const list = document.getElementById('myinfo-age-drum-list');
  if (!list) return;
  list.style.transition = animate ? 'transform 0.2s cubic-bezier(0.4,0,0.2,1)' : 'none';
  list.style.transform = `translateY(${getMyInfoTargetOffset(age)}px)`;
  updateMyInfoDrumHighlight(age);
}

function updateMyInfoDrumHighlight(age) {
  document.querySelectorAll('#myinfo-age-drum-list div').forEach(item => {
    const a = parseInt(item.dataset.age);
    if (a === age) { item.style.color = '#2563eb'; item.style.fontSize = '22px'; item.style.fontWeight = '900'; }
    else if (Math.abs(a - age) === 1) { item.style.color = '#64748b'; item.style.fontSize = '16px'; item.style.fontWeight = '700'; }
    else { item.style.color = '#cbd5e1'; item.style.fontSize = '14px'; item.style.fontWeight = '600'; }
  });
}

function setMyInfoDrumAge(age) {
  drumCurrentAge = age;
  scrollMyInfoDrumTo(age);
  const hidden = document.getElementById('myinfo-age-hidden');
  const display = document.getElementById('myinfo-age-display');
  if (hidden) hidden.value = age;
  if (display) display.textContent = age + ' سنة';
}

function toggleMyInfoAgePicker() {
  const picker = document.getElementById('myinfo-age-picker-container');
  const chevron = document.getElementById('myinfo-age-chevron');
  const box = document.getElementById('myinfo-age-box');
  if (!picker) return;
  if (picker.style.display === 'none') {
    picker.style.display = 'block';
    if(chevron) chevron.style.transform = 'rotate(180deg)';
    if(box) box.style.borderColor = '#2563eb';
    scrollMyInfoDrumTo(drumCurrentAge, false);
  } else {
    confirmMyInfoAge();
  }
}

function confirmMyInfoAge() {
  const picker = document.getElementById('myinfo-age-picker-container');
  const chevron = document.getElementById('myinfo-age-chevron');
  const box = document.getElementById('myinfo-age-box');
  if (picker) picker.style.display = 'none';
  if (chevron) chevron.style.transform = 'rotate(0deg)';
  if (box) box.style.borderColor = '#e2e8f0';
}
window.toggleMyInfoAgePicker = toggleMyInfoAgePicker;
window.confirmMyInfoAge = confirmMyInfoAge;

function selectMyInfoGender(val) {
  const boyCard = document.getElementById('myinfo-gender-boy');
  const girlCard = document.getElementById('myinfo-gender-girl');
  const hidden = document.getElementById('myinfo-gender-hidden');
  if (val === 'boy') {
    if(boyCard) { boyCard.style.borderColor = '#3b82f6'; boyCard.style.background = '#eff6ff'; boyCard.querySelector('div:nth-child(2)').style.color = '#1d4ed8'; }
    if(girlCard) { girlCard.style.borderColor = '#e2e8f0'; girlCard.style.background = '#fff'; girlCard.querySelector('div:nth-child(2)').style.color = '#64748b'; }
    if(hidden) hidden.value = 'boy';
  } else if (val === 'girl') {
    if(girlCard) { girlCard.style.borderColor = '#ec4899'; girlCard.style.background = '#fdf2f8'; girlCard.querySelector('div:nth-child(2)').style.color = '#be185d'; }
    if(boyCard) { boyCard.style.borderColor = '#e2e8f0'; boyCard.style.background = '#fff'; boyCard.querySelector('div:nth-child(2)').style.color = '#64748b'; }
    if(hidden) hidden.value = 'girl';
  }
}
window.selectMyInfoGender = selectMyInfoGender;

function saveMyInfoData() {
  const ageHidden = document.getElementById('myinfo-age-hidden');
  const genderHidden = document.getElementById('myinfo-gender-hidden');
  if (ageHidden && genderHidden) {
    const newAge = parseInt(ageHidden.value);
    const newGender = genderHidden.value;
    currentUser.age = newAge;
    currentUser.gender = newGender;
    const memberObj = members.find(m => m.id === currentUser.id);
    if (memberObj) { memberObj.age = newAge; memberObj.gender = newGender; }
    if (userAvatarSm) {
    userAvatarSm.innerHTML = '';
    userAvatarSm.removeAttribute('style');
    userAvatarSm.className = 'user-avatar-sm header-avatar';
    if (newGender === 'boy') {
      updateHeaderAvatar(); // boy avatar
    } else if (newGender === 'girl') {
      updateHeaderAvatar(); // girl avatar
    } else {
      userAvatarSm.style.background = currentUser ? currentUser.color : '#2563eb';
      userAvatarSm.innerHTML = '<span style="font-size:18px;color:white;font-weight:700;">' + (currentUser ? getInitials(currentUser.name) : '؟') + '</span>';
    }
  }
    renderMembers();
    saveUserData();
    showNotificationMessage('نجاح', 'تم حفظ البيانات بنجاح ✅', 'success');
    // تحديث الملف الشخصي مباشرة إن كان مفتوحاً
    var ageRowEl = document.querySelector('#info-content .fa-birthday-cake');
    if (ageRowEl) {
      var ageValEl = ageRowEl.closest('div[style*="border-bottom"]');
      if (ageValEl) {
        var span = ageValEl.querySelector('span:last-child');
        if (span) span.textContent = newAge + ' سنة';
      }
    }
    var genderRowEl = document.querySelector('#info-content .fa-venus-mars');
    if (genderRowEl) {
      var genderValEl = genderRowEl.closest('div[style*="border-bottom"]');
      if (genderValEl) {
        var gSpan = genderValEl.querySelector('span:last-child');
        if (gSpan) gSpan.textContent = newGender === 'boy' ? 'ذكر ♂' : newGender === 'girl' ? 'أنثى ♀' : 'غير محدد';
      }
    }
    // إزالة النموذج والعودة لقائمة الحساب مباشرة
    const oldForm = document.getElementById('edit-myinfo-form');
    if (oldForm) oldForm.remove();
    switchEditTab('account');
  }
}
window.saveMyInfoData = saveMyInfoData;

// ===== نافذة overlay مستقلة لتحرير البيانات (عمر + جنس) =====
function openEditDataModal() {
  var old = document.getElementById('edit-data-custom-overlay');
  if (old) old.remove();

  var currentAge = currentUser ? (currentUser.age || 25) : 25;
  var currentGender = currentUser ? (currentUser.gender || 'nosex') : 'nosex';
  drumCurrentAge = currentAge;

  function getGenderLabel(value) {
    if (value === 'boy') return 'ذكر';
    if (value === 'girl') return 'أنثى';
    return 'مخفي';
  }

  var agePercent = Math.round(((currentAge - 13) / (80 - 13)) * 100);

  var overlay = document.createElement('div');
  overlay.id = 'edit-data-custom-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999;display:flex;align-items:center;justify-content:center;padding:16px;background:rgba(15,23,42,0.58);backdrop-filter:blur(6px);';

  var box = document.createElement('div');
  box.style.cssText = 'width:100%;max-width:280px;max-height:calc(100dvh - 32px);overflow:auto;background:linear-gradient(180deg,#ffffff,#f8fafc);border:1px solid rgba(148,163,184,0.22);border-radius:22px;box-shadow:0 24px 70px rgba(15,23,42,0.32);transform:translateY(12px) scale(0.98);opacity:0;transition:transform 0.22s ease,opacity 0.22s ease;scrollbar-width:thin;';

  box.innerHTML = ''
    + '<div style="position:sticky;top:0;z-index:2;padding:14px 16px 12px;display:flex;align-items:flex-start;gap:10px;border-bottom:1px solid #eef2f7;background:rgba(255,255,255,0.94);backdrop-filter:blur(6px);">'
    + '  <div style="width:42px;height:42px;border-radius:14px;background:#f8fafc;border:1px solid #e2e8f0;display:flex;align-items:center;justify-content:center;flex-shrink:0;">'
    + '    <i class="fas fa-id-card" style="font-size:18px;color:#475569;"></i>'
    + '  </div>'
    + '  <div style="flex:1;min-width:0;">'
    + '    <div style="font-size:16px;font-weight:900;color:#111827;line-height:1.2;">تحرير البيانات</div>'
    + '    <div style="font-size:11px;color:#6b7280;margin-top:3px;line-height:1.6;">نافذة أخف وأقصر لتعديل العمر والجنس.</div>'
    + '  </div>'
    + '  <button id="edit-data-overlay-close" type="button" style="width:32px;height:32px;border-radius:50%;background:#f8fafc;border:1px solid #e2e8f0;color:#64748b;font-size:13px;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:all 0.2s;">'
    + '    <i class="fas fa-times"></i>'
    + '  </button>'
    + '</div>'
    + '<div style="padding:12px 12px 14px;">'
    + '  <div style="display:flex;align-items:center;justify-content:space-between;gap:10px;background:#ffffff;border:1px solid #e5e7eb;border-radius:14px;padding:10px 12px;margin-bottom:10px;box-shadow:0 8px 18px rgba(15,23,42,0.04);">'
    + '    <div style="flex:1;min-width:0;">'
    + '      <div style="font-size:10px;color:#6b7280;font-weight:700;margin-bottom:4px;">العمر الحالي</div>'
    + '      <div id="edit-data-summary-age" style="font-size:16px;font-weight:900;color:#111827;white-space:nowrap;">' + currentAge + ' سنة</div>'
    + '    </div>'
    + '    <div style="width:1px;align-self:stretch;background:#eef2f7;"></div>'
    + '    <div style="flex:1;min-width:0;text-align:left;">'
    + '      <div style="font-size:10px;color:#6b7280;font-weight:700;margin-bottom:4px;">الجنس</div>'
    + '      <div id="edit-data-summary-gender" style="font-size:16px;font-weight:900;color:#111827;white-space:nowrap;">' + getGenderLabel(currentGender) + '</div>'
    + '    </div>'
    + '  </div>'
    + '  <div style="display:flex;flex-direction:column;gap:10px;margin-bottom:10px;">'
    + '    <div style="background:#ffffff;border:1px solid #e5e7eb;border-radius:16px;padding:12px;box-shadow:0 8px 18px rgba(15,23,42,0.04);">'
    + '      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;">'
    + '        <div>'
    + '          <div style="font-size:13px;font-weight:800;color:#111827;">العمر</div>'
    + '          <div style="font-size:10px;color:#6b7280;margin-top:3px;">من 13 إلى 80 سنة</div>'
    + '        </div>'
    + '        <div style="width:34px;height:34px;border-radius:12px;background:#f8fafc;border:1px solid #e2e8f0;display:flex;align-items:center;justify-content:center;flex-shrink:0;">'
    + '          <i class="fas fa-birthday-cake" style="font-size:14px;color:#6b7280;"></i>'
    + '        </div>'
    + '      </div>'
    + '      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;">'
    + '        <button type="button" onclick="changeModalAge(-1)" style="width:38px;height:38px;border-radius:14px;background:#f8fafc;border:1px solid #e2e8f0;color:#374151;font-size:13px;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:all 0.2s;">'
    + '          <i class="fas fa-minus"></i>'
    + '        </button>'
    + '        <div style="flex:1;min-width:0;text-align:center;padding:10px 6px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:16px;">'
    + '          <div id="modal-age-display" style="font-size:34px;font-weight:900;color:#111827;line-height:1;transition:transform 0.18s ease;">' + currentAge + '</div>'
    + '          <div style="font-size:10px;color:#9ca3af;font-weight:700;margin-top:4px;">سنة</div>'
    + '        </div>'
    + '        <button type="button" onclick="changeModalAge(1)" style="width:38px;height:38px;border-radius:14px;background:#111827;border:1px solid #111827;color:#ffffff;font-size:13px;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:all 0.2s;">'
    + '          <i class="fas fa-plus"></i>'
    + '        </button>'
    + '      </div>'
    + '      <input type="hidden" id="modal-age-hidden" value="' + currentAge + '">'
    + '      <div style="display:flex;justify-content:space-between;align-items:center;font-size:10px;color:#94a3b8;font-weight:700;margin-bottom:6px;"><span>13</span><span>80</span></div>'
    + '      <div style="height:6px;background:#e5e7eb;border-radius:999px;overflow:hidden;">'
    + '        <div id="modal-age-bar" style="height:100%;border-radius:999px;background:linear-gradient(90deg,#111827,#475569);width:' + agePercent + '%;transition:width 0.2s ease;"></div>'
    + '      </div>'
    + '    </div>'
    + '    <div style="background:#ffffff;border:1px solid #e5e7eb;border-radius:16px;padding:12px;box-shadow:0 8px 18px rgba(15,23,42,0.04);">'
    + '      <div style="display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px;">'
    + '        <div>'
    + '          <div style="font-size:13px;font-weight:800;color:#111827;">الجنس</div>'
    + '          <div style="font-size:10px;color:#6b7280;margin-top:3px;">اختر ما يظهر في الملف</div>'
    + '        </div>'
    + '        <div style="width:34px;height:34px;border-radius:12px;background:#f8fafc;border:1px solid #e2e8f0;display:flex;align-items:center;justify-content:center;flex-shrink:0;">'
    + '          <i class="fas fa-venus-mars" style="font-size:14px;color:#6b7280;"></i>'
    + '        </div>'
    + '      </div>'
    + '      <input type="hidden" id="modal-gender-hidden" value="' + currentGender + '">'
    + '      <div id="edit-data-gender-grid" style="display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;">'
    + '        <button type="button" class="edit-data-gender-btn" data-gender="boy" style="background:#ffffff;border:1px solid #e2e8f0;border-radius:14px;padding:10px 6px;display:flex;flex-direction:column;align-items:center;gap:6px;cursor:pointer;transition:all 0.2s;box-shadow:0 4px 12px rgba(15,23,42,0.03);">'
    + '          <div class="edit-data-gender-icon" style="width:32px;height:32px;border-radius:12px;background:#f8fafc;border:1px solid #e2e8f0;display:flex;align-items:center;justify-content:center;color:#6b7280;font-size:13px;"><i class="fas fa-mars"></i></div>'
    + '          <div class="edit-data-gender-title" style="font-size:11px;font-weight:800;color:#111827;">ذكر</div>'
    + '          <div class="edit-data-gender-sub" style="font-size:9px;color:#94a3b8;">ظاهر</div>'
    + '        </button>'
    + '        <button type="button" class="edit-data-gender-btn" data-gender="girl" style="background:#ffffff;border:1px solid #e2e8f0;border-radius:14px;padding:10px 6px;display:flex;flex-direction:column;align-items:center;gap:6px;cursor:pointer;transition:all 0.2s;box-shadow:0 4px 12px rgba(15,23,42,0.03);">'
    + '          <div class="edit-data-gender-icon" style="width:32px;height:32px;border-radius:12px;background:#f8fafc;border:1px solid #e2e8f0;display:flex;align-items:center;justify-content:center;color:#6b7280;font-size:13px;"><i class="fas fa-venus"></i></div>'
    + '          <div class="edit-data-gender-title" style="font-size:11px;font-weight:800;color:#111827;">أنثى</div>'
    + '          <div class="edit-data-gender-sub" style="font-size:9px;color:#94a3b8;">ظاهرة</div>'
    + '        </button>'
    + '        <button type="button" class="edit-data-gender-btn" data-gender="nosex" style="background:#ffffff;border:1px solid #e2e8f0;border-radius:14px;padding:10px 6px;display:flex;flex-direction:column;align-items:center;gap:6px;cursor:pointer;transition:all 0.2s;box-shadow:0 4px 12px rgba(15,23,42,0.03);">'
    + '          <div class="edit-data-gender-icon" style="width:32px;height:32px;border-radius:12px;background:#f8fafc;border:1px solid #e2e8f0;display:flex;align-items:center;justify-content:center;color:#6b7280;font-size:13px;"><i class="fas fa-eye-slash"></i></div>'
    + '          <div class="edit-data-gender-title" style="font-size:11px;font-weight:800;color:#111827;">مخفي</div>'
    + '          <div class="edit-data-gender-sub" style="font-size:9px;color:#94a3b8;">خاص</div>'
    + '        </button>'
    + '      </div>'
    + '    </div>'
    + '  </div>'
    + '  <div style="display:flex;gap:8px;">'
    + '    <button type="button" id="edit-data-cancel-btn" style="flex:1;padding:12px 14px;background:#ffffff;border:1px solid #d1d5db;border-radius:14px;color:#374151;font-size:13px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;transition:all 0.2s;">إلغاء</button>'
    + '    <button type="button" id="edit-data-save-btn" style="flex:1.15;padding:12px 14px;background:linear-gradient(180deg,#111827,#0f172a);border:1px solid #111827;border-radius:14px;color:#ffffff;font-size:13px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;display:flex;align-items:center;justify-content:center;gap:8px;box-shadow:0 12px 24px rgba(15,23,42,0.14);transition:all 0.2s;">'
    + '      <i class="fas fa-check"></i><span>حفظ</span>'
    + '    </button>'
    + '  </div>'
    + '</div>';

  overlay.appendChild(box);
  document.body.appendChild(overlay);

  function closeOverlay() {
    box.style.transform = 'translateY(12px) scale(0.98)';
    box.style.opacity = '0';
    setTimeout(function() {
      if (overlay && overlay.parentNode) overlay.remove();
    }, 180);
  }

  function renderGenderSelection(value) {
    var hidden = document.getElementById('modal-gender-hidden');
    var summaryGender = document.getElementById('edit-data-summary-gender');
    var buttons = box.querySelectorAll('.edit-data-gender-btn');
    if (hidden) hidden.value = value;
    if (summaryGender) summaryGender.textContent = getGenderLabel(value);

    buttons.forEach(function(btn) {
      var isActive = btn.getAttribute('data-gender') === value;
      var icon = btn.querySelector('.edit-data-gender-icon');
      var title = btn.querySelector('.edit-data-gender-title');
      var sub = btn.querySelector('.edit-data-gender-sub');

      btn.style.background = isActive ? '#111827' : '#ffffff';
      btn.style.borderColor = isActive ? '#111827' : '#e2e8f0';
      btn.style.boxShadow = isActive ? '0 16px 28px rgba(15,23,42,0.14)' : '0 4px 12px rgba(15,23,42,0.03)';
      btn.style.transform = isActive ? 'translateY(-1px)' : 'translateY(0)';

      if (icon) {
        icon.style.background = isActive ? 'rgba(255,255,255,0.12)' : '#f8fafc';
        icon.style.borderColor = isActive ? 'rgba(255,255,255,0.14)' : '#e2e8f0';
        icon.style.color = isActive ? '#ffffff' : '#6b7280';
      }
      if (title) title.style.color = isActive ? '#ffffff' : '#111827';
      if (sub) sub.style.color = isActive ? 'rgba(255,255,255,0.72)' : '#94a3b8';
    });
  }

  box.querySelectorAll('.edit-data-gender-btn').forEach(function(btn) {
    btn.addEventListener('click', function() {
      renderGenderSelection(btn.getAttribute('data-gender'));
    });
  });

  renderGenderSelection(currentGender);

  var closeBtn = document.getElementById('edit-data-overlay-close');
  if (closeBtn) {
    closeBtn.addEventListener('click', closeOverlay);
    closeBtn.addEventListener('mouseenter', function() {
      closeBtn.style.background = '#111827';
      closeBtn.style.borderColor = '#111827';
      closeBtn.style.color = '#ffffff';
    });
    closeBtn.addEventListener('mouseleave', function() {
      closeBtn.style.background = '#f8fafc';
      closeBtn.style.borderColor = '#e2e8f0';
      closeBtn.style.color = '#64748b';
    });
  }

  var cancelBtn = document.getElementById('edit-data-cancel-btn');
  if (cancelBtn) {
    cancelBtn.addEventListener('click', closeOverlay);
    cancelBtn.addEventListener('mouseenter', function() {
      cancelBtn.style.background = '#f8fafc';
      cancelBtn.style.borderColor = '#9ca3af';
    });
    cancelBtn.addEventListener('mouseleave', function() {
      cancelBtn.style.background = '#ffffff';
      cancelBtn.style.borderColor = '#d1d5db';
    });
  }

  var saveBtn = document.getElementById('edit-data-save-btn');
  if (saveBtn) {
    saveBtn.addEventListener('mouseenter', function() {
      saveBtn.style.transform = 'translateY(-1px)';
      saveBtn.style.boxShadow = '0 18px 30px rgba(15,23,42,0.18)';
    });
    saveBtn.addEventListener('mouseleave', function() {
      saveBtn.style.transform = 'translateY(0)';
      saveBtn.style.boxShadow = '0 12px 24px rgba(15,23,42,0.14)';
    });
    saveBtn.addEventListener('click', function() {
      var ageHidden = document.getElementById('modal-age-hidden');
      var genderHidden = document.getElementById('modal-gender-hidden');
      var newAge = parseInt(ageHidden ? ageHidden.value : drumCurrentAge, 10);
      var newGender = genderHidden ? genderHidden.value : currentGender;

      if (isNaN(newAge)) newAge = currentAge;

      if (currentUser) {
        currentUser.age = newAge;
        currentUser.gender = newGender;
        var memberObj = members.find(function(m) { return m.id === currentUser.id; });
        if (memberObj) {
          memberObj.age = newAge;
          memberObj.gender = newGender;
        }
        updateHeaderAvatar();
        renderMembers();
        if (typeof renderFriendsSidebar === 'function') renderFriendsSidebar();
        if (typeof renderVipMembersSidebar === 'function') renderVipMembersSidebar();
        saveUserData();
      }

      saveBtn.innerHTML = '<i class="fas fa-check"></i><span>تم الحفظ</span>';
      saveBtn.style.opacity = '0.96';
      showNotificationMessage('نجاح', 'تم تحديث البيانات بنجاح ✅', 'success');
      setTimeout(closeOverlay, 320);
    });
  }

  overlay.addEventListener('click', function(e) {
    if (e.target === overlay) closeOverlay();
  });

  requestAnimationFrame(function() {
    box.style.transform = 'translateY(0) scale(1)';
    box.style.opacity = '1';
  });
}
window.openEditDataModal = openEditDataModal;

// تبديل تبويتي العمر/الجنس داخل النافذة
function switchDataModalTab(tab) {
  const tabAge    = document.getElementById('edt-modal-tab-age');
  const tabGender = document.getElementById('edt-modal-tab-gender');
  const panelAge    = document.getElementById('edt-modal-panel-age');
  const panelGender = document.getElementById('edt-modal-panel-gender');
  if (tab === 'age') {
    if (tabAge)    { tabAge.style.color = '#2563eb'; tabAge.style.borderBottomColor = '#2563eb'; tabAge.style.fontWeight = '800'; }
    if (tabGender) { tabGender.style.color = '#94a3b8'; tabGender.style.borderBottomColor = 'transparent'; tabGender.style.fontWeight = '700'; }
    if (panelAge)    panelAge.style.display    = 'block';
    if (panelGender) panelGender.style.display = 'none';
  } else {
    if (tabGender) { tabGender.style.color = '#db2777'; tabGender.style.borderBottomColor = '#db2777'; tabGender.style.fontWeight = '800'; }
    if (tabAge)    { tabAge.style.color = '#94a3b8'; tabAge.style.borderBottomColor = 'transparent'; tabAge.style.fontWeight = '700'; }
    if (panelGender) panelGender.style.display = 'block';
    if (panelAge)    panelAge.style.display    = 'none';
  }
}
window.switchDataModalTab = switchDataModalTab;

// تغيير العمر في النافذة
function changeModalAge(delta) {
  var hidden = document.getElementById('modal-age-hidden');
  var display = document.getElementById('modal-age-display');
  var bar = document.getElementById('modal-age-bar');
  var summaryAge = document.getElementById('edit-data-summary-age');
  var current = parseInt((hidden && hidden.value) ? hidden.value : drumCurrentAge, 10);

  if (isNaN(current)) current = drumCurrentAge || 25;

  var newAge = Math.max(13, Math.min(80, current + delta));
  drumCurrentAge = newAge;

  if (hidden) hidden.value = String(newAge);
  if (display) {
    display.textContent = String(newAge);
    display.style.transform = 'scale(1.08)';
    setTimeout(function() {
      if (display) display.style.transform = 'scale(1)';
    }, 170);
  }
  if (bar) bar.style.width = Math.round(((newAge - 13) / (80 - 13)) * 100) + '%';
  if (summaryAge) summaryAge.textContent = newAge + ' سنة';
}
window.changeModalAge = changeModalAge;

// تبديل القائمة المنسدلة للجنس
function toggleModalGenderDropdown() {
  const list    = document.getElementById('modal-gender-list');
  const chevron = document.getElementById('modal-gender-chevron');
  const trigger = document.getElementById('modal-gender-trigger');
  if (!list) return;
  const isOpen = list.style.display !== 'none';
  list.style.display = isOpen ? 'none' : 'block';
  if (chevron) chevron.style.transform = isOpen ? 'rotate(0deg)' : 'rotate(180deg)';
  if (trigger) { trigger.style.borderColor = isOpen ? '#e2e8f0' : '#2563eb'; trigger.style.background = isOpen ? '#f8fafc' : '#eff6ff'; }
}
window.toggleModalGenderDropdown = toggleModalGenderDropdown;

// اختيار جنس من القائمة
function selectModalGender(val) {
  const labels  = { boy: 'ذكر', girl: 'أنثى', nosex: 'مخفي' };
  const symbols = { boy: '♂', girl: '♀', nosex: '◎' };
  const bgs     = { boy: 'linear-gradient(135deg,#bfdbfe,#93c5fd)', girl: 'linear-gradient(135deg,#fbcfe8,#f9a8d4)', nosex: 'linear-gradient(135deg,#e2e8f0,#cbd5e1)' };
  const colors  = { boy: '#1d4ed8', girl: '#be185d', nosex: '#475569' };
  const checkCols = { boy: '#2563eb', girl: '#db2777', nosex: '#64748b' };

  const preview = document.getElementById('modal-gender-preview');
  const label   = document.getElementById('modal-gender-label');
  const hidden  = document.getElementById('modal-gender-hidden');
  if (preview) { preview.style.background = bgs[val]; preview.style.color = colors[val]; preview.textContent = symbols[val]; }
  if (label)   label.textContent = labels[val];
  if (hidden)  hidden.value      = val;

  ['boy','girl','nosex'].forEach(g => {
    const chk = document.getElementById('modal-check-' + g);
    if (chk) { chk.style.display = g === val ? 'inline' : 'none'; if (g === val) chk.style.color = checkCols[val]; }
  });
  toggleModalGenderDropdown();
}
window.selectModalGender = selectModalGender;

// ===== نموذج تحرير البيانات (عمر + جنس) - تبويتان =====
function showEditDataForm() {
  const profileTabContent = document.getElementById('profile-tab-content');
  if (!profileTabContent) return;

  // إخفاء كل المحتويات الحالية
  ['info','myinfo','friends','gifts'].forEach(id => {
    const el = document.getElementById(id + '-content');
    if (el) el.style.display = 'none';
  });
  const accMenu = document.getElementById('edit-account-menu-content');
  if (accMenu) accMenu.style.display = 'none';
  const moreMenu = document.getElementById('edit-more-content');
  if (moreMenu) moreMenu.style.display = 'none';

  // إزالة النموذج القديم إن وجد
  const oldForm = document.getElementById('edit-data-form-content');
  if (oldForm) oldForm.remove();

  const currentAge    = currentUser.age    || 25;
  const currentGender = currentUser.gender || 'nosex';
  drumCurrentAge = currentAge;

  const form = document.createElement('div');
  form.id = 'edit-data-form-content';
  form.innerHTML = `
    <div style="background:#fff;border-radius:14px;box-shadow:0 2px 12px rgba(0,0,0,0.06);margin-bottom:16px;">

      <!-- رأس النموذج -->
      <div style="background:linear-gradient(135deg,#eff6ff,#dbeafe);padding:14px 16px;display:flex;align-items:center;gap:10px;">
        <button onclick="switchEditTab('account')" style="background:transparent;border:none;color:#2563eb;cursor:pointer;font-size:18px;padding:4px;border-radius:8px;transition:background 0.2s;" onmouseover="this.style.background='rgba(37,99,235,0.1)'" onmouseout="this.style.background='transparent'" title="رجوع">
          <i class="fas fa-chevron-right"></i>
        </button>
        <div style="width:36px;height:36px;border-radius:10px;background:#eff6ff;border:1.5px solid rgba(37,99,235,0.2);display:flex;align-items:center;justify-content:center;">
          <i class="fas fa-user-edit" style="color:#2563eb;font-size:16px;"></i>
        </div>
        <div>
          <div style="font-size:15px;font-weight:800;color:#1e293b;">تحرير البيانات</div>
          <div style="font-size:11px;color:#64748b;margin-top:1px;">العمر والجنس</div>
        </div>
      </div>

      <!-- التبويتان النحيفتان -->
      <div style="display:flex;border-bottom:1.5px solid #f1f5f9;">
        <button id="edt-tab-age" onclick="switchDataTab('age')" style="flex:1;padding:5px 4px;background:transparent;border:none;border-bottom:2px solid #2563eb;margin-bottom:-1.5px;font-family:'Almarai',sans-serif;font-size:10px;font-weight:800;color:#2563eb;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:3px;transition:all 0.2s;">
          <i class="fas fa-birthday-cake" style="font-size:9px;"></i> العمر
        </button>
        <button id="edt-tab-gender" onclick="switchDataTab('gender')" style="flex:1;padding:5px 4px;background:transparent;border:none;border-bottom:2px solid transparent;margin-bottom:-1.5px;font-family:'Almarai',sans-serif;font-size:10px;font-weight:700;color:#94a3b8;cursor:pointer;display:flex;align-items:center;justify-content:center;gap:3px;transition:all 0.2s;">
          <i class="fas fa-venus-mars" style="font-size:9px;"></i> الجنس
        </button>
      </div>

      <!-- محتوى العمر -->
      <div id="edt-panel-age" style="padding:8px 10px 8px;">
        <div style="display:flex;flex-direction:column;align-items:center;gap:10px;">

          <!-- الرقم مع الأزرار -->
          <div style="display:flex;align-items:center;gap:10px;">

            <!-- زر − -->
            <button onclick="changeDataAge(-1)" id="btn-age-minus"
              style="width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,#f1f5f9,#e2e8f0);color:#64748b;border:1.5px solid #e2e8f0;font-size:11px;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 1px 3px rgba(0,0,0,0.06);transition:all 0.15s;"
              onmouseover="this.style.background='linear-gradient(135deg,#e2e8f0,#cbd5e1)';this.style.transform='scale(1.08)'"
              onmouseout="this.style.background='linear-gradient(135deg,#f1f5f9,#e2e8f0)';this.style.transform='scale(1)'">
              <i class="fas fa-minus"></i>
            </button>

            <!-- عرض الرقم -->
            <div style="text-align:center;min-width:44px;">
              <div id="data-age-display"
                style="font-size:30px;font-weight:900;color:#2563eb;line-height:1;font-family:'Cairo',sans-serif;text-shadow:0 1px 6px rgba(37,99,235,0.14);transition:all 0.15s;">${currentAge}</div>
              <div style="font-size:9px;color:#94a3b8;font-weight:700;margin-top:2px;">سنة</div>
            </div>

            <!-- زر + -->
            <button onclick="changeDataAge(1)" id="btn-age-plus"
              style="width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,#2563eb,#1d4ed8);color:white;border:none;font-size:11px;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 1px 6px rgba(37,99,235,0.3);transition:all 0.15s;"
              onmouseover="this.style.transform='scale(1.08)'"
              onmouseout="this.style.transform='scale(1)'">
              <i class="fas fa-plus"></i>
            </button>
          </div>

          <!-- شريط التقدم -->
          <div style="width:100%;max-width:140px;">
            <div style="display:flex;justify-content:space-between;font-size:8px;color:#cbd5e1;font-weight:700;margin-bottom:3px;">
              <span>١٣</span><span>٨٠</span>
            </div>
            <div style="background:#e2e8f0;border-radius:20px;height:3px;overflow:hidden;">
              <div id="data-age-bar"
                style="height:100%;border-radius:20px;background:linear-gradient(90deg,#2563eb,#60a5fa);transition:width 0.2s ease;width:${Math.round(((currentAge-13)/(80-13))*100)}%;"></div>
            </div>
          </div>

          <input type="hidden" id="data-age-hidden" value="${currentAge}" />
        </div>
      </div>

      <!-- محتوى الجنس -->
      <div id="edt-panel-gender" style="display:none;padding:8px 10px 12px;position:relative;z-index:10;">

        <!-- زر الجنس المنسدل -->
        <div style="position:relative;">
          <button id="gender-dropdown-trigger" onclick="toggleGenderDropdown()" style="width:100%;padding:8px 10px;background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:10px;display:flex;align-items:center;justify-content:space-between;cursor:pointer;font-family:'Almarai',sans-serif;transition:all 0.2s;" onmouseover="this.style.borderColor='#2563eb';this.style.background='#eff6ff'" onmouseout="this.style.borderColor='#e2e8f0';this.style.background='#f8fafc'">
            <div style="display:flex;align-items:center;gap:8px;">
              <div id="gender-selected-preview" style="width:22px;height:22px;border-radius:50%;display:flex;align-items:center;justify-content:center;font-size:13px;font-weight:900;flex-shrink:0;
                background:${currentGender==='boy'?'linear-gradient(135deg,#bfdbfe,#93c5fd)':currentGender==='girl'?'linear-gradient(135deg,#fbcfe8,#f9a8d4)':'linear-gradient(135deg,#e2e8f0,#cbd5e1)'};
                color:${currentGender==='boy'?'#1d4ed8':currentGender==='girl'?'#be185d':'#475569'};">
                ${currentGender==='boy'?'♂':currentGender==='girl'?'♀':'◎'}
              </div>
              <span id="gender-selected-label" style="font-size:12px;font-weight:700;color:#1e293b;">${currentGender==='boy'?'ذكر':currentGender==='girl'?'أنثى':'غير محدد'}</span>
            </div>
            <i id="gender-chevron" class="fas fa-chevron-down" style="color:#94a3b8;transition:transform 0.25s;"></i>
          </button>

          <!-- نافذة الاختيار المنبثقة -->
          <div id="gender-dropdown-list" style="display:none;position:absolute;top:calc(100% + 4px);left:0;right:0;background:#fff;border:1.5px solid #e2e8f0;border-radius:10px;box-shadow:0 8px 24px rgba(0,0,0,0.14);z-index:9999;">

            <!-- ذكر -->
            <div onclick="selectGenderOption('boy')" style="display:flex;align-items:center;gap:8px;padding:8px 10px;cursor:pointer;transition:background 0.15s;border-bottom:1px solid #f1f5f9;" onmouseover="this.style.background='#eff6ff'" onmouseout="this.style.background='transparent'">
              <div style="width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,#bfdbfe,#93c5fd);display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:900;color:#1d4ed8;flex-shrink:0;">♂</div>
              <div style="flex:1;">
                <div style="font-size:12px;font-weight:800;color:#1e293b;">ذكر</div>
              </div>
              <i id="check-boy" class="fas fa-check-circle" style="font-size:15px;color:#2563eb;${currentGender==='boy'?'':'display:none;'}"></i>
            </div>

            <!-- أنثى -->
            <div onclick="selectGenderOption('girl')" style="display:flex;align-items:center;gap:8px;padding:8px 10px;cursor:pointer;transition:background 0.15s;" onmouseover="this.style.background='#fdf2f8'" onmouseout="this.style.background='transparent'">
              <div style="width:28px;height:28px;border-radius:50%;background:linear-gradient(135deg,#fbcfe8,#f9a8d4);display:flex;align-items:center;justify-content:center;font-size:14px;font-weight:900;color:#be185d;flex-shrink:0;">♀</div>
              <div style="flex:1;">
                <div style="font-size:12px;font-weight:800;color:#1e293b;">أنثى</div>
              </div>
              <i id="check-girl" class="fas fa-check-circle" style="font-size:15px;color:#db2777;${currentGender==='girl'?'':'display:none;'}"></i>
            </div>

          </div>
        </div>

        <input type="hidden" id="gender-hidden-val" value="${currentGender}" />
      </div>

    </div>
  `;

  profileTabContent.appendChild(form);
}
window.showEditDataForm = showEditDataForm;

// ===== تبديل تبويتَي تحرير البيانات =====
function switchDataTab(tab) {
  const tabAge    = document.getElementById('edt-tab-age');
  const tabGender = document.getElementById('edt-tab-gender');
  const panelAge    = document.getElementById('edt-panel-age');
  const panelGender = document.getElementById('edt-panel-gender');

  if (tab === 'age') {
    if (tabAge)    { tabAge.style.color    = '#2563eb'; tabAge.style.borderBottomColor    = '#2563eb'; tabAge.style.fontWeight    = '800'; }
    if (tabGender) { tabGender.style.color = '#94a3b8'; tabGender.style.borderBottomColor = 'transparent'; tabGender.style.fontWeight = '700'; }
    if (panelAge)    panelAge.style.display    = 'block';
    if (panelGender) panelGender.style.display = 'none';
  } else {
    if (tabGender) { tabGender.style.color = '#db2777'; tabGender.style.borderBottomColor = '#db2777'; tabGender.style.fontWeight = '800'; }
    if (tabAge)    { tabAge.style.color    = '#94a3b8'; tabAge.style.borderBottomColor    = 'transparent'; tabAge.style.fontWeight    = '700'; }
    if (panelGender) panelGender.style.display = 'block';
    if (panelAge)    panelAge.style.display    = 'none';
  }
}
window.switchDataTab = switchDataTab;

// ===== تغيير العمر في نافذة البيانات =====
function changeDataAge(delta) {
  const current = parseInt(document.getElementById('data-age-hidden')?.value || drumCurrentAge);
  const newAge = Math.max(13, Math.min(80, current + delta));
  drumCurrentAge = newAge;
  const display = document.getElementById('data-age-display');
  const hidden  = document.getElementById('data-age-hidden');
  const bar     = document.getElementById('data-age-bar');
  if (display) display.textContent = newAge;
  if (hidden)  hidden.value = newAge;
  if (bar)     bar.style.width = Math.round(((newAge - 13) / (80 - 13)) * 100) + '%';

  // تأثير ضغط على الزر
  if (delta > 0) {
    const btn = document.querySelector('button[onclick="changeDataAge(1)"]');
    if (btn) { btn.style.transform = 'scale(0.9)'; setTimeout(() => btn.style.transform = 'scale(1)', 150); }
  } else {
    const btn = document.querySelector('button[onclick="changeDataAge(-1)"]');
    if (btn) { btn.style.transform = 'scale(0.9)'; setTimeout(() => btn.style.transform = 'scale(1)', 150); }
  }
}
window.changeDataAge = changeDataAge;

// ===== Drum Picker للعمر =====
let drumCurrentAge = 25;

function buildDrumPicker(initAge) {
  drumCurrentAge = initAge;
  const list = document.getElementById('age-drum-list');
  if (!list) return;

  const itemH = 40; // ارتفاع كل عنصر
  list.innerHTML = '';

  for (let a = 13; a <= 80; a++) {
    const item = document.createElement('div');
    item.dataset.age = a;
    item.style.cssText = `height:${itemH}px;display:flex;align-items:center;justify-content:center;font-size:18px;font-weight:700;color:#94a3b8;transition:color 0.15s,font-size 0.15s;cursor:pointer;`;
    item.textContent = a;
    item.addEventListener('click', () => setDrumAge(a));
    list.appendChild(item);
  }

  scrollDrumTo(drumCurrentAge, false);

  // أحداث السحب بالماوس
  let isDragging = false;
  let startY = 0;
  let startOffset = 0;

  const container = list.parentElement;

  container.addEventListener('mousedown', (e) => {
    isDragging = true;
    startY = e.clientY;
    const match = list.style.transform.match(/translateY\((-?[\d.]+)px\)/);
    startOffset = match ? parseFloat(match[1]) : getTargetOffset(drumCurrentAge);
    list.style.transition = 'none';
    list.style.cursor = 'grabbing';
    e.preventDefault();
  });

  document.addEventListener('mousemove', (e) => {
    if (!isDragging) return;
    const dy = e.clientY - startY;
    const newOffset = startOffset + dy;
    const clampedOffset = Math.max(getTargetOffset(80), Math.min(getTargetOffset(13), newOffset));
    list.style.transform = `translateY(${clampedOffset}px)`;
    // تحديث العمر المؤقت
    const approxAge = Math.round(13 + (getTargetOffset(13) - clampedOffset) / itemH);
    const clampedAge = Math.max(13, Math.min(80, approxAge));
    updateDrumHighlight(clampedAge);
    const display = document.getElementById('age-display-val');
    if (display) display.textContent = clampedAge;
  });

  document.addEventListener('mouseup', (e) => {
    if (!isDragging) return;
    isDragging = false;
    list.style.cursor = 'grab';
    list.style.transition = 'transform 0.15s ease';
    // التقاط أقرب عمر
    const match = list.style.transform.match(/translateY\((-?[\d.]+)px\)/);
    const currentOffset = match ? parseFloat(match[1]) : getTargetOffset(drumCurrentAge);
    const approxAge = Math.round(13 + (getTargetOffset(13) - currentOffset) / itemH);
    const snappedAge = Math.max(13, Math.min(80, approxAge));
    setDrumAge(snappedAge);
  });

  // أحداث اللمس (mobile)
  let touchStartY = 0;
  let touchStartOffset = 0;

  container.addEventListener('touchstart', (e) => {
    touchStartY = e.touches[0].clientY;
    const match = list.style.transform.match(/translateY\((-?[\d.]+)px\)/);
    touchStartOffset = match ? parseFloat(match[1]) : getTargetOffset(drumCurrentAge);
    list.style.transition = 'none';
    e.preventDefault();
  }, { passive: false });

  container.addEventListener('touchmove', (e) => {
    const dy = e.touches[0].clientY - touchStartY;
    const newOffset = touchStartOffset + dy;
    const clampedOffset = Math.max(getTargetOffset(80), Math.min(getTargetOffset(13), newOffset));
    list.style.transform = `translateY(${clampedOffset}px)`;
    const approxAge = Math.round(13 + (getTargetOffset(13) - clampedOffset) / itemH);
    const clampedAge = Math.max(13, Math.min(80, approxAge));
    updateDrumHighlight(clampedAge);
    const display = document.getElementById('age-display-val');
    if (display) display.textContent = clampedAge;
    e.preventDefault();
  }, { passive: false });

  container.addEventListener('touchend', (e) => {
    list.style.transition = 'transform 0.15s ease';
    const match = list.style.transform.match(/translateY\((-?[\d.]+)px\)/);
    const currentOffset = match ? parseFloat(match[1]) : getTargetOffset(drumCurrentAge);
    const approxAge = Math.round(13 + (getTargetOffset(13) - currentOffset) / itemH);
    const snappedAge = Math.max(13, Math.min(80, approxAge));
    setDrumAge(snappedAge);
  });

  // عجلة الماوس
  container.addEventListener('wheel', (e) => {
    e.preventDefault();
    const delta = e.deltaY > 0 ? 1 : -1;
    setDrumAge(Math.max(13, Math.min(80, drumCurrentAge + delta)));
  }, { passive: false });
}

function getTargetOffset(age) {
  const itemH = 40;
  const containerH = 140;
  const centerOffset = (containerH / 2) - (itemH / 2);
  const index = age - 13;
  return centerOffset - (index * itemH);
}

function scrollDrumTo(age, animate = true) {
  const list = document.getElementById('age-drum-list');
  if (!list) return;
  list.style.transition = animate ? 'transform 0.2s cubic-bezier(0.4,0,0.2,1)' : 'none';
  list.style.transform = `translateY(${getTargetOffset(age)}px)`;
  updateDrumHighlight(age);
}

function updateDrumHighlight(age) {
  const items = document.querySelectorAll('#age-drum-list div');
  items.forEach(item => {
    const a = parseInt(item.dataset.age);
    if (a === age) {
      item.style.color = '#2563eb';
      item.style.fontSize = '22px';
      item.style.fontWeight = '900';
    } else if (Math.abs(a - age) === 1) {
      item.style.color = '#64748b';
      item.style.fontSize = '15px';
      item.style.fontWeight = '700';
    } else {
      item.style.color = '#cbd5e1';
      item.style.fontSize = '13px';
      item.style.fontWeight = '600';
    }
  });
}

function setDrumAge(age) {
  drumCurrentAge = age;
  scrollDrumTo(age);
  const display = document.getElementById('age-display-val');
  if (display) display.textContent = age;
}

function changeDrumAge(delta) {
  const newAge = Math.max(13, Math.min(80, drumCurrentAge + delta));
  setDrumAge(newAge);
}

window.buildDrumPicker = buildDrumPicker;
window.setDrumAge = setDrumAge;
window.changeDrumAge = changeDrumAge;
window.updateAgeDisplay = function(val) {
  const display = document.getElementById('age-display-val');
  if (display) display.textContent = val;
};

// ===== تبديل القائمة المنسدلة للجنس =====
function toggleGenderDropdown() {
  const list = document.getElementById('gender-dropdown-list');
  const chevron = document.getElementById('gender-chevron');
  if (!list) return;
  const isOpen = list.style.display !== 'none';
  list.style.display = isOpen ? 'none' : 'block';
  if (chevron) chevron.style.transform = isOpen ? 'rotate(0deg)' : 'rotate(180deg)';
}
window.toggleGenderDropdown = toggleGenderDropdown;

// ===== اختيار الجنس من القائمة =====
function selectGenderOption(val) {
  const labels = { boy: 'ذكر', girl: 'أنثى', nosex: 'غير محدد' };
  const symbols = { boy: '♂', girl: '♀', nosex: '◎' };
  const bgs = {
    boy:   'linear-gradient(135deg,#bfdbfe,#93c5fd)',
    girl:  'linear-gradient(135deg,#fbcfe8,#f9a8d4)',
    nosex: 'linear-gradient(135deg,#e2e8f0,#cbd5e1)'
  };
  const colors = { boy: '#1d4ed8', girl: '#be185d', nosex: '#475569' };
  const checkColors = { boy: '#2563eb', girl: '#db2777', nosex: '#64748b' };

  // تحديث الزر
  const preview = document.getElementById('gender-selected-preview');
  const labelEl = document.getElementById('gender-selected-label');
  const hiddenEl = document.getElementById('gender-hidden-val');

  if (preview) {
    preview.style.background = bgs[val];
    preview.style.color = colors[val];
    preview.textContent = symbols[val];
  }
  if (labelEl) labelEl.textContent = labels[val];
  if (hiddenEl) hiddenEl.value = val;

  // تحديث علامات الصح
  ['boy','girl','nosex'].forEach(g => {
    const check = document.getElementById('check-' + g);
    if (check) {
      check.style.display = g === val ? 'inline' : 'none';
      if (g === val) check.style.color = checkColors[val];
    }
  });

  // إغلاق القائمة
  toggleGenderDropdown();
}
window.selectGenderOption = selectGenderOption;

// ===== حفظ بيانات العمر والجنس =====
function saveEditData() {
  const genderHidden = document.getElementById('gender-hidden-val');
  if (!genderHidden) return;

  const newAge = drumCurrentAge;
  const newGender = genderHidden.value;

  currentUser.age = newAge;
  currentUser.gender = newGender;

  const memberObj = members.find(m => m.id === currentUser.id);
  if (memberObj) {
    memberObj.age = newAge;
    memberObj.gender = newGender;
  }

  // تحديث الهيدر
  if (userAvatarSm) {
    userAvatarSm.innerHTML = '';
    userAvatarSm.removeAttribute('style');
    userAvatarSm.className = 'user-avatar-sm header-avatar';
    if (newGender === 'boy') {
      updateHeaderAvatar(); // boy avatar
    } else if (newGender === 'girl') {
      updateHeaderAvatar(); // girl avatar
    } else {
      userAvatarSm.style.background = currentUser ? currentUser.color : '#2563eb';
      userAvatarSm.innerHTML = '<span style="font-size:18px;color:white;font-weight:700;">' + (currentUser ? getInitials(currentUser.name) : '؟') + '</span>';
    }
  }

  renderMembers();
  saveUserData();

  // تأثير نجاح
  const btn = document.querySelector('button[onclick="saveEditData()"]');
  if (btn) {
    btn.innerHTML = '<i class="fas fa-check"></i> تم الحفظ بنجاح!';
    btn.style.background = 'linear-gradient(135deg,#22c55e,#16a34a)';
    setTimeout(() => {
      btn.innerHTML = '<i class="fas fa-save"></i> حفظ البيانات';
      btn.style.background = 'linear-gradient(135deg,#2563eb,#1d4ed8)';
    }, 2000);
  }

  showNotificationMessage('نجاح', `تم حفظ البيانات: العمر ${newAge} سنة ✅`, 'success');
}
window.saveEditData = saveEditData;

// ===== حفظ بيانات المستخدم =====
function getUserStorageAliases(user) {
  if (!user) return [];
  var aliases = [];

  function pushAlias(value) {
    if (!value) return;
    var key = String(value).trim();
    if (!key) return;
    aliases.push('fakhr_user_' + key);
  }

  if (user.id && !String(user.id).startsWith('guest_')) pushAlias(user.id);
  if (user.loginName) pushAlias(user.loginName);
  if (user.name) pushAlias(user.name);

  return aliases.filter(function(key, index, arr) {
    return arr.indexOf(key) === index;
  });
}

function refreshOpenCurrentProfile() {
  if (!currentUser) return;

  var profileModal = document.getElementById('profile_modal');
  if (!profileModal || profileModal.style.display === 'none') return;

  var currentProfileName = document.getElementById('profile-cover-name-' + currentUser.id);
  if (!currentProfileName) return;

  var profileContainer = document.getElementById('profile-container');
  var wasEditing = profileContainer && profileContainer.getAttribute('data-editing') === 'true';

  showMemberProfile(currentUser);

  if (wasEditing) {
    setTimeout(function() {
      var container = document.getElementById('profile-container');
      if (!container) return;

      container.setAttribute('data-editing', 'true');

      var overlays = container.querySelectorAll('.edit-overlay, .avatar-actions');
      overlays.forEach(function(el) {
        el.style.opacity = '1';
        el.style.pointerEvents = 'auto';
      });

      var tabsNormal = document.getElementById('profile-tabs-normal');
      var tabsEdit = document.getElementById('profile-tabs-edit');
      if (tabsNormal && tabsEdit) {
        tabsNormal.style.display = 'none';
        tabsEdit.style.display = 'flex';
      }

      var editBtn = document.getElementById('profile-edit-toggle-btn');
      if (editBtn) {
        editBtn.innerHTML = '<i class="fas fa-eye"></i>';
        editBtn.style.background = 'rgba(0,0,0,0.28)';
        editBtn.style.color = 'white';
      }
    }, 80);
  }
}
window.refreshOpenCurrentProfile = refreshOpenCurrentProfile;

function saveUserData() {
  if (!currentUser) return;

  currentUser.statusText = sanitizeStatusText(currentUser.statusText || '');

  safeStorage.setItem('fakhr_user', JSON.stringify(currentUser)).catch(() => {});

  if (currentUser.role !== 'زائر') {
    getUserStorageAliases(currentUser).forEach(function(key) {
      safeStorage.setItem(key, JSON.stringify(currentUser)).catch(function() {});
    });
  }

  if (
    document.getElementById('edit-data-custom-overlay') ||
    document.getElementById('edit-myinfo-form') ||
    document.getElementById('edit-data-form-content') ||
    document.getElementById('edit-status-form') ||
    document.getElementById('status-custom-overlay') ||
    document.getElementById('location-lang-overlay')
  ) {
    refreshOpenCurrentProfile();
  }
}

window.saveUserData = saveUserData;
// updateHeaderAvatar stub - تعريف آمن
if (typeof updateHeaderAvatar === 'undefined') {
  function updateHeaderAvatar() {
    if (!currentUser || !userAvatarSm) return;
    userAvatarSm.innerHTML = '';
    userAvatarSm.removeAttribute('style');
    userAvatarSm.className = 'user-avatar-sm header-avatar';
    if (currentUser.avatarUrl) {
      userAvatarSm.style.background = currentUser.color || '#2563eb';
      userAvatarSm.innerHTML = '<img src="' + currentUser.avatarUrl + '" style="width:100%;height:100%;border-radius:50%;object-fit:cover;z-index:1;">';
    } else if (currentUser.gender === 'boy') {
      userAvatarSm.innerHTML = '<img src="https://www.ap9ap.com/default_images/avatar/default_male.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">';
    } else if (currentUser.gender === 'girl') {
      userAvatarSm.innerHTML = '<img src="https://www.ap9ap.com/default_images/avatar/default_female.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">';
    } else {
      userAvatarSm.style.background = currentUser.color || '#2563eb';
      userAvatarSm.innerHTML = '<span style="font-size:18px;color:white;font-weight:700;">' + getInitials(currentUser.name) + '</span>';
    }
  }
}
window.updateHeaderAvatar = typeof updateHeaderAvatar !== 'undefined' ? updateHeaderAvatar : function() {};

debugLog('✅ تم تحميل جميع وظائف الشات بنجاح', 'success');

// ===== تحميل البيانات المحفوظة =====
// تحميل بيانات الأصدقاء أولاً ثم المستخدم (لضمان أن الأصدقاء جاهزون عند initChat)
// ===== تحميل الغرف المحفوظة =====
safeStorage.getItem('fakhr_rooms').then(function(rawRooms) {
  if (rawRooms) {
    try {
      var savedRooms = JSON.parse(rawRooms);
      if (Array.isArray(savedRooms) && savedRooms.length > 0) {
        ROOMS.length = 0;
        savedRooms.forEach(function(r) {
          if (r.id && r.name) {
            ROOMS.push({
              id: r.id,
              icon: r.icon || '💬',
              iconImg: r.iconImg || null,
              name: r.name,
              description: r.description || '',
              roomCode: r.roomCode || null
            });
            if (!messages[r.id]) messages[r.id] = [];
          }
        });
      }
    } catch(e) {}
  }
}).catch(function() {});

safeStorage.getItem('fakhr_friends')
  .then(raw => {
    if (raw) {
      try {
        var _loadedFriends = JSON.parse(raw) || [];
        // ===== حذف الأصدقاء التجريبيين القدامى من الـ storage =====
        var _DEMO_IDS = ['sys','owner1','super1','admin1','mod1','user1','user2','user3','user4','user5','user6','user7'];
        var _cleanFriends = _loadedFriends.filter(function(f) { return f && f.id && !_DEMO_IDS.includes(f.id); });
        if (_cleanFriends.length !== _loadedFriends.length) {
          safeStorage.setItem('fakhr_friends', JSON.stringify(_cleanFriends)).catch(function() {});
        }
        friends = _cleanFriends;
        debugLog('تم تحميل الاصدقاء: ' + friends.length + ' صديق', 'success');
      } catch (e) {
        console.error('خطأ في تحميل الأصدقاء:', e);
      }
    }
    // بعد تحميل الأصدقاء نحمّل المستخدم
    return safeStorage.getItem('fakhr_user');
  })
  .then(raw => {
    if (raw) {
      try {
        const saved = JSON.parse(raw);
        if (saved && !currentUser) {
          // ===== تحقق هام: إذا كان الاسم المحفوظ هو 'admin' فنتحقق من رتبته =====
          // إذا كانت رتبته ليست 'مالك' نتجاهل البيانات المحفوظة القديمة
          if (saved.name === 'admin' && saved.role !== 'مالك') {
            debugLog('⚠️ تم تجاهل بيانات admin القديمة (دور عضو)', 'warn');
            // حذف البيانات القديمة الخاطئة
            safeStorage.removeItem('fakhr_user').catch(() => {});
            return;
          }
          currentUser = saved;
          // ===== إعادة تعيين وضع الدخول الخفي - لا يُستعاد من التخزين تلقائياً =====
          currentUser.isGhost = false;
          // استعادة الهدايا المحفوظة
          if (!currentUser.receivedGifts) currentUser.receivedGifts = [];
          // استعادة الأغنية المحفوظة إن لم تكن في بيانات المستخدم
          if (!currentUser.profileSong) {
            safeStorage.getItem('fakhr_profile_song').then(function(songRaw) {
              if (songRaw) {
                try {
                  var songData = JSON.parse(songRaw);
                  if (songData && songData.song) {
                    currentUser.profileSong = songData.song;
                    currentUser.profileSongType = songData.type || 'file';
                    currentUser.profileSongName = songData.name || '';
                    var mObjSong = members.find(function(m) { return m.id === currentUser.id; });
                    if (mObjSong) { mObjSong.profileSong = songData.song; mObjSong.profileSongType = currentUser.profileSongType; mObjSong.profileSongName = currentUser.profileSongName; }
                  }
                } catch(e) {}
              }
            }).catch(function() {});
          }
          debugLog(`✅ تم تحميل بيانات المستخدم: ${currentUser.name}`, 'success', currentUser);
          // فحص المقبرة
          checkGraveyardOnLogin(currentUser.id).then(function(isGraved) {
            if (isGraved && currentUser.role !== 'مالك') {
              showGraveyardScreen();
            } else {
              initChat();
            }
          });
        }
      } catch (e) {
        console.error('خطأ في تحميل البيانات:', e);
      }
    }
  })
  .catch(() => {});

function getSanitizedFriendsList() {
  if (!Array.isArray(friends)) {
    friends = [];
    return friends;
  }

  var seen = {};
  var cleaned = friends.filter(function(friend) {
    if (!friend || !friend.id) return false;
    if (currentUser && friend.id === currentUser.id) return false;
    if (seen[friend.id]) return false;
    seen[friend.id] = true;
    return true;
  });

  if (cleaned.length !== friends.length) {
    friends = cleaned;
    safeStorage.setItem('fakhr_friends', JSON.stringify(friends)).catch(function() {});
  }

  return cleaned;
}
window.getSanitizedFriendsList = getSanitizedFriendsList;

// ===== عرض الأصدقاء في الشريط الجانبي =====
function renderFriendsSidebar() {
  const container = document.getElementById('friends-sidebar-list');
  if (!container) return;

  const safeFriends = getSanitizedFriendsList();

  const onlineFriendsCount = safeFriends.filter(function(f) { return f.status === 'online'; }).length;
  const friendsCountEl = document.getElementById('friends-online-count');
  if (friendsCountEl) friendsCountEl.textContent = onlineFriendsCount;

  if (friends.length === 0) {
    container.innerHTML = `
      <div style="text-align: center; padding: 40px 15px; color: #94a3b8;">
        <i class="fas fa-user-friends" style="font-size: 50px; opacity: 0.3; display: block; margin-bottom: 15px;"></i>
        <p style="font-size: 13px;">لا يوجد أصدقاء بعد</p>
        <p style="font-size: 11px; margin-top: 8px;">أضف أصدقاء من قائمة الأعضاء</p>
      </div>
    `;
    return;
  }

  // ترتيب الأصدقاء حسب الرتبة أولاً ثم حالة الاتصال
  var RANK_ORDER_FRIENDS = { 'مالك': 1, 'سوبر': 2, 'أدمن': 3, 'مشرف': 4, 'ملكي': 5, 'ماسي': 6, 'عضو': 7, 'زائر': 8 };
  var sortedFriends = safeFriends.slice().sort(function(a, b) {
    // أولاً: المتصلون قبل غير المتصلين
    var aOnline = a.status === 'online' ? 0 : 1;
    var bOnline = b.status === 'online' ? 0 : 1;
    if (aOnline !== bOnline) return aOnline - bOnline;
    // ثانياً: الترتيب حسب الرتبة
    var ra = RANK_ORDER_FRIENDS[a.role] || 7;
    var rb = RANK_ORDER_FRIENDS[b.role] || 7;
    return ra - rb;
  });

  container.innerHTML = '';
  sortedFriends.forEach(friend => {
    const member = friend.isMe ? currentUser : members.find(m => m.id === friend.id);
    const div = document.createElement('div');
    const isOnlineFriend = friend.status === 'online';
    div.className = 'member-item';
    if (!isOnlineFriend) div.style.opacity = '0.5';
    const friendXp = member ? (member.xp || 0) : (friend.xp || 0);
    const _sc = friend.status === 'online' ? '#22c55e' : friend.status === 'away' ? '#f59e0b' : '#ef4444';
    const _st = friend.status === 'online' ? 'متصل' : friend.status === 'away' ? 'بعيد' : 'مشغول';
    var friendPunishBadge = '';
    if (getMemberPunishStatus(friend.id).isMuted) {
      friendPunishBadge = '<span title="مكتوم" style="font-size:10px;margin-right:2px;">🔇</span>';
    } else if (getMemberPunishStatus(friend.id).isKicked) {
      friendPunishBadge = '<span title="مطرود" style="font-size:10px;margin-right:2px;">🚪</span>';
    } else if (getMemberPunishStatus(friend.id).isBanned) {
      friendPunishBadge = '<span title="محظور" style="font-size:10px;margin-right:2px;">🚫</span>';
    }
    div.innerHTML =
      '<div class="member-avatar avsex ' + friend.gender + '" style="'
      + (member && member.avatarUrl ? 'background:' + friend.color + ';' : buildDefaultAvatarStyle(friend.gender, friend.color))
      + 'width:40px;height:40px;font-size:16px;position:relative;flex-shrink:0;">' + (member && member.avatarUrl ? '<img src="' + member.avatarUrl + '" style="width:100%;height:100%;border-radius:50%;object-fit:cover;z-index:1;">' : (friend.gender === 'boy' ? '<img src="https://www.ap9ap.com/default_images/avatar/default_male.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">' : friend.gender === 'girl' ? '<img src="https://www.ap9ap.com/default_images/avatar/default_female.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">' : getInitials(friend.name)))
      + '<span class="status-dot ' + (friend.status || 'online') + '"></span>'
      + buildLevelBadge(friendXp)
      + '</div>'
     + '<div class="member-info" style="min-width:0;flex:1;">'
      + '<div style="display:flex;align-items:center;gap:4px;min-width:0;">'
      + friendPunishBadge
      + '<div class="member-name" data-uid="' + friend.id + '" style="'
          + getFontStyle(friend.nameFont)
          + 'color:' + (friend.nameColor || friend.color) + ';'
          + 'white-space:nowrap;overflow:hidden;text-overflow:ellipsis;flex:1;min-width:0;">'
      + friend.name
      + '</div>'
      + buildRankIcon(friend.role || 'عضو', 14)
      + '</div>'
      + '<div style="font-size:10px;color:' + _sc + ';font-weight:700;margin-top:1px;">● ' + _st + '</div>'
      + '</div>';
    div.addEventListener('click', function() {
      if (friend.id === currentUser?.id) showSelfListPopup();
      else showMemberPopup(members.find(function(m){ return m.id === friend.id; }) || friend);
    });
    container.appendChild(div);
    var fNameEl = div.querySelector('.member-name[data-uid="' + friend.id + '"]');
    if (fNameEl) applySavedNameEffect(fNameEl, member || friend, friend.nameColor || friend.color, friend.nameFont, friend.nameFontWeight);
  });
}
window.renderFriendsSidebar = renderFriendsSidebar;

// ===== عرض المشرفين والإدارة في الشريط الجانبي =====
function renderVipMembersSidebar() {
  const container = document.getElementById('vip-members-list');
  if (!container) return;

  // قائمة الإداريين فقط: مالك، سوبر، أدمن، مشرف - بدون ملكي وماسي
  const vipMembers = members.filter(m => (m.isOwner || m.isSuper || m.isAdmin ||
    m.role === 'مالك' || m.role === 'سوبر' || m.role === 'أدمن') && m.id !== 'sys');

  const onlineVipCount = vipMembers.filter(m => m.status === 'online').length;
  const vipCountEl = document.getElementById('vip-online-count');
  if (vipCountEl) vipCountEl.textContent = onlineVipCount;

  if (vipMembers.length === 0) {
    container.innerHTML = '<div style="text-align: center; padding: 40px 15px; color: #94a3b8;"><i class="fas fa-user-shield" style="font-size: 50px; opacity: 0.3; display: block; margin-bottom: 15px;"></i><p style="font-size: 13px;">لا يوجد مشرفون</p></div>';
    return;
  }

  container.innerHTML = '';

  const sections = [
    { label: '👑 المالك',   filter: function(m){ return m.isOwner; },                                                         color: '#ef4444' },
    { label: '⚡ السوبر',  filter: function(m){ return m.isSuper && !m.isOwner; },                                           color: '#f97316' },
    { label: '🛡️ الأدمن',  filter: function(m){ return m.isAdmin && !m.isOwner && !m.isSuper; },                            color: '#8b5cf6' },
    // ملكي وماسي والمشرف لا يظهرون في قائمة الإداريين
  ];

  sections.forEach(function(section) {
    var sectionMembers = vipMembers.filter(section.filter);
    if (sectionMembers.length === 0) return;

    // ترتيب داخل كل قسم: المتصلون أولاً
    sectionMembers = sectionMembers.sort(function(a, b) {
      var aOn = a.status === 'online' ? 0 : 1;
      var bOn = b.status === 'online' ? 0 : 1;
      return aOn - bOn;
    });

    var sectionTitle = document.createElement('div');
    sectionTitle.style.cssText = 'font-size:11px;font-weight:800;color:' + section.color + ';padding:8px 10px 4px;margin-top:8px;background:' + section.color + '15;border-radius:6px;margin-bottom:4px;';
    sectionTitle.textContent = section.label;
    container.appendChild(sectionTitle);

    sectionMembers.forEach(function(m) {
      var isOfflineVip = !m.status || m.status !== 'online';
      var div = document.createElement('div');
      div.className = 'member-item';
      if (isOfflineVip) div.style.opacity = '0.5';
      div.innerHTML = '<div class="member-avatar avsex ' + m.gender + '" style="' + (m.avatarUrl ? 'background:' + m.color + ';' : buildDefaultAvatarStyle(m.gender, m.color)) + 'width:40px;height:40px;font-size:16px;position:relative;">'
        + (m.avatarUrl ? '<img src="' + m.avatarUrl + '" style="width:100%;height:100%;border-radius:50%;object-fit:cover;z-index:1;">' : ((m.gender === 'boy') ? '<img src="https://www.ap9ap.com/default_images/avatar/default_male.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">' : (m.gender === 'girl') ? '<img src="https://www.ap9ap.com/default_images/avatar/default_female.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">' : getInitials(m.name)))
        + '<span class="status-dot ' + (m.status || 'online') + '"></span>'
        + buildLevelBadge(m.xp || 0)
        + '</div>'
        + '<div class="member-info">'
        + '<div style="display:flex;align-items:center;gap:4px;">'
        + '<div class="member-name" data-uid="' + m.id + '" style="' + getFontStyle(m.nameFont) + 'color:' + (m.nameColor || m.color) + ';flex:1;min-width:0;">' + m.name + (m.country ? (function(){ var co=WORLD_COUNTRIES.find(function(c){return c.code===m.country;}); return co ? ' <span style="font-size:11px;vertical-align:middle;">'+co.flag+'</span>' : ''; })() : '') + '</div>'
        + buildRankIcon(m.role, 14)
        + '</div>'
        + '</div>';
      div.addEventListener('click', function() {
        if (m.id === (currentUser && currentUser.id)) showSelfListPopup();
        else showMemberPopup(members.find(function(x){ return x.id === m.id; }) || m);
      });
      container.appendChild(div);
      var sNameEl = div.querySelector('.member-name[data-uid="' + m.id + '"]');
      if (sNameEl) applySavedNameEffect(sNameEl, m, m.nameColor || m.color, m.nameFont, m.nameFontWeight);
    });
  });
}
window.renderVipMembersSidebar = renderVipMembersSidebar;

// ===== عرض لوحة البحث =====
function renderSearchPanel() {
  const input = document.getElementById('global-member-search');
  if (input) renderSearchResults(input.value);
}

function renderSearchResults(query) {
  const container = document.getElementById('search-results-list');
  if (!container) return;
  const q = (query || '').trim().toLowerCase();
  const filtered = (q ? members.filter(m => m.name.toLowerCase().includes(q)) : members).filter(m => m.id !== 'sys');
  if (filtered.length === 0) {
    container.innerHTML = '<div style="text-align:center;padding:30px 15px;color:#94a3b8;"><i class="fas fa-search" style="font-size:40px;opacity:0.2;display:block;margin-bottom:7px;"></i><p style="font-size:13px;">لا توجد نتائج</p></div>';
    return;
  }
  container.innerHTML = '';
  filtered.forEach(m => {
    const div = document.createElement('div');
    div.className = 'member-item';
    div.innerHTML = `
      <div class="member-avatar avsex ${m.gender}" style="${m.avatarUrl ? 'background:' + m.color + ';' : buildDefaultAvatarStyle(m.gender, m.color)}width:40px;height:40px;font-size:16px;position:relative;">
        ${m.avatarUrl ? '<img src="' + m.avatarUrl + '" style="width:100%;height:100%;border-radius:50%;object-fit:cover;z-index:1;">' : (m.gender === 'boy') ? '<img src="https://www.ap9ap.com/default_images/avatar/default_male.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">' : (m.gender === 'girl') ? '<img src="https://www.ap9ap.com/default_images/avatar/default_female.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">' : getInitials(m.name)}
        <span class="status-dot ${m.status || 'online'}"></span>
        ${buildLevelBadge(m.xp || 0)}
      </div>
      <div class="member-info">
        <div style="display:flex;align-items:center;gap:4px;">
          <div class="member-name" data-uid="${m.id}" style="${getFontStyle(m.nameFont)}color:${m.nameColor || m.color};flex:1;min-width:0;">${m.name}${m.country ? (function(){ var co=WORLD_COUNTRIES.find(function(c){return c.code===m.country;}); return co ? ' <span style="font-size:11px;vertical-align:middle;">'+co.flag+'</span>' : ''; })() : ''}</div>
          ${buildRankIcon(m.role, 14)}
        </div>
        
      </div>
    `;
    div.addEventListener('click', function() {
      if (m.id === currentUser?.id) showSelfListPopup();
      else showMemberPopup(members.find(function(x){ return x.id === m.id; }) || m);
    });
    container.appendChild(div);
    var srNameEl = div.querySelector('.member-name[data-uid="' + m.id + '"]');
    if (srNameEl) applySavedNameEffect(srNameEl, m, m.nameColor || m.color, m.nameFont, m.nameFontWeight);
  });
}
window.renderSearchResults = renderSearchResults;
window.renderSearchPanel = renderSearchPanel;

// ===== طلبات الصداقة =====
function showFriendRequestsModal() {
  const modal = document.getElementById('small_modal');
  const content = document.getElementById('small_modal_content');

  const modalIn = modal.querySelector('.small_modal_in');
  if (modalIn) {
    modalIn.style.background = '#ffffff';
    modalIn.style.color = '#1e293b';
    modalIn.style.borderRadius = '18px';
    modalIn.style.overflow = 'hidden';
    modalIn.style.boxShadow = '0 20px 60px rgba(0,0,0,0.18)';
    modalIn.style.position = 'relative';
  }
  const privateCloseBtn = document.getElementById('private-modal-close-btn');
  if (privateCloseBtn) privateCloseBtn.style.display = 'flex';

  if (friendRequests.length === 0) {
    content.innerHTML = `
      <div style="padding:36px 20px; text-align:center; background:#fff;">
        <div style="width:70px;height:70px;border-radius:50%;background:#f1f5f9;display:flex;align-items:center;justify-content:center;margin:0 auto 16px;">
          <i class="fas fa-user-clock" style="font-size:30px;color:#94a3b8;"></i>
        </div>
        <p style="color:#1e293b;font-size:15px;font-weight:800;margin-bottom:6px;">طلبات الصداقة</p>
        <p style="color:#94a3b8;font-size:13px;">لا توجد طلبات معلّقة حالياً</p>
      </div>
    `;
  } else {
    const rowsHtml = friendRequests.map(req => `
      <div style="display:flex;align-items:center;gap:12px;padding:12px 16px;border-bottom:1px solid #f1f5f9;transition:background 0.2s;" onmouseover="this.style.background='#f8fafc'" onmouseout="this.style.background='transparent'">
        
        <!-- الصورة الشخصية -->
        <div style="position:relative;flex-shrink:0;">
          <div class="member-avatar avsex ${req.gender}" style="${req.avatarUrl ? 'background:' + req.color + ';' : buildDefaultAvatarStyle(req.gender, req.color)}width:46px;height:46px;font-size:18px;">
            ${req.avatarUrl ? `<img src="${req.avatarUrl}" style="width:100%;height:100%;border-radius:50%;object-fit:cover;z-index:1;">` : ((req.gender === 'boy') ? '<img src="https://www.ap9ap.com/default_images/avatar/default_male.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">' : (req.gender === 'girl') ? '<img src="https://www.ap9ap.com/default_images/avatar/default_female.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">' : getInitials(req.name))}
          </div>
          <span class="status-dot ${req.status || 'online'}" style="width:12px;height:12px;border:2px solid #fff;"></span>
        </div>

        <!-- الرتبة والاسم -->
        <div style="flex:1;min-width:0;">
          <div style="font-size:10px;font-weight:700;color:#94a3b8;margin-bottom:3px;text-transform:uppercase;">${req.role || 'عضو'}</div>
          <div style="font-size:14px;font-weight:800;color:#0f172a;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.3;">${req.name}</div>
        </div>

        <!-- أزرار القبول والرفض -->
        <div style="display:flex;gap:6px;flex-shrink:0;align-items:center;">
          <button onclick="acceptFriendRequest('${req.id}')"
            style="width:34px;height:34px;border-radius:50%;background:transparent;border:none;color:#22c55e;font-size:16px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all 0.25s;"
            onmouseover="this.style.background='#f0fdf4';this.style.transform='scale(1.15)'"
            onmouseout="this.style.background='transparent';this.style.transform='scale(1)'"
            title="قبول">
            <i class="fas fa-check"></i>
          </button>
          <button onclick="declineFriendRequest('${req.id}')"
            style="width:34px;height:34px;border-radius:50%;background:transparent;border:none;color:#ef4444;font-size:16px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all 0.25s;"
            onmouseover="this.style.background='#fff1f2';this.style.transform='scale(1.15)'"
            onmouseout="this.style.background='transparent';this.style.transform='scale(1)'"
            title="رفض">
            <i class="fas fa-times"></i>
          </button>
        </div>
      </div>
    `).join('');

    content.innerHTML = `
      <div style="background:#fff;border-radius:18px;overflow:hidden;">
        
        <!-- رأس النافذة رمادي/أبيض -->
        <div style="background:linear-gradient(135deg,#f1f5f9,#e2e8f0);padding:18px 20px 16px;">
          <div style="display:flex;align-items:center;justify-content:space-between;">
            <div style="display:flex;align-items:center;gap:10px;">
              <div style="width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,0.8);display:flex;align-items:center;justify-content:center;">
                <i class="fas fa-user-clock" style="font-size:16px;color:#64748b;"></i>
              </div>
              <div>
                <div style="color:#1e293b;font-weight:800;font-size:15px;">طلبات الصداقة</div>
                <div style="color:#64748b;font-size:11px;margin-top:1px;">${friendRequests.length} طلب معلّق</div>
              </div>
            </div>
            <span style="background:rgba(0,0,0,0.08);color:#475569;font-size:12px;font-weight:800;padding:4px 12px;border-radius:20px;">${friendRequests.length}</span>
          </div>
        </div>

        <!-- قائمة الطلبات -->
        <div style="max-height:320px;overflow-y:auto;">
          ${rowsHtml}
        </div>

        <!-- زر رفض الكل -->
        ${friendRequests.length > 1 ? `
        <div style="padding:12px 16px;background:#fff;border-top:1px solid #f1f5f9;">
          <button onclick="declineAllRequests()"
            style="width:100%;padding:10px;background:transparent;border:none;border-radius:10px;color:#94a3b8;cursor:pointer;font-family:'Almarai',sans-serif;font-size:13px;font-weight:700;transition:all 0.25s;display:flex;align-items:center;justify-content:center;gap:8px;"
            onmouseover="this.style.color='#ef4444';this.style.background='#fff1f2'"
            onmouseout="this.style.color='#94a3b8';this.style.background='transparent'">
            <i class="fas fa-times-circle"></i> رفض جميع الطلبات
          </button>
        </div>` : ''}
      </div>
    `;
  }

  modal.style.display = 'flex';
}

function acceptFriendRequest(userId) {
  const req = friendRequests.find(r => r.id === userId);
  if (!req) return;
  friendRequests = friendRequests.filter(r => r.id !== userId);
  if (!friends.find(f => f.id === userId)) {
    friends.push({ id: req.id, name: req.name, color: req.color, gender: req.gender, status: req.status || 'online', xp: req.xp || 0, gold: req.gold || 0, avatarUrl: req.avatarUrl || null, nameFont: req.nameFont || null, nameColor: req.nameColor || null, nameSparkle: req.nameSparkle || 'none', addedAt: Date.now() });
    safeStorage.setItem('fakhr_friends', JSON.stringify(friends)).catch(() => {});
  }
  updateFriendRequestsBadge();
  showFriendRequestsDropdown();
  showNotificationMessage('قُبل الطلب', `تمت إضافة ${req.name} إلى أصدقائك 🎉`, 'success');
  playSound('friend');
  // تحديث الشريط الجانبي للأصدقاء فوراً
  renderFriendsSidebar();
}

function cancelSentFriendRequest(userId) {
  // إلغاء طلب صداقة أرسلته أنت
  friendRequests = friendRequests.filter(r => !(r.id === userId && r.isSent));
  updateFriendRequestsBadge();
  showFriendRequestsDropdown();
  showNotificationMessage('تم الإلغاء', 'تم إلغاء طلب الصداقة بنجاح ❌', 'info');
}
window.cancelSentFriendRequest = cancelSentFriendRequest;

function declineFriendRequest(userId) {
  friendRequests = friendRequests.filter(r => r.id !== userId);
  updateFriendRequestsBadge();
  showFriendRequestsDropdown();
}

function declineAllRequests() {
  friendRequests = [];
  updateFriendRequestsBadge();
  showFriendRequestsDropdown();
}

function updateFriendRequestsBadge(count) { /* badges removed */ }

function deletePrivateConversation(userId) {
  privateMessages = privateMessages.filter(c => c.userId !== userId);
  updatePrivateBadge();
  showPrivateMessagesModal();
}

function clearAllPrivateMessages() {
  privateMessages = [];
  updatePrivateBadge();
  showPrivateMessagesModal();
}

window.deletePrivateConversation = deletePrivateConversation;
window.clearAllPrivateMessages = clearAllPrivateMessages;
window.showFriendRequestsModal = showFriendRequestsModal;
window.acceptFriendRequest = acceptFriendRequest;
window.declineFriendRequest = declineFriendRequest;
window.declineAllRequests = declineAllRequests;
window.updateFriendRequestsBadge = updateFriendRequestsBadge;

// ===== وظائف الخاص - تكبير وإعدادات =====
function togglePMFullscreen(userId) {
  const modalIn = document.querySelector('.private_modal_in');
  const btn = document.getElementById('pm-maximize-btn-' + userId);
  const modal = document.getElementById('private_modal');
  if (!modalIn) return;
  const isFullscreen = modalIn.classList.contains('pm-fullscreen');
  if (isFullscreen) {
    modalIn.classList.remove('pm-fullscreen');
    modal.style.alignItems = 'flex-end';
    modal.style.justifyContent = 'flex-end';
    modal.style.padding = '0 12px 12px 0';
    if (btn) btn.innerHTML = '<i class="fas fa-expand"></i>';
  } else {
    modalIn.classList.add('pm-fullscreen');
    modal.style.alignItems = 'center';
    modal.style.justifyContent = 'center';
    modal.style.padding = '0';
    if (btn) btn.innerHTML = '<i class="fas fa-compress"></i>';
  }
}

function togglePMSettings(e, userId) {
  e.stopPropagation();
  const dropdown = document.getElementById('pm-settings-dropdown-' + userId);
  if (!dropdown) return;
  const isVisible = dropdown.classList.contains('show');
  // إغلاق كل القوائم المفتوحة
  document.querySelectorAll('.pm-settings-dropdown.show').forEach(el => el.classList.remove('show'));
  // فتح هذه القائمة إذا لم تكن مفتوحة
  if (!isVisible) {
    dropdown.classList.add('show');
    // إغلاق عند الضغط خارجها
    setTimeout(function() {
      document.addEventListener('click', function closePMDropdown(ev) {
        if (!dropdown.contains(ev.target)) {
          dropdown.classList.remove('show');
          document.removeEventListener('click', closePMDropdown);
        }
      });
    }, 10);
  }
}

function ignoreUserPM(userId) {
  const member = members.find(m => m.id === userId);
  const name = member ? member.name : 'المستخدم';
  if (!blockedUsers.includes(userId)) blockedUsers.push(userId);
  document.querySelectorAll('.pm-settings-dropdown.show').forEach(el => el.classList.remove('show'));
  showNotificationMessage('تجاهل', 'تمت إضافة ' + name + ' إلى قائمة التجاهل 🚫', 'info');
  closePrivateModal();
}

function reportUserPM(userId) {
  const member = members.find(m => m.id === userId);
  const name = member ? member.name : 'المستخدم';
  document.querySelectorAll('.pm-settings-dropdown.show').forEach(el => el.classList.remove('show'));
  showNotificationMessage('بلاغ', 'تم الإبلاغ عن ' + name + ' بنجاح، سيتم مراجعته من قِبل الإدارة ✅', 'success');
}

function deletePMConversationFromHeader(userId) {
  document.querySelectorAll('.pm-settings-dropdown.show').forEach(el => el.classList.remove('show'));
  privateMessages = privateMessages.filter(c => c.userId !== userId);
  updatePrivateBadge();
  closePrivateModal();
  showNotificationMessage('حذف', 'تم حذف المحادثة 🗑️', 'info');
}

window.togglePMFullscreen = togglePMFullscreen;
window.togglePMSettings = togglePMSettings;
window.ignoreUserPM = ignoreUserPM;
window.reportUserPM = reportUserPM;
window.deletePMConversationFromHeader = deletePMConversationFromHeader;

// ===== نظام الأخبار والمنشورات =====
let posts = [];
let postImageUrl = null;



function closeNewsSidebar() {
  const sb = document.getElementById('news-sidebar');
  const ov = document.getElementById('news-sidebar-overlay');
  if (sb) sb.classList.remove('open');
  if (ov) ov.classList.remove('open');
}

// openNewsSidebar removed
window.closeNewsSidebar = closeNewsSidebar;



function publishPost() {
  const textarea = document.getElementById('post-text-input');
  if (!textarea) return;
  const text = textarea.value.trim();
  if (!text) { textarea.style.borderColor = '#ef4444'; return; }
  if (text.length > 500) { textarea.style.borderColor = '#ef4444'; return; }

  const post = {
    id: 'post_' + Date.now(),
    authorId: currentUser.id,
    authorName: currentUser.name,
    authorColor: currentUser.color,
    authorGender: currentUser.gender,
    authorRole: currentUser.role || 'عضو',
    authorAvatarUrl: currentUser.avatarUrl || null,
    text,
    imageUrl: postImageUrl,
    time: Date.now(),
    likes: [],
    comments: []
  };

  posts.unshift(post);
  postImageUrl = null;
  closeModal();
  renderNewsFeed();
  showNotificationMessage('نشر', 'تم نشر منشورك بنجاح 🎉', 'success');
}

function likePost(postId) {
  const post = posts.find(p => p.id === postId);
  if (!post) return;
  const idx = post.likes.indexOf(currentUser.id);
  if (idx === -1) post.likes.push(currentUser.id);
  else post.likes.splice(idx, 1);
  const isLiked = post.likes.includes(currentUser.id);
  const btn = document.getElementById('like-btn-' + postId);
  const cnt = document.getElementById('like-count-' + postId);
  if (btn) btn.className = 'news-action-btn news-like-btn' + (isLiked ? ' liked' : '');
  if (cnt) cnt.textContent = post.likes.length;
}

function toggleComments(postId) {
  const el = document.getElementById('comments-section-' + postId);
  if (!el) return;
  const open = el.style.display !== 'none' && el.style.display !== '';
  el.style.display = open ? 'none' : 'block';
  if (!open) {
    const input = document.getElementById('comment-input-' + postId);
    if (input) setTimeout(() => input.focus(), 100);
  }
}

function addComment(postId) {
  const input = document.getElementById('comment-input-' + postId);
  if (!input) return;
  const text = input.value.trim();
  if (!text) return;
  const post = posts.find(p => p.id === postId);
  if (!post) return;
  const comment = {
    id: 'comment_' + Date.now(),
    authorId: currentUser.id,
    authorName: currentUser.name,
    authorColor: currentUser.color,
    authorGender: currentUser.gender,
    authorAvatarUrl: currentUser.avatarUrl || null,
    text,
    time: Date.now()
  };
  post.comments.push(comment);
  input.value = '';
  const list = document.getElementById('comments-list-' + postId);
  if (list) list.insertAdjacentHTML('beforeend', renderCommentHTML(comment, postId));
  const cnt = document.getElementById('comment-count-' + postId);
  if (cnt) cnt.textContent = post.comments.length;
}

function deleteComment(postId, commentId) {
  const post = posts.find(p => p.id === postId);
  if (!post) return;
  post.comments = post.comments.filter(c => c.id !== commentId);
  const el = document.getElementById('comment-el-' + commentId);
  if (el) el.remove();
  const cnt = document.getElementById('comment-count-' + postId);
  if (cnt) cnt.textContent = post.comments.length;
}

function deletePost(postId) {
  posts = posts.filter(p => p.id !== postId);
  const el = document.getElementById('post-el-' + postId);
  if (el) el.remove();
  if (posts.length === 0) {
    const feed = document.getElementById('news-feed');
    if (feed) feed.innerHTML = '<div class="news-empty"><i class="fas fa-newspaper"></i><p>لا توجد منشورات بعد</p><p class="news-empty-sub">كن أول من ينشر! 📝</p></div>';
  }
  showNotificationMessage('حذف', 'تم حذف المنشور 🗑️', 'info');
}

function reportPost(postId) {
  showNotificationMessage('بلاغ', 'تم الإبلاغ عن المنشور، سيتم مراجعته من قِبل الإدارة ✅', 'success');
}

function renderCommentHTML(comment, postId) {
  const isOwn = comment.authorId === currentUser?.id;
  return `<div class="news-comment" id="comment-el-${comment.id}">
    <div class="news-comment-avatar avsex ${comment.authorGender}" style="${comment.authorAvatarUrl ? 'background:' + comment.authorColor + ';' : buildDefaultAvatarStyle(comment.authorGender, comment.authorColor)}">
      ${comment.authorAvatarUrl ? '<img src="' + comment.authorAvatarUrl + '" style="width:100%;height:100%;border-radius:50%;object-fit:cover;z-index:1;">' : ((comment.authorGender === 'boy' || comment.authorGender === 'girl') ? '' : getInitials(comment.authorName))}
    </div>
    <div class="news-comment-body">
      <div class="news-comment-header">
        <span class="news-comment-author" style="${comment.authorNameFont ? getFontStyle(comment.authorNameFont) : ''}">${escapeHtml(comment.authorName)}</span>
        <span class="news-comment-time">${formatTime(comment.time)}</span>
        ${isOwn ? '<button class="news-comment-delete" onclick="deleteComment(\'' + postId + '\',\'' + comment.id + '\')" title="حذف التعليق"><i class="fas fa-times"></i></button>' : ''}
      </div>
      <div class="news-comment-text">${escapeHtml(comment.text)}</div>
    </div>
  </div>`;
}

function renderPostHTML(post) {
  const isOwn = post.authorId === currentUser?.id;
  const isLiked = post.likes.includes(currentUser?.id);
  const commentsHTML = post.comments.map(c => renderCommentHTML(c, post.id)).join('');
  return `<div class="news-post" id="post-el-${post.id}">
    <button class="news-post-action-overlay ${isOwn ? 'delete-btn' : 'report-btn'}"
      onclick="${isOwn ? "deletePost('" + post.id + "')" : "reportPost('" + post.id + "')"}"
      title="${isOwn ? 'حذف المنشور' : 'الإبلاغ عن المنشور'}">
      <i class="fas ${isOwn ? 'fa-trash' : 'fa-flag'}"></i>
    </button>
    <div class="news-post-header">
      <div class="news-post-avatar avsex ${post.authorGender}" style="${post.authorAvatarUrl ? 'background:' + post.authorColor + ';' : buildDefaultAvatarStyle(post.authorGender, post.authorColor)}">
        ${post.authorAvatarUrl ? '<img src="' + post.authorAvatarUrl + '" style="width:100%;height:100%;border-radius:50%;object-fit:cover;z-index:1;">' : ((post.authorGender === 'boy' || post.authorGender === 'girl') ? '' : getInitials(post.authorName))}
      </div>
      <div class="news-post-author-info">
        <span class="news-post-author-name" style="${post.authorNameFont ? getFontStyle(post.authorNameFont) : ''}">${escapeHtml(post.authorName)}</span>
        <span class="news-post-role">${escapeHtml(post.authorRole)}</span>
        <span class="news-post-time">${formatTime(post.time)}</span>
      </div>
    </div>
    <div class="news-post-text" style="font-family:Almarai,sans-serif;">${escapeHtml(post.text)}</div>
  ${post.imageUrl ? '<div class="news-post-image" onclick="viewPostImage(\'' + post.imageUrl + '\')"><img src="' + post.imageUrl + '" alt="صورة المنشور" loading="lazy" /></div>' : ''}
    <div class="news-post-actions">
      <button class="news-action-btn news-like-btn ${isLiked ? 'liked' : ''}" id="like-btn-${post.id}" onclick="likePost('${post.id}')">
        <i class="fas fa-heart"></i>
        <span id="like-count-${post.id}">${post.likes.length}</span>
      </button>
      <button class="news-action-btn news-comment-toggle" onclick="toggleComments('${post.id}')">
        <i class="fas fa-comment"></i>
        <span id="comment-count-${post.id}">${post.comments.length}</span>
        تعليق
      </button>
    </div>
    <div class="news-comments-section" id="comments-section-${post.id}" style="display:none;">
      <div class="news-comments-list" id="comments-list-${post.id}">${commentsHTML}</div>
      <div class="news-comment-input-row">
        <div class="news-comment-input-avatar avsex ${currentUser?.gender||'nosex'}" style="${currentUser?.avatarUrl ? 'background:' + (currentUser?.color||'#2563eb') + ';' : buildDefaultAvatarStyle(currentUser?.gender||'nosex', currentUser?.color||'#2563eb')}">
          ${currentUser?.avatarUrl ? '<img src="' + currentUser.avatarUrl + '" style="width:100%;height:100%;border-radius:50%;object-fit:cover;z-index:1;">' : ((currentUser?.gender==='boy'||currentUser?.gender==='girl')?'':getInitials(currentUser?.name||'؟'))}
        </div>
        <div class="news-comment-input-wrap">
          <input type="text" id="comment-input-${post.id}" class="news-comment-input"
            placeholder="أكتب تعليقاً..."
            onkeydown="if(event.key==='Enter') addComment('${post.id}')"
            autocomplete="off" />
          <button class="news-comment-send" onclick="addComment('${post.id}')">
            <i class="fas fa-paper-plane"></i>
          </button>
        </div>
      </div>
    </div>
  </div>`;
}



function removePostImage() {
  postImageUrl = null;
  const preview = document.getElementById('post-image-preview');
  const img = document.getElementById('post-preview-img');
  const addBtn = document.getElementById('post-add-img-btn');
  const imgInput = document.getElementById('post-image-upload');
  if (preview) preview.style.display = 'none';
  if (img) img.src = '';
  if (imgInput) imgInput.value = '';
  if (addBtn) addBtn.innerHTML = '<i class="fas fa-image" style="font-size:16px;"></i> إضافة صورة';
}
window.removePostImage = removePostImage;

function viewPostImage(url) {
  if (!url) { return; } // لا نفتح عارض الصور إذا لم يكن هناك رابط صورة
  if (url === '') return;
  const viewer = document.createElement('div');
  viewer.className = 'post-image-viewer';
  viewer.innerHTML = `
    <button class="post-image-viewer-close" onclick="this.parentElement.remove()" title="إغلاق">
      <i class="fas fa-times"></i>
    </button>
    <img src="${url}" alt="صورة" />
  `;
  viewer.addEventListener('click', function(e) {
    if (e.target === viewer) viewer.remove();
  });
  document.body.appendChild(viewer);
}
window.viewPostImage = viewPostImage;
window.publishPost = publishPost;
window.likePost = likePost;
window.toggleComments = toggleComments;
window.addComment = addComment;
window.deleteComment = deleteComment;
window.deletePost = deletePost;
window.reportPost = reportPost;

// ===== قوائم الهيدر المنسدلة =====
function getHeaderHeight() {
  const h = document.getElementById('chat_head');
  return h ? h.getBoundingClientRect().height : 56;
}

function closeAllHeaderDropdowns() {
  ['private-dropdown-panel', 'notif-dropdown-panel', 'friends-dropdown-panel'].forEach(id => {
    const el = document.getElementById(id);
    if (el) el.classList.remove('open');
  });
}
window.closeAllHeaderDropdowns = closeAllHeaderDropdowns;

function toggleHeaderDropdown(panelId, populateFn) {
  const panel = document.getElementById(panelId);
  if (!panel) return;
  const isOpen = panel.classList.contains('open');
  closeAllHeaderDropdowns();
  if (!isOpen) {
    panel.style.top = getHeaderHeight() + 'px';
    const contentId = panelId.replace('-panel', '-content');
    const content = document.getElementById(contentId);
    if (content) populateFn(content);
    panel.classList.add('open');
  }
}

function showPrivateDropdown() {
  toggleHeaderDropdown('private-dropdown-panel', (container) => {
    if (privateMessages.length === 0) {
      container.innerHTML = `
        <div class="hdr-ddm-head">
          <div class="hdr-ddm-icon"><i class="fas fa-envelope"></i></div>
          <div class="hdr-ddm-info">
            <div class="hdr-ddm-title">الرسائل الخاصة</div>
            <div class="hdr-ddm-sub">لا توجد محادثات</div>
          </div>
        </div>
        <div class="hdr-ddm-empty">
          <i class="fas fa-envelope-open"></i>
          <p>لا توجد محادثات خاصة بعد</p>
          <p style="font-size:12px;margin-top:6px;">ابدأ محادثة من قائمة الأعضاء</p>
        </div>`;
      return;
    }
    const listHtml = privateMessages.map(conv => {
      const member = members.find(m => m.id === conv.userId);
      const lastMsg = conv.messages[conv.messages.length - 1];
      const unreadBadge = conv.unread > 0 ? `<span class="hdr-ddm-badge">${conv.unread}</span>` : '';
      return `
        <div class="hdr-ddm-row" onclick="closeAllHeaderDropdowns(); openPrivateChat('${conv.userId}')">
          <div style="position:relative;flex-shrink:0;">
            <div class="member-avatar avsex ${conv.userGender}" style="${member?.avatarUrl ? 'background:' + conv.userColor + ';' : buildDefaultAvatarStyle(conv.userGender, conv.userColor)}width:28px;height:28px;font-size:11px;">
              ${member?.avatarUrl ? '<img src="' + member.avatarUrl + '" style="width:100%;height:100%;border-radius:50%;object-fit:cover;z-index:1;">' : ((conv.userGender === 'boy') ? '<img src="https://www.ap9ap.com/default_images/avatar/default_male.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">' : (conv.userGender === 'girl') ? '<img src="https://www.ap9ap.com/default_images/avatar/default_female.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">' : getInitials(conv.userName))}
            </div>
            <span class="status-dot ${member?.status || 'online'}" style="width:9px;height:9px;border:1.5px solid #fff;"></span>
          </div>
          <div class="hdr-ddm-row-info">
            <div class="hdr-ddm-row-top">
              ${unreadBadge}
              <span class="hdr-ddm-row-name" style="${conv.userNameFont ? getFontStyle(conv.userNameFont) : ''}">${escapeHtml(conv.userName)}</span>
              <span class="hdr-ddm-row-time">${lastMsg ? formatTime(lastMsg.time) : ''}</span>
            </div>
            <div class="hdr-ddm-row-msg">${lastMsg ? (lastMsg.isOwn ? 'أنت: ' : '') + lastMsg.text.substring(0, 35) + (lastMsg.text.length > 35 ? '...' : '') : 'لا توجد رسائل'}</div>
          </div>
          <button class="hdr-ddm-del-btn" onclick="event.stopPropagation(); deletePrivateConvFromDropdown('${conv.userId}')" title="حذف">
            <i class="fas fa-times"></i>
          </button>
        </div>`;
    }).join('');
    container.innerHTML = `
      <div class="hdr-ddm-head">
        <div class="hdr-ddm-icon"><i class="fas fa-envelope"></i></div>
        <div class="hdr-ddm-info">
          <div class="hdr-ddm-title">الرسائل الخاصة</div>
          <div class="hdr-ddm-sub">${privateMessages.length} محادثة</div>
        </div>
        <span class="hdr-ddm-count">${privateMessages.length}</span>
      </div>
      <div class="hdr-ddm-list">${listHtml}</div>
      ${privateMessages.length > 1 ? '<div class="hdr-ddm-footer"><button class="hdr-ddm-clear-btn" onclick="clearAllPMFromDropdown()"><i class="fas fa-trash"></i> مسح جميع المحادثات</button></div>' : ''}`;
  });
}

function showFriendRequestsDropdown() {
  toggleHeaderDropdown('friends-dropdown-panel', (container) => {
    // تصنيف الطلبات: مستلمة (من آخرين) vs مرسلة (من المستخدم)
    const receivedRequests = friendRequests.filter(r => !r.isSent);
    const sentRequests = friendRequests.filter(r => r.isSent);
    const hasRequests = friendRequests.length > 0;

    if (!hasRequests) {
      container.innerHTML = `
        <div class="hdr-ddm-head">
          <div class="hdr-ddm-icon"><i class="fas fa-user-clock"></i></div>
          <div class="hdr-ddm-info">
            <div class="hdr-ddm-title">طلبات الصداقة</div>
            <div class="hdr-ddm-sub">لا توجد طلبات معلّقة</div>
          </div>
        </div>
        <div class="hdr-ddm-empty">
          <i class="fas fa-user-clock"></i>
          <p>لا توجد طلبات صداقة حالياً</p>
        </div>`;
      return;
    }

    // بناء صفوف الطلبات المستلمة (من آخرين ينتظرون موافقتك)
    const receivedRowsHtml = receivedRequests.length > 0
      ? `<div style="font-size:10px;font-weight:800;color:#64748b;padding:8px 14px 2px;background:#f8fafc;‬تلقيت طلبات صداقة</div>` + receivedRequests.map(req => `
      <div class="hdr-ddm-row" style="cursor:default;padding:10px 14px;">
        <div style="position:relative;flex-shrink:0;">
          <div class="member-avatar avsex ${req.gender}" style="${req.avatarUrl ? 'background:' + req.color + ';' : buildDefaultAvatarStyle(req.gender, req.color)}width:28px;height:28px;font-size:11px;">
            ${req.avatarUrl ? '<img src="' + req.avatarUrl + '" style="width:100%;height:100%;border-radius:50%;object-fit:cover;z-index:1;">' : ((req.gender === 'boy') ? '<img src="https://www.ap9ap.com/default_images/avatar/default_male.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">' : (req.gender === 'girl') ? '<img src="https://www.ap9ap.com/default_images/avatar/default_female.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">' : getInitials(req.name))}
          </div>
          <span class="status-dot ${req.status || 'online'}" style="width:9px;height:9px;border:1.5px solid #fff;"></span>
        </div>
        <div class="hdr-ddm-row-info">
          <div class="hdr-ddm-row-top">
            <span class="hdr-ddm-row-name" style="${req.nameFont ? getFontStyle(req.nameFont) : ''}">${escapeHtml(req.name)}</span>
          </div>
          <div class="hdr-ddm-row-msg" style="color:#22c55e;font-weight:700;">يريد إضافتك كصديق 👋</div>
        </div>
        <div style="display:flex;gap:4px;flex-shrink:0;">
          <button class="hdr-ddm-accept-btn" onclick="acceptFriendRequest('${req.id}')" title="قبول"><i class="fas fa-check"></i></button>
          <button class="hdr-ddm-decline-btn" onclick="declineFriendRequest('${req.id}')" title="رفض"><i class="fas fa-times"></i></button>
        </div>
      </div>`).join('')
      : '';

    // بناء صفوف الطلبات المرسلة (التي أرسلتها أنت، في انتظار الموافقة)
    const sentRowsHtml = sentRequests.length > 0
      ? `<div style="font-size:10px;font-weight:800;color:#64748b;padding:8px 14px 2px;background:#f8fafc;border-top:1px solid #f1f5f9;">طلبات أرسلتها</div>` + sentRequests.map(req => `
      <div class="hdr-ddm-row" style="cursor:default;padding:10px 14px;">
        <div style="position:relative;flex-shrink:0;">
          <div class="member-avatar avsex ${req.gender}" style="${req.avatarUrl ? 'background:' + req.color + ';' : buildDefaultAvatarStyle(req.gender, req.color)}width:28px;height:28px;font-size:11px;">
            ${req.avatarUrl ? '<img src="' + req.avatarUrl + '" style="width:100%;height:100%;border-radius:50%;object-fit:cover;z-index:1;">' : ((req.gender === 'boy') ? '<img src="https://www.ap9ap.com/default_images/avatar/default_male.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">' : (req.gender === 'girl') ? '<img src="https://www.ap9ap.com/default_images/avatar/default_female.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">' : getInitials(req.name))}
          </div>
        </div>
        <div class="hdr-ddm-row-info">
          <div class="hdr-ddm-row-top">
            <span class="hdr-ddm-row-name">${escapeHtml(req.name)}</span>
          </div>
          <div class="hdr-ddm-row-msg" style="color:#f59e0b;font-weight:700;">⏳ في انتظار القبول</div>
        </div>
        <button class="hdr-ddm-decline-btn" onclick="cancelSentFriendRequest('${req.id}')" title="إلغاء الطلب" style="background:#fee2e2;color:#ef4444;"><i class="fas fa-times"></i></button>
      </div>`).join('')
      : '';

    const rowsHtml = (receivedRowsHtml + sentRowsHtml) || `<div class="hdr-ddm-empty"><i class="fas fa-user-clock"></i><p>لا توجد طلبات</p></div>`;

    const placeholderRowsHtml_UNUSED = friendRequests.map(req => `
      <div class="hdr-ddm-row" style="cursor:default;padding:10px 14px;">
        <div style="position:relative;flex-shrink:0;">
          <div class="member-avatar avsex ${req.gender}" style="${req.avatarUrl ? 'background:' + req.color + ';' : buildDefaultAvatarStyle(req.gender, req.color)}width:28px;height:28px;font-size:11px;">
            ${req.avatarUrl ? '<img src="' + req.avatarUrl + '" style="width:100%;height:100%;border-radius:50%;object-fit:cover;z-index:1;">' : ((req.gender === 'boy') ? '<img src="https://www.ap9ap.com/default_images/avatar/default_male.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">' : (req.gender === 'girl') ? '<img src="https://www.ap9ap.com/default_images/avatar/default_female.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">' : getInitials(req.name))}
          </div>
          <span class="status-dot ${req.status || 'online'}" style="width:9px;height:9px;border:1.5px solid #fff;"></span>
        </div>
        <div class="hdr-ddm-row-info">
          <div class="hdr-ddm-row-top">
            <span class="hdr-ddm-row-name" style="${req.nameFont ? getFontStyle(req.nameFont) : ''}">${escapeHtml(req.name)}</span>
          </div>
          <div class="hdr-ddm-row-msg">${escapeHtml(req.role || 'عضو')}</div>
        </div>
        <div style="display:flex;gap:4px;flex-shrink:0;">
          <button class="hdr-ddm-accept-btn" onclick="acceptFriendRequest('${req.id}')" title="قبول"><i class="fas fa-check"></i></button>
          <button class="hdr-ddm-decline-btn" onclick="declineFriendRequest('${req.id}')" title="رفض"><i class="fas fa-times"></i></button>
        </div>
      </div>`).join('');

    container.innerHTML = `
      <div class="hdr-ddm-head">
        <div class="hdr-ddm-icon"><i class="fas fa-user-clock"></i></div>
        <div class="hdr-ddm-info">
          <div class="hdr-ddm-title">طلبات الصداقة</div>
          <div class="hdr-ddm-sub">${friendRequests.length} طلب معلّق</div>
        </div>
        <span class="hdr-ddm-count">${friendRequests.length}</span>
      </div>
      <div class="hdr-ddm-list">${rowsHtml}</div>
      ${friendRequests.length > 1 ? '<div class="hdr-ddm-footer"><button class="hdr-ddm-clear-btn" onclick="declineAllFromDropdown()"><i class="fas fa-times-circle"></i> رفض جميع الطلبات</button></div>' : ''}`;
  });
}

function showNotificationsDropdown() {
  toggleHeaderDropdown('notif-dropdown-panel', (container) => {
    notifications.forEach(n => n.read = true);
    updateNotifBadge();
    if (notifications.length === 0) {
      container.innerHTML = `
        <div class="hdr-ddm-head">
          <div class="hdr-ddm-icon"><i class="fas fa-bell"></i></div>
          <div class="hdr-ddm-info">
            <div class="hdr-ddm-title">الإشعارات</div>
            <div class="hdr-ddm-sub">لا توجد إشعارات</div>
          </div>
        </div>
        <div class="hdr-ddm-empty">
          <i class="fas fa-bell"></i>
          <p>لا توجد إشعارات حالياً</p>
        </div>`;
      return;
    }
    const notifsHtml = notifications.map(notif => {
      let icon = 'fa-bell', color = '#64748b';
      // إعلان رسمي
      if (notif.isAnnouncement || notif.type === 'announcement') { icon = 'fa-bullhorn'; color = '#f59e0b'; }
      else if (notif.type === 'friend') { icon = 'fa-user-plus'; color = '#22c55e'; }
      else if (notif.type === 'message') { icon = 'fa-envelope'; color = '#3b82f6'; }
      else if (notif.type === 'system' || notif.type === 'info') { icon = 'fa-info-circle'; color = '#f59e0b'; }
      else if (notif.type === 'success') { icon = 'fa-check-circle'; color = '#22c55e'; }
      else if (notif.type === 'error') { icon = 'fa-times-circle'; color = '#ef4444'; }
      else if (notif.type === 'gift') { icon = 'fa-gift'; color = '#f59e0b'; }
      else if (notif.type === 'gold') { icon = 'fa-coins'; color = '#eab308'; }
      else if (notif.type === 'level_up') { icon = 'fa-arrow-up'; color = '#22c55e'; }
      else if (notif.type === 'name_change') { icon = 'fa-user-edit'; color = '#3b82f6'; }
      else if (notif.type === 'mute') { icon = 'fa-microphone-slash'; color = '#ef4444'; }
      else if (notif.type === 'unmute') { icon = 'fa-microphone'; color = '#22c55e'; }
      else if (notif.type === 'like') { icon = 'fa-heart'; color = '#ef4444'; }
      return `
        <div class="hdr-ddm-row" style="cursor:default;gap:12px;align-items:flex-start;">
          <div style="width:40px;height:40px;border-radius:50%;background:${color}18;display:flex;align-items:center;justify-content:center;color:${color};font-size:17px;flex-shrink:0;margin-top:2px;">
            <i class="fas ${icon}"></i>
          </div>
          <div class="hdr-ddm-row-info">
            <div class="hdr-ddm-row-name" style="white-space:normal;">${escapeHtml(notif.title)}</div>
            <div class="hdr-ddm-row-msg" style="white-space:normal;line-height:1.45;margin-top:3px;">${escapeHtml(notif.message)}</div>
            <div style="font-size:10px;color:#94a3b8;margin-top:4px;">${formatTime(notif.time)}</div>
          </div>
        </div>`;
    }).join('');
    container.innerHTML = `
      <div class="hdr-ddm-head">
        <div class="hdr-ddm-icon"><i class="fas fa-bell"></i></div>
        <div class="hdr-ddm-info">
          <div class="hdr-ddm-title">الإشعارات</div>
          <div class="hdr-ddm-sub">${notifications.length} إشعار</div>
        </div>
        <span class="hdr-ddm-count">${notifications.length}</span>
      </div>
      <div class="hdr-ddm-list">${notifsHtml}</div>
      <div class="hdr-ddm-footer">
        <button class="hdr-ddm-clear-btn" onclick="clearNotifsFromDropdown()">
          <i class="fas fa-trash"></i> مسح جميع الإشعارات
        </button>
      </div>`;
  });
}

function deletePrivateConvFromDropdown(userId) {
  privateMessages = privateMessages.filter(c => c.userId !== userId);
  updatePrivateBadge();
  showPrivateDropdown();
}

function clearAllPMFromDropdown() {
  privateMessages = [];
  updatePrivateBadge();
  showPrivateDropdown();
}

function clearNotifsFromDropdown() {
  notifications = [];
  showNotificationsDropdown();
}

function declineAllFromDropdown() {
  friendRequests = [];
  updateFriendRequestsBadge();
  showFriendRequestsDropdown();
}

window.showPrivateDropdown = showPrivateDropdown;
window.showFriendRequestsDropdown = showFriendRequestsDropdown;
window.showNotificationsDropdown = showNotificationsDropdown;
window.deletePrivateConvFromDropdown = deletePrivateConvFromDropdown;
window.clearAllPMFromDropdown = clearAllPMFromDropdown;
window.clearNotifsFromDropdown = clearNotifsFromDropdown;
window.declineAllFromDropdown = declineAllFromDropdown;

// ===== نافذة الحساب المنبثقة الزجاجية =====
function createAccountPopup() {
  if (document.getElementById('account-popup')) return;
  const popup = document.createElement('div');
  popup.id = 'account-popup';
  popup.className = 'account-popup';
  document.body.appendChild(popup);
}

function updateAccountPopup() {
  // لم نعد نستخدم هذه الدالة - النافذة أصبحت showMyAccountPopup
}

// جعل showProfileTab متاحة عالمياً
// دالة حقن أيقونات الغلاف الدوارة في الملف الشخصي
function _injectCoverIcons(coverIconHTML) {
  if (!coverIconHTML) return;
  setTimeout(function() {
    var profileContainer = document.getElementById('profile-container');
    if (!profileContainer) return;
    var coverDiv = profileContainer.firstElementChild;
    if (!coverDiv) return;
    var oldWrap = document.getElementById('profile-cover-icons-wrap');
    if (oldWrap) oldWrap.remove();
    var ic = document.createElement('div');
    ic.id = 'profile-cover-icons-wrap';
    ic.style.cssText = 'position:absolute;inset:0;pointer-events:none;overflow:visible;z-index:10;';
    ic.innerHTML = coverIconHTML;
    if (window.getComputedStyle(coverDiv).position === 'static') coverDiv.style.position = 'relative';
    coverDiv.appendChild(ic);
  }, 100);
}
window._injectCoverIcons = _injectCoverIcons;

// مراقب فتح الملف الشخصي لحقن الأيقونات تلقائياً
(function() {
  var profileModal = document.getElementById('profile_modal');
  if (!profileModal) return;
  var lastDisplay = profileModal.style.display;
  var _obs = new MutationObserver(function() {
    var newDisplay = profileModal.style.display;
    if (newDisplay === 'flex' && lastDisplay !== 'flex') {
      // الملف فُتح - حقن الأيقونات
      if (window._coverIconHTMLToInject) {
        _injectCoverIcons(window._coverIconHTMLToInject);
      }
    }
    lastDisplay = newDisplay;
  });
  _obs.observe(profileModal, { attributes: true, attributeFilter: ['style'] });
})();

window.showMemberProfile = showMemberProfile;
window.editProfileModal = editProfileModal;
window.saveProfile = saveProfile;
window.handleProfileImageUpload = handleProfileImageUpload;

function toggleAccountPopup() {
  const popup = document.getElementById('account-popup');
  if (!popup) return;
  if (popup.classList.contains('open')) {
    closeAccountPopup();
  } else {
    updateAccountPopup();
    popup.classList.add('open');
  }
}
window.toggleAccountPopup = toggleAccountPopup;
window.closeAccountPopup = closeAccountPopup;

// ===== نافذة المحفظة =====
function showWalletPopup() {
  closeAccountPopup();
  const old = document.getElementById('wallet-popup-overlay');
  if (old) { old.remove(); return; }
  const gold = currentUser ? (currentUser.gold || 0) : 0;

  const overlay = document.createElement('div');
  overlay.id = 'wallet-popup-overlay';
  overlay.style.cssText = 'position:fixed;top:62px;right:8px;z-index:99999;pointer-events:auto;';

  const box = document.createElement('div');
  box.style.cssText = [
    'background:#fff',
    'border-radius:16px',
    'box-shadow:0 10px 32px rgba(0,0,0,0.18)',
    'border:1px solid #e9eef4',
    'width:200px',
    'overflow:hidden',
    'transform:translateY(-6px) scale(0.97)',
    'opacity:0',
    'transition:transform 0.22s cubic-bezier(0.4,0,0.2,1),opacity 0.16s ease'
  ].join(';');

  // مثلث صغير
  const triangle = document.createElement('div');
  triangle.style.cssText = 'position:absolute;top:-7px;right:18px;width:13px;height:13px;background:#fff;border-top:1px solid #e9eef4;border-right:1px solid #e9eef4;transform:rotate(-45deg);border-radius:2px;z-index:1;';
  box.appendChild(triangle);

  // المحتوى
  const content = document.createElement('div');
  content.style.cssText = 'padding:20px 16px;text-align:center;';
  content.innerHTML =
    '<div style="font-size:40px;margin-bottom:8px;">💰</div>'
    + '<div style="font-size:32px;font-weight:900;color:#f59e0b;line-height:1;font-family:Cairo,sans-serif;">' + gold.toLocaleString('ar') + '</div>'
    + '<div style="font-size:12px;font-weight:800;color:#92400e;margin-top:4px;">🥇 ذهب</div>'
    + '<div style="margin-top:12px;background:#fef9ee;border:1px solid #fde68a;border-radius:8px;padding:7px 10px;font-size:10px;color:#78350f;line-height:1.6;">💡 1 رسالة = 1 ذهب</div>';
  box.appendChild(content);

  overlay.appendChild(box);
  document.body.appendChild(overlay);

  requestAnimationFrame(function() {
    box.style.transform = 'translateY(0) scale(1)';
    box.style.opacity = '1';
  });

  function handleOutsideWallet(e) {
    var el = document.getElementById('wallet-popup-overlay');
    if (!el) { document.removeEventListener('click', handleOutsideWallet, true); return; }
    if (el.contains(e.target)) return;
    el.remove();
    document.removeEventListener('click', handleOutsideWallet, true);
  }
  setTimeout(function() {
    document.addEventListener('click', handleOutsideWallet, true);
  }, 350);
}
window.showWalletPopup = showWalletPopup;

function showUserLevelModal() {
  closeAccountPopup();
  const old = document.getElementById('level-popup-overlay');
  if (old) { old.remove(); return; }
  if (!currentUser) return;

  const xp = currentUser.xp || 0;
  const level = calculateLevel(xp);
  const color = getLevelCircleColor(level);

  // حساب XP للمستوى الحالي والتالي
  const LEVEL_TABLE = LEVEL_XP_TABLE_EARLY;
  const currentLvlXp = level <= LEVEL_TABLE.length ? (LEVEL_TABLE[level - 1] || 0) : 0;
  const nextLvlXp = level < LEVEL_TABLE.length ? LEVEL_TABLE[level] : (currentLvlXp + 10000000000);
  const xpInLevel = xp - currentLvlXp;
  const xpNeededInLevel = nextLvlXp - currentLvlXp;
  const xpForNext = nextLvlXp - xp;
  const progress = xpNeededInLevel > 0 ? Math.min(100, Math.round((xpInLevel / xpNeededInLevel) * 100)) : 100;

  const LEVEL_TITLES = [
    { min: 1,    max: 5,    title: 'مبتدئ' },
    { min: 6,    max: 10,   title: 'متعلم' },
    { min: 11,   max: 20,   title: 'متقدم' },
    { min: 21,   max: 35,   title: 'محترف' },
    { min: 36,   max: 50,   title: 'خبير' },
    { min: 51,   max: 75,   title: 'نخبة' },
    { min: 76,   max: 100,  title: 'أسطورة' },
    { min: 101,  max: 200,  title: 'ملكي' },
    { min: 201,  max: 500,  title: 'إمبراطوري' },
    { min: 501,  max: 9999, title: 'خرافي' },
  ];
  const titleObj = LEVEL_TITLES.find(function(t) { return level >= t.min && level <= t.max; });
  const title = titleObj ? titleObj.title : 'خرافي';

  const gradient = color.startsWith('linear') ? [color, color] : [color, color];

  const overlay = document.createElement('div');
  overlay.id = 'level-popup-overlay';
  overlay.style.cssText = 'position:fixed;top:62px;right:8px;z-index:99999;pointer-events:auto;';

  const box = document.createElement('div');
  box.style.cssText = [
    'background:#fff',
    'border-radius:16px',
    'box-shadow:0 10px 32px rgba(0,0,0,0.18)',
    'border:1px solid #e9eef4',
    'width:220px',
    'overflow:hidden',
    'transform:translateY(-6px) scale(0.97)',
    'opacity:0',
    'transition:transform 0.22s cubic-bezier(0.4,0,0.2,1),opacity 0.16s ease'
  ].join(';');

  box.innerHTML =
    '<div style="position:absolute;top:-7px;right:18px;width:13px;height:13px;background:' + (color.startsWith('linear') ? '#8b5cf6' : color) + ';border-top:1px solid #e9eef4;border-right:1px solid #e9eef4;transform:rotate(-45deg);border-radius:2px;z-index:1;"></div>'
    + '<div style="background:' + color + ';padding:14px;text-align:center;position:relative;overflow:hidden;">'
    + '<div style="width:56px;height:56px;border-radius:50%;background:rgba(255,255,255,0.2);display:flex;align-items:center;justify-content:center;margin:0 auto 6px;box-shadow:0 4px 12px rgba(0,0,0,0.25);">'
    + '<span style="font-size:22px;font-weight:900;color:white;font-family:Cairo,sans-serif;">' + level + '</span>'
    + '</div>'
    + '<div style="font-size:13px;font-weight:800;color:white;margin-bottom:2px;">' + title + '</div>'
    + '<div style="font-size:10px;color:rgba(255,255,255,0.75);">المستوى الحالي</div>'
    + '</div>'
    + '<div style="padding:12px 14px;">'
    + '<div style="display:flex;justify-content:space-between;font-size:10px;font-weight:700;color:#64748b;margin-bottom:5px;"><span>التقدم نحو المستوى ' + (level+1) + '</span><span>' + progress + '%</span></div>'
    + '<div style="background:#e2e8f0;border-radius:20px;height:6px;overflow:hidden;margin-bottom:10px;">'
    + '<div style="height:100%;border-radius:20px;background:' + color + ';width:' + progress + '%;transition:width 0.5s ease;"></div>'
    + '</div>'
    + '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;margin-bottom:8px;">'
    + '<div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:8px;text-align:center;">'
    + '<div style="font-size:9px;color:#94a3b8;font-weight:700;margin-bottom:2px;">نقاط XP</div>'
    + '<div style="font-size:15px;font-weight:900;color:#2563eb;">' + xp.toLocaleString('ar') + '</div>'
    + '</div>'
    + '<div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:10px;padding:8px;text-align:center;">'
    + '<div style="font-size:9px;color:#94a3b8;font-weight:700;margin-bottom:2px;">المستوى التالي</div>'
    + '<div style="font-size:15px;font-weight:900;color:#f59e0b;">' + (level + 1) + '</div>'
    + '</div>'
    + '</div>'
    + '<div style="background:linear-gradient(135deg,#fffbeb,#fef3c7);border:1px solid #fde68a;border-radius:10px;padding:9px 11px;text-align:center;margin-bottom:8px;">'
    + '<div style="font-size:9px;color:#92400e;font-weight:700;margin-bottom:3px;">تحتاج للمستوى التالي</div>'
    + '<div style="font-size:18px;font-weight:900;color:#d97706;">' + xpForNext.toLocaleString('ar') + ' <span style="font-size:11px;color:#92400e;">XP</span></div>'
    + '<div style="font-size:9px;color:#b45309;margin-top:2px;">' + xpInLevel.toLocaleString('ar') + ' / ' + xpNeededInLevel.toLocaleString('ar') + ' نقطة في هذا المستوى</div>'
    + '</div>'
    + '<div style="background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;padding:7px 10px;font-size:9px;color:#64748b;text-align:center;line-height:1.6;">💡 1 رسالة = 1 XP • 10 دقائق = 2 XP</div>'
    + '</div>';

  overlay.appendChild(box);
  document.body.appendChild(overlay);

  requestAnimationFrame(function() {
    box.style.transform = 'translateY(0) scale(1)';
    box.style.opacity = '1';
  });

  function handleOutsideLevel(e) {
    var el = document.getElementById('level-popup-overlay');
    if (!el) { document.removeEventListener('click', handleOutsideLevel, true); return; }
    if (el.contains(e.target)) return;
    el.remove();
    document.removeEventListener('click', handleOutsideLevel, true);
  }
  setTimeout(function() {
    document.addEventListener('click', handleOutsideLevel, true);
  }, 350);
}
window.showUserLevelModal = showUserLevelModal;

// ===== فتح ملفي الشخصي مع وضع التعديل =====
function openMyProfile(targetId) {
  if (!currentUser) return;
  // إذا كان هناك targetId - نفتح ملف عضو آخر
  if (targetId && targetId !== currentUser.id) {
    var targetMember = members.find(function(m){ return m.id === targetId; });
    if (targetMember) {
      showMemberProfile(targetMember);
      setTimeout(function() {
        var container = document.getElementById('profile-container');
        if (!container) return;
        container.setAttribute('data-editing', 'true');
        container.setAttribute('data-edit-target', targetId);
        var overlays = container.querySelectorAll('.edit-overlay, .avatar-actions');
        overlays.forEach(function(el) { el.style.opacity = '1'; el.style.pointerEvents = 'auto'; });
        var tabsNormal = document.getElementById('profile-tabs-normal');
        var tabsEdit = document.getElementById('profile-tabs-edit');
        if (tabsNormal && tabsEdit) { tabsNormal.style.display = 'none'; tabsEdit.style.display = 'flex'; }
        var editBtn = document.getElementById('profile-edit-toggle-btn');
        if (editBtn) { editBtn.innerHTML = '<i class="fas fa-eye"></i>'; }
        switchEditTab('account', targetId);
      }, 120);
    }
    return;
  }
  // الزائر لا تفتح له الإعدادات أبداً
  if (currentUser.role === 'زائر') {
    showNotificationMessage('تنبيه', 'الزوار لا يمكنهم تعديل الإعدادات. سجّل حسابك أولاً!', 'info');
    return;
  }
  showMemberProfile(currentUser);
  // تفعيل وضع التعديل تلقائياً بعد رسم الملف الشخصي
  setTimeout(() => {
    const container = document.getElementById('profile-container');
    if (!container) return;
    const overlays = container.querySelectorAll('.edit-overlay, .avatar-actions');
    container.setAttribute('data-editing', 'true');
    overlays.forEach(el => {
      el.style.opacity = '1';
      el.style.pointerEvents = 'auto';
    });
    // تحويل شريط التبويبات إلى وضع التعديل
    const tabsNormal = document.getElementById('profile-tabs-normal');
    const tabsEdit = document.getElementById('profile-tabs-edit');
    if (tabsNormal && tabsEdit) {
      tabsNormal.style.display = 'none';
      tabsEdit.style.display = 'flex';
    }
    // تغيير أيقونة زر التعديل إلى عين (وضع التعديل نشط)
    const editBtn = document.getElementById('profile-edit-toggle-btn');
    if (editBtn) {
      editBtn.innerHTML = '<i class="fas fa-eye"></i>';
      editBtn.style.background = 'rgba(0,0,0,0.28)';
      editBtn.style.color = 'white';
    }
    // تفعيل تبويب حساب تلقائياً
    switchEditTab('account');
  }, 120);
}
window.openMyProfile = openMyProfile;

// ===== حذف صورة الغلاف =====
function deleteCoverImage() {
  if (!currentUser) return;
  currentUser.coverUrl = null;
  const memberObj = members.find(m => m.id === currentUser.id);
  if (memberObj) memberObj.coverUrl = null;
  saveUserData();
  showNotificationMessage('حذف', 'تم حذف صورة الغلاف 🗑️', 'info');
  // تحديث الغلاف مباشرة في DOM بدون إعادة رسم الملف الشخصي
  const coverEl = document.querySelector('#profile-container > div[style*="height:290px"]');
  if (coverEl) {
    coverEl.style.background = 'linear-gradient(135deg, var(--bg-input) 0%, var(--border) 100%)';
    coverEl.style.backgroundSize = 'cover';
    coverEl.style.backgroundPosition = 'center';
  }
}
window.deleteCoverImage = deleteCoverImage;

// ===== حذف الصورة الشخصية =====
function deleteProfileImage() {
  if (!currentUser) return;
  currentUser.avatarUrl = null;
  const memberObj = members.find(m => m.id === currentUser.id);
  if (memberObj) memberObj.avatarUrl = null;
  if (userAvatarSm) { updateHeaderAvatar(); }
  saveUserData();
  renderMembers();
  showNotificationMessage('حذف', 'تم حذف الصورة الشخصية 🗑️', 'info');
  // تحديث الصورة مباشرة في DOM بدون إعادة رسم الملف الشخصي
  const avatarEl = document.querySelector('#profile-container .member-avatar.avsex');
  if (avatarEl) {
    // إزالة الصورة أولاً
    const img = avatarEl.querySelector('img');
    if (img) img.remove();
    // إزالة أي أيقونات قديمة
    const oldIcons = avatarEl.querySelectorAll('i.fas.fa-male, i.fas.fa-female');
    oldIcons.forEach(function(icon) { icon.remove(); });
    // إزالة أي نصوص قديمة
    Array.from(avatarEl.childNodes).forEach(function(n) {
      if (n.nodeType === Node.TEXT_NODE) n.remove();
    });
    // إضافة الأيقونة الصحيحة حسب الجنس
    var gender = currentUser.gender;
    if (gender === 'boy') {
      var iconEl = document.createElement('img');
      iconEl.src = 'https://www.ap9ap.com/default_images/avatar/default_male.png';
    iconEl.style.cssText = 'width:100%;height:100%;border-radius:50%;object-fit:cover;';
      avatarEl.insertBefore(iconEl, avatarEl.firstChild);
      avatarEl.style.background = '#1d4ed8';
    } else if (gender === 'girl') {
      var iconEl = document.createElement('img');
      iconEl.src = 'https://www.ap9ap.com/default_images/avatar/default_female.png';
    iconEl.style.cssText = 'width:100%;height:100%;border-radius:50%;object-fit:cover;';
      avatarEl.insertBefore(iconEl, avatarEl.firstChild);
      avatarEl.style.background = '#be185d';
    } else {
      // جنس غير محدد - نضع الحرف الأول
      var span = document.createElement('span');
      span.style.cssText = 'position:relative;z-index:2;font-size:46px;';
      span.textContent = getInitials(currentUser.name);
      avatarEl.insertBefore(span, avatarEl.firstChild);
    }
  }
}
window.deleteProfileImage = deleteProfileImage;

// ===== رفع صورة الغلاف =====
function handleCoverUpload(event) {
  const file = event.target.files[0];
  if (!file) return;
  var targetUidCover = event.target.getAttribute('data-target-uid') || (currentUser ? currentUser.id : null);
  var isEditingOtherCover = targetUidCover && currentUser && targetUidCover !== currentUser.id;
  var targetMemberCover = isEditingOtherCover ? members.find(function(m){ return m.id === targetUidCover; }) : null;
  const reader = new FileReader();
  reader.onload = function(e) {
    const dataUrl = e.target.result;
    if (isEditingOtherCover && targetMemberCover) {
      targetMemberCover.coverUrl = dataUrl;
      showNotificationMessage('نجاح', 'تم تغيير غلاف ' + targetMemberCover.name, 'success');
      return;
    }
    currentUser.coverUrl = dataUrl;
    const memberObj = members.find(m => m.id === currentUser.id);
    if (memberObj) memberObj.coverUrl = dataUrl;
    saveUserData();
    showNotificationMessage('نجاح', 'تم تحديث صورة الغلاف', 'success');
    // تحديث الغلاف مباشرة في DOM بدون إعادة رسم الملف الشخصي
    const coverEl = document.querySelector('#profile-container > div[style*="height:290px"]');
    if (coverEl) {
      coverEl.style.background = 'url(' + dataUrl + ')';
      coverEl.style.backgroundSize = 'cover';
      coverEl.style.backgroundPosition = 'center';
    }
  };
  reader.readAsDataURL(file);
}
window.handleCoverUpload = handleCoverUpload;

// ===== حفظ التعديلات من تبويب معلوماتي =====
function saveInlineProfile() {
  const nameInput = document.getElementById('inline-edit-name');
  const genderInputs = document.querySelectorAll('input[name="inline-gender"]');
  if (!nameInput) return;

  const newName = nameInput.value.trim();
  if (!newName) {
    nameInput.style.borderColor = '#ef4444';
    nameInput.focus();
    return;
  }

  let newGender = currentUser.gender;
  genderInputs.forEach(inp => { if (inp.checked) newGender = inp.value; });

  currentUser.name = newName;
  currentUser.gender = newGender;

  const memberObj = members.find(m => m.id === currentUser.id);
  if (memberObj) { memberObj.name = newName; memberObj.gender = newGender; }

  // تحديث الهيدر
  userAvatarSm.innerHTML = '';
  userAvatarSm.removeAttribute('style');
  userAvatarSm.className = 'user-avatar-sm header-avatar';
  if (newGender === 'boy') {
    updateHeaderAvatar(); // boy avatar
  } else if (newGender === 'girl') {
    updateHeaderAvatar(); // girl avatar
  } else {
    userAvatarSm.style.background = currentUser ? currentUser.color : '#2563eb';
    userAvatarSm.innerHTML = '<span style="font-size:18px;color:white;font-weight:700;">' + (currentUser ? getInitials(currentUser.name) : '؟') + '</span>';
  }

  renderMembers();
  saveUserData();

  // تأثير نجاح
  const btn = document.querySelector('button[onclick="saveInlineProfile()"]');
  if (btn) {
    btn.innerHTML = '<i class="fas fa-check"></i> تم الحفظ بنجاح!';
    btn.style.background = 'linear-gradient(135deg,#22c55e,#16a34a)';
    setTimeout(() => {
      btn.innerHTML = '<i class="fas fa-save"></i> حفظ التعديلات';
      btn.style.background = 'linear-gradient(135deg,#2563eb,#1d4ed8)';
    }, 2000);
  }

  showNotificationMessage('نجاح', 'تم تحديث الملف الشخصي بنجاح ✅', 'success');
}
window.saveInlineProfile = saveInlineProfile;

// ===== اختيار الجنس بالكليك =====
function selectGenderCard(val) {
  const map = {
    boy:   { color: '#2563eb', bg: '#eff6ff' },
    girl:  { color: '#db2777', bg: '#fdf2f8' },
    nosex: { color: '#64748b', bg: '#f1f5f9' }
  };
  ['boy','girl','nosex'].forEach(g => {
    const card = document.getElementById('gender-' + g + '-card');
    const input = document.querySelector('input[name="inline-gender"][value="' + g + '"]');
    if (!card) return;
    if (g === val) {
      input.checked = true;
      card.style.borderColor = map[g].color;
      card.style.color       = map[g].color;
      card.style.background  = map[g].bg;
    } else {
      card.style.borderColor = '#e2e8f0';
      card.style.color       = '#64748b';
      card.style.background  = '#f8fafc';
    }
  });
}
window.selectGenderCard = selectGenderCard;

// ===== عرض تبويب ملف شخصي =====
function showProfileTab(tab) {
  // إخفاء جميع المحتويات
  ['info','myinfo','friends','gifts'].forEach(function(t) {
    var c = document.getElementById(t + '-content');
    var b = document.getElementById('tab-' + t);
    if (c) { c.style.display = 'none'; c.style.visibility = 'hidden'; c.style.opacity = '0'; }
    if (b) {
      b.style.color = '#94a3b8';
      b.style.fontWeight = '700';
      b.style.borderBottomColor = 'transparent';
    }
  });

  // إظهار التبويب المختار
  var content = document.getElementById(tab + '-content');
  var btn = document.getElementById('tab-' + tab);
  if (content) { content.style.display = 'block'; content.style.visibility = 'visible'; content.style.opacity = '1'; }
  if (btn) {
    btn.style.color = '#64748b';
    btn.style.fontWeight = '800';
    btn.style.borderBottomColor = '#64748b';
  }

  // جلب بيانات العضو الحالي من الملف الشخصي المفتوح
  function getCurrentProfileMember() {
    var profileContainer = document.getElementById('profile-container');
    if (!profileContainer) return null;
    var coverNameEl = profileContainer.querySelector('[id^="profile-cover-name-"]');
    if (!coverNameEl) return null;
    var memberId = coverNameEl.id.replace('profile-cover-name-', '');
    var m = members.find(function(x) { return x.id === memberId; });
    if (!m && currentUser && currentUser.id === memberId) m = currentUser;
    return m;
  }

    if (tab === 'gifts' && content) {
    var giftMember = getCurrentProfileMember();
    if (giftMember) {
      var priv = giftMember.privacy || {};
      var showGifts = priv.gifts !== undefined ? priv.gifts : true;
      var isMe = giftMember.id === (currentUser && currentUser.id);
      if (!showGifts && !isMe) {
        content.innerHTML = '<div style="text-align:center;padding:30px 10px;color:#94a3b8;"><i class="fas fa-lock" style="font-size:40px;opacity:0.2;display:block;margin-bottom:12px;"></i><p style="font-size:13px;">هذا العضو أخفى قائمة هداياه</p></div>';
      } else {
        // دائماً نعيد بناء محتوى الهدايا عند الضغط على التبويب
        content.innerHTML = buildGiftsTabContent(giftMember);
      }
    }
  }

    if (tab === 'friends' && content) {
    var friendMember = getCurrentProfileMember();
    if (friendMember) {
      var isMe2 = friendMember.id === (currentUser && currentUser.id);
      var priv2 = friendMember.privacy || {};
      var showFriends2 = priv2.friends !== undefined ? priv2.friends : true;
      if (!showFriends2 && !isMe2) {
        content.innerHTML = '<div style="text-align:center;padding:30px 10px;color:#94a3b8;"><i class="fas fa-lock" style="font-size:40px;opacity:0.2;display:block;margin-bottom:12px;"></i><p style="font-size:13px;">هذا العضو أخفى قائمة أصدقائه</p></div>';
      } else {
        var friendsListItems2 = isMe2 ? friends.slice() : friends.filter(function(f) {
          return f.id !== (friendMember && friendMember.id) && f.id !== (currentUser && currentUser.id);
        });
        if (friendsListItems2.length === 0) {
          content.innerHTML = '<div style="color:#94a3b8;font-size:13px;text-align:center;padding:30px 16px;"><i class="fas fa-user-friends" style="font-size:40px;opacity:0.2;display:block;margin-bottom:10px;"></i>لا يوجد أصدقاء</div>';
        } else {
          // حفظ الأصدقاء في متغير عالمي للوصول من onclick
          window._profileFriendsList = friendsListItems2.slice();
          var gridHTML = '<div style="padding:16px;"><div style="display:grid;grid-template-columns:repeat(4,1fr);gap:12px;padding:4px 0;">';
          friendsListItems2.forEach(function(f, fIdx) {
            var statusColor = f.status === 'online' ? '#22c55e' : f.status === 'away' ? '#f59e0b' : '#ef4444';
            var avatarInner = '';
            if (f.avatarUrl) {
              avatarInner = '<img src="' + f.avatarUrl + '" style="width:100%;height:100%;border-radius:50%;object-fit:cover;z-index:1;">';
            } else if (f.gender === 'boy') {
              avatarInner = '<img src="https://www.ap9ap.com/default_images/avatar/default_male.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">';
            } else if (f.gender === 'girl') {
              avatarInner = '<img src="https://www.ap9ap.com/default_images/avatar/default_female.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">';
            } else {
              avatarInner = '<span style="font-size:13px;color:white;font-weight:700;">' + getInitials(f.name) + '</span>';
            }
            gridHTML += '<div onclick="_openFriendProfileFromTab(' + fIdx + ')" onmouseover="this.style.background=\'#f1f5f9\'" onmouseout="this.style.background=\'transparent\'" style="display:flex;flex-direction:column;align-items:center;gap:5px;cursor:pointer;padding:6px 4px;border-radius:12px;transition:background 0.15s;">';
            gridHTML += '<div style="position:relative;flex-shrink:0;">';
            gridHTML += '<div class="member-avatar avsex ' + f.gender + '" style="background:' + f.color + ';width:46px;height:46px;font-size:16px;margin:0;position:relative;">';
            gridHTML += avatarInner;
            gridHTML += buildLevelBadge(f.xp || 0);
            gridHTML += '</div>';
            gridHTML += '<span style="position:absolute;bottom:0;right:0;width:11px;height:11px;border-radius:50%;background:' + statusColor + ';border:2px solid #fff;"></span>';
            gridHTML += '</div>';
            gridHTML += '<div style="font-size:' + getUniformNameSize(f.nameFont, 11) + 'px;font-weight:' + (f.nameFont ? getFontWeight(f.nameFont) : 700) + ';color:#1e293b;text-align:center;width:100%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.35;' + (f.nameFont ? 'font-family:\'' + f.nameFont + '\',Almarai,sans-serif;font-size-adjust:0.58;' : '') + '">' + escapeHtml(f.name) + '</div>';
            gridHTML += '</div>';
          });
          gridHTML += '</div></div>';
          content.innerHTML = gridHTML;
        }
      }
    }
  }
}

// دالة مساعدة: فتح ملف صديق من تبويب الأصدقاء
function _openFriendProfileFromTab(idx) {
  var list = window._profileFriendsList;
  if (!list || !list[idx]) return;
  var f = list[idx];
  if (f.isMe) { showSelfListPopup(); return; }
  var found = members.find(function(m) { return m.id === f.id; });
  if (!found) found = friends.find(function(fr) { return fr.id === f.id; });
  showMemberPopup(found || f);
}
window._openFriendProfileFromTab = _openFriendProfileFromTab;

window.showProfileTab = showProfileTab;
window.calculateLevel = calculateLevel;

// ===== نظام اللايك على الملف الشخصي =====
function toggleLikeMember(memberId) {
  if (!currentUser) return;
  if (memberId === currentUser.id) {
    showChatNotifBanner('fa-heart', '#ef4444', 'إعجابات ملفك', '\u0639\u062f\u062f \u0625\u0639\u062c\u0627\u0628\u0627\u062a\u0643: ' + (currentUser.likes || 0) + ' \u2764\uFE0F');
    return;
  }
  const member = members.find(m => m.id === memberId);
  if (!member) return;

  if (!member.likedBy) member.likedBy = [];
  const idx = member.likedBy.indexOf(currentUser.id);
  const isLiked = idx === -1;

  if (isLiked) {
    member.likedBy.push(currentUser.id);
    member.likes = (member.likes || 0) + 1;
    // إضافة الإعجاب لقائمة الإشعارات مثل باقي الإشعارات
    addNotification({
      type: 'like',
      title: '❤️ إعجاب جديد',
      message: 'أعجبك ملف ' + member.name,
      time: Date.now(),
      read: false
    });
    showChatNotifBanner('fa-heart', '#ef4444', '❤️ إعجاب', 'أعجبك ملف ' + member.name);
  } else {
    member.likedBy.splice(idx, 1);
    member.likes = Math.max(0, (member.likes || 1) - 1);
  }

  // تحديث عدد الإعجابات والأيقونة في الملف الشخصي المفتوح
  const likeCountEl = document.getElementById('like-count-profile-' + memberId);
  if (likeCountEl) likeCountEl.textContent = member.likes || 0;

  // تحديث أيقونة اللايك
  const likeIconEl = document.getElementById('like-icon-' + memberId);
  if (likeIconEl) {
    likeIconEl.src = isLiked
      ? 'https://www.ap9ap.com/default_images/prolike/proliked.svg'
      : 'https://www.ap9ap.com/default_images/prolike/prolike.svg';
    // تأثير النبضة عند الضغط
    likeIconEl.style.transform = 'scale(1.35)';
    setTimeout(function() { likeIconEl.style.transform = 'scale(1)'; }, 200);
  }
}
window.toggleLikeMember = toggleLikeMember;

// ===== إدارة التجاهل =====
function openIgnoreManager() {
  const old = document.getElementById('ignore-manager-overlay');
  if (old) old.remove();

  const overlay = document.createElement('div');
  overlay.id = 'ignore-manager-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.55);padding:16px;';

  const box = document.createElement('div');
  box.style.cssText = 'background:#fff;border-radius:22px;overflow:hidden;width:100%;max-width:420px;box-shadow:0 24px 64px rgba(0,0,0,0.3);max-height:90vh;display:flex;flex-direction:column;';

  // رأس النافذة
  const head = document.createElement('div');
  head.style.cssText = 'background:#ffffff;padding:9px 14px;display:flex;align-items:center;gap:8px;border-bottom:1px solid #f1f5f9;flex-shrink:0;';
  head.innerHTML =
    '<i class="fas fa-ban" style="color:#111827;font-size:15px;flex-shrink:0;"></i>'
    + '<span style="font-size:13px;font-weight:800;color:#111827;flex:1;">الناس</span>'
    + '<button id="ignore-close-btn" style="width:30px;height:30px;border-radius:50%;background:#f1f5f9;border:none;color:#64748b;font-size:13px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all 0.18s;" onmouseover="this.style.background=\'#fee2e2\';this.style.color=\'#ef4444\'" onmouseout="this.style.background=\'#f1f5f9\';this.style.color=\'#64748b\'"><i class="fas fa-times"></i></button>';

  // جسم النافذة
  const body = document.createElement('div');
  body.style.cssText = 'padding:20px;overflow-y:auto;flex:1;';

  if (blockedUsers.length === 0) {
    body.innerHTML =
      '<div style="text-align:center;padding:40px 10px;color:#94a3b8;">'
      + '<i class="fas fa-ban" style="font-size:56px;opacity:0.12;display:block;margin-bottom:16px;"></i>'
      + '<p style="font-size:15px;font-weight:700;color:#64748b;">قائمة التجاهل فارغة</p>'
      + '<p style="font-size:12px;margin-top:8px;">لم تتجاهل أي مستخدم بعد</p>'
      + '</div>';
  } else {
    const countBadge = document.createElement('div');
    countBadge.style.cssText = 'display:flex;align-items:center;justify-content:space-between;margin-bottom:14px;';
    countBadge.innerHTML =
      '<span style="font-size:13px;font-weight:700;color:#64748b;">' + blockedUsers.length + ' مستخدم متجاهل</span>'
      + '<span style="background:#fee2e2;color:#ef4444;font-size:12px;font-weight:800;padding:4px 12px;border-radius:20px;">' + blockedUsers.length + '</span>';
    body.appendChild(countBadge);

    blockedUsers.forEach(function(userId) {
      const member = members.find(function(m) { return m.id === userId; });
      const name = member ? member.name : userId;
      const color = member ? member.color : '#94a3b8';
      const gender = member ? member.gender : 'nosex';

      const row = document.createElement('div');
      row.id = 'ignore-row-' + userId;
      row.style.cssText = 'display:flex;align-items:center;gap:12px;padding:12px 0;border-bottom:1px solid #f1f5f9;';

      // الصورة الشخصية
      const avatarDiv = document.createElement('div');
      avatarDiv.className = 'member-avatar avsex ' + gender;
      avatarDiv.style.cssText = 'background:' + color + ';width:46px;height:46px;font-size:18px;flex-shrink:0;opacity:0.6;';
      if (member && member.avatarUrl) {
        avatarDiv.innerHTML = '<img src="' + member.avatarUrl + '" style="width:100%;height:100%;border-radius:50%;object-fit:cover;z-index:1;">';
      } else if (member && (member.gender === 'boy' || member.gender === 'girl')) {
        // لا نضع حرفاً فوق الصورة الافتراضية للذكر/الأنثى
        avatarDiv.innerHTML = '';
      } else {
        avatarDiv.textContent = getInitials(name);
      }

      // المعلومات
      const info = document.createElement('div');
      info.style.cssText = 'flex:1;min-width:0;';
      info.innerHTML =
        '<div style="font-size:14px;font-weight:800;color:#1e293b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHtml(name) + '</div>'
        + '<div style="font-size:11px;color:#94a3b8;margin-top:2px;">' + (member ? (member.role || 'عضو') : 'مستخدم') + '</div>';

      // زر إلغاء التجاهل (X)
      const unignoreBtn = document.createElement('button');
      unignoreBtn.style.cssText = 'width:36px;height:36px;border-radius:50%;background:#f0fdf4;border:1.5px solid #bbf7d0;color:#16a34a;font-size:15px;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:all 0.2s;';
      unignoreBtn.innerHTML = '<i class="fas fa-times"></i>';
      unignoreBtn.title = 'إلغاء التجاهل';
      unignoreBtn.addEventListener('mouseover', function() {
        this.style.background = '#dcfce7';
        this.style.borderColor = '#86efac';
        this.style.transform = 'scale(1.12)';
      });
      unignoreBtn.addEventListener('mouseout', function() {
        this.style.background = '#f0fdf4';
        this.style.borderColor = '#bbf7d0';
        this.style.transform = 'scale(1)';
      });
      unignoreBtn.addEventListener('click', function() {
        removeFromIgnore(userId);
        // إزالة الصف مباشرة من الواجهة
        const rowEl = document.getElementById('ignore-row-' + userId);
        if (rowEl) {
          rowEl.style.transition = 'all 0.3s';
          rowEl.style.opacity = '0';
          rowEl.style.transform = 'translateX(20px)';
          setTimeout(function() {
            rowEl.remove();
            // إذا أصبحت القائمة فارغة
            if (blockedUsers.length === 0) {
              body.innerHTML =
                '<div style="text-align:center;padding:40px 10px;color:#94a3b8;">'
                + '<i class="fas fa-ban" style="font-size:56px;opacity:0.12;display:block;margin-bottom:16px;"></i>'
                + '<p style="font-size:15px;font-weight:700;color:#64748b;">قائمة التجاهل فارغة</p>'
                + '<p style="font-size:12px;margin-top:8px;">لم تتجاهل أي مستخدم بعد</p>'
                + '</div>';
            } else {
              if (countBadge) {
                countBadge.innerHTML =
                  '<span style="font-size:13px;font-weight:700;color:#64748b;">' + blockedUsers.length + ' مستخدم متجاهل</span>'
                  + '<span style="background:#fee2e2;color:#ef4444;font-size:12px;font-weight:800;padding:4px 12px;border-radius:20px;">' + blockedUsers.length + '</span>';
              }
            }
          }, 300);
        }
      });

      row.appendChild(avatarDiv);
      row.appendChild(info);
      row.appendChild(unignoreBtn);
      body.appendChild(row);
    });
  }

  // إذا كانت القائمة ممتلئة نضيف زر مسح الكل
  if (blockedUsers.length > 1) {
    const footer = document.createElement('div');
    footer.style.cssText = 'padding:14px 20px;border-top:1px solid #f1f5f9;flex-shrink:0;';
    const clearAllBtn = document.createElement('button');
    clearAllBtn.style.cssText = 'width:100%;padding:11px;background:transparent;border:none;border-radius:10px;color:#94a3b8;cursor:pointer;font-family:Almarai,sans-serif;font-size:13px;font-weight:700;display:flex;align-items:center;justify-content:center;gap:8px;transition:all 0.2s;';
    clearAllBtn.innerHTML = '<i class="fas fa-trash"></i> إلغاء تجاهل الجميع';
    clearAllBtn.addEventListener('mouseover', function() { this.style.color = '#ef4444'; this.style.background = '#fff1f2'; });
    clearAllBtn.addEventListener('mouseout', function() { this.style.color = '#94a3b8'; this.style.background = 'transparent'; });
    clearAllBtn.addEventListener('click', function() {
      if (confirm('هل تريد إلغاء تجاهل جميع المستخدمين؟')) {
        blockedUsers = [];
        overlay.remove();
        showNotificationMessage('إلغاء', 'تم إلغاء تجاهل جميع المستخدمين ✅', 'success');
      }
    });
    footer.appendChild(clearAllBtn);
    box.appendChild(head);
    box.appendChild(body);
    box.appendChild(footer);
  } else {
    box.appendChild(head);
    box.appendChild(body);
  }

  overlay.appendChild(box);
  document.body.appendChild(overlay);

  overlay.addEventListener('click', function(e) { if (e.target === overlay) overlay.remove(); });
  document.getElementById('ignore-close-btn').addEventListener('click', function() { overlay.remove(); });
}

function removeFromIgnore(userId) {
  blockedUsers = blockedUsers.filter(function(id) { return id !== userId; });
  showNotificationMessage('إلغاء', 'تم إلغاء التجاهل بنجاح ✅', 'success');
}

window.openIgnoreManager = openIgnoreManager;
window.removeFromIgnore = removeFromIgnore;

// ===== نافذة لون إسم المستخدم =====
function openNameColorModal() {
  const old = document.getElementById('namecolor-custom-overlay');
  if (old) old.remove();
  // لمعة الاسم للملكي والماسي فقط
  if (!canUserDoAction('canGlitter')) {
    showNotificationMessage('تنبيه', 'لمعة الاسم متاحة للأعضاء الملكيين والماسيين فقط 💎', 'info');
    return;
  }

  // إزالة لوحة الخطوط القديمة إن وجدت
  const oldFP = document.getElementById('namecolor-font-panel');
  if (oldFP) oldFP.remove();

  const currentColor = currentUser ? (currentUser.nameColor || currentUser.color || '#2563eb') : '#2563eb';
  const previousColor = currentColor;

  const PRESET_COLORS = [
    '#ef4444','#f97316','#f59e0b','#eab308',
    '#22c55e','#10b981','#06b6d4','#3b82f6',
    '#6366f1','#8b5cf6','#a855f7','#ec4899',
    '#f43f5e','#0ea5e9','#14b8a6','#84cc16',
    '#e11d48','#7c3aed','#0891b2','#059669',
    '#dc2626','#d97706','#16a34a','#1d4ed8',
    '#ffffff','#e2e8f0','#94a3b8','#475569',
    '#1e293b','#0f172a','#000000','#334155'
  ];

  const FONTS = [
    { name: 'Cairo', label: 'عريض رسمي' },
    { name: 'Tajawal', label: 'عريض ناعم' },
    { name: 'Almarai', label: 'واضح قوي' },
    { name: 'Changa', label: 'عريض حديث' },
    { name: 'Noto Naskh Arabic', label: 'نسخ عريض' },
    { name: 'Amiri', label: 'نسخ كلاسيكي' },
    { name: 'Markazi Text', label: 'نسخ فاخر' },
    { name: 'Scheherazade New', label: 'نسخ تراثي' },
    { name: 'Aref Ruqaa', label: 'خط الرقعة' },
    { name: 'Reem Kufi', label: 'كوفي أنيق' },
    { name: 'Kufam', label: 'كوفي عريض' },
    { name: 'Lalezar', label: 'كوفي قوي' },
    { name: 'El Messiri', label: 'أنيق دائري' },
    { name: 'Mada', label: 'هادئ مرتب' },
    { name: 'Harmattan', label: 'واضح بسيط' },
    { name: 'Katibeh', label: 'كتابي' },
    { name: 'Mirza', label: 'تراثي' },
    { name: 'Lateef', label: 'نسخ ناعم' },
    { name: 'Baloo Bhaijaan 2', label: 'مرح عريض' },
    { name: 'Lemonada', label: 'ناعمه مميز' },
  ];

  let selectedColor = currentColor;
  let selectedFont = currentUser ? (currentUser.nameFont || '') : '';
  if (selectedFont && !FONTS.some(function(font) { return font.name === selectedFont; })) {
    selectedFont = '';
  }
  let activeTab = 'color'; // color | font

  const overlay = document.createElement('div');
  overlay.id = 'namecolor-custom-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.55);padding:16px;';

  const box = document.createElement('div');
  box.style.cssText = 'background:#fff;border-radius:18px;overflow:hidden;width:100%;max-width:320px;max-height:calc(100dvh - 96px);box-shadow:0 20px 48px rgba(0,0,0,0.26);display:flex;flex-direction:column;';

  // === رأس النافذة ===
  const head = document.createElement('div');
  head.style.cssText = 'padding:14px 18px 0;';
  head.innerHTML =
    '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">'
    + '<div id="nc-name-preview" style="font-size:20px;font-weight:900;color:' + selectedColor + ';flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;' + (selectedFont ? 'font-family:"' + selectedFont + '",Almarai,sans-serif;' : '') + '">'
    + escapeHtml(currentUser ? currentUser.name : 'اسمك') + '</div>'
    + '<button id="nc-close-btn" style="width:32px;height:32px;border-radius:50%;background:#f1f5f9;border:none;color:#64748b;font-size:14px;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-right:8px;"><i class="fas fa-times"></i></button>'
    + '</div>'
    // شريط التبويبات
    + '<div style="display:flex;gap:4px;background:#f1f5f9;border-radius:12px;padding:4px;margin-bottom:14px;">'
    + '<button id="nc-tab-color" onclick="ncSwitchTab(\'color\')" style="flex:1;padding:8px;background:#fff;border:none;border-radius:9px;font-family:Almarai,sans-serif;font-size:13px;font-weight:800;color:#1e293b;cursor:pointer;box-shadow:0 1px 4px rgba(0,0,0,0.08);transition:all 0.2s;"><i class="fas fa-palette" style="color:#d97706;margin-left:5px;"></i>اللون</button>'
    + '<button id="nc-tab-font" onclick="ncSwitchTab(\'font\')" style="flex:1;padding:8px;background:transparent;border:none;border-radius:9px;font-family:Almarai,sans-serif;font-size:13px;font-weight:700;color:#64748b;cursor:pointer;transition:all 0.2s;"><i class="fas fa-font" style="color:#94a3b8;margin-left:5px;"></i>الخط</button>'
    + '<button id="nc-tab-sparkle" onclick="ncSwitchTab(\'sparkle\')" style="flex:1;padding:8px;background:transparent;border:none;border-radius:9px;font-family:Almarai,sans-serif;font-size:13px;font-weight:700;color:#64748b;cursor:pointer;transition:all 0.2s;"><i class="fas fa-star" style="color:#f59e0b;margin-left:5px;"></i>لمعات</button>'
    + '</div>';

  const bodyScroll = document.createElement('div');
  bodyScroll.style.cssText = 'flex:1 1 auto;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:0 0 6px;';

  // === جسم التبويب: اللون ===
  const colorPanel = document.createElement('div');
  colorPanel.id = 'nc-color-panel';
  colorPanel.style.cssText = 'padding:0 18px 4px;';

  const colorGrid = document.createElement('div');
  colorGrid.style.cssText = 'display:grid;grid-template-columns:repeat(8,1fr);gap:6px;margin-bottom:14px;';

  function buildColorGrid() {
    colorGrid.innerHTML = '';
    PRESET_COLORS.forEach(function(color) {
      const btn = document.createElement('button');
      const isSelected = color.toLowerCase() === selectedColor.toLowerCase();
      btn.style.cssText = 'width:100%;aspect-ratio:1;border-radius:9px;background:' + color + ';border:' + (isSelected ? '3px solid #1e293b' : '2px solid rgba(0,0,0,0.07)') + ';cursor:pointer;transition:transform 0.15s;position:relative;display:flex;align-items:center;justify-content:center;';
      if (isSelected) btn.innerHTML = '<i class="fas fa-check" style="color:' + (color === '#ffffff' || color === '#e2e8f0' ? '#1e293b' : 'white') + ';font-size:10px;"></i>';
      btn.addEventListener('click', function(e) {
        e.stopPropagation();
        selectedColor = color;
        refreshNameColorPreview();
        const hexEl = document.getElementById('nc-hex-val');
        if (hexEl) hexEl.textContent = color.toUpperCase();
        const pickerEl = document.getElementById('nc-picker');
        if (pickerEl && color.length === 7) pickerEl.value = color;
        buildColorGrid();
      });
      colorGrid.appendChild(btn);
    });
  }
  buildColorGrid();

  // منتقي اللون المخصص
  const customRow = document.createElement('div');
  customRow.style.cssText = 'display:flex;align-items:center;gap:10px;margin-bottom:16px;';

  const picker = document.createElement('input');
  picker.type = 'color';
  picker.id = 'nc-picker';
  picker.value = currentColor.startsWith('#') && currentColor.length === 7 ? currentColor : '#2563eb';
  picker.style.cssText = 'width:48px;height:44px;border:none;border-radius:10px;cursor:pointer;padding:2px;background:transparent;flex-shrink:0;';
  picker.addEventListener('input', function(e) {
    e.stopPropagation();
    selectedColor = this.value;
    const nameEl = document.getElementById('nc-name-preview');
    if (nameEl) nameEl.style.color = this.value;
    const hexEl = document.getElementById('nc-hex-val');
    if (hexEl) hexEl.textContent = this.value.toUpperCase();
  });

  const hexBox = document.createElement('div');
  hexBox.style.cssText = 'flex:1;padding:10px 14px;background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:10px;font-size:14px;font-weight:700;color:#1e293b;font-family:monospace;';
  hexBox.id = 'nc-hex-val';
  hexBox.textContent = currentColor.toUpperCase();

  const restoreBtn = document.createElement('button');
  restoreBtn.style.cssText = 'padding:10px 12px;background:#f1f5f9;border:1.5px solid #e2e8f0;border-radius:10px;color:#475569;font-size:12px;cursor:pointer;white-space:nowrap;font-family:Almarai,sans-serif;font-weight:700;flex-shrink:0;';
  restoreBtn.innerHTML = '<i class="fas fa-rotate-left"></i>';
  restoreBtn.title = 'إعادة تعيين اللون والخط للافتراضي';
  restoreBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    // إعادة تعيين كاملة: اللون الافتراضي + الخط الافتراضي + إزالة اللمعة
    var defaultColor = currentUser ? (currentUser.color || '#2563eb') : '#2563eb';
    selectedColor = defaultColor;
    selectedFont = '';
    selectedSparkle = 'none';
    refreshNameColorPreview();
    const hexEl = document.getElementById('nc-hex-val');
    if (hexEl) hexEl.textContent = defaultColor.toUpperCase();
    if (picker && defaultColor && defaultColor.length === 7) picker.value = defaultColor;
    buildColorGrid();
    buildFontGrid();
    buildSparkleGrid();
    // تطبيق فوري على الاسم في الشات
    if (currentUser) {
      currentUser.nameColor = defaultColor;
      currentUser.nameFont = '';
      currentUser.nameFontWeight = 900;
      currentUser.nameSparkle = 'none';
      const memberObj = members.find(function(m) { return m.id === currentUser.id; });
      if (memberObj) {
        memberObj.nameColor = defaultColor;
        memberObj.nameFont = '';
        memberObj.nameFontWeight = 900;
        memberObj.nameSparkle = 'none';
      }
      saveUserData();
      applyFontToAllMessages(currentUser.id, '', defaultColor, 900, 'none');
    }
    showNotificationMessage('تم', 'تم إعادة اللون والخط للافتراضي ✅', 'success');
  });

  customRow.appendChild(picker);
  customRow.appendChild(hexBox);
  customRow.appendChild(restoreBtn);

  colorPanel.appendChild(colorGrid);
  colorPanel.appendChild(customRow);

  // === جسم التبويب: الخط ===
  const fontPanel = document.createElement('div');
  fontPanel.id = 'nc-font-panel';
  fontPanel.style.cssText = 'display:none;padding:0 18px 4px;';

  // شبكة الخطوط
  const fontGrid = document.createElement('div');
  fontGrid.style.cssText = 'display:flex;flex-direction:column;gap:0;padding-bottom:4px;border:1px solid #f1f5f9;border-radius:12px;overflow:hidden;';
  // شريط تمرير
  const scrollStyle = document.createElement('style');
  scrollStyle.textContent = '#nc-font-panel>div::-webkit-scrollbar{width:4px}#nc-font-panel>div::-webkit-scrollbar-track{background:#f1f5f9}#nc-font-panel>div::-webkit-scrollbar-thumb{background:#cbd5e1;border-radius:4px}';
  document.head.appendChild(scrollStyle);
  fontGrid.style.cssText = 'display:flex;flex-direction:column;gap:0;padding-bottom:4px;border:1px solid #f1f5f9;border-radius:12px;overflow:hidden;';

  function buildFontGrid() {
    fontGrid.innerHTML = '';
    var previewName = escapeHtml(getFontPreviewName());

    const defCard = document.createElement('button');
    const defSelected = !selectedFont;
    defCard.style.cssText = 'width:100%;padding:10px 12px;border-radius:0;border:none;border-bottom:1px solid #f1f5f9;background:' + (defSelected ? '#eff6ff' : '#fff') + ';cursor:pointer;text-align:right;transition:background 0.15s;display:flex;align-items:center;gap:10px;';
    defCard.innerHTML = '<span style="font-size:13px;font-weight:900;color:' + (defSelected ? '#1d4ed8' : '#1e293b') + ';font-family:Almarai,sans-serif;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.35;">الماراي</span>'
      + '<span style="font-size:' + getUniformNameSize('', 14) + 'px;color:#475569;font-family:Almarai,sans-serif;font-weight:900;flex-shrink:0;max-width:46%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.35;">' + previewName + '</span>'
      + (defSelected ? '<i class="fas fa-check" style="color:#2563eb;font-size:12px;"></i>' : '');
    defCard.addEventListener('click', function(e) {
      e.stopPropagation();
      selectedFont = '';
      refreshNameColorPreview();
      buildFontGrid();
    });
    fontGrid.appendChild(defCard);

    FONTS.forEach(function(font) {
      const fw = GLOBAL_FONT_WEIGHTS[font.name] || 900;
      const isSelected = selectedFont === font.name;
      const card = document.createElement('button');
      card.style.cssText = 'width:100%;padding:10px 12px;border-radius:0;border:none;border-bottom:1px solid #f1f5f9;background:' + (isSelected ? '#eff6ff' : '#fff') + ';cursor:pointer;text-align:right;transition:background 0.15s;display:flex;align-items:center;gap:10px;';
      card.innerHTML = '<span style="font-size:13px;font-weight:' + fw + ';color:' + (isSelected ? '#1d4ed8' : '#1e293b') + ';font-family:\"' + font.name + '\",Almarai,sans-serif;flex:1;min-width:0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.35;">' + font.label + '</span>'
        + '<span style="font-size:' + getUniformNameSize(font.name, 14) + 'px;color:#475569;font-family:\"' + font.name + '\",Almarai,sans-serif;font-weight:' + fw + ';flex-shrink:0;max-width:46%;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;line-height:1.35;">' + previewName + '</span>'
        + (isSelected ? '<i class="fas fa-check" style="color:#2563eb;font-size:10px;align-self:center;"></i>' : '');
      card.addEventListener('click', function(e) {
        e.stopPropagation();
        selectedFont = font.name;
        refreshNameColorPreview();
        buildFontGrid();
      });
      fontGrid.appendChild(card);
    });
  }
  buildFontGrid();
  fontPanel.appendChild(fontGrid);

  // === جسم التبويب: اللمعات ===
  const sparklePanel = document.createElement('div');
  sparklePanel.id = 'nc-sparkle-panel';
  sparklePanel.style.cssText = 'display:none;padding:0 18px 4px;';

  const sparkleTitle = document.createElement('div');
  sparkleTitle.style.cssText = 'font-size:12px;font-weight:700;color:#64748b;margin-bottom:8px;';
  sparkleTitle.textContent = 'اختر لمعة لاسمك:';
  sparklePanel.appendChild(sparkleTitle);

  let selectedSparkle = currentUser ? (currentUser.nameSparkle || 'none') : 'none';

  function refreshNameColorPreview() {
    var nameEl = document.getElementById('nc-name-preview');
    if (!nameEl) return;
    applySparkleToElement(
      nameEl,
      selectedSparkle || 'none',
      selectedColor,
      selectedFont || '',
      getFontWeight(selectedFont)
    );
    if (!selectedSparkle || selectedSparkle === 'none') {
      nameEl.style.color = selectedColor;
    }
  }

  const sparkleGrid = document.createElement('div');
  sparkleGrid.id = 'nc-sparkle-grid';
  sparkleGrid.style.cssText = 'display:grid;grid-template-columns:repeat(8,minmax(0,1fr));gap:4px;max-height:180px;overflow-y:auto;padding-bottom:4px;';

  function buildSparkleGrid() {
    sparkleGrid.innerHTML = '';
    // بطاقة بدون لمعة
    const noneBtn = document.createElement('button');
    const noneSelected = selectedSparkle === 'none' || !selectedSparkle;
    noneBtn.style.cssText = 'width:100%;aspect-ratio:1;border-radius:10px;background:#111827;border:' + (noneSelected ? '2px solid #111827' : '1px solid #d1d5db') + ';cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:10px;color:#ffffff;transition:all 0.15s;position:relative;overflow:hidden;';
    noneBtn.innerHTML = noneSelected ? '<i class="fas fa-check" style="color:#ffffff;font-size:9px;"></i>' : '<i class="fas fa-times" style="color:rgba(255,255,255,0.72);font-size:9px;"></i>';
    noneBtn.title = 'بدون لمعة';
    noneBtn.addEventListener('click', function(e) {
      e.stopPropagation();
      selectedSparkle = 'none';
      refreshNameColorPreview();
      buildSparkleGrid();
    });
    sparkleGrid.appendChild(noneBtn);

    for (var si = 1; si <= 68; si++) {
      (function(num) {
        var isSelected = String(selectedSparkle) === String(num);
        var btn = document.createElement('button');
        btn.style.cssText = 'width:100%;aspect-ratio:1;border-radius:10px;border:' + (isSelected ? '2px solid #111827' : '1px solid #d1d5db') + ';cursor:pointer;overflow:hidden;padding:0;background:#ffffff;transition:all 0.15s;position:relative;display:flex;align-items:center;justify-content:center;box-shadow:0 1px 4px rgba(15,23,42,0.05);';
        var previewBox = document.createElement('div');
        previewBox.className = 'glitter-' + num;
        previewBox.style.cssText = 'position:absolute;inset:0;border-radius:8px;background-size:200% 200%;';
        btn.appendChild(previewBox);

        var previewShade = document.createElement('div');
        previewShade.style.cssText = 'position:absolute;inset:0;border-radius:8px;background:linear-gradient(180deg,rgba(255,255,255,0.06),rgba(15,23,42,0.06));';
        btn.appendChild(previewShade);

        var previewLabel = document.createElement('span');
        previewLabel.style.cssText = 'position:absolute;left:3px;bottom:3px;font-size:7px;font-weight:900;color:rgba(255,255,255,0.95);text-shadow:0 1px 2px rgba(0,0,0,0.55);line-height:1;z-index:1;';
        previewLabel.textContent = String(num);
        btn.appendChild(previewLabel);
        if (isSelected) {
          var checkDiv = document.createElement('div');
          checkDiv.style.cssText = 'position:absolute;top:3px;right:3px;width:14px;height:14px;border-radius:999px;background:#111827;display:flex;align-items:center;justify-content:center;box-shadow:0 1px 4px rgba(15,23,42,0.22);z-index:2;';
          checkDiv.innerHTML = '<i class="fas fa-check" style="color:#ffffff;font-size:7px;"></i>';
          btn.appendChild(checkDiv);
        }
        btn.title = 'لمعة ' + num;
        btn.addEventListener('click', function(e) {
          e.stopPropagation();
          selectedSparkle = String(num);
          refreshNameColorPreview();
          buildSparkleGrid();
        });
        sparkleGrid.appendChild(btn);
      })(si);
    }
  }
  buildSparkleGrid();
  sparklePanel.appendChild(sparkleGrid);

  // === زر الحفظ ===
  const footer = document.createElement('div');
  footer.style.cssText = 'padding:14px 18px 18px;border-top:1px solid #eef2f7;background:#fff;';

  const saveBtn = document.createElement('button');
  saveBtn.style.cssText = 'width:100%;padding:15px;background:#111827;color:white;border:1px solid #111827;border-radius:14px;font-size:16px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;box-shadow:0 4px 16px rgba(15,23,42,0.22);display:flex;align-items:center;justify-content:center;gap:9px;transition:all 0.2s;';
  saveBtn.innerHTML = '<i class="fas fa-save"></i> حفظ التغييرات';
  saveBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    if (currentUser) {
      currentUser.nameColor = selectedColor;
      currentUser.nameFont = selectedFont || '';
      currentUser.nameFontWeight = getFontWeight(selectedFont) || 900;
      currentUser.nameSparkle = selectedSparkle || 'none';
      const memberObj = members.find(function(m) { return m.id === currentUser.id; });
      if (memberObj) {
        memberObj.nameColor = selectedColor;
        memberObj.nameFont = selectedFont || '';
        memberObj.nameFontWeight = getFontWeight(selectedFont) || 900;
        memberObj.nameSparkle = selectedSparkle || 'none';
      }
      saveUserData();
      applyFontToAllMessages(
        currentUser.id,
        currentUser.nameFont,
        currentUser.nameColor,
        currentUser.nameFontWeight,
        currentUser.nameSparkle
      );
    }
    saveBtn.innerHTML = '<i class="fas fa-check"></i> تم الحفظ!';
    saveBtn.style.background = 'linear-gradient(135deg,#22c55e,#16a34a)';
    showNotificationMessage('نجاح', 'تم تطبيق اللون والخط فوراً على كل رسائلك ✅', 'success');
    setTimeout(function() { overlay.remove(); }, 900);
  });
  footer.appendChild(saveBtn);

  // === تجميع ===
  bodyScroll.appendChild(colorPanel);
  bodyScroll.appendChild(fontPanel);
  bodyScroll.appendChild(sparklePanel);

  box.appendChild(head);
  box.appendChild(bodyScroll);
  box.appendChild(footer);
  overlay.appendChild(box);
  document.body.appendChild(overlay);
  refreshNameColorPreview();

  // دالة تبديل التبويبات - متاحة عالمياً مؤقتاً
  window.ncSwitchTab = function(tab) {
    activeTab = tab;
    var tabColor = document.getElementById('nc-tab-color');
    var tabFont = document.getElementById('nc-tab-font');
    var tabSparkle = document.getElementById('nc-tab-sparkle');
    var panelColor = document.getElementById('nc-color-panel');
    var panelFont = document.getElementById('nc-font-panel');
    var panelSparkle = document.getElementById('nc-sparkle-panel');

    function setTabState(btn, isActive) {
      if (!btn) return;
      btn.style.background = isActive ? '#111827' : '#374151';
      btn.style.border = '1px solid ' + (isActive ? '#111827' : '#374151');
      btn.style.color = '#ffffff';
      btn.style.fontWeight = isActive ? '800' : '700';
      btn.style.boxShadow = isActive ? '0 4px 12px rgba(15,23,42,0.22)' : 'none';
      btn.style.opacity = isActive ? '1' : '0.92';
      var icon = btn.querySelector('i');
      if (icon) {
        icon.style.color = isActive ? '#ffffff' : 'rgba(255,255,255,0.88)';
      }
    }

    [panelColor, panelFont, panelSparkle].forEach(function(panel) {
      if (panel) panel.style.display = 'none';
    });

    setTabState(tabColor, tab === 'color');
    setTabState(tabFont, tab === 'font');
    setTabState(tabSparkle, tab === 'sparkle');

    if (panelColor) panelColor.style.display = tab === 'color' ? 'block' : 'none';
    if (panelFont) panelFont.style.display = tab === 'font' ? 'block' : 'none';
    if (panelSparkle) panelSparkle.style.display = tab === 'sparkle' ? 'block' : 'none';
  };

  window.ncSwitchTab(activeTab);

  // إغلاق
  overlay.addEventListener('click', function(e) {
    if (e.target === overlay) { overlay.remove(); delete window.ncSwitchTab; }
  });
  document.getElementById('nc-close-btn').addEventListener('click', function() {
    overlay.remove();
    delete window.ncSwitchTab;
  });
}
window.openNameColorModal = openNameColorModal;

// ===== نافذة لون خط كتابة الدردشة =====
function openFontColorModal() {
  const old = document.getElementById('fontcolor-custom-overlay');
  if (old) old.remove();

  const currentMsgColor = (currentUser && currentUser.msgColor) ? currentUser.msgColor : '';
  const defaultPreviewColor = currentMsgColor || '#1e293b';
  const previousColor = currentMsgColor;

  const PRESET_COLORS = [
    '#ef4444','#f97316','#f59e0b','#eab308',
    '#22c55e','#10b981','#06b6d4','#3b82f6',
    '#6366f1','#8b5cf6','#a855f7','#ec4899',
    '#f43f5e','#0ea5e9','#14b8a6','#84cc16',
    '#e11d48','#7c3aed','#0891b2','#059669',
    '#dc2626','#d97706','#16a34a','#1d4ed8',
    '#ffffff','#e2e8f0','#94a3b8','#475569',
    '#1e293b','#0f172a','#000000','#334155'
  ];

  const FONTS = [
    { name: 'Cairo', label: 'القاهرة' },
    { name: 'Tajawal', label: 'تجوال' },
    { name: 'Almarai', label: 'الماراي' },
    { name: 'Changa', label: 'چانجا' },
    { name: 'Noto Naskh Arabic', label: 'نسخ عربي' },
    { name: 'Amiri', label: 'أميري' },
    { name: 'Markazi Text', label: 'مركزي' },
    { name: 'Scheherazade New', label: 'شهرزاد' },
    { name: 'Reem Kufi', label: 'ريم كوفي' },
    { name: 'Kufam', label: 'كوفام' },
    { name: 'Lalezar', label: 'لالزار' },
    { name: 'El Messiri', label: 'المسيري' },
    { name: 'Mada', label: 'مدى' },
    { name: 'Harmattan', label: 'هرمتان' },
    { name: 'Katibeh', label: 'كاتبة' },
    { name: 'Mirza', label: 'ميرزا' },
    { name: 'Lateef', label: 'لطيف' },
    { name: 'Baloo Bhaijaan 2', label: 'بالو' },
    { name: 'Lemonada', label: 'ليمونادة' }
  ];

  let selectedColor = currentMsgColor || '#1e293b';
  let selectedFont = currentUser ? (currentUser.msgFont || '') : '';
  if (selectedFont && !FONTS.some(function(font) { return font.name === selectedFont; })) {
    selectedFont = '';
  }
  let activeTab = 'color';

  const overlay = document.createElement('div');
  overlay.id = 'fontcolor-custom-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.55);padding:16px;';

  const box = document.createElement('div');
  box.style.cssText = 'background:#fff;border-radius:22px;overflow:hidden;width:100%;max-width:380px;max-height:calc(100dvh - 40px);box-shadow:0 24px 64px rgba(0,0,0,0.3);display:flex;flex-direction:column;';

  // === رأس النافذة ===
  const head = document.createElement('div');
  head.style.cssText = 'padding:14px 18px 0;';
  head.innerHTML =
    '<div style="display:flex;align-items:center;justify-content:space-between;margin-bottom:12px;">'
    + '<div id="fc-name-preview" style="font-size:20px;font-weight:900;color:' + selectedColor + ';flex:1;min-width:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;' + (selectedFont ? 'font-family:"' + selectedFont + '",Almarai,sans-serif;' : '') + '">'
    + 'شات فخر العرب</div>'
    + '<button id="fc-close-btn" style="width:32px;height:32px;border-radius:50%;background:#f1f5f9;border:none;color:#64748b;font-size:14px;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;margin-right:8px;"><i class="fas fa-times"></i></button>'
    + '</div>'
    + '<div style="display:flex;gap:4px;background:#f1f5f9;border-radius:12px;padding:4px;margin-bottom:14px;">'
    + '<button id="fc-tab-color" onclick="fcSwitchTab(\'color\')" style="flex:1;padding:8px;background:#fff;border:none;border-radius:9px;font-family:Almarai,sans-serif;font-size:13px;font-weight:800;color:#1e293b;cursor:pointer;box-shadow:0 1px 4px rgba(0,0,0,0.08);transition:all 0.2s;"><i class="fas fa-palette" style="color:#db2777;margin-left:5px;"></i>اللون</button>'
    + '<button id="fc-tab-font" onclick="fcSwitchTab(\'font\')" style="flex:1;padding:8px;background:transparent;border:none;border-radius:9px;font-family:Almarai,sans-serif;font-size:13px;font-weight:700;color:#64748b;cursor:pointer;transition:all 0.2s;"><i class="fas fa-font" style="color:#94a3b8;margin-left:5px;"></i>الخط</button>'
    + '</div>';

  const bodyScroll = document.createElement('div');
  bodyScroll.style.cssText = 'flex:1 1 auto;min-height:0;overflow-y:auto;-webkit-overflow-scrolling:touch;padding:0 0 6px;';

  // === لوحة اللون ===
  const colorPanel = document.createElement('div');
  colorPanel.id = 'fc-color-panel';
  colorPanel.style.cssText = 'padding:0 18px 4px;';

  const colorGrid = document.createElement('div');
  colorGrid.style.cssText = 'display:grid;grid-template-columns:repeat(8,1fr);gap:6px;margin-bottom:14px;';

  function buildFCColorGrid() {
    colorGrid.innerHTML = '';
    PRESET_COLORS.forEach(function(color) {
      const btn = document.createElement('button');
      const isSelected = color.toLowerCase() === selectedColor.toLowerCase();
      btn.style.cssText = 'width:100%;aspect-ratio:1;border-radius:9px;background:' + color + ';border:' + (isSelected ? '3px solid #1e293b' : '2px solid rgba(0,0,0,0.07)') + ';cursor:pointer;transition:transform 0.15s;position:relative;display:flex;align-items:center;justify-content:center;';
      if (isSelected) btn.innerHTML = '<i class="fas fa-check" style="color:' + (color === '#ffffff' || color === '#e2e8f0' ? '#1e293b' : 'white') + ';font-size:10px;"></i>';
      btn.addEventListener('click', function(e) {
        e.stopPropagation();
        selectedColor = color;
        const nameEl = document.getElementById('fc-name-preview');
        if (nameEl) nameEl.style.color = color;
        const hexEl = document.getElementById('fc-hex-val');
        if (hexEl) hexEl.textContent = color.toUpperCase();
        const pickerEl = document.getElementById('fc-picker');
        if (pickerEl && color.length === 7) pickerEl.value = color;
        buildFCColorGrid();
      });
      colorGrid.appendChild(btn);
    });
  }
  buildFCColorGrid();

  const customRow = document.createElement('div');
  customRow.style.cssText = 'display:flex;align-items:center;gap:10px;margin-bottom:16px;';

  const picker = document.createElement('input');
  picker.type = 'color';
  picker.id = 'fc-picker';
  picker.value = (currentMsgColor && currentMsgColor.startsWith('#') && currentMsgColor.length === 7) ? currentMsgColor : '#1e293b';
  picker.style.cssText = 'width:48px;height:44px;border:none;border-radius:10px;cursor:pointer;padding:2px;background:transparent;flex-shrink:0;';
  picker.addEventListener('input', function(e) {
    e.stopPropagation();
    selectedColor = this.value;
    const nameEl = document.getElementById('fc-name-preview');
    if (nameEl) nameEl.style.color = this.value;
    const hexEl = document.getElementById('fc-hex-val');
    if (hexEl) hexEl.textContent = this.value.toUpperCase();
  });

  const hexBox = document.createElement('div');
  hexBox.style.cssText = 'flex:1;padding:10px 14px;background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:10px;font-size:14px;font-weight:700;color:#1e293b;font-family:monospace;';
  hexBox.id = 'fc-hex-val';
  hexBox.textContent = (currentMsgColor || '#1e293b').toUpperCase();

  const restoreBtn = document.createElement('button');
  restoreBtn.style.cssText = 'padding:10px 12px;background:#f1f5f9;border:1.5px solid #e2e8f0;border-radius:10px;color:#475569;font-size:12px;cursor:pointer;white-space:nowrap;font-family:Almarai,sans-serif;font-weight:700;flex-shrink:0;';
  restoreBtn.innerHTML = '<i class="fas fa-rotate-left"></i>';
  restoreBtn.title = 'استعادة السابق';
  restoreBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    selectedColor = previousColor;
    const nameEl = document.getElementById('fc-name-preview');
    if (nameEl) nameEl.style.color = previousColor;
    const hexEl = document.getElementById('fc-hex-val');
    if (hexEl) hexEl.textContent = previousColor.toUpperCase();
    if (picker && previousColor && previousColor.length === 7) picker.value = previousColor;
    buildFCColorGrid();
  });

  customRow.appendChild(picker);
  customRow.appendChild(hexBox);
  customRow.appendChild(restoreBtn);
  colorPanel.appendChild(colorGrid);
  colorPanel.appendChild(customRow);

  // === لوحة الخط ===
  const fontPanel = document.createElement('div');
  fontPanel.id = 'fc-font-panel';
  fontPanel.style.cssText = 'display:none;padding:0 18px 4px;';

  const fontGrid = document.createElement('div');
  fontGrid.style.cssText = 'display:flex;flex-direction:column;gap:0;max-height:220px;overflow-y:auto;padding-bottom:4px;';

  function buildFCFontGrid() {
    fontGrid.innerHTML = '';
    const defCard = document.createElement('button');
    const defSelected = !selectedFont;
    defCard.style.cssText = 'width:100%;padding:8px 12px;border-radius:0;border:none;border-bottom:1px solid #f1f5f9;background:' + (defSelected ? '#fdf2f8' : '#fff') + ';cursor:pointer;text-align:right;transition:background 0.15s;display:flex;align-items:center;gap:10px;';
    defCard.innerHTML = '<span style="font-size:13px;font-weight:900;color:' + (defSelected ? '#be185d' : '#1e293b') + ';font-family:Almarai,sans-serif;flex:1;">الماراي (افتراضي)</span><span style="font-size:11px;color:#94a3b8;font-family:Almarai,sans-serif;">أبجد هوز</span>' + (defSelected ? '<i class="fas fa-check" style="color:#db2777;font-size:12px;"></i>' : '');
    defCard.addEventListener('click', function(e) {
      e.stopPropagation();
      selectedFont = '';
      const nameEl = document.getElementById('fc-name-preview');
      if (nameEl) { nameEl.style.fontFamily = 'Almarai,sans-serif'; nameEl.style.fontWeight = '900'; }
      buildFCFontGrid();
    });
    fontGrid.appendChild(defCard);

    FONTS.forEach(function(font) {
      const fw = GLOBAL_FONT_WEIGHTS[font.name] || 400;
      const isSelected = selectedFont === font.name;
      const card = document.createElement('button');
      card.style.cssText = 'width:100%;padding:8px 12px;border-radius:0;border:none;border-bottom:1px solid #f1f5f9;background:' + (isSelected ? '#fdf2f8' : '#fff') + ';cursor:pointer;text-align:right;transition:background 0.15s;display:flex;align-items:center;gap:10px;';
      const labelSpan = document.createElement('span');
      labelSpan.style.cssText = 'font-size:13px;font-weight:' + fw + ';color:' + (isSelected ? '#be185d' : '#1e293b') + ';';
      labelSpan.style.fontFamily = '"' + font.name + '",Almarai,sans-serif';
      labelSpan.textContent = font.label;
      const sampleSpan = document.createElement('span');
      sampleSpan.style.cssText = 'font-size:10px;color:#94a3b8;font-weight:' + fw + ';';
      sampleSpan.style.fontFamily = '"' + font.name + '",Almarai,sans-serif';
      sampleSpan.textContent = font.name.match(/[\u0600-\u06FF]/) ? 'أبجد هوز' : 'رسالة عربية';
      card.appendChild(labelSpan);
      card.appendChild(sampleSpan);
      if (isSelected) {
        const checkI = document.createElement('i');
        checkI.className = 'fas fa-check';
        checkI.style.cssText = 'color:#db2777;font-size:10px;align-self:flex-start;';
        card.appendChild(checkI);
      }
      card.addEventListener('click', function(e) {
        e.stopPropagation();
        selectedFont = font.name;
        const nameEl = document.getElementById('fc-name-preview');
        if (nameEl) {
          nameEl.style.fontFamily = '"' + font.name + '",Almarai,sans-serif';
          nameEl.style.fontWeight = fw;
        }
        buildFCFontGrid();
      });
      fontGrid.appendChild(card);
    });
  }
  buildFCFontGrid();
  fontPanel.appendChild(fontGrid);

  // === زر الحفظ ===
  const footer = document.createElement('div');
  footer.style.cssText = 'padding:14px 18px 18px;border-top:1px solid #eef2f7;background:#fff;';

  const saveBtn = document.createElement('button');
  saveBtn.style.cssText = 'width:100%;padding:15px;background:#111827;color:white;border:1px solid #111827;border-radius:14px;font-size:16px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;box-shadow:0 4px 16px rgba(15,23,42,0.22);display:flex;align-items:center;justify-content:center;gap:9px;transition:all 0.2s;';
  saveBtn.innerHTML = '<i class="fas fa-save"></i> حفظ التغييرات';
  saveBtn.addEventListener('click', function(e) {
    e.stopPropagation();
    if (currentUser) {
      // تأكد من أن اللون المختار ليس فارغاً
      var finalColor = selectedColor || '';
      var finalFont = selectedFont || '';
      // حفظ في currentUser
      currentUser.msgColor = finalColor;
      currentUser.msgFont = finalFont;
      // حفظ في members
      var memberObj = members.find(function(m) { return m.id === currentUser.id; });
      if (memberObj) {
        memberObj.msgColor = finalColor;
        memberObj.msgFont = finalFont;
      }
      // حفظ دائم في التخزين
      saveUserData();
      // لا نطبق على الرسائل القديمة - الإعدادات ستطبق على الرسائل الجديدة فقط
    }
    saveBtn.innerHTML = '<i class="fas fa-check"></i> تم الحفظ!';
    saveBtn.style.background = 'linear-gradient(135deg,#22c55e,#16a34a)';
    showNotificationMessage('نجاح', 'تم حفظ الخط واللون ✅ سيظهران في رسائلك الجديدة', 'success');
    setTimeout(function() { overlay.remove(); delete window.fcSwitchTab; }, 900);
  });
  footer.appendChild(saveBtn);

  // === تجميع ===
  bodyScroll.appendChild(colorPanel);
  bodyScroll.appendChild(fontPanel);

  box.appendChild(head);
  box.appendChild(bodyScroll);
  box.appendChild(footer);
  overlay.appendChild(box);
  document.body.appendChild(overlay);

  window.fcSwitchTab = function(tab) {
    activeTab = tab;
    var tabColor = document.getElementById('fc-tab-color');
    var tabFont  = document.getElementById('fc-tab-font');
    var panelColor = document.getElementById('fc-color-panel');
    var panelFont  = document.getElementById('fc-font-panel');

    function setTabState(btn, isActive) {
      if (!btn) return;
      btn.style.background = isActive ? '#111827' : '#374151';
      btn.style.border = '1px solid ' + (isActive ? '#111827' : '#374151');
      btn.style.fontWeight = isActive ? '800' : '700';
      btn.style.color = '#ffffff';
      btn.style.boxShadow = isActive ? '0 4px 12px rgba(15,23,42,0.22)' : 'none';
      btn.style.opacity = isActive ? '1' : '0.92';
      var icon = btn.querySelector('i');
      if (icon) {
        icon.style.color = isActive ? '#ffffff' : 'rgba(255,255,255,0.88)';
      }
    }

    setTabState(tabColor, tab === 'color');
    setTabState(tabFont, tab === 'font');

    if (panelColor) panelColor.style.display = tab === 'color' ? 'block' : 'none';
    if (panelFont) panelFont.style.display = tab === 'font' ? 'block' : 'none';
  };

  window.fcSwitchTab(activeTab);

  overlay.addEventListener('click', function(e) {
    if (e.target === overlay) { overlay.remove(); delete window.fcSwitchTab; }
  });
  document.getElementById('fc-close-btn').addEventListener('click', function() {
    overlay.remove();
    delete window.fcSwitchTab;
  });
}
window.openFontColorModal = openFontColorModal;

// ===== نافذة إعدادات الأصوات =====
// إعدادات الأصوات (محفوظة في currentUser)
function getSoundSettings() {
  return {
    privateSound:  (currentUser && currentUser.soundPrivate  !== undefined) ? currentUser.soundPrivate  : true,
    chatSound:     (currentUser && currentUser.soundChat     !== undefined) ? currentUser.soundChat     : true,
    mentionSound:  (currentUser && currentUser.soundMention  !== undefined) ? currentUser.soundMention  : true,
    notifSound:   (currentUser && currentUser.soundNotif    !== undefined) ? currentUser.soundNotif    : true,
    muteAll:       (currentUser && currentUser.soundMuteAll  !== undefined) ? currentUser.soundMuteAll  : false
  };
}

function openSoundsModal() {
  const old = document.getElementById('sounds-custom-overlay');
  if (old) old.remove();

  let settings = getSoundSettings();

  const overlay = document.createElement('div');
  overlay.id = 'sounds-custom-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.55);padding:16px;';

  const box = document.createElement('div');
  box.style.cssText = 'background:#fff;border-radius:22px;overflow:hidden;width:100%;max-width:250px;max-height:80vh;overflow-y:auto;box-shadow:0 24px 64px rgba(0,0,0,0.3);';

  // رأس النافذة
  const head = document.createElement('div');
  head.style.cssText = 'background:#ffffff;padding:14px 16px;display:flex;align-items:center;gap:10px;border-bottom:1px solid #f1f5f9;';
  head.innerHTML =
    '<i class="fas fa-microphone" style="color:#111827;font-size:18px;flex-shrink:0;"></i>'
    + '<span style="font-size:15px;font-weight:800;color:#111827;flex:1;">اعدادات الصوت</span>'
    + '<button id="sounds-close-btn" style="width:30px;height:30px;border-radius:50%;background:#f1f5f9;border:none;color:#64748b;font-size:13px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all 0.18s;" onmouseover="this.style.background=\'#fee2e2\';this.style.color=\'#ef4444\'" onmouseout="this.style.background=\'#f1f5f9\';this.style.color=\'#64748b\'"><i class="fas fa-times"></i></button>';

  // جسم النافذة
  const body = document.createElement('div');
  body.style.cssText = 'padding:20px;display:flex;flex-direction:column;gap:0;';

  // بناء عنصر toggle
  function buildToggleItem(iconClass, iconColor, iconBg, title, subtitle, key, isLast) {
    const item = document.createElement('div');
    item.style.cssText = 'display:flex;align-items:center;gap:14px;padding:16px 0;' + (isLast ? '' : 'border-bottom:1px solid #f1f5f9;');

    const textWrap = document.createElement('div');
    textWrap.style.cssText = 'flex:1;min-width:0;';
    textWrap.innerHTML = '<div style="font-size:14px;font-weight:800;color:#1e293b;">' + title + '</div>'
      + '<div style="font-size:11px;color:#94a3b8;margin-top:2px;">' + subtitle + '</div>';

    // Toggle Switch - لون محايد موحد
    const toggleWrap = document.createElement('label');
    toggleWrap.style.cssText = 'position:relative;display:inline-block;width:50px;height:28px;flex-shrink:0;cursor:pointer;';

    const input = document.createElement('input');
    input.type = 'checkbox';
    input.id = 'sound-toggle-' + key;
    input.checked = settings[key];
    input.style.cssText = 'opacity:0;width:0;height:0;position:absolute;';

    const TOGGLE_ON_COLOR = '#374151';
    const TOGGLE_OFF_COLOR = '#cbd5e1';

    const slider = document.createElement('span');
    slider.style.cssText = 'position:absolute;top:0;left:0;right:0;bottom:0;border-radius:28px;transition:background 0.3s;background:' + (settings[key] ? TOGGLE_ON_COLOR : TOGGLE_OFF_COLOR) + ';';

    const knob = document.createElement('span');
    knob.style.cssText = 'position:absolute;top:3px;width:22px;height:22px;border-radius:50%;background:white;box-shadow:0 2px 6px rgba(0,0,0,0.2);transition:transform 0.3s;transform:' + (settings[key] ? 'translateX(22px)' : 'translateX(3px)') + ';';

    slider.appendChild(knob);
    toggleWrap.appendChild(input);
    toggleWrap.appendChild(slider);

    input.addEventListener('change', function() {
      const isOn = this.checked;
      settings[key] = isOn;
      slider.style.background = isOn ? TOGGLE_ON_COLOR : TOGGLE_OFF_COLOR;
      knob.style.transform = isOn ? 'translateX(22px)' : 'translateX(3px)';

      // إذا فُعِّل إيقاف الكل → أوقف الباقي
      if (key === 'muteAll' && isOn) {
        ['privateSound','chatSound','mentionSound','notifSound'].forEach(function(k) {
          settings[k] = false;
          const otherInput = document.getElementById('sound-toggle-' + k);
          const otherSlider = otherInput ? otherInput.nextSibling : null;
          const otherKnob = otherSlider ? otherSlider.firstChild : null;
          if (otherInput) otherInput.checked = false;
          if (otherSlider) otherSlider.style.background = TOGGLE_OFF_COLOR;
          if (otherKnob) otherKnob.style.transform = 'translateX(3px)';
        });
      }
      // إذا فُعِّل أي صوت → الغِ إيقاف الكل
      if (key !== 'muteAll' && isOn) {
        settings['muteAll'] = false;
        const muteInput = document.getElementById('sound-toggle-muteAll');
        const muteSlider = muteInput ? muteInput.nextSibling : null;
        const muteKnob = muteSlider ? muteSlider.firstChild : null;
        if (muteInput) muteInput.checked = false;
        if (muteSlider) muteSlider.style.background = TOGGLE_OFF_COLOR;
        if (muteKnob) muteKnob.style.transform = 'translateX(3px)';
      }

      // ===== حفظ فوري عند تغيير أي مفتاح =====
      if (currentUser) {
        currentUser.soundPrivate = settings.privateSound;
        currentUser.soundChat    = settings.chatSound;
        currentUser.soundMention = settings.mentionSound;
        currentUser.soundNotif   = settings.notifSound;
        currentUser.soundMuteAll = settings.muteAll;
        saveUserData();
      }
    });

    item.appendChild(textWrap);
    item.appendChild(toggleWrap);
    return item;
  }

  body.appendChild(buildToggleItem('fa-envelope', '#3b82f6', '#eff6ff', 'صوت الخاص', 'تنبيه عند وصول رسالة خاصة', 'privateSound', false));
  body.appendChild(buildToggleItem('fa-comments', '#22c55e', '#f0fdf4', 'صوت الدردشة العامة', 'تنبيه عند وصول رسالة في الغرفة', 'chatSound', false));
  body.appendChild(buildToggleItem('fa-bell', '#f59e0b', '#fefce8', 'صوت الإشعارات', 'تنبيه عند وصول إشعار جديد', 'notifSound', false));
  body.appendChild(buildToggleItem('fa-at', '#8b5cf6', '#f5f3ff', 'صوت الضغط على اسمك', 'تنبيه عند ذكر اسمك في الشات', 'mentionSound', false));

  // فاصل قبل إيقاف الكل
  const sep = document.createElement('div');
  sep.style.cssText = 'height:1px;background:linear-gradient(90deg,transparent,#e2e8f0,transparent);margin:8px 0;';
  body.appendChild(sep);

  body.appendChild(buildToggleItem('fa-volume-xmark', '#ef4444', '#fff1f2', 'إيقاف الصوت بالكامل', 'إيقاف جميع الأصوات دفعة واحدة', 'muteAll', true));

  box.appendChild(head);
  box.appendChild(body);
  overlay.appendChild(box);
  document.body.appendChild(overlay);

  overlay.addEventListener('click', function(e) { if (e.target === overlay) overlay.remove(); });
  document.getElementById('sounds-close-btn').addEventListener('click', function() { overlay.remove(); });
}
window.openSoundsModal = openSoundsModal;

// ===== نافذة Preferences =====
function openPreferencesModal() {
  const old = document.getElementById('preferences-overlay');
  if (old) old.remove();

  const overlay = document.createElement('div');
  overlay.id = 'preferences-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.55);padding:16px;';

  const box = document.createElement('div');
  box.style.cssText = 'background:#fff;border-radius:22px;overflow:hidden;width:100%;max-width:420px;box-shadow:0 24px 64px rgba(0,0,0,0.3);max-height:90vh;overflow-y:auto;';

  // رأس النافذة
  const head = document.createElement('div');
  head.style.cssText = 'background:#ffffff;padding:10px 14px 9px;display:flex;align-items:center;gap:10px;border-bottom:1px solid #f1f5f9;position:sticky;top:0;z-index:10;';
  head.innerHTML =
    '<div style="width:32px;height:32px;border-radius:9px;background:#f1f5f9;border:1.5px solid #e2e8f0;display:flex;align-items:center;justify-content:center;flex-shrink:0;">'
    + '<i class="fas fa-user-tie" style="color:#64748b;font-size:15px;"></i>'
    + '</div>'
    + '<div style="flex:1;">'
    + '<div style="font-size:13px;font-weight:800;color:#1e293b;">Preferences</div>'
    + '<div style="font-size:10px;color:#94a3b8;margin-top:1px;">تفضيلات وإعدادات متقدمة</div>'
    + '</div>'
    + '<button id="pref-close-btn" style="width:28px;height:28px;border-radius:50%;background:#f1f5f9;border:1px solid #e2e8f0;color:#64748b;font-size:12px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all 0.18s;" onmouseover="this.style.background=\'#fee2e2\';this.style.color=\'#ef4444\'" onmouseout="this.style.background=\'#f1f5f9\';this.style.color=\'#64748b\'"><i class="fas fa-times"></i></button>';

  // جسم النافذة
  const body = document.createElement('div');
  body.style.cssText = 'padding:16px 18px 22px;display:flex;flex-direction:column;gap:10px;';

  // --- زر طلب الصداقة ---
  const frReqSetting = currentUser ? (currentUser.friendRequestSetting !== false) : true; // true = تشغيل

  const frCard = document.createElement('div');
  frCard.style.cssText = 'border:1.5px solid #e2e8f0;border-radius:14px;overflow:hidden;background:#fff;transition:all 0.2s;';

  const frHeader = document.createElement('div');
  frHeader.style.cssText = 'display:flex;align-items:center;gap:12px;padding:13px 16px;background:#fff;cursor:pointer;transition:background 0.18s;';

  let frEnabled = frReqSetting;

  function buildFrHeader() {
    frHeader.innerHTML =
      '<div style="display:flex;align-items:center;gap:10px;flex:1;min-width:0;">'
      + '<i class="fas fa-user-plus" style="color:#64748b;font-size:15px;flex-shrink:0;"></i>'
      + '<span style="font-size:13px;font-weight:800;color:#1e293b;">طلبات الصداقة</span>'
      + '</div>'
      + '<i class="fas fa-chevron-down" id="pref-fr-chevron" style="color:#cbd5e1;font-size:12px;transition:transform 0.25s;"></i>';
  }
  buildFrHeader();

  const frOptions = document.createElement('div');
  frOptions.id = 'pref-fr-options';
  frOptions.style.cssText = 'display:none;border-top:1px solid #f1f5f9;background:#fff;border-radius:0 0 14px 14px;overflow:hidden;'

  const frOptData = [
    { val: true,  icon: 'fa-eye',        color: '#64748b', bg: '#f8fafc', title: 'إظهار', sub: 'يظهر زر إضافة صديق في ملفك للجميع' },
    { val: false, icon: 'fa-eye-slash',  color: '#94a3b8', bg: '#f1f5f9', title: 'إخفاء', sub: 'يختفي زر الإضافة من ملفك ولا يراه أحد' }
  ];

  frOptData.forEach(function(opt, idx) {
    const isSelected = frEnabled === opt.val;
    const row = document.createElement('div');
    row.id = 'pref-fr-opt-' + opt.val;
    row.style.cssText = 'display:flex;align-items:center;gap:12px;padding:14px 16px;cursor:pointer;transition:all 0.2s;background:' + (isSelected ? '#f1f5f9' : '#fff') + ';' + (idx < frOptData.length - 1 ? 'border-bottom:1px solid #f1f5f9;' : '');
    row.innerHTML =
      '<div style="width:38px;height:38px;border-radius:11px;background:#f1f5f9;border:1.5px solid #e2e8f0;display:flex;align-items:center;justify-content:center;flex-shrink:0;">'
      + '<i class="fas ' + opt.icon + '" style="color:#64748b;font-size:15px;"></i>'
      + '</div>'
      + '<div style="flex:1;min-width:0;">'
      + '<div style="font-size:13px;font-weight:800;color:#1e293b;">' + opt.title + '</div>'
      + '<div style="font-size:11px;color:#94a3b8;margin-top:2px;">' + opt.sub + '</div>'
      + '</div>'
      + '<div id="pref-fr-check-' + opt.val + '" style="width:22px;height:22px;border-radius:50%;border:2px solid ' + (isSelected ? '#64748b' : '#e2e8f0') + ';background:' + (isSelected ? '#64748b' : 'transparent') + ';display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:all 0.2s;">'
      + (isSelected ? '<i class="fas fa-check" style="color:white;font-size:9px;"></i>' : '')
      + '</div>';

    row.addEventListener('mouseenter', function() { if (frEnabled !== opt.val) this.style.background = '#f8fafc'; });
    row.addEventListener('mouseleave', function() { if (frEnabled !== opt.val) this.style.background = '#fff'; });
    row.addEventListener('click', function() {
      frEnabled = opt.val;
      // إلغاء تحديد الكل
      frOptData.forEach(function(o) {
        const r = document.getElementById('pref-fr-opt-' + o.val);
        const c = document.getElementById('pref-fr-check-' + o.val);
        if (r) r.style.background = '#fff';
        if (c) { c.style.border = '2px solid #e2e8f0'; c.style.background = 'transparent'; c.innerHTML = ''; }
      });
      // تحديد الجديد - رمادي موحد
      row.style.background = '#f1f5f9';
      const check = document.getElementById('pref-fr-check-' + opt.val);
      if (check) { check.style.border = '2px solid #64748b'; check.style.background = '#64748b'; check.innerHTML = '<i class="fas fa-check" style="color:white;font-size:9px;"></i>'; }
      // تحديث header
      buildFrHeader();
      // حفظ
      if (currentUser) {
        currentUser.friendRequestSetting = opt.val;
        const memberObj = members.find(function(m) { return m.id === currentUser.id; });
        if (memberObj) memberObj.friendRequestSetting = opt.val;
        saveUserData();
      }
      showNotificationMessage('تم', 'تم ' + (opt.val ? 'تشغيل' : 'إيقاف') + ' طلب الصداقة ✅', 'success');
    });

    frOptions.appendChild(row);
  });

  frHeader.addEventListener('click', function() {
    const isOpen = frOptions.style.display !== 'none';
    frOptions.style.display = isOpen ? 'none' : 'block';
    const chevron = document.getElementById('pref-fr-chevron');
    if (chevron) chevron.style.transform = isOpen ? 'rotate(0deg)' : 'rotate(180deg)';
    frHeader.style.background = isOpen ? '#fff' : '#f8fafc';
    frCard.style.border = isOpen ? '1.5px solid #e2e8f0' : '1.5px solid #cbd5e1';
    frCard.style.boxShadow = isOpen ? '' : '0 4px 14px rgba(0,0,0,0.08)';
  });

  frCard.appendChild(frHeader);
  frCard.appendChild(frOptions);
  body.appendChild(frCard);

  // --- زر دردشة الخاص ---
  const pmSetting = currentUser ? (currentUser.pmSetting || 'on') : 'on';
  let pmEnabled = pmSetting !== 'off';

  const pmCard = document.createElement('div');
  pmCard.style.cssText = 'border:1.5px solid #e2e8f0;border-radius:14px;overflow:hidden;background:#fff;transition:all 0.2s;';

  const pmHeader = document.createElement('div');
  pmHeader.style.cssText = 'display:flex;align-items:center;gap:12px;padding:13px 16px;background:#fff;cursor:pointer;transition:background 0.18s;';

  function buildPmHeader() {
    pmHeader.innerHTML =
      '<div style="display:flex;align-items:center;gap:10px;flex:1;min-width:0;">'
      + '<i class="fas fa-comment-dots" style="color:#64748b;font-size:15px;flex-shrink:0;"></i>'
      + '<span style="font-size:13px;font-weight:800;color:#1e293b;">دردشة الخاص</span>'
      + '</div>'
      + '<i class="fas fa-chevron-down" id="pref-pm-chevron" style="color:#cbd5e1;font-size:12px;transition:transform 0.25s;"></i>';
  }
  buildPmHeader();

  const pmOptions = document.createElement('div');
  pmOptions.id = 'pref-pm-options';
  pmOptions.style.cssText = 'display:none;border-top:1px solid #f1f5f9;background:#fff;border-radius:0 0 14px 14px;overflow:hidden;';

  const pmOptData = [
    { val: true,  icon: 'fa-eye',        color: '#64748b', bg: '#f8fafc', title: 'إظهار', sub: 'الجميع يستطيع إرسال رسالة خاصة إليك' },
    { val: false, icon: 'fa-eye-slash',  color: '#94a3b8', bg: '#f1f5f9', title: 'إخفاء', sub: 'لا أحد يستطيع مراسلتك في الخاص (ماعدا الإدارة)' }
  ];

  pmOptData.forEach(function(opt, idx) {
    var isSelected = pmEnabled === opt.val;
    var row = document.createElement('div');
    row.id = 'pref-pm-opt-' + opt.val;
    row.style.cssText = 'display:flex;align-items:center;gap:12px;padding:14px 16px;cursor:pointer;transition:all 0.2s;background:' + (isSelected ? '#f1f5f9' : '#fff') + ';' + (idx < pmOptData.length - 1 ? 'border-bottom:1px solid #f1f5f9;' : '');
    row.innerHTML =
      '<div style="width:38px;height:38px;border-radius:11px;background:#f1f5f9;border:1.5px solid #e2e8f0;display:flex;align-items:center;justify-content:center;flex-shrink:0;">'
      + '<i class="fas ' + opt.icon + '" style="color:#64748b;font-size:15px;"></i>'
      + '</div>'
      + '<div style="flex:1;min-width:0;">'
      + '<div style="font-size:13px;font-weight:800;color:#1e293b;">' + opt.title + '</div>'
      + '<div style="font-size:11px;color:#94a3b8;margin-top:2px;">' + opt.sub + '</div>'
      + '</div>'
      + '<div id="pref-pm-check-' + opt.val + '" style="width:22px;height:22px;border-radius:50%;border:2px solid ' + (isSelected ? '#64748b' : '#e2e8f0') + ';background:' + (isSelected ? '#64748b' : 'transparent') + ';display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:all 0.2s;">'
      + (isSelected ? '<i class="fas fa-check" style="color:white;font-size:9px;"></i>' : '')
      + '</div>';

    row.addEventListener('mouseenter', function() { if (pmEnabled !== opt.val) this.style.background = '#f8fafc'; });
    row.addEventListener('mouseleave', function() { if (pmEnabled !== opt.val) this.style.background = '#fff'; });
    row.addEventListener('click', function() {
      pmEnabled = opt.val;
      // إلغاء تحديد الكل
      pmOptData.forEach(function(o) {
        var r = document.getElementById('pref-pm-opt-' + o.val);
        var c = document.getElementById('pref-pm-check-' + o.val);
        if (r) r.style.background = '#fff';
        if (c) { c.style.border = '2px solid #e2e8f0'; c.style.background = 'transparent'; c.innerHTML = ''; }
      });
      // تحديد الجديد - رمادي موحد
      row.style.background = '#f1f5f9';
      var check = document.getElementById('pref-pm-check-' + opt.val);
      if (check) { check.style.border = '2px solid #64748b'; check.style.background = '#64748b'; check.innerHTML = '<i class="fas fa-check" style="color:white;font-size:9px;"></i>'; }
      // تحديث header
      buildPmHeader();
      // حفظ
      if (currentUser) {
        currentUser.pmSetting = opt.val ? 'on' : 'off';
        var memberObj = members.find(function(m) { return m.id === currentUser.id; });
        if (memberObj) memberObj.pmSetting = currentUser.pmSetting;
        saveUserData();
      }
      showNotificationMessage('تم', 'تم ' + (opt.val ? 'تشغيل' : 'إيقاف') + ' دردشة الخاص ✅', 'success');
    });

    pmOptions.appendChild(row);
  });

  pmHeader.addEventListener('click', function() {
    var isOpen = pmOptions.style.display !== 'none';
    pmOptions.style.display = isOpen ? 'none' : 'block';
    var chevron = document.getElementById('pref-pm-chevron');
    if (chevron) chevron.style.transform = isOpen ? 'rotate(0deg)' : 'rotate(180deg)';
    pmHeader.style.background = isOpen ? '#fff' : '#f8fafc';
    pmCard.style.border = isOpen ? '1.5px solid #e2e8f0' : '1.5px solid #cbd5e1';
    pmCard.style.boxShadow = isOpen ? '' : '0 4px 14px rgba(0,0,0,0.08)';
  });

  pmCard.appendChild(pmHeader);
  pmCard.appendChild(pmOptions);
  body.appendChild(pmCard);

  // --- زر حجم الخط ---
  const fontSizeSetting = currentUser ? (currentUser.chatFontSize || 14) : 14;

  const fsCard = document.createElement('div');
  fsCard.style.cssText = 'border:1.5px solid #e2e8f0;border-radius:14px;overflow:hidden;background:#fff;transition:all 0.2s;';

  const fsHeader = document.createElement('div');
  fsHeader.style.cssText = 'display:flex;align-items:center;gap:12px;padding:13px 16px;background:#fff;cursor:pointer;transition:background 0.18s;';

  let currentFontSize = fontSizeSetting;

  function buildFsHeader() {
    fsHeader.innerHTML =
      '<div style="display:flex;align-items:center;gap:10px;flex:1;min-width:0;">'
      + '<i class="fas fa-text-height" style="color:#64748b;font-size:15px;flex-shrink:0;"></i>'
      + '<span style="font-size:13px;font-weight:800;color:#1e293b;">حجم خط الاسم</span>'
      + '</div>'
      + '<div id="pref-fs-badge" style="background:#f1f5f9;color:#64748b;font-size:11px;font-weight:800;padding:4px 12px;border-radius:20px;border:1.5px solid #e2e8f0;">'
      + currentFontSize + 'px'
      + '</div>'
      + '<i class="fas fa-chevron-down" id="pref-fs-chevron" style="color:#cbd5e1;font-size:12px;margin-right:4px;transition:transform 0.25s;"></i>';
  }
  buildFsHeader();

  const fsOptions = document.createElement('div');
  fsOptions.id = 'pref-fs-options';
  fsOptions.style.cssText = 'display:none;border-top:1px solid #e0e7ff;padding:18px 18px 20px;background:#fff;';

  // معاينة الاسم
  const fsPreview = document.createElement('div');
  fsPreview.style.cssText = 'background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:12px;padding:16px;margin-bottom:18px;text-align:center;';
  const fsPreviewLabel = document.createElement('div');
  fsPreviewLabel.style.cssText = 'font-size:11px;color:#94a3b8;font-weight:700;margin-bottom:7px;';
  fsPreviewLabel.textContent = 'معاينة الاسم';
  const fsPreviewName = document.createElement('div');
  fsPreviewName.id = 'pref-fs-preview-name';
  fsPreviewName.style.cssText = 'font-weight:900;color:' + (currentUser ? (currentUser.nameColor || currentUser.color || '#2563eb') : '#2563eb') + ';font-size:' + currentFontSize + 'px;transition:font-size 0.2s;';
  if (currentUser && currentUser.nameFont) fsPreviewName.style.fontFamily = '"' + currentUser.nameFont + '",Almarai,sans-serif';
  fsPreviewName.textContent = currentUser ? currentUser.name : 'اسمك';
  fsPreview.appendChild(fsPreviewLabel);
  fsPreview.appendChild(fsPreviewName);

  // الـ Slider
  const sliderWrap = document.createElement('div');
  sliderWrap.style.cssText = 'margin-bottom:16px;';

  const sliderLabels = document.createElement('div');
  sliderLabels.style.cssText = 'display:flex;justify-content:space-between;font-size:11px;color:#94a3b8;font-weight:700;margin-bottom:8px;';
  sliderLabels.innerHTML = '<span>صغير (12px)</span><span>كبير (22px)</span>';

  const slider = document.createElement('input');
  slider.type = 'range';
  slider.min = '12';
  slider.max = '22';
  slider.step = '1';
  slider.value = String(currentFontSize);
  slider.style.cssText = 'width:100%;height:6px;border-radius:6px;accent-color:#7c3aed;cursor:pointer;outline:none;';

  const sliderValue = document.createElement('div');
  sliderValue.style.cssText = 'text-align:center;margin-top:10px;font-size:16px;font-weight:900;color:#7c3aed;';
  sliderValue.id = 'pref-fs-val';
  sliderValue.textContent = currentFontSize + 'px';

  slider.addEventListener('input', function() {
    currentFontSize = parseInt(this.value);
    const previewEl = document.getElementById('pref-fs-preview-name');
    if (previewEl) previewEl.style.fontSize = currentFontSize + 'px';
    const valEl = document.getElementById('pref-fs-val');
    if (valEl) valEl.textContent = currentFontSize + 'px';
    const badge = document.getElementById('pref-fs-badge');
    if (badge) badge.textContent = currentFontSize + 'px';
    // تطبيق فوري على أسماء المستخدم الحالي في الشات
    if (currentUser) {
      document.querySelectorAll('.username[data-author-id="' + currentUser.id + '"]').forEach(function(el) {
        el.style.fontSize = currentFontSize + 'px';
      });
    }
  });

  sliderWrap.appendChild(sliderLabels);
  sliderWrap.appendChild(slider);
  sliderWrap.appendChild(sliderValue);

  // أزرار الأحجام السريعة
  const quickSizes = document.createElement('div');
  quickSizes.style.cssText = 'display:flex;gap:8px;justify-content:center;margin-bottom:18px;';
  [12, 14, 16, 18, 20, 22].forEach(function(size) {
    const btn = document.createElement('button');
    btn.style.cssText = 'flex:1;padding:8px 4px;border-radius:10px;border:1.5px solid ' + (currentFontSize === size ? '#7c3aed' : '#e2e8f0') + ';background:' + (currentFontSize === size ? '#f5f3ff' : '#f8fafc') + ';color:' + (currentFontSize === size ? '#7c3aed' : '#64748b') + ';font-size:12px;font-weight:800;cursor:pointer;transition:all 0.15s;font-family:Almarai,sans-serif;';
    btn.textContent = size;
    btn.id = 'pref-fs-quick-' + size;
    btn.addEventListener('click', function() {
      currentFontSize = size;
      slider.value = String(size);
      const previewEl = document.getElementById('pref-fs-preview-name');
      if (previewEl) previewEl.style.fontSize = size + 'px';
      const valEl = document.getElementById('pref-fs-val');
      if (valEl) valEl.textContent = size + 'px';
      const badge = document.getElementById('pref-fs-badge');
      if (badge) badge.textContent = size + 'px';
      // تحديث أزرار الأحجام السريعة
      [12, 14, 16, 18, 20, 22].forEach(function(s) {
        const b = document.getElementById('pref-fs-quick-' + s);
        if (b) {
          b.style.border = s === size ? '1.5px solid #7c3aed' : '1.5px solid #e2e8f0';
          b.style.background = s === size ? '#f5f3ff' : '#f8fafc';
          b.style.color = s === size ? '#7c3aed' : '#64748b';
        }
      });
      // تطبيق فوري على أسماء المستخدم الحالي في الشات
      if (currentUser) {
        document.querySelectorAll('.username[data-author-id="' + currentUser.id + '"]').forEach(function(el) {
          el.style.fontSize = size + 'px';
        });
      }
    });
    quickSizes.appendChild(btn);
  });

  // زر الحفظ
  const fsSaveBtn = document.createElement('button');
  fsSaveBtn.style.cssText = 'width:100%;padding:13px;background:linear-gradient(135deg,#7c3aed,#6d28d9);color:white;border:none;border-radius:12px;font-size:15px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;box-shadow:0 4px 14px rgba(124,58,237,0.3);display:flex;align-items:center;justify-content:center;gap:8px;transition:all 0.2s;';
  fsSaveBtn.innerHTML = '<i class="fas fa-save"></i> حفظ حجم الخط';
  fsSaveBtn.addEventListener('click', function() {
    if (currentUser) {
      currentUser.chatFontSize = currentFontSize;
      const memberObj = members.find(function(m) { return m.id === currentUser.id; });
      if (memberObj) memberObj.chatFontSize = currentFontSize;
      saveUserData();
      // تطبيق على جميع الأسماء في الشات
      document.querySelectorAll('.username[data-author-id="' + currentUser.id + '"]').forEach(function(el) {
        el.style.fontSize = currentFontSize + 'px';
      });
    }
    fsSaveBtn.innerHTML = '<i class="fas fa-check"></i> تم الحفظ!';
    fsSaveBtn.style.background = 'linear-gradient(135deg,#22c55e,#16a34a)';
    showNotificationMessage('نجاح', 'تم حفظ حجم الخط: ' + currentFontSize + 'px ✅', 'success');
    setTimeout(function() {
      fsSaveBtn.innerHTML = '<i class="fas fa-save"></i> حفظ حجم الخط';
      fsSaveBtn.style.background = 'linear-gradient(135deg,#7c3aed,#6d28d9)';
    }, 2000);
  });

  fsOptions.appendChild(fsPreview);
  fsOptions.appendChild(sliderWrap);
  fsOptions.appendChild(quickSizes);
  fsOptions.appendChild(fsSaveBtn);

  fsHeader.addEventListener('click', function() {
    const isOpen = fsOptions.style.display !== 'none';
    fsOptions.style.display = isOpen ? 'none' : 'block';
    const chevron = document.getElementById('pref-fs-chevron');
    if (chevron) chevron.style.transform = isOpen ? 'rotate(0deg)' : 'rotate(180deg)';
    fsHeader.style.background = isOpen ? '#f8fafc' : '#f1f5f9';
  });

  fsCard.appendChild(fsHeader);
  fsCard.appendChild(fsOptions);
  body.appendChild(fsCard);

  // --- زر حجم خط الدردشة ---
  const msgFontSizeSetting = currentUser ? (currentUser.chatMsgFontSize || 14) : 14;

  const mfsCard = document.createElement('div');
  mfsCard.style.cssText = 'border:1.5px solid #e2e8f0;border-radius:14px;overflow:hidden;background:#fff;transition:all 0.2s;';

  const mfsHeader = document.createElement('div');
  mfsHeader.style.cssText = 'display:flex;align-items:center;gap:12px;padding:13px 16px;background:#fff;cursor:pointer;transition:background 0.18s;';

  let currentMsgFontSize = msgFontSizeSetting;

  function buildMfsHeader() {
    mfsHeader.innerHTML =
      '<div style="display:flex;align-items:center;gap:10px;flex:1;min-width:0;">'
      + '<i class="fas fa-comment-alt" style="color:#64748b;font-size:15px;flex-shrink:0;"></i>'
      + '<span style="font-size:13px;font-weight:800;color:#1e293b;">حجم خط الدردشة</span>'
      + '</div>'
      + '<div id="pref-mfs-badge" style="background:#f1f5f9;color:#64748b;font-size:11px;font-weight:800;padding:4px 12px;border-radius:20px;border:1.5px solid #e2e8f0;">'
      + currentMsgFontSize + 'px'
      + '</div>'
      + '<i class="fas fa-chevron-down" id="pref-mfs-chevron" style="color:#cbd5e1;font-size:12px;margin-right:4px;transition:transform 0.25s;"></i>';
  }
  buildMfsHeader();

  const mfsOptions = document.createElement('div');
  mfsOptions.id = 'pref-mfs-options';
  mfsOptions.style.cssText = 'display:none;border-top:1px solid #f1f5f9;padding:18px 18px 20px;background:#fff;';

  // معاينة نص الرسالة
  const mfsPreview = document.createElement('div');
  mfsPreview.style.cssText = 'background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:12px;padding:16px;margin-bottom:18px;text-align:center;';
  const mfsPreviewLabel = document.createElement('div');
  mfsPreviewLabel.style.cssText = 'font-size:11px;color:#94a3b8;font-weight:700;margin-bottom:7px;';
  mfsPreviewLabel.textContent = 'معاينة نص الرسالة';
  const mfsPreviewText = document.createElement('div');
  mfsPreviewText.id = 'pref-mfs-preview-text';
  mfsPreviewText.style.cssText = 'font-weight:700;color:' + (currentUser && currentUser.msgColor ? currentUser.msgColor : '#1e293b') + ';font-size:' + currentMsgFontSize + 'px;transition:font-size 0.2s;line-height:1.6;';
  if (currentUser && currentUser.msgFont) mfsPreviewText.style.fontFamily = '"' + currentUser.msgFont + '",Almarai,sans-serif';
  mfsPreviewText.textContent = 'أهلاً وسهلاً بكم في شات فخر العرب!';
  mfsPreview.appendChild(mfsPreviewLabel);
  mfsPreview.appendChild(mfsPreviewText);

  // الـ Slider
  const mfsSliderWrap = document.createElement('div');
  mfsSliderWrap.style.cssText = 'margin-bottom:16px;';

  const mfsSliderLabels = document.createElement('div');
  mfsSliderLabels.style.cssText = 'display:flex;justify-content:space-between;font-size:11px;color:#94a3b8;font-weight:700;margin-bottom:8px;';
  mfsSliderLabels.innerHTML = '<span>صغير (12px)</span><span>كبير (22px)</span>';

  const mfsSlider = document.createElement('input');
  mfsSlider.type = 'range';
  mfsSlider.min = '12';
  mfsSlider.max = '22';
  mfsSlider.step = '1';
  mfsSlider.value = String(currentMsgFontSize);
  mfsSlider.style.cssText = 'width:100%;height:6px;border-radius:6px;accent-color:#64748b;cursor:pointer;outline:none;';

  const mfsSliderValue = document.createElement('div');
  mfsSliderValue.style.cssText = 'text-align:center;margin-top:10px;font-size:16px;font-weight:900;color:#64748b;';
  mfsSliderValue.id = 'pref-mfs-val';
  mfsSliderValue.textContent = currentMsgFontSize + 'px';

  mfsSlider.addEventListener('input', function() {
    currentMsgFontSize = parseInt(this.value);
    const previewEl = document.getElementById('pref-mfs-preview-text');
    if (previewEl) previewEl.style.fontSize = currentMsgFontSize + 'px';
    const valEl = document.getElementById('pref-mfs-val');
    if (valEl) valEl.textContent = currentMsgFontSize + 'px';
    const badge = document.getElementById('pref-mfs-badge');
    if (badge) badge.textContent = currentMsgFontSize + 'px';
    // تطبيق فوري على نصوص رسائل المستخدم الحالي في الشات
    if (currentUser) {
      document.querySelectorAll('.msg-wrapper[data-author-id="' + currentUser.id + '"] .msg-text').forEach(function(el) {
        el.style.setProperty('font-size', currentMsgFontSize + 'px', 'important');
      });
    }
  });

  mfsSliderWrap.appendChild(mfsSliderLabels);
  mfsSliderWrap.appendChild(mfsSlider);
  mfsSliderWrap.appendChild(mfsSliderValue);

  // أزرار الأحجام السريعة
  const mfsQuickSizes = document.createElement('div');
  mfsQuickSizes.style.cssText = 'display:flex;gap:8px;justify-content:center;margin-bottom:18px;';
  [12, 14, 16, 18, 20, 22].forEach(function(size) {
    const btn = document.createElement('button');
    btn.style.cssText = 'flex:1;padding:8px 4px;border-radius:10px;border:1.5px solid ' + (currentMsgFontSize === size ? '#64748b' : '#e2e8f0') + ';background:' + (currentMsgFontSize === size ? '#f1f5f9' : '#f8fafc') + ';color:' + (currentMsgFontSize === size ? '#475569' : '#64748b') + ';font-size:12px;font-weight:800;cursor:pointer;transition:all 0.15s;font-family:Almarai,sans-serif;';
    btn.textContent = size;
    btn.id = 'pref-mfs-quick-' + size;
    btn.addEventListener('click', function() {
      currentMsgFontSize = size;
      mfsSlider.value = String(size);
      const previewEl = document.getElementById('pref-mfs-preview-text');
      if (previewEl) previewEl.style.fontSize = size + 'px';
      const valEl = document.getElementById('pref-mfs-val');
      if (valEl) valEl.textContent = size + 'px';
      const badge = document.getElementById('pref-mfs-badge');
      if (badge) badge.textContent = size + 'px';
      [12, 14, 16, 18, 20, 22].forEach(function(s) {
        const b = document.getElementById('pref-mfs-quick-' + s);
        if (b) {
          b.style.border = s === size ? '1.5px solid #64748b' : '1.5px solid #e2e8f0';
          b.style.background = s === size ? '#f1f5f9' : '#f8fafc';
          b.style.color = s === size ? '#475569' : '#64748b';
        }
      });
      if (currentUser) {
        document.querySelectorAll('.msg-wrapper[data-author-id="' + currentUser.id + '"] .msg-text').forEach(function(el) {
          el.style.setProperty('font-size', size + 'px', 'important');
        });
      }
    });
    mfsQuickSizes.appendChild(btn);
  });

  // زر الحفظ
  const mfsSaveBtn = document.createElement('button');
  mfsSaveBtn.style.cssText = 'width:100%;padding:13px;background:linear-gradient(135deg,#475569,#334155);color:white;border:none;border-radius:12px;font-size:15px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;box-shadow:0 4px 14px rgba(51,65,85,0.25);display:flex;align-items:center;justify-content:center;gap:8px;transition:all 0.2s;';
  mfsSaveBtn.innerHTML = '<i class="fas fa-save"></i> حفظ حجم خط الدردشة';
  mfsSaveBtn.addEventListener('click', function() {
    if (currentUser) {
      currentUser.chatMsgFontSize = currentMsgFontSize;
      const memberObj = members.find(function(m) { return m.id === currentUser.id; });
      if (memberObj) memberObj.chatMsgFontSize = currentMsgFontSize;
      saveUserData();
      // تطبيق على جميع نصوص رسائل المستخدم في الشات
      document.querySelectorAll('.msg-wrapper[data-author-id="' + currentUser.id + '"] .msg-text').forEach(function(el) {
        el.style.setProperty('font-size', currentMsgFontSize + 'px', 'important');
      });
    }
    mfsSaveBtn.innerHTML = '<i class="fas fa-check"></i> تم الحفظ!';
    mfsSaveBtn.style.background = 'linear-gradient(135deg,#22c55e,#16a34a)';
    showNotificationMessage('نجاح', 'تم حفظ حجم خط الدردشة: ' + currentMsgFontSize + 'px ✅', 'success');
    setTimeout(function() {
      mfsSaveBtn.innerHTML = '<i class="fas fa-save"></i> حفظ حجم خط الدردشة';
      mfsSaveBtn.style.background = 'linear-gradient(135deg,#475569,#334155)';
    }, 2000);
  });

  mfsOptions.appendChild(mfsPreview);
  mfsOptions.appendChild(mfsSliderWrap);
  mfsOptions.appendChild(mfsQuickSizes);
  mfsOptions.appendChild(mfsSaveBtn);

  mfsHeader.addEventListener('click', function() {
    const isOpen = mfsOptions.style.display !== 'none';
    mfsOptions.style.display = isOpen ? 'none' : 'block';
    const chevron = document.getElementById('pref-mfs-chevron');
    if (chevron) chevron.style.transform = isOpen ? 'rotate(0deg)' : 'rotate(180deg)';
    mfsHeader.style.background = isOpen ? '#f8fafc' : '#f1f5f9';
  });

  mfsCard.appendChild(mfsHeader);
  mfsCard.appendChild(mfsOptions);
  body.appendChild(mfsCard);

  // --- زر الوضع الليلي ---
  const dmCard = document.createElement('div');
  dmCard.style.cssText = 'border:1.5px solid #e0e7ff;border-radius:16px;overflow:hidden;';

  const isDarkMode = !!(currentUser && currentUser.darkMode);

  const dmRow = document.createElement('div');
  dmRow.style.cssText = 'display:flex;align-items:center;gap:12px;padding:14px 16px;background:#f8fafc;';
  dmRow.innerHTML =
    '<div style="width:42px;height:42px;border-radius:12px;background:#f1f5f9;border:1.5px solid #e2e8f0;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:background 0.3s;">'
    + '<i class="fas ' + (isDarkMode ? 'fa-moon' : 'fa-sun') + '" style="color:#64748b;font-size:17px;transition:all 0.3s;"></i>'
    + '</div>'
    + '<div style="flex:1;min-width:0;">'
    + '<div style="font-size:14px;font-weight:800;color:#1e293b;">الوضع الليلي</div>'
    + '<div style="font-size:11px;color:#64748b;margin-top:2px;">تبديل بين الفاتح والداكن في منطقة الشات</div>'
    + '</div>';

  // Toggle Switch
  const dmToggleWrap = document.createElement('label');
  dmToggleWrap.style.cssText = 'position:relative;display:inline-block;width:50px;height:28px;flex-shrink:0;cursor:pointer;';

  const dmInput = document.createElement('input');
  dmInput.type = 'checkbox';
  dmInput.checked = isDarkMode;
  dmInput.style.cssText = 'opacity:0;width:0;height:0;position:absolute;';

  const dmSlider = document.createElement('span');
  dmSlider.style.cssText = 'position:absolute;top:0;left:0;right:0;bottom:0;border-radius:28px;transition:background 0.3s;background:' + (isDarkMode ? '#1d4ed8' : '#cbd5e1') + ';';

  const dmKnob = document.createElement('span');
  dmKnob.style.cssText = 'position:absolute;top:3px;width:22px;height:22px;border-radius:50%;background:white;box-shadow:0 2px 6px rgba(0,0,0,0.2);transition:transform 0.3s;transform:' + (isDarkMode ? 'translateX(22px)' : 'translateX(3px)') + ';';

  dmSlider.appendChild(dmKnob);
  dmToggleWrap.appendChild(dmInput);
  dmToggleWrap.appendChild(dmSlider);
  dmRow.appendChild(dmToggleWrap);

  dmInput.addEventListener('change', function() {
    const on = this.checked;
    dmSlider.style.background = on ? '#1d4ed8' : '#cbd5e1';
    dmKnob.style.transform = on ? 'translateX(22px)' : 'translateX(3px)';

    // تطبيق الوضع الليلي على منطقة الشات فقط
    const chatApp = document.getElementById('chat-app');
    if (chatApp) {
      if (on) chatApp.classList.add('dark-mode');
      else chatApp.classList.remove('dark-mode');
    }

    // تحديث الأيقونة
    const iconEl = dmRow.querySelector('.fas');
    const bgEl   = dmRow.querySelector('div[style*="border-radius:12px"]');
    if (iconEl) { iconEl.className = 'fas ' + (on ? 'fa-moon' : 'fa-sun'); iconEl.style.color = '#64748b'; }
    if (bgEl)   { bgEl.style.background = '#f1f5f9'; }

    // حفظ
    if (currentUser) {
      currentUser.darkMode = on;
      const memberObj = members.find(function(m) { return m.id === currentUser.id; });
      if (memberObj) memberObj.darkMode = on;
      saveUserData();
    }

    showNotificationMessage(
      on ? 'وضع ليلي' : 'وضع نهاري',
      on ? 'تم تفعيل الوضع الليلي 🌙' : 'تم إيقاف الوضع الليلي ☀️',
      'success'
    );
  });

  dmCard.appendChild(dmRow);
  body.appendChild(dmCard);

  box.appendChild(head);
  box.appendChild(body);
  overlay.appendChild(box);
  document.body.appendChild(overlay);

  overlay.addEventListener('click', function(e) { if (e.target === overlay) overlay.remove(); });
  document.getElementById('pref-close-btn').addEventListener('click', function() { overlay.remove(); });
}
window.openPreferencesModal = openPreferencesModal;

// دالة مساعدة: هل يُسمح لهذا المستخدم بإرسال رسالة خاصة؟
function canSendPrivateMessage(targetUserId) {
  const target = members.find(function(m) { return m.id === targetUserId; });
  if (!target) return true;
  const setting = target.pmSetting || 'on';
  if (setting === 'off') return false;
  if (setting === 'friends') {
    // يجب أن يكون المرسل صديقاً للمستقبِل
    // نتحقق من أصدقاء المستخدم الحالي فقط (تجريبي)
    return friends.some(function(f) { return f.id === targetUserId; });
  }
  if (setting === 'members') {
    // الزوار لا يستطيعون (دور الزائر)
    return currentUser && currentUser.role !== 'زائر';
  }
  return true; // on
}
window.canSendPrivateMessage = canSendPrivateMessage;

// ===== نافذة إعدادات الخصوصية =====
function openPrivacyModal() {
  const old = document.getElementById('privacy-overlay');
  if (old) old.remove();

  // الإعدادات الحالية
  const priv = currentUser ? (currentUser.privacy || {}) : {};
  const settings = {
    age:      priv.age      !== undefined ? priv.age      : true,
    gender:   priv.gender   !== undefined ? priv.gender   : true,
    location: priv.location !== undefined ? priv.location : true,
    friends:  priv.friends  !== undefined ? priv.friends  : true,
    gifts:    priv.gifts    !== undefined ? priv.gifts    : true
  };

  const items = [
    { key: 'age',      icon: 'fa-birthday-cake', color: '#ec4899', bg: '#fdf2f8', title: 'العمر',           sub: 'إظهار عمرك في ملفك الشخصي' },
    { key: 'gender',   icon: 'fa-venus-mars',    color: '#3b82f6', bg: '#eff6ff', title: 'الجنس',           sub: 'إظهار جنسك في ملفك الشخصي' },
    { key: 'location', icon: 'fa-map-marker-alt',color: '#10b981', bg: '#f0fdf4', title: 'الموقع الجغرافي', sub: 'إظهار موقعك الجغرافي للآخرين' },
    { key: 'friends',  icon: 'fa-user-friends',  color: '#8b5cf6', bg: '#f5f3ff', title: 'قائمة الأصدقاء', sub: 'إظهار قائمة أصدقائك في ملفك' },
    { key: 'gifts',    icon: 'fa-gift',          color: '#f59e0b', bg: '#fefce8', title: 'قائمة الهدايا',  sub: 'إظهار الهدايا التي استلمتها' }
  ];

  const overlay = document.createElement('div');
  overlay.id = 'privacy-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.55);padding:16px;';

  const box = document.createElement('div');
  box.style.cssText = 'background:#fff;border-radius:22px;overflow:hidden;width:100%;max-width:380px;max-height:calc(100dvh - 32px);display:flex;flex-direction:column;box-shadow:0 24px 64px rgba(0,0,0,0.3);';

  // رأس النافذة - ملون وجميل
  const head = document.createElement('div');
  head.style.cssText = 'background:linear-gradient(135deg,#111827,#1e293b,#0f172a);padding:8px 12px;display:flex;align-items:center;gap:8px;';
  head.innerHTML =
    '<div style="width:32px;height:32px;border-radius:9px;background:rgba(255,255,255,0.12);display:flex;align-items:center;justify-content:center;flex-shrink:0;">'
    + '<i class="fas fa-shield-halved" style="color:white;font-size:16px;"></i>'
    + '</div>'
    + '<div style="flex:1;">'
    + '<div style="font-size:13px;font-weight:800;color:white;">إعدادات الخصوصية</div>'
    + '<div style="font-size:10px;color:rgba(255,255,255,0.65);margin-top:1px;">تحكم بما يراه الآخرون في ملفك</div>'
    + '</div>'
    + '<button id="privacy-close-btn" style="width:28px;height:28px;border-radius:50%;background:rgba(255,255,255,0.12);border:1px solid rgba(255,255,255,0.2);color:rgba(255,255,255,0.8);font-size:12px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all 0.2s;" onmouseover="this.style.background=\'rgba(255,255,255,0.22)\'" onmouseout="this.style.background=\'rgba(255,255,255,0.12)\'"><i class="fas fa-times"></i></button>';

  // قائمة العناصر
  const list = document.createElement('div');
  list.style.cssText = 'padding:10px 14px 6px;display:flex;flex-direction:column;gap:7px;flex:1;overflow-y:auto;';

  items.forEach(function(item, idx) {
    const row = document.createElement('div');
    row.style.cssText = 'display:flex;align-items:center;gap:10px;background:#f8fafc;border:1.5px solid ' + (settings[item.key] ? '#e2e8f0' : '#fecaca') + ';border-radius:12px;padding:9px 12px;transition:all 0.25s;';
    row.id = 'priv-row-' + item.key;

        const iconWrap = document.createElement('div');
    iconWrap.id = 'priv-icon-' + item.key;
    iconWrap.style.cssText = 'width:34px;height:34px;border-radius:9px;background:#f1f5f9;border:1.5px solid #e2e8f0;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:background 0.3s;';
    iconWrap.innerHTML = '<i class="fas ' + item.icon + '" style="color:#64748b;font-size:17px;transition:color 0.3s;"></i>';

    const textWrap = document.createElement('div');
    textWrap.style.cssText = 'flex:1;min-width:0;';

    const titleEl = document.createElement('div');
    titleEl.id = 'priv-title-' + item.key;
    titleEl.style.cssText = 'font-size:13px;font-weight:800;color:' + (settings[item.key] ? '#1e293b' : '#94a3b8') + ';transition:color 0.3s;';
    titleEl.textContent = item.title;

    const subEl = document.createElement('div');
    subEl.style.cssText = 'font-size:10px;color:#94a3b8;margin-top:2px;';
    subEl.textContent = item.sub;

    textWrap.appendChild(titleEl);
    textWrap.appendChild(subEl);

    // حالة القفل - رمادي موحد
    const lockEl = document.createElement('div');
    lockEl.id = 'priv-lock-' + item.key;
    lockEl.style.cssText = 'display:flex;align-items:center;gap:4px;font-size:10px;font-weight:700;color:' + (settings[item.key] ? '#64748b' : '#94a3b8') + ';transition:color 0.3s;flex-shrink:0;';
    lockEl.innerHTML = '<i class="fas ' + (settings[item.key] ? 'fa-lock-open' : 'fa-lock') + '"></i>' + (settings[item.key] ? 'ظاهر' : 'مخفي');

    // Toggle Switch - رمادي موحد للكل
    const TOGGLE_ON  = '#64748b';  // رمادي عند التشغيل
    const TOGGLE_OFF = '#cbd5e1';  // رمادي فاتح عند الإيقاف

    const toggleWrap = document.createElement('label');
    toggleWrap.style.cssText = 'position:relative;display:inline-block;width:50px;height:26px;flex-shrink:0;cursor:pointer;';

    const input = document.createElement('input');
    input.type = 'checkbox';
    input.id = 'priv-toggle-' + item.key;
    input.checked = settings[item.key];
    input.style.cssText = 'opacity:0;width:0;height:0;position:absolute;';

    const slider = document.createElement('span');
    slider.style.cssText = 'position:absolute;top:0;left:0;right:0;bottom:0;border-radius:26px;transition:background 0.3s;background:' + (settings[item.key] ? TOGGLE_ON : TOGGLE_OFF) + ';';

    const knob = document.createElement('span');
    knob.style.cssText = 'position:absolute;top:2px;width:22px;height:22px;border-radius:50%;background:white;box-shadow:0 2px 6px rgba(0,0,0,0.2);transition:transform 0.3s;transform:' + (settings[item.key] ? 'translateX(24px)' : 'translateX(3px)') + ';';

    slider.appendChild(knob);
    toggleWrap.appendChild(input);
    toggleWrap.appendChild(slider);

    // حدث التغيير
    input.addEventListener('change', (function(k, col, bg) {
      return function() {
        const isOn = this.checked;
        settings[k] = isOn;

        // تحديث الـ slider - رمادي موحد
        slider.style.background = isOn ? TOGGLE_ON : TOGGLE_OFF;
        knob.style.transform = isOn ? 'translateX(24px)' : 'translateX(3px)';

        // تحديث الأيقونة - رمادي موحد دائماً
        const iconDiv = document.getElementById('priv-icon-' + k);
        if (iconDiv) {
          iconDiv.style.background = '#f1f5f9';
          iconDiv.style.border = '1.5px solid #e2e8f0';
          const iconI = iconDiv.querySelector('i');
          if (iconI) iconI.style.color = '#64748b';
        }

        // تحديث العنوان
        const titleDiv = document.getElementById('priv-title-' + k);
        if (titleDiv) titleDiv.style.color = isOn ? '#1e293b' : '#94a3b8';

        // تحديث القفل
        const lockDiv = document.getElementById('priv-lock-' + k);
        if (lockDiv) {
          lockDiv.style.color = isOn ? '#64748b' : '#94a3b8';
          lockDiv.innerHTML = '<i class="fas ' + (isOn ? 'fa-lock-open' : 'fa-lock') + '"></i>' + (isOn ? 'ظاهر' : 'مخفي');
        }

        // تحديث حدود الصف
        const rowDiv = document.getElementById('priv-row-' + k);
        if (rowDiv) {
          rowDiv.style.borderColor = isOn ? '#e2e8f0' : '#fecaca';
          rowDiv.style.background = isOn ? '#f8fafc' : '#fff8f8';
        }

        // حفظ الإعداد
        if (currentUser) {
          if (!currentUser.privacy) currentUser.privacy = {};
          currentUser.privacy[k] = isOn;
          const memberObj = members.find(function(m) { return m.id === currentUser.id; });
          if (memberObj) {
            if (!memberObj.privacy) memberObj.privacy = {};
            memberObj.privacy[k] = isOn;
          }
          saveUserData();
        }
      };
    })(item.key, item.color, item.bg));

    row.appendChild(iconWrap);
    row.appendChild(textWrap);
    row.appendChild(lockEl);
    row.appendChild(toggleWrap);
    list.appendChild(row);

    // تطبيق لون الحدود الأولي
    if (!settings[item.key]) {
      row.style.borderColor = '#fecaca';
      row.style.background = '#fff8f8';
    }
  });

  // أزرار إظهار الكل / إخفاء الكل - رمادي نحيف
  const footer = document.createElement('div');
  footer.style.cssText = 'padding:8px 14px 14px;display:flex;gap:10px;flex-shrink:0;border-top:1px solid #f1f5f9;background:#fff;';

  const showAllBtn = document.createElement('button');
  showAllBtn.style.cssText = 'flex:1;padding:11px;background:#f8fafc;color:#475569;border:1.5px solid #e2e8f0;border-radius:12px;font-size:13px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;display:flex;align-items:center;justify-content:center;gap:7px;transition:all 0.2s;';
  showAllBtn.innerHTML = '<i class="fas fa-eye"></i> إظهار الكل';
  showAllBtn.addEventListener('mouseover', function() { this.style.background = '#f1f5f9'; this.style.borderColor = '#94a3b8'; });
  showAllBtn.addEventListener('mouseout', function() { this.style.background = '#f8fafc'; this.style.borderColor = '#e2e8f0'; });
  showAllBtn.addEventListener('click', function() {
    items.forEach(function(item) {
      settings[item.key] = true;
      const input = document.getElementById('priv-toggle-' + item.key);
      if (input) input.checked = true;
      var sliderEl = input ? input.nextElementSibling : null;
      var knobEl   = sliderEl ? sliderEl.firstElementChild : null;
      if (sliderEl) sliderEl.style.background = '#64748b';
      if (knobEl)   knobEl.style.transform = 'translateX(24px)';
      var iconDiv = document.getElementById('priv-icon-' + item.key);
      if (iconDiv) {
        iconDiv.style.background = '#f1f5f9';
        iconDiv.style.border = '1.5px solid #e2e8f0';
        var iconI = iconDiv.querySelector('i');
        if (iconI) iconI.style.color = '#64748b';
      }
      var titleDiv = document.getElementById('priv-title-' + item.key);
      if (titleDiv) titleDiv.style.color = '#1e293b';
      var lockDiv = document.getElementById('priv-lock-' + item.key);
      if (lockDiv) { lockDiv.style.color = '#64748b'; lockDiv.innerHTML = '<i class="fas fa-lock-open"></i>ظاهر'; }
      var rowDiv = document.getElementById('priv-row-' + item.key);
      if (rowDiv) { rowDiv.style.borderColor = '#e2e8f0'; rowDiv.style.background = '#f8fafc'; }
      if (currentUser) {
        if (!currentUser.privacy) currentUser.privacy = {};
        currentUser.privacy[item.key] = true;
        var memberObj = members.find(function(m) { return m.id === currentUser.id; });
        if (memberObj) { if (!memberObj.privacy) memberObj.privacy = {}; memberObj.privacy[item.key] = true; }
      }
    });
    if (currentUser) saveUserData();
    setTimeout(function() { applyPrivacyToOpenProfile(); }, 50);
  });

  const hideAllBtn = document.createElement('button');
  hideAllBtn.style.cssText = 'flex:1;padding:11px;background:#f8fafc;color:#475569;border:1.5px solid #e2e8f0;border-radius:12px;font-size:13px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;display:flex;align-items:center;justify-content:center;gap:7px;transition:all 0.2s;';
  hideAllBtn.innerHTML = '<i class="fas fa-eye-slash"></i> إخفاء الكل';
  hideAllBtn.addEventListener('mouseover', function() { this.style.background = '#f1f5f9'; this.style.borderColor = '#94a3b8'; });
  hideAllBtn.addEventListener('mouseout', function() { this.style.background = '#f8fafc'; this.style.borderColor = '#e2e8f0'; });
  hideAllBtn.addEventListener('click', function() {
    items.forEach(function(item) {
      settings[item.key] = false;
      const input = document.getElementById('priv-toggle-' + item.key);
      if (input) input.checked = false;
      var sliderEl = input ? input.nextElementSibling : null;
      var knobEl   = sliderEl ? sliderEl.firstElementChild : null;
      if (sliderEl) sliderEl.style.background = '#cbd5e1';
      if (knobEl)   knobEl.style.transform = 'translateX(3px)';
      var iconDiv = document.getElementById('priv-icon-' + item.key);
      if (iconDiv) {
        iconDiv.style.background = '#f1f5f9';
        iconDiv.style.border = '1.5px solid #e2e8f0';
        var iconI = iconDiv.querySelector('i');
        if (iconI) iconI.style.color = '#64748b';
      }
      var titleDiv = document.getElementById('priv-title-' + item.key);
      if (titleDiv) titleDiv.style.color = '#94a3b8';
      var lockDiv = document.getElementById('priv-lock-' + item.key);
      if (lockDiv) { lockDiv.style.color = '#94a3b8'; lockDiv.innerHTML = '<i class="fas fa-lock"></i>مخفي'; }
      var rowDiv = document.getElementById('priv-row-' + item.key);
      if (rowDiv) { rowDiv.style.borderColor = '#fecaca'; rowDiv.style.background = '#fff8f8'; }
      if (currentUser) {
        if (!currentUser.privacy) currentUser.privacy = {};
        currentUser.privacy[item.key] = false;
        var memberObj = members.find(function(m) { return m.id === currentUser.id; });
        if (memberObj) { if (!memberObj.privacy) memberObj.privacy = {}; memberObj.privacy[item.key] = false; }
      }
    });
    if (currentUser) saveUserData();
    setTimeout(function() { applyPrivacyToOpenProfile(); }, 50);
  });

  footer.appendChild(showAllBtn);
  footer.appendChild(hideAllBtn);

  box.appendChild(head);
  box.appendChild(list);
  box.appendChild(footer);
  overlay.appendChild(box);
  document.body.appendChild(overlay);

  overlay.addEventListener('click', function(e) { if (e.target === overlay) overlay.remove(); });
  document.getElementById('privacy-close-btn').addEventListener('click', function() { overlay.remove(); });
}
window.openPrivacyModal = openPrivacyModal;

// معالج تغيير الخصوصية: نضيف event listener على جميع toggles الخصوصية
document.addEventListener('change', function(e) {
  var id = e.target.id || '';
  if (id.startsWith('priv-toggle-')) {
    // بعد تغيير أي toggle خصوصية → حدّث الملف الشخصي فوراً
    setTimeout(function() {
      applyPrivacyToOpenProfile();
    }, 50);
  }
});

// ===== دالة تحديث عرض الملف الشخصي فوراً بعد تغيير الخصوصية =====
function applyPrivacyToOpenProfile() {
  var profileModal = document.getElementById('profile_modal');
  if (!profileModal || profileModal.style.display === 'none') return;
  if (!currentUser) return;
  var priv = currentUser.privacy || {};
  var showAge      = priv.age      !== undefined ? priv.age      : true;
  var showGender   = priv.gender   !== undefined ? priv.gender   : true;
  var showFriends  = priv.friends  !== undefined ? priv.friends  : true;
  var showGifts    = priv.gifts    !== undefined ? priv.gifts    : true;

  // عناصر info-content: صفوف العمر والجنس
  // نبحث عنها بالأيقونة داخل info-content
  var infoContent = document.getElementById('info-content');
  if (infoContent) {
    var allRows = infoContent.querySelectorAll('div[style*="border-bottom"]');
    allRows.forEach(function(row) {
      var text = row.textContent || '';
      if (text.includes('العمر') && row.querySelector('.fa-birthday-cake')) {
        row.style.display = showAge ? '' : 'none';
      }
      if (text.includes('الجنس') && row.querySelector('.fa-venus-mars')) {
        row.style.display = showGender ? '' : 'none';
      }
    });
  }

  // تبويب الأصدقاء
  var tabFriends = document.getElementById('tab-friends');
  if (tabFriends) tabFriends.style.display = showFriends ? '' : 'none';
  var friendsContent = document.getElementById('friends-content');
  if (friendsContent) {
    if (!showFriends) {
      friendsContent.style.display = 'none';
    }
  }

  // تبويب الهدايا
  var tabGifts = document.getElementById('tab-gifts');
  if (tabGifts) tabGifts.style.display = showGifts ? '' : 'none';
  var giftsContent = document.getElementById('gifts-content');
  if (giftsContent) {
    if (!showGifts) {
      giftsContent.style.display = 'none';
    }
  }
}
window.applyPrivacyToOpenProfile = applyPrivacyToOpenProfile;

// ===== إرسال صورة في الشات العام =====
function sendImageMessage(dataUrl, fileName) {
  if (!currentUser) return;
  // الزائر لا يرسل صورا
  if (currentUser.role === 'زائر') {
    showNotificationMessage('تنبيه', 'الزوار لا يمكنهم إرسال صور. سجّل حسابك أولاً!', 'info');
    return;
  }
  compressImage(dataUrl, 800, 0.7, function(compressedUrl) {
    const msg = {
      id: 'img_' + Date.now(),
      authorId: currentUser.id,
      author: currentUser.name,
      text: '',
      imageUrl: compressedUrl,
      time: Date.now(),
      isOwn: true,
      isImage: true,
      nameColor: currentUser.nameColor || currentUser.color,
      nameFont: currentUser.nameFont || '',
      nameFontWeight: currentUser.nameFontWeight || 900,
      nameSparkle: currentUser.nameSparkle || 'none',
      msgFont: currentUser.msgFont || '',
      msgColor: currentUser.msgColor || ''
    };
    if (!messages[currentRoom]) messages[currentRoom] = [];
    messages[currentRoom].push(msg);
    appendMessage(msg);
    playSound('send');
    simulateTyping();
  });
}
window.sendImageMessage = sendImageMessage;

// ===== دالة ضغط الصورة =====
function compressImage(dataUrl, maxWidth, quality, callback) {
  var img = new Image();
  img.onload = function() {
    var canvas = document.createElement('canvas');
    var width = img.width;
    var height = img.height;
    if (width > maxWidth) {
      height = Math.round(height * maxWidth / width);
      width = maxWidth;
    }
    canvas.width = width;
    canvas.height = height;
    var ctx = canvas.getContext('2d');
    ctx.drawImage(img, 0, 0, width, height);
    var compressed = canvas.toDataURL('image/jpeg', quality);
    callback(compressed);
  };
  img.onerror = function() { callback(dataUrl); };
  img.src = dataUrl;
}
window.compressImage = compressImage;

// ===== إرسال صورة في الخاص =====
function sendPrivateImageMessage(targetUserId, dataUrl) {
  const conversation = privateMessages.find(c => c.userId === targetUserId);
  if (!conversation) {
    const member = members.find(m => m.id === targetUserId);
    if (!member) return;
    privateMessages.push({
      userId: targetUserId,
      userName: member.name,
      userColor: member.color,
      userGender: member.gender,
      userRole: member.role || 'عضو',
      messages: [],
      unread: 0
    });
  }
  const conv = privateMessages.find(c => c.userId === targetUserId);
  const msg = {
    imageUrl: dataUrl,
    text: '',
    time: Date.now(),
    isOwn: true,
    read: false
  };
  conv.messages.push(msg);
  // تحديث واجهة الخاص إذا كانت مفتوحة
  const container = document.getElementById('pm-messages-' + targetUserId);
  if (container) {
    const emptyEl = container.querySelector('.pm-empty');
    if (emptyEl) emptyEl.remove();
    const msgIndex = conv.messages.length - 1;
    container.insertAdjacentHTML('beforeend', renderPrivateMessage(msg, msgIndex, targetUserId));
    container.scrollTop = container.scrollHeight;
  }
  // تحديث شارة الخاص
  updatePrivateBadge();
  playSound('send');
}
window.sendPrivateImageMessage = sendPrivateImageMessage;

// ===== أدوات الرسائل الخاصة =====
function showPMTools(userId) {
  const old = document.getElementById('pm-tools-overlay');
  if (old) old.remove();

  const overlay = document.createElement('div');
  overlay.id = 'pm-tools-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999;display:flex;align-items:flex-end;justify-content:center;background:rgba(0,0,0,0.35);padding:0;';

  const sheet = document.createElement('div');
  sheet.style.cssText = 'background:#fff;border-radius:22px 22px 0 0;width:100%;max-width:480px;padding:20px 20px 32px;box-shadow:0 -8px 32px rgba(0,0,0,0.15);';

  // شريط السحب
  const handle = document.createElement('div');
  handle.style.cssText = 'width:40px;height:4px;background:#e2e8f0;border-radius:4px;margin:0 auto 18px;';
  sheet.appendChild(handle);

  // العنوان
  const title = document.createElement('div');
  title.style.cssText = 'font-size:15px;font-weight:800;color:#1e293b;margin-bottom:16px;text-align:center;';
  title.textContent = 'أدوات الرسالة الخاصة';
  sheet.appendChild(title);

  // الأدوات
  const grid = document.createElement('div');
  grid.style.cssText = 'display:grid;grid-template-columns:1fr 1fr;gap:12px;';

  const tools = [
    {
      icon: 'fa-image',
      label: 'إرسال صورة',
      bg: 'linear-gradient(135deg,#3b82f6,#1d4ed8)',
      action: function() {
        overlay.remove();
        imageInput.setAttribute('data-pm-target', userId);
        imageInput.click();
      }
    },
    {
      icon: 'fa-gift',
      label: 'إرسال هدية',
      bg: 'linear-gradient(135deg,#f59e0b,#d97706)',
      action: function() {
        overlay.remove();
        showSendGiftModal(userId);
      }
    },
    {
      icon: 'fa-coins',
      label: 'إرسال ذهب',
      bg: 'linear-gradient(135deg,#f7931a,#e8820c)',
      action: function() {
        overlay.remove();
        showSendGoldModal(userId);
      }
    },
    {
      icon: 'fa-smile',
      label: 'إيموجي',
      bg: 'linear-gradient(135deg,#8b5cf6,#7c3aed)',
      action: function() {
        overlay.remove();
        togglePrivateEmoji(userId);
      }
    }
  ];

  tools.forEach(function(tool) {
    const btn = document.createElement('button');
    btn.style.cssText = 'padding:16px;background:' + tool.bg + ';color:white;border:none;border-radius:14px;cursor:pointer;font-family:Almarai,sans-serif;font-size:14px;font-weight:800;display:flex;flex-direction:column;align-items:center;gap:8px;transition:transform 0.2s;box-shadow:0 4px 12px rgba(0,0,0,0.15);';
    btn.innerHTML = '<i class="fas ' + tool.icon + '" style="font-size:22px;"></i>' + tool.label;
    btn.addEventListener('click', tool.action);
    btn.addEventListener('mouseover', function() { this.style.transform = 'scale(1.04)'; });
    btn.addEventListener('mouseout',  function() { this.style.transform = 'scale(1)'; });
    grid.appendChild(btn);
  });

  sheet.appendChild(grid);
  overlay.appendChild(sheet);
  document.body.appendChild(overlay);

  overlay.addEventListener('click', function(e) {
    if (e.target === overlay) overlay.remove();
  });
}
window.showPMTools = showPMTools;

// ===== نظام إشعارات الشات =====
// أنواع الإشعارات: gift | level_up | name_change | mute | unmute
function sendChatNotification(type, data) {
  data = data || {};
  let icon, color, title, message;
  switch(type) {
    case 'gift':
      icon = 'fa-gift';
      color = '#f59e0b';
      title = '🎁 هدية جديدة!';
      message = (data.from || 'شخص ما') + ' أهداك ' + (data.gift || 'هدية') + '!';
      break;
    case 'gold':
      icon = 'fa-coins';
      color = '#eab308';
      title = '💰 ذهب جديد!';
      message = (data.from || 'شخص ما') + ' أرسل لك ' + (data.amount || 0) + ' ذهب!';
      break;
    case 'level_up':
      icon = 'fa-arrow-up';
      color = '#22c55e';
      title = '⬆️ ارتفع مستواك!';
      message = 'مبروك! وصلت إلى المستوى ' + (data.level || '?') + ' 🎉';
      break;
    case 'name_change':
      icon = 'fa-user-edit';
      color = '#3b82f6';
      title = '✏️ تم تغيير اسمك';
      message = 'قامت الإدارة بتغيير اسمك إلى: ' + (data.newName || '?');
      break;
    case 'mute':
      icon = 'fa-microphone-slash';
      color = '#ef4444';
      title = '🔇 تم كتمك';
      message = 'قامت الإدارة بكتمك' + (data.reason ? ': ' + data.reason : '');
      break;
    case 'unmute':
      icon = 'fa-microphone';
      color = '#22c55e';
      title = '🔊 تم فك الكتم';
      message = 'تم فك الكتم عنك من قِبل الإدارة';
      break;
    default:
      return;
  }
  // إضافة لقائمة الإشعارات فقط (بدون رسالة نظام في الشات)
  notifications.unshift({
    type: type,
    title: title,
    message: message,
    time: Date.now(),
    read: false
  });
  updateNotifBadge();
  playSound('notification');
  // بانر منبثق سريع
  showChatNotifBanner(icon, color, title, message);
}
window.sendChatNotification = sendChatNotification;

function showChatNotifBanner(icon, color, title, message) {
  const old = document.getElementById('chat-notif-banner');
  if (old) old.remove();
  const banner = document.createElement('div');
  banner.id = 'chat-notif-banner';
  banner.style.cssText = 'position:fixed;top:65px;left:50%;transform:translateX(-50%) translateY(-20px);z-index:9999;background:#fff;border-radius:16px;padding:14px 20px;display:flex;align-items:center;gap:13px;box-shadow:0 8px 32px rgba(0,0,0,0.18);border-right:4px solid ' + color + ';min-width:280px;max-width:90vw;opacity:0;transition:all 0.35s cubic-bezier(0.4,0,0.2,1);pointer-events:none;font-family:Almarai,sans-serif;';
  banner.innerHTML =
    '<div style="width:42px;height:42px;border-radius:50%;background:' + color + '18;display:flex;align-items:center;justify-content:center;flex-shrink:0;">'
    + '<i class="fas ' + icon + '" style="color:' + color + ';font-size:18px;"></i>'
    + '</div>'
    + '<div style="flex:1;min-width:0;">'
    + '<div style="font-size:14px;font-weight:800;color:#1e293b;margin-bottom:2px;">' + escapeHtml(title) + '</div>'
    + '<div style="font-size:12px;color:#64748b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHtml(message) + '</div>'
    + '</div>';
  document.body.appendChild(banner);
  requestAnimationFrame(function() {
    banner.style.opacity = '1';
    banner.style.transform = 'translateX(-50%) translateY(0)';
  });
  setTimeout(function() {
    banner.style.opacity = '0';
    banner.style.transform = 'translateX(-50%) translateY(-20px)';
    setTimeout(function() { if(banner.parentNode) banner.remove(); }, 400);
  }, 4000);
}
window.showChatNotifBanner = showChatNotifBanner;

// ===== اختبار الإشعارات (للتجربة) =====
function testChatNotifications() {
  const types = [
    { type: 'gift', data: { from: 'فخر العرب', gift: '🌹 وردة' } },
    { type: 'gold', data: { from: 'نجمة اليمن', amount: 500 } },
    { type: 'level_up', data: { level: calculateLevel((currentUser?.xp || 0) + 100) } },
    { type: 'name_change', data: { newName: currentUser?.name || 'اسم جديد' } },
    { type: 'mute', data: { reason: 'مخالفة القوانين' } },
    { type: 'unmute', data: {} }
  ];
  let delay = 0;
  types.forEach(function(t) {
    setTimeout(function() { sendChatNotification(t.type, t.data); }, delay);
    delay += 5000;
  });
}
window.testChatNotifications = testChatNotifications;

// نهاية الملف
// v-privacy-fixed

// ===== تحديث الملف الشخصي بعد تغيير الخصوصية =====
// نضمن أن تغيير الخصوصية يُحدّث الملف الشخصي المفتوح فوراً
function refreshProfileIfOpen() {
  const profileModal = document.getElementById('profile_modal');
  if (!profileModal || profileModal.style.display === 'none') return;
  // إعادة رسم الملف الشخصي للمستخدم الحالي
  if (currentUser) {
    showMemberProfile(currentUser);
    // إعادة تفعيل وضع التعديل إذا كان نشطاً
    setTimeout(function() {
      const container = document.getElementById('profile-container');
      if (!container) return;
      container.setAttribute('data-editing', 'true');
      const tabsNormal = document.getElementById('profile-tabs-normal');
      const tabsEdit = document.getElementById('profile-tabs-edit');
      if (tabsNormal && tabsEdit) {
        tabsNormal.style.display = 'none';
        tabsEdit.style.display = 'flex';
      }
      const editBtn = document.getElementById('profile-edit-toggle-btn');
      if (editBtn) {
        editBtn.innerHTML = '<i class="fas fa-eye"></i>';
        editBtn.style.background = 'rgba(37,99,235,0.75)';
      }
      switchEditTab('more');
    }, 80);
  }
}
window.refreshProfileIfOpen = refreshProfileIfOpen;

// ===== نافذة اللغة والموقع =====
var WORLD_LANGUAGES = [
  { code: 'ar', name: 'العربية', flag: '🌍' },
  { code: 'en', name: 'الإنجليزية', flag: '🇬🇧' },
  { code: 'fr', name: 'الفرنسية', flag: '🇫🇷' },
  { code: 'es', name: 'الإسبانية', flag: '🇪🇸' },
  { code: 'de', name: 'الألمانية', flag: '🇩🇪' },
  { code: 'tr', name: 'التركية', flag: '🇹🇷' },
  { code: 'fa', name: 'الفارسية', flag: '🇮🇷' },
  { code: 'ur', name: 'الأردية', flag: '🇵🇰' },
  { code: 'hi', name: 'الهندية', flag: '🇮🇳' },
  { code: 'zh', name: 'الصينية', flag: '🇨🇳' },
  { code: 'ru', name: 'الروسية', flag: '🇷🇺' },
  { code: 'pt', name: 'البرتغالية', flag: '🇵🇹' },
  { code: 'it', name: 'الإيطالية', flag: '🇮🇹' },
  { code: 'ko', name: 'الكورية', flag: '🇰🇷' },
  { code: 'ja', name: 'اليابانية', flag: '🇯🇵' },
];

var WORLD_COUNTRIES = [
  { code: 'SA', name: 'المملكة العربية السعودية', flag: '🇸🇦' },
  { code: 'AE', name: 'الإمارات العربية المتحدة', flag: '🇦🇪' },
  { code: 'EG', name: 'مصر', flag: '🇪🇬' },
  { code: 'KW', name: 'الكويت', flag: '🇰🇼' },
  { code: 'QA', name: 'قطر', flag: '🇶🇦' },
  { code: 'BH', name: 'البحرين', flag: '🇧🇭' },
  { code: 'OM', name: 'عُمان', flag: '🇴🇲' },
  { code: 'JO', name: 'الأردن', flag: '🇯🇴' },
  { code: 'LB', name: 'لبنان', flag: '🇱🇧' },
  { code: 'SY', name: 'سوريا', flag: '🇸🇾' },
  { code: 'IQ', name: 'العراق', flag: '🇮🇶' },
  { code: 'YE', name: 'اليمن', flag: '🇾🇪' },
  { code: 'PS', name: 'فلسطين', flag: '🇵🇸' },
  { code: 'LY', name: 'ليبيا', flag: '🇱🇾' },
  { code: 'TN', name: 'تونس', flag: '🇹🇳' },
  { code: 'DZ', name: 'الجزائر', flag: '🇩🇿' },
  { code: 'MA', name: 'المغرب', flag: '🇲🇦' },
  { code: 'MR', name: 'موريتانيا', flag: '🇲🇷' },
  { code: 'SD', name: 'السودان', flag: '🇸🇩' },
  { code: 'SO', name: 'الصومال', flag: '🇸🇴' },
  { code: 'DJ', name: 'جيبوتي', flag: '🇩🇯' },
  { code: 'KM', name: 'جزر القمر', flag: '🇰🇲' },
  { code: 'TR', name: 'تركيا', flag: '🇹🇷' },
  { code: 'IR', name: 'إيران', flag: '🇮🇷' },
  { code: 'PK', name: 'باكستان', flag: '🇵🇰' },
  { code: 'IN', name: 'الهند', flag: '🇮🇳' },
  { code: 'GB', name: 'المملكة المتحدة', flag: '🇬🇧' },
  { code: 'US', name: 'الولايات المتحدة', flag: '🇺🇸' },
  { code: 'CA', name: 'كندا', flag: '🇨🇦' },
  { code: 'AU', name: 'أستراليا', flag: '🇦🇺' },
  { code: 'FR', name: 'فرنسا', flag: '🇫🇷' },
  { code: 'DE', name: 'ألمانيا', flag: '🇩🇪' },
  { code: 'IT', name: 'إيطاليا', flag: '🇮🇹' },
  { code: 'ES', name: 'إسبانيا', flag: '🇪🇸' },
  { code: 'RU', name: 'روسيا', flag: '🇷🇺' },
  { code: 'CN', name: 'الصين', flag: '🇨🇳' },
  { code: 'JP', name: 'اليابان', flag: '🇯🇵' },
  { code: 'KR', name: 'كوريا الجنوبية', flag: '🇰🇷' },
  { code: 'BR', name: 'البرازيل', flag: '🇧🇷' },
  { code: 'MX', name: 'المكسيك', flag: '🇲🇽' },
  { code: 'NG', name: 'نيجيريا', flag: '🇳🇬' },
  { code: 'ZA', name: 'جنوب أفريقيا', flag: '🇿🇦' },
  { code: 'SE', name: 'السويد', flag: '🇸🇪' },
  { code: 'NL', name: 'هولندا', flag: '🇳🇱' },
  { code: 'BE', name: 'بلجيكا', flag: '🇧🇪' },
];

function openLocationLanguageModal() {
  var old = document.getElementById('location-lang-overlay');
  if (old) old.remove();

  var currentLang    = currentUser ? (currentUser.language || '')    : '';
  var currentCountry = currentUser ? (currentUser.country  || '')    : '';

  var selectedLang    = currentLang;
  var selectedCountry = currentCountry;

  var overlay = document.createElement('div');
  overlay.id = 'location-lang-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.55);padding:16px;overflow-y:auto;';

  var box = document.createElement('div');
  box.style.cssText = 'background:#fff;border-radius:22px;overflow:hidden;width:100%;max-width:380px;max-height:calc(100dvh - 40px);box-shadow:0 24px 64px rgba(0,0,0,0.3);';

  // رأس النافذة
  var head = document.createElement('div');
  head.style.cssText = 'background:#ffffff;padding:10px 14px;display:flex;align-items:center;gap:8px;border-bottom:1px solid #f1f5f9;';
  head.innerHTML =
    '<div style="width:32px;height:32px;border-radius:9px;background:#f1f5f9;border:1.5px solid #e2e8f0;display:flex;align-items:center;justify-content:center;flex-shrink:0;">'
    + '<i class="fas fa-globe" style="color:#64748b;font-size:15px;"></i>'
    + '</div>'
    + '<div style="flex:1;">'
    + '<div style="font-size:13px;font-weight:800;color:#1e293b;">اللغة والموقع</div>'
    + '<div style="font-size:10px;color:#94a3b8;margin-top:1px;">اختر لغتك ودولتك</div>'
    + '</div>'
    + '<button id="loc-close-btn" style="width:28px;height:28px;border-radius:50%;background:#f1f5f9;border:1px solid #e2e8f0;color:#64748b;font-size:12px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all 0.18s;" onmouseover="this.style.background=\'#fee2e2\';this.style.color=\'#ef4444\'" onmouseout="this.style.background=\'#f1f5f9\';this.style.color=\'#64748b\'"><i class="fas fa-times"></i></button>';

  var body = document.createElement('div');
  body.style.cssText = 'padding:20px 20px 6px;display:flex;flex-direction:column;gap:18px;';

  // ===== قسم اللغة =====
  var langSection = document.createElement('div');

  var langLabel = document.createElement('div');
  langLabel.style.cssText = 'display:flex;align-items:center;gap:8px;font-size:13px;font-weight:800;color:#1e293b;margin-bottom:8px;';
  langLabel.innerHTML = '<i class="fas fa-language" style="color:#64748b;font-size:15px;"></i> اللغة';

  var langTrigger = document.createElement('button');
  langTrigger.id = 'lang-trigger';
  var currentLangObj = WORLD_LANGUAGES.find(function(l) { return l.code === selectedLang; });
  langTrigger.style.cssText = 'width:100%;padding:12px 14px;background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:12px;display:flex;align-items:center;justify-content:space-between;cursor:pointer;font-family:Almarai,sans-serif;transition:all 0.2s;';
  langTrigger.innerHTML =
    '<div style="display:flex;align-items:center;gap:10px;">'
    + '<span id="lang-flag-preview" style="font-size:22px;">' + (currentLangObj ? currentLangObj.flag : '🌍') + '</span>'
    + '<span id="lang-name-preview" style="font-size:14px;font-weight:700;color:#1e293b;">' + (currentLangObj ? currentLangObj.name : 'اختر اللغة...') + '</span>'
    + '</div>'
    + '<i id="lang-chevron" class="fas fa-chevron-down" style="color:#94a3b8;transition:transform 0.25s;"></i>';

  var langDropdown = document.createElement('div');
  langDropdown.id = 'lang-dropdown';
  langDropdown.style.cssText = 'display:none;border:1.5px solid #e2e8f0;border-radius:12px;overflow:hidden;margin-top:6px;max-height:220px;overflow-y:auto;background:#fff;box-shadow:0 8px 24px rgba(0,0,0,0.1);';

  WORLD_LANGUAGES.forEach(function(lang) {
    var item = document.createElement('div');
    var isSelected = selectedLang === lang.code;
    item.style.cssText = 'display:flex;align-items:center;gap:12px;padding:10px 14px;cursor:pointer;transition:background 0.15s;background:' + (isSelected ? '#f0fdfa' : '#fff') + ';border-bottom:1px solid #f8fafc;';
    item.innerHTML =
      '<span style="font-size:22px;flex-shrink:0;">' + lang.flag + '</span>'
      + '<span style="font-size:14px;font-weight:700;color:#1e293b;flex:1;">' + lang.name + '</span>'
      + (isSelected ? '<i class="fas fa-check" style="color:#0d9488;font-size:13px;"></i>' : '');
    item.addEventListener('mouseover', function() { if (selectedLang !== lang.code) this.style.background = '#f0fdfa88'; });
    item.addEventListener('mouseout',  function() { if (selectedLang !== lang.code) this.style.background = '#fff'; });
    item.addEventListener('click', function() {
      selectedLang = lang.code;
      document.getElementById('lang-flag-preview').textContent = lang.flag;
      document.getElementById('lang-name-preview').textContent = lang.name;
      langDropdown.style.display = 'none';
      document.getElementById('lang-chevron').style.transform = 'rotate(0deg)';
      langTrigger.style.borderColor = '#0d9488';
      // إعادة بناء القائمة لتحديث علامة الصح
      buildLangList();
    });
    langDropdown.appendChild(item);
  });

  function buildLangList() {
    langDropdown.innerHTML = '';
    WORLD_LANGUAGES.forEach(function(lang) {
      var item = document.createElement('div');
      var isSelected = selectedLang === lang.code;
      item.style.cssText = 'display:flex;align-items:center;gap:12px;padding:10px 14px;cursor:pointer;transition:background 0.15s;background:' + (isSelected ? '#f0fdfa' : '#fff') + ';border-bottom:1px solid #f8fafc;';
      item.innerHTML =
        '<span style="font-size:22px;flex-shrink:0;">' + lang.flag + '</span>'
        + '<span style="font-size:14px;font-weight:700;color:#1e293b;flex:1;">' + lang.name + '</span>'
        + (isSelected ? '<i class="fas fa-check" style="color:#0d9488;font-size:13px;"></i>' : '');
      item.addEventListener('mouseover', function() { if (selectedLang !== lang.code) this.style.background = '#f0fdfa88'; });
      item.addEventListener('mouseout',  function() { if (selectedLang !== lang.code) this.style.background = '#fff'; });
      item.addEventListener('click', function() {
        selectedLang = lang.code;
        document.getElementById('lang-flag-preview').textContent = lang.flag;
        document.getElementById('lang-name-preview').textContent = lang.name;
        langDropdown.style.display = 'none';
        document.getElementById('lang-chevron').style.transform = 'rotate(0deg)';
        langTrigger.style.borderColor = '#64748b';
        buildLangList();
      });
      langDropdown.appendChild(item);
    });
  }

  langTrigger.addEventListener('click', function() {
    var isOpen = langDropdown.style.display !== 'none';
    // إغلاق dropdown الدولة إن كان مفتوحاً
    var ctryDrop = document.getElementById('country-dropdown');
    if (ctryDrop) { ctryDrop.style.display = 'none'; document.getElementById('country-chevron').style.transform = 'rotate(0deg)'; }
    langDropdown.style.display = isOpen ? 'none' : 'block';
    document.getElementById('lang-chevron').style.transform = isOpen ? 'rotate(0deg)' : 'rotate(180deg)';
    langTrigger.style.borderColor = isOpen ? '#e2e8f0' : '#0d9488';
  });

  langSection.appendChild(langLabel);
  langSection.appendChild(langTrigger);
  langSection.appendChild(langDropdown);

  // ===== قسم الدولة =====
  var countrySection = document.createElement('div');

  var countryLabel = document.createElement('div');
  countryLabel.style.cssText = 'display:flex;align-items:center;gap:8px;font-size:13px;font-weight:800;color:#1e293b;margin-bottom:8px;';
  countryLabel.innerHTML = '<i class="fas fa-map-marker-alt" style="color:#64748b;font-size:15px;"></i> الدولة';

  // حقل البحث عن الدولة
  var countrySearchWrap = document.createElement('div');
  countrySearchWrap.style.cssText = 'position:relative;margin-bottom:8px;';
  var countrySearch = document.createElement('input');
  countrySearch.type = 'text';
  countrySearch.placeholder = 'ابحث عن دولتك...';
  countrySearch.style.cssText = 'width:100%;padding:10px 36px 10px 14px;border:1.5px solid #e2e8f0;border-radius:12px;font-family:Almarai,sans-serif;font-size:13px;color:#1e293b;outline:none;background:#f8fafc;box-sizing:border-box;transition:border-color 0.2s;';
  countrySearch.addEventListener('focus', function() { this.style.borderColor = '#64748b'; });
  countrySearch.addEventListener('blur',  function() { this.style.borderColor = '#e2e8f0'; });
  var countrySearchIcon = document.createElement('i');
  countrySearchIcon.className = 'fas fa-search';
  countrySearchIcon.style.cssText = 'position:absolute;left:12px;top:50%;transform:translateY(-50%);color:#94a3b8;font-size:13px;pointer-events:none;';
  countrySearchWrap.appendChild(countrySearch);
  countrySearchWrap.appendChild(countrySearchIcon);

  var countryTrigger = document.createElement('button');
  countryTrigger.id = 'country-trigger';
  var currentCountryObj = WORLD_COUNTRIES.find(function(c) { return c.code === selectedCountry; });
  countryTrigger.style.cssText = 'width:100%;padding:12px 14px;background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:12px;display:flex;align-items:center;justify-content:space-between;cursor:pointer;font-family:Almarai,sans-serif;transition:all 0.2s;';
  countryTrigger.innerHTML =
    '<div style="display:flex;align-items:center;gap:10px;">'
    + '<span id="country-flag-preview" style="font-size:22px;">' + (currentCountryObj ? currentCountryObj.flag : '🌍') + '</span>'
    + '<span id="country-name-preview" style="font-size:14px;font-weight:700;color:#1e293b;">' + (currentCountryObj ? currentCountryObj.name : 'اختر دولتك...') + '</span>'
    + '</div>'
    + '<i id="country-chevron" class="fas fa-chevron-down" style="color:#94a3b8;transition:transform 0.25s;"></i>';

  var countryDropdown = document.createElement('div');
  countryDropdown.id = 'country-dropdown';
  countryDropdown.style.cssText = 'display:none;border:1.5px solid #e2e8f0;border-radius:12px;overflow:hidden;margin-top:6px;max-height:240px;overflow-y:auto;background:#fff;box-shadow:0 8px 24px rgba(0,0,0,0.1);';

  function buildCountryList(filter) {
    countryDropdown.innerHTML = '';
    var filtered = filter
      ? WORLD_COUNTRIES.filter(function(c) { return c.name.includes(filter) || c.code.toLowerCase().includes(filter.toLowerCase()); })
      : WORLD_COUNTRIES;
    filtered.forEach(function(ctry) {
      var isSelected = selectedCountry === ctry.code;
      var item = document.createElement('div');
      item.style.cssText = 'display:flex;align-items:center;gap:12px;padding:10px 14px;cursor:pointer;transition:background 0.15s;background:' + (isSelected ? '#f0fdfa' : '#fff') + ';border-bottom:1px solid #f8fafc;';
      item.innerHTML =
        '<span style="font-size:22px;flex-shrink:0;">' + ctry.flag + '</span>'
        + '<span style="font-size:14px;font-weight:700;color:#1e293b;flex:1;">' + ctry.name + '</span>'
        + (isSelected ? '<i class="fas fa-check" style="color:#0d9488;font-size:13px;"></i>' : '');
      item.addEventListener('mouseover', function() { if (selectedCountry !== ctry.code) this.style.background = '#f0fdfa88'; });
      item.addEventListener('mouseout',  function() { if (selectedCountry !== ctry.code) this.style.background = '#fff'; });
      item.addEventListener('click', function() {
        selectedCountry = ctry.code;
        document.getElementById('country-flag-preview').textContent = ctry.flag;
        document.getElementById('country-name-preview').textContent = ctry.name;
        countryDropdown.style.display = 'none';
        document.getElementById('country-chevron').style.transform = 'rotate(0deg)';
        countryTrigger.style.borderColor = '#0d9488';
        buildCountryList(countrySearch.value);
      });
      countryDropdown.appendChild(item);
    });
    if (filtered.length === 0) {
      countryDropdown.innerHTML = '<div style="padding:20px;text-align:center;color:#94a3b8;font-size:13px;">لا توجد نتائج</div>';
    }
  }
  buildCountryList('');

  countrySearch.addEventListener('input', function() {
    buildCountryList(this.value.trim());
    if (countryDropdown.style.display === 'none') {
      countryDropdown.style.display = 'block';
      document.getElementById('country-chevron').style.transform = 'rotate(180deg)';
      countryTrigger.style.borderColor = '#64748b';
    }
  });

  countryTrigger.addEventListener('click', function() {
    var isOpen = countryDropdown.style.display !== 'none';
    // إغلاق dropdown اللغة إن كان مفتوحاً
    if (langDropdown.style.display !== 'none') {
      langDropdown.style.display = 'none';
      document.getElementById('lang-chevron').style.transform = 'rotate(0deg)';
    }
    countryDropdown.style.display = isOpen ? 'none' : 'block';
    document.getElementById('country-chevron').style.transform = isOpen ? 'rotate(0deg)' : 'rotate(180deg)';
    countryTrigger.style.borderColor = isOpen ? '#e2e8f0' : '#64748b';
    if (!isOpen) buildCountryList(countrySearch.value);
  });

  countrySection.appendChild(countryLabel);
  countrySection.appendChild(countrySearchWrap);
  countrySection.appendChild(countryTrigger);
  countrySection.appendChild(countryDropdown);

  body.appendChild(langSection);
  body.appendChild(countrySection);

  // ===== زر الحفظ =====
  var footer = document.createElement('div');
  footer.style.cssText = 'padding:16px 20px 20px;';

  var saveBtn = document.createElement('button');
  saveBtn.style.cssText = 'width:100%;padding:11px;background:#111827;color:white;border:1px solid #111827;border-radius:13px;font-size:14px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;box-shadow:0 4px 14px rgba(15,23,42,0.18);display:flex;align-items:center;justify-content:center;gap:9px;transition:all 0.2s;';
  saveBtn.innerHTML = '<i class="fas fa-save"></i> حفظ الإعدادات';
  saveBtn.addEventListener('mouseover', function() { this.style.transform = 'translateY(-2px)'; this.style.boxShadow = '0 7px 22px rgba(15,23,42,0.28)'; });
  saveBtn.addEventListener('mouseout',  function() { this.style.transform = 'translateY(0)'; this.style.boxShadow = '0 4px 14px rgba(15,23,42,0.18)'; });
  saveBtn.addEventListener('click', function() {
    if (currentUser) {
      currentUser.language = selectedLang;
      currentUser.country  = selectedCountry;
      var memberObj = members.find(function(m) { return m.id === currentUser.id; });
      if (memberObj) { memberObj.language = selectedLang; memberObj.country = selectedCountry; }
      saveUserData();
      // تحديث قائمة الأعضاء لإظهار العلم
      renderMembers();
      if (sidebarTab === 'friends') renderFriendsSidebar();
    }
    saveBtn.innerHTML = '<i class="fas fa-check"></i> تم الحفظ!';
    saveBtn.style.background = 'linear-gradient(135deg,#22c55e,#16a34a)';
    saveBtn.style.boxShadow = '0 4px 14px rgba(34,197,94,0.4)';
    var langObj    = WORLD_LANGUAGES.find(function(l) { return l.code === selectedLang; });
    var countryObj = WORLD_COUNTRIES.find(function(c) { return c.code === selectedCountry; });
    var msg = '';
    if (langObj)    msg += langObj.flag + ' ' + langObj.name;
    if (countryObj) msg += (msg ? '  |  ' : '') + countryObj.flag + ' ' + countryObj.name;
    showNotificationMessage('نجاح', 'تم حفظ: ' + (msg || 'الإعدادات') + ' ✅', 'success');
    setTimeout(function() { overlay.remove(); }, 1000);
  });
  footer.appendChild(saveBtn);

  box.appendChild(head);
  box.appendChild(body);
  box.appendChild(footer);
  overlay.appendChild(box);
  document.body.appendChild(overlay);

  overlay.addEventListener('click', function(e) {
    if (e.target === overlay) overlay.remove();
  });
  document.getElementById('loc-close-btn').addEventListener('click', function() { overlay.remove(); });
}
window.openLocationLanguageModal = openLocationLanguageModal;

// ===== نافذة تغيير الباسورد =====
function openChangePasswordModal() {
  // التحقق: فقط للمسجلين (ليس الزوار)
  if (!currentUser || currentUser.role === 'زائر') {
    var old = document.getElementById('pwd-guest-overlay');
    if (old) old.remove();
    var ov = document.createElement('div');
    ov.id = 'pwd-guest-overlay';
    ov.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.55);padding:16px;';
    var bx = document.createElement('div');
    bx.style.cssText = 'background:#fff;border-radius:22px;overflow:hidden;width:100%;max-width:380px;box-shadow:0 24px 64px rgba(0,0,0,0.3);';
    bx.innerHTML =
      '<div style="background:linear-gradient(135deg,#fff7ed,#ffedd5);padding:30px 24px 24px;text-align:center;">'
      + '<div style="width:70px;height:70px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;margin:0 auto 16px;box-shadow:0 4px 16px rgba(249,115,22,0.2);"><i class="fas fa-lock" style="color:#f97316;font-size:28px;"></i></div>'
      + '<div style="font-size:18px;font-weight:800;color:#1e293b;margin-bottom:8px;">هذه الميزة للأعضاء فقط</div>'
      + '<div style="font-size:13px;color:#64748b;line-height:1.7;">يجب أن يكون لديك حساب مسجّل لتغيير كلمة المرور.<br>أنت حالياً تدخل كـ<strong style="color:#f97316;">زائر</strong>.</div>'
      + '</div>'
      + '<div style="padding:18px 20px 22px;">'
      + '<button onclick="document.getElementById(\'pwd-guest-overlay\').remove()" style="width:100%;padding:14px;background:linear-gradient(135deg,#f97316,#ea580c);color:white;border:none;border-radius:12px;font-size:15px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;">حسناً، فهمت</button>'
      + '</div>';
    ov.appendChild(bx);
    ov.addEventListener('click', function(e) { if (e.target === ov) ov.remove(); });
    document.body.appendChild(ov);
    return;
  }

  var old2 = document.getElementById('change-pwd-overlay');
  if (old2) old2.remove();

  var overlay = document.createElement('div');
  overlay.id = 'change-pwd-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.55);padding:16px;';

  var box = document.createElement('div');
  box.style.cssText = 'background:#fff;border-radius:22px;overflow:hidden;width:100%;max-width:360px;box-shadow:0 24px 64px rgba(0,0,0,0.3);';

  // رأس النافذة
  var head = document.createElement('div');
  head.style.cssText = 'background:#ffffff;padding:8px 12px;display:flex;align-items:center;gap:8px;border-bottom:1px solid #f1f5f9;';
  head.innerHTML =
    '<div style="width:32px;height:32px;border-radius:9px;background:#f1f5f9;border:1.5px solid #e2e8f0;display:flex;align-items:center;justify-content:center;flex-shrink:0;">'
    + '<i class="fas fa-key" style="color:#64748b;font-size:15px;"></i>'
    + '</div>'
    + '<div style="flex:1;">'
    + '<div style="font-size:13px;font-weight:800;color:#1e293b;">تغيير كلمة المرور</div>'
    + '<div style="font-size:10px;color:#94a3b8;margin-top:1px;">أدخل رمزك القديم والجديد</div>'
    + '</div>'
    + '<button id="pwd-close-btn" style="width:28px;height:28px;border-radius:50%;background:#f1f5f9;border:1px solid #e2e8f0;color:#64748b;font-size:12px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all 0.18s;" onmouseover="this.style.background=\'#fee2e2\';this.style.color=\'#ef4444\'" onmouseout="this.style.background=\'#f1f5f9\';this.style.color=\'#64748b\'"><i class="fas fa-times"></i></button>';

  // جسم النافذة - padding أقل لتقليص الطول
  var body = document.createElement('div');
  body.style.cssText = 'padding:10px 14px 4px;display:flex;flex-direction:column;gap:7px;';

  function buildField(id, placeholder, icon, color) {
    var wrap = document.createElement('div');
    wrap.style.cssText = 'position:relative;';
    var input = document.createElement('input');
    input.type = 'password';
    input.id = id;
    input.placeholder = placeholder;
    input.autocomplete = 'off';
    input.style.cssText = 'width:100%;padding:13px 42px 13px 42px;border:1.5px solid #e2e8f0;border-radius:12px;font-family:Almarai,sans-serif;font-size:14px;color:#1e293b;outline:none;background:#f8fafc;box-sizing:border-box;transition:border-color 0.2s;';
    input.addEventListener('focus', function() { this.style.borderColor = color; this.style.background = '#fff'; });
    input.addEventListener('blur',  function() { this.style.borderColor = '#e2e8f0'; this.style.background = '#f8fafc'; });
    // أيقونة يمين
    var iconEl = document.createElement('i');
    iconEl.className = 'fas ' + icon;
    iconEl.style.cssText = 'position:absolute;right:14px;top:50%;transform:translateY(-50%);color:' + color + ';font-size:15px;pointer-events:none;';
    // زر إظهار/إخفاء
    var eyeBtn = document.createElement('button');
    eyeBtn.type = 'button';
    eyeBtn.style.cssText = 'position:absolute;left:12px;top:50%;transform:translateY(-50%);background:transparent;border:none;color:#94a3b8;cursor:pointer;font-size:14px;padding:0;display:flex;align-items:center;';
    eyeBtn.innerHTML = '<i class="fas fa-eye"></i>';
    eyeBtn.addEventListener('click', function() {
      var isPass = input.type === 'password';
      input.type = isPass ? 'text' : 'password';
      eyeBtn.innerHTML = isPass ? '<i class="fas fa-eye-slash"></i>' : '<i class="fas fa-eye"></i>';
    });
    wrap.appendChild(input);
    wrap.appendChild(iconEl);
    wrap.appendChild(eyeBtn);
    return wrap;
  }

  var oldPwdWrap = buildField('pwd-old', 'الرمز القديم', 'fa-lock',     '#f59e0b');
  var newPwdWrap = buildField('pwd-new', 'الرمز الجديد', 'fa-lock-open', '#22c55e');
  var cfmPwdWrap = buildField('pwd-cfm', 'تأكيد الرمز الجديد', 'fa-check-circle', '#3b82f6');

  // رسالة الخطأ
  var errMsg = document.createElement('div');
  errMsg.id = 'pwd-err-msg';
  errMsg.style.cssText = 'display:none;background:#fff1f2;border:1.5px solid #fecaca;border-radius:10px;padding:10px 14px;font-size:13px;font-weight:700;color:#ef4444;text-align:center;';

  // متطلبات كلمة المرور
  var reqBox = document.createElement('div');
  reqBox.style.cssText = 'background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:12px;padding:8px 12px;';
  reqBox.innerHTML =
    '<div style="font-size:11px;font-weight:700;color:#64748b;margin-bottom:8px;">متطلبات كلمة المرور:</div>'
    + '<div id="req-len"  style="font-size:12px;color:#94a3b8;display:flex;align-items:center;gap:7px;margin-bottom:4px;"><i class="fas fa-circle" style="font-size:7px;"></i> 6 أحرف على الأقل</div>'
    + '<div id="req-match" style="font-size:12px;color:#94a3b8;display:flex;align-items:center;gap:7px;"><i class="fas fa-circle" style="font-size:7px;"></i> الرمزان الجديدان متطابقان</div>';

  // تحديث متطلبات مباشرة
  function updateReqs() {
    var newVal = document.getElementById('pwd-new') ? document.getElementById('pwd-new').value : '';
    var cfmVal = document.getElementById('pwd-cfm') ? document.getElementById('pwd-cfm').value : '';
    var reqLen   = document.getElementById('req-len');
    var reqMatch = document.getElementById('req-match');
    if (reqLen) {
      if (newVal.length >= 6) {
        reqLen.style.color = '#22c55e';
        reqLen.innerHTML = '<i class="fas fa-check-circle" style="font-size:11px;"></i> 6 أحرف على الأقل';
      } else {
        reqLen.style.color = '#94a3b8';
        reqLen.innerHTML = '<i class="fas fa-circle" style="font-size:7px;"></i> 6 أحرف على الأقل';
      }
    }
    if (reqMatch) {
      if (cfmVal.length > 0 && newVal === cfmVal) {
        reqMatch.style.color = '#22c55e';
        reqMatch.innerHTML = '<i class="fas fa-check-circle" style="font-size:11px;"></i> الرمزان الجديدان متطابقان';
      } else if (cfmVal.length > 0) {
        reqMatch.style.color = '#ef4444';
        reqMatch.innerHTML = '<i class="fas fa-times-circle" style="font-size:11px;"></i> الرمزان غير متطابقين';
      } else {
        reqMatch.style.color = '#94a3b8';
        reqMatch.innerHTML = '<i class="fas fa-circle" style="font-size:7px;"></i> الرمزان الجديدان متطابقان';
      }
    }
  }

  body.appendChild(oldPwdWrap);
  body.appendChild(newPwdWrap);
  body.appendChild(cfmPwdWrap);
  body.appendChild(reqBox);
  body.appendChild(errMsg);

  // إضافة مستمعات التحديث بعد إضافة الحقول
  setTimeout(function() {
    var newInput = document.getElementById('pwd-new');
    var cfmInput = document.getElementById('pwd-cfm');
    if (newInput) newInput.addEventListener('input', updateReqs);
    if (cfmInput) cfmInput.addEventListener('input', updateReqs);
  }, 100);

  // زر الحفظ
  var footer = document.createElement('div');
  footer.style.cssText = 'padding:10px 14px 14px;';

  var saveBtn = document.createElement('button');
  saveBtn.style.cssText = 'width:100%;padding:11px;background:#111827;color:white;border:1px solid #111827;border-radius:13px;font-size:14px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;box-shadow:0 4px 14px rgba(15,23,42,0.18);display:flex;align-items:center;justify-content:center;gap:9px;transition:all 0.2s;';
  saveBtn.innerHTML = '<i class="fas fa-save"></i> حفظ كلمة المرور';
  saveBtn.addEventListener('mouseover', function() { this.style.background = '#1f2937'; this.style.transform = 'translateY(-1px)'; this.style.boxShadow = '0 7px 20px rgba(15,23,42,0.28)'; });
  saveBtn.addEventListener('mouseout',  function() { this.style.background = '#111827'; this.style.transform = 'translateY(0)'; this.style.boxShadow = '0 4px 14px rgba(15,23,42,0.18)'; });

  saveBtn.addEventListener('click', function() {
    var oldVal = document.getElementById('pwd-old') ? document.getElementById('pwd-old').value : '';
    var newVal = document.getElementById('pwd-new') ? document.getElementById('pwd-new').value : '';
    var cfmVal = document.getElementById('pwd-cfm') ? document.getElementById('pwd-cfm').value : '';
    var err    = document.getElementById('pwd-err-msg');

    function showErr(msg) {
      if (err) { err.style.display = 'block'; err.textContent = msg; }
      setTimeout(function() { if (err) err.style.display = 'none'; }, 4000);
    }

    // التحقق من الحقول
    if (!oldVal) { showErr('⚠️ يرجى إدخال الرمز القديم'); return; }
    if (!newVal) { showErr('⚠️ يرجى إدخال الرمز الجديد'); return; }
    if (newVal.length < 6) { showErr('⚠️ الرمز الجديد يجب أن يكون 6 أحرف على الأقل'); return; }
    if (newVal !== cfmVal) { showErr('⚠️ الرمزان الجديدان غير متطابقين'); return; }

    // التحقق من الرمز القديم
    var savedPwd = currentUser.password || '';
    if (savedPwd && oldVal !== savedPwd) {
      showErr('❌ الرمز القديم غير صحيح');
      var oldInput = document.getElementById('pwd-old');
      if (oldInput) { oldInput.style.borderColor = '#ef4444'; setTimeout(function() { oldInput.style.borderColor = '#e2e8f0'; }, 2500); }
      return;
    }

    // حفظ الرمز الجديد
    currentUser.password = newVal;
    var memberObj = members.find(function(m) { return m.id === currentUser.id; });
    if (memberObj) memberObj.password = newVal;
    saveUserData();

    // تأثير نجاح
    saveBtn.innerHTML = '<i class="fas fa-check"></i> تم التغيير بنجاح!';
    saveBtn.style.background = 'linear-gradient(135deg,#22c55e,#16a34a)';
    saveBtn.style.boxShadow = '0 4px 14px rgba(34,197,94,0.4)';
    showNotificationMessage('نجاح', 'تم تغيير كلمة المرور بنجاح 🔐 سيتم تسجيل خروجك الآن...', 'success');
    setTimeout(function() {
      overlay.remove();
      // إغلاق الملف الشخصي
      closeProfileModal();
      // تسجيل الخروج بعد ثانية إضافية
      setTimeout(function() { logOut(); }, 800);
    }, 1500);
  });

  footer.appendChild(saveBtn);
  box.appendChild(head);
  box.appendChild(body);
  box.appendChild(footer);
  overlay.appendChild(box);
  document.body.appendChild(overlay);

  overlay.addEventListener('click', function(e) { if (e.target === overlay) overlay.remove(); });
  document.getElementById('pwd-close-btn').addEventListener('click', function() { overlay.remove(); });

  // التركيز على حقل الرمز القديم
  setTimeout(function() {
    var oldInput = document.getElementById('pwd-old');
    if (oldInput) oldInput.focus();
  }, 150);
}
window.openChangePasswordModal = openChangePasswordModal;

// ===== نافذة حذف الحساب =====
function openDeleteAccountModal() {
  // التحقق: فقط للمسجلين
  if (!currentUser || currentUser.role === 'زائر') {
    var guestOv = document.getElementById('del-guest-overlay');
    if (guestOv) guestOv.remove();
    var ov = document.createElement('div');
    ov.id = 'del-guest-overlay';
    ov.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.55);padding:16px;';
    var bx = document.createElement('div');
    bx.style.cssText = 'background:#fff;border-radius:22px;overflow:hidden;width:100%;max-width:380px;box-shadow:0 24px 64px rgba(0,0,0,0.3);';
    bx.innerHTML =
      '<div style="background:linear-gradient(135deg,#fff1f2,#fee2e2);padding:30px 24px 24px;text-align:center;">'
      + '<div style="width:70px;height:70px;border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;margin:0 auto 16px;box-shadow:0 4px 16px rgba(239,68,68,0.2);"><i class="fas fa-trash" style="color:#ef4444;font-size:28px;"></i></div>'
      + '<div style="font-size:18px;font-weight:800;color:#1e293b;margin-bottom:8px;">هذه الميزة للأعضاء فقط</div>'
      + '<div style="font-size:13px;color:#64748b;line-height:1.7;">يجب أن يكون لديك حساب مسجّل لحذف الحساب.<br>أنت حالياً تدخل كـ<strong style="color:#ef4444;">زائر</strong>.</div>'
      + '</div>'
      + '<div style="padding:18px 20px 22px;">'
      + '<button onclick="document.getElementById(\'del-guest-overlay\').remove()" style="width:100%;padding:13px;background:linear-gradient(135deg,#ef4444,#dc2626);color:white;border:none;border-radius:12px;font-size:15px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;">حسناً، فهمت</button>'
      + '</div>';
    ov.appendChild(bx);
    ov.addEventListener('click', function(e) { if (e.target === ov) ov.remove(); });
    document.body.appendChild(ov);
    return;
  }

  // التحقق إذا كان الحساب مجدول للحذف بالفعل
  var isScheduled = currentUser.deleteScheduled === true;

  var oldOv = document.getElementById('delete-account-overlay');
  if (oldOv) oldOv.remove();

  var overlay = document.createElement('div');
  overlay.id = 'delete-account-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.55);padding:16px;';

  var box = document.createElement('div');
  box.style.cssText = 'background:#fff;border-radius:22px;overflow:hidden;width:100%;max-width:380px;max-height:calc(100dvh - 40px);box-shadow:0 24px 64px rgba(0,0,0,0.3);';

  // رأس النافذة
  var head = document.createElement('div');
  head.style.cssText = 'background:#ffffff;padding:12px 16px 10px;text-align:center;position:relative;border-bottom:1px solid #f1f5f9;';

  // زر X
  var closeX = document.createElement('button');
  closeX.style.cssText = 'position:absolute;top:14px;left:14px;width:32px;height:32px;border-radius:50%;background:rgba(0,0,0,0.08);border:none;color:#64748b;font-size:14px;cursor:pointer;display:flex;align-items:center;justify-content:center;';
  closeX.innerHTML = '<i class="fas fa-times"></i>';
    closeX.addEventListener('click', function() { overlay.remove(); });
  head.appendChild(closeX);

  if (!isScheduled) {
    // -- حالة: لم يُجدول بعد --
    var headContent = document.createElement('div');
    headContent.innerHTML = '<div style="display:flex;align-items:center;gap:8px;justify-content:center;margin-bottom:2px;">'
      + '<div style="width:32px;height:32px;border-radius:9px;background:#f1f5f9;border:1.5px solid #e2e8f0;display:flex;align-items:center;justify-content:center;flex-shrink:0;"><i class="fas fa-user-slash" style="color:#64748b;font-size:15px;"></i></div>'
      + '<div style="font-size:13px;font-weight:800;color:#1e293b;">حذف الحساب</div>'
      + '</div>';
    head.appendChild(closeX);
    head.appendChild(headContent);

    var body = document.createElement('div');
    body.style.cssText = 'padding:16px 20px 8px;';

    // الرسالة البسيطة
    var msg = document.createElement('div');
    msg.style.cssText = 'background:linear-gradient(135deg,#fff1f2,#fee2e2);border:1.5px solid rgba(239,68,68,0.2);border-radius:14px;padding:18px;text-align:center;margin-bottom:14px;';
    msg.innerHTML =
      '<div style="font-size:32px;margin-bottom:10px;">⚠️</div>'
      + '<div style="font-size:15px;font-weight:800;color:#991b1b;line-height:1.6;">سوف يُحذف حسابك بعد <span style="color:#ef4444;">7 أيام</span></div>';
    body.appendChild(msg);

    // زر الموافقة
    var footer = document.createElement('div');
    footer.style.cssText = 'padding:0 24px 24px;display:flex;flex-direction:column;gap:10px;';

    var confirmBtn = document.createElement('button');
    confirmBtn.style.cssText = 'width:100%;padding:14px;background:linear-gradient(135deg,#ef4444,#dc2626);color:white;border:none;border-radius:13px;font-size:15px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;box-shadow:0 4px 14px rgba(239,68,68,0.35);display:flex;align-items:center;justify-content:center;gap:9px;transition:all 0.2s;';
    confirmBtn.innerHTML = '<i class="fas fa-trash"></i> موافق، احذف حسابي بعد 7 أيام';
    confirmBtn.addEventListener('mouseover', function() { this.style.transform = 'translateY(-2px)'; this.style.boxShadow = '0 7px 20px rgba(239,68,68,0.45)'; });
    confirmBtn.addEventListener('mouseout', function() { this.style.transform = 'translateY(0)'; this.style.boxShadow = '0 4px 14px rgba(239,68,68,0.35)'; });
    confirmBtn.addEventListener('click', function() {
      // جدولة الحذف
      currentUser.deleteScheduled = true;
      currentUser.deleteScheduledAt = Date.now();
      currentUser.deleteAt = Date.now() + (7 * 24 * 60 * 60 * 1000);
      var memberObj = members.find(function(m) { return m.id === currentUser.id; });
      if (memberObj) { memberObj.deleteScheduled = true; memberObj.deleteAt = currentUser.deleteAt; }
      saveUserData();
      showNotificationMessage('تنبيه', 'تم جدولة حذف حسابك بعد 7 أيام. يمكنك إلغاء الطلب في أي وقت.', 'info');
      // إعادة رسم النافذة بحالة الإلغاء
      overlay.remove();
      openDeleteAccountModal();
    });

    var cancelBtn = document.createElement('button');
    cancelBtn.style.cssText = 'width:100%;padding:12px;background:transparent;border:1.5px solid #e2e8f0;border-radius:13px;font-size:14px;font-weight:700;color:#64748b;cursor:pointer;font-family:Almarai,sans-serif;transition:all 0.2s;';
    cancelBtn.textContent = 'لا، أريد البقاء 😊';
    cancelBtn.addEventListener('mouseover', function() { this.style.background = '#f0fdf4'; this.style.borderColor = '#22c55e'; this.style.color = '#16a34a'; });
    cancelBtn.addEventListener('mouseout', function() { this.style.background = 'transparent'; this.style.borderColor = '#e2e8f0'; this.style.color = '#64748b'; });
    cancelBtn.addEventListener('click', function() { overlay.remove(); });

    footer.appendChild(confirmBtn);
    footer.appendChild(cancelBtn);
    box.appendChild(head);
    box.appendChild(body);
    box.appendChild(footer);

  } else {
    // -- حالة: مُجدول للحذف --
    var deleteAt = new Date(currentUser.deleteAt);
    var daysLeft = Math.ceil((currentUser.deleteAt - Date.now()) / (1000 * 60 * 60 * 24));
    daysLeft = Math.max(0, daysLeft);

    var headContent2 = document.createElement('div');
    headContent2.innerHTML = '<div style="display:flex;align-items:center;gap:8px;justify-content:center;margin-bottom:2px;">'
      + '<div style="width:32px;height:32px;border-radius:9px;background:#f1f5f9;border:1.5px solid #e2e8f0;display:flex;align-items:center;justify-content:center;flex-shrink:0;"><i class="fas fa-clock" style="color:#64748b;font-size:15px;"></i></div>'
      + '<div style="font-size:13px;font-weight:800;color:#1e293b;">حذف الحساب مُجدول</div>'
      + '</div>';
    head.appendChild(closeX);
    head.appendChild(headContent2);

    var body2 = document.createElement('div');
    body2.style.cssText = 'padding:22px 24px 8px;';

    var msg2 = document.createElement('div');
    msg2.style.cssText = 'background:linear-gradient(135deg,#fff7ed,#ffedd5);border:1.5px solid rgba(249,115,22,0.25);border-radius:16px;padding:20px;text-align:center;margin-bottom:18px;';
    msg2.innerHTML =
      '<div style="font-size:26px;margin-bottom:12px;">⏳</div>'
      + '<div style="font-size:15px;font-weight:800;color:#9a3412;line-height:1.6;margin-bottom:7px;">حسابك سيُحذف خلال <span style="color:#ef4444;font-size:22px;">' + daysLeft + '</span> يوم</div>'
      + '<div style="font-size:12px;color:#78350f;">تاريخ الحذف: ' + deleteAt.toLocaleDateString('ar') + '</div>'
      + '<div style="margin:12px 0;height:1px;background:rgba(249,115,22,0.2);"></div>'
      + '<div style="font-size:13px;color:#92400e;font-weight:700;">هل غيّرت رأيك؟ يمكنك إلغاء طلب الحذف الآن 💙</div>';
    body2.appendChild(msg2);

    var footer2 = document.createElement('div');
    footer2.style.cssText = 'padding:0 24px 24px;display:flex;flex-direction:column;gap:10px;';

    // زر إلغاء الحذف
    var cancelDeleteBtn = document.createElement('button');
    cancelDeleteBtn.style.cssText = 'width:100%;padding:14px;background:linear-gradient(135deg,#22c55e,#16a34a);color:white;border:none;border-radius:13px;font-size:15px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;box-shadow:0 4px 14px rgba(34,197,94,0.35);display:flex;align-items:center;justify-content:center;gap:9px;transition:all 0.2s;';
    cancelDeleteBtn.innerHTML = '<i class="fas fa-undo"></i> إلغاء حذف الحساب 💚';
    cancelDeleteBtn.addEventListener('mouseover', function() { this.style.transform = 'translateY(-2px)'; this.style.boxShadow = '0 7px 20px rgba(34,197,94,0.45)'; });
    cancelDeleteBtn.addEventListener('mouseout', function() { this.style.transform = 'translateY(0)'; this.style.boxShadow = '0 4px 14px rgba(34,197,94,0.35)'; });
    cancelDeleteBtn.addEventListener('click', function() {
      delete currentUser.deleteScheduled;
      delete currentUser.deleteScheduledAt;
      delete currentUser.deleteAt;
      var memberObj = members.find(function(m) { return m.id === currentUser.id; });
      if (memberObj) { delete memberObj.deleteScheduled; delete memberObj.deleteAt; }
      saveUserData();
      cancelDeleteBtn.innerHTML = '<i class="fas fa-check"></i> تم إلغاء طلب الحذف بنجاح! 🎉';
      cancelDeleteBtn.style.background = 'linear-gradient(135deg,#3b82f6,#1d4ed8)';
      showNotificationMessage('نجاح', 'تم إلغاء طلب حذف حسابك. يسعدنا بقاؤك معنا! 🤍', 'success');
      setTimeout(function() { overlay.remove(); }, 1500);
    });

    var closeBtn2 = document.createElement('button');
    closeBtn2.style.cssText = 'width:100%;padding:12px;background:transparent;border:1.5px solid #e2e8f0;border-radius:13px;font-size:14px;font-weight:700;color:#64748b;cursor:pointer;font-family:Almarai,sans-serif;transition:all 0.2s;';
    closeBtn2.textContent = 'إغلاق';
    closeBtn2.addEventListener('click', function() { overlay.remove(); });

    footer2.appendChild(cancelDeleteBtn);
    footer2.appendChild(closeBtn2);
    box.appendChild(head);
    box.appendChild(body2);
    box.appendChild(footer2);
  }

  overlay.appendChild(box);
  document.body.appendChild(overlay);
  overlay.addEventListener('click', function(e) { if (e.target === overlay) overlay.remove(); });
}
window.openDeleteAccountModal = openDeleteAccountModal;

// ===== تنظيف نص الحالة =====
function sanitizeStatusText(text) {
  if (!text) return '';
  return String(text).trim().substring(0, 30);
}
window.sanitizeStatusText = sanitizeStatusText;

// ===== تنبيه جدولة الحذف في الهيدر =====
function checkDeleteScheduledBanner() {
  if (!currentUser || !currentUser.deleteScheduled) {
    var old = document.getElementById('delete-scheduled-banner');
    if (old) old.remove();
    return;
  }
  var existing = document.getElementById('delete-scheduled-banner');
  if (existing) return;
  var daysLeft = Math.ceil((currentUser.deleteAt - Date.now()) / (1000 * 60 * 60 * 24));
  daysLeft = Math.max(0, daysLeft);
  var banner = document.createElement('div');
  banner.id = 'delete-scheduled-banner';
  banner.style.cssText = 'position:fixed;top:56px;left:0;right:0;z-index:900;background:linear-gradient(135deg,#ef4444,#dc2626);color:white;padding:10px 16px;display:flex;align-items:center;justify-content:space-between;gap:10px;font-family:Almarai,sans-serif;font-size:13px;font-weight:700;box-shadow:0 4px 12px rgba(239,68,68,0.35);';
  banner.innerHTML =
    '<div style="display:flex;align-items:center;gap:9px;">'
    + '<i class="fas fa-trash" style="font-size:15px;"></i>'
    + '<span>حسابك مُجدول للحذف خلال <strong>' + daysLeft + ' يوم</strong></span>'
    + '</div>'
    + '<button onclick="openDeleteAccountModal()" style="background:rgba(255,255,255,0.25);border:1.5px solid rgba(255,255,255,0.5);color:white;padding:5px 14px;border-radius:20px;font-family:Almarai,sans-serif;font-size:12px;font-weight:800;cursor:pointer;white-space:nowrap;">إلغاء الحذف</button>';
  var chatApp = document.getElementById('chat-app');
  if (chatApp) chatApp.insertAdjacentElement('afterbegin', banner);
}
window.checkDeleteScheduledBanner = checkDeleteScheduledBanner;

// ===== نافذة منبثقة للأعضاء (عند الضغط على الصورة) =====
function showMemberPopup(member) {
  if (!member) return;
  const old = document.getElementById('member-popup-overlay');
  if (old) old.remove();

  const isMe = member.id === currentUser?.id;
  if (isMe) { showSelfListPopup(); return; }

  const coverBg = member.coverUrl ? 'url(' + member.coverUrl + ')' : '#cbd5e1';
  const avatarContent = member.avatarUrl
    ? '<img src="' + member.avatarUrl + '" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">'
    : ((member.gender === 'boy') ? '<img src="https://www.ap9ap.com/default_images/avatar/default_male.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">'
    : (member.gender === 'girl') ? '<img src="https://www.ap9ap.com/default_images/avatar/default_female.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">'
    : getInitials(member.name));

  const genderText = member.gender === 'boy' ? '♂ ذكر' : member.gender === 'girl' ? '♀ أنثى' : '';
  const ageText = member.age ? member.age + ' سنة' : '';
  const countryObj = member.country ? WORLD_COUNTRIES.find(function(c){ return c.code === member.country; }) : null;
  const countryText = countryObj ? countryObj.flag + ' ' + countryObj.name : '';
  const popupInfoHtml = buildMemberPopupInfoHtml(genderText, ageText, countryText);

  // هل يمكن للمستخدم الحالي إصدار أوامر إدارية؟
  var myRole = currentUser ? (currentUser.role || 'زائر') : 'زائر';
  var canIssueCommands = (myRole === 'مالك' || myRole === 'سوبر' || myRole === 'أدمن');

  const popup = document.createElement('div');
  popup.id = 'member-popup-overlay';
  popup.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:999999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.45);pointer-events:auto;';

  popup.innerHTML = `
    <div style="
      background:#fff;
      border-radius:18px;
      overflow:hidden;
      width:72%;
      max-width:220px;
      position:relative;
      box-shadow:0 14px 40px rgba(0,0,0,0.26);
      pointer-events:auto;
    ">
      <!-- زر الإغلاق -->
      <button onclick="document.getElementById('member-popup-overlay').remove()" style="
        position:absolute;top:9px;left:9px;z-index:20;
        width:28px;height:28px;border-radius:50%;
        background:rgba(0,0,0,0.32);border:none;color:white;
        font-size:12px;cursor:pointer;
        display:flex;align-items:center;justify-content:center;
        transition:background 0.2s;
      " onmouseover="this.style.background='rgba(239,68,68,0.72)'" onmouseout="this.style.background='rgba(0,0,0,0.32)'">
        <i class="fas fa-times"></i>
      </button>

      <!-- الغلاف -->
      <div style="
        min-height:175px;
        background:${coverBg};
        background-size:cover;
        background-position:center;
        position:relative;
        cursor:default;
        display:flex;
        flex-direction:column;
        align-items:center;
        justify-content:flex-end;
        padding-bottom:12px;
      ">
        <div style="position:absolute;bottom:0;left:0;right:0;height:110px;background:linear-gradient(to top,rgba(0,0,0,0.68),transparent);pointer-events:none;"></div>

        <!-- الأفاتار -->
        <div style="position:relative;z-index:5;margin-bottom:5px;" onclick="event.stopPropagation()">
          <div class="member-avatar avsex ${member.gender}" style="
            ${member.avatarUrl ? 'background:' + member.color + ';' : buildDefaultAvatarStyle(member.gender, member.color)}
            width:60px;height:60px;font-size:22px;
            border:2.5px solid rgba(255,255,255,0.85);
            box-shadow:0 3px 12px rgba(0,0,0,0.28);
            margin:0;
          ">${avatarContent}${buildLevelBadge(member.xp || 0)}</div>
        </div>

        <!-- الاسم والدور -->
        <div style="position:relative;z-index:5;text-align:center;padding:0 12px;">
          <div id="mmp-name-el" style="font-size:14px;font-weight:900;color:white;text-shadow:0 2px 6px rgba(0,0,0,0.5);${member.nameFont ? 'font-family:"' + member.nameFont + '",Almarai,sans-serif;' : ''}white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">${escapeHtml(member.name)}</div>
          <div style="font-size:10px;color:rgba(255,255,255,0.72);margin-top:1px;font-weight:600;">${member.role || 'عضو'}</div>
        </div>

        <!-- شارات المعلومات -->
        ${popupInfoHtml}
      </div>

      <!-- الأزرار -->
      <div style="padding:8px 12px 12px;display:flex;flex-direction:column;gap:6px;background:#fff;">

        <!-- عرض الملف الشخصي -->
        <button onclick="document.getElementById('member-popup-overlay').remove(); showMemberProfile(members.find(function(m){return m.id==='${member.id}';}) || ${JSON.stringify(member).replace(/"/g, '&quot;')});" style="
          background:transparent;color:#1e293b;border:1.5px solid #e2e8f0;
          border-radius:10px;padding:9px 12px;
          font-family:Almarai,sans-serif;font-size:13px;font-weight:800;
          cursor:pointer;display:flex;align-items:center;gap:8px;
          transition:all 0.2s;width:100%;
        " onmouseover="this.style.background='#f8fafc';this.style.borderColor='#94a3b8'" onmouseout="this.style.background='transparent';this.style.borderColor='#e2e8f0'">
          <i class="fas fa-user-circle" style="font-size:15px;color:#64748b;flex-shrink:0;"></i>
          <span>عرض الملف الشخصي</span>
        </button>

        <!-- زر الأوامر - يظهر فقط للمالك والسوبر والأدمن -->
        ${canIssueCommands ? `
        <button onclick="document.getElementById('member-popup-overlay').remove(); showAdminCommandsPopup('${member.id}');" style="
          background:linear-gradient(135deg,rgba(239,68,68,0.07),rgba(220,38,38,0.04));color:#ef4444;border:1.5px solid rgba(239,68,68,0.25);
          border-radius:10px;padding:9px 12px;
          font-family:Almarai,sans-serif;font-size:13px;font-weight:800;
          cursor:pointer;display:flex;align-items:center;gap:8px;
          transition:all 0.2s;width:100%;
        " onmouseover="this.style.background='rgba(239,68,68,0.12)';this.style.borderColor='rgba(239,68,68,0.5)'" onmouseout="this.style.background='linear-gradient(135deg,rgba(239,68,68,0.07),rgba(220,38,38,0.04))';this.style.borderColor='rgba(239,68,68,0.25)'">
          <i class="fas fa-shield-alt" style="font-size:14px;flex-shrink:0;"></i>
          <span>الأوامر الإدارية</span>
        </button>` : ''}

      </div>
    </div>
  `;

  document.body.appendChild(popup);

  function handleOutsideClickMember(e) {
    const popupEl = document.getElementById('member-popup-overlay');
    if (!popupEl) { document.removeEventListener('click', handleOutsideClickMember, true); return; }
    if (popupEl.contains(e.target)) return;
    popupEl.remove();
    document.removeEventListener('click', handleOutsideClickMember, true);
  }
  setTimeout(function() {
    document.addEventListener('click', handleOutsideClickMember, true);
  }, 50);

  setTimeout(function() {
    var nameEl = document.getElementById('mmp-name-el');
    if (nameEl) {
      applySparkleToElement(nameEl, member.nameSparkle || 'none', 'white', member.nameFont, member.nameFontWeight);
    }
  }, 60);
}
window.showMemberPopup = showMemberPopup;

// ===== قائمة hamburger الملف الشخصي =====
function showProfileHamburgerMenu(e, memberId) {
  e.stopPropagation();
  // إذا كانت القائمة مفتوحة بالفعل → أغلقها
  const existing = document.getElementById('profile-hamburger-menu');
  if (existing) { existing.remove(); return; }

  const member = members.find(function(m) { return m.id === memberId; }) || { id: memberId };
  const isMe = memberId === currentUser?.id;

  const menu = document.createElement('div');
  menu.id = 'profile-hamburger-menu';
  menu.style.cssText = 'position:fixed;top:52px;left:10px;z-index:99999;background:#fff;border-radius:14px;box-shadow:0 8px 28px rgba(0,0,0,0.16);border:1px solid #e2e8f0;min-width:170px;max-width:200px;overflow:hidden;animation:hamburgerIn 0.2s cubic-bezier(0.34,1.56,0.64,1);';

  const items = isMe ? [
    { icon: 'fa-share-alt',    label: 'مشاركة الملف', action: function() { showNotificationMessage('مشاركة', 'تم نسخ رابط الملف ✔️', 'success'); } },
    { icon: 'fa-sign-out-alt', label: 'تسجيل خروج',  action: function() { closeProfileModal(); logOut(); } },
  ] : [
    { icon: 'fa-comment-dots', label: 'رسالة خاصة',   action: function() { closeProfileModal(); openPrivateChat(memberId); } },
    { icon: 'fa-user-plus',   label: 'طلب صداقة',    action: function() { addFriend(memberId); } },
    { icon: 'fa-gift',        label: 'إرسال هدية',   action: function() { showSendGiftModal(memberId); } },
    { icon: 'fa-coins',       label: 'إرسال ذهب',    action: function() { showSendGoldModal(memberId); } },
    { icon: 'fa-ban',         label: 'تجاهل',         action: function() { if (!blockedUsers.includes(memberId)) blockedUsers.push(memberId); showNotificationMessage('تجاهل', 'تمت إضافة المستخدم للتجاهل 🚫', 'info'); } },
  ];

  items.forEach(function(item, idx) {
    const row = document.createElement('div');
    row.style.cssText = 'display:flex;align-items:center;gap:10px;padding:11px 14px;cursor:pointer;transition:background 0.15s;font-size:13px;font-weight:700;color:#1e293b;font-family:Almarai,sans-serif;' + (idx < items.length - 1 ? 'border-bottom:1px solid #f1f5f9;' : '');
    row.innerHTML = '<i class="fas ' + item.icon + '" style="color:#6b7280;font-size:14px;width:18px;text-align:center;flex-shrink:0;"></i>'
      + '<span>' + item.label + '</span>';
    row.addEventListener('mouseover', function() { this.style.background = '#f8fafc'; });
    row.addEventListener('mouseout',  function() { this.style.background = 'transparent'; });
    row.addEventListener('click', function(ev) { ev.stopPropagation(); menu.remove(); item.action(); });
    menu.appendChild(row);
  });

  document.body.appendChild(menu);

  // إغلاق عند الضغط في أي مكان خارج النافذة
  function closeMenu(ev) {
    const m = document.getElementById('profile-hamburger-menu');
    if (!m) { document.removeEventListener('click', closeMenu, true); return; }
    if (m.contains(ev.target)) return;
    m.remove();
    document.removeEventListener('click', closeMenu, true);
  }
  setTimeout(function() {
    document.addEventListener('click', closeMenu, true);
  }, 50);
}
window.showProfileHamburgerMenu = showProfileHamburgerMenu;

function reportProfileMember(memberId) {
  const member = members.find(function(m) { return m.id === memberId; });
  const name = member ? member.name : 'المستخدم';
  showNotificationMessage('بلاغ', 'تم الإبلاغ عن ' + name + ' بنجاح، سيتم مراجعته من قِبَل الإدارة ✅', 'success');
}
window.reportProfileMember = reportProfileMember;

// ===== نافذة الأوامر للعضو (محسّنة حسب الرتبة) =====
function showMemberCommands(memberId) {
  var old = document.getElementById('member-popup-overlay');
  if (old) old.remove();

  var member = members.find(function(m) { return m.id === memberId; });
  if (!member) return;

  var isMe = memberId === (currentUser && currentUser.id);
  var myRole = currentUser ? (currentUser.role || 'زائر') : 'زائر';
  var RANK_ORDER_CMD = { 'مالك': 1, 'سوبر': 2, 'أدمن': 3, 'مشرف': 4, 'ملكي': 5, 'ماسي': 6, 'عضو': 7, 'زائر': 8 };
  var myRankNum     = RANK_ORDER_CMD[myRole] || 8;
  var targetRankNum = RANK_ORDER_CMD[member.role] || 8;
  var canAdmin      = myRankNum <= 3; // مالك/سوبر/أدمن
  var canManage     = myRankNum <= 4; // + مشرف
  var isFriend      = friends.some(function(f) { return f.id === memberId; });

  var cmdsOverlay = document.createElement('div');
  cmdsOverlay.id = 'member-cmds-overlay';
  cmdsOverlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:9999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.45);padding:16px;';

  var box = document.createElement('div');
  box.style.cssText = 'background:#fff;border-radius:18px;overflow:hidden;width:100%;max-width:240px;box-shadow:0 12px 36px rgba(0,0,0,0.22);';

  // ===== هيدر النافذة =====
  var rankCfg = RANK_CONFIG[member.role] || {};
  var head = document.createElement('div');
  head.style.cssText = 'background:linear-gradient(135deg,#1e293b,#0f172a);padding:13px 14px;display:flex;align-items:center;gap:10px;';
  head.innerHTML =
    '<div class="member-avatar avsex ' + member.gender + '" style="' + (member.avatarUrl ? 'background:' + member.color + ';' : buildDefaultAvatarStyle(member.gender, member.color)) + 'width:38px;height:38px;font-size:15px;flex-shrink:0;">'
    + (member.avatarUrl ? '<img src="' + member.avatarUrl + '" style="width:100%;height:100%;border-radius:50%;object-fit:cover;z-index:1;">' : ((member.gender === 'boy') ? '<img src="https://www.ap9ap.com/default_images/avatar/default_male.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">' : (member.gender === 'girl') ? '<img src="https://www.ap9ap.com/default_images/avatar/default_female.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">' : getInitials(member.name)))
    + '</div>'
    + '<div style="flex:1;min-width:0;">'
    + '<div style="font-size:13px;font-weight:900;color:white;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHtml(member.name) + '</div>'
    + '<div style="font-size:10px;color:rgba(255,255,255,0.55);margin-top:1px;display:flex;align-items:center;gap:4px;">' + (rankCfg.icon || '👤') + ' ' + (member.role || 'عضو') + '</div>'
    + '</div>'
    + '<button onclick="document.getElementById(\'member-cmds-overlay\').remove()" style="width:28px;height:28px;border-radius:50%;background:rgba(255,255,255,0.1);border:none;color:rgba(255,255,255,0.7);font-size:12px;cursor:pointer;display:flex;align-items:center;justify-content:center;"><i class="fas fa-times"></i></button>';

  // ===== بناء قائمة الأوامر حسب الرتبة =====
  var cmds = [];

  // --- أوامر متاحة للجميع ---
  if (!isMe) {
    cmds.push({ icon: 'fa-user-circle', color: '#3b82f6',  bg: '#eff6ff',  label: 'الملف الشخصي',  action: function() { cmdsOverlay.remove(); showMemberProfile(members.find(function(m){ return m.id===memberId; }) || member); } });
    cmds.push({ icon: 'fa-comment-dots', color: '#22c55e', bg: '#f0fdf4',  label: 'رسالة خاصة',    action: function() { cmdsOverlay.remove(); openPrivateChat(memberId); } });
    if (!isFriend) {
      cmds.push({ icon: 'fa-user-plus',  color: '#8b5cf6', bg: '#f5f3ff',  label: 'طلب صداقة',      action: function() { cmdsOverlay.remove(); addFriend(memberId); } });
    } else {
      cmds.push({ icon: 'fa-user-check', color: '#22c55e', bg: '#f0fdf4',  label: 'صديق ✔',         action: function() { cmdsOverlay.remove(); showNotificationMessage('معلومة', member.name + ' موجود في قائمة أصدقائك 💚', 'info'); } });
    }
    cmds.push({ icon: 'fa-gift',         color: '#f59e0b', bg: '#fefce8',  label: 'إرسال هدية',     action: function() { cmdsOverlay.remove(); showSendGiftModal(memberId); } });
    cmds.push({ icon: 'fa-coins',        color: '#eab308', bg: '#fefce8',  label: 'إرسال ذهب',      action: function() { cmdsOverlay.remove(); showSendGoldModal(memberId); } });
  }

  // --- نسخ الاسم (متاح للجميع) ---
  cmds.push({ icon: 'fa-copy', color: '#64748b', bg: '#f8fafc', label: 'نسخ الاسم', action: function() {
    cmdsOverlay.remove();
    navigator.clipboard.writeText(member.name).then(function() {
      showChatNotifBanner('fa-copy', '#64748b', 'تم النسخ', 'تم نسخ اسم ' + member.name);
    }).catch(function() { showNotificationMessage('خطأ', 'فشل النسخ', 'error'); });
  }});

  // --- إشارة (mention) في الشات ---
  if (!isMe) {
    cmds.push({ icon: 'fa-at', color: '#0891b2', bg: '#ecfeff', label: 'الإشارة في الشات', action: function() {
      cmdsOverlay.remove();
      var input = document.getElementById('message-input');
      if (input) { input.value = '@' + member.name + ' ' + (input.value || ''); input.focus(); }
    }});
  }

  // --- تجاهل (للجميع) ---
  if (!isMe) {
    cmds.push({ icon: 'fa-ban', color: '#94a3b8', bg: '#f1f5f9', label: 'تجاهل', action: function() { cmdsOverlay.remove(); if (!blockedUsers.includes(memberId)) blockedUsers.push(memberId); showNotificationMessage('تجاهل', 'تمت إضافة ' + member.name + ' للتجاهل 🚫', 'info'); } });
  }

  // --- فاصل الإدارة ---
  if (!isMe && canManage && targetRankNum > myRankNum) {
    cmds.push({ isDivider: true, label: '⚙️ أوامر إدارية' });

    // كتم
    var isMuted = member.isMuted;
    cmds.push({ icon: isMuted ? 'fa-microphone' : 'fa-microphone-slash', color: isMuted ? '#22c55e' : '#ef4444', bg: isMuted ? '#f0fdf4' : '#fff1f2',
      label: isMuted ? 'فك الكتم' : 'كتم العضو',
      action: function() { cmdsOverlay.remove(); if (typeof adminMuteUser === 'function') adminMuteUser(memberId); }
    });

    // طرد
    cmds.push({ icon: 'fa-door-open', color: '#f97316', bg: '#fff7ed', label: 'طرد من الغرفة',
      action: function() { cmdsOverlay.remove(); if (typeof adminKickUser === 'function') adminKickUser(memberId); }
    });

    // تحذير
    cmds.push({ icon: 'fa-exclamation-triangle', color: '#f59e0b', bg: '#fefce8', label: 'تحذير',
      action: function() { cmdsOverlay.remove(); if (typeof adminWarnUser === 'function') adminWarnUser(memberId); }
    });
  }

  // --- أوامر مالك/سوبر فقط ---
  if (!isMe && canAdmin && targetRankNum > myRankNum) {
    cmds.push({ icon: 'fa-crown', color: '#d97706', bg: '#fefce8', label: 'تغيير الرتبة',
      action: function() { cmdsOverlay.remove(); if (typeof adminChangeRank === 'function') adminChangeRank(memberId); }
    });
    cmds.push({ icon: 'fa-user-edit', color: '#3b82f6', bg: '#eff6ff', label: 'تغيير الاسم',
      action: function() { cmdsOverlay.remove(); if (typeof adminChangeUsername === 'function') adminChangeUsername(memberId); }
    });
    cmds.push({ icon: 'fa-ban', color: '#dc2626', bg: '#fff1f2', label: 'حظر العضو',
      action: function() { cmdsOverlay.remove(); if (typeof adminBanUser === 'function') adminBanUser(memberId); }
    });
  }

  // ===== رسم القائمة =====
  var list = document.createElement('div');
  list.style.cssText = 'max-height:65vh;overflow-y:auto;';

  cmds.forEach(function(cmd, idx) {
    if (cmd.isDivider) {
      var div2 = document.createElement('div');
      div2.style.cssText = 'display:flex;align-items:center;gap:8px;padding:7px 14px 4px;font-size:10px;font-weight:800;color:#94a3b8;background:#f8fafc;border-top:1px solid #f1f5f9;border-bottom:1px solid #f1f5f9;margin-top:2px;';
      div2.textContent = cmd.label;
      list.appendChild(div2);
      return;
    }
    var row = document.createElement('div');
    row.style.cssText = 'display:flex;align-items:center;gap:12px;padding:10px 14px;cursor:pointer;transition:background 0.15s;border-bottom:1px solid #f8fafc;';
    row.innerHTML =
      '<div style="width:32px;height:32px;border-radius:9px;background:' + cmd.bg + ';display:flex;align-items:center;justify-content:center;flex-shrink:0;">'
      + '<i class="fas ' + cmd.icon + '" style="color:' + cmd.color + ';font-size:13px;"></i>'
      + '</div>'
      + '<span style="font-size:13px;font-weight:700;color:#1e293b;">' + cmd.label + '</span>';
    row.addEventListener('mouseover', function() { this.style.background = '#f8fafc'; });
    row.addEventListener('mouseout',  function() { this.style.background = 'transparent'; });
    row.addEventListener('click', cmd.action);
    list.appendChild(row);
  });

  box.appendChild(head);
  box.appendChild(list);
  cmdsOverlay.appendChild(box);
  document.body.appendChild(cmdsOverlay);

  cmdsOverlay.addEventListener('click', function(e) {
    if (e.target === cmdsOverlay) cmdsOverlay.remove();
  });
}
window.showMemberCommands = showMemberCommands;

// ===== نافذة الأوامر الإدارية السريعة =====
function showAdminCommandsPopup(memberId) {
  var old = document.getElementById('admin-cmds-popup-overlay');
  if (old) old.remove();

  var member = members.find(function(m) { return m.id === memberId; });
  if (!member) return;

  var isMuted = !!(member.isMuted || (window.mutedUsers && mutedUsers.find(function(u){ return u.id === memberId; })));

  var overlay = document.createElement('div');
  overlay.id = 'admin-cmds-popup-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.4);';

  var box = document.createElement('div');
  box.style.cssText = 'background:#fff;border-radius:14px;overflow:hidden;width:220px;box-shadow:0 8px 28px rgba(0,0,0,0.18);';

  // --- هيدر مختصر ---
  var head = document.createElement('div');
  head.style.cssText = 'display:flex;align-items:center;gap:8px;padding:10px 12px;background:#f8fafc;border-bottom:1px solid #e2e8f0;';

  var avEl = document.createElement('div');
  avEl.className = 'member-avatar avsex ' + member.gender;
  avEl.style.cssText = (member.avatarUrl ? 'background:' + member.color + ';' : buildDefaultAvatarStyle(member.gender, member.color)) + 'width:32px;height:32px;font-size:13px;flex-shrink:0;';
  avEl.innerHTML = member.avatarUrl
    ? '<img src="' + member.avatarUrl + '" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">'
    : (member.gender === 'boy' ? '<i class="fas fa-male" style="font-size:12px;color:white;"></i>' : member.gender === 'girl' ? '<i class="fas fa-female" style="font-size:12px;color:white;"></i>' : getInitials(member.name));

  var nameDiv = document.createElement('div');
  nameDiv.style.cssText = 'flex:1;min-width:0;';
  nameDiv.innerHTML = '<div style="font-size:12px;font-weight:800;color:#1e293b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHtml(member.name) + '</div>'
    + '<div style="font-size:10px;color:#94a3b8;">' + (member.role || 'عضو') + '</div>';

  var closeBtn = document.createElement('button');
  closeBtn.style.cssText = 'width:24px;height:24px;border-radius:50%;background:#f1f5f9;border:none;color:#94a3b8;font-size:11px;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;';
  closeBtn.innerHTML = '<i class="fas fa-times"></i>';
  closeBtn.addEventListener('click', function(){ overlay.remove(); });

  head.appendChild(avEl);
  head.appendChild(nameDiv);
  head.appendChild(closeBtn);

    // --- الأزرار الثلاثة ---
  var btnsDiv = document.createElement('div');
  btnsDiv.style.cssText = 'padding:8px 10px;display:flex;flex-direction:column;gap:5px;';

  function makeActionBtn(icon, label, color, onClick) {
    var btn = document.createElement('button');
    btn.style.cssText = 'width:100%;padding:9px 12px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:9px;font-family:Almarai,sans-serif;font-size:12px;font-weight:800;color:' + color + ';cursor:pointer;display:flex;align-items:center;gap:8px;transition:background 0.15s;text-align:right;';
    btn.innerHTML = '<i class="fas ' + icon + '" style="font-size:13px;flex-shrink:0;"></i><span>' + label + '</span>';
    btn.addEventListener('mouseover', function(){ this.style.background = '#f1f5f9'; });
    btn.addEventListener('mouseout', function(){ this.style.background = '#f8fafc'; });
    btn.addEventListener('click', onClick);
    return btn;
  }

  // زر الكتم - يفتح اختيار المدة فقط (بدون نافذة مزدوجة)
  var muteBtn = makeActionBtn(
    isMuted ? 'fa-microphone' : 'fa-microphone-slash',
    isMuted ? 'فك الكتم' : 'كتم العضو',
    isMuted ? '#16a34a' : '#7c3aed',
    function() {
      overlay.remove();
      if (isMuted) {
        // فك الكتم مباشرة بدون نافذة
        member.isMuted = false;
        if (window.mutedUsers) {
          var mi2 = mutedUsers.findIndex(function(u){ return u.id === memberId; });
          if (mi2 !== -1) { mutedUsers.splice(mi2, 1); if (typeof savePunishmentsToStorage === 'function') savePunishmentsToStorage(); }
        }
        renderMembers();
        showChatNotifBanner('fa-microphone', '#22c55e', '🔊 تم فك الكتم', member.name + ' يمكنه الكلام الآن');
        if (typeof addSystemMessage === 'function') addSystemMessage('🔊 تم فك الكتم عن ' + member.name);
      } else {
        // فتح نافذة اختيار مدة الكتم فقط
        _showMuteDurationPicker(memberId);
      }
    }
  );

  // زر الطرد - يعمل مباشرة بدون نافذة إضافية
  var kickBtn = makeActionBtn(
    'fa-door-open', 'طرد من الغرفة', '#ea580c',
    function() {
      overlay.remove();
      member.status = 'kicked';
      if (window.kickedUsers && !kickedUsers.find(function(u){ return u.id === memberId; })) {
        kickedUsers.push({ id: member.id, name: member.name, gender: member.gender, color: member.color, role: member.role, reason: '', time: Date.now() });
        if (typeof savePunishmentsToStorage === 'function') savePunishmentsToStorage();
      }
      renderMembers();
      if (typeof addSystemMessage === 'function') addSystemMessage('🚪 تم طرد ' + member.name + ' من الغرفة');
      showChatNotifBanner('fa-door-open', '#ea580c', '🚪 تم الطرد', member.name + ' تم طرده من الغرفة');
    }
  );

  // زر الحظر - يعمل مباشرة بدون نافذة إضافية
  var banBtn = makeActionBtn(
    'fa-ban', 'حظر العضو', '#dc2626',
    function() {
      overlay.remove();
      member.status = 'banned';
      if (window.bannedUsers && !bannedUsers.find(function(u){ return u.id === memberId; })) {
        bannedUsers.push({ id: member.id, name: member.name, gender: member.gender, color: member.color, role: member.role, reason: '', time: Date.now() });
        if (typeof savePunishmentsToStorage === 'function') savePunishmentsToStorage();
      }
      if (window.blockedUsers && !blockedUsers.includes(memberId)) blockedUsers.push(memberId);
      renderMembers();
      if (typeof addSystemMessage === 'function') addSystemMessage('🚫 تم حظر ' + member.name + ' من قِبَل الإدارة');
      showChatNotifBanner('fa-ban', '#dc2626', '🚫 تم الحظر', member.name + ' تم حظره');
    }
  );

  btnsDiv.appendChild(muteBtn);
  btnsDiv.appendChild(kickBtn);
  btnsDiv.appendChild(banBtn);

  box.appendChild(head);
  box.appendChild(btnsDiv);
  overlay.appendChild(box);
  document.body.appendChild(overlay);

  overlay.addEventListener('click', function(e){ if (e.target === overlay) overlay.remove(); });
}
window.showAdminCommandsPopup = showAdminCommandsPopup;

// ===== نافذة اختيار مدة الكتم فقط =====
function _showMuteDurationPicker(memberId) {
  var member = members.find(function(m) { return m.id === memberId; });
  if (!member) return;

  var old = document.getElementById('mute-duration-overlay');
  if (old) old.remove();

  var overlay = document.createElement('div');
  overlay.id = 'mute-duration-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:9999999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.5);';

  var box = document.createElement('div');
  box.style.cssText = 'background:#fff;border-radius:16px;overflow:hidden;width:220px;box-shadow:0 8px 32px rgba(0,0,0,0.22);';

  var head = document.createElement('div');
  head.style.cssText = 'padding:12px 14px;border-bottom:1px solid #f1f5f9;display:flex;align-items:center;gap:8px;background:#f8fafc;';
  head.innerHTML = '<i class="fas fa-microphone-slash" style="color:#7c3aed;font-size:14px;"></i>'
    + '<span style="font-size:13px;font-weight:800;color:#1e293b;flex:1;">كتم: ' + escapeHtml(member.name) + '</span>'
    + '<button onclick="document.getElementById(\'mute-duration-overlay\').remove()" style="width:24px;height:24px;border-radius:50%;background:#f1f5f9;border:none;color:#94a3b8;font-size:11px;cursor:pointer;display:flex;align-items:center;justify-content:center;"><i class="fas fa-times"></i></button>';

  var body = document.createElement('div');
  body.style.cssText = 'padding:10px 12px 12px;display:flex;flex-direction:column;gap:6px;';

  var label = document.createElement('div');
  label.style.cssText = 'font-size:11px;font-weight:700;color:#64748b;margin-bottom:4px;';
  label.textContent = 'مدة الكتم:';

  var durations = [
    { label: 'غير محدد', value: '0' },
    { label: '5 دقائق', value: '5' },
    { label: '15 دقيقة', value: '15' },
    { label: '30 دقيقة', value: '30' },
    { label: 'ساعة واحدة', value: '60' },
    { label: '6 ساعات', value: '360' },
    { label: '24 ساعة', value: '1440' },
    { label: 'دائم', value: '-1' },
  ];

  body.appendChild(label);

  durations.forEach(function(d) {
    var btn = document.createElement('button');
    btn.style.cssText = 'width:100%;padding:8px 12px;background:#f8fafc;border:1px solid #e2e8f0;border-radius:8px;font-family:Almarai,sans-serif;font-size:12px;font-weight:700;color:#1e293b;cursor:pointer;text-align:right;transition:all 0.15s;';
    btn.textContent = d.label;
    btn.addEventListener('mouseover', function(){ this.style.background='#f0f0ff';this.style.borderColor='#7c3aed';this.style.color='#7c3aed'; });
    btn.addEventListener('mouseout', function(){ this.style.background='#f8fafc';this.style.borderColor='#e2e8f0';this.style.color='#1e293b'; });
    btn.addEventListener('click', function() {
      overlay.remove();
      member.isMuted = true;
      if (window.mutedUsers && !mutedUsers.find(function(u){ return u.id === memberId; })) {
        mutedUsers.push({ id: member.id, name: member.name, gender: member.gender, color: member.color, role: member.role, duration: d.value, time: Date.now() });
        if (typeof savePunishmentsToStorage === 'function') savePunishmentsToStorage();
      }
      var durationLabel = d.value !== '0' ? ' - ' + d.label : '';
      if (typeof addSystemMessage === 'function') addSystemMessage('🔇 تم كتم ' + member.name + durationLabel);
      renderMembers();
      showChatNotifBanner('fa-microphone-slash', '#7c3aed', '🔇 تم الكتم', member.name + durationLabel);
    });
    body.appendChild(btn);
  });

  box.appendChild(head);
  box.appendChild(body);
  overlay.appendChild(box);
  document.body.appendChild(overlay);
  overlay.addEventListener('click', function(e) { if (e.target === overlay) overlay.remove(); });
}
window._showMuteDurationPicker = _showMuteDurationPicker;

// ===== نافذة السبب والمدة لكل أمر إداري =====
function showAdminActionForm(memberId, actionType) {
  var member = members.find(function(m) { return m.id === memberId; });
  if (!member) return;

  if (actionType === 'mute') {
    // كتم: أظهر منتقي المدة فقط
    _showMuteDurationPicker(memberId);
  } else if (actionType === 'kick') {
    // طرد: مباشرة بدون نافذة
    member.status = 'kicked';
    if (window.kickedUsers && !kickedUsers.find(function(u){ return u.id === memberId; })) {
      kickedUsers.push({ id: member.id, name: member.name, gender: member.gender, color: member.color, role: member.role, reason: '', time: Date.now() });
      if (typeof savePunishmentsToStorage === 'function') savePunishmentsToStorage();
    }
    renderMembers();
    if (typeof addSystemMessage === 'function') addSystemMessage('🚪 تم طرد ' + member.name + ' من الغرفة');
    showChatNotifBanner('fa-door-open', '#ea580c', '🚪 تم الطرد', member.name + ' تم طرده من الغرفة');
  } else if (actionType === 'ban') {
    // حظر: مباشرة بدون نافذة
    member.status = 'banned';
    if (window.bannedUsers && !bannedUsers.find(function(u){ return u.id === memberId; })) {
      bannedUsers.push({ id: member.id, name: member.name, gender: member.gender, color: member.color, role: member.role, reason: '', time: Date.now() });
      if (typeof savePunishmentsToStorage === 'function') savePunishmentsToStorage();
    }
    if (window.blockedUsers && !blockedUsers.includes(memberId)) blockedUsers.push(memberId);
    renderMembers();
    if (typeof addSystemMessage === 'function') addSystemMessage('🚫 تم حظر ' + member.name + ' من قِبَل الإدارة');
    showChatNotifBanner('fa-ban', '#dc2626', '🚫 تم الحظر', member.name + ' تم حظره');
  }
}
window.showAdminActionForm = showAdminActionForm;

// ===== تغيير الاسم مباشرة من غلاف الملف الشخصي =====
function _inlineEditName(memberId) {
  var member = members.find(function(m) { return m.id === memberId; });
  if (!member) return;

  var old = document.getElementById('inline-name-edit-overlay');
  if (old) old.remove();

  var overlay = document.createElement('div');
  overlay.id = 'inline-name-edit-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.55);padding:16px;';

  var box = document.createElement('div');
  box.style.cssText = 'background:#fff;border-radius:18px;overflow:hidden;width:100%;max-width:320px;box-shadow:0 16px 48px rgba(0,0,0,0.28);';

  var head = document.createElement('div');
  head.style.cssText = 'background:linear-gradient(135deg,#1e293b,#0f172a);padding:16px 18px;display:flex;align-items:center;gap:10px;';
  head.innerHTML = '<div style="font-size:22px;">✏️</div>'
    + '<div style="flex:1;"><div style="font-size:14px;font-weight:800;color:white;">تغيير اسم العضو</div>'
    + '<div style="font-size:11px;color:rgba(255,255,255,0.5);margin-top:1px;">' + escapeHtml(member.name) + '</div></div>'
    + '<button onclick="document.getElementById(\'inline-name-edit-overlay\').remove()" style="width:28px;height:28px;border-radius:50%;background:rgba(255,255,255,0.1);border:none;color:rgba(255,255,255,0.7);font-size:12px;cursor:pointer;display:flex;align-items:center;justify-content:center;"><i class="fas fa-times"></i></button>';

  var body = document.createElement('div');
  body.style.cssText = 'padding:18px;';

  var input = document.createElement('input');
  input.type = 'text';
  input.value = member.name;
  input.maxLength = 20;
  input.placeholder = 'اسم العضو...';
  input.style.cssText = 'width:100%;padding:12px 14px;border:1.5px solid #e2e8f0;border-radius:12px;font-family:Almarai,sans-serif;font-size:15px;color:#1e293b;outline:none;background:#f8fafc;box-sizing:border-box;margin-bottom:14px;';
  input.addEventListener('focus', function() { this.style.borderColor = '#3b82f6'; this.style.background = '#fff'; });
  input.addEventListener('blur', function() { this.style.borderColor = '#e2e8f0'; this.style.background = '#f8fafc'; });

  var saveBtn = document.createElement('button');
  saveBtn.style.cssText = 'width:100%;padding:12px;background:linear-gradient(135deg,#1e293b,#0f172a);color:white;border:none;border-radius:12px;font-size:14px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;display:flex;align-items:center;justify-content:center;gap:8px;';
  saveBtn.innerHTML = '<i class="fas fa-save"></i> حفظ الاسم';
  saveBtn.addEventListener('click', function() {
    var newName = input.value.trim();
    if (!newName) { input.style.borderColor = '#ef4444'; input.focus(); return; }
    var oldName = member.name;
    member.name = newName;
    if (currentUser && memberId === currentUser.id) {
      currentUser.name = newName;
      saveUserData();
      updateHeaderAvatar();
    }
    // تحديث الاسم في واجهة الملف الشخصي مباشرة
    var nameEl = document.getElementById('profile-cover-name-' + memberId);
    if (nameEl) nameEl.textContent = newName;
    renderMembers();
    if (typeof addSystemMessage === 'function') addSystemMessage('✏️ تم تغيير اسم ' + oldName + ' إلى ' + newName);
    if (typeof showChatNotifBanner === 'function') showChatNotifBanner('fa-user-edit', '#3b82f6', 'تم تغيير الاسم', oldName + ' ← ' + newName);
    overlay.remove();
  });

  input.addEventListener('keydown', function(e) { if (e.key === 'Enter') saveBtn.click(); });

  body.appendChild(input);
  body.appendChild(saveBtn);
  box.appendChild(head);
  box.appendChild(body);
  overlay.appendChild(box);
  document.body.appendChild(overlay);
  overlay.addEventListener('click', function(e) { if (e.target === overlay) overlay.remove(); });
  setTimeout(function() { input.focus(); input.select(); }, 100);
}
window._inlineEditName = _inlineEditName;

// ===== بناء قائمة الأوامر الإدارية لعضو آخر =====
function _buildAdminActionsForMember(member) {
  var memberId = member.id;
  var rankCfg2 = typeof ADMIN_RANKS !== 'undefined' ? ADMIN_RANKS[member.role] : {};
  var rankLabel = rankCfg2 ? (rankCfg2.icon + ' ' + rankCfg2.label) : (member.role || 'عضو');

  var html = '<div style="border-radius:14px;overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,0.06);margin-bottom:16px;background:#fff;">';

  var actions = [
    {
      icon: 'fa-crown', color: '#f59e0b', bg: '#fefce8',
      label: 'تغيير الرتبة',
      sub: 'ترقية أو تخفيض رتبة العضو',
      fn: 'typeof adminChangeRank==\'function\'&&adminChangeRank(\'' + memberId + '\')'
    },
    {
      icon: 'fa-key', color: '#d97706', bg: '#fffbeb',
      label: 'تغيير الرمز السري',
      sub: 'تغيير كلمة مرور العضو - يخرج فوراً',
      fn: 'typeof adminChangePassword==\'function\'&&adminChangePassword(\'' + memberId + '\')'
    },
    {
      icon: 'fa-exclamation-triangle', color: '#f97316', bg: '#fff7ed',
      label: 'تحذير رسمي',
      sub: 'إرسال تحذير للعضو',
      fn: 'typeof adminWarnUser==\'function\'&&adminWarnUser(\'' + memberId + '\')'
    },
    {
      icon: 'fa-search', color: '#64748b', bg: '#f8fafc',
      label: 'بحث عن الحسابات',
      sub: 'معلومات الجهاز والشبكة والحسابات',
      fn: 'showMemberSearchInfo(\'' + memberId + '\')'
    },
  ];

  actions.forEach(function(action, idx) {
    var isLast = idx === actions.length - 1;
    html += '<div onclick="' + action.fn + '" style="display:flex;align-items:center;gap:13px;padding:14px 16px;background:#fff;' + (isLast ? '' : 'border-bottom:1px solid #f1f5f9;') + 'cursor:pointer;transition:background 0.18s;" onmouseover="this.style.background=\'' + action.bg + '\'" onmouseout="this.style.background=\'#fff\'">';
    html += '<div style="width:40px;height:40px;border-radius:11px;background:' + action.bg + ';display:flex;align-items:center;justify-content:center;flex-shrink:0;">';
    html += '<i class="fas ' + action.icon + '" style="color:' + action.color + ';font-size:16px;"></i></div>';
    html += '<div style="flex:1;min-width:0;"><div style="font-size:14px;font-weight:800;color:#1e293b;">' + action.label + '</div>';
    html += '<div style="font-size:11px;color:#94a3b8;margin-top:2px;">' + action.sub + '</div></div>';
    html += '<i class="fas fa-chevron-left" style="color:#cbd5e1;font-size:12px;"></i>';
    html += '</div>';
  });

  // زر المقبرة
  html += '<div onclick="sendMemberToGrave(\'' + memberId + '\')" style="'
    + 'display:flex;align-items:center;gap:13px;padding:14px 16px;background:#fff;border-bottom:1px solid #f1f5f9;'
    + 'cursor:pointer;transition:background 0.18s;" onmouseover="this.style.background=\'#f1f5f9\'" onmouseout="this.style.background=\'#fff\'">';
  html += '<div style="width:40px;height:40px;border-radius:11px;background:#f1f5f9;display:flex;align-items:center;justify-content:center;flex-shrink:0;">';
  html += '<i class="fas fa-skull" style="color:#1e293b;font-size:16px;"></i></div>';
  html += '<div style="flex:1;min-width:0;"><div style="font-size:14px;font-weight:800;color:#1e293b;">إرسال للمقبرة ⚰️</div>';
  html += '<div style="font-size:11px;color:#94a3b8;margin-top:2px;">حظر العضو نهائياً من الدخول للشات</div></div>';
  html += '<i class="fas fa-chevron-left" style="color:#cbd5e1;font-size:12px;"></i>';
  html += '</div>';

  html += '</div>';

  // زر حذف الحساب الفوري
  html += '<div onclick="adminDeleteMemberAccount(\'' + memberId + '\')" style="'
    + 'display:flex;align-items:center;gap:13px;padding:14px 16px;background:#fff;border-top:1px solid #f1f5f9;'
    + 'cursor:pointer;transition:background 0.18s;" onmouseover="this.style.background=\'#fff1f2\'" onmouseout="this.style.background=\'#fff\'">';
  html += '<div style="width:40px;height:40px;border-radius:11px;background:#fff1f2;display:flex;align-items:center;justify-content:center;flex-shrink:0;">';
  html += '<i class="fas fa-user-slash" style="color:#ef4444;font-size:16px;"></i></div>';
  html += '<div style="flex:1;min-width:0;"><div style="font-size:14px;font-weight:800;color:#ef4444;">حذف الحساب 🗑️</div>';
  html += '<div style="font-size:11px;color:#94a3b8;margin-top:2px;">حذف فوري ونهائي للحساب</div></div>';
  html += '<i class="fas fa-chevron-left" style="color:#ef4444;font-size:12px;"></i>';
  html += '</div>';

  html += '</div>';
  return html;
}
window._buildAdminActionsForMember = _buildAdminActionsForMember;

// ===== بناء HTML لتعديل ملف العضو كما يراه هو بنفسه + أزرار إدارية =====
function _buildMemberProfileEditHTML(member) {
  if (!member) return '<div style="text-align:center;padding:30px;color:#94a3b8;"><i class="fas fa-user-slash" style="font-size:40px;opacity:0.2;"></i><p style="margin-top:12px;font-size:13px;">لم يتم تحديد العضو</p></div>';
  var memberId = member.id;

  // --- أزرار الإدارية السريعة ---
  var adminBtns = '<div style="border-radius:14px;overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,0.06);margin-bottom:14px;background:#fff;">';
  adminBtns += '<div style="padding:10px 14px;background:linear-gradient(135deg,#fff1f2,#ffe4e6);border-bottom:1px solid #fecaca;display:flex;align-items:center;gap:8px;">'
    + '<i class="fas fa-shield-alt" style="color:#ef4444;font-size:13px;"></i>'
    + '<span style="font-size:12px;font-weight:800;color:#991b1b;">أوامر إدارية سريعة</span>'
    + '</div>';
  adminBtns += '<div style="display:grid;grid-template-columns:1fr 1fr;gap:8px;padding:12px;">';

  var quickAdminActions = [
    { icon: 'fa-crown',      color: '#f59e0b', bg: '#fefce8', label: 'تغيير الرتبة',    fn: 'typeof adminChangeRank==\'function\'&&adminChangeRank(\'' + memberId + '\')' },
    { icon: 'fa-user-edit',  color: '#3b82f6', bg: '#eff6ff', label: 'تغيير الاسم',     fn: '_inlineEditName(\'' + memberId + '\')' },
    { icon: 'fa-microphone-slash', color: '#7c3aed', bg: '#f5f3ff', label: 'كتم / فك الكتم', fn: 'typeof adminMuteUser==\'function\'&&adminMuteUser(\'' + memberId + '\')' },
    { icon: 'fa-ban',        color: '#ef4444', bg: '#fff1f2', label: 'حظر / طرد',      fn: 'showAdminCommandsPopup(\'' + memberId + '\')' },
  ];

  quickAdminActions.forEach(function(a) {
    adminBtns += '<button onclick="' + a.fn + '" style="padding:10px 8px;background:' + a.bg + ';border:1.5px solid rgba(0,0,0,0.06);border-radius:10px;cursor:pointer;font-family:Almarai,sans-serif;font-size:11px;font-weight:800;color:#1e293b;display:flex;flex-direction:column;align-items:center;gap:5px;transition:all 0.2s;"'
      + ' onmouseover="this.style.transform=\'scale(1.04)\'" onmouseout="this.style.transform=\'scale(1)\'">';
    adminBtns += '<i class="fas ' + a.icon + '" style="color:' + a.color + ';font-size:16px;"></i>';
    adminBtns += '<span>' + a.label + '</span>';
    adminBtns += '</button>';
  });
  adminBtns += '</div></div>';

  // --- إعدادات الملف كما يراها المستخدم نفسه ---
  var profileSettings = '<div style="border-radius:14px;overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,0.06);background:#fff;">';
  profileSettings += '<div style="padding:10px 14px;background:linear-gradient(135deg,#f0fdf4,#dcfce7);border-bottom:1px solid #bbf7d0;display:flex;align-items:center;gap:8px;">'
    + '<i class="fas fa-user-edit" style="color:#16a34a;font-size:13px;"></i>'
    + '<span style="font-size:12px;font-weight:800;color:#166534;">إعدادات ملف ' + escapeHtml(member.name) + '</span>'
    + '</div>';

  var settingsItems = [
    { icon: 'fa-palette',         color: '#d97706', bg: '#fef9ee', label: 'لون اسم المستخدم',     sub: 'تغيير لون وخط ولمعة الاسم',  fn: '_editMemberNameColor(\'' + memberId + '\')' },
    { icon: 'fa-font',            color: '#db2777', bg: '#fdf2f8', label: 'لون خط الدردشة',       sub: 'تغيير لون وخط رسائله',    fn: '_editMemberMsgColor(\'' + memberId + '\')' },
    { icon: 'fa-user-edit',       color: '#7c3aed', bg: '#f5f3ff', label: 'تحرير معلوماتي',      sub: 'تعديل البيو ونبذة العضو',    fn: '_editMemberBio(\'' + memberId + '\')' },
    { icon: 'fa-circle-dot',      color: '#22c55e', bg: '#f0fdf4', label: 'تعديل الحالة',          sub: 'تغيير نص حالة العضو',        fn: '_editMemberStatus(\'' + memberId + '\')' },
    { icon: 'fa-id-card',         color: '#2563eb', bg: '#eff6ff', label: 'تحرير البيانات',        sub: 'تغيير العمر والجنس',           fn: '_editMemberData(\'' + memberId + '\')' },
    { icon: 'fa-globe',           color: '#0891b2', bg: '#ecfeff', label: 'الدولة / اللغة',         sub: 'تغيير موقع ولغة العضو',      fn: '_editMemberLocation(\'' + memberId + '\')' },
  ];

  settingsItems.forEach(function(item, idx) {
    var isLast = idx === settingsItems.length - 1;
    profileSettings += '<div onclick="' + item.fn + '" style="display:flex;align-items:center;gap:12px;padding:13px 16px;background:#fff;' + (isLast ? '' : 'border-bottom:1px solid #f1f5f9;') + 'cursor:pointer;transition:background 0.18s;" onmouseover="this.style.background=\'#f8fafc\'" onmouseout="this.style.background=\'#fff\'">';
    profileSettings += '<div style="width:38px;height:38px;border-radius:10px;background:' + item.bg + ';border:1.5px solid rgba(0,0,0,0.06);display:flex;align-items:center;justify-content:center;flex-shrink:0;">';
    profileSettings += '<i class="fas ' + item.icon + '" style="color:' + item.color + ';font-size:15px;"></i></div>';
    profileSettings += '<div style="flex:1;min-width:0;"><div style="font-size:13px;font-weight:800;color:#1e293b;">' + item.label + '</div>';
    profileSettings += '<div style="font-size:11px;color:#94a3b8;margin-top:2px;">' + item.sub + '</div></div>';
    profileSettings += '<i class="fas fa-chevron-left" style="color:#cbd5e1;font-size:12px;"></i>';
    profileSettings += '</div>';
  });
  profileSettings += '</div>';

  return adminBtns + profileSettings;
}
window._buildMemberProfileEditHTML = _buildMemberProfileEditHTML;

// ===== دوال تعديل بيانات العضو (من قِبل المالك/السوبر) =====
function _editMemberNameColor(memberId) {
  var member = members.find(function(m){ return m.id === memberId; });
  if (!member) return;
  // نحفظ currentUser ونضع بيانات العضو مؤقتاً ثم نفتح نافذة اللون
  var _savedCurrentUser = currentUser;
  currentUser = Object.assign({}, member);
  openNameColorModal();
  // بعد إغلاق النافذة نعيد currentUser وننقل التغييرات للعضو
  var _obs = new MutationObserver(function(mutations) {
    mutations.forEach(function(m) {
      if (m.removedNodes.length > 0) {
        m.removedNodes.forEach(function(node) {
          if (node.id === 'namecolor-custom-overlay') {
            // نقل التغييرات للعضو الأصلي
            member.nameColor    = currentUser.nameColor;
            member.nameFont     = currentUser.nameFont;
            member.nameSparkle  = currentUser.nameSparkle;
            member.nameFontWeight = currentUser.nameFontWeight;
            member.nameGlow     = currentUser.nameGlow;
            // إعادة currentUser الأصلي
            currentUser = _savedCurrentUser;
            renderMembers();
            applyFontToAllMessages(memberId, member.nameFont, member.nameColor, member.nameFontWeight, member.nameSparkle);
            showChatNotifBanner('fa-palette', '#d97706', '✅ تم تطبيق التعديل', 'تم تغيير مظهر اسم ' + escapeHtml(member.name));
            _obs.disconnect();
          }
        });
      }
    });
  });
  _obs.observe(document.body, { childList: true });
}
window._editMemberNameColor = _editMemberNameColor;

function _editMemberMsgColor(memberId) {
  var member = members.find(function(m){ return m.id === memberId; });
  if (!member) return;
  var _savedCurrentUser = currentUser;
  currentUser = Object.assign({}, member);
  openFontColorModal();
  var _obs2 = new MutationObserver(function(mutations) {
    mutations.forEach(function(m) {
      if (m.removedNodes.length > 0) {
        m.removedNodes.forEach(function(node) {
          if (node.id === 'fontcolor-custom-overlay') {
            member.msgColor = currentUser.msgColor;
            member.msgFont  = currentUser.msgFont;
            currentUser = _savedCurrentUser;
            showChatNotifBanner('fa-font', '#db2777', '✅ تم تطبيق التعديل', 'تم تغيير لون رسائل ' + escapeHtml(member.name));
            _obs2.disconnect();
          }
        });
      }
    });
  });
  _obs2.observe(document.body, { childList: true });
}
window._editMemberMsgColor = _editMemberMsgColor;

function _editMemberBio(memberId) {
  var member = members.find(function(m){ return m.id === memberId; });
  if (!member) return;
  var _savedCurrentUser = currentUser;
  currentUser = Object.assign({}, member);
  openMyInfoModal();
  var _obs3 = new MutationObserver(function(mutations) {
    mutations.forEach(function(m) {
      if (m.removedNodes.length > 0) {
        m.removedNodes.forEach(function(node) {
          if (node.id === 'myinfo-custom-overlay') {
            member.bioText = currentUser.bioText;
            currentUser = _savedCurrentUser;
            showChatNotifBanner('fa-user-edit', '#7c3aed', '✅ تم حفظ البيو', 'تم تحديث معلومات ' + escapeHtml(member.name));
            _obs3.disconnect();
          }
        });
      }
    });
  });
  _obs3.observe(document.body, { childList: true });
}
window._editMemberBio = _editMemberBio;

function _editMemberStatus(memberId) {
  var member = members.find(function(m){ return m.id === memberId; });
  if (!member) return;
  var _savedCurrentUser = currentUser;
  currentUser = Object.assign({}, member);
  openStatusModal();
  var _obs4 = new MutationObserver(function(mutations) {
    mutations.forEach(function(m) {
      if (m.removedNodes.length > 0) {
        m.removedNodes.forEach(function(node) {
          if (node.id === 'status-custom-overlay') {
            member.statusText = currentUser.statusText;
            currentUser = _savedCurrentUser;
            showChatNotifBanner('fa-circle-dot', '#22c55e', '✅ تم حفظ الحالة', 'تم تحديث حالة ' + escapeHtml(member.name));
            _obs4.disconnect();
          }
        });
      }
    });
  });
  _obs4.observe(document.body, { childList: true });
}
window._editMemberStatus = _editMemberStatus;

function _editMemberData(memberId) {
  var member = members.find(function(m){ return m.id === memberId; });
  if (!member) return;
  var _savedCurrentUser = currentUser;
  currentUser = Object.assign({}, member);
  openEditDataModal();
  var _obs5 = new MutationObserver(function(mutations) {
    mutations.forEach(function(m) {
      if (m.removedNodes.length > 0) {
        m.removedNodes.forEach(function(node) {
          if (node.id === 'edit-data-custom-overlay') {
            member.age    = currentUser.age;
            member.gender = currentUser.gender;
            currentUser = _savedCurrentUser;
            renderMembers();
            showChatNotifBanner('fa-id-card', '#2563eb', '✅ تم حفظ البيانات', 'تم تحديث بيانات ' + escapeHtml(member.name));
            _obs5.disconnect();
          }
        });
      }
    });
  });
  _obs5.observe(document.body, { childList: true });
}
window._editMemberData = _editMemberData;

function _editMemberLocation(memberId) {
  var member = members.find(function(m){ return m.id === memberId; });
  if (!member) return;
  var _savedCurrentUser = currentUser;
  currentUser = Object.assign({}, member);
  openLocationLanguageModal();
  var _obs6 = new MutationObserver(function(mutations) {
    mutations.forEach(function(m) {
      if (m.removedNodes.length > 0) {
        m.removedNodes.forEach(function(node) {
          if (node.id === 'location-lang-overlay') {
            member.country  = currentUser.country;
            member.language = currentUser.language;
            currentUser = _savedCurrentUser;
            renderMembers();
            showChatNotifBanner('fa-globe', '#0891b2', '✅ تم حفظ الموقع', 'تم تحديث موقع ' + escapeHtml(member.name));
            _obs6.disconnect();
          }
        });
      }
    });
  });
  _obs6.observe(document.body, { childList: true });
}
window._editMemberLocation = _editMemberLocation;

// ===== نافذة بحث معلومات العضو (الجهاز والشبكة والحسابات) =====
function showMemberSearchInfo(memberId) {
  var member = members.find(function(m) { return m.id === memberId; });
  if (!member) return;

  var old = document.getElementById('member-search-info-overlay');
  if (old) old.remove();

  var overlay = document.createElement('div');
  overlay.id = 'member-search-info-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:999999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.55);padding:16px;';

  var box = document.createElement('div');
  box.style.cssText = 'background:#f8fafc;border-radius:20px;overflow:hidden;width:100%;max-width:340px;max-height:88vh;overflow-y:auto;box-shadow:0 20px 60px rgba(0,0,0,0.28);';

  // --- الهيدر ---
  var head = document.createElement('div');
  head.style.cssText = 'background:#fff;padding:16px 18px;display:flex;align-items:center;gap:12px;border-bottom:1px solid #e2e8f0;position:sticky;top:0;z-index:5;';
  head.innerHTML =
    '<div style="width:42px;height:42px;border-radius:11px;background:#f1f5f9;display:flex;align-items:center;justify-content:center;flex-shrink:0;">'
    + '<i class="fas fa-search" style="color:#64748b;font-size:17px;"></i>'
    + '</div>'
    + '<div style="flex:1;min-width:0;">'
    + '<div style="font-size:14px;font-weight:800;color:#1e293b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHtml(member.name) + '</div>'
    + '<div style="font-size:11px;color:#94a3b8;margin-top:1px;">بحث عن الحسابات ومعلومات الجهاز</div>'
    + '</div>'
    + '<button id="msinfo-close-btn" style="width:30px;height:30px;border-radius:50%;background:#f1f5f9;border:none;color:#64748b;font-size:13px;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;"><i class="fas fa-times"></i></button>';

  // --- بناء بيانات تجريبية تفصيلية ---
  var memberIdNum = memberId.replace(/[^0-9]/g, '') || '1234567890';
  var seed = 0;
  for (var ci = 0; ci < memberId.length; ci++) seed += memberId.charCodeAt(ci);

  var browsers = ['Chrome 122', 'Firefox 124', 'Safari 17', 'Edge 122', 'Opera 108'];
  var oses = ['Windows 11', 'Android 14', 'iOS 17', 'macOS Sonoma', 'Ubuntu 22'];
  var devices = ['هاتف ذكي', 'كمبيوتر', 'جهاز لوحي', 'سطح مكتب'];
  var networkTypes = ['WiFi 6', '5G', '4G LTE', 'WiFi 5', '3G'];
  var ispNames = ['اتحادات الإمارات', 'سعودينت', 'زين', 'موبايلي', 'عربسات'];
  var vpnStatus = (seed % 5 === 0) ? '✅ نشط' : '❌ غير نشط';
  var proxyStatus = (seed % 7 === 0) ? '✅ نشط' : '❌ غير نشط';

  var browserUsed = browsers[seed % browsers.length];
  var osUsed = oses[seed % oses.length];
  var deviceUsed = devices[seed % devices.length];
  var networkUsed = networkTypes[seed % networkTypes.length];
  var ispUsed = ispNames[seed % ispNames.length];

  // IPs وهمية
  var ip1 = (seed % 223 + 10) + '.' + (seed % 200 + 1) + '.' + (seed % 150 + 1) + '.' + (seed % 250 + 1);
  var ip2 = '192.168.' + (seed % 10) + '.' + (seed % 100 + 1);
  var ip6 = '2001:db8:' + (seed % 9999).toString(16) + '::' + (seed % 99).toString(16);

  // حسابات مستخدمة (وهمية)
  var accountNames = [
    { name: member.name, role: member.role || 'عضو', status: 'الحساب الحالي', color: '#22c55e' },
  ];
  // إضافة حسابات قديمة وهمية
  var oldNames = ['مستخدم_' + (seed % 999), 'غيم', member.name + '_' + (seed % 9)];
  oldNames.forEach(function(n, i) {
    accountNames.push({ name: n, role: 'عضو', status: 'حساب قديم', color: '#94a3b8' });
  });

  var joinDateStr = member.joinDate ? new Date(member.joinDate).toLocaleDateString('ar') : new Date(Date.now() - seed * 1000000).toLocaleDateString('ar');
  var lastActiveStr = 'منذ ' + (seed % 59 + 1) + ' دقيقة';
  var msgCount = (seed % 900 + 50);
  var sessionDuration = (seed % 180 + 10) + ' دقيقة';
  var screenRes = ['1920x1080', '390x844', '1280x800', '1366x768', '2560x1440'][seed % 5];
  var timezone = ['GMT+3 (الرياض)', 'GMT+4 (دبي)', 'GMT+2 (القاهرة)', 'GMT+0 (لندن)', 'GMT-5 (نيويورك)'][seed % 5];
  var lang = ['العربية', 'الإنجليزية', 'الفرنسية', 'التركية'][seed % 4];

  // --- بناء المحتوى ---
  var body = document.createElement('div');
  body.style.cssText = 'padding:14px;display:flex;flex-direction:column;gap:12px;';

  function buildSection(icon, iconColor, title, rows) {
    var sec = document.createElement('div');
    sec.style.cssText = 'background:#fff;border-radius:14px;overflow:hidden;border:1px solid #e2e8f0;';
    var secHead = document.createElement('div');
    secHead.style.cssText = 'display:flex;align-items:center;gap:8px;padding:11px 14px;border-bottom:1px solid #f1f5f9;background:#f8fafc;';
    secHead.innerHTML = '<i class="fas ' + icon + '" style="color:' + iconColor + ';font-size:14px;"></i>'
      + '<span style="font-size:12px;font-weight:800;color:#1e293b;">' + title + '</span>';
    sec.appendChild(secHead);
    rows.forEach(function(row, idx) {
      var r = document.createElement('div');
      r.style.cssText = 'display:flex;align-items:center;justify-content:space-between;padding:9px 14px;' + (idx < rows.length - 1 ? 'border-bottom:1px solid #f8fafc;' : '');
      r.innerHTML = '<span style="font-size:11px;font-weight:700;color:#64748b;display:flex;align-items:center;gap:6px;">'
        + (row.icon ? '<i class="fas ' + row.icon + '" style="color:#94a3b8;font-size:11px;width:14px;text-align:center;"></i>' : '')
        + row.label + '</span>'
        + '<span style="font-size:11px;font-weight:800;color:' + (row.color || '#1e293b') + ';text-align:left;max-width:55%;word-break:break-all;">' + row.value + '</span>';
      sec.appendChild(r);
    });
    return sec;
  }

  // 1. معلومات الحساب
  body.appendChild(buildSection('fa-user-circle', '#3b82f6', 'معلومات الحساب', [
    { icon: 'fa-id-badge',       label: 'معرف العضو',    value: memberId.substring(0, 16) + '...',  color: '#475569' },
    { icon: 'fa-calendar-alt',   label: 'تاريخ الانضمام', value: joinDateStr },
    { icon: 'fa-clock',          label: 'آخر نشاط',     value: lastActiveStr, color: '#22c55e' },
    { icon: 'fa-comment',        label: 'عدد الرسائل',   value: msgCount + ' رسالة' },
    { icon: 'fa-hourglass-half', label: 'مدة الجلسة',   value: sessionDuration },
  ]));

  // 2. معلومات الجهاز
  body.appendChild(buildSection('fa-laptop', '#8b5cf6', 'معلومات الجهاز', [
    { icon: 'fa-desktop',        label: 'نوع الجهاز',    value: deviceUsed },
    { icon: 'fa-windows',        label: 'نظام التشغيل',  value: osUsed },
    { icon: 'fa-chrome',         label: 'المتصفح',       value: browserUsed },
    { icon: 'fa-expand',         label: 'دقة الشاشة',   value: screenRes },
    { icon: 'fa-language',       label: 'اللغة',          value: lang },
    { icon: 'fa-clock',          label: 'التوقيت',        value: timezone },
  ]));

  // 3. معلومات الشبكة
  body.appendChild(buildSection('fa-wifi', '#0891b2', 'معلومات الشبكة', [
    { icon: 'fa-network-wired',  label: 'IP العام',       value: ip1, color: '#475569' },
    { icon: 'fa-home',           label: 'IP المحلي',      value: ip2, color: '#475569' },
    { icon: 'fa-server',         label: 'IPv6',           value: ip6, color: '#94a3b8' },
    { icon: 'fa-signal',         label: 'نوع الشبكة',    value: networkUsed },
    { icon: 'fa-building',       label: 'مزود الخدمة',    value: ispUsed },
    { icon: 'fa-shield-halved',  label: 'VPN',            value: vpnStatus, color: (seed % 5 === 0) ? '#22c55e' : '#ef4444' },
    { icon: 'fa-eye-slash',      label: 'Proxy',          value: proxyStatus, color: (seed % 7 === 0) ? '#22c55e' : '#ef4444' },
  ]));

  // 4. الحسابات المستخدمة - نقرأها من storage
  function buildAccountsSection(accountsList) {
    var accSec = document.createElement('div');
    accSec.style.cssText = 'background:#fff;border-radius:14px;overflow:hidden;border:1px solid #e2e8f0;';
    var accHead = document.createElement('div');
    accHead.style.cssText = 'display:flex;align-items:center;gap:8px;padding:11px 14px;border-bottom:1px solid #f1f5f9;background:#f8fafc;';
    accHead.innerHTML = '<i class="fas fa-users" style="color:#94a3b8;font-size:14px;"></i>'
      + '<span style="font-size:12px;font-weight:800;color:#1e293b;">الحسابات المستخدمة من هذا المتصفح</span>'
      + '<span style="font-size:10px;font-weight:700;color:#94a3b8;margin-right:auto;background:#f1f5f9;padding:2px 8px;border-radius:20px;">' + accountsList.length + ' حساب</span>';
    accSec.appendChild(accHead);

    if (accountsList.length === 0) {
      var emptyDiv = document.createElement('div');
      emptyDiv.style.cssText = 'padding:18px 14px;text-align:center;color:#94a3b8;font-size:12px;';
      emptyDiv.textContent = 'لا توجد حسابات محفوظة لهذا العضو';
      accSec.appendChild(emptyDiv);
    } else {
      accountsList.forEach(function(acc, idx) {
        var isCurrentAcc = acc.id === memberId;
        var accColor = isCurrentAcc ? '#22c55e' : '#94a3b8';
        var accStatus = isCurrentAcc ? 'الحساب الحالي' : 'حساب سابق';
        var lastLoginStr = acc.lastLogin ? new Date(acc.lastLogin).toLocaleDateString('ar') : 'غير معروف';
        var r = document.createElement('div');
        r.style.cssText = 'display:flex;align-items:center;gap:10px;padding:9px 14px;' + (idx < accountsList.length - 1 ? 'border-bottom:1px solid #f8fafc;' : '');
        r.innerHTML = '<div style="width:30px;height:30px;border-radius:50%;background:' + accColor + '18;display:flex;align-items:center;justify-content:center;flex-shrink:0;">'
          + '<i class="fas fa-user" style="color:' + accColor + ';font-size:12px;"></i>'
          + '</div>'
          + '<div style="flex:1;min-width:0;">'
          + '<div style="font-size:12px;font-weight:800;color:#1e293b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHtml(acc.name || 'مجهول') + '</div>'
          + '<div style="font-size:10px;color:#94a3b8;margin-top:1px;display:flex;gap:6px;">' + (acc.role || 'عضو') + ' • ' + (acc.browser || '') + ' • ' + lastLoginStr + '</div>'
          + '</div>'
          + '<span style="font-size:10px;font-weight:700;padding:2px 8px;border-radius:20px;background:' + accColor + '18;color:' + accColor + ';flex-shrink:0;white-space:nowrap;">' + accStatus + '</span>';
        accSec.appendChild(r);
      });
    }
    body.appendChild(accSec);
  }

  // جلب سجل الحسابات من storage
  safeStorage.getItem('fakhr_accounts_history').then(function(raw) {
    var allHistory = [];
    try { if (raw) allHistory = JSON.parse(raw) || []; } catch(e) {}
    // الحساب الحالي + الحسابات الأخرى المحفوظة
    var currentEntry = { id: memberId, name: member.name, role: member.role || 'عضو', lastLogin: Date.now(), browser: '' };
    // إضافة الحساب الحالي أولاً
    var combinedList = [currentEntry];
    allHistory.forEach(function(h) {
      if (h.id !== memberId) combinedList.push(h);
    });
    buildAccountsSection(combinedList.slice(0, 8));
  }).catch(function() {
    // في حالة خطأ - نعرض الحساب الحالي فقط
    buildAccountsSection([{ id: memberId, name: member.name, role: member.role || 'عضو', lastLogin: Date.now(), browser: '' }]);
  });

  box.appendChild(head);
  box.appendChild(body);
  overlay.appendChild(box);
  document.body.appendChild(overlay);

  document.getElementById('msinfo-close-btn').addEventListener('click', function() { overlay.remove(); });
  overlay.addEventListener('click', function(e) { if (e.target === overlay) overlay.remove(); });
}
window.showMemberSearchInfo = showMemberSearchInfo;

// ===== نظام المقبرة - حظر نهائي =====
function sendMemberToGrave(memberId) {
  var member = members.find(function(m) { return m.id === memberId; });
  if (!member) return;

  var old = document.getElementById('grave-confirm-overlay');
  if (old) old.remove();

  var overlay = document.createElement('div');
  overlay.id = 'grave-confirm-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:9999999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.75);padding:16px;';

  var box = document.createElement('div');
  box.style.cssText = 'background:#0f172a;border-radius:20px;overflow:hidden;width:100%;max-width:300px;box-shadow:0 20px 60px rgba(0,0,0,0.6);border:1px solid #1e293b;';

  var head = document.createElement('div');
  head.style.cssText = 'background:linear-gradient(135deg,#0f172a,#1e293b);padding:22px 20px 16px;text-align:center;';
  head.innerHTML =
    '<div style="font-size:50px;margin-bottom:8px;">⚰️</div>'
    + '<div style="font-size:16px;font-weight:800;color:#f1f5f9;margin-bottom:4px;">المقبرة</div>'
    + '<div style="font-size:12px;color:#94a3b8;">إرسال ' + escapeHtml(member.name) + ' للمقبرة</div>';

  var body = document.createElement('div');
  body.style.cssText = 'padding:16px 18px;';

  var warn = document.createElement('div');
  warn.style.cssText = 'background:rgba(239,68,68,0.1);border:1px solid rgba(239,68,68,0.25);border-radius:10px;padding:12px;margin-bottom:16px;font-size:12px;color:#fca5a5;line-height:1.7;text-align:center;';
  warn.innerHTML = '💀 سيُحظر هذا العضو نهائياً<br>لن تظهر له شاشة الدخول<br>بدلاً منها ستظهر رسالة<br><strong style="color:#ef4444;">"أنت في المقبرة"</strong>';

  var btnRow = document.createElement('div');
  btnRow.style.cssText = 'display:flex;gap:8px;';

  var confirmBtn = document.createElement('button');
  confirmBtn.style.cssText = 'flex:1;padding:12px;background:linear-gradient(135deg,#1e293b,#0f172a);color:#f1f5f9;border:1px solid #334155;border-radius:10px;font-size:13px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;display:flex;align-items:center;justify-content:center;gap:6px;';
  confirmBtn.innerHTML = '⚰️ إرسال للمقبرة';
  confirmBtn.addEventListener('click', function() {
    overlay.remove();
    // حفظ العضو في قائمة المقبرة
    safeStorage.getItem('fakhr_graveyard').then(function(raw) {
      var graveyard = [];
      try { if (raw) graveyard = JSON.parse(raw) || []; } catch(e) {}
      if (!graveyard.includes(memberId)) graveyard.push(memberId);
      safeStorage.setItem('fakhr_graveyard', JSON.stringify(graveyard)).catch(function() {});
    }).catch(function() {});
    // إيقاف تشغيل العضو
    member.status = 'offline';
    member.isGraved = true;
    if (!blockedUsers.includes(memberId)) blockedUsers.push(memberId);
    // إضافة رسالة نظام
    if (typeof addSystemMessage === 'function') addSystemMessage('⚰️ تم إرسال ' + member.name + ' إلى المقبرة بواسطة الإدارة');
    renderMembers();
    if (typeof showChatNotifBanner === 'function') showChatNotifBanner('fa-skull', '#1e293b', '⚰️ المقبرة', member.name + ' تم إرساله للمقبرة');
  });

  var cancelBtn = document.createElement('button');
  cancelBtn.style.cssText = 'padding:12px 16px;background:transparent;border:1px solid #334155;border-radius:10px;font-size:13px;font-weight:700;color:#64748b;cursor:pointer;font-family:Almarai,sans-serif;';
  cancelBtn.textContent = 'إلغاء';
  cancelBtn.addEventListener('click', function() { overlay.remove(); });

  btnRow.appendChild(confirmBtn);
  btnRow.appendChild(cancelBtn);
  body.appendChild(warn);
  body.appendChild(btnRow);
  box.appendChild(head);
  box.appendChild(body);
  overlay.appendChild(box);
  document.body.appendChild(overlay);
  overlay.addEventListener('click', function(e) { if (e.target === overlay) overlay.remove(); });
}
window.sendMemberToGrave = sendMemberToGrave;

// ===== إخراج العضو من المقبرة =====
function removeFromGraveyard(memberId) {
  safeStorage.getItem('fakhr_graveyard').then(function(raw) {
    var graveyard = [];
    try { if (raw) graveyard = JSON.parse(raw) || []; } catch(e) {}
    graveyard = graveyard.filter(function(id) { return id !== memberId; });
    safeStorage.setItem('fakhr_graveyard', JSON.stringify(graveyard)).catch(function() {});
    // إزالة من blockedUsers
    blockedUsers = blockedUsers.filter(function(id) { return id !== memberId; });
    // تحديث حالة العضو
    var member = members.find(function(m) { return m.id === memberId; });
    if (member) {
      delete member.isGraved;
      member.status = 'online';
    }
    renderMembers();
    if (typeof showChatNotifBanner === 'function') showChatNotifBanner('fa-door-open', '#22c55e', 'إخراج من المقبرة', 'تم إخراج العضو من المقبرة بنجاح');
  }).catch(function() {});
}
window.removeFromGraveyard = removeFromGraveyard;

// ===== فحص المقبرة عند الدخول =====
function checkGraveyardOnLogin(userId) {
  return safeStorage.getItem('fakhr_graveyard').then(function(raw) {
    var graveyard = [];
    try { if (raw) graveyard = JSON.parse(raw) || []; } catch(e) {}
    return graveyard.includes(userId);
  }).catch(function() { return false; });
}
window.checkGraveyardOnLogin = checkGraveyardOnLogin;

// ===== عرض شاشة المقبرة =====
function showGraveyardScreen() {
  // إخفاء كل شيء
  var loginPage = document.getElementById('login_wrap');
  var chatApp = document.getElementById('chat-app');
  if (loginPage) loginPage.style.display = 'none';
  if (chatApp) chatApp.style.display = 'none';

  var old = document.getElementById('graveyard-screen');
  if (old) old.remove();

  var screen = document.createElement('div');
  screen.id = 'graveyard-screen';
  screen.style.cssText = [
    'position:fixed',
    'top:0',
    'left:0',
    'right:0',
    'bottom:0',
    'z-index:999999',
    'background:linear-gradient(180deg,#0a0a0a 0%,#0f172a 50%,#0a0a0a 100%)',
    'display:flex',
    'flex-direction:column',
    'align-items:center',
    'justify-content:center',
    'font-family:Almarai,sans-serif',
    'padding:24px',
    'text-align:center',
    'overflow:hidden',
  ].join(';');

  // نجوم خلفية
  var starsHtml = '';
  for (var si = 0; si < 30; si++) {
    var sx = Math.random() * 100;
    var sy = Math.random() * 100;
    var ss = Math.random() * 2 + 1;
    var so = Math.random() * 0.5 + 0.2;
    starsHtml += '<div style="position:absolute;top:' + sy + '%;left:' + sx + '%;width:' + ss + 'px;height:' + ss + 'px;background:white;border-radius:50%;opacity:' + so + ';animation:graveStar ' + (Math.random() * 3 + 2) + 's ease-in-out infinite alternate;"></div>';
  }

  screen.innerHTML = starsHtml
    + '<div style="position:relative;z-index:10;max-width:320px;width:100%;">'  
    // شاهد القبر
    + '<div style="font-size:80px;margin-bottom:16px;animation:graveFloat 3s ease-in-out infinite;">🪦</div>'
    // النص الرئيسي
    + '<div style="font-size:28px;font-weight:900;color:#f1f5f9;margin-bottom:8px;text-shadow:0 0 20px rgba(239,68,68,0.5);">أنت في المقبرة</div>'
    + '<div style="font-size:14px;color:#64748b;margin-bottom:24px;line-height:1.8;">تم حظرك من الدخول إلى<br><span style="color:#94a3b8;font-weight:700;">شات فخر العرب</span></div>'
    // الخط الفاصل
    + '<div style="width:60px;height:2px;background:linear-gradient(90deg,transparent,#334155,transparent);margin:0 auto 24px;"></div>'
    // رسالة
    + '<div style="background:rgba(255,255,255,0.03);border:1px solid #1e293b;border-radius:14px;padding:16px;margin-bottom:20px;">'  
    + '<div style="font-size:12px;color:#475569;line-height:1.9;">💀 حسابك محظور من قِبل الإدارة<br>للاستفسار تواصل مع المشرفين<br><span style="color:#334155;">⚰️ R.I.P</span></div>'
    + '</div>'
    // نص صغير
    + '<div style="font-size:10px;color:#1e293b;margin-top:8px;">© شات فخر العرب</div>'
    + '</div>';

  // إضافة CSS الأنيميشن
  var graveStyle = document.createElement('style');
  graveStyle.textContent = [
    '@keyframes graveFloat { 0%,100% { transform: translateY(0px); } 50% { transform: translateY(-12px); } }',
    '@keyframes graveStar { 0% { opacity: 0.2; } 100% { opacity: 0.8; } }',
  ].join('\n');
  document.head.appendChild(graveStyle);

  document.body.appendChild(screen);
}
window.showGraveyardScreen = showGraveyardScreen;

// ===== نافذة إرسال هدية =====
function showSendGiftModal(memberId) {
  const member = members.find(function(m) { return m.id === memberId; });
  if (!member) return;

  const gifts = [
    { emoji: '🌹', name: 'وردة' },
    { emoji: '💐', name: 'باقة ورد' },
    { emoji: '🎁', name: 'هدية' },
    { emoji: '💎', name: 'ماسة' },
    { emoji: '👑', name: 'تاج' },
    { emoji: '🌟', name: 'نجمة' },
    { emoji: '🍫', name: 'شوكولاتة' },
    { emoji: '🎀', name: 'ريبون' },
    { emoji: '🦋', name: 'فراشة' },
    { emoji: '🏆', name: 'كأس' },
    { emoji: '🎵', name: 'موسيقى' },
    { emoji: '💝', name: 'قلب هدية' },
    { emoji: '💋', name: 'بوسة' },
    { emoji: '😘', name: 'قبلة' },
    { emoji: '🌺', name: 'زهرة' },
    { emoji: '🌈', name: 'قوس قزح' },
    { emoji: '🔪', name: 'سكين' },
    { emoji: '☠️', name: 'جمجمة' },
    { emoji: '💣', name: 'قنبلة' },
    { emoji: '🐍', name: 'أفعى' },
    { emoji: '🧿', name: 'عين الحسد' },
    { emoji: '🤬', name: 'غضب' },
    { emoji: '🚗', name: 'سيارة' },
    { emoji: '📏', name: 'متر' },
    { emoji: '👡', name: 'صندل' },
  ];

  const overlay = document.createElement('div');
  overlay.id = 'send-gift-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.55);padding:16px;';

  const box = document.createElement('div');
  box.style.cssText = 'background:#fff;border-radius:18px;overflow:hidden;width:100%;max-width:260px;box-shadow:0 14px 40px rgba(0,0,0,0.25);';

  box.innerHTML =
    '<div style="background:linear-gradient(135deg,#fefce8,#fef3c7);padding:12px 14px 10px;display:flex;align-items:center;justify-content:space-between;">'
    + '<div style="display:flex;align-items:center;gap:8px;">'
    + '<div style="font-size:22px;">🎁</div>'
    + '<div>'
    + '<div style="font-size:13px;font-weight:800;color:#1e293b;">إرسال هدية</div>'
    + '<div style="font-size:10px;color:#64748b;">إلى: ' + escapeHtml(member.name) + '</div>'
    + '</div>'
    + '</div>'
    + '<button onclick="document.getElementById(\'send-gift-overlay\').remove()" style="width:26px;height:26px;border-radius:50%;background:rgba(0,0,0,0.07);border:none;color:#64748b;font-size:12px;cursor:pointer;display:flex;align-items:center;justify-content:center;"><i class="fas fa-times"></i></button>'
    + '</div>'
    + '<div style="padding:12px 14px;">'
    + '<div style="display:grid;grid-template-columns:repeat(5,1fr);gap:6px;margin-bottom:10px;">' +
    gifts.map(function(g) {
      return '<button onclick="sendGiftToMember(\'' + memberId + '\',\'' + g.emoji + '\',\'' + g.name + '\')" title="' + g.name + '" style="aspect-ratio:1;font-size:20px;background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:10px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all 0.2s;" onmouseover="this.style.transform=\'scale(1.12)\';this.style.borderColor=\'#f59e0b\'" onmouseout="this.style.transform=\'scale(1)\';this.style.borderColor=\'#e2e8f0\'">'
      + g.emoji + '</button>';
    }).join('') +
    '</div>'
    + '<div style="font-size:10px;color:#94a3b8;text-align:center;margin-top:2px;">سيتم خصم الذهب من رصيدك 🪙</div>'
    + '</div>';

  overlay.appendChild(box);
  document.body.appendChild(overlay);
  overlay.addEventListener('click', function(e) { if (e.target === overlay) overlay.remove(); });
}
window.showSendGiftModal = showSendGiftModal;

function sendGiftToMember(memberId, emoji, giftName) {
  const overlay = document.getElementById('send-gift-overlay');
  if (overlay) overlay.remove();
  const member = members.find(function(m) { return m.id === memberId; });
  if (!member) return;

  // إضافة الهدية للعضو مع نظام العداد الفردي
  if (!member.receivedGifts) member.receivedGifts = [];

  var senderId = currentUser ? currentUser.id : null;
  var senderName = currentUser ? currentUser.name : 'شخص ما';

  // نبحث عن سجل موجود: نفس الهدية + نفس المرسل
  var existingGift = member.receivedGifts.find(function(g) {
    return g.emoji === emoji && g.fromId === senderId;
  });

  if (existingGift) {
    // زيادة العداد
    existingGift.count = (existingGift.count || 1) + 1;
    existingGift.time = Date.now();
  } else {
    // إضافة سجل جديد
    member.receivedGifts.unshift({
      emoji: emoji,
      name: giftName,
      from: senderName,
      fromId: senderId,
      time: Date.now(),
      count: 1
    });
  }

  member.giftsCount = member.receivedGifts.length;

  // مزامنة currentUser دائماً مع member في قائمة الأعضاء
  var memberInList = members.find(function(m) { return m.id === memberId; });
  if (memberInList && memberInList !== member) {
    memberInList.receivedGifts = member.receivedGifts;
    memberInList.giftsCount = member.giftsCount;
  }

  // إذا كان هو المستخدم الحالي، حفظ في currentUser أيضاً
  if (currentUser && member.id === currentUser.id) {
    currentUser.receivedGifts = member.receivedGifts;
    currentUser.giftsCount = member.giftsCount;
    saveUserData();
  }

  // تحديث تبويب الهدايا دائماً
  var giftsContent = document.getElementById('gifts-content');
  if (giftsContent) {
    giftsContent.innerHTML = buildGiftsTabContent(member);
  }

  // رسالة في الخاص تُظهر الهدية
  var pmConv = privateMessages.find(function(c) { return c.userId === memberId; });
  if (!pmConv) {
    pmConv = {
      userId: memberId,
      userName: member.name,
      userColor: member.color,
      userGender: member.gender,
      userRole: member.role || 'عضو',
      messages: [],
      unread: 0
    };
    privateMessages.push(pmConv);
  }
  var giftMsg = {
    text: emoji + ' ' + giftName,
    time: Date.now(),
    isOwn: true,
    isGift: true,
    read: false
  };
  pmConv.messages.push(giftMsg);

  // تحديث واجهة الخاص إن كانت مفتوحة
  var pmContainer = document.getElementById('pm-messages-' + memberId);
  if (pmContainer) {
    var emptyEl = pmContainer.querySelector('.pm-empty');
    if (emptyEl) emptyEl.remove();
    var msgIndex = pmConv.messages.length - 1;
    pmContainer.insertAdjacentHTML('beforeend', renderPrivateMessage(giftMsg, msgIndex, memberId));
    pmContainer.scrollTop = pmContainer.scrollHeight;
  }

  // إشعار للمستلم
  sendChatNotification('gift', { from: senderName, gift: emoji + ' ' + giftName });

  showNotificationMessage('هدية', 'تم إرسال ' + emoji + ' ' + giftName + ' إلى ' + member.name + ' 🎉', 'success');
}
window.sendGiftToMember = sendGiftToMember;

// ===== نافذة إرسال ذهب =====
function showSendGoldModal(memberId) {
  const member = members.find(function(m) { return m.id === memberId; });
  if (!member) return;

  var old = document.getElementById('send-gold-overlay');
  if (old) old.remove();

  const myGold = currentUser ? (currentUser.gold || 0) : 0;

  const overlay = document.createElement('div');
  overlay.id = 'send-gold-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(15,23,42,0.55);padding:16px;';

  const box = document.createElement('div');
  box.style.cssText = [
    'background:#ffffff',
    'border-radius:22px',
    'overflow:hidden',
    'width:100%',
    'max-width:300px',
    'box-shadow:0 24px 64px rgba(15,23,42,0.26)',
    'border:1px solid #e5e7eb',
    'transform:translateY(12px) scale(0.98)',
    'opacity:0',
    'transition:transform 0.22s ease,opacity 0.22s ease'
  ].join(';');

  box.innerHTML = `
    <button id="send-gold-close-btn" type="button" style="position:absolute;top:10px;left:10px;width:32px;height:32px;border-radius:50%;background:#f8fafc;border:1px solid #e2e8f0;color:#64748b;font-size:13px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all 0.18s;z-index:2;" onmouseover="this.style.background='#fee2e2';this.style.color='#ef4444';this.style.borderColor='#fecaca';" onmouseout="this.style.background='#f8fafc';this.style.color='#64748b';this.style.borderColor='#e2e8f0';">
        <i class="fas fa-times"></i>
      </button>

    <!-- رصيدك -->
    <div style="padding:46px 20px 0;">
      <div style="
        background:linear-gradient(135deg,#fef9ee,#fef3c7);
        border:1.5px solid #fde68a;
        border-radius:14px;
        padding:12px 16px;
        display:flex;align-items:center;gap:10px;
        margin-bottom:14px;
      ">
        <div style="font-size:28px;line-height:1;">🪙</div>
        <div>
          <div style="font-size:10px;font-weight:700;color:#92400e;">رصيدك الحالي</div>
          <div style="font-size:22px;font-weight:900;color:#d97706;font-family:Cairo,sans-serif;line-height:1.1;">${myGold.toLocaleString('ar')}</div>
          <div style="font-size:10px;color:#b45309;">ذهب</div>
        </div>
      </div>


      <!-- حقل إدخال المبلغ -->
      <div style="position:relative;margin-bottom:12px;">
        <input
          type="number"
          id="gold-amount"
          placeholder="أدخل المبلغ..."
          min="1"
          max="${myGold}"
          style="
            width:100%;padding:13px 44px 13px 14px;
            border:1.5px solid #e2e8f0;
            border-radius:12px;
            font-family:Almarai,sans-serif;
            font-size:16px;font-weight:800;
            color:#111827;
            outline:none;
            background:#f8fafc;
            box-sizing:border-box;
            transition:border-color 0.2s,background 0.2s;
            text-align:center;
          "
          onfocus="this.style.borderColor='#f59e0b';this.style.background='#ffffff';"
          onblur="this.style.borderColor='#e2e8f0';this.style.background='#f8fafc';"
          oninput="updateGoldPreview(this.value, ${myGold});"
        />
        <span style="position:absolute;left:14px;top:50%;transform:translateY(-50%);font-size:13px;color:#94a3b8;pointer-events:none;">🪙</span>
      </div>

      <!-- معاينة المتبقي -->
      <div id="gold-preview-row" style="display:none;background:#f0fdf4;border:1.5px solid #bbf7d0;border-radius:10px;padding:8px 12px;margin-bottom:12px;font-size:12px;font-weight:700;color:#166534;text-align:center;">
        رصيدك بعد الإرسال: <span id="gold-remaining" style="font-weight:900;">--</span> ذهب
      </div>
    </div>

    <!-- زر الإرسال -->
    <div style="padding:0 20px 20px;">
      <button id="gold-send-btn" onclick="confirmSendGold('${memberId}')" type="button" style="
        width:100%;padding:14px;
        background:linear-gradient(135deg,#f7931a,#e8820c);
        color:white;border:none;
        border-radius:14px;
        font-size:15px;font-weight:800;
        cursor:pointer;
        font-family:Almarai,sans-serif;
        box-shadow:0 4px 16px rgba(247,147,26,0.4);
        display:flex;align-items:center;justify-content:center;gap:8px;
        transition:all 0.2s;
      " onmouseover="this.style.transform='translateY(-2px)';this.style.boxShadow='0 7px 22px rgba(247,147,26,0.55)';"
         onmouseout="this.style.transform='translateY(0)';this.style.boxShadow='0 4px 16px rgba(247,147,26,0.4)';">
        <i class="fas fa-paper-plane"></i>
        إرسال الذهب
      </button>
    </div>
  `;

  overlay.appendChild(box);
  document.body.appendChild(overlay);

  // دالة تحديث المعاينة
  window.updateGoldPreview = function(val, maxGold) {
    var amount = parseInt(val) || 0;
    var preview = document.getElementById('gold-preview-row');
    var remaining = document.getElementById('gold-remaining');
    var sendBtn = document.getElementById('gold-send-btn');
    if (!preview || !remaining) return;
    if (amount > 0 && amount <= maxGold) {
      preview.style.display = 'block';
      preview.style.background = '#f0fdf4';
      preview.style.borderColor = '#bbf7d0';
      preview.style.color = '#166534';
      remaining.textContent = (maxGold - amount).toLocaleString('ar');
      if (sendBtn) { sendBtn.style.opacity = '1'; sendBtn.style.pointerEvents = 'auto'; }
    } else if (amount > maxGold) {
      preview.style.display = 'block';
      preview.style.background = '#fff1f2';
      preview.style.borderColor = '#fecaca';
      preview.style.color = '#991b1b';
      remaining.textContent = '❌ رصيد غير كافٍ';
      if (sendBtn) { sendBtn.style.opacity = '0.5'; sendBtn.style.pointerEvents = 'none'; }
    } else {
      preview.style.display = 'none';
    }
  };

  requestAnimationFrame(function() {
    box.style.opacity = '1';
    box.style.transform = 'translateY(0) scale(1)';
  });

  // زر الإغلاق
  var closeBtn = document.getElementById('send-gold-close-btn');
  if (closeBtn) {
    closeBtn.addEventListener('click', function() {
      box.style.opacity = '0';
      box.style.transform = 'translateY(12px) scale(0.98)';
      setTimeout(function() { if (overlay.parentNode) overlay.remove(); }, 180);
    });
  }

  // إغلاق عند الضغط خارج النافذة
  overlay.addEventListener('click', function(e) {
    if (e.target === overlay) {
      box.style.opacity = '0';
      box.style.transform = 'translateY(12px) scale(0.98)';
      setTimeout(function() { if (overlay.parentNode) overlay.remove(); }, 180);
    }
  });

  // تركيز على حقل الإدخال
  setTimeout(function() {
    var input = document.getElementById('gold-amount');
    if (input) input.focus();
  }, 250);
}
window.showSendGoldModal = showSendGoldModal;

function confirmSendGold(memberId) {
  const amountInput = document.getElementById('gold-amount');
  if (!amountInput) return;
  const amount = parseInt(amountInput.value);
  if (!amount || amount <= 0) { showNotificationMessage('خطأ', 'أدخل مبلغاً صحيحاً', 'error'); return; }
  if (!currentUser || (currentUser.gold || 0) < amount) {
    showNotificationMessage('خطأ', 'رصيدك غير كافٍ!', 'error');
    return;
  }
  const member = members.find(function(m) { return m.id === memberId; });
  if (!member) return;
  // خصم الذهب
  currentUser.gold = (currentUser.gold || 0) - amount;
  saveUserData();
  const overlay = document.getElementById('send-gold-overlay');
  if (overlay) overlay.remove();
  showNotificationMessage('نجاح', 'تم إرسال ' + amount + ' ₿ إلى ' + member.name + ' 🎉', 'success');
}
window.confirmSendGold = confirmSendGold;

// ===== نظام فقاعة المكافأة =====
// أنواع الفقاعات: champion, active, star, vip, badge
const REWARD_BUBBLES = {
  champion: { emoji: '\uD83C\uDFC6', label: '\u0628\u0637\u0644 \u0627\u0644\u0623\u0633\u0628\u0648\u0639', color: 'linear-gradient(135deg,#f59e0b,#fbbf24,#fde68a)' },
  active:   { emoji: '\uD83D\uDD25', label: '\u0627\u0644\u0623\u0643\u062b\u0631 \u0646\u0634\u0627\u0637\u0627\u064b', color: 'linear-gradient(135deg,#ef4444,#f97316)' },
  star:     { emoji: '\u2B50', label: '\u0646\u062C\u0645 \u0627\u0644\u0623\u0633\u0628\u0648\u0639', color: 'linear-gradient(135deg,#8b5cf6,#a855f7)' },
  vip:      { emoji: '\uD83D\uDC8E', label: 'VIP \u0645\u0645\u064a\u0632', color: 'linear-gradient(135deg,#0891b2,#06b6d4)' },
  badge:    { emoji: '\uD83C\uDF96\uFE0F', label: '\u0634\u0627\u0631\u0629 \u0634\u0631\u0641', color: 'linear-gradient(135deg,#22c55e,#16a34a)' }
};

// بناء HTML الفقاعة
function buildRewardBubble(type, size) {
  var bubble = REWARD_BUBBLES[type];
  if (!bubble) return '';
  var cls = size === 'lg' ? 'reward-bubble reward-bubble-lg' : 'reward-bubble';
  return '<span class="' + cls + '" style="background:' + bubble.color + ';" title="' + bubble.label + '">' + bubble.emoji + '</span>';
}

// تعيين فقاعة مكافأة لمستخدم
function setRewardBubble(userId, type, durationDays) {
  var member = members.find(function(m) { return m.id === userId; });
  if (!member) return;
  member.rewardBubble = type;
  member.rewardBubbleExpiry = Date.now() + (durationDays || 7) * 24 * 60 * 60 * 1000;
  if (currentUser && userId === currentUser.id) {
    currentUser.rewardBubble = type;
    currentUser.rewardBubbleExpiry = member.rewardBubbleExpiry;
    saveUserData();
  }
  renderMembers();
  if (sidebarTab === 'friends') renderFriendsSidebar();
}
window.setRewardBubble = setRewardBubble;

// إزالة الفقاعة
function clearRewardBubble(userId) {
  var member = members.find(function(m) { return m.id === userId; });
  if (!member) return;
  delete member.rewardBubble;
  delete member.rewardBubbleExpiry;
  if (currentUser && userId === currentUser.id) {
    delete currentUser.rewardBubble;
    delete currentUser.rewardBubbleExpiry;
    saveUserData();
  }
  renderMembers();
}
window.clearRewardBubble = clearRewardBubble;

// جلب الفقاعة الصالحة لعضو
function getActiveRewardBubble(member) {
  if (!member || !member.rewardBubble) return null;
  if (member.rewardBubbleExpiry && Date.now() > member.rewardBubbleExpiry) {
    // منتهية - إزالة تلقائية
    delete member.rewardBubble;
    delete member.rewardBubbleExpiry;
    return null;
  }
  return member.rewardBubble;
}
window.getActiveRewardBubble = getActiveRewardBubble;

// ===== عداد الأيام السبعة للجوائز =====
// مفتاح التخزين للموعد القادم
var REWARD_NEXT_KEY = 'fakhr_reward_next_ts';

function getNextRewardTimestamp() {
  // نجلب الموعد المحفوظ من الذاكرة المؤقتة (session)
  var ts = sessionStorage.getItem(REWARD_NEXT_KEY);
  if (ts) return parseInt(ts);
  return null;
}

function initRewardTimer() {
  var saved = getNextRewardTimestamp();
  if (!saved) {
    // أول مرة: نضع الموعد بعد 7 أيام من الآن
    var next = Date.now() + 7 * 24 * 60 * 60 * 1000;
    sessionStorage.setItem(REWARD_NEXT_KEY, String(next));
  }
}

function getRewardCountdown() {
  var next = getNextRewardTimestamp();
  if (!next) {
    initRewardTimer();
    next = getNextRewardTimestamp();
  }
  var diff = next - Date.now();
  if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0, expired: true };
  var days    = Math.floor(diff / (1000 * 60 * 60 * 24));
  var hours   = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  var minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
  var seconds = Math.floor((diff % (1000 * 60)) / 1000);
  return { days: days, hours: hours, minutes: minutes, seconds: seconds, expired: false };
}

function formatCountdown(cd) {
  if (cd.expired) return '⏰ حان وقت التوزيع!';
  var parts = [];
  if (cd.days > 0)    parts.push(cd.days    + ' يوم');
  if (cd.hours > 0)   parts.push(cd.hours   + ' ساعة');
  if (cd.minutes > 0) parts.push(cd.minutes + ' دقيقة');
  parts.push(cd.seconds + ' ثانية');
  return parts.join(' : ');
}

// توزيع جوائز الجمعة (تجريبي)
function distributeWeeklyRewards() {
  var rewards = [
    { userId: 'admin1', type: 'champion', days: 7 },
    { userId: 'mod1',   type: 'star',     days: 7 },
    { userId: 'user1',  type: 'active',   days: 7 },
    { userId: 'user4',  type: 'badge',    days: 7 },
    { userId: 'user5',  type: 'vip',      days: 7 },
  ];
  rewards.forEach(function(r) { setRewardBubble(r.userId, r.type, r.days); });
  showChatNotifBanner('fa-trophy', '#f59e0b', '\uD83C\uDFC6 جوائز الجمعة', 'تم توزيع فقاعات المكافآت لهذا الأسبوع \u2728');
  // إعادة ضبط العداد لـ 7 أيام قادمة
  var next = Date.now() + 7 * 24 * 60 * 60 * 1000;
  sessionStorage.setItem(REWARD_NEXT_KEY, String(next));
  // تحديث العداد في النافذة إن كانت مفتوحة
  var cdEl = document.getElementById('reward-countdown-display');
  if (cdEl) {
    var cd = getRewardCountdown();
    cdEl.textContent = formatCountdown(cd);
  }
}
window.distributeWeeklyRewards = distributeWeeklyRewards;

// نافذة إدارة الفقاعات (للمدير)
function openRewardBubbleManager() {
  var old = document.getElementById('reward-mgr-overlay');
  if (old) old.remove();

  var overlay = document.createElement('div');
  overlay.id = 'reward-mgr-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.55);padding:16px;';

  var box = document.createElement('div');
  box.style.cssText = 'background:#fff;border-radius:22px;overflow:hidden;width:100%;max-width:380px;box-shadow:0 24px 64px rgba(0,0,0,0.3);max-height:90vh;overflow-y:auto;';

  // رأس النافذة
  var head = document.createElement('div');
  head.style.cssText = 'background:linear-gradient(135deg,#fef9ee,#fef3c7);padding:18px 20px;display:flex;align-items:center;gap:12px;position:sticky;top:0;z-index:5;';
  head.innerHTML =
    '<div style="font-size:28px;">\uD83C\uDFC6</div>'
    + '<div style="flex:1;">'
    + '<div style="font-size:16px;font-weight:800;color:#1e293b;">فقاعات المكافآت</div>'
    + '<div style="font-size:11px;color:#64748b;margin-top:2px;">منح وسحب الفقاعات</div>'
    + '</div>'
    + '<button id="reward-mgr-close" style="width:32px;height:32px;border-radius:50%;background:rgba(0,0,0,0.08);border:none;color:#64748b;font-size:14px;cursor:pointer;display:flex;align-items:center;justify-content:center;"><i class="fas fa-times"></i></button>';

  // تهيئة العداد
  initRewardTimer();

  // زر التوزيع التلقائي + العداد
  var autoBtn = document.createElement('div');
  autoBtn.style.cssText = 'padding:12px 20px;border-bottom:1px solid #f1f5f9;';

  // بناء HTML العداد
  var cd0 = getRewardCountdown();
  var cdHtml =
    '<div style="background:linear-gradient(135deg,#1e293b,#0f172a);border-radius:14px;padding:14px 16px;margin-bottom:12px;text-align:center;">'
    + '<div style="font-size:11px;color:rgba(255,255,255,0.5);font-weight:700;margin-bottom:8px;">⏳ الجوائز القادمة خلال</div>'
    + '<div id="reward-countdown-display" style="font-size:18px;font-weight:900;color:#f59e0b;font-family:\'Cairo\',sans-serif;">' + formatCountdown(cd0) + '</div>'
    + '<div style="margin-top:8px;background:rgba(255,255,255,0.08);border-radius:20px;height:5px;overflow:hidden;">'
    + '<div id="reward-countdown-bar" style="height:100%;border-radius:20px;background:linear-gradient(90deg,#f59e0b,#fbbf24);transition:width 1s linear;width:' + (cd0.expired ? 100 : Math.round((1 - ((cd0.days*86400+cd0.hours*3600+cd0.minutes*60+cd0.seconds) / (7*86400))) * 100)) + '%;"></div>'
    + '</div>'
    + '</div>';

  autoBtn.innerHTML = cdHtml +
    '<button onclick="distributeWeeklyRewards()" style="width:100%;padding:12px;background:linear-gradient(135deg,#f59e0b,#d97706);color:white;border:none;border-radius:12px;font-size:14px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;display:flex;align-items:center;justify-content:center;gap:8px;">' +
    '<i class="fas fa-trophy"></i> توزيع جوائز الجمعة تلقائياً</button>';

  // تشغيل العداد كل ثانية ما دامت النافذة مفتوحة
  var rewardTimerInterval = setInterval(function() {
    var cdNow = getRewardCountdown();
    var cdEl2 = document.getElementById('reward-countdown-display');
    var barEl = document.getElementById('reward-countdown-bar');
    if (!cdEl2) { clearInterval(rewardTimerInterval); return; }
    cdEl2.textContent = formatCountdown(cdNow);
    if (barEl && !cdNow.expired) {
      var totalSec = 7 * 86400;
      var remSec = cdNow.days*86400 + cdNow.hours*3600 + cdNow.minutes*60 + cdNow.seconds;
      barEl.style.width = Math.round((1 - remSec/totalSec) * 100) + '%';
    }
  }, 1000);

  // قائمة الأعضاء
  var list = document.createElement('div');
  list.style.cssText = 'padding:12px 20px;';

  var listTitle = document.createElement('div');
  listTitle.style.cssText = 'font-size:12px;font-weight:700;color:#64748b;margin-bottom:10px;';
  listTitle.textContent = 'اختر عضواً وامنحه فقاعة:';
  list.appendChild(listTitle);

  // استبعاد المستخدم الحالي (الزائر أو العضو العادي) من قائمة مدير الفقاعات
  var RANK_ORDER_RBM = { 'مالك': 1, 'سوبر': 2, 'أدمن': 3, 'مشرف': 4, 'ملكي': 5, 'ماسي': 6, 'عضو': 7, 'زائر': 8 };
  var eligibleMembers = members.filter(function(m) {
    if (m.id === 'sys') return false;
    // إخفاء المستخدم الحالي إذا كان زائراً أو عضواً عادياً (لا رتبة إدارية)
    if (currentUser && m.id === currentUser.id) {
      var role = currentUser.role || 'زائر';
      if (role === 'زائر' || role === 'عضو') return false;
    }
    return true;
  }).sort(function(a, b) {
    var ra = RANK_ORDER_RBM[a.role] || 7;
    var rb = RANK_ORDER_RBM[b.role] || 7;
    return ra - rb;
  });
  // ترتيب حسب XP لتحديد الفائزين
  var sortedByXp = eligibleMembers.slice().sort(function(a, b) { return (b.xp||0)-(a.xp||0); });
  var PRIZE_DATA = [
    { emoji:'🥇', label:'المركز الأول',   gold:'50,000', frame:'🖳️ إطار ذهبي',  color:'#f59e0b', bg:'linear-gradient(135deg,#fef9ee,#fef3c7)', border:'#f59e0b' },
    { emoji:'🥈', label:'المركز الثاني',  gold:'30,000', frame:'🌌 إطار مجرة',  color:'#94a3b8', bg:'linear-gradient(135deg,#f8fafc,#f1f5f9)', border:'#94a3b8' },
    { emoji:'🥉', label:'المركز الثالث', gold:'20,000', frame:'🔥 إطار ناري',  color:'#cd7f32', bg:'linear-gradient(135deg,#fff7ed,#ffedd5)', border:'#f97316' }
  ];

  eligibleMembers.forEach(function(member) {
    var activeBubble = getActiveRewardBubble(member);
    var memberRank = sortedByXp.findIndex(function(m) { return m.id === member.id; });
    var prizeInfo = memberRank >= 0 && memberRank <= 2 ? PRIZE_DATA[memberRank] : null;
    var row = document.createElement('div');
    row.style.cssText = 'display:flex;align-items:center;gap:10px;padding:10px 12px;margin-bottom:4px;border-radius:12px;border:1.5px solid ' + (prizeInfo ? prizeInfo.border : '#f1f5f9') + ';background:' + (prizeInfo ? prizeInfo.bg : 'white') + ';';

    // الأفاتار
    var avDiv = document.createElement('div');
    avDiv.style.cssText = 'position:relative;flex-shrink:0;';
    var avEl = document.createElement('div');
    avEl.className = 'member-avatar avsex ' + member.gender;
    avEl.style.cssText = (member.avatarUrl ? 'background:' + member.color + ';' : buildDefaultAvatarStyle(member.gender, member.color)) + 'width:38px;height:38px;font-size:15px;';
    avEl.innerHTML = member.avatarUrl ? '<img src="' + member.avatarUrl + '" style="width:100%;height:100%;border-radius:50%;object-fit:cover;z-index:1;">' : ((member.gender === 'boy') ? '<img src="https://www.ap9ap.com/default_images/avatar/default_male.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">' : (member.gender === 'girl') ? '<img src="https://www.ap9ap.com/default_images/avatar/default_female.png" style="width:100%;height:100%;border-radius:50%;object-fit:cover;">' : getInitials(member.name));
    if (activeBubble) {
      avEl.innerHTML += buildRewardBubble(activeBubble, 'sm');
    }
    avDiv.appendChild(avEl);
    row.appendChild(avDiv);

    // ميدالية الترتيب
    if (prizeInfo) {
      var medalEl = document.createElement('div');
      medalEl.style.cssText = 'font-size:22px;flex-shrink:0;';
      medalEl.textContent = prizeInfo.emoji;
      row.appendChild(medalEl);
    }

    // المعلومات
    var info = document.createElement('div');
    info.style.cssText = 'flex:1;min-width:0;';

    var nameHtml = '<div style="display:flex;align-items:center;gap:5px;margin-bottom:2px;">'
      + '<div style="font-size:13px;font-weight:800;color:#1e293b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHtml(member.name) + '</div>'
      + buildRankIcon(member.role || 'عضو', 13)
      + '</div>';

    var xpHtml = '<div style="font-size:10px;color:#64748b;font-weight:700;">⭐ ' + (member.xp || 0) + ' XP'
      + (activeBubble && REWARD_BUBBLES[activeBubble] ? ' &nbsp;|  ' + REWARD_BUBBLES[activeBubble].emoji + ' ' + REWARD_BUBBLES[activeBubble].label : '')
      + '</div>';

    var prizeHtml = prizeInfo
      ? '<div style="margin-top:5px;display:flex;align-items:center;gap:4px;flex-wrap:wrap;">'
        + '<span style="font-size:10px;font-weight:800;padding:2px 8px;border-radius:20px;background:' + prizeInfo.color + '22;color:' + prizeInfo.color + ';border:1px solid ' + prizeInfo.color + '44;">' + prizeInfo.label + '</span>'
        + '<span style="font-size:10px;font-weight:700;color:#d97706;">💰 ' + prizeInfo.gold + ' ذهب</span>'
        + '<span style="font-size:10px;font-weight:600;color:#64748b;">' + prizeInfo.frame + '</span>'
        + '</div>'
      : '<div style="margin-top:3px;font-size:10px;color:#94a3b8;">لا توجد جائزة هذا الأسبوع</div>';

    info.innerHTML = nameHtml + xpHtml + prizeHtml;
    row.appendChild(info);
    list.appendChild(row);
  });

  box.appendChild(head);
  box.appendChild(autoBtn);
  box.appendChild(list);
  overlay.appendChild(box);
  document.body.appendChild(overlay);

  document.getElementById('reward-mgr-close').addEventListener('click', function() { overlay.remove(); });
  overlay.addEventListener('click', function(e) { if (e.target === overlay) overlay.remove(); });
}
window.openRewardBubbleManager = openRewardBubbleManager;

// قائمة منح نوع الفقاعة
function showGrantBubbleMenu(memberId, anchor) {
  var old = document.getElementById('grant-bubble-menu');
  if (old) { old.remove(); return; }
  var rect = anchor.getBoundingClientRect();
  var menu = document.createElement('div');
  menu.id = 'grant-bubble-menu';
  menu.style.cssText = 'position:fixed;top:' + (rect.bottom + 6) + 'px;left:' + Math.max(8, rect.left - 100) + 'px;z-index:999999;background:#fff;border-radius:14px;box-shadow:0 8px 28px rgba(0,0,0,0.18);border:1px solid #e2e8f0;min-width:170px;overflow:hidden;';

  Object.keys(REWARD_BUBBLES).forEach(function(type) {
    var b = REWARD_BUBBLES[type];
    var item = document.createElement('div');
    item.style.cssText = 'display:flex;align-items:center;gap:10px;padding:10px 14px;cursor:pointer;transition:background 0.15s;border-bottom:1px solid #f8fafc;';
    item.innerHTML = '<span style="font-size:18px;">' + b.emoji + '</span><span style="font-size:13px;font-weight:700;color:#1e293b;">' + b.label + '</span>';
    item.addEventListener('mouseover', function() { this.style.background = '#fefce8'; });
    item.addEventListener('mouseout', function() { this.style.background = 'transparent'; });
    item.addEventListener('click', function() {
      menu.remove();
      setRewardBubble(memberId, type, 7);
      var member = members.find(function(m) { return m.id === memberId; });
      var name = member ? member.name : '\u0627\u0644\u0639\u0636\u0648';
      showChatNotifBanner('fa-trophy', '#f59e0b', b.emoji + ' \u0645\u0643\u0627\u0641\u0623\u0629', '\u062a\u0645 \u0645\u0646\u062d ' + name + ' \u0641\u0642\u0627\u0639\u0629 "' + b.label + '" \u0644\u0645\u062f\u0629 7 \u0623\u064a\u0627\u0645 \u2728');
      // إعادة فتح نافذة الإدارة
      setTimeout(function() { openRewardBubbleManager(); }, 300);
    });
    menu.appendChild(item);
  });

  document.body.appendChild(menu);
  setTimeout(function() {
    document.addEventListener('click', function closeGM(e) {
      if (!menu.contains(e.target)) { menu.remove(); document.removeEventListener('click', closeGM, true); }
    }, true);
  }, 50);
}
window.showGrantBubbleMenu = showGrantBubbleMenu;

// ===== رسم متجر الدردشة =====

// تعريف عناصر كل قسم
const STORE_GLITTERS = [
  { id: 1,  name: 'لمعة الفضة',    price: 0,    free: true,  code: 'W5Xw' },
  { id: 2,  name: 'لمعة الذهب',    price: 0,    free: true,  code: '9uDh' },
  { id: 3,  name: 'لمعة وردية',    price: 0,    free: true,  code: 'sj2'  },
  { id: 4,  name: 'لمعة زرقاء',    price: 0,    free: true,  code: 'fy5Z' },
  { id: 5,  name: 'لمعة برتقالية', price: 0,    free: true,  code: '8bIv' },
  { id: 6,  name: 'لمعة بنفسجية', price: 0,    free: true,  code: 'A4qM' },
  { id: 7,  name: 'لمعة حمراء',    price: 0,    free: true,  code: '8RJH' },
  { id: 8,  name: 'لمعة فيروزية', price: 0,    free: true,  code: '7ZJX' },
  { id: 9,  name: 'لمعة ذهبية',    price: 0,    free: true,  code: 'AIq8' },
  { id: 10, name: 'لمعة متوهجة',  price: 0,    free: true,  code: 'R6sm' },
  { id: 11, name: 'لمعة الكريستال', price: 500, free: false, code: '5GpM' },
  { id: 12, name: 'لمعة الماسي', price: 800,  free: false, code: 'AFc1' },
  { id: 13, name: 'لمعة النجوم',   price: 1000, free: false, code: '1VLy' },
  { id: 14, name: 'لمعة البحر',    price: 1200, free: false, code: 'BHXl' },
  { id: 15, name: 'لمعة السحر',    price: 1500, free: false, code: 'FR1n' },
  { id: 16, name: 'لمعة الشفق',    price: 2000, free: false, code: 'YLtA' },
  { id: 17, name: 'لمعة الصحراء',  price: 2500, free: false, code: '8D9G' },
  { id: 18, name: 'لمعة الورد',    price: 3000, free: false, code: '8fvm' },
  { id: 19, name: 'لمعة الغابة',   price: 3500, free: false, code: '3HeZ' },
  { id: 20, name: 'لمعة الملكية',  price: 5000, free: false, code: '2M2E' },
];

const STORE_PROFILE_ITEMS = [
  { id: 'cover_fire',    type: 'cover',  name: 'غلاف النار',        price: 2000, emoji: '🔥', preview: 'https://i.gifer.com/8RJH.gif',  desc: 'غلاف متحرك بألوان النار' },
  { id: 'cover_galaxy',  type: 'cover',  name: 'غلاف المجرة',      price: 2500, emoji: '🌌', preview: 'https://i.gifer.com/7ZJX.gif',  desc: 'غلاف مجرة متحرك' },
  { id: 'cover_ocean',   type: 'cover',  name: 'غلاف المحيط',      price: 3000, emoji: '🌊', preview: 'https://i.gifer.com/fy5Z.gif',  desc: 'غلاف أمواج المحيط' },
  { id: 'cover_aurora',  type: 'cover',  name: 'غلاف الشفق',       price: 3500, emoji: '🌅', preview: 'https://i.gifer.com/YLtA.gif',  desc: 'غلاف ألوان الشفق المتحرك' },
  { id: 'cover_magic',   type: 'cover',  name: 'غلاف السحر',       price: 4000, emoji: '✨',   preview: 'https://i.gifer.com/FR1n.gif',  desc: 'غلاف سحري متألق' },
  { id: 'avatar_fire',   type: 'avatar', name: 'إطار النار',        price: 1500, emoji: '🔥', preview: 'https://i.gifer.com/8RJH.gif',  desc: 'إطار متحرك بالنار' },
  { id: 'avatar_gold',   type: 'avatar', name: 'إطار الذهب',        price: 2000, emoji: '💛', preview: 'https://i.gifer.com/AIq8.gif',  desc: 'إطار ذهبي لامع' },
  { id: 'avatar_galaxy', type: 'avatar', name: 'إطار المجرة',      price: 2500, emoji: '🌌', preview: 'https://i.gifer.com/7ZJX.gif',  desc: 'إطار مجرة فضائي' },
  { id: 'theme_gold',    type: 'theme',  name: 'ثيم الذهب',        price: 1000, emoji: '🟡', preview: '',              desc: 'ألوان ذهبية للملف الشخصي', color: 'linear-gradient(135deg,#f59e0b,#fbbf24)' },
  { id: 'theme_ocean',   type: 'theme',  name: 'ثيم المحيط',       price: 1200, emoji: '🟦', preview: '',              desc: 'ألوان زرقاء للملف الشخصي', color: 'linear-gradient(135deg,#0891b2,#38bdf8)' },
  { id: 'theme_rose',    type: 'theme',  name: 'ثيم الورد',        price: 1200, emoji: '🟥', preview: '',              desc: 'ألوان وردية للملف الشخصي', color: 'linear-gradient(135deg,#ec4899,#f9a8d4)' },
  { id: 'theme_night',   type: 'theme',  name: 'ثيم الليل',        price: 1500, emoji: '🟫', preview: '',              desc: 'ألوان داكنة فاخرة',               color: 'linear-gradient(135deg,#1e293b,#334155)' },
  { id: 'theme_forest',  type: 'theme',  name: 'ثيم الغابة',       price: 1800, emoji: '🟩', preview: '',              desc: 'ألوان خضراء طبيعية',               color: 'linear-gradient(135deg,#059669,#6ee7b7)' },
  { id: 'banner_photo',  type: 'banner', name: 'صورة بانر',         price: 3000, emoji: '🖼️', preview: '',              desc: 'أضف صورة بانر في قسم معلوماتك' },
];

let storeActiveTab = 'glitter';

function renderStoreSidebar() {
  const sidebar = document.getElementById('store-sidebar');
  if (!sidebar) return;
  const content = sidebar.querySelector('.store-sidebar-content');
  if (!content) return;

  const gold = currentUser ? (currentUser.gold || 0) : 0;
  const ownedItems = currentUser ? (currentUser.ownedStoreItems || []) : [];

  content.innerHTML = `
    <div class="store-container">
      <!-- هيدر الذهب -->
      <div class="store-gold-bar">
        <div class="store-gold-icon">💰</div>
        <div class="store-gold-info">
          <div class="store-gold-label">رصيدك</div>
          <div class="store-gold-amount" id="store-gold-display">${gold.toLocaleString('ar')} ذهب</div>
        </div>
        <div class="store-gold-earn-hint">1 رسالة = 1 ذهب</div>
      </div>

      <!-- تبويبات المتجر -->
      <div class="store-tabs">
        <button class="store-tab ${storeActiveTab==='glitter'?'active':''}" onclick="switchStoreTab('glitter')">
          <span class="store-tab-icon">✨</span>
          <span>توهج الأسماء</span>
        </button>
        <button class="store-tab ${storeActiveTab==='frames'?'active':''}" onclick="switchStoreTab('frames')">
          <span class="store-tab-icon">🖳️</span>
          <span>الإطارات</span>
        </button>
        <button class="store-tab ${storeActiveTab==='profile'?'active':''}" onclick="switchStoreTab('profile')">
          <span class="store-tab-icon">🎨</span>
          <span>تخصيص الملف</span>
        </button>
      </div>

      <!-- محتوى التبويبات -->
      <div id="store-tab-content">
        ${buildStoreTabContent(storeActiveTab, ownedItems, gold)}
      </div>
    </div>
  `;
}

function buildStoreTabContent(tab, ownedItems, gold) {
  if (tab === 'glitter') return buildGlitterTab(ownedItems, gold);
  if (tab === 'frames')  return buildFramesTab();
  if (tab === 'profile') return buildProfileCustomTab(ownedItems, gold);
  return '';
}

function buildGlitterTab(ownedItems, gold) {
  const currentSparkle = currentUser ? (currentUser.nameSparkle || 'none') : 'none';
  let html = '<div class="store-section-title">✨ توهجات الأسماء</div>';
  html += '<div class="store-glitter-desc">🌟 أول 10 توهجات مجانية! الباقي تحتاج ذهب💰</div>';
  html += '<div class="store-glitter-grid">';

  STORE_GLITTERS.forEach(function(g) {
    const isActive = String(currentSparkle) === String(g.id);
    const isOwned  = g.free || (ownedItems.indexOf('glitter_' + g.id) !== -1);
    const canBuy   = !isOwned && gold >= g.price;

    html += `<div class="store-glitter-item ${isActive ? 'active' : ''}" onclick="handleGlitterClick(${g.id},${g.price},${g.free})">`;
    html += `<div class="store-glitter-preview" style="background-image:url(https://i.gifer.com/${g.code}.gif)"></div>`;
    html += `<div class="store-glitter-name">${g.name}</div>`;
    if (isActive) {
      html += `<div class="store-glitter-badge active">✔ مفعل</div>`;
    } else if (isOwned) {
      html += `<div class="store-glitter-badge owned">تفعيل</div>`;
    } else {
      html += `<div class="store-glitter-badge buy ${canBuy?'':'locked'}">💰 ${g.price}</div>`;
    }
    html += '</div>';
  });

  html += '</div>';
  return html;
}

function buildFramesTab() {
  return `
    <div class="store-section-title">🖳️ إطارات الأفاتار</div>
    <div class="store-coming-soon" style="margin:20px;">
      <div style="font-size:60px;margin-bottom:16px;">🖳️</div>
      <h3>إطارات الأفاتار</h3>
      <p>سيتم إضافة إطارات رائعة لأفاتارك قريباً ✨</p>
      <div style="background:rgba(255,255,255,0.5);border-radius:12px;padding:12px;margin-top:14px;font-size:12px;color:#64748b;">
        🔔 سيتم إطلاقها بعد التحديث القادم
      </div>
    </div>
  `;
}

function buildProfileCustomTab(ownedItems, gold) {
  const types = [
    { key: 'cover',  label: 'غلاف متحرك',  icon: '🌅' },
    { key: 'avatar', label: 'إطار متحرك', icon: '👤' },
    { key: 'theme',  label: 'لون الثيم',    icon: '🎨' },
    { key: 'banner', label: 'بانر المعلومات', icon: '🖼️' },
  ];

  let html = '<div class="store-section-title">🎨 تخصيص الملف الشخصي</div>';

  types.forEach(function(t) {
    const items = STORE_PROFILE_ITEMS.filter(function(i) { return i.type === t.key; });
    if (items.length === 0) return;
    html += `<div class="store-category-title">${t.icon} ${t.label}</div>`;
    html += '<div class="store-profile-grid">';
    items.forEach(function(item) {
      const isOwned = ownedItems.indexOf(item.id) !== -1;
      const isActive = currentUser && currentUser['active_' + item.type] === item.id;
      const canBuy = !isOwned && gold >= item.price;

      let previewHtml = '';
      if (item.preview) {
        previewHtml = `<div class="store-profile-preview-gif" style="background-image:url(${item.preview})"></div>`;
      } else if (item.color) {
        previewHtml = `<div class="store-profile-preview-color" style="background:${item.color}"></div>`;
      } else {
        previewHtml = `<div class="store-profile-preview-icon">${item.emoji}</div>`;
      }

      html += `<div class="store-profile-item ${isActive?'active':''} ${isOwned&&!isActive?'owned':''}"
        onclick="handleProfileItemClick('${item.id}','${item.type}',${item.price},'${item.name}')">`;
      html += `<div class="store-profile-preview-wrap">${previewHtml}</div>`;
      html += `<div class="store-profile-item-name">${item.emoji} ${item.name}</div>`;
      html += `<div class="store-profile-item-desc">${item.desc}</div>`;

      if (isActive) {
        html += `<div class="store-item-status active">✔ مفعل</div>`;
      } else if (isOwned) {
        html += `<div class="store-item-status owned" onclick="event.stopPropagation();activateProfileItem('${item.id}','${item.type}','${item.name}')">تفعيل</div>`;
      } else {
        html += `<div class="store-item-status buy ${canBuy?'':'locked'}">💰 ${item.price.toLocaleString('ar')}</div>`;
      }
      html += '</div>';
    });
    html += '</div>';
  });

  return html;
}

function switchStoreTab(tab) {
  storeActiveTab = tab;
  renderStoreSidebar();
}
window.switchStoreTab = switchStoreTab;

function handleGlitterClick(id, price, isFree) {
  if (!currentUser) return;
  const ownedItems = currentUser.ownedStoreItems || [];
  const isOwned = isFree || ownedItems.indexOf('glitter_' + id) !== -1;
  const currentSparkle = currentUser.nameSparkle || 'none';

  if (String(currentSparkle) === String(id)) {
    // إيقاف تشغيل اللمعة
    currentUser.nameSparkle = 'none';
    const memberObj = members.find(function(m) { return m.id === currentUser.id; });
    if (memberObj) memberObj.nameSparkle = 'none';
    saveUserData();
    applyFontToAllMessages(currentUser.id, currentUser.nameFont, currentUser.nameColor, currentUser.nameFontWeight, 'none');
    renderStoreSidebar();
    showChatNotifBanner('fa-star', '#94a3b8', 'تم إيقاف اللمعة', 'تم إزالة اللمعة من اسمك');
    return;
  }

  if (isOwned) {
    // تفعيل اللمعة
    currentUser.nameSparkle = String(id);
    const memberObj = members.find(function(m) { return m.id === currentUser.id; });
    if (memberObj) memberObj.nameSparkle = String(id);
    saveUserData();
    applyFontToAllMessages(currentUser.id, currentUser.nameFont, currentUser.nameColor, currentUser.nameFontWeight, String(id));
    renderStoreSidebar();
    const g = STORE_GLITTERS.find(function(x) { return x.id === id; });
    showChatNotifBanner('fa-star', '#f59e0b', '✨ تم تفعيل اللمعة', 'تم تطبيق ' + (g ? g.name : 'اللمعة') + ' على اسمك ✨');
    return;
  }

  // شراء
  const gold = currentUser.gold || 0;
  if (gold < price) {
    showChatNotifBanner('fa-coins', '#ef4444', 'رصيد غير كافي', 'تحتاج ' + price + ' ذهب - لديك ' + gold + ' ذهب');
    return;
  }

  // تأكيد الشراء
  const g = STORE_GLITTERS.find(function(x) { return x.id === id; });
  showStorePurchaseConfirm(
    '✨ شراء لمعة',
    (g ? g.name : 'لمعة') + ' - ' + price + ' ذهب',
    function() {
      currentUser.gold = (currentUser.gold || 0) - price;
      if (!currentUser.ownedStoreItems) currentUser.ownedStoreItems = [];
      currentUser.ownedStoreItems.push('glitter_' + id);
      currentUser.nameSparkle = String(id);
      const memberObj = members.find(function(m) { return m.id === currentUser.id; });
      if (memberObj) {
        memberObj.nameSparkle = String(id);
        memberObj.gold = currentUser.gold;
        memberObj.ownedStoreItems = currentUser.ownedStoreItems;
      }
      saveUserData();
      applyFontToAllMessages(currentUser.id, currentUser.nameFont, currentUser.nameColor, currentUser.nameFontWeight, String(id));
      renderStoreSidebar();
      showChatNotifBanner('fa-star', '#f59e0b', '✨ تم الشراء!', 'تم شراء ' + (g ? g.name : 'اللمعة') + ' وتفعيلها ✨');
    }
  );
}
window.handleGlitterClick = handleGlitterClick;

function handleProfileItemClick(itemId, itemType, price, itemName) {
  if (!currentUser) return;
  const ownedItems = currentUser.ownedStoreItems || [];
  const isOwned = ownedItems.indexOf(itemId) !== -1;
  const isActive = currentUser['active_' + itemType] === itemId;

  if (isActive) {
    // إلغاء التفعيل
    deactivateProfileItem(itemType);
    return;
  }

  if (isOwned) {
    activateProfileItem(itemId, itemType, itemName);
    return;
  }

  // شراء
  const gold = currentUser.gold || 0;
  if (gold < price) {
    showChatNotifBanner('fa-coins', '#ef4444', 'رصيد غير كافي', 'تحتاج ' + price + ' ذهب - لديك ' + gold + ' ذهب');
    return;
  }

  showStorePurchaseConfirm(
    '🛒 شراء ' + itemName,
    itemName + ' - ' + price.toLocaleString('ar') + ' ذهب',
    function() {
      currentUser.gold = (currentUser.gold || 0) - price;
      if (!currentUser.ownedStoreItems) currentUser.ownedStoreItems = [];
      currentUser.ownedStoreItems.push(itemId);
      const memberObj = members.find(function(m) { return m.id === currentUser.id; });
      if (memberObj) { memberObj.gold = currentUser.gold; memberObj.ownedStoreItems = currentUser.ownedStoreItems; }
      saveUserData();
      activateProfileItem(itemId, itemType, itemName);
    }
  );
}
window.handleProfileItemClick = handleProfileItemClick;

function activateProfileItem(itemId, itemType, itemName) {
  if (!currentUser) return;
  currentUser['active_' + itemType] = itemId;
  const memberObj = members.find(function(m) { return m.id === currentUser.id; });
  if (memberObj) memberObj['active_' + itemType] = itemId;

  // تطبيق التأثير
  const item = STORE_PROFILE_ITEMS.find(function(i) { return i.id === itemId; });
  if (item) {
    if (itemType === 'cover' && item.preview) {
      currentUser.coverUrl = item.preview;
      if (memberObj) memberObj.coverUrl = item.preview;
    }
    if (itemType === 'avatar' && item.preview) {
      currentUser.avatarBorderGif = item.preview;
      if (memberObj) memberObj.avatarBorderGif = item.preview;
    }
    if (itemType === 'theme' && item.color) {
      currentUser.profileTheme = item.color;
      if (memberObj) memberObj.profileTheme = item.color;
    }
    if (itemType === 'banner') {
      // سيفتح نافذة رفع صورة
      openBannerUpload();
      saveUserData();
      renderStoreSidebar();
      return;
    }
  }

  saveUserData();
  renderStoreSidebar();
  renderMembers();
  showChatNotifBanner('fa-palette', '#8b5cf6', 'تم التفعيل!', (itemName || 'العنصر') + ' تم تفعيله بنجاح ✨');
}
window.activateProfileItem = activateProfileItem;

function deactivateProfileItem(itemType) {
  if (!currentUser) return;
  delete currentUser['active_' + itemType];
  const memberObj = members.find(function(m) { return m.id === currentUser.id; });
  if (memberObj) delete memberObj['active_' + itemType];

  if (itemType === 'cover') { currentUser.coverUrl = null; if (memberObj) memberObj.coverUrl = null; }
  if (itemType === 'avatar') { delete currentUser.avatarBorderGif; if (memberObj) delete memberObj.avatarBorderGif; }
  if (itemType === 'theme') { delete currentUser.profileTheme; if (memberObj) delete memberObj.profileTheme; }
  if (itemType === 'banner') { delete currentUser.bannerUrl; if (memberObj) delete memberObj.bannerUrl; }

  saveUserData();
  renderStoreSidebar();
  renderMembers();
  showChatNotifBanner('fa-palette', '#94a3b8', 'تم الإيقاف', 'تم إلغاء تفعيل العنصر');
}
window.deactivateProfileItem = deactivateProfileItem;

function openBannerUpload() {
  const old = document.getElementById('banner-upload-overlay');
  if (old) old.remove();

  const overlay = document.createElement('div');
  overlay.id = 'banner-upload-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.6);padding:16px;';

  const box = document.createElement('div');
  box.style.cssText = 'background:#fff;border-radius:22px;overflow:hidden;width:100%;max-width:360px;box-shadow:0 24px 64px rgba(0,0,0,0.3);';

  box.innerHTML = `
    <div style="background:linear-gradient(135deg,#f5f3ff,#ede9fe);padding:20px 20px 16px;display:flex;align-items:center;justify-content:space-between;">
      <div style="display:flex;align-items:center;gap:12px;">
        <div style="font-size:32px;">🖼️</div>
        <div>
          <div style="font-size:16px;font-weight:800;color:#1e293b;">صورة البانر</div>
          <div style="font-size:11px;color:#64748b;">ارفع صورة تظهر في قسم معلوماتك</div>
        </div>
      </div>
      <button onclick="document.getElementById('banner-upload-overlay').remove()" style="width:30px;height:30px;border-radius:50%;background:rgba(0,0,0,0.08);border:none;color:#64748b;cursor:pointer;font-size:13px;display:flex;align-items:center;justify-content:center;"><i class="fas fa-times"></i></button>
    </div>
    <div style="padding:20px;">
      <div id="banner-preview-wrap" style="display:none;border-radius:12px;overflow:hidden;margin-bottom:14px;border:2px solid #e2e8f0;">
        <img id="banner-preview-img" src="" style="width:100%;max-height:160px;object-fit:cover;display:block;" />
      </div>
      <label for="banner-file-input" style="display:flex;align-items:center;justify-content:center;gap:10px;padding:16px;background:#f8fafc;border:2px dashed #cbd5e1;border-radius:14px;cursor:pointer;transition:all 0.2s;" onmouseover="this.style.borderColor='#7c3aed';this.style.background='#f5f3ff'" onmouseout="this.style.borderColor='#cbd5e1';this.style.background='#f8fafc'">
        <i class="fas fa-cloud-upload-alt" style="font-size:24px;color:#7c3aed;"></i>
        <div>
          <div style="font-size:14px;font-weight:800;color:#1e293b;">اضغط لرفع صورة</div>
          <div style="font-size:11px;color:#94a3b8;margin-top:2px;">PNG, JPG, GIF - حجم مناسب</div>
        </div>
      </label>
      <input type="file" id="banner-file-input" accept="image/*" style="display:none;" />
      <button id="banner-save-btn" onclick="saveBannerImage()" style="display:none;width:100%;margin-top:12px;padding:14px;background:linear-gradient(135deg,#7c3aed,#6d28d9);color:white;border:none;border-radius:13px;font-size:15px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;">
        <i class="fas fa-save"></i> حفظ صورة البانر
      </button>
    </div>
  `;

  overlay.appendChild(box);
  document.body.appendChild(overlay);
  overlay.addEventListener('click', function(e) { if (e.target === overlay) overlay.remove(); });

  const fileInput = document.getElementById('banner-file-input');
  if (fileInput) {
    fileInput.addEventListener('change', function(e) {
      const file = e.target.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = function(ev) {
        const previewWrap = document.getElementById('banner-preview-wrap');
        const previewImg = document.getElementById('banner-preview-img');
        const saveBtn = document.getElementById('banner-save-btn');
        if (previewImg) previewImg.src = ev.target.result;
        if (previewWrap) previewWrap.style.display = 'block';
        if (saveBtn) saveBtn.style.display = 'block';
        window._pendingBannerUrl = ev.target.result;
      };
      reader.readAsDataURL(file);
    });
  }
}
window.openBannerUpload = openBannerUpload;

function saveBannerImage() {
  if (!window._pendingBannerUrl || !currentUser) return;
  currentUser.bannerUrl = window._pendingBannerUrl;
  const memberObj = members.find(function(m) { return m.id === currentUser.id; });
  if (memberObj) memberObj.bannerUrl = window._pendingBannerUrl;
  delete window._pendingBannerUrl;
  saveUserData();
  const overlay = document.getElementById('banner-upload-overlay');
  if (overlay) overlay.remove();
  renderStoreSidebar();
  showChatNotifBanner('fa-image', '#7c3aed', '🖼️ تم الحفظ!', 'تم حفظ صورة البانر بنجاح ✨');
}
window.saveBannerImage = saveBannerImage;

function showStorePurchaseConfirm(title, desc, onConfirm) {
  const old = document.getElementById('store-confirm-overlay');
  if (old) old.remove();
  const overlay = document.createElement('div');
  overlay.id = 'store-confirm-overlay';
  overlay.style.cssText = 'position:fixed;top:0;left:0;right:0;bottom:0;z-index:99999;display:flex;align-items:center;justify-content:center;background:rgba(0,0,0,0.55);padding:16px;';
  const box = document.createElement('div');
  box.style.cssText = 'background:#fff;border-radius:20px;overflow:hidden;width:100%;max-width:300px;box-shadow:0 20px 50px rgba(0,0,0,0.3);';
  box.innerHTML = `
    <div style="background:linear-gradient(135deg,#fefce8,#fef3c7);padding:20px;text-align:center;">
      <div style="font-size:36px;margin-bottom:10px;">🛒</div>
      <div style="font-size:16px;font-weight:800;color:#1e293b;margin-bottom:4px;">${title}</div>
      <div style="font-size:13px;color:#92400e;">${desc}</div>
    </div>
    <div style="padding:16px;display:flex;flex-direction:column;gap:8px;">
      <button id="store-confirm-yes" style="width:100%;padding:13px;background:linear-gradient(135deg,#f59e0b,#d97706);color:white;border:none;border-radius:12px;font-size:15px;font-weight:800;cursor:pointer;font-family:Almarai,sans-serif;">💰 شراء</button>
      <button onclick="document.getElementById('store-confirm-overlay').remove()" style="width:100%;padding:11px;background:transparent;border:1.5px solid #e2e8f0;border-radius:12px;font-size:14px;font-weight:700;color:#64748b;cursor:pointer;font-family:Almarai,sans-serif;">إلغاء</button>
    </div>
  `;
  overlay.appendChild(box);
  document.body.appendChild(overlay);
  overlay.addEventListener('click', function(e) { if (e.target === overlay) overlay.remove(); });
  document.getElementById('store-confirm-yes').addEventListener('click', function() {
    overlay.remove();
    onConfirm();
  });
}
window.showStorePurchaseConfirm = showStorePurchaseConfirm;

// تحديث عرض الذهب في المتجر بعد كسب ذهب
function updateStoreGoldDisplay() {
  const el = document.getElementById('store-gold-display');
  if (el && currentUser) el.textContent = (currentUser.gold || 0).toLocaleString('ar') + ' ذهب';
}
window.updateStoreGoldDisplay = updateStoreGoldDisplay;


// نتحقق من عرض البانر في الملف الشخصي
function getBannerHtml(member) {
  if (!member || !member.bannerUrl) return '';
  return '<div style="width:100%;border-radius:12px;overflow:hidden;margin:12px 0;border:2px solid #e2e8f0;position:relative;">'
    + '<img src="' + member.bannerUrl + '" style="width:100%;max-height:160px;object-fit:cover;display:block;" />'
    + '<div style="position:absolute;bottom:0;left:0;right:0;background:linear-gradient(to top,rgba(0,0,0,0.5),transparent);padding:8px 12px;">'  
    + '<span style="color:white;font-size:11px;font-weight:700;">🖼️ بانر شخصي</span>'
    + '</div></div>';
}
window.getBannerHtml = getBannerHtml;

// إضافة نظام الجوائز الأسبوعية في أعلى المستويات
const WEEKLY_PRIZES = [
  { rank: 1, gold: 50000, frame: 'avatar_gold',   label: '🥇 المركز الأول',  color: '#f59e0b' },
  { rank: 2, gold: 30000, frame: 'avatar_galaxy',  label: '🥈 المركز الثاني', color: '#94a3b8' },
  { rank: 3, gold: 20000, frame: 'avatar_fire',    label: '🥉 المركز الثالث', color: '#cd7f32' },
];
window.WEEKLY_PRIZES = WEEKLY_PRIZES;

// نهاية

// ===== v2: متجر الدردشة الجديد (override) =====
// هذا الكود يستبدل المتجر القديم بالكامل

const STORE_NAME_GLOWS_V2 = [
  { id: 'glow_rainbow',  name: 'توهج قوس قزح',   price: 800,   emoji: '🌈', colors: 'linear-gradient(270deg,#ef4444,#f97316,#eab308,#22c55e,#3b82f6,#8b5cf6,#ec4899)', desc: 'اسمك يتوهج بألوان قوس قزح' },
  { id: 'glow_gold',     name: 'توهج ذهبي',       price: 1000,  emoji: '✨', colors: 'linear-gradient(270deg,#f59e0b,#fbbf24,#fde68a,#f59e0b)', desc: 'توهج ذهبي ملكي' },
  { id: 'glow_fire',     name: 'توهج الجمر',       price: 1200,  emoji: '🔥', colors: 'linear-gradient(270deg,#dc2626,#f97316,#fbbf24,#dc2626)', desc: 'توهج ناري متوهج' },
  { id: 'glow_ocean',    name: 'توهج المحيط',      price: 1200,  emoji: '🌊', colors: 'linear-gradient(270deg,#0891b2,#06b6d4,#67e8f9,#0891b2)', desc: 'توهج زرقاء المحيط' },
  { id: 'glow_galaxy',   name: 'توهج المجرة',      price: 1500,  emoji: '🌌', colors: 'linear-gradient(270deg,#4c1d95,#7c3aed,#a855f7,#ec4899,#4c1d95)', desc: 'توهج مجرة كونية' },
  { id: 'glow_rose',     name: 'توهج الورد',       price: 1500,  emoji: '🌹', colors: 'linear-gradient(270deg,#be185d,#ec4899,#f9a8d4,#be185d)', desc: 'توهج وردي رومانسي' },
  { id: 'glow_emerald',  name: 'توهج الزمرد',      price: 2000,  emoji: '💚', colors: 'linear-gradient(270deg,#065f46,#059669,#6ee7b7,#065f46)', desc: 'توهج زمردي نادر' },
  { id: 'glow_royal',    name: 'توهج الملوك',      price: 3000,  emoji: '👑', colors: 'linear-gradient(270deg,#1e3a5f,#2563eb,#7c3aed,#f59e0b,#1e3a5f)', desc: 'توهج ملكي حصري' },
  { id: 'glow_neon',     name: 'توهج النيون',      price: 2500,  emoji: '⚡', colors: 'linear-gradient(270deg,#00ff88,#00ffff,#ff00ff,#00ff88)', desc: 'توهج نيون إلكتروني' },
  { id: 'glow_sunset',   name: 'توهج الغروب',      price: 2000,  emoji: '🌅', colors: 'linear-gradient(270deg,#f97316,#f59e0b,#ef4444,#db2777,#f97316)', desc: 'توهج ألوان الغروب' },
];

const STORE_PROFILE_ITEMS_V2 = [
  { id: 'cover_fire',    type: 'cover',  name: 'غلاف النار',         price: 5000,  emoji: '🔥', preview: 'https://i.gifer.com/8RJH.gif',  desc: 'غلاف متحرك بألوان النار' },
  { id: 'cover_galaxy',  type: 'cover',  name: 'غلاف المجرة',       price: 6000,  emoji: '🌌', preview: 'https://i.gifer.com/7ZJX.gif',  desc: 'غلاف مجرة فضائية متحركة' },
  { id: 'cover_ocean',   type: 'cover',  name: 'غلاف المحيط',       price: 5500,  emoji: '🌊', preview: 'https://i.gifer.com/fy5Z.gif',  desc: 'غلاف أمواج المحيط' },
  { id: 'cover_aurora',  type: 'cover',  name: 'غلاف الشفق القطبي', price: 8000,  emoji: '🌅', preview: 'https://i.gifer.com/YLtA.gif',  desc: 'غلاف الشفق القطبي الخرافي' },
  { id: 'cover_magic',   type: 'cover',  name: 'غلاف السحر',        price: 7000,  emoji: '✨',  preview: 'https://i.gifer.com/FR1n.gif',  desc: 'غلاف سحري متألق' },

  { id: 'theme_gold',    type: 'theme',  name: 'ثيم الذهب',         price: 3000,  emoji: '🟡', preview: '',  desc: 'ألوان ذهبية فاخرة للملف', color: 'linear-gradient(135deg,#f59e0b,#fbbf24)' },
  { id: 'theme_ocean',   type: 'theme',  name: 'ثيم المحيط',        price: 3000,  emoji: '🟦', preview: '',  desc: 'ألوان زرقاء للملف الشخصي', color: 'linear-gradient(135deg,#0891b2,#38bdf8)' },
  { id: 'theme_rose',    type: 'theme',  name: 'ثيم الورد',         price: 3000,  emoji: '🌸', preview: '',  desc: 'ألوان وردية للملف الشخصي', color: 'linear-gradient(135deg,#ec4899,#f9a8d4)' },
  { id: 'theme_night',   type: 'theme',  name: 'ثيم الليل',         price: 3500,  emoji: '🌙', preview: '',  desc: 'ألوان داكنة فاخرة', color: 'linear-gradient(135deg,#1e293b,#334155)' },
  { id: 'theme_forest',  type: 'theme',  name: 'ثيم الغابة',        price: 4000,  emoji: '🌿', preview: '',  desc: 'ألوان خضراء طبيعية', color: 'linear-gradient(135deg,#059669,#6ee7b7)' },
  { id: 'theme_galaxy',  type: 'theme',  name: 'ثيم المجرة',        price: 5000,  emoji: '🔮', preview: '',  desc: 'ألوان بنفسجية كونية', color: 'linear-gradient(135deg,#4c1d95,#7c3aed,#a855f7)' },
  { id: 'banner_photo',  type: 'banner', name: 'صورة بانر شخصية',   price: 5000,  emoji: '🖼️', preview: '', desc: 'أضف صورة بانر أسفل معلوماتك في الملف الشخصي' },
];

let _storeActiveTab = 'glow';

// Override renderStoreSidebar
renderStoreSidebar = function() {
  var sidebar = document.getElementById('store-sidebar');
  if (!sidebar) return;
  var content = sidebar.querySelector('.store-sidebar-content');
  if (!content) return;

  var gold = currentUser ? (currentUser.gold || 0) : 0;
  var ownedItems = currentUser ? (currentUser.ownedStoreItems || []) : [];

  content.innerHTML = '<div class="store-container">'
    + '<div class="store-gold-bar">'
    + '<div class="store-gold-icon">💰</div>'
    + '<div class="store-gold-info"><div class="store-gold-label">رصيدك الآن</div><div class="store-gold-amount" id="store-gold-display">' + gold.toLocaleString('ar') + ' ذهب</div></div>'
    + '<div class="store-gold-earn-hint">1 رسالة = 1 ذهب 💬</div>'
    + '</div>'
    + '<div class="store-tabs">'
    + '<button class="store-tab ' + (_storeActiveTab === 'glow' ? 'active' : '') + '" onclick="_switchStoreTab(\'glow\')" style="flex:1;display:flex;flex-direction:column;align-items:center;gap:5px;padding:10px 8px;border:2px solid ' + (_storeActiveTab === 'glow' ? '#fde68a' : '#f1f5f9') + ';background:' + (_storeActiveTab === 'glow' ? 'linear-gradient(135deg,#fef9ee,#fef3c7)' : 'white') + ';border-radius:14px;cursor:pointer;font-size:11px;font-weight:700;color:' + (_storeActiveTab === 'glow' ? '#d97706' : '#64748b') + ';font-family:Almarai,sans-serif;transition:all 0.25s;"><span style="font-size:20px;">✨</span><span>توهج الأسماء</span></button>'
    + '<button class="store-tab ' + (_storeActiveTab === 'frames' ? 'active' : '') + '" onclick="_switchStoreTab(\'frames\')" style="flex:1;display:flex;flex-direction:column;align-items:center;gap:5px;padding:10px 8px;border:2px solid ' + (_storeActiveTab === 'frames' ? '#fde68a' : '#f1f5f9') + ';background:' + (_storeActiveTab === 'frames' ? 'linear-gradient(135deg,#fef9ee,#fef3c7)' : 'white') + ';border-radius:14px;cursor:pointer;font-size:11px;font-weight:700;color:' + (_storeActiveTab === 'frames' ? '#d97706' : '#64748b') + ';font-family:Almarai,sans-serif;transition:all 0.25s;"><span style="font-size:20px;">🖳️</span><span>الإطارات</span></button>'
    + '<button class="store-tab ' + (_storeActiveTab === 'profile' ? 'active' : '') + '" onclick="_switchStoreTab(\'profile\')" style="flex:1;display:flex;flex-direction:column;align-items:center;gap:5px;padding:10px 8px;border:2px solid ' + (_storeActiveTab === 'profile' ? '#fde68a' : '#f1f5f9') + ';background:' + (_storeActiveTab === 'profile' ? 'linear-gradient(135deg,#fef9ee,#fef3c7)' : 'white') + ';border-radius:14px;cursor:pointer;font-size:11px;font-weight:700;color:' + (_storeActiveTab === 'profile' ? '#d97706' : '#64748b') + ';font-family:Almarai,sans-serif;transition:all 0.25s;"><span style="font-size:20px;">🎨</span><span>تخصيص الملف</span></button>'
    + '</div>'
    + '<div id="store-tab-content">' + _buildStoreContent(_storeActiveTab, ownedItems, gold) + '</div>'
    + '</div>';
};

function _switchStoreTab(tab) {
  _storeActiveTab = tab;
  renderStoreSidebar();
}
window._switchStoreTab = _switchStoreTab;

function _buildStoreContent(tab, ownedItems, gold) {
  if (tab === 'glow')    return _buildGlowTab(ownedItems, gold);
  if (tab === 'frames')  return _buildFramesTab();
  if (tab === 'profile') return _buildProfileTab(ownedItems, gold);
  return '';
}

function _buildGlowTab(ownedItems, gold) {
  var currentGlow = currentUser ? (currentUser.nameGlow || 'none') : 'none';
  var html = '<div class="store-section-title">✨ توهج الأسماء</div>';
  html += '<div style="font-size:12px;color:#64748b;background:#fef9ee;border:1px solid #fde68a;border-radius:10px;padding:8px 12px;margin-bottom:14px;text-align:center;">💡 اسمك ينبض ويتوهج في كل القوائم والشات!</div>';
  html += '<div class="store-glow-grid">';

  STORE_NAME_GLOWS_V2.forEach(function(g) {
    var isActive = currentGlow === g.id;
    var isOwned = ownedItems.indexOf(g.id) !== -1;
    var canBuy = !isOwned && gold >= g.price;
    var previewName = escapeHtml(currentUser ? currentUser.name : 'اسمك');

    html += '<div class="store-glow-item ' + (isActive ? 'glow-active' : '') + '" onclick="_handleGlowClick(\'' + g.id + '\',' + g.price + ')" style="display:flex;flex-direction:column;align-items:center;gap:8px;background:' + (isActive ? 'linear-gradient(135deg,#fef9ee,#fef3c7)' : 'white') + ';border:2px solid ' + (isActive ? '#f59e0b' : '#f1f5f9') + ';border-radius:16px;padding:14px 10px;cursor:pointer;transition:all 0.25s;">';
    html += '<div style="width:100%;background:#f8fafc;border-radius:10px;padding:10px;text-align:center;border:1px solid #e2e8f0;">';
    html += '<span style="font-size:16px;font-weight:900;font-family:Cairo,sans-serif;background:' + g.colors + ';-webkit-background-clip:text;background-clip:text;color:transparent;background-size:200% auto;animation:glowPulse 3s linear infinite;display:inline-block;">' + previewName + '</span>';
    html += '</div>';
    html += '<div style="font-size:12px;font-weight:800;color:#1e293b;text-align:center;">' + g.emoji + ' ' + g.name + '</div>';
    html += '<div style="font-size:10px;color:#94a3b8;text-align:center;line-height:1.4;">' + g.desc + '</div>';
    if (isActive) {
      html += '<div style="font-size:11px;font-weight:800;padding:4px 12px;border-radius:20px;background:#f59e0b;color:white;">✔ مفعل - اضغط لإيقاف</div>';
    } else if (isOwned) {
      html += '<div style="font-size:11px;font-weight:800;padding:4px 12px;border-radius:20px;background:#22c55e;color:white;">تفعيل</div>';
    } else {
      html += '<div style="font-size:11px;font-weight:800;padding:4px 12px;border-radius:20px;background:' + (canBuy ? '#eff6ff' : '#f1f5f9') + ';color:' + (canBuy ? '#2563eb' : '#94a3b8') + ';border:1px solid ' + (canBuy ? '#bfdbfe' : '#e2e8f0') + ';">💰 ' + g.price.toLocaleString('ar') + ' ذهب</div>';
    }
    html += '</div>';
  });
  html += '</div>';
  return html;
}

function _buildFramesTab() {
  return '<div class="store-section-title">🖳️ إطارات الأفاتار</div>'
    + '<div class="store-coming-soon" style="margin:20px;">'
    + '<div style="font-size:60px;margin-bottom:16px;">🖳️</div>'
    + '<h3 style="font-size:22px;color:#f59e0b;font-weight:800;">إطارات الأفاتار</h3>'
    + '<p style="font-size:15px;color:#94a3b8;line-height:1.7;">سيتم إضافة إطارات رائعة لأفاتارك قريباً ✨</p>'
    + '<div style="background:rgba(255,255,255,0.5);border-radius:12px;padding:12px;margin-top:14px;font-size:12px;color:#64748b;">🔔 سيتم إطلاقها مع التحديث القادم</div>'
    + '</div>';
}

function _buildProfileTab(ownedItems, gold) {
  var sections = [
    { key: 'cover_icon', label: '🏷️ أيقونات الغلاف',       desc: 'أيقونة جميلة فوق غلافك' },
    { key: 'banner',     label: '🖼️ صورة البانر الشخصية',  desc: 'صورة أسفل قسم معلوماتك' },
  ];

  var html = '<div class="store-section-title">🎨 تخصيص الملف الشخصي</div>';

  sections.forEach(function(sec) {
    var items = STORE_PROFILE_ITEMS_V2.filter(function(i) { return i.type === sec.key; });
    if (items.length === 0) return;
    html += '<div style="font-size:13px;font-weight:800;color:#475569;margin:12px 0 4px;display:flex;align-items:center;gap:6px;">' + sec.label + '</div>';
    html += '<div style="font-size:11px;color:#94a3b8;margin-bottom:8px;">' + sec.desc + '</div>';
    html += '<div class="store-profile-grid">';
    items.forEach(function(item) {
      var isOwned = ownedItems.indexOf(item.id) !== -1;
      var isActive = currentUser && currentUser['active_' + item.type] === item.id;
      var canBuy = !isOwned && gold >= item.price;
      var previewHtml = '';
      if (item.preview) {
        previewHtml = '<div class="store-profile-preview-gif" style="background-image:url(' + item.preview + ')"></div>';
      } else if (item.color) {
        previewHtml = '<div class="store-profile-preview-color" style="background:' + item.color + '"></div>';
      } else {
        previewHtml = '<div class="store-profile-preview-icon">' + item.emoji + '</div>';
      }
      html += '<div class="store-profile-item ' + (isActive ? 'active' : '') + ' ' + (isOwned && !isActive ? 'owned' : '') + '" onclick="_handleProfileItemClick(\'' + item.id + '\',\'' + item.type + '\',' + item.price + ',\'' + item.name.replace(/'/g, '') + '\')">';
      html += '<div class="store-profile-preview-wrap">' + previewHtml + '</div>';
      html += '<div class="store-profile-item-name">' + item.emoji + ' ' + item.name + '</div>';
      html += '<div class="store-profile-item-desc">' + item.desc + '</div>';
      if (isActive) {
        html += '<div class="store-item-status active">✔ مفعل</div>';
      } else if (isOwned) {
        html += '<div class="store-item-status owned" onclick="event.stopPropagation();_activateProfileItem(\'' + item.id + '\',\'' + item.type + '\',\'' + item.name.replace(/'/g, '') + '\');">تفعيل</div>';
      } else {
        html += '<div class="store-item-status buy ' + (canBuy ? '' : 'locked') + '">💰 ' + item.price.toLocaleString('ar') + '</div>';
      }
      html += '</div>';
    });
    html += '</div>';
  });
  return html;
}

function _handleGlowClick(glowId, price) {
  if (!currentUser) return;
  var ownedItems = currentUser.ownedStoreItems || [];
  var isOwned = ownedItems.indexOf(glowId) !== -1;
  var currentGlow = currentUser.nameGlow || 'none';

  if (currentGlow === glowId) {
    currentUser.nameGlow = 'none';
    var memberObj = members.find(function(m) { return m.id === currentUser.id; });
    if (memberObj) memberObj.nameGlow = 'none';
    saveUserData();
    _applyGlowToAllNames(currentUser.id, 'none');
    renderStoreSidebar();
    showChatNotifBanner('fa-star', '#94a3b8', 'تم إيقاف التوهج', 'تم إزالة التوهج من اسمك');
    return;
  }

  if (isOwned) {
    currentUser.nameGlow = glowId;
    var memberObj = members.find(function(m) { return m.id === currentUser.id; });
    if (memberObj) memberObj.nameGlow = glowId;
    saveUserData();
    _applyGlowToAllNames(currentUser.id, glowId);
    renderStoreSidebar();
    var g = STORE_NAME_GLOWS_V2.find(function(x) { return x.id === glowId; });
    showChatNotifBanner('fa-star', '#f59e0b', '✨ تم تفعيل التوهج', (g ? g.emoji + ' ' + g.name : 'التوهج') + ' تم تطبيقه على اسمك في كل القوائم ✨');
    return;
  }

  var gold = currentUser.gold || 0;
  if (gold < price) {
    showChatNotifBanner('fa-coins', '#ef4444', 'رصيد غير كافي', 'تحتاج ' + price.toLocaleString('ar') + ' ذهب - لديك ' + gold.toLocaleString('ar') + ' ذهب');
    return;
  }

  var g = STORE_NAME_GLOWS_V2.find(function(x) { return x.id === glowId; });
  showStorePurchaseConfirm(
    g ? g.emoji + ' شراء ' + g.name : 'شراء توهج',
    (g ? g.name : 'توهج') + ' مقابل ' + price.toLocaleString('ar') + ' ذهب',
    function() {
      currentUser.gold = (currentUser.gold || 0) - price;
      if (!currentUser.ownedStoreItems) currentUser.ownedStoreItems = [];
      currentUser.ownedStoreItems.push(glowId);
      currentUser.nameGlow = glowId;
      var mObj = members.find(function(m) { return m.id === currentUser.id; });
      if (mObj) { mObj.nameGlow = glowId; mObj.gold = currentUser.gold; mObj.ownedStoreItems = currentUser.ownedStoreItems; }
      saveUserData();
      _applyGlowToAllNames(currentUser.id, glowId);
      renderStoreSidebar();
      showChatNotifBanner('fa-star', '#f59e0b', '✨ تم الشراء!', (g ? g.emoji + ' ' + g.name : 'التوهج') + ' تم شراؤه وتفعيله ✨');
    }
  );
}
window._handleGlowClick = _handleGlowClick;

function _applyGlowToAllNames(userId, glowId) {
  var member = members.find(function(m) { return m.id === userId; });
  if (member) member.nameGlow = glowId;
  document.querySelectorAll('.username[data-author-id="' + userId + '"]').forEach(function(el) {
    applySavedNameEffect(el, member || { nameGlow: glowId, nameSparkle: 'none' });
  });
  // تطبيق على قائمة الأعضاء أيضاً
  document.querySelectorAll('.member-name[data-uid="' + userId + '"]').forEach(function(el) {
    applySavedNameEffect(el, member || { nameGlow: glowId, nameSparkle: 'none' });
  });
  renderMembers();
  if (typeof sidebarTab !== 'undefined' && sidebarTab === 'friends') renderFriendsSidebar();
  if (typeof sidebarTab !== 'undefined' && sidebarTab === 'vip-members') renderVipMembersSidebar();
}

function _applyGlowToElement(el, glowId, member) {
  if (!glowId || glowId === 'none') {
    el.style.backgroundImage = '';
    el.style.webkitBackgroundClip = '';
    el.style.backgroundClip = '';
    el.style.backgroundSize = '';
    el.style.animation = '';
    el.style.display = '';
    el.style.transform = '';
    el.style.filter = '';
    el.style.webkitTextFillColor = '';
    el.style.textShadow = '';
    clearNameEffectClasses(el);
    if (member) el.style.color = member.nameColor || member.color || '';
    return;
  }
  var g = STORE_NAME_GLOWS_V2.find(function(x) { return x.id === glowId; });
  if (!g) return;
  // تطبيق التوهج مع الأنيميشن الكامل
  el.className += (el.className ? ' ' : '') + 'name-effect-active name-effect-glow';
  el.style.backgroundImage = g.colors;
  el.style.webkitBackgroundClip = 'text';
  el.style.backgroundClip = 'text';
  el.style.color = 'transparent';
  el.style.webkitTextFillColor = 'transparent';
  el.style.backgroundSize = '200% auto';
  el.style.display = 'inline-block';
  // الأنيميشن: glowPulse (تحريك الألوان) + nameGlowBeat (ينبض ويكبر ويصغر)
  el.style.animation = 'glowPulse 2s linear infinite, nameGlowBeat 1.6s ease-in-out infinite';
  el.style.fontWeight = '900';
}
window._applyGlowToAllNames = _applyGlowToAllNames;
window._applyGlowToElement = _applyGlowToElement;

function _handleProfileItemClick(itemId, itemType, price, itemName) {
  if (!currentUser) return;
  var ownedItems = currentUser.ownedStoreItems || [];
  var isOwned = ownedItems.indexOf(itemId) !== -1;
  var isActive = currentUser['active_' + itemType] === itemId;

  if (isActive) { _deactivateProfileItem(itemType); return; }
  if (isOwned) { _activateProfileItem(itemId, itemType, itemName); return; }

  var gold = currentUser.gold || 0;
  if (gold < price) {
    showChatNotifBanner('fa-coins', '#ef4444', 'رصيد غير كافي', 'تحتاج ' + price.toLocaleString('ar') + ' ذهب - لديك ' + gold.toLocaleString('ar') + ' ذهب');
    return;
  }

  var item = STORE_PROFILE_ITEMS_V2.find(function(i) { return i.id === itemId; });
  showStorePurchaseConfirm(
    (item ? item.emoji : '🛒') + ' شراء ' + itemName,
    itemName + ' مقابل ' + price.toLocaleString('ar') + ' ذهب',
    function() {
      currentUser.gold = (currentUser.gold || 0) - price;
      if (!currentUser.ownedStoreItems) currentUser.ownedStoreItems = [];
      currentUser.ownedStoreItems.push(itemId);
      var mObj = members.find(function(m) { return m.id === currentUser.id; });
      if (mObj) { mObj.gold = currentUser.gold; mObj.ownedStoreItems = currentUser.ownedStoreItems; }
      saveUserData();
      _activateProfileItem(itemId, itemType, itemName);
    }
  );
}
window._handleProfileItemClick = _handleProfileItemClick;

function _activateProfileItem(itemId, itemType, itemName) {
  if (!currentUser) return;
  currentUser['active_' + itemType] = itemId;
  var mObj = members.find(function(m) { return m.id === currentUser.id; });
  if (mObj) mObj['active_' + itemType] = itemId;

  var item = STORE_PROFILE_ITEMS_V2.find(function(i) { return i.id === itemId; });
  if (item) {
    if (itemType === 'cover' && item.preview) { currentUser.coverUrl = item.preview; if (mObj) mObj.coverUrl = item.preview; }
    if (itemType === 'avatar' && item.preview) { currentUser.avatarBorderGif = item.preview; if (mObj) mObj.avatarBorderGif = item.preview; }
    if (itemType === 'theme' && item.color) { currentUser.profileTheme = item.color; if (mObj) mObj.profileTheme = item.color; }
    if (itemType === 'cover_icon') {
      // إيقاف الأيقونة الحالية إن كانت نفسها
      if (currentUser.coverIcon === item.emoji && currentUser['active_cover_icon'] === itemId) {
        delete currentUser.coverIcon;
        if (mObj) delete mObj.coverIcon;
      } else {
        currentUser.coverIcon = item.emoji;
        if (mObj) mObj.coverIcon = item.emoji;
      }
    }
    if (itemType === 'banner') {
      openBannerUpload();
      saveUserData();
      renderStoreSidebar();
      return;
    }
  }
  saveUserData();
  renderStoreSidebar();
  renderMembers();
  showChatNotifBanner('fa-palette', '#8b5cf6', '✨ تم التفعيل!', (itemName || 'العنصر') + ' تم تفعيله بنجاح في ملفك الشخصي ✨');
}
window._activateProfileItem = _activateProfileItem;

function _deactivateProfileItem(itemType) {
  if (!currentUser) return;
  delete currentUser['active_' + itemType];
  var mObj = members.find(function(m) { return m.id === currentUser.id; });
  if (mObj) delete mObj['active_' + itemType];
  if (itemType === 'cover') { currentUser.coverUrl = null; if (mObj) mObj.coverUrl = null; }
  if (itemType === 'avatar') { delete currentUser.avatarBorderGif; if (mObj) delete mObj.avatarBorderGif; }
  if (itemType === 'theme') { delete currentUser.profileTheme; if (mObj) delete mObj.profileTheme; }
  if (itemType === 'cover_icon') { delete currentUser.coverIcon; if (mObj) delete mObj.coverIcon; }
  if (itemType === 'banner') { delete currentUser.bannerUrl; if (mObj) delete mObj.bannerUrl; }
  saveUserData();
  renderStoreSidebar();
  renderMembers();
  showChatNotifBanner('fa-palette', '#94a3b8', 'تم الإيقاف', 'تم إلغاء تفعيل العنصر');
}
window._deactivateProfileItem = _deactivateProfileItem;

// ===== أغنية الملف الشخصي =====
// إضافة عنصر الأغنية لقائمة المنتجات
if (!STORE_PROFILE_ITEMS_V2.find(function(i){ return i.id === 'profile_song'; })) {
  STORE_PROFILE_ITEMS_V2.push(
    { id: 'profile_song', type: 'song', name: 'أغنية الملف الشخصي', price: 1000, emoji: '🎵', preview: '', desc: 'أغنية تعزف عند فتح ملفك الشخصي' }
  );
}

// override _buildProfileTab لإضافة قسم الأغنية وحذف الغلاف المتحرك
var _origBuildProfileTab = _buildProfileTab;
_buildProfileTab = function(ownedItems, gold) {
  var sections = [
    { key: 'song',       label: '🎵 أغنية الملف الشخصي',   desc: 'أغنية تعزف عند فتح ملفك' },
  ];

  var html = '<div class="store-section-title">🎨 تخصيص الملف الشخصي</div>';

  sections.forEach(function(sec) {
    var items = STORE_PROFILE_ITEMS_V2.filter(function(i) { return i.type === sec.key; });
    if (items.length === 0) return;
    html += '<div style="font-size:13px;font-weight:800;color:#475569;margin:12px 0 4px;display:flex;align-items:center;gap:6px;">' + sec.label + '</div>';
    html += '<div style="font-size:11px;color:#94a3b8;margin-bottom:8px;">' + sec.desc + '</div>';

    if (sec.key === 'song') {
      // عرض خاص لأغنية الملف
      var songItem = items[0];
      var isOwned = ownedItems.indexOf(songItem.id) !== -1;
      var currentSong = currentUser ? (currentUser.profileSong || '') : '';
      var currentSongName = currentUser ? (currentUser.profileSongName || '') : '';
      var canBuy = !isOwned && gold >= songItem.price;

      html += '<div style="background:' + (isOwned ? 'linear-gradient(135deg,#f0fdf4,#dcfce7)' : 'white') + ';border:2px solid ' + (isOwned ? '#22c55e' : '#f1f5f9') + ';border-radius:16px;padding:16px;">';
      html += '<div style="display:flex;align-items:center;gap:12px;margin-bottom:12px;">';
      html += '<div style="font-size:36px;">🎵</div>';
      html += '<div><div style="font-size:14px;font-weight:800;color:#1e293b;">أغنية الملف الشخصي</div><div style="font-size:11px;color:#64748b;line-height:1.5;">ارفع أغنية من هاتفك تعزف عند فتح ملفك 🎶</div></div>';
      html += '</div>';

      if (!isOwned) {
        html += '<div style="text-align:center;padding:10px;background:#fef9ee;border-radius:12px;margin-bottom:12px;">';
        html += '<div style="font-size:13px;font-weight:800;color:#d97706;">💰 ' + songItem.price.toLocaleString('ar') + ' ذهب</div>';
        html += '<div style="font-size:11px;color:#92400e;margin-top:3px;">اشتري الميزة لرفع أغنية من هاتفك</div>';
        html += '</div>';
        html += '<button onclick="_buySongFeature()" style="width:100%;padding:12px;background:' + (canBuy ? 'linear-gradient(135deg,#f59e0b,#d97706)' : '#f1f5f9') + ';color:' + (canBuy ? 'white' : '#94a3b8') + ';border:none;border-radius:12px;font-size:14px;font-weight:800;cursor:' + (canBuy ? 'pointer' : 'not-allowed') + ';font-family:Almarai,sans-serif;">';
        html += canBuy ? '🛒 شراء ميزة الأغنية' : '🔒 رصيد غير كافي';
        html += '</button>';
      } else {
        // مشترى - عرض حقل رفع الأغنية من الجهاز
        html += '<div style="margin-bottom:10px;">';
        if (currentSong) {
          // الأغنية موجودة - عرضها مع زر تشغيل وزر حذف
          html += '<div style="background:#f8fafc;border:1.5px solid #e2e8f0;border-radius:10px;padding:10px 12px;margin-bottom:10px;display:flex;align-items:center;gap:8px;">';
          html += '<span style="font-size:18px;">🎵</span>';
          html += '<div style="flex:1;min-width:0;"><div style="font-size:12px;font-weight:700;color:#1e293b;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHtml(currentSongName || 'أغنيتي') + '</div><div style="font-size:10px;color:#22c55e;margin-top:1px;">✔ أغنية مفعلة في ملفك</div></div>';
          // زر تشغيل / إيقاف مضمن
          html += '<button id="store-song-play-btn" onclick="_toggleStoreSongPreview()" style="width:34px;height:34px;border-radius:50%;background:linear-gradient(135deg,#8b5cf6,#7c3aed);border:none;color:white;font-size:13px;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;transition:all 0.25s;" title="تشغيل"><i class="fas fa-play"></i></button>';
          html += '<button onclick="_removeSongFromProfile()" style="width:30px;height:30px;border-radius:50%;background:#fee2e2;border:none;color:#ef4444;font-size:11px;cursor:pointer;display:flex;align-items:center;justify-content:center;flex-shrink:0;" title="حذف الأغنية"><i class="fas fa-trash"></i></button>';
          html += '</div>';
        }
        // زر رفع ملف جديد
        html += '<label for="song-file-upload-input" style="display:flex;align-items:center;justify-content:center;gap:8px;padding:14px;background:#f5f3ff;border:2px dashed #8b5cf6;border-radius:12px;cursor:pointer;font-family:Almarai,sans-serif;font-size:13px;font-weight:700;color:#7c3aed;transition:all 0.2s;margin-bottom:6px;" onmouseover="this.style.background=\'#ede9fe\';this.style.borderColor=\'#6d28d9\'" onmouseout="this.style.background=\'#f5f3ff\';this.style.borderColor=\'#8b5cf6\'">';
        html += '<i class="fas fa-mobile-alt" style="font-size:18px;"></i>';
        html += '<div><div style="font-size:13px;font-weight:800;">' + (currentSong ? 'تغيير الأغنية' : 'ارفع أغنية من هاتفك') + '</div><div style="font-size:10px;color:#94a3b8;margin-top:2px;">MP3, WAV, OGG, M4A - حجم أقصى 15MB</div></div>';
        html += '</label>';
        html += '<input type="file" id="song-file-upload-input" accept="audio/*" style="display:none;" onchange="_uploadSongFile(this)" />';
        html += '</div>';
        html += '<div style="font-size:10px;color:#94a3b8;text-align:center;">💡 الأغنية ترفع من ذاكرة هاتفك مباشرة</div>';
      }
      html += '</div>';
      return;
    }

    html += '<div class="store-profile-grid">';
    items.forEach(function(item) {
      var isOwned = ownedItems.indexOf(item.id) !== -1;
      var isActive = currentUser && currentUser['active_' + item.type] === item.id;
      var canBuy = !isOwned && gold >= item.price;
      var previewHtml = '';
      if (item.preview) {
        previewHtml = '<div class="store-profile-preview-gif" style="background-image:url(' + item.preview + ')"></div>';
      } else if (item.color) {
        previewHtml = '<div class="store-profile-preview-color" style="background:' + item.color + '"></div>';
      } else {
        previewHtml = '<div class="store-profile-preview-icon">' + item.emoji + '</div>';
      }
      html += '<div class="store-profile-item ' + (isActive ? 'active' : '') + ' ' + (isOwned && !isActive ? 'owned' : '') + '" onclick="_handleProfileItemClick(\'' + item.id + '\',\'' + item.type + '\',' + item.price + ',\'' + item.name.replace(/'/g, '') + '\')">';
      html += '<div class="store-profile-preview-wrap">' + previewHtml + '</div>';
      html += '<div class="store-profile-item-name">' + item.emoji + ' ' + item.name + '</div>';
      html += '<div class="store-profile-item-desc">' + item.desc + '</div>';
      if (isActive) {
        html += '<div class="store-item-status active">✔ مفعل</div>';
      } else if (isOwned) {
        html += '<div class="store-item-status owned" onclick="event.stopPropagation();_activateProfileItem(\'' + item.id + '\',\'' + item.type + '\',\'' + item.name.replace(/'/g, '') + '\');">تفعيل</div>';
      } else {
        html += '<div class="store-item-status buy ' + (canBuy ? '' : 'locked') + '">💰 ' + item.price.toLocaleString('ar') + '</div>';
      }
      html += '</div>';
    });
    html += '</div>';
  });
  return html;
};
window._buildProfileTab = _buildProfileTab;

// شراء ميزة الأغنية
function _buySongFeature() {
  if (!currentUser) return;
  var price = 1000;
  var gold = currentUser.gold || 0;
  if (gold < price) {
    showChatNotifBanner('fa-coins', '#ef4444', 'رصيد غير كافي', 'تحتاج ' + price + ' ذهب - لديك ' + gold + ' ذهب');
    return;
  }
  showStorePurchaseConfirm(
    '🎵 شراء ميزة الأغنية',
    'أغنية الملف الشخصي مقابل 1,000 ذهب',
    function() {
      currentUser.gold = (currentUser.gold || 0) - price;
      if (!currentUser.ownedStoreItems) currentUser.ownedStoreItems = [];
      currentUser.ownedStoreItems.push('profile_song');
      var mObj = members.find(function(m) { return m.id === currentUser.id; });
      if (mObj) { mObj.gold = currentUser.gold; mObj.ownedStoreItems = currentUser.ownedStoreItems; }
      saveUserData();
      renderStoreSidebar();
      showChatNotifBanner('fa-music', '#22c55e', '🎵 تم الشراء!', 'يمكنك الآن رفع أغنية لملفك الشخصي ✨');
    }
  );
}
window._buySongFeature = _buySongFeature;

// حفظ رابط الأغنية (URL)
function _saveSongToProfile() {
  var input = document.getElementById('song-url-input');
  if (!input) return;
  var url = input.value.trim();
  if (!url) {
    showChatNotifBanner('fa-exclamation', '#f97316', 'تنبيه', 'أدخل رابط الأغنية أولاً');
    return;
  }
  if (!currentUser) return;
  currentUser.profileSong = url;
  currentUser.profileSongType = 'url';
  var mObj = members.find(function(m) { return m.id === currentUser.id; });
  if (mObj) { mObj.profileSong = url; mObj.profileSongType = 'url'; }
  saveUserData();
  renderStoreSidebar();
  showChatNotifBanner('fa-music', '#22c55e', '🎵 تم حفظ الأغنية!', 'ستظهر في ملفك الشخصي مع زر تشغيل 🎶');
}
window._saveSongToProfile = _saveSongToProfile;

// رفع ملف صوتي من الجهاز
function _uploadSongFile(input) {
  var file = input ? input.files[0] : null;
  if (!file) return;
  var allowed = ['audio/mpeg','audio/mp3','audio/wav','audio/ogg','audio/m4a','audio/aac','audio/x-m4a'];
  if (!allowed.includes(file.type) && !file.name.match(/\.(mp3|wav|ogg|m4a|aac)$/i)) {
    showChatNotifBanner('fa-exclamation', '#ef4444', 'خطأ', 'يرجى رفع ملف صوتي (MP3, WAV, OGG, M4A)');
    return;
  }
  // التحقق من حجم الملف - الحد الأقصى 600KB
  if (file.size > 600 * 1024) {
    showChatNotifBanner('fa-exclamation', '#f97316', 'الملف كبير جداً', 'الحجم الأقصى 600KB - اختر ملفاً أصغر');
    return;
  }
  // استخدام FileReader لحفظ الأغنية كـ base64 في التخزين الدائم
  var reader = new FileReader();
  reader.onload = function(ev) {
    var dataUrl = ev.target.result;
    if (!currentUser) return;
    currentUser.profileSong = dataUrl;
    currentUser.profileSongType = 'file';
    currentUser.profileSongName = file.name.replace(/\.[^.]+$/, '');
    var mObj2 = members.find(function(m) { return m.id === currentUser.id; });
    if (mObj2) {
      mObj2.profileSong = dataUrl;
      mObj2.profileSongType = 'file';
      mObj2.profileSongName = currentUser.profileSongName;
    }
    // حفظ دائم في التخزين
    safeStorage.setItem('fakhr_profile_song', JSON.stringify({
      song: dataUrl,
      name: currentUser.profileSongName,
      type: 'file'
    })).catch(function() {});
    saveUserData();
    renderStoreSidebar();
    showChatNotifBanner('fa-music', '#22c55e', '🎵 تم رفع الأغنية!', '"' + currentUser.profileSongName + '" تم رفعها وحفظت بنجاح 🎶');
  };
  reader.readAsDataURL(file);
}
window._uploadSongFile = _uploadSongFile;

// إزالة الأغنية
function _removeSongFromProfile() {
  if (!currentUser) return;
  delete currentUser.profileSong;
  delete currentUser.profileSongType;
  delete currentUser.profileSongName;
  var mObj = members.find(function(m) { return m.id === currentUser.id; });
  if (mObj) { delete mObj.profileSong; delete mObj.profileSongType; delete mObj.profileSongName; }
  // إيقاف الأغنية الحالية
  _stopProfileSong();
  saveUserData();
  renderStoreSidebar();
  showChatNotifBanner('fa-music', '#94a3b8', 'تم الحذف', 'تم إزالة أغنية ملفك الشخصي');
}
window._removeSongFromProfile = _removeSongFromProfile;

// تشغيل/إيقاف معاينة الأغنية من داخل المتجر
function _toggleStoreSongPreview() {
  var btn = document.getElementById('store-song-play-btn');
  if (!currentUser || !currentUser.profileSong) return;

  if (_profileSongPlaying) {
    // إيقاف
    _stopProfileSong();
    if (btn) {
      btn.innerHTML = '<i class="fas fa-play"></i>';
      btn.style.background = 'linear-gradient(135deg,#8b5cf6,#7c3aed)';
      btn.style.animation = '';
      btn.title = 'تشغيل';
    }
  } else {
    // تشغيل
    var audio = new Audio(currentUser.profileSong);
    audio.volume = 0.7;
    _profileSongPlayer = audio;
    audio.play().then(function() {
      _profileSongPlaying = true;
      if (btn) {
        btn.innerHTML = '<i class="fas fa-pause"></i>';
        btn.style.background = 'linear-gradient(135deg,#22c55e,#16a34a)';
        btn.style.animation = 'nameGlowBeat 1.6s ease-in-out infinite';
        btn.title = 'إيقاف';
      }
    }).catch(function() {
      showChatNotifBanner('fa-music', '#f97316', 'تنبيه', 'اضغط مرة أخرى للتشغيل');
    });
    audio.onended = function() {
      _profileSongPlaying = false;
      if (btn) { btn.innerHTML = '<i class="fas fa-play"></i>'; btn.style.background = 'linear-gradient(135deg,#8b5cf6,#7c3aed)'; btn.style.animation = ''; btn.title = 'تشغيل'; }
    };
  }
}
window._toggleStoreSongPreview = _toggleStoreSongPreview;

// تشغيل أغنية الملف الشخصي عند فتحه
function _playProfileSong(member) {
  // أوقف أي أغنية سابقة
  var old = document.getElementById('profile-song-audio');
  if (old) { old.pause(); old.remove(); }

  if (!member || !member.profileSong) return;
  var url = member.profileSong;

  // محاولة تشغيل مباشر (SoundCloud embed أو رابط mp3)
  // نعرض مشغل صوت مصغر في الملف الشخصي
  var audioBar = document.createElement('div');
  audioBar.id = 'profile-song-bar';
  audioBar.style.cssText = 'position:fixed;bottom:70px;left:50%;transform:translateX(-50%);z-index:10000;background:linear-gradient(135deg,#1e293b,#0f172a);border-radius:50px;padding:8px 18px;display:flex;align-items:center;gap:10px;box-shadow:0 8px 24px rgba(0,0,0,0.35);min-width:200px;max-width:90vw;';
  audioBar.innerHTML =
    '<span style="font-size:18px;animation:glowPulse 2s linear infinite;">🎵</span>'
    + '<div style="flex:1;min-width:0;"><div style="font-size:11px;font-weight:700;color:#e2e8f0;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">أغنية ' + escapeHtml(member.name) + '</div><div style="font-size:10px;color:#94a3b8;margin-top:1px;">جاري التشغيل...</div></div>'
    + '<button onclick="var b=document.getElementById(\'profile-song-bar\');if(b)b.remove();var a=document.getElementById(\'profile-song-audio\');if(a){a.pause();a.remove();}" style="width:24px;height:24px;border-radius:50%;background:rgba(255,255,255,0.1);border:none;color:#94a3b8;font-size:11px;cursor:pointer;display:flex;align-items:center;justify-content:center;"><i class="fas fa-times"></i></button>';

  document.body.appendChild(audioBar);

  // إزالة البار عند إغلاق الملف الشخصي
  setTimeout(function() {
    var profileModal = document.getElementById('profile_modal');
    if (profileModal) {
      var observer = new MutationObserver(function() {
        if (profileModal.style.display === 'none') {
          var bar = document.getElementById('profile-song-bar');
          if (bar) bar.remove();
          observer.disconnect();
        }
      });
      observer.observe(profileModal, { attributes: true, attributeFilter: ['style'] });
    }
  }, 100);
}
window._playProfileSong = _playProfileSong;

// تشغيل الأغنية يتم داخل showMemberProfile مباشرة
// حقن زر الأغنية يتم مباشرة في showMemberProfile عبر صف موسيقى الملف
window.showMemberProfile = showMemberProfile;

// تطبيق التوهج يتم داخل initChat مباشرة

// ===== نظام أغنية الملف الشخصي (النسخة الكاملة) =====

// متغير عالمي للمشغل الحالي
var _profileSongPlayer = null;
var _profileSongPlaying = false;

// تشغيل أغنية الملف الشخصي - النسخة الكاملة
function _playProfileSong(member) {
  // أوقف أي أغنية سابقة
  _stopProfileSong();

  if (!member || !member.profileSong) return;
  var url = member.profileSong;
  var isOwner = currentUser && member.id === currentUser.id;

  // إضافة زر التشغيل في الملف الشخصي
  _injectSongButtonInProfile(member);
}
window._playProfileSong = _playProfileSong;

// إضافة زر التشغيل داخل الملف الشخصي
function _injectSongButtonInProfile(member) {
  var oldBtn = document.getElementById('profile-song-player-wrap');
  if (oldBtn) oldBtn.remove();

  var infoContent = document.getElementById('info-content');
  if (!infoContent) return;

  var songUrl = member.profileSong;
  var songName = member.profileSongName || '';
  var isYoutube = songUrl.includes('youtube.com') || songUrl.includes('youtu.be');
  var isSoundcloud = songUrl.includes('soundcloud.com');
  var isFile = member.profileSongType === 'file' || songUrl.startsWith('data:audio');

  var displayName = songName || (isYoutube ? '🎤 يوتيوب' : isSoundcloud ? '☁️ SoundCloud' : isFile ? '🎵 ' + (songName || 'ملف صوتي') : '🎵 أغنية');

  var songWrap = document.createElement('div');
  songWrap.id = 'profile-song-player-wrap';
  songWrap.style.cssText = 'display:flex;align-items:center;justify-content:space-between;padding:12px 0;border-bottom:1px solid #e2e8f0;gap:8px;';

  var songLabel = document.createElement('span');
  songLabel.style.cssText = 'color:#64748b;font-weight:700;font-size:14px;display:flex;align-items:center;gap:6px;flex:1;min-width:0;';
  songLabel.innerHTML = '<i class="fas fa-music" style="width:20px;color:#8b5cf6;flex-shrink:0;"></i><span style="white-space:nowrap;overflow:hidden;text-overflow:ellipsis;">' + escapeHtml(displayName) + '</span>';

  var controlsDiv = document.createElement('div');
  controlsDiv.style.cssText = 'display:flex;align-items:center;gap:6px;flex-shrink:0;';

  // زر التشغيل/الإيقاف
  var playBtn = document.createElement('button');
  playBtn.id = 'song-play-btn';
  playBtn.style.cssText = 'width:38px;height:38px;border-radius:50%;background:linear-gradient(135deg,#8b5cf6,#7c3aed);border:none;color:white;font-size:15px;cursor:pointer;display:flex;align-items:center;justify-content:center;box-shadow:0 3px 10px rgba(139,92,246,0.4);transition:all 0.25s;flex-shrink:0;';
  playBtn.innerHTML = '<i class="fas fa-play"></i>';
  playBtn.title = 'تشغيل الأغنية';

  // زر إلغاء الأغنية (X)
  var stopBtn = document.createElement('button');
  stopBtn.id = 'song-stop-btn';
  stopBtn.style.cssText = 'width:30px;height:30px;border-radius:50%;background:rgba(239,68,68,0.1);border:1.5px solid #fecaca;color:#ef4444;font-size:11px;cursor:pointer;display:none;align-items:center;justify-content:center;transition:all 0.2s;flex-shrink:0;';
  stopBtn.innerHTML = '<i class="fas fa-stop"></i>';
  stopBtn.title = 'إيقاف الأغنية';

  playBtn.addEventListener('click', function() {
    if (_profileSongPlaying) {
      // إيقاف مؤقت
      _pauseProfileSong();
      playBtn.innerHTML = '<i class="fas fa-play"></i>';
      playBtn.style.background = 'linear-gradient(135deg,#8b5cf6,#7c3aed)';
      playBtn.style.animation = '';
      playBtn.title = 'تشغيل الأغنية';
      stopBtn.style.display = 'flex';
    } else {
      // تشغيل
      _startProfileSong(member, playBtn, stopBtn);
    }
  });

  stopBtn.addEventListener('click', function() {
    _stopProfileSong();
    playBtn.innerHTML = '<i class="fas fa-play"></i>';
    playBtn.style.background = 'linear-gradient(135deg,#8b5cf6,#7c3aed)';
    playBtn.style.animation = '';
    playBtn.title = 'تشغيل الأغنية';
    stopBtn.style.display = 'none';
  });

  controlsDiv.appendChild(playBtn);
  controlsDiv.appendChild(stopBtn);
  songWrap.appendChild(songLabel);
  songWrap.appendChild(controlsDiv);

  infoContent.insertBefore(songWrap, infoContent.firstChild);
}
window._injectSongButtonInProfile = _injectSongButtonInProfile;

// تشغيل الأغنية فعلياً
function _startProfileSong(member, playBtn, stopBtn) {
  var url = member.profileSong;
  var isYoutube = url.includes('youtube.com') || url.includes('youtu.be');
  var isSoundcloud = url.includes('soundcloud.com');
  var isDirectAudio = url.match(/\.(mp3|wav|ogg|m4a|aac)(\?.*)?$/i);

  if (isDirectAudio || (!isYoutube && !isSoundcloud)) {
    // تشغيل مباشر عبر Audio API
    if (!_profileSongPlayer) {
      _profileSongPlayer = new Audio(url);
    // حد 25 ثانية للأغنية
    window._song30Timer = setTimeout(function() {
      if (_profileSongPlayer) {
        _profileSongPlayer.pause();
        _profileSongPlaying = false;
        var pb = document.getElementById('song-play-btn');
        var pi = document.querySelector('[id^="profile-info-song-icon-"]');
        var sb = document.getElementById('song-stop-btn');
        var ib = document.querySelector('[id^="profile-info-song-btn-"]');
        if (pb) { pb.innerHTML = '<i class="fas fa-play"></i>'; pb.style.background = 'linear-gradient(135deg,#8b5cf6,#7c3aed)'; pb.style.animation = ''; }
        if (pi) pi.className = 'fas fa-play';
        if (sb) sb.style.display = 'none';
        if (ib) { ib.style.background = 'linear-gradient(135deg,#8b5cf6,#7c3aed)'; ib.style.animation = ''; }
      }
    }, 30000);
      _profileSongPlayer.loop = false;
      _profileSongPlayer.volume = 0.7;
      _profileSongPlayer.onended = function() {
        _profileSongPlaying = false;
        if (playBtn) { playBtn.innerHTML = '<i class="fas fa-play"></i>'; playBtn.style.background = 'linear-gradient(135deg,#8b5cf6,#7c3aed)'; }
        if (stopBtn) stopBtn.style.display = 'none';
      };
      _profileSongPlayer.onerror = function() {
        _profileSongPlaying = false;
        // محاولة فتح في نافذة جديدة
        showChatNotifBanner('fa-music', '#f97316', 'تعذر التشغيل', 'يتم فتح الرابط في نافذة جديدة...');
        setTimeout(function() { window.open(url, '_blank'); }, 1500);
      };
    }
    _profileSongPlayer.play().then(function() {
      _profileSongPlaying = true;
      if (playBtn) {
        playBtn.innerHTML = '<i class="fas fa-pause"></i>';
        playBtn.style.background = 'linear-gradient(135deg,#22c55e,#16a34a)';
        playBtn.style.animation = 'nameGlowBeat 1.6s ease-in-out infinite';
        playBtn.title = 'إيقاف مؤقت';
      }
      if (stopBtn) stopBtn.style.display = 'flex';
      showChatNotifBanner('fa-music', '#8b5cf6', '🎵 تشغيل الأغنية', 'أغنية ' + escapeHtml(member.name) + ' تعزف الآن 🎶');
    }).catch(function(err) {
      // المتصفح منع التشغيل التلقائي
      showChatNotifBanner('fa-music', '#f97316', 'اضغط مرة أخرى', 'اضغط زر التشغيل للاستماع');
    });
  } else if (isYoutube) {
    // يوتيوب - نفتح في نافذة صغيرة
    var videoId = _extractYoutubeId(url);
    if (videoId) {
      _showYoutubePlayer(videoId, member, playBtn, stopBtn);
    } else {
      window.open(url, '_blank');
    }
  } else if (isSoundcloud) {
    // SoundCloud - نفتح في نافذة صغيرة
    _showSoundcloudPlayer(url, member, playBtn, stopBtn);
  }
}
window._startProfileSong = _startProfileSong;

// استخراج ID يوتيوب
function _extractYoutubeId(url) {
  var match = url.match(/(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/ ]{11})/);
  return match ? match[1] : null;
}
window._extractYoutubeId = _extractYoutubeId;

// عرض مشغل يوتيوب مضمن
function _showYoutubePlayer(videoId, member, playBtn, stopBtn) {
  var old = document.getElementById('yt-player-overlay');
  if (old) old.remove();

  var overlay = document.createElement('div');
  overlay.id = 'yt-player-overlay';
  overlay.style.cssText = 'position:fixed;bottom:80px;right:16px;z-index:10001;background:#1e293b;border-radius:16px;overflow:hidden;box-shadow:0 12px 40px rgba(0,0,0,0.5);width:280px;';

  var header = document.createElement('div');
  header.style.cssText = 'display:flex;align-items:center;justify-content:space-between;padding:10px 14px;background:#0f172a;';
  header.innerHTML = '<span style="color:white;font-size:13px;font-weight:700;">🎬 ' + escapeHtml(member.name) + '</span>'
    + '<button onclick="var o=document.getElementById(\'yt-player-overlay\');if(o)o.remove();" style="background:transparent;border:none;color:#94a3b8;cursor:pointer;font-size:14px;"><i class="fas fa-times"></i></button>';

  var iframe = document.createElement('iframe');
  iframe.src = 'https://www.youtube.com/embed/' + videoId + '?autoplay=1&controls=1';
  iframe.style.cssText = 'width:100%;height:157px;border:none;display:block;';
  iframe.allow = 'autoplay; encrypted-media';
  iframe.allowFullscreen = true;

  overlay.appendChild(header);
  overlay.appendChild(iframe);
  document.body.appendChild(overlay);

  _profileSongPlaying = true;
  if (playBtn) { playBtn.innerHTML = '<i class="fas fa-pause"></i>'; playBtn.style.background = 'linear-gradient(135deg,#22c55e,#16a34a)'; }
  if (stopBtn) stopBtn.style.display = 'flex';

  showChatNotifBanner('fa-youtube', '#ef4444', '🎬 يوتيوب', 'تشغيل أغنية ' + escapeHtml(member.name) + ' 🎵');

  // عند إغلاق مشغل يوتيوب
  overlay.querySelector('button').addEventListener('click', function() {
    _profileSongPlaying = false;
    if (playBtn) { playBtn.innerHTML = '<i class="fas fa-play"></i>'; playBtn.style.background = 'linear-gradient(135deg,#8b5cf6,#7c3aed)'; playBtn.style.animation = ''; }
    if (stopBtn) stopBtn.style.display = 'none';
  });
}
window._showYoutubePlayer = _showYoutubePlayer;

// عرض مشغل SoundCloud مضمن
function _showSoundcloudPlayer(url, member, playBtn, stopBtn) {
  var old = document.getElementById('sc-player-overlay');
  if (old) old.remove();

  var overlay = document.createElement('div');
  overlay.id = 'sc-player-overlay';
  overlay.style.cssText = 'position:fixed;bottom:80px;right:16px;z-index:10001;background:#1e293b;border-radius:16px;overflow:hidden;box-shadow:0 12px 40px rgba(0,0,0,0.5);width:280px;';

  var header = document.createElement('div');
  header.style.cssText = 'display:flex;align-items:center;justify-content:space-between;padding:10px 14px;background:#0f172a;';
  header.innerHTML = '<span style="color:white;font-size:13px;font-weight:700;">☁️ ' + escapeHtml(member.name) + '</span>'
    + '<button onclick="var o=document.getElementById(\'sc-player-overlay\');if(o)o.remove();" style="background:transparent;border:none;color:#94a3b8;cursor:pointer;font-size:14px;"><i class="fas fa-times"></i></button>';

  var iframe = document.createElement('iframe');
  iframe.src = 'https://w.soundcloud.com/player/?url=' + encodeURIComponent(url) + '&auto_play=true&color=%238b5cf6&show_artwork=true';
  iframe.style.cssText = 'width:100%;height:166px;border:none;display:block;';
  iframe.allow = 'autoplay';

  overlay.appendChild(header);
  overlay.appendChild(iframe);
  document.body.appendChild(overlay);

  _profileSongPlaying = true;
  if (playBtn) { playBtn.innerHTML = '<i class="fas fa-pause"></i>'; playBtn.style.background = 'linear-gradient(135deg,#22c55e,#16a34a)'; }
  if (stopBtn) stopBtn.style.display = 'flex';

  showChatNotifBanner('fa-music', '#f97316', '☁️ SoundCloud', 'تشغيل أغنية ' + escapeHtml(member.name) + ' 🎵');
}
window._showSoundcloudPlayer = _showSoundcloudPlayer;

// إيقاف مؤقت
function _pauseProfileSong() {
  if (_profileSongPlayer && _profileSongPlaying) {
    _profileSongPlayer.pause();
    _profileSongPlaying = false;
  }
}
window._pauseProfileSong = _pauseProfileSong;

// إيقاف كامل وتنظيف
function _stopProfileSong() {
  // إلغاء مؤقت الـ 25 ثانية
  if (window._song30Timer) { clearTimeout(window._song30Timer); window._song30Timer = null; }
  if (_profileSongPlayer) {
    _profileSongPlayer.pause();
    _profileSongPlayer.currentTime = 0;
    _profileSongPlayer = null;
  }
  _profileSongPlaying = false;
  // إزالة مشغلات اليوتيوب وساوندكلاود
  var ytOverlay = document.getElementById('yt-player-overlay');
  if (ytOverlay) ytOverlay.remove();
  var scOverlay = document.getElementById('sc-player-overlay');
  if (scOverlay) scOverlay.remove();
  var barOld = document.getElementById('profile-song-bar');
  if (barOld) barOld.remove();
}
window._stopProfileSong = _stopProfileSong;

// ===== تشغيل/إيقاف الأغنية من زر المعلومات في الملف الشخصي =====
function _toggleProfileInfoSong(memberId) {
  var member = members.find(function(m) { return m.id === memberId; });
  // إذا كان المستخدم الحالي هو صاحب الملف وليس لديه member في القائمة نحاول currentUser
  if (!member && currentUser && currentUser.id === memberId) member = currentUser;
  if (!member || !member.profileSong) return;

  var btn = document.getElementById('profile-info-song-btn-' + memberId);
  var icon = document.getElementById('profile-info-song-icon-' + memberId);

  if (_profileSongPlaying) {
    // إيقاف مؤقت
    _pauseProfileSong();
    if (icon) icon.className = 'fas fa-play';
    if (btn) {
      btn.style.background = 'linear-gradient(135deg,#8b5cf6,#7c3aed)';
      btn.style.animation = '';
    }
  } else {
    // تشغيل - نستخدم _startProfileSong مع dummy btns
    var dummyPlay = { innerHTML: '', style: {}, title: '' };
    var dummyStop = { style: { display: 'none' } };
    _startProfileSong(member, dummyPlay, dummyStop);

    // تحديث الزر بعد لحظة
    setTimeout(function() {
      if (_profileSongPlaying) {
        if (icon) icon.className = 'fas fa-pause';
        if (btn) {
          btn.style.background = 'linear-gradient(135deg,#22c55e,#16a34a)';
          btn.style.animation = 'nameGlowBeat 1.6s ease-in-out infinite';
        }
        // عند انتهاء الأغنية أعد الزر
        if (_profileSongPlayer) {
          _profileSongPlayer.addEventListener('ended', function() {
            if (icon) icon.className = 'fas fa-play';
            if (btn) { btn.style.background = 'linear-gradient(135deg,#8b5cf6,#7c3aed)'; btn.style.animation = ''; }
          }, { once: true });
        }
      }
    }, 400);
  }
}
window._toggleProfileInfoSong = _toggleProfileInfoSong;

// حقن الأغنية مدمج داخل showMemberProfile

// إغلاق الملف الشخصي مدمج داخل closeProfileModal

// ===== initChat - تهيئة الشات بعد تسجيل الدخول =====
function initChat() {
  if (!currentUser) return;
  var loginPage = document.getElementById('login_wrap');
  var chatApp = document.getElementById('chat-app');

  if (sanitizeRemovedFontsForUser(currentUser)) {
    saveUserData();
  }

  // إخفاء صفحة الدخول وإظهار الشات
  if (loginPage) loginPage.style.display = 'none';
  if (chatApp) chatApp.style.display = 'flex';

  // إضافة المستخدم لقائمة الأعضاء إن لم يكن موجوداً (وإن لم يكن دخول خفي)
  var existingMember = members.find(function(m) { return m.id === currentUser.id; });
  var syncedCurrentMember = Object.assign({}, currentUser, {
    role: currentUser.role || 'زائر',
    status: currentUser.isGhost ? 'ghost' : 'online',
    gender: currentUser.gender || 'nosex',
    avatarUrl: currentUser.avatarUrl || null,
    nameColor: currentUser.nameColor || null,
    nameFont: currentUser.nameFont || '',
    nameSparkle: currentUser.nameSparkle || 'none',
    msgFont: currentUser.msgFont || '',
    msgColor: currentUser.msgColor || '',
    xp: currentUser.xp || 0,
    gold: currentUser.gold || 0,
    joinDate: currentUser.joinDate || Date.now(),
    age: (currentUser.age !== undefined && currentUser.age !== null && currentUser.age !== '') ? currentUser.age : '',
    country: currentUser.country || '',
    language: currentUser.language || '',
    privacy: currentUser.privacy || {},
    coverUrl: currentUser.coverUrl || null,
    bannerUrl: currentUser.bannerUrl || null,
    profileSong: currentUser.profileSong || '',
    profileSongType: currentUser.profileSongType || '',
    profileSongName: currentUser.profileSongName || '',
    statusText: sanitizeStatusText(currentUser.statusText || ''),
    profileTheme: currentUser.profileTheme || '',
    avatarBorderGif: currentUser.avatarBorderGif || '',
    receivedGifts: currentUser.receivedGifts || []
  });

  if (!existingMember && !currentUser.isGhost) {
    members.push(syncedCurrentMember);
  } else if (existingMember) {
    Object.assign(existingMember, syncedCurrentMember);
  }

  // تم حذف الأعضاء التجريبيين ورسائلهم

  // رسم القوائم
  renderMembers();
  renderRooms();
  renderMessages();
  renderFriendsSidebar();

  if (sidebar) {
    sidebar.setAttribute('data-user-open', 'false');
  }
  if (typeof closeSidebar === 'function') {
    closeSidebar();
  }
  if (window.__chatLayoutHotfixSync) {
    window.__chatLayoutHotfixSync();
  }

  // تحديث الهيدر
  updateHeaderAvatar();
  updateHamburgerMenu();  updateAdminButton();
  // createAccountPopup() - مُعطَّل، نستخدم showMyAccountPopup() بدلاً منه
  updatePrivateBadge();
  updateNotifBadge();
  updateFriendRequestsBadge();

  // تطبيق التوهج المحفوظ
  if (currentUser.nameSparkle && currentUser.nameSparkle !== 'none') {
    setTimeout(function() {
      applyFontToAllMessages(
        currentUser.id,
        currentUser.nameFont,
        currentUser.nameColor || currentUser.color,
        currentUser.nameFontWeight || 900,
        currentUser.nameSparkle
      );
    }, 300);
  }

  // تطبيق الوضع الليلي إن كان مفعلاً
  if (currentUser.darkMode) {
    chatApp.classList.add('dark-mode');
  }

  // فحص جدولة الحذف
  checkDeleteScheduledBanner();

  // بدء المحاكاة
  startSimulation();

  debugLog('✅ تم تهيئة الشات بنجاح للمستخدم: ' + currentUser.name, 'success');
}
window.initChat = initChat;

// ===== دالة مساعدة: فحص حالة العقوبة للعضو =====
function getMemberPunishStatus(memberId) {
  var member = members.find(function(m) { return m.id === memberId; });
  var isMuted  = !!(member && member.isMuted) || !!(window.mutedUsers && mutedUsers.find(function(u){ return u.id === memberId; }));
  var isKicked = !!(window.kickedUsers && kickedUsers.find(function(u){ return u.id === memberId; }));
  var isBanned = !!(window.bannedUsers && bannedUsers.find(function(u){ return u.id === memberId; })) || !!(window.blockedUsers && blockedUsers.includes(memberId));
  return { isMuted: isMuted, isKicked: isKicked, isBanned: isBanned };
}
window.getMemberPunishStatus = getMemberPunishStatus;

// ===== رسم شريط العقوبة في الملف الشخصي =====
function buildPunishBannerHTML(memberId, isAdmin) {
  // نتأكد من تحميل قوائم العقوبات من admin.js أولاً
  if (window.loadPunishmentsFromStorage && !window._punishmentsLoaded) {
    window._punishmentsLoaded = true;
    loadPunishmentsFromStorage();
  }
  var ps = getMemberPunishStatus(memberId);
  if (!ps.isMuted && !ps.isKicked && !ps.isBanned) return '';

  var color, icon, text, actionBtn = '';
  if (ps.isBanned) {
    color = '#ef4444'; icon = 'fa-ban'; text = 'هذا المستخدم محظور 🚫';
    if (isAdmin) actionBtn = '<button onclick="_adminUnpunishFromProfile(\'' + memberId + '\',\'ban\')" style="padding:5px 14px;background:white;border:1.5px solid rgba(255,255,255,0.5);border-radius:20px;font-size:11px;font-weight:800;color:#ef4444;cursor:pointer;font-family:Almarai,sans-serif;white-space:nowrap;transition:all 0.2s;" onmouseover="this.style.background=\'#fff1f2\'" onmouseout="this.style.background=\'white\'">🔓 إلغاء الحظر</button>';
  } else if (ps.isKicked) {
    color = '#ef4444'; icon = 'fa-door-open'; text = 'هذا المستخدم مطرود 🚪';
    if (isAdmin) actionBtn = '<button onclick="_adminUnpunishFromProfile(\'' + memberId + '\',\'kick\')" style="padding:5px 14px;background:white;border:1.5px solid rgba(255,255,255,0.5);border-radius:20px;font-size:11px;font-weight:800;color:#ef4444;cursor:pointer;font-family:Almarai,sans-serif;white-space:nowrap;transition:all 0.2s;" onmouseover="this.style.background=\'#fff1f2\'" onmouseout="this.style.background=\'white\'">🚪 إلغاء الطرد</button>';
  } else if (ps.isMuted) {
    color = '#f97316'; icon = 'fa-microphone-slash'; text = 'هذا المستخدم مكتوم 🔇';
    if (isAdmin) actionBtn = '<button onclick="_adminUnpunishFromProfile(\'' + memberId + '\',\'mute\')" style="padding:5px 14px;background:white;border:1.5px solid rgba(255,255,255,0.5);border-radius:20px;font-size:11px;font-weight:800;color:#f97316;cursor:pointer;font-family:Almarai,sans-serif;white-space:nowrap;transition:all 0.2s;" onmouseover="this.style.background=\'#fff7ed\'" onmouseout="this.style.background=\'white\'">🔊 إلغاء الكتم</button>';
  }

  return '<div id="punish-banner-' + memberId + '" style="'
    + 'background:' + color + ';'
    + 'padding:10px 16px;'
    + 'display:flex;align-items:center;gap:10px;'
    + 'flex-shrink:0;'
    + '">'
    + '<i class="fas ' + icon + '" style="color:white;font-size:16px;flex-shrink:0;"></i>'
    + '<span style="flex:1;font-size:13px;font-weight:800;color:white;">' + text + '</span>'
    + actionBtn
    + '</div>';
}
window.buildPunishBannerHTML = buildPunishBannerHTML;

// تحديث شريط العقوبة في الملف الشخصي المفتوح
function _refreshPunishBannerInProfile(memberId) {
  var profileModal = document.getElementById('profile_modal');
  if (!profileModal || profileModal.style.display === 'none') return;

  // إزالة الشريط القديم إن وجد
  var oldBanner = document.getElementById('punish-banner-' + memberId);
  if (oldBanner) oldBanner.remove();

  var isAdmin = currentUser && (currentUser.role === 'مالك' || currentUser.role === 'سوبر' || currentUser.role === 'أدمن');
  var newBannerHTML = buildPunishBannerHTML(memberId, isAdmin);

  if (newBannerHTML) {
    // نحاول إدراجه قبل شريط التبويبات
    var tabsBar = document.getElementById('profile-tabs-normal');
    if (tabsBar && tabsBar.parentNode) {
      var bannerDiv = document.createElement('div');
      bannerDiv.innerHTML = newBannerHTML;
      var bannerNode = bannerDiv.firstChild;
      tabsBar.parentNode.insertBefore(bannerNode, tabsBar);
    }
  }
}
window._refreshPunishBannerInProfile = _refreshPunishBannerInProfile;

// إلغاء العقوبة من داخل الملف الشخصي
function _adminUnpunishFromProfile(memberId, type) {
  var member = members.find(function(m) { return m.id === memberId; });
  if (!member) return;
  if (type === 'mute') {
    member.isMuted = false;
    if (window.mutedUsers) {
      var mi = mutedUsers.findIndex(function(u){ return u.id === memberId; });
      if (mi !== -1) { mutedUsers.splice(mi, 1); if (typeof savePunishmentsToStorage === 'function') savePunishmentsToStorage(); }
    }
    showChatNotifBanner('fa-microphone', '#22c55e', 'تم فك الكتم', member.name + ' يمكنه الكلام الآن');
  } else if (type === 'kick') {
    if (window.kickedUsers) {
      var ki = kickedUsers.findIndex(function(u){ return u.id === memberId; });
      if (ki !== -1) { kickedUsers.splice(ki, 1); if (typeof savePunishmentsToStorage === 'function') savePunishmentsToStorage(); }
    }
    member.status = 'online';
    renderMembers();
    showChatNotifBanner('fa-door-open', '#22c55e', 'تم إلغاء الطرد', member.name + ' يمكنه الدخول الآن');
  } else if (type === 'ban') {
    if (window.bannedUsers) {
      var bi = bannedUsers.findIndex(function(u){ return u.id === memberId; });
      if (bi !== -1) { bannedUsers.splice(bi, 1); if (typeof savePunishmentsToStorage === 'function') savePunishmentsToStorage(); }
    }
    if (window.blockedUsers) {
      var bli = blockedUsers.indexOf(memberId);
      if (bli !== -1) blockedUsers.splice(bli, 1);
    }
    member.status = 'online';
    renderMembers();
    showChatNotifBanner('fa-unlock', '#22c55e', 'تم فك الحظر', member.name + ' تم رفع الحظر عنه');
  }
  // تحديث البانر في الملف الشخصي
  var bannerEl = document.getElementById('punish-banner-' + memberId);
  if (bannerEl) bannerEl.remove();
}
window._adminUnpunishFromProfile = _adminUnpunishFromProfile;

// ===== renderMembers - رسم قائمة الأعضاء =====
function renderMembers() {
  var container = document.getElementById('members-list');
  if (!container) return;

  var RANK_ORDER = { 'مالك': 1, 'سوبر': 2, 'أدمن': 3, 'مشرف': 4, 'ملكي': 5, 'ماسي': 6, 'عضو': 7, 'زائر': 8 };
  var nonSysMembers = members.filter(function(m) { return m.id !== 'sys' && m.status !== 'ghost'; }).sort(function(a, b) {
    var ra = RANK_ORDER[a.role] || 7;
    var rb = RANK_ORDER[b.role] || 7;
    if (ra !== rb) return ra - rb;
    if (currentUser) {
      if (a.id === currentUser.id) return 1;
      if (b.id === currentUser.id) return -1;
    }
    return 0;
  });

  var onlineMembers  = nonSysMembers.filter(function(m) { return m.status === 'online'; });
  var offlineMembers = nonSysMembers.filter(function(m) { return m.status !== 'online'; });

  var onlineCount = onlineMembers.length;
  var countEl = document.getElementById('members-online-count');
  if (countEl) countEl.textContent = onlineCount;

  container.innerHTML = '';

  function buildMemberItem(member, isOffline) {
    var isCurrentUser = currentUser && member.id === currentUser.id;
    if (isCurrentUser && currentUser) {
      member = Object.assign({}, member, currentUser, {
        statusText: sanitizeStatusText(currentUser.statusText || member.statusText || '')
      });
    }
    var div = document.createElement('div');
    div.className = 'member-item' + (isCurrentUser ? ' member-item-me' : '');
    if (isOffline) div.style.opacity = '0.5';
    var memberXp = member.xp || 0;
    // بناء علامة الكتم
    var punishBadge = '';
    if (getMemberPunishStatus(member.id).isMuted) {
      punishBadge = '<span title=\"مكتوم\" style=\"font-size:10px;margin-right:2px;opacity:0.9;\">🔇</span>';
    } else if (getMemberPunishStatus(member.id).isKicked) {
      punishBadge = '<span title=\"مطرود\" style=\"font-size:10px;margin-right:2px;opacity:0.9;\">🚪</span>';
    } else if (getMemberPunishStatus(member.id).isBanned) {
      punishBadge = '<span title=\"محظور\" style=\"font-size:10px;margin-right:2px;opacity:0.9;\">🚫</span>';
    }
    var avatarUrl = member.avatarUrl;
    var defaultAv = member.gender === 'boy' ? 'https://www.ap9ap.com/default_images/avatar/default_male.png' : member.gender === 'girl' ? 'https://www.ap9ap.com/default_images/avatar/default_female.png' : '';
    var avContent = avatarUrl ? '<img src=\"' + avatarUrl + '\" style=\"width:100%;height:100%;border-radius:50%;object-fit:cover;z-index:1;\">' : (defaultAv ? '<img src=\"' + defaultAv + '\" style=\"width:100%;height:100%;border-radius:50%;object-fit:cover;\">' : getInitials(member.name));
    
    var coFlag = '';
    if (member.country) {
      var co = WORLD_COUNTRIES.find(function(c){ return c.code === member.country; });
      if (co) coFlag = ' <span style=\"font-size:11px;vertical-align:middle;\">' + co.flag + '</span>';
    }

    div.innerHTML = '<div class=\"member-avatar avsex ' + member.gender + '\" style=\"' + (avatarUrl ? 'background:' + member.color + ';' : buildDefaultAvatarStyle(member.gender, member.color)) + 'width:40px;height:40px;font-size:16px;position:relative;\">'
      + avContent
      + '<span class=\"status-dot ' + (member.status || 'online') + '\"></span>'
      + buildLevelBadge(memberXp)
      + '</div>'
      + '<div class=\"member-info\">'
      + '<div style=\"display:flex;align-items:center;gap:4px;\">'
      + punishBadge
      + '<div class=\"member-name\" data-uid=\"' + member.id + '\" style=\"' + getFontStyle(member.nameFont) + 'color:' + (member.nameColor || member.color) + ';flex:1;min-width:0;\">' + escapeHtml(member.name) + coFlag + '</div>'
      + buildRankIcon(member.role, 14)
      + '</div>'
      + '</div>';
    
    div.addEventListener('click', function() {
        if (member.id === (currentUser && currentUser.id)) showSelfListPopup();
        else showMemberPopup(members.find(function(m){ return m.id === member.id; }) || member);
    });
    container.appendChild(div);
    var nameEl = div.querySelector('.member-name[data-uid="' + member.id + '"]');
    if (nameEl) {
      applySavedNameEffect(nameEl, member, member.nameColor || member.color, member.nameFont, member.nameFontWeight);
      requestAnimationFrame(function() {
        applySavedNameEffect(nameEl, member, member.nameColor || member.color, member.nameFont, member.nameFontWeight);
      });
    }
  }

  // قسم المتصلين
  if (onlineMembers.length > 0) {
    var onlineHeader = document.createElement('div');
    onlineHeader.style.cssText = 'display:flex;align-items:center;gap:6px;padding:8px 12px 4px;font-size:10px;font-weight:800;color:#22c55e;';
    onlineHeader.innerHTML = '<i class=\"fas fa-circle\" style=\"font-size:7px;\"></i> متصل الآن (' + onlineMembers.length + ')';
    container.appendChild(onlineHeader);
    onlineMembers.forEach(function(m) { buildMemberItem(m, false); });
  }

  // قسم غير المتصلين
  if (offlineMembers.length > 0) {
    var offlineHeader = document.createElement('div');
    offlineHeader.style.cssText = 'display:flex;align-items:center;gap:6px;padding:12px 12px 4px;font-size:10px;font-weight:800;color:#94a3b8;border-top:1px solid #f1f5f9;margin-top:6px;';
    offlineHeader.innerHTML = '<i class=\"fas fa-circle\" style=\"font-size:7px;\"></i> غير متصل (' + offlineMembers.length + ')';
    container.appendChild(offlineHeader);
    offlineMembers.forEach(function(m) { buildMemberItem(m, true); });
  }
}
window.renderMembers = renderMembers;

// ===== renderRooms - رسم قائمة الغرف =====
function renderRooms() {
  var container = document.getElementById('rooms-sidebar-list');
  if (!container) return;
  container.innerHTML = '';
  ROOMS.forEach(function(room) {
    var div = document.createElement('div');
    div.className = 'room-item' + (room.id === currentRoom ? ' active' : '');
    var msgCount = messages[room.id] ? messages[room.id].length : 0;
    var lockBadge = room.roomCode ? '<span style="font-size:10px;margin-right:4px;opacity:0.7;">🔐</span>' : '';
    div.innerHTML = '<div class="room-icon">' + (room.iconImg ? '<img src="' + room.iconImg + '" style="width:100%;height:100%;object-fit:cover;border-radius:8px;" />' : room.icon) + '</div>'
      + '<div class="room-info">'
      + '<div class="room-name">' + lockBadge + room.name + '</div>'
      + '<div class="room-desc">' + room.description + '</div>'
      + '</div>'
      + (msgCount > 0 ? '<div class="room-badge">' + msgCount + '</div>' : '');
    div.addEventListener('click', function() {
      var clickedRoom = room;
      // إغلاق السايدبار فوراً عند الضغط على أي غرفة
      closeRoomsSidebar();
      // المالك يدخل بدون رمز
      if (typeof checkRoomCodeAndEnter === 'function') {
        checkRoomCodeAndEnter(clickedRoom.id, function() {
          currentRoom = clickedRoom.id;
          renderMessages();
          renderRooms();
        });
      } else {
        currentRoom = clickedRoom.id;
        renderMessages();
        renderRooms();
      }
    });
    container.appendChild(div);
  });
}
window.renderRooms = renderRooms;

// ===== renderMessages - عرض رسائل الغرفة الحالية =====
function renderMessages() {
  if (!messagesContainer) return;
  messagesContainer.innerHTML = '';
  var roomMsgs = messages[currentRoom] || [];
  if (roomMsgs.length === 0) {
    messagesContainer.innerHTML = '<div class="no-messages"><div class="icon"><i class="fas fa-comment-dots"></i></div><div>لا توجد رسائل بعد، كن أول من يتحدث!</div></div>';
    return;
  }
  roomMsgs.forEach(function(msg) { appendMessage(msg, false); });
  scrollToBottom();
}
window.renderMessages = renderMessages;

// ===== canUserDoAction - التحقق من صلاحيات المستخدم =====
function canUserDoAction(action) {
  if (!currentUser) return false;
  var role = currentUser.role || 'زائر';
  // المالك والسوبر والأدمن لهم كل الصلاحيات
  if (role === 'مالك' || role === 'سوبر' || role === 'أدمن') return true;
  // التحقق من RANK_CONFIG (يشمل ملكي وماسي)
  var cfg = RANK_CONFIG[role];
  if (cfg && cfg[action] !== undefined) return cfg[action];
  // الأعضاء العاديون
  if (role === 'عضو') {
    if (action === 'canImages') return true;
    if (action === 'canAvatar') return true;
    if (action === 'canSettings') return true;
    return false;
  }
  return false;
}
window.canUserDoAction = canUserDoAction;

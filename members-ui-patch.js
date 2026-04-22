// ===== تحسينات شكل قائمة الأعضاء v11 - تطابق كامل بين البحث وكل القوائم =====

(function() {

  // ===== 1) دالة مساعدة: لون الحالة =====
  function getStatusColor(status) {
    if (status === 'online') return '#22c55e';
    if (status === 'away')   return '#f59e0b';
    if (status === 'busy')   return '#ef4444';
    return '#94a3b8';
  }

  function getStatusLabel(status) {
    if (status === 'online') return 'متصل';
    if (status === 'away')   return 'بعيد';
    if (status === 'busy')   return 'مشغول';
    return 'غير متصل';
  }

  // ===== دالة جلب لون خلفية البطاقة الحالي =====
  function getCardBorderColor() {
    if (window.__cardBgColor) return window.__cardBgColor;
    if (window.__cardBorderColor) return window.__cardBorderColor;
    try {
      var v = getComputedStyle(document.documentElement).getPropertyValue('--card-bg-color').trim();
      if (v) return v;
    } catch(e) {}
    return '#ffffff';
  }

  // ===== 2) ألوان الرتب =====
  var RANK_COLORS = {
    'مالك':  { bg: '#fff0f0', border: '#ef4444', text: '#b91c1c',  badge: 'linear-gradient(135deg,#ef4444,#dc2626)', icon: '👑' },
    'سوبر':  { bg: '#fff7ed', border: '#f97316', text: '#c2410c',  badge: 'linear-gradient(135deg,#f97316,#ea580c)', icon: '⚡' },
    'أدمن':  { bg: '#f5f3ff', border: '#8b5cf6', text: '#6d28d9',  badge: 'linear-gradient(135deg,#8b5cf6,#7c3aed)', icon: '🛡️' },
    'مشرف':  { bg: '#f0fdf4', border: '#22c55e', text: '#15803d',  badge: 'linear-gradient(135deg,#22c55e,#16a34a)', icon: '🛡️' },
    'ملكي':  { bg: '#fef9ee', border: '#f59e0b', text: '#d97706',  badge: 'linear-gradient(135deg,#f59e0b,#d97706)', icon: '👑' },
    'ماسي':  { bg: '#eff6ff', border: '#3b82f6', text: '#1d4ed8',  badge: 'linear-gradient(135deg,#3b82f6,#2563eb)', icon: '💎' },
    'عضو':   { bg: 'transparent', border: 'transparent', text: '#64748b', badge: '', icon: '' },
    'زائر':  { bg: 'transparent', border: 'transparent', text: '#94a3b8', badge: '', icon: '' },
  };

  // ===== 3) دالة علم الدولة =====
  function getCountryFlag(member) {
    if (member.flag && typeof member.flag === 'string' && member.flag.trim()) {
      var f = member.flag.trim();
      if (/\p{Regional_Indicator}/u.test(f)) return f;
      if (/^[A-Za-z]{2}$/.test(f)) return codeToFlag(f.toUpperCase());
      return f;
    }
    if (member.country && typeof member.country === 'string' && member.country.trim()) {
      var c = member.country.trim();
      if (/^[A-Za-z]{2}$/.test(c)) return codeToFlag(c.toUpperCase());
      var code = COUNTRY_NAME_TO_CODE[c] || COUNTRY_NAME_TO_CODE[c.toLowerCase()];
      if (code) return codeToFlag(code);
    }
    return null;
  }

  function codeToFlag(code) {
    try {
      return Array.from(code).map(function(ch) {
        return String.fromCodePoint(0x1F1E6 - 65 + ch.charCodeAt(0));
      }).join('');
    } catch(e) { return null; }
  }

  var COUNTRY_NAME_TO_CODE = {
    'السعودية': 'SA', 'saudi arabia': 'SA', 'ksa': 'SA',
    'مصر': 'EG', 'egypt': 'EG',
    'الإمارات': 'AE', 'الامارات': 'AE', 'uae': 'AE', 'emirates': 'AE',
    'الكويت': 'KW', 'kuwait': 'KW',
    'البحرين': 'BH', 'bahrain': 'BH',
    'قطر': 'QA', 'qatar': 'QA',
    'عُمان': 'OM', 'عمان': 'OM', 'oman': 'OM',
    'الأردن': 'JO', 'الاردن': 'JO', 'jordan': 'JO',
    'العراق': 'IQ', 'iraq': 'IQ',
    'سوريا': 'SY', 'syria': 'SY',
    'لبنان': 'LB', 'lebanon': 'LB',
    'فلسطين': 'PS', 'palestine': 'PS',
    'اليمن': 'YE', 'yemen': 'YE',
    'ليبيا': 'LY', 'libya': 'LY',
    'تونس': 'TN', 'tunisia': 'TN',
    'الجزائر': 'DZ', 'algeria': 'DZ',
    'المغرب': 'MA', 'morocco': 'MA',
    'السودان': 'SD', 'sudan': 'SD',
    'الصومال': 'SO', 'somalia': 'SO',
    'موريتانيا': 'MR', 'mauritania': 'MR',
    'تركيا': 'TR', 'turkey': 'TR',
    'إيران': 'IR', 'iran': 'IR',
    'باكستان': 'PK', 'pakistan': 'PK',
    'الهند': 'IN', 'india': 'IN',
    'المملكة المتحدة': 'GB', 'uk': 'GB', 'britain': 'GB',
    'أمريكا': 'US', 'usa': 'US', 'united states': 'US', 'america': 'US',
    'كندا': 'CA', 'canada': 'CA',
    'ألمانيا': 'DE', 'germany': 'DE',
    'فرنسا': 'FR', 'france': 'FR',
    'هولندا': 'NL', 'netherlands': 'NL',
    'السويد': 'SE', 'sweden': 'SE',
    'النرويج': 'NO', 'norway': 'NO',
    'الدنمارك': 'DK', 'denmark': 'DK',
    'إيطاليا': 'IT', 'italy': 'IT',
    'إسبانيا': 'ES', 'spain': 'ES',
    'البرتغال': 'PT', 'portugal': 'PT',
    'أستراليا': 'AU', 'australia': 'AU',
  };

  // ===== ★★★ دالة مساعدة مركزية: جلب بيانات العضو الكاملة من كل المصادر ★★★ =====
  function resolveMember(raw) {
    if (!raw || typeof raw !== 'object') return null;
    var uid = raw.id || raw.uid || raw.userId || raw.key;

    // البحث في قائمة members الحية
    var live = null;
    try {
      if (uid && typeof members !== 'undefined' && Array.isArray(members)) {
        live = members.find(function(x) {
          return x.id === uid || x.uid === uid;
        });
      }
    } catch(e) {}

    // دمج البيانات: live تأخذ الأولوية على raw لأنها أحدث
    var merged = live ? Object.assign({}, raw, live) : Object.assign({}, raw);

    // ✅ ضمان جلب جميع حقول الاسم والمظهر من كل المصادر الممكنة
    merged.id       = merged.id || merged.uid || merged.userId || uid;
    merged.name     = merged.name || merged.username || merged.displayName || merged.nickName || merged.nick || '';
    merged.avatarUrl = merged.avatarUrl || merged.avatar || merged.photoURL || merged.photo || merged.profileImage || null;
    merged.status   = merged.status || 'offline';
    merged.role     = merged.role || merged.rank || merged.memberType || 'عضو';
    merged.gender   = merged.gender || merged.sex || 'nosex';

    // ✅ حقول الألوان والخطوط والمظهر - نجرب كل الأسماء الممكنة
    merged.color       = merged.color      || merged.userColor || '#1e293b';
    merged.nameColor   = merged.nameColor  || merged.name_color || merged.usernameColor || merged.color || '#1e293b';
    merged.nameFont    = merged.nameFont   || merged.name_font  || merged.usernameFont  || merged.font || '';
    merged.nameFontWeight = merged.nameFontWeight || merged.fontWeight || 900;

    // ✅ جلب nameSparkle من كل المصادر الممكنة
    merged.nameSparkle = merged.nameSparkle
      || merged.sparkle
      || merged.glitter
      || merged.name_sparkle
      || merged.nameGlitter
      || 'none';

    // ✅ جلب nameGlow من كل المصادر الممكنة
    merged.nameGlow    = merged.nameGlow
      || merged.glow
      || merged.name_glow
      || 'none';

    return merged;
  }

  // ===== ★ دالة تطبيق اللمعة على عنصر اسم في القائمة ★ =====
  function applyMemberSparkle(nameEl, member) {
    if (!nameEl || !member) return;

    var sparkle = member.nameSparkle || member.sparkle || member.glitter || 'none';
    var color   = member.nameColor   || member.color    || '#1e293b';
    var font    = member.nameFont    || member.font     || '';
    var glow    = member.nameGlow    || member.glow     || 'none';

    // ★ تطبيق الخط الأساسي
    if (font) {
      nameEl.style.fontFamily = '"' + font + '", Almarai, Cairo, sans-serif';
    } else {
      nameEl.style.fontFamily = 'Almarai, Cairo, sans-serif';
    }

    // ★ إزالة كلاسات المظهر القديمة
    var cls = nameEl.className;
    cls = cls.replace(/glitter-\d+/g, '').replace(/glitter-name/g, '')
             .replace(/name-effect-\S+/g, '').replace(/\s+/g, ' ').trim();
    nameEl.className = cls;

    // ★ إذا كان هناك توهج (glow)
    if (glow && glow !== 'none' && typeof _applyGlowToElement === 'function') {
      try {
        _applyGlowToElement(nameEl, glow, member);
      } catch(e) {}
      nameEl.style.visibility = 'visible';
      nameEl.style.opacity = '1';
      return;
    }

    // ★ إذا لا لمعة → ضع اللون مباشرة
    if (!sparkle || sparkle === 'none' || sparkle === '0' || sparkle === 'glitter-0') {
      nameEl.style.color                 = color;
      nameEl.style.webkitTextFillColor   = color;
      nameEl.style.backgroundImage       = 'none';
      nameEl.style.webkitBackgroundClip  = 'unset';
      nameEl.style.backgroundClip        = 'unset';
      nameEl.style.backgroundSize        = 'unset';
      nameEl.style.animation             = 'none';
      nameEl.style.visibility            = 'visible';
      nameEl.style.opacity               = '1';
      return;
    }

    // ★ استخراج رقم اللمعة
    var sparkleNum = 0;
    if (typeof sparkle === 'number') {
      sparkleNum = sparkle;
    } else if (typeof sparkle === 'string') {
      var m = sparkle.match(/(\d+)/);
      if (m) sparkleNum = parseInt(m[1], 10);
    }

    if (sparkleNum < 1 || sparkleNum > 68) {
      // لمعة غير صالحة → لون عادي
      nameEl.style.color               = color;
      nameEl.style.webkitTextFillColor = color;
      nameEl.style.backgroundImage     = 'none';
      nameEl.style.visibility          = 'visible';
      nameEl.style.opacity             = '1';
      return;
    }

    // ★ تطبيق اللمعة الحقيقية
    nameEl.className = (nameEl.className + ' glitter-name glitter-' + sparkleNum).trim();
    nameEl.style.color                 = 'transparent';
    nameEl.style.webkitTextFillColor   = 'transparent';
    nameEl.style.webkitBackgroundClip  = 'text';
    nameEl.style.backgroundClip        = 'text';
    nameEl.style.backgroundSize        = '300% 300%';
    nameEl.style.animation             = 'glitter-shimmer 3s ease infinite';
    nameEl.style.visibility            = 'visible';
    nameEl.style.opacity               = '1';
  }

  // ===== 4) بناء عنصر العضو المُحسَّن (مشترك بين كل القوائم) =====
  function buildImprovedMemberItem(memberRaw, isCurrentUser, isOffline, clickFn) {
    // ✅ resolveMember يجمع البيانات من live members + raw
    var member = resolveMember(memberRaw) || memberRaw;

    var div = document.createElement('div');
    div.className = 'member-item-improved';
    if (isCurrentUser) div.setAttribute('data-is-me', '1');

    var rank      = member.role || 'عضو';
    var rankCfg   = RANK_COLORS[rank] || RANK_COLORS['عضو'];
    var statusColor = getStatusColor(member.status);
    var statusLabel = getStatusLabel(member.status);
    var xp         = member.xp || 0;
    var nameColor  = member.nameColor || member.color || '#1e293b';
    var nameFont   = member.nameFont  || '';
    var avatarUrl  = member.avatarUrl || null;
    var gender     = member.gender    || 'nosex';
    var memberName = member.name || '؟';
    var memberColor = member.color || '#1e293b';

    var flagEmoji = getCountryFlag(member);

    var bgStyle;
    if (isCurrentUser) {
      var cardBgColor = getCardBorderColor();
      var isDark = (cardBgColor === '#1e293b');
      var textOverride = isDark ? 'color:#f1f5f9 !important;' : '';
      var meBg = (cardBgColor === '#ffffff') ? 'linear-gradient(135deg,#eff6ff,#dbeafe)' : cardBgColor;
      bgStyle = 'background:' + meBg + ';border:1.5px solid rgba(0,0,0,0.06);' + textOverride;
    } else {
      bgStyle = 'background:#ffffff;border:1px solid rgba(0,0,0,0.06);';
    }

    if (isOffline) bgStyle += 'opacity:0.6;';

    div.style.cssText = [
      'display:flex',
      'align-items:center',
      'gap:10px',
      'padding:8px 10px',
      'border-radius:14px',
      'cursor:pointer',
      'transition:all 0.18s',
      'margin-bottom:4px',
      'position:relative',
      bgStyle,
    ].join(';');

    // ===== أفاتار =====
    var avWrap = document.createElement('div');
    avWrap.style.cssText = 'position:relative;flex-shrink:0;overflow:visible;z-index:1;width:48px;height:48px;';
    avWrap.setAttribute('data-frame-for', member.id);

    var avEl = document.createElement('div');
    avEl.className = 'member-avatar avsex ' + gender;
    avEl.style.cssText = 'width:48px;height:48px;font-size:18px;position:relative;border-radius:50%;overflow:hidden;' +
      (avatarUrl ? 'background:' + memberColor + ';' : (
        gender === 'boy'  ? 'background:#1d4ed8;' :
        gender === 'girl' ? 'background:#be185d;' : 'background:' + memberColor + ';'
      ));

    if (avatarUrl) {
      var img = document.createElement('img');
      img.src = avatarUrl;
      img.style.cssText = 'width:100%;height:100%;border-radius:50%;object-fit:cover;display:block;';
      img.onerror = function() {
        this.style.display = 'none';
        var sp = document.createElement('span');
        sp.style.cssText = 'color:white;font-weight:900;font-size:15px;display:flex;align-items:center;justify-content:center;width:100%;height:100%;';
        sp.textContent = memberName.charAt(0) || '؟';
        avEl.appendChild(sp);
      };
      avEl.appendChild(img);
    } else if (gender === 'boy') {
      var img2 = document.createElement('img');
      img2.src = 'https://www.ap9ap.com/default_images/avatar/default_male.png';
      img2.style.cssText = 'width:100%;height:100%;border-radius:50%;object-fit:cover;display:block;';
      avEl.appendChild(img2);
    } else if (gender === 'girl') {
      var img3 = document.createElement('img');
      img3.src = 'https://www.ap9ap.com/default_images/avatar/default_female.png';
      img3.style.cssText = 'width:100%;height:100%;border-radius:50%;object-fit:cover;display:block;';
      avEl.appendChild(img3);
    } else {
      var initWrap = document.createElement('div');
      initWrap.style.cssText = 'width:100%;height:100%;display:flex;align-items:center;justify-content:center;border-radius:50%;';
      var initSpan = document.createElement('span');
      initSpan.style.cssText = 'color:white;font-weight:900;font-size:20px;';
      initSpan.textContent = memberName.charAt(0) || '؟';
      initWrap.appendChild(initSpan);
      avEl.appendChild(initWrap);
    }

    avWrap.appendChild(avEl);

    // ===== معلومات العضو =====
    var info = document.createElement('div');
    info.style.cssText = 'flex:1;min-width:0;overflow:hidden;';

    var nameRow = document.createElement('div');
    nameRow.style.cssText = 'display:flex;align-items:center;gap:4px;min-width:0;flex-wrap:wrap;';

    var nameEl = document.createElement('div');
    nameEl.className = 'member-name';
    nameEl.setAttribute('data-uid', member.id);
    nameEl.setAttribute('data-name-color', nameColor);
    // حفظ بيانات اللمعة للاستخدام لاحقاً
    nameEl.setAttribute('data-sparkle', member.nameSparkle || 'none');
    nameEl.setAttribute('data-glow', member.nameGlow || 'none');

    // ★★★ الإصلاح الجوهري: لا قطع، لا نقاط ★★★
    nameEl.style.cssText = [
      'font-size:13px',
      'font-weight:900',
      'white-space:normal',
      'overflow:visible',
      'text-overflow:unset',
      'flex:1',
      'min-width:0',
      'line-height:1.4',
      'word-break:break-word',
      'visibility:visible',
      'opacity:1',
      nameFont ? 'font-family:"' + nameFont + '",Almarai,sans-serif' : 'font-family:Almarai,Cairo,sans-serif',
    ].join(';');

    // ★ وضع الاسم كنص
    nameEl.textContent = memberName;

    // ★★★ تطبيق اللمعة/الاسم فوراً
    applyMemberSparkle(nameEl, member);

    nameRow.appendChild(nameEl);

    if (typeof buildLevelBadge === 'function') {
      var lvlWrap = document.createElement('span');
      lvlWrap.style.cssText = 'transform:scale(0.72);transform-origin:center;flex-shrink:0;display:inline-flex;align-items:center;';
      lvlWrap.innerHTML = buildLevelBadge(xp);
      nameRow.appendChild(lvlWrap);
    }

    if (flagEmoji) {
      var flagEl = document.createElement('span');
      flagEl.title = member.country || member.flag || '';
      flagEl.style.cssText = 'font-size:14px;line-height:1;flex-shrink:0;display:inline-flex;align-items:center;cursor:default;user-select:none;';
      flagEl.textContent = flagEmoji;
      nameRow.appendChild(flagEl);
    }

    if (typeof buildRankIcon === 'function') {
      var rankIconHtml = buildRankIcon(member.role, 14);
      if (rankIconHtml) {
        var rankIconWrap = document.createElement('span');
        rankIconWrap.innerHTML = rankIconHtml;
        nameRow.appendChild(rankIconWrap);
      }
    }

    var subRow = document.createElement('div');
    subRow.style.cssText = 'display:flex;align-items:center;gap:5px;margin-top:3px;flex-wrap:wrap;';

    var statusBadge = document.createElement('span');
    statusBadge.style.cssText = 'font-size:10px;font-weight:700;color:' + statusColor + ';display:flex;align-items:center;gap:4px;';
    statusBadge.innerHTML = '<span style="width:7px;height:7px;border-radius:50%;background:' + statusColor + ';display:inline-block;"></span>' + statusLabel;
    subRow.appendChild(statusBadge);

    var specialRanks = ['مالك','سوبر','أدمن','ملكي','ماسي'];
    if (rankCfg.badge && specialRanks.indexOf(rank) !== -1) {
      var rankBadge = document.createElement('span');
      rankBadge.style.cssText = 'font-size:9px;font-weight:800;color:white;background:' + rankCfg.badge + ';padding:2px 8px;border-radius:20px;line-height:1.6;letter-spacing:0.3px;';
      rankBadge.textContent = (rankCfg.icon ? rankCfg.icon + ' ' : '') + rank;
      subRow.appendChild(rankBadge);
    }

    info.appendChild(nameRow);
    info.appendChild(subRow);

    div.appendChild(avWrap);
    div.appendChild(info);

    div.addEventListener('mouseenter', function() {
      if (!isOffline) {
        div.style.transform = 'translateX(-3px)';
        div.style.boxShadow = '0 4px 16px rgba(0,0,0,0.10)';
      }
    });
    div.addEventListener('mouseleave', function() {
      div.style.transform = '';
      div.style.boxShadow = '';
    });

    div.addEventListener('click', function() {
      if (typeof clickFn === 'function') {
        clickFn(member);
      } else if (isCurrentUser) {
        if (typeof showSelfListPopup === 'function') showSelfListPopup();
      } else {
        var found = null;
        try { if (typeof members !== 'undefined') found = members.find(function(m) { return m.id === member.id; }); } catch(e) {}
        if (typeof showMemberPopup === 'function') showMemberPopup(found || member);
      }
    });

    return div;
  }

  // ===== 5) Override renderMembers =====
  function renderMembersImproved() {
    var container = document.getElementById('members-list');
    if (!container) return;
    if (typeof members === 'undefined' || typeof currentUser === 'undefined') return;

    var RANK_ORDER = { 'مالك': 1, 'سوبر': 2, 'أدمن': 3, 'مشرف': 4, 'ملكي': 5, 'ماسي': 6, 'عضو': 7, 'زائر': 8 };

    var nonSys = members.filter(function(m) {
      return m.id !== 'sys' && m.status !== 'ghost';
    }).sort(function(a, b) {
      var ra = RANK_ORDER[a.role] || 7;
      var rb = RANK_ORDER[b.role] || 7;
      if (ra !== rb) return ra - rb;
      if (currentUser) {
        if (a.id === currentUser.id) return 1;
        if (b.id === currentUser.id) return -1;
      }
      return 0;
    });

    var online  = nonSys.filter(function(m) { return m.status === 'online'; });
    var offline = nonSys.filter(function(m) { return m.status !== 'online'; });

    var countEl = document.getElementById('members-online-count');
    if (countEl) countEl.textContent = online.length;

    container.innerHTML = '';

    if (online.length > 0) {
      var onHdr = document.createElement('div');
      onHdr.style.cssText = 'display:flex;align-items:center;gap:6px;padding:3px 8px 4px;font-size:9px;font-weight:800;color:#22c55e;font-family:Almarai,sans-serif;';
      onHdr.innerHTML = '<i class="fas fa-circle" style="font-size:7px;"></i> متصل الآن (' + online.length + ')';
      container.appendChild(onHdr);

      online.forEach(function(m) {
        var isMe = currentUser && m.id === currentUser.id;
        // دمج بيانات currentUser للمستخدم الحالي
        var memberData = isMe ? Object.assign({}, m, currentUser) : m;
        container.appendChild(buildImprovedMemberItem(memberData, isMe, false));
      });
    }

    if (offline.length > 0) {
      var separator = document.createElement('div');
      separator.style.cssText = 'height:1px;background:linear-gradient(90deg,transparent,#e2e8f0,transparent);margin:8px 4px;';
      container.appendChild(separator);

      var offHdr = document.createElement('div');
      offHdr.style.cssText = 'display:flex;align-items:center;gap:6px;padding:3px 8px 4px;font-size:9px;font-weight:800;color:#94a3b8;font-family:Almarai,sans-serif;';
      offHdr.innerHTML = '<i class="fas fa-circle" style="font-size:7px;"></i> غير متصل (' + offline.length + ')';
      container.appendChild(offHdr);

      offline.forEach(function(m) {
        var isMe = currentUser && m.id === currentUser.id;
        var memberData = isMe ? Object.assign({}, m, currentUser) : m;
        container.appendChild(buildImprovedMemberItem(memberData, isMe, true));
      });
    }
  }

  // ===== 6) CSS المحسَّن =====
  function injectMemberStyles() {
    var existing = document.getElementById('members-ui-patch-style');
    if (existing) existing.remove();
    var style = document.createElement('style');
    style.id = 'members-ui-patch-style';
    style.textContent = [
      '.member-item-improved { font-family: "Almarai","Cairo",sans-serif; overflow: visible; }',
      '[data-frame-for] { overflow: visible !important; position: relative; }',
      '.member-item-improved .member-avatar { overflow: hidden !important; position: relative; border-radius: 50%; }',
      '.member-item-improved .member-avatar img { width:100% !important; height:100% !important; object-fit:cover; border-radius:50% !important; display:block; }',
      '.member-item-improved:hover { transition: all 0.18s !important; }',

      /* ★★★ الاسم: لا قطع، لا نقاط ★★★ */
      '.member-item-improved .member-name {',
      '  font-size: 13px !important;',
      '  font-weight: 900 !important;',
      '  line-height: 1.4 !important;',
      '  white-space: normal !important;',
      '  overflow: visible !important;',
      '  text-overflow: unset !important;',
      '  word-break: break-word !important;',
      '  visibility: visible !important;',
      '  opacity: 1 !important;',
      '}',

      /* اللمعة في قوائم الأعضاء */
      '.member-item-improved .member-name.glitter-name {',
      '  -webkit-background-clip: text !important;',
      '  background-clip: text !important;',
      '  background-size: 300% 300% !important;',
      '  animation: glitter-shimmer 3s ease infinite !important;',
      '  visibility: visible !important;',
      '  opacity: 1 !important;',
      '}',

      /* أسماء بدون لمعة في القوائم */
      '.member-item-improved .member-name:not(.glitter-1):not(.glitter-2):not(.glitter-3):not(.glitter-4):not(.glitter-5):not(.glitter-6):not(.glitter-7):not(.glitter-8):not(.glitter-9):not(.glitter-10):not(.glitter-11):not(.glitter-12):not(.glitter-13):not(.glitter-14):not(.glitter-15):not(.glitter-16):not(.glitter-17):not(.glitter-18):not(.glitter-19):not(.glitter-20) {',
      '  -webkit-text-fill-color: unset !important;',
      '  background-image: none !important;',
      '  -webkit-background-clip: unset !important;',
      '  background-clip: unset !important;',
      '  animation: none !important;',
      '}',
    ].join('\n');
    document.head.appendChild(style);
  }

  // ===== 7) تطبيق الـ Override الرئيسي =====
  function applyOverride() {
    injectMemberStyles();
    window.renderMembers = renderMembersImproved;
    console.log('✅ members-ui-patch v11: تطابق كامل بين جميع القوائم');
  }

  if (typeof renderMembers !== 'undefined' && typeof members !== 'undefined') {
    applyOverride();
  } else {
    var checkInterval = setInterval(function() {
      if (typeof renderMembers !== 'undefined' && typeof members !== 'undefined') {
        clearInterval(checkInterval);
        applyOverride();
      }
    }, 200);
    setTimeout(function() { clearInterval(checkInterval); }, 10000);
  }

  // ===== 8) Override renderVipMembersSidebar =====
  function patchVipSidebar() {
    window.renderVipMembersSidebar = function() {
      var container = document.getElementById('vip-members-list');
      if (!container) return;
      if (typeof members === 'undefined') return;

      var RANK_ORDER = { 'مالك': 1, 'سوبر': 2, 'أدمن': 3, 'مشرف': 4, 'ملكي': 5, 'ماسي': 6, 'عضو': 7, 'زائر': 8 };

      var vipList = members.filter(function(m) {
        return m.id !== 'sys' && m.status !== 'ghost' &&
          (m.isOwner || m.isSuper || m.isAdmin ||
           m.role === 'مالك' || m.role === 'سوبر' || m.role === 'أدمن' || m.role === 'مشرف');
      }).sort(function(a, b) {
        var ra = RANK_ORDER[a.role] || 7;
        var rb = RANK_ORDER[b.role] || 7;
        if (ra !== rb) return ra - rb;
        return (a.status === 'online' ? 0 : 1) - (b.status === 'online' ? 0 : 1);
      });

      var online  = vipList.filter(function(m) { return m.status === 'online'; });
      var offline = vipList.filter(function(m) { return m.status !== 'online'; });

      var countEl = document.getElementById('vip-online-count');
      if (countEl) countEl.textContent = online.length;

      container.innerHTML = '';

      if (vipList.length === 0) {
        container.innerHTML = '<div style="text-align:center;padding:40px 15px;color:#94a3b8;"><i class="fas fa-user-shield" style="font-size:50px;opacity:0.3;display:block;margin-bottom:15px;"></i><p style="font-size:13px;">لا يوجد إداريون</p></div>';
        return;
      }

      if (online.length > 0) {
        var onHdr = document.createElement('div');
        onHdr.style.cssText = 'display:flex;align-items:center;gap:6px;padding:3px 8px 4px;font-size:9px;font-weight:800;color:#22c55e;font-family:Almarai,sans-serif;';
        onHdr.innerHTML = '<i class="fas fa-circle" style="font-size:7px;"></i> متصل الآن (' + online.length + ')';
        container.appendChild(onHdr);
        online.forEach(function(m) {
          var isMe = typeof currentUser !== 'undefined' && currentUser && m.id === currentUser.id;
          var memberData = isMe ? Object.assign({}, m, currentUser) : m;
          container.appendChild(buildImprovedMemberItem(memberData, isMe, false));
        });
      }

      if (offline.length > 0) {
        var sep = document.createElement('div');
        sep.style.cssText = 'height:1px;background:linear-gradient(90deg,transparent,#e2e8f0,transparent);margin:8px 4px;';
        container.appendChild(sep);
        var offHdr = document.createElement('div');
        offHdr.style.cssText = 'display:flex;align-items:center;gap:6px;padding:3px 8px 4px;font-size:9px;font-weight:800;color:#94a3b8;font-family:Almarai,sans-serif;';
        offHdr.innerHTML = '<i class="fas fa-circle" style="font-size:7px;"></i> غير متصل (' + offline.length + ')';
        container.appendChild(offHdr);
        offline.forEach(function(m) {
          var isMe = typeof currentUser !== 'undefined' && currentUser && m.id === currentUser.id;
          var memberData = isMe ? Object.assign({}, m, currentUser) : m;
          container.appendChild(buildImprovedMemberItem(memberData, isMe, true));
        });
      }
    };
    console.log('✅ vip-sidebar-patch v11 applied');
  }

  // ===== 9) Override renderFriendsSidebar =====
  function patchFriendsSidebar() {
    window.renderFriendsSidebar = function() {
      var container = document.getElementById('friends-sidebar-list');
      if (!container) return;
      if (typeof currentUser === 'undefined' || !currentUser) return;

      var friendsList = [];
      try {
        if (typeof friends !== 'undefined' && Array.isArray(friends)) {
          var seen = {};
          friendsList = friends.filter(function(f) {
            if (!f || !f.id) return false;
            if (currentUser && f.id === currentUser.id) return false;
            if (seen[f.id]) return false;
            seen[f.id] = true;
            return true;
          });
        }
      } catch(e) {}

      var onlineFriends = friendsList.filter(function(m) { return m.status === 'online'; });
      var countEl = document.getElementById('friends-online-count');
      if (countEl) countEl.textContent = onlineFriends.length;

      container.innerHTML = '';

      if (friendsList.length === 0) {
        container.innerHTML = '<div style="text-align:center;padding:50px 15px;color:#94a3b8;"><div style="font-size:48px;margin-bottom:14px;opacity:0.4;">👥</div><p style="font-size:13px;font-weight:700;color:#94a3b8;">لا يوجد أصدقاء بعد</p><p style="font-size:11px;color:#cbd5e1;margin-top:6px;">أضف أصدقاء من قائمة الأعضاء</p></div>';
        return;
      }

      friendsList = friendsList.slice().sort(function(a, b) {
        var ao = a.status === 'online' ? 0 : 1;
        var bo = b.status === 'online' ? 0 : 1;
        if (ao !== bo) return ao - bo;
        return (a.name || '').localeCompare(b.name || '', 'ar');
      });

      var online  = friendsList.filter(function(m) { return m.status === 'online'; });
      var offline = friendsList.filter(function(m) { return m.status !== 'online'; });

      function wrapFriend(m, isOffline) {
        var itemEl = buildImprovedMemberItem(m, false, isOffline, function(friend) {
          var found = null;
          try { if (typeof members !== 'undefined') found = members.find(function(x) { return x.id === friend.id; }); } catch(e) {}
          if (typeof showMemberPopup === 'function') showMemberPopup(found || friend);
        });
        var wrap = document.createElement('div');
        wrap.setAttribute('data-friend-item', '1');
        wrap.style.cssText = 'position:relative;display:flex;align-items:center;gap:0;';
        itemEl.style.flex = '1';
        itemEl.style.minWidth = '0';
        var removeBtn = document.createElement('button');
        removeBtn.title = 'إلغاء الصداقة';
        removeBtn.style.cssText = 'flex-shrink:0;width:26px;height:26px;border-radius:50%;border:none;background:rgba(239,68,68,0.10);color:#ef4444;font-size:11px;cursor:pointer;display:flex;align-items:center;justify-content:center;transition:all 0.18s;margin-right:4px;';
        removeBtn.innerHTML = '<i class="fas fa-times"></i>';
        removeBtn.addEventListener('mouseenter', function() { removeBtn.style.background = '#ef4444'; removeBtn.style.color = '#fff'; });
        removeBtn.addEventListener('mouseleave', function() { removeBtn.style.background = 'rgba(239,68,68,0.10)'; removeBtn.style.color = '#ef4444'; });
        removeBtn.addEventListener('click', function(e) {
          e.stopPropagation(); e.preventDefault();
          try {
            if (typeof friends !== 'undefined') {
              var idx = friends.findIndex(function(f) { return f.id === m.id; });
              if (idx !== -1) friends.splice(idx, 1);
            }
            if (typeof removeFriend === 'function') removeFriend(m.id);
            if (typeof db !== 'undefined' && currentUser) {
              db.ref('friends/' + currentUser.id + '/' + m.id).remove().catch(function(){});
              db.ref('friends/' + m.id + '/' + currentUser.id).remove().catch(function(){});
            }
          } catch(ex) {}
          wrap.style.transition = 'all 0.25s';
          wrap.style.opacity = '0';
          setTimeout(function() { wrap.remove(); }, 260);
          if (typeof showChatNotifBanner === 'function') showChatNotifBanner('fa-user-minus', '#ef4444', 'تم إلغاء الصداقة', 'تم إلغاء صداقتك مع ' + (m.name || 'المستخدم'));
        });
        wrap.appendChild(itemEl);
        wrap.appendChild(removeBtn);
        return wrap;
      }

      if (online.length > 0) {
        var onHdr = document.createElement('div');
        onHdr.style.cssText = 'display:flex;align-items:center;gap:6px;padding:3px 8px 4px;font-size:9px;font-weight:800;color:#22c55e;font-family:Almarai,sans-serif;';
        onHdr.innerHTML = '<i class="fas fa-circle" style="font-size:7px;"></i> متصل الآن (' + online.length + ')';
        container.appendChild(onHdr);
        online.forEach(function(m) { container.appendChild(wrapFriend(m, false)); });
      }

      if (offline.length > 0) {
        if (online.length > 0) {
          var sep = document.createElement('div');
          sep.style.cssText = 'height:1px;background:linear-gradient(90deg,transparent,#e2e8f0,transparent);margin:8px 4px;';
          container.appendChild(sep);
        }
        var offHdr = document.createElement('div');
        offHdr.style.cssText = 'display:flex;align-items:center;gap:6px;padding:3px 8px 4px;font-size:9px;font-weight:800;color:#94a3b8;font-family:Almarai,sans-serif;';
        offHdr.innerHTML = '<i class="fas fa-circle" style="font-size:7px;"></i> غير متصل (' + offline.length + ')';
        container.appendChild(offHdr);
        offline.forEach(function(m) { container.appendChild(wrapFriend(m, true)); });
      }
    };
    console.log('✅ friends-sidebar-patch v11 applied');
  }

  // ===== 10) البحث - متطابق 100% مع باقي القوائم =====
  function patchSearch() {

    function doSearch(query) {
      var container = document.getElementById('search-results-list');
      if (!container) return;

      query = (query || '').trim().toLowerCase();

      if (!query) {
        container.innerHTML = '';
        return;
      }

      var allMembers = [];
      try {
        if (typeof members !== 'undefined' && Array.isArray(members)) {
          allMembers = members.filter(function(m) {
            return m && m.id !== 'sys' && m.status !== 'ghost';
          });
        }
      } catch(e) {}

      var results = allMembers.filter(function(m) {
        var nameStr = (m.name || m.username || m.displayName || m.nickName || '').toLowerCase();
        var idStr   = (m.id || '').toLowerCase();
        return nameStr.includes(query) || idStr.includes(query);
      });

      container.innerHTML = '';

      if (results.length === 0) {
        container.innerHTML = '<div style="text-align:center;padding:30px 15px;color:#94a3b8;font-family:Almarai,sans-serif;"><i class="fas fa-search" style="font-size:32px;opacity:0.3;display:block;margin-bottom:10px;"></i><p style="font-size:12px;">لا توجد نتائج</p></div>';
        return;
      }

      results.sort(function(a, b) {
        return (a.status === 'online' ? 0 : 1) - (b.status === 'online' ? 0 : 1);
      });

      var online  = results.filter(function(m) { return m.status === 'online'; });
      var offline = results.filter(function(m) { return m.status !== 'online'; });

      if (online.length > 0) {
        var onHdr = document.createElement('div');
        onHdr.style.cssText = 'display:flex;align-items:center;gap:6px;padding:3px 8px 4px;font-size:9px;font-weight:800;color:#22c55e;font-family:Almarai,sans-serif;';
        onHdr.innerHTML = '<i class="fas fa-circle" style="font-size:7px;"></i> متصل الآن (' + online.length + ')';
        container.appendChild(onHdr);

        // ✅ نفس buildImprovedMemberItem المستخدمة في كل القوائم
        online.forEach(function(m) {
          var isMe = typeof currentUser !== 'undefined' && currentUser && m.id === currentUser.id;
          var memberData = isMe ? Object.assign({}, m, currentUser) : m;
          container.appendChild(buildImprovedMemberItem(memberData, isMe, false));
        });
      }

      if (offline.length > 0) {
        if (online.length > 0) {
          var sep = document.createElement('div');
          sep.style.cssText = 'height:1px;background:linear-gradient(90deg,transparent,#e2e8f0,transparent);margin:8px 4px;';
          container.appendChild(sep);
        }
        var offHdr = document.createElement('div');
        offHdr.style.cssText = 'display:flex;align-items:center;gap:6px;padding:3px 8px 4px;font-size:9px;font-weight:800;color:#94a3b8;font-family:Almarai,sans-serif;';
        offHdr.innerHTML = '<i class="fas fa-circle" style="font-size:7px;"></i> غير متصل (' + offline.length + ')';
        container.appendChild(offHdr);

        // ✅ نفس buildImprovedMemberItem
        offline.forEach(function(m) {
          var isMe = typeof currentUser !== 'undefined' && currentUser && m.id === currentUser.id;
          var memberData = isMe ? Object.assign({}, m, currentUser) : m;
          container.appendChild(buildImprovedMemberItem(memberData, isMe, true));
        });
      }
    }

    function bindSearchInput() {
      var input = document.getElementById('global-member-search');
      if (!input) return false;
      if (input.__v11bound) return true;
      input.__v11bound = true;

      input.addEventListener('input', function() { doSearch(this.value); }, true);
      input.addEventListener('keyup',  function() { doSearch(this.value); }, true);
      if (input.value) doSearch(input.value);
      console.log('✅ search input bound v11');
      return true;
    }

    if (!bindSearchInput()) {
      var obs = new MutationObserver(function() {
        if (bindSearchInput()) obs.disconnect();
      });
      obs.observe(document.body, { childList: true, subtree: true });
    }

    [300, 800, 1500, 3000, 5000].forEach(function(t) {
      setTimeout(bindSearchInput, t);
    });
  }

  // ===== تطبيق كل الـ patches =====
  function applyAllPatches() {
    patchVipSidebar();
    patchFriendsSidebar();
    patchSearch();
  }

  if (typeof renderVipMembersSidebar !== 'undefined' && typeof renderFriendsSidebar !== 'undefined') {
    applyAllPatches();
  } else {
    var checkAll = setInterval(function() {
      if (typeof renderVipMembersSidebar !== 'undefined' || typeof renderFriendsSidebar !== 'undefined') {
        clearInterval(checkAll);
        applyAllPatches();
      }
    }, 200);
    setTimeout(function() { clearInterval(checkAll); applyAllPatches(); }, 5000);
  }

  // ===== إزالة أزرار GIF والملصق =====
  (function() {
    var _obs = new MutationObserver(function(mutations) {
      mutations.forEach(function(mutation) {
        mutation.addedNodes.forEach(function(node) {
          if (!node || node.nodeType !== 1) return;
          var id = (node.id || ''); var cls = (node.className || '');
          if (!id.includes('tools') && !cls.includes('tools') && !id.includes('sheet') && !cls.includes('sheet')) return;
          node.querySelectorAll('span, p, div, button').forEach(function(el) {
            if (el.children.length > 0) return;
            var txt = (el.textContent || '').trim();
            if (txt === 'GIF' || txt === 'ملصق' || txt === 'Sticker' || txt === 'gif') {
              var btn = el.closest('button, [onclick], [data-tool], div[style*="cursor:pointer"], div[style*="cursor: pointer"]');
              if (btn) btn.style.display = 'none';
              else el.style.display = 'none';
            }
          });
        });
      });
    });
    _obs.observe(document.body, { childList: true, subtree: true });
  })();

})();

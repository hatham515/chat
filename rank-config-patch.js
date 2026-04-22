// ===== rank-config-patch.js =====
// يربط RANK_CONFIG بـ ADMIN_RANKS ليظهر أيقونات الرتب بشكل صحيح في الشات

(function () {

  // تحويل SVG إلى Data URI مضمون بدون سيرفر خارجي
  function svgURI(svg) {
    try {
      return 'data:image/svg+xml;base64,' + btoa(unescape(encodeURIComponent(svg)));
    } catch (e) {
      return 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
    }
  }

  // ══════════════════════════════════════════════════════
  //  أيقونات SVG مدمجة — لا تحتاج إنترنت ولا سيرفر خارجي
  // ══════════════════════════════════════════════════════
  var RANK_ICONS = {

    // 👑 مالك — تاج ذهبي صافي
    'مالك': svgURI('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="cg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFF176"/><stop offset="45%" stop-color="#FFD700"/><stop offset="100%" stop-color="#B8860B"/></linearGradient><linearGradient id="cb" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFD700"/><stop offset="100%" stop-color="#7A5500"/></linearGradient><filter id="gs"><feGaussianBlur stdDeviation="0.8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><path d="M7 51 L17 19 L32 39 L47 19 L57 51 Z" fill="url(#cg)" stroke="#9A6E00" stroke-width="2.2" stroke-linejoin="round" filter="url(#gs)"/><rect x="7" y="51" width="50" height="9" rx="4.5" fill="url(#cb)" stroke="#7A5500" stroke-width="1.5"/><circle cx="17" cy="18" r="6" fill="#FF1A1A" stroke="#990000" stroke-width="1.3"/><circle cx="32" cy="38" r="6" fill="#FF1A1A" stroke="#990000" stroke-width="1.3"/><circle cx="47" cy="18" r="6" fill="#FF1A1A" stroke="#990000" stroke-width="1.3"/><circle cx="17" cy="18" r="2.5" fill="rgba(255,255,255,0.45)"/><circle cx="32" cy="38" r="2.5" fill="rgba(255,255,255,0.45)"/><circle cx="47" cy="18" r="2.5" fill="rgba(255,255,255,0.45)"/><path d="M11 38 Q15 28 20 31" fill="none" stroke="rgba(255,255,255,0.6)" stroke-width="2.2" stroke-linecap="round"/><path d="M14 44 L18 40" stroke="rgba(255,255,255,0.35)" stroke-width="1.4" stroke-linecap="round"/></svg>'),

    // ⭐ سوبر — نجمة سوداء لامعة
    'سوبر': svgURI('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="sg" x1="0" y1="0" x2="0.5" y2="1"><stop offset="0%" stop-color="#6B6B6B"/><stop offset="50%" stop-color="#2A2A2A"/><stop offset="100%" stop-color="#080808"/></linearGradient><filter id="sf" x="-25%" y="-25%" width="150%" height="150%"><feGaussianBlur stdDeviation="1.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><polygon points="32,4 38.5,23.1 58.6,23.4 42.5,35.4 48.5,54.7 32,43 15.5,54.7 21.5,35.4 5.4,23.4 25.5,23.1" fill="url(#sg)" stroke="#1a1a1a" stroke-width="1.8" stroke-linejoin="round" filter="url(#sf)"/><polygon points="32,10 37.5,25.5 55.5,25.8 41,36.5 46.5,53 32,43.5 17.5,53 23,36.5 8.5,25.8 26.5,25.5" fill="none" stroke="rgba(255,255,255,0.1)" stroke-width="1"/><path d="M17 17 L23 11" stroke="rgba(255,255,255,0.5)" stroke-width="2.2" stroke-linecap="round"/><path d="M21 22 L26 17" stroke="rgba(255,255,255,0.25)" stroke-width="1.3" stroke-linecap="round"/></svg>'),

    // ⭐ أدمن — نجمة حمراء
    'أدمن': svgURI('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="rg" x1="0" y1="0" x2="0.5" y2="1"><stop offset="0%" stop-color="#FF7777"/><stop offset="50%" stop-color="#EE1111"/><stop offset="100%" stop-color="#990000"/></linearGradient><filter id="rf" x="-25%" y="-25%" width="150%" height="150%"><feGaussianBlur stdDeviation="1.5" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><polygon points="32,4 38.5,23.1 58.6,23.4 42.5,35.4 48.5,54.7 32,43 15.5,54.7 21.5,35.4 5.4,23.4 25.5,23.1" fill="url(#rg)" stroke="#770000" stroke-width="1.8" stroke-linejoin="round" filter="url(#rf)"/><polygon points="32,10 37.5,25.5 55.5,25.8 41,36.5 46.5,53 32,43.5 17.5,53 23,36.5 8.5,25.8 26.5,25.5" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="1"/><path d="M17 17 L23 11" stroke="rgba(255,255,255,0.55)" stroke-width="2.2" stroke-linecap="round"/><path d="M21 22 L26 17" stroke="rgba(255,255,255,0.3)" stroke-width="1.3" stroke-linecap="round"/></svg>'),

    // ⭐ مشرف — نجمة خضراء
    'مشرف': svgURI('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="gg" x1="0" y1="0" x2="0.5" y2="1"><stop offset="0%" stop-color="#6EE7A0"/><stop offset="50%" stop-color="#16A34A"/><stop offset="100%" stop-color="#064E1A"/></linearGradient><filter id="gf" x="-25%" y="-25%" width="150%" height="150%"><feGaussianBlur stdDeviation="1.2" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><polygon points="32,4 38.5,23.1 58.6,23.4 42.5,35.4 48.5,54.7 32,43 15.5,54.7 21.5,35.4 5.4,23.4 25.5,23.1" fill="url(#gg)" stroke="#14532D" stroke-width="1.8" stroke-linejoin="round" filter="url(#gf)"/><polygon points="32,10 37.5,25.5 55.5,25.8 41,36.5 46.5,53 32,43.5 17.5,53 23,36.5 8.5,25.8 26.5,25.5" fill="none" stroke="rgba(255,255,255,0.12)" stroke-width="1"/><path d="M17 17 L23 11" stroke="rgba(255,255,255,0.55)" stroke-width="2.2" stroke-linecap="round"/><path d="M21 22 L26 17" stroke="rgba(255,255,255,0.3)" stroke-width="1.3" stroke-linecap="round"/></svg>'),

    // 💎👑 ملكي — ماسة زرقاء + تاج صغير فوقها
    'ملكي': svgURI('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 72"><defs><linearGradient id="mdt" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#BAF5FF"/><stop offset="100%" stop-color="#0891B2"/></linearGradient><linearGradient id="mdb" x1="0" y1="0" x2="0.5" y2="1"><stop offset="0%" stop-color="#0891B2"/><stop offset="100%" stop-color="#073A4F"/></linearGradient><linearGradient id="mcg" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#FFF176"/><stop offset="45%" stop-color="#FFD700"/><stop offset="100%" stop-color="#B8860B"/></linearGradient><filter id="mdf" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="0.8" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><!-- تاج صغير فوق الماسة --><path d="M20 13 L24 3 L32 9 L40 3 L44 13 Z" fill="url(#mcg)" stroke="#9A6E00" stroke-width="1.2" stroke-linejoin="round"/><rect x="20" y="13" width="24" height="4" rx="2" fill="#B8860B" stroke="#7A5500" stroke-width="0.8"/><circle cx="24" cy="3" r="2" fill="#FF1A1A" stroke="#990000" stroke-width="0.7"/><circle cx="32" cy="9" r="2" fill="#FF1A1A" stroke="#990000" stroke-width="0.7"/><circle cx="40" cy="3" r="2" fill="#FF1A1A" stroke="#990000" stroke-width="0.7"/><!-- الماسة --><polygon points="19,19 45,19 59,39 5,39" fill="url(#mdt)" stroke="#0E7490" stroke-width="1.8" stroke-linejoin="round" filter="url(#mdf)"/><polygon points="5,39 59,39 32,71" fill="url(#mdb)" stroke="#0E7490" stroke-width="1.8" stroke-linejoin="round"/><polygon points="19,19 32,39 6,39" fill="rgba(255,255,255,0.32)" stroke="none"/><polygon points="32,39 59,39 32,71" fill="rgba(0,0,0,0.1)" stroke="none"/><line x1="32" y1="19" x2="32" y2="71" stroke="rgba(255,255,255,0.18)" stroke-width="0.9"/><line x1="5" y1="39" x2="59" y2="39" stroke="rgba(255,255,255,0.2)" stroke-width="0.9"/><path d="M21 24 L28 20" stroke="white" stroke-width="2" stroke-linecap="round" opacity="0.8"/><path d="M25 28 L31 24" stroke="white" stroke-width="1.2" stroke-linecap="round" opacity="0.45"/></svg>'),

    // 💎 ماسي — ماسة زرقاء مضيئة
    'ماسي': svgURI('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><defs><linearGradient id="dt" x1="0" y1="0" x2="0" y2="1"><stop offset="0%" stop-color="#BAF5FF"/><stop offset="100%" stop-color="#0891B2"/></linearGradient><linearGradient id="db" x1="0" y1="0" x2="0.5" y2="1"><stop offset="0%" stop-color="#0891B2"/><stop offset="100%" stop-color="#073A4F"/></linearGradient><filter id="df" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="1" result="b"/><feMerge><feMergeNode in="b"/><feMergeNode in="SourceGraphic"/></feMerge></filter></defs><polygon points="19,7 45,7 59,27 5,27" fill="url(#dt)" stroke="#0E7490" stroke-width="1.8" stroke-linejoin="round" filter="url(#df)"/><polygon points="5,27 59,27 32,61" fill="url(#db)" stroke="#0E7490" stroke-width="1.8" stroke-linejoin="round"/><polygon points="19,7 32,27 6,27" fill="rgba(255,255,255,0.32)" stroke="none"/><polygon points="32,27 59,27 32,61" fill="rgba(0,0,0,0.1)" stroke="none"/><polygon points="32,29 56,27 43,56" fill="rgba(255,255,255,0.06)" stroke="none"/><line x1="32" y1="7" x2="32" y2="61" stroke="rgba(255,255,255,0.18)" stroke-width="0.9"/><line x1="5" y1="27" x2="59" y2="27" stroke="rgba(255,255,255,0.2)" stroke-width="0.9"/><path d="M21 13 L28 9" stroke="white" stroke-width="2.5" stroke-linecap="round" opacity="0.8"/><path d="M25 17 L31 13" stroke="white" stroke-width="1.4" stroke-linecap="round" opacity="0.45"/></svg>'),

    'عضو':  null,
    'زائر': null,
  };

  // بناء RANK_CONFIG من ADMIN_RANKS + RANK_ICONS
  function buildRankConfig() {
    var config = {};
    var adminRanks = window.ADMIN_RANKS || {};

    // الرتب الأساسية دائماً
    var defaultRanks = {
      'مالك':  { label: 'مالك',  icon: null, color: '#ef4444', bg: '#fff1f2', border: '#fecaca', order: 1 },
      'سوبر':  { label: 'سوبر',  icon: null, color: '#f97316', bg: '#fff7ed', border: '#fed7aa', order: 2 },
      'أدمن':  { label: 'أدمن',  icon: null, color: '#8b5cf6', bg: '#f5f3ff', border: '#ddd6fe', order: 3 },
      'مشرف':  { label: 'مشرف',  icon: null, color: '#22c55e', bg: '#f0fdf4', border: '#bbf7d0', order: 4 },
      'ملكي':  { label: 'ملكي',  icon: null, color: '#f59e0b', bg: '#fefce8', border: '#fde68a', order: 5 },
      'ماسي':  { label: 'ماسي',  icon: null, color: '#0891b2', bg: '#ecfeff', border: '#a5f3fc', order: 6 },
      'عضو':   { label: 'عضو',   icon: null, color: '#64748b', bg: '#f8fafc', border: '#e2e8f0', order: 7 },
      'زائر':  { label: 'زائر',  icon: null, color: '#94a3b8', bg: '#f8fafc', border: '#e2e8f0', order: 8 },
    };

    // دمج defaultRanks مع ADMIN_RANKS
    Object.keys(defaultRanks).forEach(function (rank) {
      var base = defaultRanks[rank];
      var fromAdmin = adminRanks[rank] || {};
      config[rank] = Object.assign({}, base, fromAdmin, {
        icon: RANK_ICONS[rank] || null,
        label: rank,
      });
    });

    // إضافة أي رتب إضافية من ADMIN_RANKS
    Object.keys(adminRanks).forEach(function (rank) {
      if (!config[rank]) {
        config[rank] = Object.assign({}, adminRanks[rank], {
          icon: RANK_ICONS[rank] || null,
          label: rank,
        });
      }
    });

    return config;
  }

  // تطبيق RANK_CONFIG
  function applyRankConfig() {
    window.RANK_CONFIG = buildRankConfig();
    // تحديث المتغير المحلي في main.js إن أمكن
    try {
      if (typeof RANK_CONFIG !== 'undefined') {
        Object.keys(window.RANK_CONFIG).forEach(function (k) {
          RANK_CONFIG[k] = window.RANK_CONFIG[k];
        });
      }
    } catch (e) {}

    console.log('✅ RANK_CONFIG built:', Object.keys(window.RANK_CONFIG).join(', '));

    // إعادة رسم قوائم الأعضاء لتحديث الرتب
    setTimeout(function () {
      if (typeof renderMembers === 'function') renderMembers();
      if (typeof renderVipMembersSidebar === 'function') renderVipMembersSidebar();
      if (typeof renderFriendsSidebar === 'function') renderFriendsSidebar();
    }, 100);
  }

  // تشغيل فوري ثم مرة أخرى بعد تحميل admin.js
  applyRankConfig();
  setTimeout(applyRankConfig, 500);
  setTimeout(applyRankConfig, 1500);
  setTimeout(applyRankConfig, 3000);

  // مراقبة تحميل ADMIN_RANKS
  var checkInterval = setInterval(function () {
    if (window.ADMIN_RANKS && Object.keys(window.ADMIN_RANKS).length > 0) {
      applyRankConfig();
      clearInterval(checkInterval);
    }
  }, 300);
  setTimeout(function () { clearInterval(checkInterval); }, 10000);

})();

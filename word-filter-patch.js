/**
 * word-filter-patch.js v4
 * ========================
 * نظام حظر الكلمات المسيئة وأسماء البرامج والأرقام والروابط
 * - يعترض الإرسال قبل وصوله لـ main.js (event capture)
 * - يعمل على الدردشة العامة والرسائل الخاصة
 * - الأدمن / السوبر / المالك معفيون بالكامل
 * - الروابط: تُحظر كلها ما عدا youtube.com و youtu.be
 * - تطبيع Unicode: يكشف كل متغيرات الحروف العربية (ڪ ک ﻜ...)
 * - v4: إهانات الأهل + جميع اللهجات العربية (عراقي خليجي مصري شامي مغربي)
 */
(function () {
  'use strict';

  if (window.__wordFilterV6) return;
  window.__wordFilterV6 = true;
  window.__wordFilterV5 = true;

  // ════════════════════════════════════════════════════
  //  جذور الكلمات — تُفحص داخل أي كلمة
  // ════════════════════════════════════════════════════
  var OFFENSIVE_ROOTS = [
    // ─── جذور جنسية ───
    'كس','طيز','زبر','نيك','بزاز',
    'كوس','كوسم','كوسخت',
    'مص','لحس',
    'نتك','ينتك','منتك',
    // ─── يمني (جذور)
    'استمك','استختك','استبنتك',
    'افلعك','افلخك',
    'انفضك','ادخلك',
    'نفضك','فلعك','فلخك',
    // ─── جذور إهانات الأهل (عامة) ───
    // "امك" و "أمك" بعد التطبيع = "امك"
    // يُبحث عن الجذر لاصطياد: امك / ام أمك / يا امك...
    'امك','اختك','بنتك','خالتك','عمتك','عمك',
    'ابوك','ابيك','اهلك','نسبك','ذريتك',
    // عراقي
    'چسمك','چسختك','منتاك','امنتاك',
    // إهانات الوالدين (جديد)
    'ينعلك','ينعل','يلعن والديك','يلعن والدتك',
    'والديك','والدتك','والدك',
    'نعل امك','نعل اختك','نعل والدك','نعل والدتك','نعل والديك',
    // لاتيني
    'sex','fuck','shit','porn','piss','cunt','cock','dick','pussy','boob'
  ];

  // ════════════════════════════════════════════════════
  //  كلمات وعبارات كاملة
  // ════════════════════════════════════════════════════
  var OFFENSIVE_EXACT = [

    // ════ إهانات الأهل — عامة ════
    'يلعن امك','يلعن أمك','العن امك','لعنت امك',
    'يا ابن امك','يابن امك','ابن امك',
    'كس امك','كس اختك','كس امه','كس اخته',
    'طيز امك','طيز اختك',
    'ابن الشرموطة','ابن القحبة','يابن الشرموطة','يابن القحبة',
    'ابن الحرام','يابن الحرام','ابن الزانية','ابن العاهرة',
    'ابن المتناكة','ابن المنيوكة',

    // ════ عراقي ════
    'امنتاك','منتاك','تنتاك','انتاي','اختاي',
    'يبن الكحبة','ابن الكحبة','يبن الشلفة','يبن الخنية',
    'چسمك','چسمها','چسمه','چسختك','چسك',
    'گاعد انيچ','روح انيچ','تنيچ','ينيچ',
    'طيزك كبيرة','يلحس طيزك',
    'خوش منتاك','لك منتاك',
    'يا گحبة','يا كحبة','كحبة','گحبة',
    'يبن الگحبة','يبن الكلبة',
    'روح انتاك','كلب انت',
    'حماره انت','انت حمار',
    'شلفة','خنية','طرشة',
    'بيض منتاك',

    // ════ خليجي (سعودي / إماراتي / كويتي / قطري / بحريني) ════
    'كسختك','كسخت امك','كس طيزك',
    'طق طيزك','يطق','يكسف',
    'يا بعير','يا حمار','يا كلب','يا خنزير',
    'تبا لك','تباً لك','تبًا لك',
    'يبيلك','حق امك',
    'يا ولد الحرام','ولد الحرام',
    'تحت امك','تحت اختك',
    'خرا عليك','خره عليك','آكل خره','اكل خرا',
    'زفت','روح تزفت',
    'يا مبايخ','يا معفن','يا قذر',
    'يا وسخ','وسخ انت',
    'وسخ عليك',

    // ════ مصري ════
    'يا خول','يا لوطي','يا شاذ',
    'ابن ايه','ابن ايه ده',
    'ابن النيلة','ابن المتناكة',
    'نيك امك','بنيك امك',
    'طيزك فين','روح تنتاك',
    'يا فاسق','يا داعر',
    'يا عرص','عرص','عرصة',
    'يا حيوان','يا بهيم','يا نيلة',
    'يلعن ابوك','يلعن اهلك',
    'يا اهبل','يا متخلف','اهبل',
    'كس امك يا','زق عليك','زقة',
    'ع امك','ع اختك',

    // ════ شامي (سوري / لبناني / أردني / فلسطيني) ════
    'ابن العاهرة','ابن المومس',
    'يلعن دينك','يلعن ابوك','يلعن اهلك',
    'يلعن خيك','يلعن اختك',
    'قحبة','يا قحبة','قحاب','يا قحاب',
    'عرص','شرموط','شرموطة','شراميط',
    'يا منيوك','منيوك','منيوكة',
    'روح تمنيك','تمنيك','مانيك',
    'يا زبالة','زبالة','يا وضيع',
    'نيك حالك','نيك روحك',
    'كس اختو','كس امو',
    'طيز امو','طيز اختو',
    'ابن السكرة','ابن الزنا',
    'يا ابن الزنا',

    // ════ مغاربي (مغربي / جزائري / تونسي / ليبي) ════
    'نيك ربي','نيك الدين',
    'كس اختي','كس امي',
    'واش راسك','دير الزبر',
    'تبون','روح تبون',
    'يا معرص','معرص','معرصة',
    'حمار واش','نيك امك',
    'يا قاحبة','قاحبة','قحاب','بوزبال',
    'يما','يا بنت الشرموطة',
    'امك قحبة','اختك قحبة',
    'يا ولد الزنا',
    'طاح عليك','يلعن الدين',

    // ════ إهانات الوالدين ════
    'ينعلك','ينعل','نعلك','نعل',
    'ينعل والديك','يلعن والديك','يلعن والدك','يلعن والدتك',
    'والديك خرا','والدتك خرا','والدك خرا',
    'نعل والدك','نعل والدتك','نعل والديك',
    'نعل امك','نعل اختك','نعل ابوك',
    'العن والديك','لعنة على والديك','لعنة على والدك',
    'يلعن ابو والديك','يلعن ام والديك',
    'نيك والدتك','نيك والدك',
    'كس والدتك','كس والدك',
    'طيز والدك','طيز والدتك',

    // ════ يمني ════
    'استمك','استختك','استبنتك','است امك','است اختك',
    'افلعك','افلعها','افلعه','افلع امك','افلع اختك',
    'افلخك','افلخها','افلخه','افلخ امك','افلخ اختك',
    'انفضك','انفضها','انفضه','انفض امك','انفض اختك',
    'ادخلك','ادخلها','ادخله','ادخل امك','ادخل اختك',
    'نفضك','نفضها','نفض امك','نفض اختك',
    'فلعك','فلعها','فلع امك','فلع اختك',
    'فلخك','فلخها','فلخ امك',
    'يا بن الحرام اليماني','عرس امك','كس امك اليمانية',
    'يلعن امك يمني','يلعن اختك يمني',
    'تبا لامك','تبا لاختك',
    'يا ابن الزانية اليمانية',

    // ════ شتائم دينية ════
    'يلعن الدين','العن الدين','لعنة على الدين',
    'يلعن دين امك','يلعن دين اهلك',
    'الله يلعن','يلعنك ربك',
    'كافر يلعن','لعنة الله على',

    // ════ ألفاظ جنسية عامة ════
    'انتاك','متناك','تناك','ينيك','تنيك','ينتاك',
    'كسخت','كسختك','كسمك','كسك','كسها','كسه','كسهم',
    'كسام','كساخوات',
    'منيوك','خنيث','مخنث','لوطي','خول','خولات',
    'فاحشة','فاحش','زانية','زاني','زنا',
    'ايري','ايرك','ايرها','زبي','زبك','زبه',
    'سكس',

    // ════ شتائم وإهانات ════
    'ابن الحرام','يابن الحرام','حرامي','لقيط',
    'يلعن','يلعنك','يلعن دينك','العن',
    'كلب','كلبة','كلاب','قرد','قردة','خنزير','خنازير',
    'غبي','غبية','احمق','حمقاء','معتوه',
    'حمار','حمارة','بهيم','تيس','بهيمة',
    'يا تيس','يا بهيمة','يا حمارة',

    // ════ لاتيني ════
    'fucking','fucked','bitch','penis','vagina',
    'asshole','bastard','whore','slut','prick','nude','naked',
    'porn','porno','xxx','motherfucker','faggot','nigger'
  ];

  var APP_NAMES = [
    'واتساب','واتس اب','واتس','whatsapp','whats app','watsap','watsapp',
    'تيليغرام','تيلغرام','تلغرام','telegram','tlgrm',
    'سناب شات','سناب','snapchat','snap chat','snpcht',
    'تيك توك','تيكتوك','tiktok','tik tok',
    'فيسبوك','فيس بوك','فيسبك','facebook','face book','fb.com',
    'انستغرام','انستقرام','انستا','instagram','insta','ig.me',
    'تويتر','twitter','x.com',
    'ديسكورد','discord',
    'زووم','zoom',
    'سكايب','skype',
    'وي شات','wechat','we chat',
    'لاين ابليكيشن','line app',
    'فايبر','viber',
    'كيك ماسنجر','kik messenger','kik',
    'إيمو','ايمو','imo app',
    'بيغو لايف','بيجو لايف','bigo live','bigolive',
    'تيندر','tinder',
    'بادو','badoo',
    'ماسنجر','messenger',
    'xender','شيرمي'
  ];

  // ════════════════════════════════════════════════════
  //  تحويل الأرقام العربية/الفارسية → لاتينية
  // ════════════════════════════════════════════════════
  function toLatinDigits(str) {
    return str
      .replace(/[٠-٩]/g, function(d){ return d.charCodeAt(0) - 0x0660; })
      .replace(/[۰-۹]/g, function(d){ return d.charCodeAt(0) - 0x06F0; });
  }

  // ════════════════════════════════════════════════════
  //  فحص الأرقام (هواتف / تواصل)
  // ════════════════════════════════════════════════════
  var PHONE_PATTERNS = [
    /\b05\d[\s\-\.]*\d{3}[\s\-\.]*\d{4}\b/,
    /\b05\d{8}\b/,
    /\b07\d[\s\-\.]*\d{3}[\s\-\.]*\d{4}\b/,
    /\b07\d{8,9}\b/,
    /\b06\d[\s\-\.]*\d{3}[\s\-\.]*\d{4}\b/,
    /\b06\d{8}\b/,
    /\b01\d[\s\-\.]*\d{4}[\s\-\.]*\d{4}\b/,
    /\b01\d{9}\b/,
    /\+9[0-9]{2}[\s\-\.]?\d{7,10}/,
    /\+[1-9]\d{7,14}/,
    /\b00[1-9]\d{8,13}\b/,
    /\b\d[\s\-\.]*\d[\s\-\.]*\d[\s\-\.]*\d[\s\-\.]*\d[\s\-\.]*\d[\s\-\.]*\d[\s\-\.]*\d[\s\-\.]*\d[\s\-\.]*\d\b/
  ];

  function checkPhone(text) {
    var t = toLatinDigits(text);
    var compact = t.replace(/[^\d\+\-\. ]/g, ' ');
    for (var i = 0; i < PHONE_PATTERNS.length; i++) {
      if (PHONE_PATTERNS[i].test(compact)) return true;
    }
    var digitsOnly = t.replace(/\D/g, '');
    if (/\d{10,}/.test(digitsOnly)) return true;
    return false;
  }

  // ════════════════════════════════════════════════════
  //  فحص الروابط — يُسمح بيوتيوب فقط
  // ════════════════════════════════════════════════════
  var YOUTUBE_PATTERN = /(?:youtube\.com|youtu\.be)/i;

  var URL_PATTERNS = [
    /https?:\/\//i,
    /\bwww\.\w{2,}/i,
    /\b\w{2,}\.(com|net|org|io|app|co|me|info|biz|tv|live|online|site|web|ly|gg|in|uk|sa|ae|eg|ru|de|fr)\b/i
  ];

  function checkURL(text) {
    for (var i = 0; i < URL_PATTERNS.length; i++) {
      if (URL_PATTERNS[i].test(text)) {
        if (YOUTUBE_PATTERN.test(text)) return false;
        return true;
      }
    }
    return false;
  }

  // ════════════════════════════════════════════════════
  //  تطبيع Unicode الكامل
  // ════════════════════════════════════════════════════
  function normalizeBase(text) {
    return text
      // كاف: ك ک ڪ چ گ ﻛ ﻜ ﻙ ﻚ → ك
      .replace(/[\u0643\u06A9\u06AA\u0686\u06AF\uFECB\uFECC\uFEC9\uFECA]/g, 'ك')
      // ألف
      .replace(/[\u0623\u0625\u0622\u0671\u0627]/g, 'ا')
      // هاء
      .replace(/\u0629/g, 'ه')
      // ياء
      .replace(/[\u0649\u064A\u06CC]/g, 'ي')
      // واو
      .replace(/\u0624/g, 'و')
      // نون مع نقطتين
      .replace(/\u06BA/g, 'ن')
      // لام ألف
      .replace(/[\uFEF5\uFEF6\uFEF7\uFEF8\uFEFB\uFEFC]/g, 'لا')
      // حذف التشكيل والحركات
      .replace(/[\u064B-\u065F\u0670]/g, '')
      // حذف الحروف الخفية
      .replace(/[\u200B-\u200F\uFEFF\u00AD\u200C\u200D]/g, '')
      // لاتيني → صغير
      .toLowerCase()
      // مسافات متعددة
      .replace(/\s+/g, ' ')
      .trim();
  }

  // إزالة التكرار: سسسسس → س
  function dedup(text) {
    return text.replace(/(.)\1+/g, '$1');
  }

  // إزالة الفواصل والمسافات: ك و س → كوس
  function compact(text) {
    return text.replace(/[\s\.\-\_\*\|\/\\,;:!?@#$%^&*()\[\]{}'\"~`+]/g, '');
  }

  // بناء نسخ متعددة للفحص
  function buildVariants(raw) {
    var base      = normalizeBase(raw);
    var deduped   = dedup(base);
    var noSpace   = compact(base);
    var fullClean = dedup(compact(base));
    return [base, deduped, noSpace, fullClean];
  }

  // ════════════════════════════════════════════════════
  //  دالة الفحص الرئيسية
  // ════════════════════════════════════════════════════
  function filterMessage(raw) {
    if (!raw || typeof raw !== 'string') return { blocked: false };
    var text = raw.trim();
    if (!text) return { blocked: false };

    // 1. روابط
    if (checkURL(text)) {
      return { blocked: true, type: 'url' };
    }

    // 2. أرقام هواتف
    if (checkPhone(text)) {
      return { blocked: true, type: 'phone' };
    }

    var variants = buildVariants(text);
    var baseNorm = variants[0];

    // 3. حرف واحد مكرر أكثر من 5 مرات (سسسسسس / كككككك / ttttt)
    if (/^(.)\1{4,}$/.test(baseNorm.replace(/\s/g, ''))) {
      return { blocked: true, type: 'offensive' };
    }

    // 4. جذور الكلمات المسيئة
    for (var r = 0; r < OFFENSIVE_ROOTS.length; r++) {
      var root = normalizeBase(OFFENSIVE_ROOTS[r]);
      for (var v = 0; v < variants.length; v++) {
        if (variants[v].indexOf(root) !== -1) {
          return { blocked: true, type: 'offensive', word: OFFENSIVE_ROOTS[r] };
        }
      }
    }

    // 5. عبارات وكلمات كاملة
    for (var i = 0; i < OFFENSIVE_EXACT.length; i++) {
      var w = normalizeBase(OFFENSIVE_EXACT[i]);
      for (var v2 = 0; v2 < variants.length; v2++) {
        if (variants[v2].indexOf(w) !== -1) {
          return { blocked: true, type: 'offensive', word: OFFENSIVE_EXACT[i] };
        }
      }
    }

    // 6. أسماء تطبيقات
    for (var j = 0; j < APP_NAMES.length; j++) {
      var a = normalizeBase(APP_NAMES[j]);
      for (var v3 = 0; v3 < variants.length; v3++) {
        if (variants[v3].indexOf(a) !== -1) {
          return { blocked: true, type: 'app', word: APP_NAMES[j] };
        }
      }
    }

    return { blocked: false };
  }

  // ════════════════════════════════════════════════════
  //  فحص الأدمن
  // ════════════════════════════════════════════════════
  function isAdmin() {
    var cu = window.__currentUser || window.currentUser;
    if (!cu) return false;
    if (cu.isOwner || cu.isSuperAdmin || cu.isAdmin || cu.admin || cu.isSuperMod || cu.isManager) return true;
    var adminWords = ['owner','super','admin','manager','مالك','سوبر','أدمن','ادمن','مدير'];
    var roles = [cu.role, cu.userRole, cu.type, cu.rank, cu.position]
      .filter(Boolean).map(function(v){ return String(v).toLowerCase(); });
    return roles.some(function(r){
      return adminWords.some(function(k){ return r.indexOf(k) !== -1; });
    });
  }

  // ════════════════════════════════════════════════════
  //  رسائل التحذير
  // ════════════════════════════════════════════════════
  var MESSAGES = {
    offensive : '🚫 تحتوي رسالتك على ألفاظ مسيئة غير مسموح بها',
    app       : '🚫 ذكر أسماء التطبيقات والبرامج الخارجية محظور',
    phone     : '🚫 مشاركة أرقام الهواتف والتواصل الخارجي محظورة',
    url       : '🚫 إرسال الروابط محظور في هذا الشات'
  };

  function injectCSS() {
    if (document.getElementById('wf-css')) return;
    var s = document.createElement('style');
    s.id = 'wf-css';
    s.textContent = [
      '@keyframes wfIn  { from { opacity:0; transform:translateX(-50%) translateY(16px); } to { opacity:1; transform:translateX(-50%) translateY(0); } }',
      '@keyframes wfOut { from { opacity:1; } to { opacity:0; transform:translateX(-50%) translateY(12px); } }',
      '#wf-toast {',
      '  position:fixed; bottom:90px; left:50%; transform:translateX(-50%);',
      '  z-index:999999;',
      '  background:linear-gradient(135deg,#dc2626,#b91c1c);',
      '  color:#fff;',
      '  padding:13px 22px;',
      '  border-radius:16px;',
      '  font-family:Cairo,Almarai,sans-serif;',
      '  font-size:13px; font-weight:700;',
      '  direction:rtl; text-align:center;',
      '  box-shadow:0 6px 28px rgba(220,38,38,0.45);',
      '  white-space:nowrap;',
      '  pointer-events:none;',
      '  animation:wfIn 0.28s ease;',
      '}',
      '#wf-toast.hiding { animation:wfOut 0.35s ease forwards; }'
    ].join('\n');
    (document.head || document.body || document.documentElement).appendChild(s);
  }

  function showWarning(type) {
    injectCSS();
    var old = document.getElementById('wf-toast');
    if (old) old.remove();
    var toast = document.createElement('div');
    toast.id = 'wf-toast';
    toast.textContent = MESSAGES[type] || '🚫 هذه الرسالة غير مسموح بها';
    document.body.appendChild(toast);
    setTimeout(function() {
      toast.classList.add('hiding');
      setTimeout(function(){ if (toast.parentNode) toast.remove(); }, 370);
    }, 3200);
  }

  // ════════════════════════════════════════════════════
  //  Hook: زر الإرسال + Enter
  // ════════════════════════════════════════════════════
  function blockIfNeeded(e) {
    if (isAdmin()) return;
    var input = document.getElementById('message-input');
    if (!input) return;
    var text = (input.value || '').trim();
    if (!text) return;
    var result = filterMessage(text);
    if (result.blocked) {
      e.stopImmediatePropagation();
      e.preventDefault();
      showWarning(result.type);
    }
  }

  function hookSendBtn() {
    var btn = document.getElementById('send-btn');
    if (!btn || btn.__wfHooked) return;
    btn.addEventListener('click', blockIfNeeded, true);
    btn.__wfHooked = true;
    console.log('✅ [word-filter v4] hook send-btn');
  }

  function hookEnterKey() {
    var input = document.getElementById('message-input');
    if (!input || input.__wfHooked) return;
    input.addEventListener('keydown', function(e) {
      if (e.key === 'Enter' && !e.shiftKey) blockIfNeeded(e);
    }, true);
    input.__wfHooked = true;
    console.log('✅ [word-filter v4] hook Enter');
  }

  // ════════════════════════════════════════════════════
  //  Hook: sendMessage
  // ════════════════════════════════════════════════════
  function hookSendMessage() {
    if (!window.sendMessage || window.sendMessage.__wfHooked) return;
    var orig = window.sendMessage;
    window.sendMessage = function(text) {
      if (!isAdmin()) {
        var r = filterMessage(text || '');
        if (r.blocked) { showWarning(r.type); return false; }
      }
      return orig.apply(this, arguments);
    };
    window.sendMessage.__wfHooked = true;
    console.log('✅ [word-filter v4] hook sendMessage');
  }

  // ════════════════════════════════════════════════════
  //  Hook: الرسائل الخاصة PM
  // ════════════════════════════════════════════════════
  function hookPMSend() {
    document.addEventListener('click', function(e) {
      if (isAdmin()) return;
      var btn = e.target && e.target.closest && e.target.closest('.pm-send-btn, #pm-send-btn, [data-pm-send]');
      if (!btn) return;
      var container = btn.closest('.pm-chat-container, .pm-window, [id^="pm-"]');
      var input = container && container.querySelector('input[type=text], textarea');
      if (!input) input = document.querySelector('.pm-input-active, #pm-message-input');
      if (!input) return;
      var text = (input.value || '').trim();
      if (!text) return;
      var r = filterMessage(text);
      if (r.blocked) {
        e.stopImmediatePropagation();
        e.preventDefault();
        showWarning(r.type);
      }
    }, true);

    function _hookSPM() {
      if (!window.sendPrivateMessage || window.sendPrivateMessage.__wfHooked) return;
      var orig = window.sendPrivateMessage;
      window.sendPrivateMessage = function(to, text) {
        if (!isAdmin()) {
          var r = filterMessage(text || '');
          if (r.blocked) { showWarning(r.type); return false; }
        }
        return orig.apply(this, arguments);
      };
      window.sendPrivateMessage.__wfHooked = true;
      console.log('✅ [word-filter v4] hook sendPrivateMessage');
    }
    _hookSPM();
    setTimeout(_hookSPM, 1000);
    setTimeout(_hookSPM, 3000);
  }

  // ════════════════════════════════════════════════════
  //  تطبيق الـ hooks
  // ════════════════════════════════════════════════════
  function applyAll() {
    hookSendBtn();
    hookEnterKey();
    hookSendMessage();
  }

  applyAll();
  setTimeout(applyAll, 500);
  setTimeout(applyAll, 2000);
  window.addEventListener('load', function() { applyAll(); setTimeout(applyAll, 1000); });

  var _wait = setInterval(function() {
    if (window.sendMessage) { applyAll(); clearInterval(_wait); }
  }, 400);
  setTimeout(function(){ clearInterval(_wait); }, 30000);

  hookPMSend();

  // ════════════════════════════════════════════════════
  //  API عامة للإدارة من الكونسول
  // ════════════════════════════════════════════════════
  window.__wordFilter = {
    check        : filterMessage,
    isAdmin      : isAdmin,
    addRoot      : function(w) { OFFENSIVE_ROOTS.push(w); },
    addOffensive : function(w) { OFFENSIVE_EXACT.push(w); },
    addApp       : function(a) { APP_NAMES.push(a); },
    addPhone     : function(rx){ PHONE_PATTERNS.push(rx); },
    allowURL     : function(p) { YOUTUBE_PATTERN = new RegExp(YOUTUBE_PATTERN.source + '|' + p, 'i'); },
    test         : function(t) { console.log('[word-filter test]', JSON.stringify(filterMessage(t))); },
    roots        : OFFENSIVE_ROOTS,
    exact        : OFFENSIVE_EXACT
  };

  console.log('✅ word-filter-patch v6 | إهانات الأهل + ينعلك + والديك + والدتك + عراقي + خليجي + مصري + شامي + مغاربي + يمني');
})();

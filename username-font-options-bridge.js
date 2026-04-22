/**
 * username-font-options-bridge.js v3
 * مصدر موحد لكل خطوط الأسماء والدردشة
 * ★ الخط الأول = "Noto Naskh Arabic" (الخط الرسمي الافتراضي)
 * يُستخدم من: name-style-cleanup-patch.js + message-shadow-patch.js
 */
var USERNAME_FONT_OPTIONS = [
  // ===== الخط الرسمي أولاً =====
  { name: 'Noto Naskh Arabic', label: 'نسخ عربي ★' },
  // ===== خطوط عربية =====
  { name: 'Cairo',               label: 'القاهرة' },
  { name: 'Tajawal',             label: 'تجوال' },
  { name: 'Almarai',             label: 'الماراي' },
  { name: 'Changa',              label: 'چانجا' },
  { name: 'Amiri',               label: 'أميري' },
  { name: 'Markazi Text',        label: 'مركزي' },
  { name: 'Scheherazade New',    label: 'شهرزاد' },
  { name: 'Reem Kufi',           label: 'ريم كوفي' },
  { name: 'Kufam',               label: 'كوفام' },
  { name: 'Lalezar',             label: 'لالزار' },
  { name: 'El Messiri',          label: 'المسيري' },
  { name: 'Mada',                label: 'مدى' },
  { name: 'Harmattan',           label: 'هرمتان' },
  { name: 'Katibeh',             label: 'كاتبة' },
  { name: 'Mirza',               label: 'ميرزا' },
  { name: 'Lateef',              label: 'لطيف' },
  { name: 'Baloo Bhaijaan 2',    label: 'بالو' },
  { name: 'Lemonada',            label: 'ليمونادة' },
  { name: 'Aref Ruqaa',          label: 'عارف رقعة' },
  { name: 'Rakkas',              label: 'رقّاص' },
  { name: 'Jomhuria',            label: 'جمهورية' },
  { name: 'Reem Kufi Ink',       label: 'ريم كوفي ink' },
  // ===== خطوط أجنبية مميزة =====
  { name: 'Cinzel',              label: 'سينزل' },
  { name: 'Orbitron',            label: 'أوربيترون' },
  { name: 'Pacifico',            label: 'باسيفيكو' },
  { name: 'Lobster',             label: 'لوبستر' },
  { name: 'Bebas Neue',          label: 'بيباس' },
  { name: 'Permanent Marker',    label: 'ماركر' },
  { name: 'Press Start 2P',      label: 'بكسل' }
];

window.USERNAME_FONT_OPTIONS = USERNAME_FONT_OPTIONS;

// متاح أيضاً كـ CHAT_WRITING_FONT_OPTIONS لخطوط الدردشة
window.CHAT_WRITING_FONT_OPTIONS = USERNAME_FONT_OPTIONS;

// ★ الخط الافتراضي الرسمي
window.DEFAULT_OFFICIAL_FONT = 'Noto Naskh Arabic';

console.log('✅ username-font-options-bridge v3: ' + USERNAME_FONT_OPTIONS.length + ' خطاً - الرسمي: Noto Naskh Arabic');

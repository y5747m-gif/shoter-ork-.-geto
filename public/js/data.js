/* ==========================================================================
   موشن PRO MOTION — البيانات (الأيقونات، القوالب، العناصر، الفلاتر)
   ========================================================================== */
(function (global) {
  'use strict';

  var DATA = {
    version: '2.0.0',

    /* شيت الأيقونات — 24 أيقونة */
    iconSet: [
      { key: 'home', ar: 'الرئيسية', en: 'HOME' },
      { key: 'projects', ar: 'مشاريعي', en: 'PROJECTS' },
      { key: 'timeline', ar: 'الجدول الزمني', en: 'TIMELINE' },
      { key: 'trim', ar: 'قص', en: 'TRIM / CUT' },
      { key: 'text', ar: 'النص', en: 'TEXT' },
      { key: 'transitions', ar: 'الانتقالات', en: 'TRANSITIONS' },
      { key: 'audio', ar: 'الصوت', en: 'AUDIO' },
      { key: 'effects', ar: 'المؤثرات', en: 'EFFECTS' },
      { key: 'filters', ar: 'الفلاتر', en: 'FILTERS' },
      { key: 'layers', ar: 'الطبقات', en: 'LAYERS' },
      { key: 'speed', ar: 'السرعة', en: 'SPEED' },
      { key: 'stickers', ar: 'الملصقات', en: 'STICKERS' },
      { key: 'backgrounds', ar: 'الخلفيات', en: 'BACKGROUNDS' },
      { key: 'colors', ar: 'الألوان', en: 'COLORS' },
      { key: 'templates', ar: 'القوالب', en: 'TEMPLATES' },
      { key: 'motion', ar: 'الموشن', en: 'MOTION' },
      { key: 'threeD', ar: 'ثلاثي الأبعاد', en: '3D' },
      { key: 'share', ar: 'المشاركة', en: 'SHARE' },
      { key: 'export', ar: 'تصدير', en: 'EXPORT' },
      { key: 'settings', ar: 'الإعدادات', en: 'SETTINGS' },
      { key: 'profile', ar: 'حسابي', en: 'PROFILE' },
      { key: 'favorites', ar: 'المفضلة', en: 'FAVORITES' },
      { key: 'notifications', ar: 'الإشعارات', en: 'NOTIFICATIONS' },
      { key: 'help', ar: 'المساعدة', en: 'HELP' }
    ],

    /* قوالب مميزة في الرئيسية */
    featured: [
      { id: 'f1', ar: 'انترو احترافي', en: 'INTRO', img: 'media/tpl-intro.jpg', dur: '00:08' },
      { id: 'f2', ar: 'إعلان تجاري', en: 'PROMO', img: 'media/preview-city.jpg', dur: '00:15' },
      { id: 'f3', ar: 'انفوجرافيك', en: 'INFOGRAPHIC', img: 'media/tpl-info.jpg', dur: '00:12' },
      { id: 'f4', ar: 'سوشيال ميديا', en: 'SOCIAL', img: 'media/tpl-info.jpg', hue: 55, dur: '00:10' }
    ],

    /* قوالب جاهزة في شاشة القوالب */
    ready: [
      { id: 'r1', ar: 'افتتاحيات', en: 'OPENERS', views: '12.4K', img: 'media/tpl-intro.jpg' },
      { id: 'r2', ar: 'إعلانات', en: 'ADS', views: '8.1K', img: 'media/preview-city.jpg', quote: 'ابدأ الآن… نص تجريبي قصير' },
      { id: 'r3', ar: 'سوشيال ميديا', en: 'SOCIAL', views: '15.7K', img: 'media/tpl-info.jpg' },
      { id: 'r4', ar: 'عروض تقديمية', en: 'SLIDES', views: '9.3K', img: 'media/tpl-intro.jpg', hue: 40 },
      { id: 'r5', ar: 'قصص يومية', en: 'STORIES', views: '6.8K', img: 'media/preview-city.jpg', hue: 30 }
    ],

    /* العناصر */
    elements: [
      { key: 'colors', ar: 'فرش' },
      { key: 'effects', ar: 'تأثيرات ضوئية' },
      { key: 'stickers', ar: 'أشكال' },
      { key: 'favorites', ar: 'أيقونات' },
      { key: 'motion', ar: 'جسيمات' }
    ],

    /* نصوص متحركة */
    motion: [
      { id: 'm1', ar: 'نص يظهر بحركة', en: 'MOTION', label: 'ظهور انسيابي', art: 'waves' },
      { id: 'm2', ar: 'اكتب إبداعك', en: 'TYPE', label: 'كتابة ديناميكية', art: 'neon' },
      { id: 'm3', ar: 'عرض تقديمي', en: 'PRESENT', label: 'ثلاثي الأبعاد', art: 'frame' }
    ],

    chips: [
      { id: 'all', ar: 'الكل', ic: 'grid' },
      { id: 'templates', ar: 'قوالب', ic: 'film' },
      { id: 'elements', ar: 'العناصر', ic: 'grid' },
      { id: 'texts', ar: 'النصوص', ic: 'text' },
      { id: 'backgrounds', ar: 'خلفيات', ic: 'overlay' },
      { id: 'transitions', ar: 'انتقالات', ic: 'effects' }
    ],

    filters: [
      { id: 'none', ar: 'أصلي', css: 'none' },
      { id: 'cine', ar: 'سينمائي', css: 'contrast(1.12) saturate(1.15)' },
      { id: 'warm', ar: 'دافئ', css: 'sepia(.25) saturate(1.3) hue-rotate(-12deg)' },
      { id: 'cool', ar: 'بارد', css: 'hue-rotate(18deg) saturate(1.2)' },
      { id: 'bw', ar: 'أبيض وأسود', css: 'grayscale(1) contrast(1.1)' },
      { id: 'vivid', ar: 'حيوي', css: 'saturate(1.55) contrast(1.12)' }
    ],

    effects: ['توهج نيون', 'جسيمات', 'ضوء سينمائي', 'بلور', 'اهتزاز', 'غبار'],
    transitions: ['تلاشي', 'انزلاق', 'تكبير', 'دوران', 'وميض'],
    speeds: [{ v: 0.5, ar: '0.5x' }, { v: 1, ar: '1x' }, { v: 1.5, ar: '1.5x' }, { v: 2, ar: '2x' }],
    audioTracks: ['موسيقى خلفية', 'مؤثر انتقال', 'ضجيج جمهور', 'نغمة إيقاعية'],

    /* مشاريع البداية */
    seedProjects: [
      { id: 'p1', name: 'Project_Final_v2', ratio: '9:16', dur: 32, img: 'media/preview-city.jpg', date: 'اليوم' },
      { id: 'p2', name: 'انترو القناة', ratio: '16:9', dur: 12, img: 'media/tpl-intro.jpg', date: 'أمس' },
      { id: 'p3', name: 'ريلز إنستجرام', ratio: '9:16', dur: 22, img: 'media/tpl-info.jpg', date: 'قبل ٣ أيام' }
    ],

    /* مشروع المحرر الافتراضي */
    seedClips: [
      { id: 'c1', name: 'IMG_0421.mp4', start: 0, dur: 7.4, img: 'media/preview-city.jpg' },
      { id: 'c2', name: 'Clip_02.mp4', start: 7.4, dur: 4.9, img: 'media/tpl-intro.jpg' },
      { id: 'c3', name: 'Clip_03.mp4', start: 12.3, dur: 7.2, img: 'media/preview-city.jpg', hue: 40 },
      { id: 'c4', name: 'Outro.mp4', start: 19.5, dur: 8.5, img: 'media/tpl-info.jpg' }
    ]
  };

  global.MData = DATA;
})(window);

/* ==========================================================================
   موشن PRO MOTION — محرك التطبيق
   شاشات: الرئيسية • القوالب • المحرر • التصدير • مشاريعي • الإعدادات • الملف
   ========================================================================== */
(function () {
  'use strict';

  var D = window.MData, I = window.MIcons;
  var gicon = I.gicon, ico = I.ico, logo = I.logo;

  /* ----------------------------- HELPERS --------------------------------- */
  var appbar = document.getElementById('appbar');
  var view = document.getElementById('view');
  var tabbar = document.getElementById('tabbar');
  var overlay = document.getElementById('overlay');
  var sheetEl = document.getElementById('sheet');
  var toastEl = document.getElementById('toast');

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function tc(sec, frames) {
    sec = Math.max(0, sec);
    var h = Math.floor(sec / 3600), m = Math.floor(sec / 60) % 60, s = Math.floor(sec) % 60;
    var f = frames === false ? 0 : Math.floor((sec - Math.floor(sec)) * 24);
    return pad(h) + ':' + pad(m) + ':' + pad(s) + ':' + pad(f);
  }
  function shortTc(sec) {
    var m = Math.floor(sec / 60) % 60, s = Math.floor(sec) % 60;
    return pad(m) + ':' + pad(s);
  }
  function toast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    clearTimeout(toast._t);
    toast._t = setTimeout(function () { toastEl.classList.remove('show'); }, 1900);
  }
  var store = {
    get: function (k, d) {
      try { var v = localStorage.getItem('motionpro_' + k); return v ? JSON.parse(v) : d; }
      catch (e) { return d; }
    },
    set: function (k, v) {
      try { localStorage.setItem('motionpro_' + k, JSON.stringify(v)); } catch (e) { }
    }
  };
  function openSheet(html) {
    sheetEl.innerHTML = '<div class="sheet-handle"></div>' + html;
    overlay.hidden = false;
  }
  function closeSheet() { overlay.hidden = true; sheetEl.innerHTML = ''; }

  /* ------------------------------ STATE ---------------------------------- */
  function seedProject() {
    return {
      name: 'مشروع جديد',
      ratio: '9:16',
      dur: 28,
      current: 7.5,
      playing: false,
      zoom: 1.1,
      sel: 'c3',
      tool: 'cut',
      panel: false,
      speed: 1,
      filter: 'none',
      title: '',
      subtitle: '',
      overlay: '',
      adj: { b: 100, c: 100, s: 100 },
      volume: 72,
      effect: 'توهج نيون',
      transition: 'تلاشي',
      clips: D.seedClips.map(function (c) { return Object.assign({}, c); }),
      audio: { name: 'موسيقى خلفية mp3', start: 0, dur: 28 },
      clipsText: { start: 4.2, dur: 8.5 },
      clipsFx: { start: 2.6, dur: 6.6 },
      undo: [],
      redo: []
    };
  }

  var S = {
    route: 'home',
    chip: 'all',
    query: '',
    tool: 'cut',
    fav: store.get('fav', ['r1']),
    projects: store.get('projects', null) || D.seedProjects.slice(),
    settings: store.get('settings', { night: true, autosave: true, hw: true, previewQ: false }),
    project: seedProject(),
    exp: { quality: 'high', format: 'mp4', fps: 30, res: '1080x1920', hw: true, fast: false, pct: 68, running: false, done: false, timer: null, speed: '8.4' },
    sheetRatio: '9:16',
    sheetTemplate: null
  };

  /* ---------------------------- APP BAR ---------------------------------- */
  function brand(big) {
    return '<div class="brand ' + (big ? 'big' : '') + '">' + logo()
      + '<div class="brand-txt"><span class="brand-name">موشن <em>PRO</em></span><span class="brand-sub">MOTION</span></div></div>';
  }

  function renderAppbar() {
    var r = S.route, html = '';
    if (r === 'home') {
      html = brand() + '<div class="spacer"></div>'
        + '<button class="icon-btn dot" data-act="notifications" aria-label="الإشعارات">' + ico('bell') + '</button>'
        + '<button class="icon-btn" data-nav="profile" aria-label="حسابي">' + gicon('profile', 'flat') + '</button>';
      appbar.hidden = false;
    } else if (r === 'templates') {
      html = brand() + '<div class="spacer"></div>'
        + '<button class="icon-btn" data-act="focus-search" aria-label="بحث">' + ico('search') + '</button>'
        + '<button class="icon-btn dot" data-act="notifications" aria-label="الإشعارات">' + ico('bell') + '</button>';
      appbar.hidden = false;
    } else if (r === 'export') {
      html = logo('sm')
        + '<div class="spacer"></div>'
        + '<div class="exp-title"><b>تصدير الفيديو</b><small>EXPORT VIDEO</small></div>'
        + '<div class="spacer"></div>'
        + '<button class="icon-btn" data-act="back-editor" aria-label="رجوع">' + ico('chevronLeft') + '</button>';
      appbar.hidden = false;
      appbar.classList.add('expbar');
    } else if (r === 'projects') {
      html = '<div class="spacer"></div>'
        + '<button class="icon-btn" data-act="create" aria-label="مشروع جديد">' + ico('plus') + '</button>';
      appbar.hidden = false;
    } else if (r === 'settings' || r === 'profile' || r === 'icons' || r === 'favorites' || r === 'help') {
      html = '<button class="icon-btn" data-act="settings-menu" aria-label="خيارات">' + ico('dots') + '</button>'
        + '<div class="spacer"></div>'
        + '<div class="sec-title sm">' + ({ settings: 'الإعدادات', profile: 'حسابي', icons: 'أيقونات التطبيق', favorites: 'المفضلة', help: 'المساعدة' })[r] + '</div>'
        + '<div class="spacer"></div>'
        + '<button class="icon-btn" data-act="back" aria-label="رجوع">' + ico('chevronLeft') + '</button>';
      appbar.hidden = false;
    } else {
      appbar.hidden = true;
    }
    if (r !== 'export') appbar.classList.remove('expbar');
    appbar.innerHTML = html;
  }

  /* ----------------------------- TAB BAR --------------------------------- */
  var TABSETS = {
    home: [
      { id: 'settings', ar: 'الإعدادات', ic: 'settings' },
      { id: 'templates', ar: 'القوالب', ic: 'grid' },
      { fab: true },
      { id: 'projects', ar: 'مشاريعي', ic: 'folder' },
      { id: 'home', ar: 'الرئيسية', ic: 'home' }
    ],
    templates: [
      { id: 'profile', ar: 'حسابي', ic: 'user' },
      { id: 'elements', ar: 'العناصر', ic: 'grid' },
      { fab: true },
      { id: 'templates', ar: 'القوالب', ic: 'layers' },
      { id: 'home', ar: 'الرئيسية', ic: 'home' }
    ],
    editor: [
      { id: 'profile', ar: 'حسابي', ic: 'user' },
      { id: 'templates', ar: 'القوالب', ic: 'layers' },
      { fab: true },
      { id: 'projects', ar: 'مشاريعي', ic: 'folder' },
      { id: 'home', ar: 'الرئيسية', ic: 'home' }
    ]
  };
  function tabsFor(route) { return TABSETS[route] || TABSETS.home; }
  function renderTabbar() {
    var set = tabsFor(S.route), html = '';
    set.forEach(function (t) {
      if (t.fab) {
        html += '<button class="tab-fab has-glow" data-act="create" aria-label="مشروع جديد">' + ico('plus') + '</button>';
        return;
      }
      var active = (S.route === t.id) || (t.id === 'elements' && S.route === 'templates' && S.chip === 'elements');
      html += '<button class="tab ' + (active ? 'active' : '') + '" data-nav="' + t.id + '">' + ico(t.ic) + '<span>' + t.ar + '</span></button>';
    });
    tabbar.innerHTML = html;
    tabbar.hidden = false;
  }

  /* ------------------------------- HOME ---------------------------------- */
  function viewHome() {
    var short = [
      { nav: 'projects', ic: 'projects', ar: 'المشاريع' },
      { nav: 'templates', ic: 'templates', ar: 'قوالب جاهزة' },
      { nav: 'templates', ic: 'motion', ar: 'موشن جرافيك' },
      { nav: 'editor', ic: 'trim', ar: 'مونتاج فيديو' }
    ];
    var q = [
      { tool: 'text', ic: 'text', ar: 'إضافة نصوص', en: 'TEXT & TITLES' },
      { tool: 'cut', ic: 'trim', ar: 'قص وتعديل', en: 'TRIM & EDIT' },
      { tool: 'audio', ic: 'audio', ar: 'صوتيات', en: 'AUDIO & MUSIC' },
      { tool: 'filters', ic: 'colors', ar: 'ألوان وتأثيرات', en: 'COLORS & FX' }
    ];
    var html = '';
    html += '<div class="hello"><h1>مرحبًا بك <span class="wave">' + ico('sparkles') + '</span></h1><p>جاهز تصنع فيديو احترافي اليوم؟</p></div>';

    html += '<div class="hero">'
      + '<div class="hero-body">'
      + '<h2>مشروع جديد</h2><p>ابدأ إبداعك الآن</p>'
      + '<button class="btn btn-white" data-act="create">' + ico('plus') + '<span>إنشاء مشروع</span>' + ico('plus') + '</button>'
      + '</div><div class="hero-dots"><i></i><i></i><i></i></div></div>';

    html += '<div class="shortcuts">' + short.map(function (s) {
      return '<button class="shortcut" data-nav="' + s.nav + '"><span class="orb-btn">' + gicon(s.ic, 'flat') + '</span><span>' + s.ar + '</span></button>';
    }).join('') + '</div>';

    html += secHead('أدوات سريعة', 'الأدوات');
    html += '<div class="qtools">' + q.map(function (t) {
      return '<button class="qtool" data-act="quick-tool" data-tool="' + t.tool + '">'
        + gicon(t.ic)
        + '<span class="qtool-txt"><b>' + t.ar + '</b><small>' + t.en + '</small></span>'
        + '<span class="chev">' + ico('chevronDown') + '</span></button>';
    }).join('') + '</div>';

    html += secHead('قوالب مميزة', 'كل القوالب', 'templates');
    html += '<div class="thumbs">' + D.featured.map(function (t) {
      return thumbCard(t, true);
    }).join('') + '</div>';

    html += '<div class="stat-row">'
      + '<div class="stat"><b>128</b><small>قالب جاهز</small></div>'
      + '<div class="stat"><b>24</b><small>أدوات احترافية</small></div>'
      + '<div class="stat"><b>4K</b><small>أقصى جودة</small></div></div>';
    return html;
  }

  function secHead(title, link, nav) {
    return '<div class="sec-head"><div class="sec-title-wrap end"><div class="sec-title">' + title + '</div><div class="bar"></div></div>'
      + '<button class="sec-link" data-nav="' + (nav || 'templates') + '">' + (link || 'عرض الكل') + ' ' + ico('chevronLeft') + '</button></div>';
  }

  function thumbCard(t, withViews) {
    var favorited = S.fav.indexOf(t.id) > -1;
    var hue = t.hue ? 'filter:hue-rotate(' + t.hue + 'deg)' : '';
    return '<button class="thumb" data-act="open-template" data-id="' + t.id + '">'
      + '<div class="thumb-img"><img src="' + t.img + '" alt="" style="' + hue + '">'
      + '<span class="play-mini">' + ico('play') + '</span>'
      + '<span class="fav ' + (favorited ? 'on' : '') + '" data-act="fav" data-id="' + t.id + '">' + ico('heart') + '</span></div>'
      + '<div class="thumb-body"><b>' + t.ar + '</b><small>' + t.en + '</small>'
      + (withViews ? '' : '') + '</div></button>';
  }

  /* ---------------------------- TEMPLATES -------------------------------- */
  function viewTemplates() {
    var html = '';
    html += '<div class="tpl-top"><div class="tpl-head"><h1>القوالب والعناصر<span class="l2">والنصوص المتحركة</span></h1>'
      + '<p>صمّم فيديوهات احترافية بسهولة وإبداع</p></div>'
      + '<span class="pill pro">' + ico('crown') + 'ترقية PRO</span></div>';

    html += '<div class="search-row">'
      + '<div class="search">' + ico('search') + '<input id="searchInput" type="search" placeholder="ابحث عن قالب، عنصر، نص..." value="' + esc(S.query) + '"></div>'
      + '<button class="filter-btn" data-act="filter-sheet" aria-label="تصفية">' + ico('filterSliders') + '</button></div>';

    html += '<div class="chips">' + D.chips.map(function (c) {
      return '<button class="chip ' + (S.chip === c.id ? 'active' : '') + '" data-act="chip" data-c="' + c.id + '">' + ico(c.ic) + c.ar + '</button>';
    }).join('') + '</div>';

    if (S.chip === 'all' || S.chip === 'templates') {
      html += secHead('قوالب جاهزة', 'عرض الكل');
      html += '<div class="thumbs">' + D.ready.map(function (t) {
        var hue = t.hue ? 'filter:hue-rotate(' + t.hue + 'deg)' : '';
        return '<button class="thumb" data-act="open-template" data-id="' + t.id + '">'
          + '<div class="thumb-img"><img src="' + t.img + '" alt="" style="' + hue + '">'
          + '<span class="play-mini">' + ico('play') + '</span>'
          + '<span class="fav ' + (S.fav.indexOf(t.id) > -1 ? 'on' : '') + '" data-act="fav" data-id="' + t.id + '">' + ico('heart') + '</span>'
          + (t.quote ? '<span class="quote-strip">' + esc(t.quote) + '</span>' : '')
          + '</div>'
          + '<div class="thumb-body"><b>' + t.ar + '</b><small>' + t.en + '</small>'
          + '<span class="meta">' + ico('eye') + t.views + ico('heart') + '</span></div></button>';
      }).join('') + '</div>';
    }

    if (S.chip === 'all' || S.chip === 'elements') {
      html += secHead('العناصر', 'عرض الكل', 'elements');
      html += '<div class="elrow">' + D.elements.map(function (e) {
        return '<button class="el" data-act="open-element" data-n="' + e.ar + '">' + gicon(e.key) + '<span>' + e.ar + '</span></button>';
      }).join('') + '</div>';
    }

    if (S.chip === 'all' || S.chip === 'texts' || S.chip === 'backgrounds' || S.chip === 'transitions') {
      html += secHead('نصوص متحركة', 'عرض الكل');
      html += '<div class="motion-grid">' + D.motion.map(function (m) {
        return '<button class="mo-card" data-act="open-motion" data-n="' + m.ar + '">'
          + '<span class="mo-art art-' + m.art + '"></span>'
          + '<span class="mo-txt">' + m.ar + '<small>' + m.en + '</small></span>'
          + '<span class="mo-label"><span>' + m.label + '</span><span class="pl">' + ico('play') + '</span></span></button>';
      }).join('') + '</div>';
    }

    html += '<div class="cta"><span class="cta-art"><img src="media/tpl-intro.jpg" alt=""><span class="pl">' + ico('play') + '</span></span>'
      + '<div class="cta-body"><b>أنشئ مشروعك الأول الآن</b><small>ابدأ من الصفر أو من قالب جاهز</small></div>'
      + '<button class="btn btn-primary" data-act="create">' + ico('sparkles') + '<span>ابدأ الآن</span>' + ico('chevronLeft') + '</button></div>';
    return html;
  }

  /* ----------------------------- PROJECTS -------------------------------- */
  function viewProjects() {
    var h = '<div class="hello"><h1>مشاريعي</h1><p>' + S.projects.length + ' مشروع محفوظ على جهازك</p></div>';
    h += '<button class="btn btn-primary btn-block" data-act="create">' + ico('plus') + '<span>مشروع جديد</span></button>';
    h += '<div class="stat-row">'
      + '<div class="stat"><b>' + S.projects.length + '</b><small>مشاريع</small></div>'
      + '<div class="stat"><b>4K</b><small>أعلى جودة</small></div>'
      + '<div class="stat"><b>68%</b><small>آخر تصدير</small></div></div>';
    h += '<div class="proj-grid">' + S.projects.map(function (p) {
      return '<button class="proj" data-act="open-project" data-id="' + p.id + '">'
        + '<span class="pimg"><img src="' + p.img + '" alt=""><span class="pd">' + shortTc(p.dur) + ' • ' + p.ratio + '</span></span>'
        + '<span class="pbody"><b>' + esc(p.name) + '</b><small>' + p.date + '</small></span></button>';
    }).join('') + '</div>';
    return h;
  }

  /* ------------------------------ EDITOR --------------------------------- */
  var TOOLS = [
    { id: 'cut', ar: 'قص', ic: 'scissors' },
    { id: 'text', ar: 'نص', ic: 'text' },
    { id: 'overlay', ar: 'تراكب', ic: 'overlay' },
    { id: 'effects', ar: 'تأثيرات', ic: 'effects' },
    { id: 'filters', ar: 'فلاتر', ic: 'filters' },
    { id: 'audio', ar: 'صوت', ic: 'audio' },
    { id: 'speed', ar: 'سرعة', ic: 'speed' },
    { id: 'adjust', ar: 'ضبط', ic: 'adjust' }
  ];

  function previewFilter() {
    var f = D.filters.filter(function (x) { return x.id === S.project.filter; })[0] || D.filters[0];
    var a = S.project.adj;
    var base = 'brightness(' + a.b + '%) contrast(' + a.c + '%) saturate(' + a.s + '%)';
    return (f.css === 'none' ? base : base + ' ' + f.css);
  }
  function activeClip() {
    var p = S.project;
    for (var i = 0; i < p.clips.length; i++) {
      var c = p.clips[i];
      if (p.current >= c.start && p.current < c.start + c.dur) return c;
    }
    return p.clips[p.clips.length - 1];
  }

  function editorHTML() {
    var p = S.project;
    var hud = '';
    hud += '<div class="ed-head">'
      + '<button class="icon-btn" data-act="project-menu" aria-label="خيارات المشروع" style="width:30px;height:34px;border-radius:12px">' + ico('dots') + '</button>'
      + '<button class="ed-export" data-nav="export">' + ico('shareUp') + '<span>تصدير</span></button>'
      + '<div class="spacer"></div>'
      + '<div class="ed-title"><b><i></i>' + esc(p.name) + ' ' + ico('chevronDown') + '</b><small id="edTime" class="ltr">' + tc(p.current) + '</small></div>'
      + logo('sm')
      + '<button class="icon-btn" data-nav="home" aria-label="رجوع">' + ico('chevronLeft') + '</button>'
      + '</div>';

    hud += '<div class="preview-wrap"><div class="preview" id="preview">'
      + '<img id="pvImg" src="' + (activeClip() || {}).img + '" alt="" style="filter:' + previewFilter() + ';' + (activeClip().hue ? 'filter:' + previewFilter() + ' hue-rotate(' + activeClip().hue + 'deg)' : '') + '">'
      + '<div class="veil"></div>'
      + '<span class="badge start">' + ico('film') + '<span>معاينة</span></span>'
      + '<span class="badge end"><i></i>1080p</span>'
      + '<button class="big-play" id="bigPlay" data-act="play-toggle" aria-label="تشغيل">' + ico('play') + '</button>'
      + '<div class="overlay-text" id="ovText" style="display:' + (p.title ? 'block' : 'none') + '">' + esc(p.title) + '<small>' + esc(p.subtitle) + '</small></div>'
      + '<span class="tc ltr" id="pvTc">' + tc(p.current) + ' / ' + tc(p.dur) + '</span>'
      + '<div class="pv-acts"><button class="icon-btn" data-act="expand" aria-label="ملء الشاشة">' + ico('expand') + '</button>'
      + '<button class="icon-btn" data-act="open-tool" data-tool="adjust" aria-label="إعدادات">' + ico('settings') + '</button></div>'
      + '<div class="prog-line"><i id="pvProg" style="width:' + (p.current / p.dur * 100) + '%"></i></div>'
      + '</div></div>';

    hud += '<div class="transport">'
      + '<button class="tr ' + (p.undo.length ? '' : 'dim') + '" data-act="undo" aria-label="تراجع">' + ico('undo') + '</button>'
      + '<button class="tr ' + (p.redo.length ? '' : 'dim') + '" data-act="redo" aria-label="إعادة">' + ico('redo') + '</button>'
      + '<button class="tr" data-act="to-start" aria-label="البداية">' + ico('skipBack') + '</button>'
      + '<button class="tr-play" data-act="play-toggle" aria-label="تشغيل/إيقاف" id="playBtn">' + ico(p.playing ? 'pause' : 'play') + '</button>'
      + '<button class="tr" data-act="to-end" aria-label="النهاية">' + ico('skipFwd') + '</button>'
      + '<button class="tr" data-act="split" aria-label="قص">' + ico('scissors') + '</button>'
      + '<button class="tr" data-act="del-clip" aria-label="حذف">' + ico('trash') + '</button>'
      + '</div>';

    hud += '<div class="toolrail">' + TOOLS.map(function (t) {
      return '<button class="tool ' + (p.tool === t.id ? 'active' : '') + '" data-act="open-tool" data-tool="' + t.id + '">'
        + '<i>' + ico(t.ic) + '</i><span>' + t.ar + '</span></button>';
    }).join('') + '</div>';

    hud += '<div id="tpanel">' + (p.tool !== 'cut' || p.panel ? panelHTML(p.tool) : '') + '</div>';

    hud += timelineHTML();

    hud += '<div class="tl-zoom">'
      + '<button class="zbtn" data-act="zoom" data-d="-1" aria-label="تصغير">' + ico('minus') + '</button>'
      + '<input type="range" id="zoomRange" min="60" max="260" value="' + Math.round(p.zoom * 100) + '">'
      + '<button class="zbtn" data-act="zoom" data-d="1" aria-label="تكبير">' + ico('plus') + '</button>'
      + '<span class="mini-clip"><img src="' + activeClip().img + '" alt=""></span>'
      + '<button class="zbtn" data-act="del-clip" aria-label="حذف">' + ico('trash') + '</button>'
      + '</div>';

    return '<div class="editor">' + hud + '</div>';
  }

  function pps() { return 14 * S.project.zoom; }

  function timelineHTML() {
    var p = S.project, w = 44 + p.dur * pps(), h = '';
    var ruler = '', t;
    for (t = 0; t <= p.dur; t += 1) {
      var long = t % 5 === 0;
      ruler += '<i class="' + (long ? 'long' : '') + '" style="left:' + (t * pps()) + 'px"></i>';
      if (long) ruler += '<span style="left:' + (t * pps() + (t === 0 ? 12 : 0)) + 'px">' + shortTc(t) + '</span>';
    }
    var playX = 44 + p.current * pps();

    var lane = function (cls, clips) {
      return clips.map(function (c) {
        var sel = p.sel === c.id ? ' sel' : '';
        var hue = c.hue ? 'filter:hue-rotate(' + c.hue + 'deg)' : '';
        return '<div class="clip ' + cls + sel + '" data-act="sel-clip" data-id="' + c.id + '" style="left:' + (c.start * pps()) + 'px;width:' + Math.max(16, c.dur * pps() - 2) + 'px">'
          + (cls === 'video' ? '<img src="' + c.img + '" alt="" style="' + hue + '"><span class="cname">' + esc(c.name) + '</span>' : '')
          + '</div>';
      }).join('');
    };

    var wav = '';
    for (var i = 0; i < 46; i++) {
      var hh = 6 + Math.round(Math.abs(Math.sin(i * 1.7)) * 14);
      wav += '<i style="height:' + hh + 'px"></i>';
    }

    var clipVideo = lane('video', p.clips);
    var audioClip = '<div class="clip audio" data-act="sel-clip" data-id="a1" style="left:' + (p.audio.start * pps()) + 'px;width:' + (p.audio.dur * pps() - 2) + 'px">'
      + ico('music') + '<span class="wav">' + wav + '</span><span class="nm">' + esc(p.audio.name) + '</span></div>';
    var textClip = '<div class="clip text" data-act="sel-clip" data-id="t1" style="left:' + (p.clipsText.start * pps()) + 'px;width:' + (p.clipsText.dur * pps()) + 'px">'
      + '<span class="tt">T</span><span>' + esc(p.title || 'نص العنوان') + '</span></div>';
    var fxClip = '<div class="clip fx" data-act="sel-clip" data-id="f1" style="left:' + (p.clipsFx.start * pps()) + 'px;width:' + (p.clipsFx.dur * pps()) + 'px">'
      + ico('sparkles') + '<span>' + esc(p.effect) + '</span></div>';

    h += '<div class="tl"><div class="tl-top"><div class="tt">'
      + '<span class="ic">' + ico('dots') + '</span></div>'
      + '<div class="tt"><span class="ic">' + ico('eye') + '</span><span class="ic">' + ico('adjust') + '</span></div></div>'
      + '<div class="tl-scroll" id="tlScroll"><div class="tl-inner" id="tlInner" style="width:' + w + 'px">'
      + '<div class="tl-head"><div class="rl"></div><div class="tl-ruler" style="width:' + (p.dur * pps()) + 'px">' + ruler + '</div></div>'
      + '<div class="track"><div class="track-side v1">' + ico('lock') + '<b>V1</b></div><div class="track-lane">' + clipVideo + '</div></div>'
      + '<div class="track"><div class="track-side a1">' + ico('music') + '<b>A1</b></div><div class="track-lane">' + audioClip + '</div></div>'
      + '<div class="track"><div class="track-side t1"><b>T1</b></div><div class="track-lane">' + textClip + '</div></div>'
      + '<div class="track"><div class="track-side fx">' + ico('sparkles') + '<b>FX</b></div><div class="track-lane">' + fxClip + '</div></div>'
      + '<div class="playhead" id="playhead" style="left:' + playX + 'px"></div>'
      + '<div class="tl-now" id="tlNow" style="left:' + playX + 'px">' + pad(Math.floor(p.current / 60) % 60) + ':' + pad(Math.floor(p.current) % 60) + ':' + pad(Math.floor((p.current % 1) * 24)) + '</div>'
      + '</div></div></div>';
    return h;
  }

  function panelHTML(tool) {
    var p = S.project, h = '';
    if (tool === 'cut') {
      h = '<div class="row"><span class="opts">'
        + '<button class="opt" data-act="split">' + 'قص عند المؤشر' + '</button>'
        + '<button class="opt" data-act="del-clip">حذف المقطع</button>'
        + '<button class="opt" data-act="dup-clip">تكرار</button>'
        + '<button class="opt" data-act="undo">تراجع</button></span></div>';
    } else if (tool === 'text') {
      h = '<div class="row"><label>النص</label><input class="mini-input" data-input="title" value="' + esc(p.title) + '"></div>'
        + '<div class="row"><label>السطر الثاني</label><input class="mini-input" data-input="subtitle" value="' + esc(p.subtitle) + '"></div>'
        + '<div class="row"><label>أسلوب</label><span class="opts">'
        + ['عريض', 'مضيء', 'ظل', 'نيون'].map(function (s) { return '<button class="opt" data-act="text-style" data-v="' + s + '">' + s + '</button>'; }).join('')
        + '</span></div>';
    } else if (tool === 'overlay') {
      h = '<div class="row"><label>الشفافية</label><input type="range" data-range="adj.s" min="40" max="160" value="' + p.adj.s + '"><span class="val">' + p.adj.s + '%</span></div>'
        + '<div class="row"><label>الطبقة</label><span class="opts">'
        + ['شاشة', 'تراكب', 'تفتيح'].map(function (s) { return '<button class="opt" data-act="toast" data-v="طبقة ' + s + '">' + s + '</button>'; }).join('')
        + '</span></div>';
    } else if (tool === 'effects') {
      h = '<div class="row"><span class="opts">' + D.effects.map(function (e) {
        return '<button class="opt ' + (p.effect === e ? 'on' : '') + '" data-act="set-effect" data-v="' + e + '">' + e + '</button>';
      }).join('') + '</span></div>';
    } else if (tool === 'filters') {
      h = '<div class="row"><span class="opts">' + D.filters.map(function (f) {
        return '<button class="opt ' + (p.filter === f.id ? 'on' : '') + '" data-act="set-filter" data-v="' + f.id + '">' + f.ar + '</button>';
      }).join('') + '</span></div>';
    } else if (tool === 'audio') {
      h = '<div class="row"><label>مستوى الصوت</label><input type="range" data-range="volume" min="0" max="100" value="' + p.volume + '"><span class="val">' + p.volume + '%</span></div>'
        + '<div class="row"><span class="opts">' + D.audioTracks.map(function (t) {
          return '<button class="opt" data-act="toast" data-v="تمت إضافة ' + t + '">' + t + '</button>';
        }).join('') + '</span></div>';
    } else if (tool === 'speed') {
      h = '<div class="row"><span class="opts">' + D.speeds.map(function (s) {
        return '<button class="opt ' + (p.speed === s.v ? 'on' : '') + '" data-act="set-speed" data-v="' + s.v + '">' + s.ar + '</button>';
      }).join('') + '</span></div>'
        + '<div class="row"><label>الانتقال</label><span class="opts">' + D.transitions.map(function (t) {
          return '<button class="opt ' + (p.transition === t ? 'on' : '') + '" data-act="set-transition" data-v="' + t + '">' + t + '</button>';
        }).join('') + '</span></div>';
    } else if (tool === 'adjust') {
      h = '<div class="row"><label>السطوع</label><input type="range" data-range="adj.b" min="50" max="160" value="' + p.adj.b + '"><span class="val">' + p.adj.b + '%</span></div>'
        + '<div class="row"><label>التباين</label><input type="range" data-range="adj.c" min="50" max="160" value="' + p.adj.c + '"><span class="val">' + p.adj.c + '%</span></div>'
        + '<div class="row"><label>التشبع</label><input type="range" data-range="adj.s" min="0" max="180" value="' + p.adj.s + '"><span class="val">' + p.adj.s + '%</span></div>';
    }
    return '<div class="tpanel">' + h + '</div>';
  }

  /* ------------------------------ EXPORT --------------------------------- */
  function exportHTML() {
    var p = S.project, e = S.exp;
    var quality = [
      { id: 'ultra', ar: 'فائقة', sub: '4K', note: '2160p' },
      { id: 'high', ar: 'عالية', sub: '1080p', note: 'الأكثر استخداماً' },
      { id: 'medium', ar: 'متوسطة', sub: '720p', note: 'حجم أصغر' }
    ];
    var h = '';
    h += '<div class="exp-card"><div class="shot">'
      + '<img src="media/preview-city.jpg" alt="">'
      + '<div class="veil"></div>'
      + '<span class="big-play" data-act="toast" data-v="معاينة المشروع">' + ico('play') + '</span>'
      + '<span class="dur ltr">00:32</span>'
      + '<span class="res ltr">1080 × 1920</span>'
      + '<span class="exp-file">' + ico('film') + 'Project_Final_v2.mp4</span>'
      + '</div>'
      + '<div class="exp-stats">'
      + '<div><small>الحجم التقديري</small><b>' + ico('layers') + '<span dir="ltr">≈ 48.6 MB</span></b></div>'
      + '<div><small>المدة</small><b><span dir="ltr">00:32</span></b></div>'
      + '<div><small>الإطارات</small><b><span dir="ltr">960 F</span></b></div>'
      + '</div></div>';

    h += '<div class="exp-sec">' + ico('sparkles') + 'جودة التصدير</div>';
    h += '<div class="q-grid">' + quality.map(function (q) {
      var on = e.quality === q.id;
      return '<button class="q ' + (on ? 'on' : '') + '" data-act="set-quality" data-v="' + q.id + '">'
        + '<b>' + (on ? '<span class="check">' + ico('check') + '</span>' : '') + '<span>' + q.ar + '</span></b>'
        + '<span>' + q.sub + '</span><small>' + q.note + '</small></button>';
    }).join('') + '</div>';

    h += '<div class="exp-sec">تنسيق الملف</div>';
    h += '<div class="opts3">' + [
      { id: 'gif', ar: 'GIF', ic: 'grid' }, { id: 'mov', ar: 'MOV', ic: 'film' }, { id: 'mp4', ar: 'MP4', ic: 'film' }
    ].map(function (f) {
      return '<button class="opt3 ' + (e.format === f.id ? 'on blue' : '') + '" data-act="set-format" data-v="' + f.id + '">' + ico(f.ic) + f.ar + '</button>';
    }).join('') + '</div>';

    h += '<div class="exp-sec">معدل الإطارات</div>';
    h += '<div class="opts3">' + [60, 30, 24].map(function (f) {
      return '<button class="opt3 ' + (e.fps === f ? 'on' : '') + '" data-act="set-fps" data-v="' + f + '"><span class="ltr">' + f + ' FPS</span></button>';
    }).join('') + '</div>';

    h += '<div class="exp-sec">الدقة</div>';
    h += '<div class="res-row">'
      + '<button class="opt3 ' + (e.res === '720x1280' ? 'on' : '') + '" data-act="set-res" data-v="720x1280"><span class="ltr">720 × 1280</span></button>'
      + '<button class="opt3 ' + (e.res === '1080x1920' ? 'on' : '') + '" data-act="set-res" data-v="1080x1920"><span class="ltr">1080 × 1920</span></button>'
      + '<span class="opt-ratio"><span class="ltr">9:16</span> ' + ico('expand') + '</span></div>';

    h += '<div style="margin-top:14px">'
      + toggleRow('hw', 'تسريع الأجهزة', 'أسرع في التصدير', e.hw)
      + toggleRow('fast', 'معاينة سريعة', 'إنشاء معاينة منخفضة الدقة', e.fast)
      + '</div>';

    h += '<div class="prog-card" id="progCard">' + progInner() + '</div>';
    h += '<div class="exp-actions">'
      + '<button class="btn btn-primary btn-block" data-act="export-now">' + (e.done ? 'حفظ في المعرض' : 'تصدير الآن') + ' ' + ico('shareUp')
      + '<small style="font-size:8px;letter-spacing:3px;opacity:.8;font-weight:700">EXPORT NOW</small></button>'
      + '<button class="btn btn-ghost" data-act="cancel-export">إلغاء</button></div>';
    return h;
  }

  function progInner() {
    var e = S.exp;
    var circ = 2 * Math.PI * 30;
    var ring = function (pct) {
      return '<div class="ring"><svg viewBox="0 0 72 72" aria-hidden="true">'
        + '<defs><linearGradient id="ringGrad" gradientUnits="userSpaceOnUse" x1="6" y1="6" x2="66" y2="66">'
        + '<stop offset="0" stop-color="#22d3ee"/><stop offset="0.6" stop-color="#38bdf8"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient></defs>'
        + '<circle class="trk" cx="36" cy="36" r="30"/>'
        + '<circle class="bar" cx="36" cy="36" r="30" stroke-dasharray="' + circ.toFixed(1) + '" stroke-dashoffset="' + (circ * (1 - pct / 100)).toFixed(1) + '"/>'
        + '</svg><b>' + Math.round(pct) + '%</b></div>';
    };
    if (e.done) {
      return ring(100)
        + '<div class="prog-body"><b>تم التصدير بنجاح</b><small>Project_Final_v2.mp4 • جاهز للمشاركة</small>'
        + '<div class="prog-bar"><i style="width:100%"></i></div>'
        + '<div class="prog-meta"><span>' + ico('check') + 'H.264</span><span>' + ico('clock') + '00:32</span><span>' + ico('layers') + '48.6 MB</span></div></div>';
    }
    var left = Math.max(0, Math.ceil((100 - e.pct) / 9));
    return ring(e.pct)
      + '<div class="prog-body"><b>جارٍ التصدير...</b><small>Exporting your video</small>'
      + '<div class="prog-bar"><i style="width:' + e.pct + '%"></i></div>'
      + '<div class="prog-meta"><span>' + ico('clock') + 'الوقت المتبقي 00:' + pad(left) + '</span>'
      + '<span>' + ico('speed') + e.speed + ' MB/s</span><span>' + ico('film') + 'H.264</span></div></div>';
  }

  function toggleRow(key, title, sub, on) {
    return '<div class="toggle-row"><div class="txt"><b>' + title + '</b><small>' + sub + '</small></div>'
      + '<button class="switch ' + (on ? 'on' : '') + '" data-act="toggle" data-k="' + key + '" aria-label="' + title + '"></button></div>';
  }

  /* ------------------------------ SETTINGS ------------------------------- */
  function viewSettings() {
    var s = S.settings;
    var h = '<div class="hello"><h1>الإعدادات</h1><p>خصّص تجربتك في موشن PRO</p></div>';
    h += '<div class="settings-list">';
    h += settingItem('settings', 'إعدادات التصدير', 'الجودة، التنسيق، الإطارات', 'export');
    h += settingItem('colors', 'المظهر', 'الوضع الداكن النيون', '');
    h += settingItem('favorites', 'المفضلة', '\u200F' + S.fav.length + ' عنصر', 'favorites');
    h += settingItem('help', 'المساعدة والدعم', 'أسئلة شائعة وتواصل', 'help');
    h += settingItem('text', 'دليل الأيقونات', '24 أيقونة التطبيق', 'icons');
    h += settingItem('profile', 'حسابي', 'الملف الشخصي والاشتراك', 'profile');
    h += '</div>';
    var isNative = document.documentElement.classList.contains('native');
    h += isNative
      ? '<div class="setting" style="margin-top:12px">' + gicon('export')
        + '<span class="tx"><b>أنت تستخدم تطبيق أندرويد</b><small>الإصدار 2.0.0 • يعمل أوفلاين</small></span>'
        + ico('check', 'chev') + '</div>'
      : '<a class="setting" href="download/motion-pro.apk" download style="margin-top:12px;text-decoration:none">' + gicon('export')
        + '<span class="tx"><b>تحميل تطبيق أندرويد (APK)</b><small>ملف موقّع • يعمل بدون إنترنت</small></span>'
        + ico('download', 'chev') + '</a>';
    h += '<div class="exp-sec">التفضيلات</div>';
    h += '<div style="margin-top:0">'
      + toggleRowCol('autosave', 'حفظ تلقائي', 'يُحفظ المشروع أثناء التعديل')
      + toggleRowCol('hw', 'تسريع الأجهزة', 'استخدام GPU في التصدير')
      + toggleRowCol('previewQ', 'معاينة عالية الجودة', 'أداء أفضل عند الإيقاف')
      + '</div>';
    h += '<p style="text-align:center;color:#6c719b;font-size:10.5px;font-weight:600;margin:18px 0 6px">موشن PRO MOTION • الإصدار ' + D.version + '</p>';
    return h;
  }
  function settingItem(ic, title, sub, nav) {
    return '<button class="setting" data-nav="' + nav + '">' + gicon(ic) + '<span class="tx"><b>' + title + '</b><small>' + sub + '</small></span>' + ico('chevronLeft', 'chev') + '</button>';
  }
  function toggleRowCol(key, title, sub) {
    return '<div class="toggle-row"><div class="txt"><b>' + title + '</b><small>' + sub + '</small></div>'
      + '<button class="switch ' + (S.settings[key] ? 'on' : '') + '" data-act="toggle-setting" data-k="' + key + '"></button></div>';
  }

  /* ------------------------------- PROFILE ------------------------------- */
  function viewProfile() {
    var h = '<div style="display:flex;flex-direction:column;align-items:center;gap:10px;padding:8px 0 4px">'
      + '<div style="width:96px;height:96px;border-radius:50%;overflow:hidden;border:2px solid rgba(139,92,246,.6);box-shadow:0 0 32px rgba(124,58,237,.5)">'
      + '<img src="media/tpl-info.jpg" alt="" style="width:100%;height:100%;object-fit:cover"></div>'
      + '<h1 style="font-size:20px;font-weight:900">مستخدم موشن</h1>'
      + '<span class="pill pro">' + ico('crown') + 'عضوية PRO نشطة</span></div>';
    h += '<div class="stat-row">'
      + '<div class="stat"><b>' + S.projects.length + '</b><small>مشاريع</small></div>'
      + '<div class="stat"><b>' + S.fav.length + '</b><small>مفضلة</small></div>'
      + '<div class="stat"><b>12</b><small>تصدير</small></div></div>';
    h += '<div class="cta" style="margin-top:14px"><span class="cta-art"><img src="media/tpl-intro.jpg" alt=""><span class="pl">' + ico('play') + '</span></span>'
      + '<div class="cta-body"><b>ترقية إلى PRO Max</b><small>4K + مكتبة كاملة بدون علامة مائية</small></div>'
      + '<button class="btn btn-primary" data-act="toast" data-v="تم تفعيل PRO Max">ترقية</button></div>';
    h += '<div class="settings-list" style="margin-top:14px">'
      + settingItem('favorites', 'المفضلة', '\u200F' + S.fav.length + ' عنصر', 'favorites')
      + settingItem('projects', 'مشاريعي', '\u200F' + S.projects.length + ' مشروع', 'projects')
      + settingItem('settings', 'الإعدادات', 'تفضيلات التطبيق', 'settings')
      + settingItem('icons', 'دليل الأيقونات', 'شيت الأيقونات الكامل', 'icons')
      + settingItem('help', 'المساعدة', 'أسئلة وتواصل', 'help')
      + '</div>';
    return h;
  }

  /* -------------------------------- ICONS -------------------------------- */
  function viewIcons() {
    var h = '<div class="icons-page"><div class="icons-hero">'
      + '<div class="brand" style="justify-content:center;margin-bottom:10px">' + logo()
      + '<div class="brand-txt"><span class="brand-name">موشن <em>PRO</em></span><span class="brand-sub">MOTION</span></div></div>'
      + '<h2>مجموعة الأيقونات</h2><p>ايقونات المونتاج والموشن جرافيك</p><div class="en">APP ICON SET</div></div>';
    h += '<div class="icons-grid">' + D.iconSet.map(function (ic) {
      return '<div class="icon-cell">' + gicon(ic.key) + '<b>' + ic.ar + '</b><small>' + ic.en + '</small></div>';
    }).join('') + '</div></div>';
    return h;
  }

  /* ------------------------------ FAVORITES ------------------------------ */
  function viewFavorites() {
    var all = D.featured.concat(D.ready);
    var favs = all.filter(function (t) { return S.fav.indexOf(t.id) > -1; });
    var h = '<div class="hello"><h1>المفضلة</h1><p>' + favs.length + ' عنصر محفوظ</p></div>';
    if (!favs.length) {
      h += '<div class="empty">' + ico('heart') + '<div>لا يوجد عناصر في المفضلة بعد</div></div>';
    } else {
      h += '<div class="thumbs" style="flex-wrap:wrap">' + favs.map(function (t) {
        var hue = t.hue ? 'filter:hue-rotate(' + t.hue + 'deg)' : '';
        return '<div class="thumb" style="flex:0 0 47%"><div class="thumb-img"><img src="' + t.img + '" alt="" style="' + hue + '">'
          + '<span class="play-mini" data-act="open-template" data-id="' + t.id + '">' + ico('play') + '</span>'
          + '<span class="fav on" data-act="fav" data-id="' + t.id + '">' + ico('heart') + '</span></div>'
          + '<div class="thumb-body"><b>' + t.ar + '</b><small>' + t.en + '</small></div></div>';
      }).join('') + '</div>';
    }
    return h;
  }

  /* -------------------------------- HELP --------------------------------- */
  function viewHelp() {
    var faq = [
      ['إزاي أعمل مشروع جديد؟', 'اضغط زر + في شريط التنقل السفلي واختر مقاس المشروع، ثم ابدأ بإضافة المقاطع من المحرر.'],
      ['إزاي أصدّر الفيديو؟', 'من المحرر اضغط "تصدير" أعلى الشاشة، اختر الجودة والتنسيق ثم اضغط "تصدير الآن".'],
      ['هل التطبيق يعمل بدون إنترنت؟', 'نعم، كل الأدوات والقوالب المدمجة تعمل أوفلاين بالكامل.'],
      ['إزاي أضيف نصوص متحركة؟', 'من شريط الأدوات اختر "نص" واكتب النص، ثم اختر النمط من النصوص المتحركة.']
    ];
    var h = '<div class="hello"><h1>المساعدة</h1><p>كل اللي تحتاجه لتبدأ</p></div>';
    h += '<div class="settings-list">' + faq.map(function (f) {
      return '<div class="setting" style="align-items:flex-start">' + gicon('help') + '<span class="tx"><b>' + f[0] + '</b><small style="line-height:1.8">' + f[1] + '</small></span></div>';
    }).join('') + '</div>';
    h += '<button class="btn btn-primary btn-block" style="margin-top:16px" data-act="toast" data-v="تم إرسال رسالتك للدعم">' + ico('shareUp') + 'تواصل مع الدعم</button>';
    return h;
  }

  /* ------------------------------- RENDER -------------------------------- */
  function render() {
    renderAppbar();
    view.className = 'view';
    var html = '';

    if (S.route === 'editor') {
      view.classList.add('locked');
      html = editorHTML();
    } else if (S.route === 'export') {
      html = exportHTML();
    } else if (S.route === 'home') {
      html = viewHome();
    } else if (S.route === 'templates') {
      html = viewTemplates();
    } else if (S.route === 'projects') {
      html = viewProjects();
    } else if (S.route === 'settings') {
      html = viewSettings();
    } else if (S.route === 'profile') {
      html = viewProfile();
    } else if (S.route === 'icons') {
      html = viewIcons();
    } else if (S.route === 'favorites') {
      html = viewFavorites();
    } else if (S.route === 'help') {
      html = viewHelp();
    }
    view.innerHTML = html;
    renderTabbar();
    tabbar.hidden = (S.route === 'editor') ? false : false;
    view.scrollTop = 0;
    if (S.route === 'editor') afterEditorRender();
    if (S.route === 'export') {
      S.exp.running = false;
      clearInterval(S.exp.timer);
    }
  }

  function go(route) {
    if (route === 'elements') { S.route = 'templates'; S.chip = 'elements'; }
    else S.route = route;
    if (route === 'home' && S.project.playing) setPlaying(false);
    render();
  }

  /* ------------------------- EDITOR INTERACTION -------------------------- */
  var refs = {};
  function afterEditorRender() {
    refs.playhead = document.getElementById('playhead');
    refs.tlNow = document.getElementById('tlNow');
    refs.pvProg = document.getElementById('pvProg');
    refs.pvTc = document.getElementById('pvTc');
    refs.edTime = document.getElementById('edTime');
    refs.ovText = document.getElementById('ovText');
    refs.pvImg = document.getElementById('pvImg');
    refs.playBtn = document.getElementById('playBtn');
    refs.bigPlay = document.getElementById('bigPlay');
    refs.tlScroll = document.getElementById('tlScroll');
    refs.tlInner = document.getElementById('tlInner');
    updateTransportUI();
    if (refs.tlScroll) {
      var x = 44 + S.project.current * pps() - refs.tlScroll.clientWidth / 2;
      refs.tlScroll.scrollLeft = Math.max(0, x);
    }
  }

  function updateTransportUI() {
    var p = S.project;
    if (refs.playBtn) refs.playBtn.innerHTML = ico(p.playing ? 'pause' : 'play');
    if (refs.bigPlay) refs.bigPlay.classList.toggle('hide', p.playing);
  }

  function setPlaying(on) {
    S.project.playing = on;
    updateTransportUI();
    if (on) startTick(); else stopTick();
  }

  var tickTimer = null, lastTick = 0;
  function startTick() {
    if (tickTimer) return;
    lastTick = performance.now();
    tickTimer = setInterval(function () {
      var now = performance.now(), dt = (now - lastTick) / 1000;
      lastTick = now;
      var p = S.project;
      if (!p.playing) return;
      p.current += dt * p.speed;
      if (p.current >= p.dur) { p.current = p.dur; setPlaying(false); }
      paintPlayhead();
    }, 60);
  }
  function stopTick() { clearInterval(tickTimer); tickTimer = null; }

  function paintPlayhead() {
    var p = S.project;
    if (S.route !== 'editor' || !refs.playhead) return;
    var x = 44 + p.current * pps();
    refs.playhead.style.left = x + 'px';
    refs.tlNow.style.left = x + 'px';
    refs.tlNow.textContent = pad(Math.floor(p.current / 60) % 60) + ':' + pad(Math.floor(p.current) % 60) + ':' + pad(Math.floor((p.current % 1) * 24));
    if (refs.pvTc) refs.pvTc.textContent = tc(p.current) + ' / ' + tc(p.dur);
    if (refs.edTime) refs.edTime.textContent = tc(p.current);
    if (refs.pvProg) refs.pvProg.style.width = (p.current / p.dur * 100) + '%';
    var c = activeClip();
    if (refs.pvImg && c && refs.pvImg.dataset.img !== c.img) {
      refs.pvImg.dataset.img = c.img;
      refs.pvImg.src = c.img;
    }
    if (refs.pvImg) {
      refs.pvImg.style.filter = previewFilter() + (c && c.hue ? ' hue-rotate(' + c.hue + 'deg)' : '');
    }
  }

  function snapshot() {
    var p = S.project;
    p.undo.push(JSON.stringify(p.clips));
    if (p.undo.length > 30) p.undo.shift();
    p.redo.length = 0;
  }
  function refreshEditorStructure() {
    stopTick();
    render();
  }
  function splitClip() {
    var p = S.project;
    var idx = -1, i, c = null;
    for (i = 0; i < p.clips.length; i++) {
      c = p.clips[i];
      if (p.current >= c.start && p.current < c.start + c.dur) { idx = i; break; }
    }
    if (idx < 0 || !c) { toast('ضع المؤشر داخل مقطع في التايم لاين'); return; }
    var at = Math.min(Math.max(p.current, c.start + 0.4), c.start + c.dur - 0.4);
    if (c.dur < 1) { toast('المقطع قصير جداً للقص'); return; }
    snapshot();
    var first = Math.round((at - c.start) * 10) / 10;
    var a = Object.assign({}, c, { dur: first });
    var b = Object.assign({}, c, {
      id: c.id + '_b' + Date.now(),
      name: c.name.replace('.mp4', '_2.mp4'),
      start: c.start + first,
      dur: Math.round((c.dur - first) * 10) / 10
    });
    p.clips.splice(idx, 1, a, b);
    p.sel = b.id;
    toast('تم القص عند ' + tc(at, false));
    refreshEditorStructure();
  }
  function deleteClip() {
    var p = S.project;
    var i = p.clips.findIndex(function (c) { return c.id === p.sel; });
    if (i < 0) { toast('اختر مقطع من التايم لاين أولاً'); return; }
    if (p.clips.length < 2) { toast('لا يمكن حذف كل المقاطع'); return; }
    snapshot();
    var removed = p.clips.splice(i, 1)[0];
    p.clips.forEach(function (c) { });
    // إعادة ترتيب الزمن بعد الحذف
    var t = 0;
    p.clips.forEach(function (c) { c.start = Math.round(t * 10) / 10; t += c.dur; });
    p.sel = p.clips[Math.min(i, p.clips.length - 1)].id;
    toast('تم حذف ' + removed.name);
    refreshEditorStructure();
  }
  function duplicateClip() {
    var p = S.project;
    var i = p.clips.findIndex(function (c) { return c.id === p.sel; });
    if (i < 0) { toast('اختر مقطع أولاً'); return; }
    snapshot();
    var c = p.clips[i];
    var copy = Object.assign({}, c, { id: c.id + '_c' + Date.now(), name: c.name.replace('.mp4', '_copy.mp4') });
    p.clips.splice(i + 1, 0, copy);
    var t = 0;
    p.clips.forEach(function (cc) { cc.start = Math.round(t * 10) / 10; t += cc.dur; });
    p.sel = copy.id;
    toast('تم تكرار المقطع');
    refreshEditorStructure();
  }
  function undo() {
    var p = S.project;
    if (!p.undo.length) { toast('لا يوجد تعديل للتراجع عنه'); return; }
    p.redo.push(JSON.stringify(p.clips));
    p.clips = JSON.parse(p.undo.pop());
    toast('تم التراجع');
    refreshEditorStructure();
  }
  function redo() {
    var p = S.project;
    if (!p.redo.length) { toast('لا يوجد تعديل للإعادة'); return; }
    p.undo.push(JSON.stringify(p.clips));
    p.clips = JSON.parse(p.redo.pop());
    toast('تم الإعادة');
    refreshEditorStructure();
  }

  function refreshPanel() {
    var host = document.getElementById('tpanel');
    if (!host) return;
    host.innerHTML = panelHTML(S.project.tool);
    // تحديث الترانسبورت والتولبار
    document.querySelectorAll('.tool').forEach(function (b) {
      b.classList.toggle('active', b.dataset.tool === S.project.tool);
    });
    refreshPreview();
  }

  function refreshPreview() {
    var img = document.getElementById('pvImg');
    if (img) {
      var c = activeClip();
      img.style.filter = previewFilter() + (c && c.hue ? ' hue-rotate(' + c.hue + 'deg)' : '');
    }
    var ov = document.getElementById('ovText');
    if (ov) {
      ov.innerHTML = esc(S.project.title) + '<small>' + esc(S.project.subtitle) + '</small>';
      ov.style.display = S.project.title ? 'block' : 'none';
    }
  }

  /* ------------------------------ SHEETS UI ------------------------------ */
  function createSheet() {
    var ratios = [
      { id: '9:16', ar: '9:16', sub: 'ريلز / تيك توك' },
      { id: '16:9', ar: '16:9', sub: 'يوتيوب' },
      { id: '1:1', ar: '1:1', sub: 'مربع' },
      { id: '4:5', ar: '4:5', sub: 'إنستجرام' }
    ];
    var h = '<h3>مشروع جديد</h3><p class="sub">اختر مقاس المشروع وابدأ التعديل</p>';
    h += '<input class="mini-input" id="prjName" placeholder="اسم المشروع" value="مشروعي الجديد" style="margin-bottom:12px;padding:12px">';
    h += '<div class="create-grid">' + ratios.map(function (r) {
      return '<button class="create-opt ' + (S.sheetRatio === r.id ? 'on' : '') + '" data-act="pick-ratio" data-v="' + r.id + '">'
        + ico('film') + r.ar + '<small style="font-size:9px;color:#8f94bf">' + r.sub + '</small></button>';
    }).join('') + '</div>';
    h += '<div class="exp-sec" style="justify-content:flex-start">ابدأ من قالب</div>';
    h += '<div class="elrow">' + D.featured.slice(0, 3).map(function (t) {
      return '<button class="el" data-act="pick-template" data-id="' + t.id + '">'
        + '<span class="gicon" style="padding:0;overflow:hidden;border-radius:16px"><img src="' + t.img + '" alt="" style="width:100%;height:100%;object-fit:cover"></span>'
        + '<span>' + t.ar + '</span></button>';
    }).join('') + '</div>';
    h += '<button class="btn btn-primary btn-block" style="margin-top:16px" data-act="do-create">' + ico('plus') + 'إنشاء المشروع الآن</button>';
    h += '<button class="btn btn-ghost btn-block" style="margin-top:8px" data-act="close-sheet">إلغاء</button>';
    openSheet(h);
  }

  function notificationsSheet() {
    var items = [
      ['notifications', 'تم تصدير مشروعك بنجاح', 'Project_Final_v2.mp4 جاهز للمشاركة', 'قبل ٥ د'],
      ['sparkles', 'قالب جديد متاح لك', 'قالب "انترو نيون" أُضيف لمكتبتك', 'قبل ساعة'],
      ['crown', 'عرض PRO لهذا الأسبوع', 'خصم 40% على الترقية السنوية', 'اليوم'],
      ['help', 'نصيحة من موشن', 'استخدم طبقات النص لتحريك العناوين', 'أمس']
    ];
    var h = '<h3>الإشعارات</h3><p class="sub">آخر التحديثات على حسابك</p><div class="sheet-list">'
      + items.map(function (i) {
        return '<div class="sheet-item">' + gicon(i[0]) + '<span class="tx"><b>' + i[1] + '</b><small>' + i[2] + '</small></span>'
          + '<small style="color:#6f74a3;font-size:9.5px">' + i[3] + '</small></div>';
      }).join('') + '</div>'
      + '<button class="btn btn-ghost btn-block" style="margin-top:14px" data-act="close-sheet">إغلاق</button>';
    openSheet(h);
  }

  function projectMenu() {
    var h = '<h3>' + esc(S.project.name) + '</h3><p class="sub">خيارات المشروع</p><div class="sheet-list">'
      + '<button class="sheet-item" data-act="save-project">' + gicon('export') + '<span class="tx"><b>حفظ المشروع</b><small>حفظ التعديلات على الجهاز</small></span></button>'
      + '<button class="sheet-item" data-act="rename-project">' + gicon('text') + '<span class="tx"><b>تغيير الاسم</b><small>اسم المشروع الحالي</small></span></button>'
      + '<button class="sheet-item" data-nav="export">' + gicon('share') + '<span class="tx"><b>تصدير ومشاركة</b><small>MP4 / MOV / GIF</small></span></button>'
      + '<button class="sheet-item" data-nav="settings">' + gicon('settings') + '<span class="tx"><b>إعدادات التطبيق</b><small>الجودة والتصدير</small></span></button>'
      + '</div><button class="btn btn-ghost btn-block" style="margin-top:12px" data-act="close-sheet">إغلاق</button>';
    openSheet(h);
  }

  function filterSheet() {
    var h = '<h3>تصفية النتائج</h3><p class="sub">اختر نوع المحتوى</p><div class="create-grid">'
      + D.chips.map(function (c) {
        return '<button class="create-opt ' + (S.chip === c.id ? 'on' : '') + '" data-act="chip" data-c="' + c.id + '">' + ico(c.ic) + c.ar + '</button>';
      }).join('') + '</div><button class="btn btn-primary btn-block" style="margin-top:16px" data-act="close-sheet">تم</button>';
    openSheet(h);
  }

  /* ----------------------------- EXPORT LOGIC ---------------------------- */
  function startExport() {
    var e = S.exp;
    if (e.done) { saveProject(); return; }
    if (e.running) return;
    e.running = true; e.pct = 0;
    updateProg();
    clearInterval(e.timer);
    e.timer = setInterval(function () {
      e.pct = Math.min(100, e.pct + 1.2 + Math.random() * 2.4);
      e.speed = (7 + Math.random() * 4).toFixed(1);
      if (e.pct >= 100) {
        e.pct = 100; e.done = true; e.running = false;
        clearInterval(e.timer);
        updateProg();
        saveProject();
        toast('تم تصدير الفيديو بنجاح');
        return;
      }
      updateProg();
    }, 140);
  }
  function updateProg() {
    var card = document.getElementById('progCard');
    if (card) card.innerHTML = progInner();
    var btn = document.querySelector('[data-act="export-now"]');
    if (btn) {
      btn.innerHTML = (S.exp.done ? 'حفظ في المعرض' : 'تصدير الآن') + ' ' + ico('shareUp')
        + '<small style="font-size:8px;letter-spacing:3px;opacity:.8;font-weight:700">EXPORT NOW</small>';
    }
  }
  function saveProject() {
    var e = S.exp;
    var proj = {
      id: 'p' + Date.now(),
      name: 'Project_Final_v2',
      ratio: '9:16',
      dur: 32,
      img: 'media/preview-city.jpg',
      date: 'الآن'
    };
    var exists = S.projects.some(function (p) { return p.name === proj.name; });
    if (!exists) {
      S.projects.unshift(proj);
      store.set('projects', S.projects);
    }
    toast('تم الحفظ في مشاريعي');
    if (e.done) { S.route = 'projects'; render(); }
  }

  /* ------------------------------- EVENTS -------------------------------- */
  document.addEventListener('click', function (ev) {
    var t = ev.target.closest('[data-act],[data-nav]');
    if (!t) return;
    var act = t.dataset.act, nav = t.dataset.nav;

    if (nav) {
      ev.preventDefault();
      closeSheet();
      go(nav);
      if (nav === 'editor') afterEditorRender();
      return;
    }

    switch (act) {
      case 'create': createSheet(); break;
      case 'close-sheet': closeSheet(); break;
      case 'notifications': notificationsSheet(); break;
      case 'filter-sheet': filterSheet(); break;
      case 'project-menu': projectMenu(); break;
      case 'settings-menu': toast('كل الخيارات متاحة في القوائم'); break;
      case 'back':
        if (S.route === 'icons') go('settings'); else go('home');
        break;
      case 'back-editor': go('editor'); break;
      case 'focus-search':
        go('templates');
        var si = document.getElementById('searchInput');
        if (si) si.focus();
        break;
      case 'chip':
        S.chip = t.dataset.c;
        closeSheet();
        render();
        break;
      case 'fav': {
        var id = t.dataset.id, i = S.fav.indexOf(id);
        if (i > -1) { S.fav.splice(i, 1); toast('تم الحذف من المفضلة'); }
        else { S.fav.push(id); toast('تمت الإضافة للمفضلة'); }
        store.set('fav', S.fav);
        ev.stopPropagation();
        render();
        break;
      }
      case 'open-template':
        S.project = seedProject();
        S.project.name = t.dataset.id ? 'مشروع جديد' : S.project.name;
        go('editor');
        toast('تم فتح القالب في المحرر');
        break;
      case 'open-element': toast('عنصر "' + t.dataset.n + '" جاهز للإضافة'); break;
      case 'open-motion': toast('نص متحرك "' + t.dataset.n + '" مُطبّق على المشروع'); break;
      case 'open-project':
        S.project = seedProject();
        go('editor');
        break;
      case 'pick-ratio':
        S.sheetRatio = t.dataset.v;
        createSheet();
        break;
      case 'pick-template':
        S.sheetTemplate = t.dataset.id;
        toast('تم اختيار القالب');
        break;
      case 'do-create': {
        var nameEl = document.getElementById('prjName');
        var nm = (nameEl && nameEl.value.trim()) || 'مشروع جديد';
        S.project = seedProject();
        S.project.name = nm;
        S.project.ratio = S.sheetRatio;
        closeSheet();
        go('editor');
        toast('تم إنشاء "' + nm + '" — ابدأ التعديل');
        break;
      }
      case 'quick-tool':
        S.project = S.project || seedProject();
        S.project.tool = t.dataset.tool;
        S.project.panel = true;
        go('editor');
        break;
      case 'play-toggle':
        setPlaying(!S.project.playing);
        break;
      case 'to-start':
        S.project.current = 0; paintPlayhead();
        break;
      case 'to-end':
        S.project.current = S.project.dur; paintPlayhead();
        break;
      case 'split': splitClip(); break;
      case 'del-clip': deleteClip(); break;
      case 'dup-clip': duplicateClip(); break;
      case 'undo': undo(); break;
      case 'redo': redo(); break;
      case 'sel-clip': {
        S.project.sel = t.dataset.id;
        document.querySelectorAll('.clip').forEach(function (c) { c.classList.remove('sel'); });
        t.classList.add('sel');
        toast('تم تحديد المقطع');
        break;
      }
      case 'open-tool':
        S.project.tool = t.dataset.tool;
        S.project.panel = true;
        refreshPanel();
        break;
      case 'set-filter':
        S.project.filter = t.dataset.v;
        refreshPanel();
        toast('فلتر: ' + t.textContent);
        break;
      case 'set-effect':
        S.project.effect = t.dataset.v;
        document.querySelectorAll('.clip.fx span:last-child').forEach(function (s) { s.textContent = t.dataset.v; });
        refreshPanel();
        toast('مؤثر: ' + t.dataset.v);
        break;
      case 'set-speed':
        S.project.speed = parseFloat(t.dataset.v);
        refreshPanel();
        toast('سرعة التشغيل ' + t.dataset.v + 'x');
        break;
      case 'set-transition':
        S.project.transition = t.dataset.v;
        refreshPanel();
        toast('انتقال: ' + t.dataset.v);
        break;
      case 'text-style':
        refreshPanel();
        toast('أسلوب النص: ' + t.dataset.v);
        break;
      case 'zoom': {
        var d = parseFloat(t.dataset.d);
        S.project.zoom = Math.min(2.6, Math.max(0.6, Math.round((S.project.zoom + d * 0.15) * 100) / 100));
        refreshEditorStructure();
        break;
      }
      case 'expand':
        if (document.fullscreenElement) document.exitFullscreen();
        else if (document.documentElement.requestFullscreen) document.documentElement.requestFullscreen().catch(function () { toast('ملء الشاشة غير متاح'); });
        break;
      case 'save-project': closeSheet(); saveProject(); break;
      case 'rename-project':
        var rn = prompt('اسم المشروع الجديد', S.project.name);
        if (rn && rn.trim()) { S.project.name = rn.trim(); closeSheet(); render(); toast('تم تغيير الاسم'); }
        break;
      case 'set-quality': S.exp.quality = t.dataset.v; render(); break;
      case 'set-format': S.exp.format = t.dataset.v; render(); break;
      case 'set-fps': S.exp.fps = parseInt(t.dataset.v, 10); render(); break;
      case 'set-res': S.exp.res = t.dataset.v; render(); break;
      case 'toggle':
        if (t.dataset.k === 'hw') S.exp.hw = !S.exp.hw;
        else S.exp.fast = !S.exp.fast;
        t.classList.toggle('on');
        break;
      case 'toggle-setting':
        var k = t.dataset.k;
        S.settings[k] = !S.settings[k];
        store.set('settings', S.settings);
        t.classList.toggle('on');
        break;
      case 'export-now': startExport(); break;
      case 'cancel-export':
        clearInterval(S.exp.timer);
        S.exp.running = false; S.exp.pct = 68; S.exp.done = false;
        toast('تم إلغاء التصدير');
        go('editor');
        break;
      case 'toast': toast(t.dataset.v || 'تم'); break;
    }
  });

  document.addEventListener('input', function (ev) {
    var t = ev.target;
    if (t.dataset.range) {
      var path = t.dataset.range.split('.');
      var val = parseFloat(t.value);
      if (path.length === 2) S.project[path[0]][path[1]] = val;
      else S.project[path[0]] = val;
      var label = t.parentElement.querySelector('.val');
      if (label) label.textContent = val + '%';
      refreshPreview();
      return;
    }
    if (t.dataset.input) {
      S.project[t.dataset.input] = t.value;
      refreshPreview();
      var tcEl = document.querySelector('.clip.text span');
      if (t.dataset.input === 'title' && tcEl) tcEl.textContent = t.value;
      return;
    }
    if (t.id === 'zoomRange') {
      S.project.zoom = parseFloat(t.value) / 100;
      stopTick();
      render();
      return;
    }
    if (t.id === 'searchInput') {
      S.query = t.value;
      return;
    }
  });

  overlay.addEventListener('click', function (ev) {
    if (ev.target === overlay) closeSheet();
  });
  document.addEventListener('keydown', function (ev) {
    if (ev.key === 'Escape') closeSheet();
    if (S.route === 'editor' && ev.code === 'Space') { ev.preventDefault(); setPlaying(!S.project.playing); }
  });

  /* -------------------------------- INIT --------------------------------- */
  if (/MotionProNative/.test(navigator.userAgent)) document.documentElement.classList.add('native');
  var promoLogo = document.querySelector('.promo-logo');
  if (promoLogo) promoLogo.innerHTML = logo();
  render();
  function back() {
    if (!overlay.hidden) { closeSheet(); return true; }
    if (S.route === 'export') { go('editor'); return true; }
    if (S.route === 'editor') { setPlaying(false); go('home'); return true; }
    if (S.route !== 'home') { go('home'); return true; }
    return false;
  }

  window.MPRO = { S: S, go: go, render: render, toast: toast, back: back };
})();

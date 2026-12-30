/* ==========================================================================
   موشن PRO MOTION — الأيقونات
   مجموعة 24 أيقونة متدرجة (مطابقة لشيت الأيقونات) + أيقونات واجهة خطية
   ========================================================================== */
(function (global) {
  'use strict';

  var uid = 0;

  /* ---------- تعريفات التدرجات المشتركة ---------- */
  function defs(u) {
    return '<defs>'
      + '<linearGradient id="' + u + 'p" gradientUnits="userSpaceOnUse" x1="4" y1="4" x2="44" y2="44">'
      + '<stop offset="0" stop-color="#c4b5fd"/><stop offset=".5" stop-color="#8b5cf6"/><stop offset="1" stop-color="#4f7cf6"/></linearGradient>'
      + '<linearGradient id="' + u + 'c" gradientUnits="userSpaceOnUse" x1="6" y1="6" x2="42" y2="42">'
      + '<stop offset="0" stop-color="#67e8f9"/><stop offset=".55" stop-color="#38bdf8"/><stop offset="1" stop-color="#4f46e5"/></linearGradient>'
      + '<linearGradient id="' + u + 'v" x1="0" y1="1" x2="1" y2="0">'
      + '<stop offset="0" stop-color="#6366f1"/><stop offset=".5" stop-color="#a855f7"/><stop offset="1" stop-color="#38bdf8"/></linearGradient>'
      + '<linearGradient id="' + u + 'w" gradientUnits="userSpaceOnUse" x1="6" y1="6" x2="42" y2="42">'
      + '<stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#c7d2fe"/></linearGradient>'
      + '<linearGradient id="' + u + 'o" gradientUnits="userSpaceOnUse" x1="8" y1="8" x2="40" y2="40">'
      + '<stop offset="0" stop-color="#a78bfa" stop-opacity=".9"/><stop offset="1" stop-color="#22d3ee" stop-opacity=".35"/></linearGradient>'
      + '</defs>';
  }

  var S = {
    home: function (u) {
      return '<rect x="8" y="8" width="32" height="32" rx="9" fill="none" stroke="url(#' + u + 'o)" stroke-width="1.7"/>'
        + '<path d="M20.5 16.2 33.4 24 20.5 31.8z" fill="url(#' + u + 'p)" stroke="url(#' + u + 'p)" stroke-width="2.4" stroke-linejoin="round"/>'
        + '<ellipse cx="24" cy="24" rx="16.5" ry="9.6" transform="rotate(-24 24 24)" fill="none" stroke="url(#' + u + 'c)" stroke-width="2.6"/>';
    },
    projects: function (u) {
      return '<rect x="8" y="12" width="25" height="24" rx="4.4" fill="url(#' + u + 'p)" fill-opacity=".22" stroke="url(#' + u + 'p)" stroke-width="2.2"/>'
        + '<path d="M17.5 18 28 24l-10.5 6z" fill="url(#' + u + 'c)"/>'
        + '<g fill="url(#' + u + 'c)"><rect x="34.6" y="13" width="5.4" height="4.6" rx="1.5"/><rect x="34.6" y="21.7" width="5.4" height="4.6" rx="1.5"/><rect x="34.6" y="30.4" width="5.4" height="4.6" rx="1.5"/></g>';
    },
    timeline: function (u) {
      return '<rect x="9" y="12" width="13" height="6" rx="2.4" fill="url(#' + u + 'p)"/>'
        + '<rect x="24" y="13.4" width="7" height="4.6" rx="2" fill="url(#' + u + 'c)" fill-opacity=".85"/>'
        + '<rect x="9" y="23" width="19" height="6" rx="2.4" fill="url(#' + u + 'c)"/>'
        + '<rect x="9" y="34" width="10.5" height="5.4" rx="2.2" fill="url(#' + u + 'v)"/>'
        + '<path d="M31 8v32" stroke="url(#' + u + 'w)" stroke-width="2.4" stroke-linecap="round"/>'
        + '<circle cx="31" cy="9.4" r="3.2" fill="url(#' + u + 'w)"/>';
    },
    trim: function (u) {
      return '<circle cx="13" cy="35" r="3.6" fill="none" stroke="url(#' + u + 'c)" stroke-width="2.2"/>'
        + '<circle cx="13" cy="13" r="3.6" fill="none" stroke="url(#' + u + 'c)" stroke-width="2.2"/>'
        + '<path d="M15.8 16 30 30M15.8 32 30 18" stroke="url(#' + u + 'p)" stroke-width="2.6" stroke-linecap="round"/>'
        + '<rect x="29" y="7" width="13" height="10" rx="2.4" fill="none" stroke="url(#' + u + 'p)" stroke-width="1.8" opacity=".8"/>'
        + '<g fill="url(#' + u + 'c)"><rect x="31" y="9" width="2.4" height="2.4" rx=".8"/><rect x="35.5" y="9" width="2.4" height="2.4" rx=".8"/><rect x="31" y="13" width="2.4" height="2.4" rx=".8"/><rect x="35.5" y="13" width="2.4" height="2.4" rx=".8"/></g>';
    },
    text: function (u) {
      return '<path d="M11 13.4h15" stroke="url(#' + u + 'p)" stroke-width="3.4" stroke-linecap="round"/>'
        + '<path d="M18.5 13.6v21" stroke="url(#' + u + 'p)" stroke-width="3.4" stroke-linecap="round"/>'
        + '<g stroke="url(#' + u + 'c)" stroke-width="2.4" stroke-linecap="round"><path d="M31 15h7"/><path d="M31 22h7"/><path d="M31 29h4.6"/></g>';
    },
    transitions: function (u) {
      return '<path d="M11 29.5A13.5 13.5 0 0 1 31.5 12" fill="none" stroke="url(#' + u + 'p)" stroke-width="3.2" stroke-linecap="round"/>'
        + '<path d="m28 7.4 5.6 5.4-6.6 2.8z" fill="url(#' + u + 'p)"/>'
        + '<path d="M37 18.5A13.5 13.5 0 0 1 16.5 36" fill="none" stroke="url(#' + u + 'c)" stroke-width="3.2" stroke-linecap="round"/>'
        + '<path d="m20 40.6-5.6-5.4 6.6-2.8z" fill="url(#' + u + 'c)"/>';
    },
    audio: function (u) {
      return '<path d="M16.5 30V16.5l12-3.5v13" fill="none" stroke="url(#' + u + 'p)" stroke-width="2.8" stroke-linejoin="round"/>'
        + '<ellipse cx="13.6" cy="31" rx="4.2" ry="3.6" transform="rotate(-18 13.6 31)" fill="url(#' + u + 'p)"/>'
        + '<ellipse cx="25.6" cy="27" rx="4.2" ry="3.6" transform="rotate(-18 25.6 27)" fill="url(#' + u + 'p)"/>'
        + '<g fill="url(#' + u + 'c)"><rect x="33" y="26" width="2" height="6" rx="1"/><rect x="36.4" y="21" width="2" height="16" rx="1"/><rect x="39.8" y="24" width="2" height="10" rx="1"/><rect x="43" y="28" width="2" height="2.5" rx="1"/></g>';
    },
    effects: function (u) {
      return '<path d="M11 37 28 20" stroke="url(#' + u + 'p)" stroke-width="4" stroke-linecap="round"/>'
        + '<path d="m27 15.6 4.4-4.4 4.4 4.4-4.4 4.4z" fill="url(#' + u + 'c)"/>'
        + '<path d="M36 6.5l1.5 4.6 4.6 1.5-4.6 1.5-1.5 4.6-1.5-4.6-4.6-1.5 4.6-1.5z" fill="url(#' + u + 'w)" opacity=".95"/>'
        + '<path d="M13 8.5l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" fill="url(#' + u + 'c)" opacity=".9"/>'
        + '<path d="M20 29.5l.8 2.4 2.4.8-2.4.8-.8 2.4-.8-2.4-2.4-.8 2.4-.8z" fill="url(#' + u + 'w)" opacity=".8"/>';
    },
    filters: function (u) {
      return '<g stroke="url(#' + u + 'p)" stroke-width="2.4" stroke-linecap="round" opacity=".85"><path d="M9 14h30"/><path d="M9 24h30"/><path d="M9 34h24"/></g>'
        + '<circle cx="20" cy="14" r="3.4" fill="url(#' + u + 'c)"/>'
        + '<circle cx="31" cy="24" r="3.4" fill="url(#' + u + 'p)"/>'
        + '<circle cx="16" cy="34" r="3.4" fill="url(#' + u + 'c)"/>'
        + '<path d="M39 30.4c2.2 2.6 3.4 4.4 3.4 6a3.4 3.4 0 1 1-6.8 0c0-1.6 1.2-3.4 3.4-6z" fill="url(#' + u + 'c)" opacity=".95"/>';
    },
    layers: function (u) {
      return '<path d="M24 20 41 28.5 24 37 7 28.5z" fill="url(#' + u + 'p)" fill-opacity=".55" stroke="url(#' + u + 'p)" stroke-width="1.4" stroke-linejoin="round"/>'
        + '<path d="M24 15 41 23.5 24 32 7 23.5z" fill="url(#' + u + 'c)" fill-opacity=".85" stroke="url(#' + u + 'c)" stroke-width="1.4" stroke-linejoin="round"/>'
        + '<path d="M24 10 41 18.5 24 27 7 18.5z" fill="url(#' + u + 'v)" stroke="url(#' + u + 'w)" stroke-opacity=".5" stroke-width="1.4" stroke-linejoin="round"/>';
    },
    speed: function (u) {
      return '<path d="M10 33a14 14 0 0 1 28 0" fill="none" stroke="url(#' + u + 'p)" stroke-width="3.2" stroke-linecap="round"/>'
        + '<path d="M24 33 32.5 20" stroke="url(#' + u + 'c)" stroke-width="2.8" stroke-linecap="round"/>'
        + '<circle cx="24" cy="33" r="3" fill="url(#' + u + 'w)"/>'
        + '<g fill="url(#' + u + 'c)"><path d="M14.5 39.5 20 36v7z"/><path d="M21 39.5 26.5 36v7z"/></g>';
    },
    stickers: function (u) {
      return '<path d="M24 6.5 28.9 17.3 40.5 18.4 31.7 26.2 34.3 37.6 24 31.9 13.7 37.6 16.3 26.2 7.5 18.4 19.1 17.3z" fill="url(#' + u + 'p)" stroke="url(#' + u + 'c)" stroke-width="1.6" stroke-linejoin="round"/>'
        + '<circle cx="20.4" cy="22.4" r="1.5" fill="#0a0d1e"/><circle cx="27.6" cy="22.4" r="1.5" fill="#0a0d1e"/>'
        + '<path d="M20.8 26.6c1.9 1.9 4.5 1.9 6.4 0" stroke="#0a0d1e" stroke-width="1.8" stroke-linecap="round" fill="none"/>'
        + '<path d="M38 7.5l1 3 3 1-3 1-1 3-1-3-3-1 3-1z" fill="url(#' + u + 'w)"/>'
        + '<path d="M11.5 10.5l.7 2.2 2.2.7-2.2.7-.7 2.2-.7-2.2-2.2-.7 2.2-.7z" fill="url(#' + u + 'c)"/>';
    },
    backgrounds: function (u) {
      return '<defs><clipPath id="' + u + 'clip"><rect x="8" y="11" width="32" height="26" rx="5"/></clipPath></defs>'
        + '<rect x="8" y="11" width="32" height="26" rx="5" fill="url(#' + u + 'p)" fill-opacity=".28" stroke="url(#' + u + 'p)" stroke-width="2.2"/>'
        + '<g clip-path="url(#' + u + 'clip)">'
        + '<path d="M6 38 17 24l7 8 5.4-5L42 38z" fill="url(#' + u + 'c)"/>'
        + '<circle cx="30" cy="18.5" r="3" fill="url(#' + u + 'w)"/>'
        + '</g>';
    },
    colors: function (u) {
      return '<path d="M23.5 8.5c9.2 0 15.5 5.8 15.5 13 0 5.2-3.5 7.8-7.2 7.8h-2.6c-2.1 0-3.5 1.4-3.5 3.3 0 1.7 1 2.7 1 4.1 0 1.7-1.4 2.9-3.3 2.9C15.3 39.6 8.5 33 8.5 24.2 8.5 15.4 15 8.5 23.5 8.5z" fill="url(#' + u + 'p)" fill-opacity=".92"/>'
        + '<circle cx="17" cy="17" r="2.6" fill="#f472b6"/><circle cx="25.5" cy="14.5" r="2.6" fill="#fbbf24"/>'
        + '<circle cx="33" cy="19.5" r="2.6" fill="#22d3ee"/><circle cx="15.5" cy="26.5" r="2.6" fill="#a78bfa"/>'
        + '<path d="M35 37 43 25" stroke="url(#' + u + 'c)" stroke-width="2.6" stroke-linecap="round"/>'
        + '<path d="M34 39.5a2.4 2.4 0 0 1-1.6-4l3.2-4 3.4 2.6-3.2 4.4a2.4 2.4 0 0 1-1.8 1z" fill="url(#' + u + 'w)" opacity=".9"/>';
    },
    templates: function (u) {
      return '<rect x="7.5" y="11" width="29" height="22" rx="4.4" fill="url(#' + u + 'p)" fill-opacity=".2" stroke="url(#' + u + 'p)" stroke-width="2.2"/>'
        + '<g fill="url(#' + u + 'c)"><rect x="10" y="14" width="5" height="3.4" rx="1"/><rect x="17.5" y="14" width="5" height="3.4" rx="1"/><rect x="25" y="14" width="5" height="3.4" rx="1"/></g>'
        + '<circle cx="34" cy="32.5" r="8" fill="#0a0d1e" stroke="url(#' + u + 'c)" stroke-width="2.6"/>'
        + '<path d="M34 28v4.6l3 2" stroke="url(#' + u + 'w)" stroke-width="2.2" stroke-linecap="round" fill="none"/>';
    },
    motion: function (u) {
      return '<path d="M10 33C13.5 17.5 34.5 17.5 38 33" fill="none" stroke="url(#' + u + 'c)" stroke-width="2.6" stroke-linecap="round"/>'
        + '<path d="M10 33 33 20M38 33 27 20" stroke="url(#' + u + 'p)" stroke-width="1.4" stroke-dasharray="2.6 2.8" opacity=".8"/>'
        + '<circle cx="10" cy="33" r="3.4" fill="url(#' + u + 'p)"/>'
        + '<circle cx="38" cy="33" r="3.4" fill="url(#' + u + 'p)"/>'
        + '<rect x="19.6" y="16" width="8.8" height="8.8" rx="1.6" transform="rotate(45 24 20.4)" fill="url(#' + u + 'v)" stroke="url(#' + u + 'w)" stroke-width="1.2"/>'
        + '<circle cx="33" cy="20" r="2.4" fill="url(#' + u + 'w)"/>';
    },
    threeD: function (u) {
      return '<path d="M24 11 36.5 17.5v13L24 37 11.5 30.5v-13z" fill="url(#' + u + 'p)" fill-opacity=".2" stroke="url(#' + u + 'p)" stroke-width="2"/>'
        + '<path d="M11.5 17.5 24 24l12.5-6.5M24 24v13" fill="none" stroke="url(#' + u + 'c)" stroke-width="2"/>'
        + '<ellipse cx="24" cy="26" rx="19" ry="7.2" transform="rotate(-18 24 26)" fill="none" stroke="url(#' + u + 'c)" stroke-width="1.7" opacity=".85"/>';
    },
    share: function (u) {
      return '<path d="M30 22.5V32a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4V20a4 4 0 0 1 4-4h7.5" fill="none" stroke="url(#' + u + 'p)" stroke-width="2.8" stroke-linecap="round"/>'
        + '<path d="M24 26V9.5M24 9.5 17.8 15.6M24 9.5l6.2 6.1" fill="none" stroke="url(#' + u + 'c)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
    },
    export: function (u) {
      return '<path d="M30 20v11a4 4 0 0 1-4 4H16a4 4 0 0 1-4-4V19a4 4 0 0 1 4-4h5.5" fill="none" stroke="url(#' + u + 'p)" stroke-width="2.8" stroke-linecap="round"/>'
        + '<path d="M24 8.5v16M24 24.5 17.8 18.4M24 24.5l6.2-6.1" fill="none" stroke="url(#' + u + 'c)" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"/>';
    },
    settings: function (u) {
      var teeth = '', i;
      for (i = 0; i < 8; i++) {
        teeth += '<rect x="21.6" y="3.4" width="4.8" height="9" rx="2" transform="rotate(' + (i * 45) + ' 24 24)"/>';
      }
      return '<g fill="url(#' + u + 'p)">' + teeth + '</g>'
        + '<circle cx="24" cy="24" r="11.2" fill="url(#' + u + 'c)"/>'
        + '<circle cx="24" cy="24" r="4.8" fill="#0a0d1e"/>';
    },
    profile: function (u) {
      return '<rect x="7" y="7" width="34" height="34" rx="10" fill="url(#' + u + 'p)" fill-opacity=".12" stroke="url(#' + u + 'o)" stroke-width="1.9"/>'
        + '<circle cx="24" cy="19.5" r="5.6" fill="url(#' + u + 'c)"/>'
        + '<path d="M13.4 35.6c1.7-6.4 5.9-9.6 10.6-9.6s8.9 3.2 10.6 9.6z" fill="url(#' + u + 'p)"/>';
    },
    favorites: function (u) {
      return '<path d="M24 38.5S9.2 30.2 9.2 20.9A8.2 8.2 0 0 1 24 15.6a8.2 8.2 0 0 1 14.8 5.3c0 9.3-14.8 17.6-14.8 17.6z" fill="url(#' + u + 'p)"/>'
        + '<path d="M24 38.5S9.2 30.2 9.2 20.9A8.2 8.2 0 0 1 24 15.6a8.2 8.2 0 0 1 14.8 5.3c0 9.3-14.8 17.6-14.8 17.6z" fill="none" stroke="url(#' + u + 'c)" stroke-width="1.4" opacity=".8"/>'
        + '<g stroke="url(#' + u + 'c)" stroke-width="2.2" stroke-linecap="round" opacity=".9"><path d="M12 9.5 10.4 6.8"/><path d="M19 6.8 18.4 3.8"/><path d="M24 6V3"/></g>';
    },
    notifications: function (u) {
      return '<path d="M13.6 30.4c2.2-2.6 2.6-5.4 2.6-8.8a7.8 7.8 0 0 1 15.6 0c0 3.4.4 6.2 2.6 8.8z" fill="url(#' + u + 'p)"/>'
        + '<path d="M20.6 34.2a3.4 3.4 0 0 0 6.8 0" fill="none" stroke="url(#' + u + 'c)" stroke-width="2.6" stroke-linecap="round"/>'
        + '<rect x="23" y="8" width="2" height="3.6" rx="1" fill="url(#' + u + 'c)"/>';
    },
    help: function (u) {
      return '<path d="M13.5 9.5h21a5 5 0 0 1 5 5v15a5 5 0 0 1-5 5H24l-6.6 5.4v-5.4h-3.9a5 5 0 0 1-5-5v-15a5 5 0 0 1 5-5z" fill="url(#' + u + 'p)" fill-opacity=".92"/>'
        + '<path d="M20.6 19.6a3.6 3.6 0 1 1 4.9 3.4c-1 .3-1.5 1-1.5 2v.7" fill="none" stroke="url(#' + u + 'w)" stroke-width="2.6" stroke-linecap="round"/>'
        + '<circle cx="24" cy="31" r="1.8" fill="url(#' + u + 'w)"/>';
    }
  };

  /* ---------- الأيقونة المتدرجة ---------- */
  function gicon(name, cls) {
    var u = 'm' + (++uid) + '_';
    var body = S[name] || S.home;
    return '<span class="gicon ' + (cls || '') + '" aria-hidden="true">'
      + '<svg viewBox="0 0 48 48" fill="none" xmlns="http://www.w3.org/2000/svg">'
      + defs(u) + body(u) + '</svg></span>';
  }

  /* ---------- شعار موشن PRO ---------- */
  function logo(cls) {
    var u = 'b' + (++uid) + '_';
    return '<svg class="brand-mark ' + (cls || '') + '" viewBox="0 0 64 54" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">'
      + '<defs>'
      + '<linearGradient id="' + u + 'a" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#67e8f9"/><stop offset="1" stop-color="#4f46e5"/></linearGradient>'
      + '<linearGradient id="' + u + 'b" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#c4b5fd"/><stop offset=".55" stop-color="#8b5cf6"/><stop offset="1" stop-color="#4f7cf6"/></linearGradient>'
      + '<linearGradient id="' + u + 'c" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset="1" stop-color="#ddd6fe"/></linearGradient>'
      + '</defs>'
      + '<ellipse cx="33" cy="30" rx="28" ry="12" transform="rotate(-22 33 30)" stroke="url(#' + u + 'a)" stroke-width="2.4" opacity=".55"/>'
      + '<path d="M11 13.4 40.5 27 11 40.6z" fill="url(#' + u + 'a)" stroke="url(#' + u + 'a)" stroke-width="6.2" stroke-linejoin="round" opacity=".55"/>'
      + '<path d="M17 10.5 50 27 17 43.5z" fill="url(#' + u + 'b)" stroke="url(#' + u + 'b)" stroke-width="6.6" stroke-linejoin="round"/>'
      + '<path d="M24.5 15.5 43.5 27 24.5 38.5z" fill="url(#' + u + 'c)" opacity=".92"/>'
      + '<path d="M24.5 15.5 43.5 27 24.5 38.5z" fill="none" stroke="#ffffff" stroke-opacity=".35" stroke-width="1"/>'
      + '</svg>';
  }

  /* ---------- أيقونات الواجهة الخطية ---------- */
  var L = {
    home: '<path d="M4 10.6 12 4l8 6.6V19a1.6 1.6 0 0 1-1.6 1.6H5.6A1.6 1.6 0 0 1 4 19z"/>',
    folder: '<path d="M3.5 7.5A1.8 1.8 0 0 1 5.3 5.7h4l2 2.4h7.4a1.8 1.8 0 0 1 1.8 1.8v7.4a1.8 1.8 0 0 1-1.8 1.8H5.3a1.8 1.8 0 0 1-1.8-1.8z"/>',
    grid: '<rect x="3.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="3.5" width="7" height="7" rx="1.8"/><rect x="3.5" y="13.5" width="7" height="7" rx="1.8"/><rect x="13.5" y="13.5" width="7" height="7" rx="1.8"/>',
    layers: '<path d="M12 3.5 20.5 8 12 12.5 3.5 8z"/><path d="M3.5 12.5 12 17l8.5-4.5"/><path d="M3.5 16.5 12 21l8.5-4.5"/>',
    user: '<circle cx="12" cy="8.5" r="3.8"/><path d="M4.8 20.5c.6-4 3.6-6.2 7.2-6.2s6.6 2.2 7.2 6.2"/>',
    settings: '<circle cx="12" cy="12" r="3.1"/><path d="M19.1 14.6a1.5 1.5 0 0 0 .3 1.7l.1.1a1.9 1.9 0 1 1-2.7 2.7l-.1-.1a1.5 1.5 0 0 0-1.7-.3 1.5 1.5 0 0 0-.9 1.4v.2a1.9 1.9 0 1 1-3.8 0v-.1a1.5 1.5 0 0 0-1-1.4 1.5 1.5 0 0 0-1.6.3l-.1.1a1.9 1.9 0 1 1-2.7-2.7l.1-.1a1.5 1.5 0 0 0 .3-1.7 1.5 1.5 0 0 0-1.4-.9H3a1.9 1.9 0 1 1 0-3.8h.1a1.5 1.5 0 0 0 1.4-1 1.5 1.5 0 0 0-.3-1.6l-.1-.1a1.9 1.9 0 1 1 2.7-2.7l.1.1a1.5 1.5 0 0 0 1.6.3h.1a1.5 1.5 0 0 0 .9-1.4V3a1.9 1.9 0 1 1 3.8 0v.1a1.5 1.5 0 0 0 .9 1.4 1.5 1.5 0 0 0 1.7-.3l.1-.1a1.9 1.9 0 1 1 2.7 2.7l-.1.1a1.5 1.5 0 0 0-.3 1.6v.1a1.5 1.5 0 0 0 1.4.9h.2a1.9 1.9 0 1 1 0 3.8h-.1a1.5 1.5 0 0 0-1.4.9z"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    minus: '<path d="M5 12h14"/>',
    search: '<circle cx="10.8" cy="10.8" r="6.3"/><path d="m16 16 4.4 4.4"/>',
    bell: '<path d="M6.5 17c1.2-1.4 1.4-2.9 1.4-4.8a4.1 4.1 0 0 1 8.2 0c0 1.9.2 3.4 1.4 4.8z"/><path d="M10.4 19.6a1.7 1.7 0 0 0 3.2 0"/>',
    chevronLeft: '<path d="m14.5 5.5-7 6.5 7 6.5"/>',
    chevronRight: '<path d="m9.5 5.5 7 6.5-7 6.5"/>',
    chevronDown: '<path d="m5.5 9.5 6.5 7 6.5-7"/>',
    play: '<path d="M8.5 5.2 19 12 8.5 18.8z" fill="currentColor" stroke="none"/>',
    pause: '<rect x="7" y="5" width="3.6" height="14" rx="1.4" fill="currentColor" stroke="none"/><rect x="13.4" y="5" width="3.6" height="14" rx="1.4" fill="currentColor" stroke="none"/>',
    skipBack: '<path d="M19 5v14L9 12z" fill="currentColor" stroke="none"/><path d="M5.5 5v14"/>',
    skipFwd: '<path d="M5 5v14l10-7z" fill="currentColor" stroke="none"/><path d="M18.5 5v14"/>',
    undo: '<path d="M4.5 10.5h9.8a5 5 0 0 1 0 10H9"/><path d="m8.5 6.5-4 4 4 4"/>',
    redo: '<path d="M19.5 10.5H9.7a5 5 0 0 0 0 10H15"/><path d="m15.5 6.5 4 4-4 4"/>',
    scissors: '<circle cx="6.4" cy="18" r="2.6"/><circle cx="6.4" cy="6" r="2.6"/><path d="M8.4 7.6 19 17.4M8.4 16.4 19 6.6"/>',
    trash: '<path d="M4.5 6.5h15M9.5 6.5V4.6c0-.6.5-1.1 1.1-1.1h2.8c.6 0 1.1.5 1.1 1.1v1.9M6.5 6.5l.8 12c0 1 .8 1.7 1.7 1.7h6c1 0 1.7-.8 1.7-1.7l.8-12"/>',
    text: '<path d="M5 6.5h14M12 6.5v13"/>',
    overlay: '<path d="M12 3.8 20 8l-8 4.2L4 8z"/><path d="M4 12.6 12 16.8l8-4.2"/><path d="M4 16.6 12 20.8l8-4.2"/>',
    effects: '<path d="m4 20 9.6-9.6"/><path d="m13 4.6 1.2 3.2 3.2 1.2-3.2 1.2L13 13.4l-1.2-3.2L8.6 9l3.2-1.2z" fill="currentColor" stroke="none"/><path d="m18.6 12.6.8 2 2 .8-2 .8-.8 2-.8-2-2-.8 2-.8z" fill="currentColor" stroke="none"/>',
    filters: '<circle cx="12" cy="12" r="8.2"/><path d="M12 3.8a8.2 8.2 0 0 1 0 16.4z" fill="currentColor" stroke="none" opacity=".55"/><circle cx="8.6" cy="9" r="1.3" fill="currentColor" stroke="none"/><circle cx="8.6" cy="15" r="1.3" fill="currentColor" stroke="none"/><circle cx="14" cy="7.4" r="1.3" fill="currentColor" stroke="none"/>',
    audio: '<circle cx="7" cy="17.4" r="2.8"/><path d="M9.8 17.4V5.6l9-2v11.6"/><circle cx="16" cy="15.4" r="2.8"/>',
    speed: '<path d="M4.5 17.5a8 8 0 0 1 15 0"/><path d="M12 17.5 17 9.5"/><circle cx="12" cy="17.5" r="1.6" fill="currentColor" stroke="none"/>',
    adjust: '<path d="M4 7h9M17 7h3M4 12h3M11 12h9M4 17h9M17 17h3"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="15" cy="17" r="2"/>',
    eye: '<path d="M2.8 12s3.4-5.8 9.2-5.8S21.2 12 21.2 12s-3.4 5.8-9.2 5.8S2.8 12 2.8 12z"/><circle cx="12" cy="12" r="2.8"/>',
    lock: '<rect x="5" y="10.5" width="14" height="9.5" rx="2.4"/><path d="M8.4 10.5V8a3.6 3.6 0 0 1 7.2 0v2.5"/>',
    dots: '<circle cx="5.4" cy="12" r="1.7" fill="currentColor" stroke="none"/><circle cx="12" cy="12" r="1.7" fill="currentColor" stroke="none"/><circle cx="18.6" cy="12" r="1.7" fill="currentColor" stroke="none"/>',
    shareUp: '<path d="M12 15.5V3.6M12 3.6 7.6 8M12 3.6 16.4 8"/><path d="M4.6 14.4v4.4c0 1 .8 1.8 1.8 1.8h11.2c1 0 1.8-.8 1.8-1.8v-4.4"/>',
    download: '<path d="M12 3.6v11.9M12 15.5 7.6 11.1M12 15.5l4.4-4.4"/><path d="M4.6 14.4v4.4c0 1 .8 1.8 1.8 1.8h11.2c1 0 1.8-.8 1.8-1.8v-4.4"/>',
    check: '<path d="m4.5 12.5 5 5 10-11"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    heart: '<path d="M12 20.3S3.8 15.4 3.8 9.9A4.6 4.6 0 0 1 12 6.6a4.6 4.6 0 0 1 8.2 3.3c0 5.5-8.2 10.4-8.2 10.4z"/>',
    clock: '<circle cx="12" cy="12" r="8.2"/><path d="M12 7.4V12l3.2 2.2"/>',
    expand: '<path d="M9 4.5H4.5V9M15 4.5h4.5V9M15 19.5h4.5V15M9 19.5H4.5V15"/>',
    crown: '<path d="m3.5 8.5 3.6 3L12 5l4.9 6.5 3.6-3-1.6 10.2H5.1z"/><path d="M5.1 19.5h13.8"/>',
    filterSliders: '<path d="M4 8h16M4 16h16"/><circle cx="9" cy="8" r="2.2"/><circle cx="15" cy="16" r="2.2"/>',
    sparkles: '<path d="m12 3.5 1.9 5.1 5.1 1.9-5.1 1.9L12 17.5l-1.9-5.1L5 10.5l5.1-1.9z" fill="currentColor" stroke="none"/><path d="m18.5 15.5.9 2.4 2.4.9-2.4.9-.9 2.4-.9-2.4-2.4-.9 2.4-.9z" fill="currentColor" stroke="none"/>',
    film: '<rect x="3.5" y="5" width="17" height="14" rx="2.2"/><path d="M7.5 5v14M16.5 5v14M3.5 9.5h4M3.5 14.5h4M16.5 9.5h4M16.5 14.5h4"/>',
    music: '<circle cx="7" cy="17" r="2.6"/><path d="M9.6 17V5.4l9-1.8v11.2"/><circle cx="16" cy="14.8" r="2.6"/>',
    target: '<circle cx="12" cy="12" r="8"/><circle cx="12" cy="12" r="3"/>',
    arrowLeft: '<path d="M20 12H4M4 12l6-6M4 12l6 6"/>',
    star: '<path d="m12 4 2.5 5.2 5.5.8-4 3.9 1 5.5-5-2.7-5 2.7 1-5.5-4-3.9 5.5-.8z"/>'
  };

  function ico(name, cls) {
    var p = L[name] || '';
    var fill = /fill="currentColor"/.test(p) ? '' : 'fill="none"';
    return '<svg class="' + (cls || '') + '" viewBox="0 0 24 24" ' + fill + ' stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + p + '</svg>';
  }

  global.MIcons = { gicon: gicon, ico: ico, logo: logo, set: Object.keys(S) };
})(window);

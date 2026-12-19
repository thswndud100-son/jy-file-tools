/* JY File Tools — shared helpers (language toggle, formatting, downloads) */
(function () {
  'use strict';
  var KEY = 'jyfile-lang';

  function current() {
    return document.documentElement.lang === 'ko' ? 'ko' : 'en';
  }

  window.T = function (en, ko) {
    return current() === 'ko' ? ko : en;
  };

  window.JY = {
    formatBytes: function (bytes) {
      if (bytes === 0) return '0 B';
      if (!isFinite(bytes)) return '—';
      var k = 1024, u = ['B', 'KB', 'MB', 'GB'];
      var i = Math.min(Math.floor(Math.log(bytes) / Math.log(k)), u.length - 1);
      var v = bytes / Math.pow(k, i);
      return (v >= 100 || i === 0 ? v.toFixed(0) : v.toFixed(1)) + ' ' + u[i];
    },
    uid: function () {
      return Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
    },
    escapeHtml: function (s) {
      return String(s).replace(/[&<>"']/g, function (c) {
        return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
      });
    },
    timestamp: function () {
      var d = new Date(), p = function (n) { return String(n).padStart(2, '0'); };
      return d.getFullYear() + p(d.getMonth() + 1) + p(d.getDate()) + '-' + p(d.getHours()) + p(d.getMinutes());
    },
    downloadBlob: function (blob, filename) {
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = filename;
      a.rel = 'noopener';
      document.body.appendChild(a);
      a.click();
      a.remove();
      setTimeout(function () { URL.revokeObjectURL(url); }, 30000);
    },
    baseName: function (name) {
      return String(name).replace(/\.[^.]+$/, '');
    }
  };

  function applyLang(lang) {
    document.documentElement.lang = lang;
    try { localStorage.setItem(KEY, lang); } catch (e) { /* private mode */ }
    document.querySelectorAll('[data-en]').forEach(function (el) {
      var v = lang === 'ko' ? el.getAttribute('data-ko') : el.getAttribute('data-en');
      if (v !== null) el.textContent = v;
    });
    document.querySelectorAll('[data-ph-en]').forEach(function (el) {
      var v = lang === 'ko' ? el.getAttribute('data-ph-ko') : el.getAttribute('data-ph-en');
      if (v !== null) el.setAttribute('placeholder', v);
    });
    var btn = document.getElementById('langToggle');
    if (btn) {
      btn.textContent = lang === 'ko' ? 'English' : '한국어';
      btn.setAttribute('aria-label', lang === 'ko' ? 'Switch to English' : '한국어로 전환');
    }
    document.dispatchEvent(new CustomEvent('jyfile:lang', { detail: { lang: lang } }));
  }

  window.applyLang = applyLang;

  document.addEventListener('DOMContentLoaded', function () {
    var saved = null;
    try { saved = localStorage.getItem(KEY); } catch (e) {}
    var initial = saved === 'ko' ? 'ko' : 'en';
    applyLang(initial);
    var btn = document.getElementById('langToggle');
    if (btn) {
      btn.addEventListener('click', function () {
        applyLang(current() === 'ko' ? 'en' : 'ko');
      });
    }
    document.querySelectorAll('[data-year]').forEach(function (el) {
      el.textContent = String(new Date().getFullYear());
    });
  });
})();

/* Cloudflare Web Analytics (무료 방문자 통계) */
(function () {
  try {
    if (document.querySelector('script[data-cf-beacon]')) return;
    var s = document.createElement('script');
    s.type = 'module';
    s.src = 'https://static.cloudflareinsights.com/beacon.min.js';
    s.setAttribute('data-cf-beacon', JSON.stringify({ token: '37f51f7994674298b4d6caf386636489' }));
    document.head.appendChild(s);
  } catch (e) {}
})();

(function () {
  'use strict';

  var GA_ID = 'G-XFG0BE5WZ0';
  var PROD_HOST = 'games.pgarevalo.com';
  var MAX_JS_ERRORS = 5;
  var jsErrorsSent = 0;

  function detectGameSlug() {
    try {
      var parts = String(window.location.pathname || '/').split('/').filter(Boolean);
      return parts.length > 0 ? parts[0].toLowerCase() : 'hub';
    } catch (_) {
      return 'hub';
    }
  }

  function sanitizeParams(params) {
    var out = {};
    if (!params || typeof params !== 'object') return out;
    Object.keys(params).forEach(function (key) {
      var val = params[key];
      if (val === undefined || val === null) return;
      if (typeof val === 'string') {
        out[key] = val.slice(0, 100);
      } else if (typeof val === 'number' && Number.isFinite(val)) {
        out[key] = val;
      } else if (typeof val === 'boolean') {
        out[key] = val;
      }
    });
    return out;
  }

  var isProd = false;
  try {
    isProd = window.location.hostname === PROD_HOST;
  } catch (_) {
    isProd = false;
  }

  if (isProd) {
    window.dataLayer = window.dataLayer || [];
    if (typeof window.gtag !== 'function') {
      window.gtag = function () {
        window.dataLayer.push(arguments);
      };
    }

    var script = document.createElement('script');
    script.async = true;
    script.src = 'https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(GA_ID);
    script.dataset.optional = 'analytics';
    (document.head || document.documentElement).appendChild(script);

    window.gtag('js', new Date());
    window.gtag('config', GA_ID, {
      allow_google_signals: false,
      allow_ad_personalization_signals: false,
      transport_type: 'beacon'
    });
  }

  window.pgTrack = function pgTrack(eventName, params) {
    if (!isProd || typeof window.gtag !== 'function' || !eventName) return;
    var payload = sanitizeParams(params);
    if (!payload.game) {
      payload.game = detectGameSlug();
    }
    try {
      window.gtag('event', String(eventName).slice(0, 40), payload);
    } catch (_) {
      // Never disrupt gameplay if analytics fails
    }
  };

  if (isProd) {
    window.addEventListener('error', function (ev) {
      if (jsErrorsSent >= MAX_JS_ERRORS) return;
      if (!ev || !ev.message) return;
      jsErrorsSent++;
      var file = '';
      if (ev.filename) {
        try {
          var parts = String(ev.filename).split('/');
          file = parts[parts.length - 1].split('?')[0];
        } catch (_) {
          file = '';
        }
      }
      window.pgTrack('js_error', {
        error_message: String(ev.message).slice(0, 100),
        source_file: file || 'inline',
        line: typeof ev.lineno === 'number' ? ev.lineno : 0
      });
    });
  }
})();

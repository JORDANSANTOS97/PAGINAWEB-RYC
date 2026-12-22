/* RYC SAS — comportamiento en JavaScript puro (sin Angular). */
(function () {
  'use strict';

  /* ---------------------------------------------------------------------
   * Utilidades generales
   * ------------------------------------------------------------------- */

  var ICON_PATHS = {
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6L6 18"/>',
    check: '<path d="M5 12l5 5L20 7"/>',
    download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
    upload: '<path d="M12 16V5M7 10l5-5 5 5M5 20h14"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    shield: '<path d="M12 3l8 3v6c0 4.6-3.4 7.7-8 9-4.6-1.3-8-4.4-8-9V6z"/><path d="M9 12l2 2 4-4"/>',
    gauge: '<path d="M4 16a8 8 0 1 1 16 0"/><path d="M12 14l4-4"/><circle cx="12" cy="15" r="1.5"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>',
  };

  function iconMarkup(name, size) {
    var inner = ICON_PATHS[name] || '';
    var s = size || 20;
    return (
      '<app-icon data-comp="icon"><span class="icon">' +
      '<svg width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" ' +
      'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' +
      inner + '</svg></span></app-icon>'
    );
  }

  function escapeHtml(value) {
    return String(value)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#039;');
  }

  function updateSignalBars(container, state) {
    if (!container) return;
    var bars = container.querySelector('.signal-bars');
    if (bars) {
      bars.className = 'signal-bars signal-bars--' + state;
    }
  }

  function abortError() {
    try {
      return new DOMException('Aborted', 'AbortError');
    } catch (error) {
      var err = new Error('Aborted');
      err.name = 'AbortError';
      return err;
    }
  }

  /* ---------------------------------------------------------------------
   * Estado de conexión del navegador (compartido por footer y velocidad)
   * ------------------------------------------------------------------- */

  var network = {
    online: null,
    listeners: [],
    onChange: function (fn) {
      this.listeners.push(fn);
    },
    set: function (value) {
      if (this.online === value) return;
      this.online = value;
      this.listeners.forEach(function (fn) {
        fn(value);
      });
    },
    init: function () {
      var self = this;
      if (typeof navigator === 'undefined') return;
      this.set(navigator.onLine);
      window.addEventListener('online', function () {
        self.set(true);
      });
      window.addEventListener('offline', function () {
        self.set(false);
      });
    },
  };

  /* ---------------------------------------------------------------------
   * Pantalla de carga inicial
   * ------------------------------------------------------------------- */

  function initLoader() {
    var root = document.documentElement;
    var loader = document.querySelector('.ryc-loader');
    if (!loader) {
      root.classList.remove('ryc-is-loading');
      return;
    }

    var LOADER_MIN_VISIBLE_MS = 850;
    var LOADER_MAX_WAIT_MS = 2400;
    var LOADER_EXIT_MS = 420;
    var startedAt = performance.now();
    var scheduled = false;
    var leaving = false;
    var hideTimer;
    var removeTimer;

    root.classList.add('ryc-is-loading');

    function removeLoader() {
      var host = loader.closest('app-loading-screen') || loader;
      if (host && host.parentNode) {
        host.parentNode.removeChild(host);
      }
      root.classList.remove('ryc-is-loading');
    }

    function dismiss() {
      if (leaving) return;
      if (getComputedStyle(loader).visibility === 'hidden') {
        removeLoader();
        return;
      }
      leaving = true;
      loader.classList.add('ryc-loader--leaving');
      removeTimer = window.setTimeout(removeLoader, LOADER_EXIT_MS);
    }

    function scheduleDismiss() {
      if (scheduled) return;
      scheduled = true;
      var elapsed = performance.now() - startedAt;
      hideTimer = window.setTimeout(dismiss, Math.max(0, LOADER_MIN_VISIBLE_MS - elapsed));
    }

    function onWindowLoad() {
      scheduleDismiss();
    }

    if (document.readyState === 'complete') {
      scheduleDismiss();
    } else {
      window.addEventListener('load', onWindowLoad, { once: true });
    }

    window.setTimeout(scheduleDismiss, LOADER_MAX_WAIT_MS);

    // En caso de navegaciones bfcache o recargas raras, limpiamos referencias.
    window.addEventListener('pageshow', function () {
      if (!document.body.contains(loader)) {
        window.clearTimeout(hideTimer);
        window.clearTimeout(removeTimer);
      }
    });
  }

  /* ---------------------------------------------------------------------
   * Cabecera, menús de escritorio y drawer móvil
   * ------------------------------------------------------------------- */

  function initHeader() {
    var headerEl = document.querySelector('.site-header');
    var headerHost = document.querySelector('app-header');
    if (!headerEl) return;

    var canHover =
      typeof window.matchMedia === 'function'
        ? window.matchMedia('(hover: hover) and (pointer: fine)')
        : null;
    var menuItems = Array.prototype.slice.call(document.querySelectorAll('[data-menu-item]'));
    var openMenu = null;
    var drawerOpen = false;
    var mobileSection = null;

    var backdrop = document.querySelector('[data-drawer-backdrop]');
    var drawer = document.querySelector('[data-drawer]');
    var drawerOpenBtn = document.querySelector('[data-drawer-open]');
    var drawerCloseBtn = document.querySelector('[data-drawer-close]');
    var drawerLinks = Array.prototype.slice.call(document.querySelectorAll('[data-drawer-link]'));
    var drawerToggles = Array.prototype.slice.call(document.querySelectorAll('[data-drawer-toggle]'));
    var drawerSections = Array.prototype.slice.call(document.querySelectorAll('[data-drawer-section]'));

    var FOCUSABLE =
      'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

    function renderMenu() {
      menuItems.forEach(function (item) {
        var id = item.getAttribute('data-menu-item');
        var isOpen = openMenu === id;
        var trigger = item.querySelector('[data-menu-trigger]');
        var panel = item.querySelector('.nav-panel');
        item.classList.toggle('is-open', isOpen);
        if (panel) panel.hidden = !isOpen;
        if (trigger) trigger.setAttribute('aria-expanded', String(isOpen));
      });
    }

    function setOpenMenu(id) {
      openMenu = id;
      renderMenu();
    }

    function onScroll() {
      headerEl.classList.toggle('site-header--scrolled', window.scrollY > 16);
    }

    menuItems.forEach(function (item) {
      var id = item.getAttribute('data-menu-item');
      var trigger = item.querySelector('[data-menu-trigger]');

      item.addEventListener('mouseenter', function () {
        if (canHover && canHover.matches) {
          setOpenMenu(id);
        }
      });

      item.addEventListener('mouseleave', function () {
        if (canHover && canHover.matches) {
          setOpenMenu(null);
        }
      });

      if (trigger) {
        trigger.addEventListener('click', function (event) {
          event.stopPropagation();
          var keepOpen = !!(canHover && canHover.matches) && event.detail > 0;
          setOpenMenu(openMenu === id && !keepOpen ? null : id);
        });
      }
    });

    // Cerrar el menú al pulsar enlaces del panel o el logotipo.
    Array.prototype.slice
      .call(headerEl.querySelectorAll('.nav-panel a, .site-header__brand'))
      .forEach(function (link) {
        link.addEventListener('click', function () {
          setOpenMenu(null);
        });
      });

    document.addEventListener('click', function (event) {
      if (openMenu === null) return;
      var target = event.target;
      if (target && headerEl && !headerEl.contains(target)) {
        setOpenMenu(null);
      }
    });

    /* Drawer móvil ------------------------------------------------------- */

    function getFocusables() {
      if (!drawer) return [];
      return Array.prototype.slice.call(drawer.querySelectorAll(FOCUSABLE)).filter(function (el) {
        return !el.closest('[hidden]') && el.getClientRects().length > 0;
      });
    }

    function renderDrawer() {
      if (backdrop) backdrop.hidden = !drawerOpen;
      if (drawer) drawer.hidden = !drawerOpen;
      if (drawerOpenBtn) drawerOpenBtn.setAttribute('aria-expanded', String(drawerOpen));
      drawerToggles.forEach(function (toggle) {
        var id = toggle.getAttribute('data-drawer-toggle');
        toggle.setAttribute('aria-expanded', String(mobileSection === id));
      });
      drawerSections.forEach(function (section) {
        var id = section.getAttribute('data-drawer-section');
        section.hidden = mobileSection !== id;
      });
    }

    function openDrawer() {
      mobileSection = null;
      setOpenMenu(null);
      drawerOpen = true;
      document.body.style.overflow = 'hidden';
      renderDrawer();
      window.setTimeout(function () {
        if (!drawer) return;
        var first = getFocusables()[0];
        (first || drawer).focus();
      }, 0);
    }

    function closeDrawer(returnFocus) {
      if (!drawerOpen) return;
      drawerOpen = false;
      mobileSection = null;
      document.body.style.overflow = '';
      renderDrawer();
      if (returnFocus !== false && drawerOpenBtn) {
        drawerOpenBtn.focus();
      }
    }

    if (drawerOpenBtn) {
      drawerOpenBtn.addEventListener('click', function () {
        openDrawer();
      });
    }
    if (backdrop) {
      backdrop.addEventListener('click', function () {
        closeDrawer();
      });
    }
    if (drawerCloseBtn) {
      drawerCloseBtn.addEventListener('click', function () {
        closeDrawer();
      });
    }
    drawerLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        closeDrawer(false);
      });
    });
    drawerToggles.forEach(function (toggle) {
      toggle.addEventListener('click', function () {
        var id = toggle.getAttribute('data-drawer-toggle');
        mobileSection = mobileSection === id ? null : id;
        renderDrawer();
      });
    });

    function trapFocus(event) {
      if (!drawer) return;
      var focusables = getFocusables();
      if (focusables.length === 0) return;
      var first = focusables[0];
      var last = focusables[focusables.length - 1];
      var active = document.activeElement;

      if (event.shiftKey && (active === first || !drawer.contains(active))) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && active === last) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape') {
        if (drawerOpen) {
          closeDrawer();
        } else if (openMenu !== null) {
          setOpenMenu(null);
        }
        return;
      }
      if (event.key === 'Tab' && drawerOpen) {
        trapFocus(event);
      }
    });

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    renderMenu();
    renderDrawer();

    // Exponer cierre para enlaces con navegación por hash.
    if (headerHost) {
      headerHost.addEventListener('click', function (event) {
        var target = event.target;
        if (target && target.closest && target.closest('.nav-panel a')) {
          setOpenMenu(null);
        }
      });
    }
  }

  /* ---------------------------------------------------------------------
   * Footer: estado de red
   * ------------------------------------------------------------------- */

  function initFooter() {
    var status = document.querySelector('.site-footer__status');
    if (!status) return;
    var labelEl = Array.prototype.slice.call(status.children).find(function (child) {
      return child.tagName === 'SPAN';
    });

    function applyNetwork(online) {
      var state = online === null ? 'checking' : online ? 'online' : 'offline';
      updateSignalBars(status, state);
      status.classList.toggle('site-footer__status--offline', state === 'offline');
      if (labelEl) {
        labelEl.textContent =
          online === null ? 'Estado de red' : online ? 'En línea' : 'Sin conexión';
      }
    }

    network.onChange(applyNetwork);
    applyNetwork(network.online);
  }

  /* ---------------------------------------------------------------------
   * Efecto de nieve (1 de diciembre a 1 de enero)
   * ------------------------------------------------------------------- */

  function initSnow() {
    var now = new Date();
    var start = new Date(now.getFullYear(), 11, 1, 0, 0, 0);
    var end = new Date(now.getFullYear() + 1, 0, 1, 0, 0, 0);
    if (!(now >= start && now < end)) return;
    if (typeof document === 'undefined' || !document.body) return;

    var container = document.createElement('div');
    container.className = 'snow-container';
    container.setAttribute('aria-hidden', 'true');
    document.body.appendChild(container);

    for (var i = 0; i < 60; i += 1) {
      var flake = document.createElement('div');
      flake.className = 'snowflake';
      flake.setAttribute('aria-hidden', 'true');

      var size = 4 + Math.random() * 14;
      flake.style.width = size + 'px';
      flake.style.height = size + 'px';
      flake.style.left = Math.random() * 100 + '%';
      flake.style.top = Math.random() * 100 + 'vh';
      flake.textContent = '❅';

      var duration = 6 + Math.random() * 15;
      var delay = -(Math.random() * 20);
      var speed = 0.3 + Math.random() * 0.7;
      flake.style.animationDuration = duration + 's';
      flake.style.animationDelay = delay + 's';
      flake.style.setProperty('--fall-speed', String(speed));

      var scale = 0.5 + Math.random() * 0.8;
      flake.style.transform = 'scale(' + scale + ')';
      var rotate = Math.random() * 360;
      flake.style.transform += ' rotate(' + rotate + 'deg)';
      var opacity = 0.3 + Math.random() * 0.7;
      flake.style.opacity = opacity.toString();

      container.appendChild(flake);
    }
  }

  /* ---------------------------------------------------------------------
   * Test de Velocidad (nPerf + medición real con Cloudflare)
   * ------------------------------------------------------------------- */

  function initVelocidad() {
    var root = document.querySelector('app-velocidad');
    if (!root) return;

    // Constantes del test (idénticas a la aplicación original)
    var DOWNLOAD_URL = 'https://speed.cloudflare.com/__down?bytes=';
    var UPLOAD_URL = 'https://speed.cloudflare.com/__up';
    var MIB = 1024 * 1024;
    var DOWNLOAD_WINDOW_BYTES = 100 * MIB;
    var DOWNLOAD_WINDOW_MS = 12000;
    var DOWNLOAD_WARMUP_MS = 600;
    var LOAD_DOWNLOAD_BYTES = 20 * MIB;
    var UPLOAD_CHUNK_BYTES = MIB;
    var UPLOAD_WINDOW_MS = 6000;
    var UPLOAD_MAX_CHUNKS = 32;
    var LATENCY_SAMPLES = 14;
    var LATENCY_LOAD_SAMPLES = 10;
    var PROGRESS_INTERVAL_MS = 150;
    var PROBE_TIMEOUT_MS = 5000;
    var MAX_CHART_SAMPLES = 400;
    var ONBOARDING_KEY = 'ryc.speed.onboarding.v1';
    var COPY_RESET_MS = 2400;

    var DATE_OPTIONS = {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit',
    };

    // Elementos del DOM
    var elNow = root.querySelector('[data-vel-now]');
    var elEngine = root.querySelector('[data-vel-engine]');
    var elOffline = root.querySelector('[data-vel-offline]');
    var elOnboarding = root.querySelector('[data-vel-onboarding]');
    var elDismissOnboarding = root.querySelector('[data-vel-dismiss-onboarding]');
    var stepEls = Array.prototype.slice.call(root.querySelectorAll('[data-vel-step]'));
    var stepDotEls = Array.prototype.slice.call(root.querySelectorAll('[data-vel-step-dot]'));
    var gaugeEl = root.querySelector('[data-vel-gauge]');
    var gaugeSvg = root.querySelector('[data-vel-gauge-svg]');
    var gaugeArc = root.querySelector('[data-vel-gauge-arc]');
    var gaugeLabelEl = root.querySelector('[data-vel-gauge-label]');
    var gaugeValueEl = root.querySelector('[data-vel-gauge-value]');
    var gaugeUnitEl = root.querySelector('[data-vel-gauge-unit]');
    var chartEl = root.querySelector('[data-vel-chart]');
    var chartPlot = root.querySelector('[data-vel-chart-plot]');
    var chartScale = root.querySelector('[data-vel-chart-scale]');
    var scanEl = root.querySelector('[data-vel-scan]');
    var progressEl = root.querySelector('[data-vel-progress]');
    var trackEl = root.querySelector('[data-vel-track]');
    var barEl = root.querySelector('[data-vel-bar]');
    var statusEl = root.querySelector('[data-vel-status]');
    var startBtn = root.querySelector('[data-vel-start]');
    var startLabel = root.querySelector('[data-vel-start-label]');
    var cancelBtn = root.querySelector('[data-vel-cancel]');
    var resultsEl = root.querySelector('[data-vel-results]');
    var ctaEl = root.querySelector('[data-vel-cta]');
    var copyBtn = root.querySelector('[data-vel-copy]');
    var copyIconEl = root.querySelector('[data-vel-copy-icon]');
    var copyLabelEl = root.querySelector('[data-vel-copy-label]');
    var stabilityValue = root.querySelector('[data-vel-stability-value]');
    var stabilityFill = root.querySelector('[data-vel-stability-fill]');
    var issuesWrap = root.querySelector('[data-vel-issues-wrap]');
    var issuesList = root.querySelector('[data-vel-issues]');
    var diagSpans = Array.prototype.slice.call(root.querySelectorAll('[data-diag]'));
    var resultEls = {};
    Array.prototype.slice.call(root.querySelectorAll('[data-vel-result]')).forEach(function (el) {
      resultEls[el.getAttribute('data-vel-result')] = el;
    });
    var stepIcons = ['clock', 'download', 'upload'];

    // Estado del test
    var now = dateLabel(new Date());
    var phase = 'idle';
    var liveMbps = null;
    var liveLatency = null;
    var progress = 0;
    var showOnboarding = true;
    var copyState = 'idle';
    var errorMessage = null;

    var idleLatency = null;
    var loadedLatency = null;
    var latencySamples = [];
    var failedProbes = 0;
    var totalProbes = 0;
    var downloadAvg = null;
    var downloadMax = null;
    var downloadSamples = [];
    var uploadAvg = null;
    var uploadMax = null;
    var uploadSamples = [];

    var abortController = null;
    var runId = 0;
    var clockId = null;
    var copyResetId = null;

    /* Fechas, formato y cálculos --------------------------------------- */

    function dateLabel(date) {
      var text = date.toLocaleDateString('es-CO', DATE_OPTIONS);
      return text.charAt(0).toUpperCase() + text.slice(1);
    }

    function median(values) {
      if (values.length === 0) return null;
      var sorted = values.slice().sort(function (a, b) {
        return a - b;
      });
      var mid = Math.floor(sorted.length / 2);
      return sorted.length % 2 === 0 ? (sorted[mid - 1] + sorted[mid]) / 2 : sorted[mid];
    }

    function delay(ms, signal) {
      return new Promise(function (resolve, reject) {
        if (signal.aborted) {
          reject(abortError());
          return;
        }
        var id = setTimeout(function () {
          signal.removeEventListener('abort', onAbort);
          resolve();
        }, ms);
        var onAbort = function () {
          clearTimeout(id);
          reject(abortError());
        };
        signal.addEventListener('abort', onAbort, { once: true });
      });
    }

    function isRunning() {
      return phase === 'latency' || phase === 'download' || phase === 'upload';
    }

    function isDone() {
      return phase === 'done';
    }

    function progressPercent() {
      return Math.round(Math.min(1, Math.max(0, progress)) * 100);
    }

    function networkState() {
      if (network.online === false) return 'offline';
      if (isRunning()) return 'active';
      return network.online === null ? 'checking' : 'online';
    }

    function formatSpeed(value) {
      if (value === null || !Number.isFinite(value)) return '—';
      return value >= 100 ? value.toFixed(0) : value.toFixed(1);
    }

    function formatInteger(value) {
      if (value === null || !Number.isFinite(value)) return '—';
      return Math.round(value).toString();
    }

    function rateMbps(bytes, elapsedMs) {
      if (bytes <= 0 || elapsedMs <= 0) return 0;
      return (bytes * 8) / (elapsedMs / 1000) / 1000000;
    }

    function stdDev(values) {
      if (values.length < 2) return 0;
      var mean =
        values.reduce(function (a, b) {
          return a + b;
        }, 0) / values.length;
      var variance =
        values.reduce(function (a, b) {
          return a + Math.pow(b - mean, 2);
        }, 0) / values.length;
      return Math.sqrt(variance);
    }

    function niceCeil(value) {
      if (value <= 0) return 10;
      var exp = Math.floor(Math.log10(value));
      var base = Math.pow(10, exp);
      var n = value / base;
      var step = n <= 1 ? 1 : n <= 2 ? 2 : n <= 5 ? 5 : 10;
      return step * base;
    }

    function jitterMs() {
      if (latencySamples.length < 2) return null;
      var sum = 0;
      for (var i = 1; i < latencySamples.length; i += 1) {
        sum += Math.abs(latencySamples[i] - latencySamples[i - 1]);
      }
      return sum / (latencySamples.length - 1);
    }

    function packetLoss() {
      if (totalProbes === 0) return null;
      return (failedProbes / totalProbes) * 100;
    }

    function jitterDisplay() {
      var value = jitterMs();
      return value === null ? '—' : (Math.round(value * 10) / 10).toString();
    }

    function packetLossDisplay() {
      var value = packetLoss();
      return value === null ? '—' : value.toFixed(1);
    }

    function stabilityPercent() {
      if (downloadAvg === null || downloadAvg <= 0) return 0;
      var cv = stdDev(downloadSamples) / downloadAvg;
      var cvScore = Math.max(0, Math.min(1, 1 - cv));

      var jitter = jitterMs();
      var jitterScore =
        jitter === null
          ? 1
          : jitter < 15
            ? 1
            : jitter < 30
              ? 0.85
              : jitter < 60
                ? 0.6
                : jitter < 120
                  ? 0.35
                  : 0.15;

      var loss = packetLoss();
      var lossScore = loss === null ? 1 : loss === 0 ? 1 : loss < 1 ? 0.8 : loss < 5 ? 0.5 : 0.2;

      return Math.round((cvScore * 0.4 + jitterScore * 0.35 + lossScore * 0.25) * 100);
    }

    function stabilityClass() {
      var s = stabilityPercent();
      if (s >= 80) return 'good';
      if (s >= 60) return 'moderate';
      return 'bad';
    }

    function stabilityText() {
      var s = stabilityPercent();
      if (s >= 80) return 'Excelente';
      if (s >= 60) return 'Buena';
      if (s >= 40) return 'Moderada';
      return 'Deficiente';
    }

    function chartMax() {
      var peak = 0;
      downloadSamples.concat(uploadSamples).forEach(function (value) {
        if (value > peak) peak = value;
      });
      return niceCeil(peak);
    }

    function toBand(values, max, x0, x1, type) {
      if (values.length === 0) return [];
      var width = x1 - x0;
      return values.map(function (value, index) {
        return {
          x: values.length === 1 ? x0 : x0 + (index / (values.length - 1)) * width,
          y: Math.max(0, Math.min(100, 100 - (value / max) * 100)),
          type: type,
        };
      });
    }

    function flowPoints() {
      var max = chartMax();
      return toBand(downloadSamples, max, 8, 188, 'download').concat(
        toBand(uploadSamples, max, 212, 392, 'upload')
      );
    }

    function downloadPoints() {
      return flowPoints().filter(function (p) {
        return p.type === 'download';
      });
    }

    function uploadPoints() {
      return flowPoints().filter(function (p) {
        return p.type === 'upload';
      });
    }

    function buildPath(points) {
      if (points.length === 0) return '';
      if (points.length === 1) {
        return 'M ' + points[0].x + ' ' + points[0].y + ' L ' + points[0].x + ' ' + points[0].y;
      }
      var path = 'M ' + points[0].x + ' ' + points[0].y;
      for (var i = 1; i < points.length; i += 1) {
        path += ' L ' + points[i].x + ' ' + points[i].y;
      }
      return path;
    }

    function areaPath(points) {
      if (points.length === 0) return '';
      var line = buildPath(points);
      var first = points[0];
      var last = points[points.length - 1];
      return line + ' L ' + last.x + ' 100 L ' + first.x + ' 100 Z';
    }

    function activeStep() {
      switch (phase) {
        case 'latency':
          return 0;
        case 'download':
          return 1;
        case 'upload':
          return 2;
        case 'done':
          return 3;
        default:
          return -1;
      }
    }

    function gaugeLabel() {
      switch (phase) {
        case 'latency':
          return 'Latencia';
        case 'download':
          return 'Descarga';
        case 'upload':
          return 'Carga';
        case 'done':
          return 'Descarga';
        default:
          return 'Listo';
      }
    }

    function gaugeUnit() {
      return phase === 'latency' ? 'ms' : 'Mbps';
    }

    function gaugeValue() {
      switch (phase) {
        case 'latency':
          return idleLatency !== null ? idleLatency : liveLatency;
        case 'download':
        case 'upload':
          return liveMbps;
        case 'done':
          return downloadAvg;
        default:
          return null;
      }
    }

    function gaugeText() {
      var value = gaugeValue();
      if (value === null || !Number.isFinite(value)) return '—';
      return phase === 'latency' ? formatInteger(value) : formatSpeed(value);
    }

    function gaugeFraction() {
      var value = gaugeValue();
      if (value === null || !Number.isFinite(value)) return 0;
      if (phase === 'latency') return Math.min(1, value / 200);
      return Math.max(0, Math.min(1, value / chartMax()));
    }

    function gaugeDash() {
      return (gaugeFraction() * 100).toFixed(2) + ' 100';
    }

    function networkIssues() {
      var issues = [];
      var dl = downloadAvg;
      var ul = uploadAvg;
      var lat = idleLatency;
      var jit = jitterMs();
      var loss = packetLoss();

      if (dl !== null && dl < 10) issues.push('Posibles dificultades con archivos adjuntos grandes');
      if (lat !== null && lat > 100) issues.push('Navegación con ralentizaciones');
      if (jit !== null && jit > 25) issues.push('Streaming de música posible con interrupciones');
      if (dl !== null && dl < 5) issues.push('Vídeos entrecortados o calidad muy baja');
      if (jit !== null && jit > 40) issues.push('Interrupciones frecuentes de audio/vídeo');
      if (ul !== null && ul < 1) issues.push('Transferencias muy lentas o fallos frecuentes');
      if (loss !== null && loss > 1) issues.push('Pérdida de paquetes detectada en la prueba');
      if (lat !== null && lat > 150)
        issues.push('Latencia significativa, experiencia de juego degradada');

      return issues;
    }

    function statusText() {
      switch (phase) {
        case 'idle':
          return 'Pulsa «Iniciar test» para medir tu conexión.';
        case 'latency':
          return 'Midiendo latencia y pérdida de paquetes…';
        case 'download':
          return 'Midiendo descarga… ' + formatSpeed(liveMbps) + ' Mbps';
        case 'upload':
          return 'Midiendo carga… ' + formatSpeed(liveMbps) + ' Mbps';
        case 'done':
          return 'Test completado. Puedes repetirlo cuando quieras.';
        case 'cancelled':
          return 'Test cancelado. Puedes iniciarlo de nuevo cuando quieras.';
        default:
          return (
            errorMessage || 'No pudimos completar el test. Revisa tu conexión e inténtalo de nuevo.'
          );
      }
    }

    function copyLabel() {
      if (copyState === 'copied') return 'Resultados copiados';
      if (copyState === 'error') return 'No se pudo copiar';
      return 'Copiar resultados';
    }

    function copyIcon() {
      if (copyState === 'copied') return 'check';
      if (copyState === 'error') return 'close';
      return 'copy';
    }

    function buildResultsSummary() {
      return [
        'Test de velocidad — R&C Redes y Comunicaciones',
        'Fecha: ' + now,
        'Descarga: ' +
          formatSpeed(downloadAvg) +
          ' Mbps promedio · ' +
          formatSpeed(downloadMax) +
          ' Mbps máximo',
        'Carga: ' +
          formatSpeed(uploadAvg) +
          ' Mbps promedio · ' +
          formatSpeed(uploadMax) +
          ' Mbps máximo',
        'Latencia: ' +
          formatInteger(idleLatency) +
          ' ms · Jitter: ' +
          jitterDisplay() +
          ' ms',
        'Latencia bajo carga: ' +
          formatInteger(loadedLatency) +
          ' ms · Pérdida de paquetes: ' +
          packetLossDisplay() +
          '%',
        'Estabilidad: ' + stabilityText() + ' (' + stabilityPercent() + '%)',
      ].join('\n');
    }

    /* Render del DOM ---------------------------------------------------- */

    function renderSteps() {
      var active = activeStep();
      stepEls.forEach(function (item, index) {
        item.classList.toggle('is-active', active === index);
        item.classList.toggle('is-done', active > index);
      });
      stepDotEls.forEach(function (dot, index) {
        dot.innerHTML =
          active > index ? iconMarkup('check', 13) : iconMarkup(stepIcons[index], 14);
      });
    }

    function renderGauge() {
      if (!gaugeEl) return;
      var runningNow = isRunning();
      gaugeEl.classList.toggle('is-running', runningNow);
      var text = gaugeText();
      var unit = gaugeUnit();
      if (gaugeSvg) gaugeSvg.setAttribute('aria-label', 'Medición actual: ' + text + ' ' + unit);
      if (gaugeArc) gaugeArc.style.setProperty('stroke-dasharray', gaugeDash());
      if (gaugeLabelEl) gaugeLabelEl.textContent = gaugeLabel();
      if (gaugeValueEl) gaugeValueEl.textContent = text;
      if (gaugeUnitEl) gaugeUnitEl.textContent = unit;
    }

    function chartSvgMarkup() {
      var downloadPath = buildPath(downloadPoints());
      var uploadPath = buildPath(uploadPoints());
      var downloadArea = areaPath(downloadPoints());
      var uploadArea = areaPath(uploadPoints());
      return (
        '<svg class="live-chart__svg" viewBox="0 0 400 110" preserveAspectRatio="none" aria-hidden="true">' +
        '<defs>' +
        '<linearGradient id="area-download" x1="0%" y1="0%" x2="0%" y2="100%">' +
        '<stop offset="0%" stop-color="#334eac" stop-opacity="0.34" />' +
        '<stop offset="100%" stop-color="#334eac" stop-opacity="0" />' +
        '</linearGradient>' +
        '<linearGradient id="area-upload" x1="0%" y1="0%" x2="0%" y2="100%">' +
        '<stop offset="0%" stop-color="#7096d1" stop-opacity="0.34" />' +
        '<stop offset="100%" stop-color="#7096d1" stop-opacity="0" />' +
        '</linearGradient>' +
        '</defs>' +
        '<g class="live-chart__grid">' +
        '<line x1="0" y1="25" x2="400" y2="25" />' +
        '<line x1="0" y1="50" x2="400" y2="50" />' +
        '<line x1="0" y1="75" x2="400" y2="75" />' +
        '<line x1="0" y1="100" x2="400" y2="100" />' +
        '</g>' +
        '<line class="live-chart__split" x1="200" y1="0" x2="200" y2="110" />' +
        '<path class="live-chart__area live-chart__area--download" fill="url(#area-download)" d="' +
        escapeHtml(downloadArea) +
        '" />' +
        '<path class="live-chart__area live-chart__area--upload" fill="url(#area-upload)" d="' +
        escapeHtml(uploadArea) +
        '" />' +
        '<path class="live-chart__line live-chart__line--download" d="' +
        escapeHtml(downloadPath) +
        '" />' +
        '<path class="live-chart__line live-chart__line--upload" d="' +
        escapeHtml(uploadPath) +
        '" />' +
        '</svg>'
      );
    }

    function placeholderElement() {
      var placeholder = document.createElement('div');
      placeholder.className = 'live-chart__placeholder';
      placeholder.setAttribute('aria-hidden', 'true');
      placeholder.innerHTML = '<span></span><span></span><span></span><span></span><span></span>';
      return placeholder;
    }

    function renderChart() {
      if (!chartEl || !chartPlot) return;
      var runningNow = isRunning();
      var points = flowPoints();
      var hasData = points.length > 1;
      var max = chartMax();

      chartEl.classList.toggle('is-running', runningNow);
      if (chartScale) chartScale.textContent = 'Escala · ' + max + ' Mbps';

      var svg = chartPlot.querySelector('.live-chart__svg');
      var placeholder = chartPlot.querySelector('.live-chart__placeholder');

      if (hasData) {
        if (placeholder && placeholder.parentNode) placeholder.parentNode.removeChild(placeholder);
        if (!svg) {
          var wrapper = document.createElement('div');
          wrapper.innerHTML = chartSvgMarkup();
          var newSvg = wrapper.firstElementChild;
          if (newSvg) {
            if (scanEl && scanEl.parentNode === chartPlot) {
              chartPlot.insertBefore(newSvg, scanEl);
            } else {
              chartPlot.appendChild(newSvg);
            }
            svg = newSvg;
          }
        }
        if (svg) {
          var areaDownload = svg.querySelector('.live-chart__area--download');
          var areaUpload = svg.querySelector('.live-chart__area--upload');
          var lineDownload = svg.querySelector('.live-chart__line--download');
          var lineUpload = svg.querySelector('.live-chart__line--upload');
          if (areaDownload) areaDownload.setAttribute('d', areaPath(downloadPoints()));
          if (areaUpload) areaUpload.setAttribute('d', areaPath(uploadPoints()));
          if (lineDownload) lineDownload.setAttribute('d', buildPath(downloadPoints()));
          if (lineUpload) lineUpload.setAttribute('d', buildPath(uploadPoints()));
        }
      } else if (svg) {
        if (svg.parentNode) svg.parentNode.removeChild(svg);
        if (!placeholder) {
          var ph = placeholderElement();
          if (scanEl && scanEl.parentNode === chartPlot) {
            chartPlot.insertBefore(ph, scanEl);
          } else {
            chartPlot.appendChild(ph);
          }
        }
      } else if (!placeholder) {
        var ph2 = placeholderElement();
        if (scanEl && scanEl.parentNode === chartPlot) {
          chartPlot.insertBefore(ph2, scanEl);
        } else {
          chartPlot.appendChild(ph2);
        }
      }

      if (scanEl) scanEl.hidden = !runningNow;
    }

    function renderProgress() {
      if (!progressEl) return;
      var runningNow = isRunning();
      var show = runningNow || phase === 'error' || phase === 'cancelled';
      progressEl.hidden = !show;
      var percent = progressPercent();
      if (trackEl) trackEl.setAttribute('aria-valuenow', String(percent));
      if (barEl) barEl.style.width = percent + '%';
      if (statusEl) {
        statusEl.textContent = statusText();
        statusEl.classList.toggle('velocidad__status--error', phase === 'error');
      }
    }

    function renderActions() {
      var runningNow = isRunning();
      if (cancelBtn) cancelBtn.hidden = !runningNow;
      if (startBtn) {
        startBtn.hidden = runningNow;
        startBtn.disabled = networkState() === 'offline';
      }
      if (startLabel) startLabel.textContent = phase === 'done' ? 'Repetir test' : 'Iniciar test';
    }

    function renderDiagnosis() {
      var downloadDisplay = formatSpeed(downloadAvg);
      var uploadDisplay = formatSpeed(uploadAvg);
      var latencyDisplay = formatInteger(idleLatency);
      var jitterDisplayValue = jitterDisplay();
      var lossDisplay = packetLossDisplay();

      var flags = {
        'large-files': downloadDisplay !== '—' && +downloadDisplay < 10,
        navigation:
          (latencyDisplay !== '—' && +latencyDisplay > 100) ||
          (jitterDisplayValue !== '—' && +jitterDisplayValue > 30),
        music:
          (lossDisplay !== '0.0' && +lossDisplay > 0.5) ||
          (jitterDisplayValue !== '—' && +jitterDisplayValue > 25),
        video:
          (downloadDisplay !== '—' && +downloadDisplay < 5) ||
          (latencyDisplay !== '—' && +latencyDisplay > 150),
        interruptions:
          (jitterDisplayValue !== '—' && +jitterDisplayValue > 40) ||
          (lossDisplay !== '0.0' && +lossDisplay > 1),
        uploads:
          (uploadDisplay !== '—' && +uploadDisplay < 1) ||
          (lossDisplay !== '0.0' && +lossDisplay > 0.5),
        latency: latencyDisplay !== '—' && +latencyDisplay > 100,
        gaming:
          (latencyDisplay !== '—' && +latencyDisplay > 50) ||
          (jitterDisplayValue !== '—' && +jitterDisplayValue > 20),
      };

      diagSpans.forEach(function (span) {
        span.classList.toggle('highlight-bad', !!flags[span.getAttribute('data-diag')]);
      });
    }

    function renderResults() {
      var done = isDone();
      if (resultsEl) resultsEl.hidden = !done;
      if (ctaEl) ctaEl.hidden = !done;

      if (resultEls['max-download'])
        resultEls['max-download'].textContent = formatSpeed(downloadMax) + ' Mbps';
      if (resultEls['avg-download'])
        resultEls['avg-download'].textContent = formatSpeed(downloadAvg) + ' Mbps';
      if (resultEls['max-upload'])
        resultEls['max-upload'].textContent = formatSpeed(uploadMax) + ' Mbps';
      if (resultEls['avg-upload'])
        resultEls['avg-upload'].textContent = formatSpeed(uploadAvg) + ' Mbps';
      if (resultEls.latency)
        resultEls.latency.textContent = formatInteger(idleLatency) + ' ms';
      if (resultEls.jitter) resultEls.jitter.textContent = jitterDisplay() + ' ms';
      if (resultEls['packet-loss'])
        resultEls['packet-loss'].textContent = packetLossDisplay() + '%';
      if (resultEls['load-latency'])
        resultEls['load-latency'].textContent = formatInteger(loadedLatency) + ' ms';

      var percent = stabilityPercent();
      var sClass = stabilityClass();
      if (stabilityValue) {
        stabilityValue.textContent = stabilityText() + ' · ' + percent + '%';
        stabilityValue.classList.toggle('good', sClass === 'good');
        stabilityValue.classList.toggle('moderate', sClass === 'moderate');
        stabilityValue.classList.toggle('bad', sClass === 'bad');
      }
      if (stabilityFill) stabilityFill.style.width = percent + '%';

      var issues = networkIssues();
      if (issuesWrap) issuesWrap.hidden = issues.length === 0;
      if (issuesList) {
        issuesList.innerHTML = issues
          .map(function (issue) {
            return (
              '<div class="issue-item">' +
              iconMarkup('shield', 14) +
              '<span>' +
              escapeHtml(issue) +
              '</span></div>'
            );
          })
          .join('');
      }

      if (copyBtn) {
        copyBtn.classList.toggle('is-copied', copyState === 'copied');
        copyBtn.classList.toggle('is-error', copyState === 'error');
      }
      if (copyIconEl) copyIconEl.innerHTML = iconMarkup(copyIcon(), 16);
      if (copyLabelEl) copyLabelEl.textContent = copyLabel();
    }

    function render() {
      var state = networkState();
      if (elEngine) {
        updateSignalBars(elEngine, state);
        elEngine.classList.toggle('velocidad__engine--offline', state === 'offline');
      }
      if (elOffline) elOffline.hidden = state !== 'offline';
      if (elOnboarding) elOnboarding.hidden = !showOnboarding;

      renderSteps();
      renderGauge();
      renderChart();
      renderProgress();
      renderActions();
      renderResults();
      renderDiagnosis();
    }

    /* Reloj ------------------------------------------------------------- */

    function startClock() {
      now = dateLabel(new Date());
      if (elNow) elNow.textContent = now;
      clockId = window.setInterval(function () {
        now = dateLabel(new Date());
        if (elNow) elNow.textContent = now;
      }, 1000);
    }

    /* Reset y copia de resultados -------------------------------------- */

    function clearCopyReset() {
      if (copyResetId !== null) {
        window.clearTimeout(copyResetId);
      }
      copyResetId = null;
    }

    function scheduleCopyReset() {
      clearCopyReset();
      copyResetId = window.setTimeout(function () {
        copyState = 'idle';
        copyResetId = null;
        render();
      }, COPY_RESET_MS);
    }

    function resetResults() {
      clearCopyReset();
      copyState = 'idle';
      errorMessage = null;
      idleLatency = null;
      loadedLatency = null;
      latencySamples = [];
      failedProbes = 0;
      totalProbes = 0;
      downloadAvg = null;
      downloadMax = null;
      downloadSamples = [];
      uploadAvg = null;
      uploadMax = null;
      uploadSamples = [];
      liveMbps = null;
      liveLatency = null;
      progress = 0;
    }

    function copyWithTextarea(text) {
      if (typeof document === 'undefined') {
        throw new Error('El portapapeles no está disponible.');
      }
      var textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.top = '0';
      textarea.style.left = '-9999px';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      var copied = document.execCommand('copy');
      textarea.remove();
      if (!copied) {
        throw new Error('No se pudo copiar el resumen.');
      }
    }

    function copyResults() {
      var summary = buildResultsSummary();
      var copied = false;

      function finish(ok) {
        copyState = ok ? 'copied' : 'error';
        scheduleCopyReset();
        render();
      }

      var clipboardPromise;
      try {
        if (typeof navigator !== 'undefined' && navigator.clipboard && navigator.clipboard.writeText) {
          clipboardPromise = navigator.clipboard.writeText(summary);
        }
      } catch (error) {
        clipboardPromise = null;
      }

      if (clipboardPromise && typeof clipboardPromise.then === 'function') {
        clipboardPromise
          .then(function () {
            finish(true);
          })
          .catch(function () {
            var fallbackOk = false;
            try {
              copyWithTextarea(summary);
              fallbackOk = true;
            } catch (error) {
              fallbackOk = false;
            }
            finish(fallbackOk);
          });
      } else {
        var fallbackOk = false;
        try {
          copyWithTextarea(summary);
          fallbackOk = true;
        } catch (error) {
          fallbackOk = false;
        }
        finish(fallbackOk);
      }
    }

    function dismissOnboarding() {
      showOnboarding = false;
      try {
        window.localStorage.setItem(ONBOARDING_KEY, 'dismissed');
      } catch (error) {
        // Si el navegador bloquea el almacenamiento, se oculta solo en esta visita.
      }
      render();
    }

    function scrollToResults() {
      requestAnimationFrame(function () {
        if (!resultsEl) return;
        var reduceMotion =
          typeof window.matchMedia === 'function' &&
          window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        resultsEl.scrollIntoView({
          behavior: reduceMotion ? 'auto' : 'smooth',
          block: 'start',
        });
      });
    }

    /* Sondas y mediciones reales ---------------------------------------- */

    function probe(url, signal) {
      var controller = new AbortController();
      var onAbort = function () {
        controller.abort();
      };
      if (signal.aborted) {
        controller.abort();
      } else {
        signal.addEventListener('abort', onAbort, { once: true });
      }
      var timer = setTimeout(function () {
        controller.abort();
      }, PROBE_TIMEOUT_MS);
      var startedAt = performance.now();
      return fetch(url, { cache: 'no-store', signal: controller.signal })
        .then(function (response) {
          if (!response.ok) {
            throw new Error('Respuesta HTTP ' + response.status);
          }
          return response.arrayBuffer();
        })
        .then(function () {
          return performance.now() - startedAt;
        })
        .finally(function () {
          clearTimeout(timer);
          signal.removeEventListener('abort', onAbort);
        });
    }

    async function measureLatency(signal, onSample) {
      // Calentamiento de conexión (no se cuenta en las métricas)
      try {
        await probe(DOWNLOAD_URL + '0&w=' + Date.now(), signal);
      } catch (error) {
        if (signal.aborted) throw error;
      }

      var samples = [];
      var failed = 0;
      var total = 0;

      for (var index = 0; index < LATENCY_SAMPLES; index += 1) {
        if (signal.aborted) break;
        total += 1;
        try {
          var ms = await probe(DOWNLOAD_URL + '0&n=' + index + '-' + Date.now(), signal);
          samples.push(ms);
          if (typeof onSample === 'function') onSample(ms);
        } catch (error) {
          if (signal.aborted) throw error;
          failed += 1;
        }
      }

      var medianValue = median(samples);
      return {
        median: Math.max(1, Math.round(medianValue === null ? 0 : medianValue)),
        samples: samples,
        failed: failed,
        total: total,
      };
    }

    async function measureLoadedLatency(signal) {
      var loadController = new AbortController();
      var linkAbort = function () {
        loadController.abort();
      };
      signal.addEventListener('abort', linkAbort, { once: true });

      var background = (async function () {
        try {
          var response = await fetch(
            DOWNLOAD_URL + LOAD_DOWNLOAD_BYTES + '&load=' + Date.now(),
            {
              cache: 'no-store',
              signal: loadController.signal,
            }
          );
          if (!response.ok || !response.body) return;
          var reader = response.body.getReader();
          try {
            while (true) {
              var chunk = await reader.read();
              if (chunk.done) break;
            }
          } finally {
            reader.releaseLock();
          }
        } catch (error) {
          // Descarga cancelada al terminar las sondas: comportamiento esperado.
        }
      })();

      try {
        await delay(500, loadController.signal);
      } catch (error) {
        // Si se canceló, seguimos con lo que haya.
      }

      var samples = [];
      for (var index = 0; index < LATENCY_LOAD_SAMPLES; index += 1) {
        if (signal.aborted) break;
        try {
          samples.push(await probe(DOWNLOAD_URL + '0&l=' + index + '-' + Date.now(), signal));
        } catch (error) {
          if (signal.aborted) throw error;
        }
      }

      loadController.abort();
      await background.catch(function () {
        return undefined;
      });
      signal.removeEventListener('abort', linkAbort);

      var value = median(samples);
      return value === null ? null : Math.max(1, Math.round(value));
    }

    async function measureDownload(signal, onProgress) {
      var response = await fetch(
        DOWNLOAD_URL + DOWNLOAD_WINDOW_BYTES + '&t=' + Date.now(),
        {
          cache: 'no-store',
          signal: signal,
        }
      );
      if (!response.ok || !response.body) {
        throw new Error('Respuesta HTTP ' + response.status);
      }

      var reader = response.body.getReader();
      var startedAt = performance.now();
      var bytes = 0;
      var warmupEnd = -1;
      var warmupBytes = 0;
      var prevBytes = 0;
      var prevTime = 0;
      var lastTick = 0;
      var samples = [];

      try {
        while (true) {
          var chunk = await reader.read();
          if (chunk.done || signal.aborted) break;
          var value = chunk.value;
          if (!value) continue;

          bytes += value.byteLength;
          var elapsed = performance.now() - startedAt;

          if (warmupEnd < 0 && elapsed >= DOWNLOAD_WARMUP_MS) {
            warmupEnd = elapsed;
            warmupBytes = bytes;
            prevBytes = bytes;
            prevTime = elapsed;
          }

          if (warmupEnd >= 0 && elapsed - lastTick >= PROGRESS_INTERVAL_MS) {
            lastTick = elapsed;
            var inst = rateMbps(bytes - prevBytes, elapsed - prevTime);
            prevBytes = bytes;
            prevTime = elapsed;
            if (inst > 0 && Number.isFinite(inst)) samples.push(inst);
            var fraction = Math.min(
              1,
              (elapsed - warmupEnd) / Math.max(1, DOWNLOAD_WINDOW_MS - DOWNLOAD_WARMUP_MS)
            );
            onProgress(inst, fraction);
          }

          if (elapsed >= DOWNLOAD_WINDOW_MS) {
            await reader.cancel();
            break;
          }
        }
      } finally {
        reader.releaseLock();
      }

      var totalMs = performance.now() - startedAt;
      var measuredBytes = warmupEnd >= 0 ? bytes - warmupBytes : bytes;
      var measuredMs = warmupEnd >= 0 ? totalMs - warmupEnd : totalMs;
      var avg = rateMbps(measuredBytes, measuredMs);
      var max = samples.length > 0 ? Math.max.apply(null, samples) : avg;
      return { avg: avg, max: max, samples: samples };
    }

    function createUploadPayload() {
      var payload = new Uint8Array(UPLOAD_CHUNK_BYTES);
      if (
        typeof crypto !== 'undefined' &&
        crypto &&
        typeof crypto.getRandomValues === 'function'
      ) {
        for (var offset = 0; offset < payload.byteLength; offset += 65536) {
          var block = new Uint8Array(
            payload.buffer,
            offset,
            Math.min(65536, payload.byteLength - offset)
          );
          crypto.getRandomValues(block);
        }
        return payload;
      }
      for (var index = 0; index < payload.byteLength; index += 1) {
        payload[index] = (index * 31 + 7) & 0xff;
      }
      return payload;
    }

    async function measureUpload(signal, onProgress) {
      var payload = createUploadPayload();
      var payloadSize = UPLOAD_CHUNK_BYTES;
      var startedAt = performance.now();
      var chunks = 0;
      var prevBytes = 0;
      var prevTime = startedAt;
      var samples = [];

      while (chunks < UPLOAD_MAX_CHUNKS) {
        if (signal.aborted) break;

        var response = await fetch(UPLOAD_URL + '?t=' + Date.now() + '-' + chunks, {
          method: 'POST',
          cache: 'no-store',
          signal: signal,
          headers: { 'Content-Type': 'application/octet-stream' },
          body: payload,
        });
        if (!response.ok) {
          throw new Error('Respuesta HTTP ' + response.status);
        }
        await response.arrayBuffer();
        chunks += 1;

        var current = performance.now();
        var bytes = chunks * payloadSize;
        var inst = rateMbps(bytes - prevBytes, current - prevTime);
        prevBytes = bytes;
        prevTime = current;
        if (inst > 0 && Number.isFinite(inst)) samples.push(inst);

        var elapsed = current - startedAt;
        onProgress(inst, Math.min(1, elapsed / UPLOAD_WINDOW_MS));

        if (elapsed >= UPLOAD_WINDOW_MS) break;
      }

      var totalMs = performance.now() - startedAt;
      var avg = rateMbps(chunks * payloadSize, totalMs);
      var max = samples.length > 0 ? Math.max.apply(null, samples) : avg;
      return { avg: avg, max: max, samples: samples };
    }

    /* Flujo principal del test ----------------------------------------- */

    async function start() {
      if (isRunning() || network.online === false) return;

      var controller = new AbortController();
      abortController = controller;
      var id = ++runId;
      resetResults();
      phase = 'latency';
      render();

      function assertActive() {
        if (id !== runId) return false;
        if (controller.signal.aborted) {
          throw abortError();
        }
        return true;
      }

      try {
        // 1) Latencia en reposo + pérdida de paquetes real
        var latency = await measureLatency(controller.signal, function (ms) {
          if (id !== runId) return;
          liveLatency = ms;
          render();
        });
        if (!assertActive()) return;
        idleLatency = latency.median;
        latencySamples = latency.samples;
        failedProbes = latency.failed;
        totalProbes = latency.total;
        progress = 0.12;
        render();

        // 2) Latencia bajo carga real (bufferbloat) con descarga en segundo plano
        var loaded = await measureLoadedLatency(controller.signal);
        if (!assertActive()) return;
        loadedLatency = loaded;
        progress = 0.18;
        render();

        // 3) Descarga real con muestreo de velocidad instantánea
        phase = 'download';
        render();
        var download = await measureDownload(controller.signal, function (mbps, fraction) {
          if (id !== runId) return;
          liveMbps = mbps;
          progress = 0.18 + fraction * 0.42;
          if (mbps > 0 && Number.isFinite(mbps) && downloadSamples.length < MAX_CHART_SAMPLES) {
            downloadSamples.push(mbps);
          }
          render();
        });
        if (!assertActive()) return;
        downloadAvg = download.avg;
        downloadMax = download.max;
        downloadSamples = download.samples;
        liveMbps = null;
        progress = 0.6;
        render();

        // 4) Carga real con muestreo de velocidad instantánea
        phase = 'upload';
        render();
        var upload = await measureUpload(controller.signal, function (mbps, fraction) {
          if (id !== runId) return;
          liveMbps = mbps;
          progress = 0.6 + fraction * 0.38;
          if (mbps > 0 && Number.isFinite(mbps) && uploadSamples.length < MAX_CHART_SAMPLES) {
            uploadSamples.push(mbps);
          }
          render();
        });
        if (!assertActive()) return;
        uploadAvg = upload.avg;
        uploadMax = upload.max;
        uploadSamples = upload.samples;
        liveMbps = null;
        progress = 1;
        render();

        phase = 'done';
        render();
        scrollToResults();
      } catch (error) {
        if (id !== runId) return;
        liveMbps = null;
        progress = 0;
        if (controller.signal.aborted) {
          phase = 'cancelled';
          render();
          return;
        }
        console.warn('[Test de velocidad]', error);
        errorMessage =
          'No pudimos completar el test. Revisa tu conexión a internet e inténtalo de nuevo.';
        phase = 'error';
        render();
      }
    }

    function cancel() {
      if (isRunning() && abortController) {
        abortController.abort();
      }
    }

    /* Inicialización ---------------------------------------------------- */

    startClock();

    try {
      if (window.localStorage.getItem(ONBOARDING_KEY) !== null) {
        showOnboarding = false;
      }
    } catch (error) {
      // Sin acceso a almacenamiento: el consejo solo se muestra en esta visita.
    }

    if (startBtn) {
      startBtn.addEventListener('click', function () {
        start();
      });
    }
    if (cancelBtn) {
      cancelBtn.addEventListener('click', function () {
        cancel();
      });
    }
    if (elDismissOnboarding) {
      elDismissOnboarding.addEventListener('click', function () {
        dismissOnboarding();
      });
    }
    if (copyBtn) {
      copyBtn.addEventListener('click', function () {
        copyResults();
      });
    }

    network.onChange(function () {
      render();
    });

    render();

    window.addEventListener('pagehide', function () {
      runId += 1;
      if (abortController) abortController.abort();
      if (clockId !== null) {
        window.clearInterval(clockId);
        clockId = null;
      }
      clearCopyReset();
    });
  }

  /* ---------------------------------------------------------------------
   * Arranque
   * ------------------------------------------------------------------- */

  function boot() {
    initLoader();
    initHeader();
    initFooter();
    initVelocidad();
    initSnow();
    network.init();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', boot, { once: true });
  } else {
    boot();
  }
})();

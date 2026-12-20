(function () {
  if (window.__vwThunderInit) return;
  window.__vwThunderInit = true;

  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var scriptEl = document.currentScript;
  var skipEntry = (scriptEl && scriptEl.getAttribute('data-skip-entry') === 'true') || !!document.getElementById('preloader');

  // Inject self-contained CSS so index.html and all subpages match identically
  var style = document.createElement('style');
  style.id = 'vw-trans-style';
  style.textContent = [
    '#vw-transition{position:fixed;inset:0;background:#070709;z-index:12000;display:none;flex-direction:column;align-items:center;justify-content:center;overflow:hidden;opacity:0;transition:opacity 0.28s ease,transform 0.35s ease;pointer-events:none;}',
    '#vw-transition.active{display:flex;opacity:1;transform:scale(1);pointer-events:auto;}',
    '#vw-transition.entering{display:flex;opacity:1;transform:scale(1);pointer-events:auto;transition:none;}',
    '#vw-transition.leaving{opacity:0;transform:scale(1.03);transition:opacity 0.42s ease,transform 0.42s ease;}',
    '#vw-trans-canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;z-index:1;}',
    '#vw-trans-flash{position:absolute;inset:0;background:radial-gradient(circle at center,rgba(212,255,0,0.26),rgba(255,84,18,0.12) 45%,transparent 72%);opacity:0;pointer-events:none;z-index:2;transition:opacity 0.12s ease-out;}',
    '.vw-trans-wrap{position:relative;z-index:3;display:flex;flex-direction:column;align-items:center;gap:14px;}',
    '.vw-trans-logo{width:96px;height:96px;object-fit:contain;filter:brightness(1.25) drop-shadow(0 0 26px rgba(212,255,0,0.65));animation:vwLogoPulse 0.55s cubic-bezier(0.16,1,0.3,1) forwards;}',
    '.vw-trans-wordmark{font-family:Outfit,"Segoe UI",system-ui,sans-serif;font-size:1.05rem;font-weight:700;letter-spacing:0.3em;color:#f5f5f7;text-transform:uppercase;}',
    '.vw-trans-wordmark b{color:#ff5412;}',
    '@keyframes vwLogoPulse{0%{opacity:0.35;transform:scale(0.84);filter:brightness(2.2) drop-shadow(0 0 38px rgba(212,255,0,0.9));}50%{opacity:1;transform:scale(1.05);filter:brightness(1.3) drop-shadow(0 0 22px rgba(255,84,18,0.55));}100%{opacity:1;transform:scale(1);filter:brightness(1) drop-shadow(0 10px 26px rgba(0,0,0,0.75));}}'
  ].join('\n');
  document.head.appendChild(style);

  function ensureOverlay() {
    var ov = document.getElementById('vw-transition');
    if (ov) return ov;
    ov = document.createElement('div');
    ov.id = 'vw-transition';
    ov.setAttribute('aria-hidden', 'true');
    ov.innerHTML =
      '<canvas id="vw-trans-canvas"></canvas>' +
      '<div id="vw-trans-flash"></div>' +
      '<div class="vw-trans-wrap">' +
      '  <img src="assets/vellaworks-logo.png" alt="VellaWorks" class="vw-trans-logo">' +
      '  <span class="vw-trans-wordmark">VELLA<b>WORKS</b></span>' +
      '</div>';
    document.body.insertBefore(ov, document.body.firstChild);
    return ov;
  }

  var ov = ensureOverlay();
  var canvas = document.getElementById('vw-trans-canvas');
  var flash = document.getElementById('vw-trans-flash');
  var ctx = canvas ? canvas.getContext('2d') : null;
  var bolts = [];
  var rafActive = false;
  var navigating = false;

  function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
  }
  resizeCanvas();
  window.addEventListener('resize', resizeCanvas);

  function buildBolt(x1, y1, x2, y2, disp, depth) {
    if (depth <= 0 || disp < 4) return [{ x1: x1, y1: y1, x2: x2, y2: y2 }];
    var mx = (x1 + x2) / 2 + (Math.random() - 0.5) * disp;
    var my = (y1 + y2) / 2 + (Math.random() - 0.5) * disp;
    var segs = buildBolt(x1, y1, mx, my, disp * 0.55, depth - 1)
      .concat(buildBolt(mx, my, x2, y2, disp * 0.55, depth - 1));
    if (Math.random() < 0.34 && depth > 1) {
      var ang = Math.atan2(y2 - y1, x2 - x1) + (Math.random() > 0.5 ? 0.5 : -0.5);
      var len = Math.hypot(x2 - x1, y2 - y1) * 0.28;
      segs = segs.concat(buildBolt(mx, my, mx + Math.cos(ang) * len, my + Math.sin(ang) * len, disp * 0.3, depth - 2));
    }
    return segs;
  }

  function renderBolts() {
    if (!rafActive || !ctx || !canvas) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (var i = bolts.length - 1; i >= 0; i--) {
      var b = bolts[i];
      b.alpha -= 0.08;
      if (b.alpha <= 0) {
        bolts.splice(i, 1);
        continue;
      }
      ctx.save();
      ctx.lineCap = 'round';
      ctx.strokeStyle = 'rgba(212, 255, 0, ' + (b.alpha * 0.78).toFixed(3) + ')';
      ctx.lineWidth = 5;
      ctx.shadowColor = '#d4ff00';
      ctx.shadowBlur = 18;
      ctx.beginPath();
      for (var j = 0; j < b.segs.length; j++) {
        var s = b.segs[j];
        ctx.moveTo(s.x1, s.y1);
        ctx.lineTo(s.x2, s.y2);
      }
      ctx.stroke();

      ctx.strokeStyle = 'rgba(255, 255, 255, ' + b.alpha.toFixed(3) + ')';
      ctx.lineWidth = 1.8;
      ctx.shadowBlur = 4;
      ctx.stroke();
      ctx.restore();
    }
    if (bolts.length > 0) {
      requestAnimationFrame(renderBolts);
    } else {
      rafActive = false;
    }
  }

  function strike() {
    if (!canvas || !ctx) return;
    resizeCanvas();
    var w = canvas.width;
    var h = canvas.height;
    var sx = w * (0.4 + Math.random() * 0.2);
    var ex = w * 0.5 + (Math.random() - 0.5) * 44;
    var ey = h * 0.48;
    bolts.push({ segs: buildBolt(sx, 0, ex, ey, 95, 5), alpha: 1 });
    if (flash) {
      flash.style.opacity = '0.9';
      setTimeout(function () { flash.style.opacity = '0'; }, 95);
    }
    if (!rafActive) {
      rafActive = true;
      requestAnimationFrame(renderBolts);
    }
  }

  function hideOverlayNow() {
    bolts = [];
    rafActive = false;
    navigating = false;
    ov.classList.remove('active', 'entering', 'leaving');
    ov.style.display = 'none';
    if (ctx && canvas) ctx.clearRect(0, 0, canvas.width, canvas.height);
  }

  function playEntry() {
    if (reduced || skipEntry) {
      hideOverlayNow();
      return;
    }
    var fromNav = false;
    try {
      fromNav = sessionStorage.getItem('vw_trans') === '1';
      sessionStorage.removeItem('vw_trans');
    } catch (e) {}

    ov.classList.remove('leaving');
    ov.style.display = 'flex';
    ov.classList.add('entering');
    var logo = ov.querySelector('.vw-trans-logo');
    if (logo) {
      logo.style.animation = 'none';
      void logo.offsetWidth;
      logo.style.animation = '';
    }

    strike();
    var holdMs = fromNav ? 360 : 520;
    setTimeout(function () {
      if (!fromNav) strike();
    }, 200);
    setTimeout(function () {
      ov.classList.remove('entering');
      ov.classList.add('active', 'leaving');
      setTimeout(hideOverlayNow, 440);
    }, holdMs);

    // Fail-safe so overlay can never block content
    setTimeout(hideOverlayNow, 1800);
  }

  window.vwNavigate = function (url) {
    if (!url) return;
    if (reduced) {
      window.location.href = url;
      return;
    }
    if (navigating) return;
    navigating = true;
    try { sessionStorage.setItem('vw_trans', '1'); } catch (e) {}

    ov.classList.remove('leaving', 'entering');
    ov.style.display = 'flex';
    void ov.offsetWidth;
    ov.classList.add('active');
    var logo = ov.querySelector('.vw-trans-logo');
    if (logo) {
      logo.style.animation = 'none';
      void logo.offsetWidth;
      logo.style.animation = '';
    }

    strike();
    setTimeout(function () {
      window.location.href = url;
    }, 390);
    setTimeout(function () {
      navigating = false;
    }, 1500);
  };

  function shouldInterceptLink(a, ev) {
    if (!a || ev.defaultPrevented) return false;
    if (ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return false;
    if (a.hasAttribute('download')) return false;
    var target = a.getAttribute('target');
    if (target && target !== '_self') return false;
    var raw = a.getAttribute('href');
    if (!raw) return false;
    if (raw.charAt(0) === '#' || /^mailto:|^tel:|^javascript:/i.test(raw)) return false;

    // Only intercept same-origin HTML page navigations
    var parsed;
    try {
      parsed = new URL(a.href, window.location.href);
    } catch (e) {
      return false;
    }
    if (window.location.protocol !== 'file:' && parsed.origin !== window.location.origin) return false;
    if (/\.(exe|zip|pdf|md|txt|png|jpg|svg|xml|json)$/i.test(parsed.pathname)) return false;
    if (parsed.pathname === window.location.pathname && parsed.search === window.location.search && parsed.hash) {
      return false;
    }
    return parsed.href;
  }

  document.addEventListener('click', function (ev) {
    var el = ev.target;
    while (el && el.tagName !== 'A') el = el.parentElement;
    if (!el) return;
    var dest = shouldInterceptLink(el, ev);
    if (!dest) return;
    ev.preventDefault();
    window.vwNavigate(dest);
  });

  // Reset overlay when navigating back/forward via bfcache
  window.addEventListener('pageshow', function (ev) {
    if (ev.persisted) hideOverlayNow();
  });

  playEntry();
})();

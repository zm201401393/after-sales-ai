/* ============================================================
   UI 骨架 —— window.ASA.ui
   renderShell(active) 注入侧栏+顶栏（单份维护）；
   主题持久化（localStorage，跨页保持）；tooltip；状态色 helper。
   ============================================================ */
(function (root) {
  var ASA = (root.ASA = root.ASA || {});

  var NAV = [
    { id: 'dashboard', href: 'index.html',      ico: '◱', num: '1', title: '智能指标分析看板', label: '智能指标看板' },
    { id: 'rootcause', href: 'root-cause.html', ico: '⚕', num: '2', title: '售后问题根因分析', label: '根因与改善' },
    { id: 'risk',      href: 'risk.html',       ico: '⚠', num: '3', title: '指标预警与风险预测', label: '预警与风险' },
    { id: 'tools',     href: 'tools.html',      ico: '⚙', num: '4', title: '售后工具智能推荐', label: '工具智能推荐' },
    { id: 'benchmark', href: 'benchmark.html',  ico: '◎', num: '5', title: '行业标杆对比分析', label: '行业标杆对比' }
  ];

  var STATUS_COLOR = { good: 'var(--good)', warning: 'var(--warning)', serious: 'var(--serious)', critical: 'var(--critical)' };
  var STATUS_LABEL = { good: '达标', warning: '预警', serious: '风险', critical: '异常' };

  var ui = {
    NAV: NAV,
    statusColor: function (s) { return STATUS_COLOR[s] || 'var(--muted)'; },
    statusLabel: function (s) { return STATUS_LABEL[s] || s; },
    badge: function (status, text) {
      return '<span class="badge ' + status + '"><span class="dot" style="background:' +
        (STATUS_COLOR[status] || 'var(--muted)') + '"></span>' + (text || STATUS_LABEL[status]) + '</span>';
    },

    /* ----- 主题 ----- */
    getTheme: function () { return document.documentElement.getAttribute('data-theme') || 'light'; },
    setTheme: function (t) {
      document.documentElement.setAttribute('data-theme', t);
      try { localStorage.setItem('asa-theme', t); } catch (e) {}
      ui._themeListeners.forEach(function (fn) { fn(t); });
    },
    toggleTheme: function () { ui.setTheme(ui.getTheme() === 'dark' ? 'light' : 'dark'); },
    _themeListeners: [],
    onThemeChange: function (fn) { ui._themeListeners.push(fn); },

    /* ----- tooltip ----- */
    _tip: null,
    tip: function (html, e) {
      if (!ui._tip) {
        ui._tip = document.createElement('div');
        ui._tip.className = 'tooltip';
        document.body.appendChild(ui._tip);
      }
      ui._tip.innerHTML = html;
      ui._tip.style.opacity = 1;
      ui.moveTip(e);
    },
    moveTip: function (e) {
      if (!ui._tip) return;
      var pad = 14, x = e.clientX + pad, y = e.clientY + pad;
      var r = ui._tip.getBoundingClientRect();
      if (x + r.width > innerWidth) x = e.clientX - r.width - pad;
      if (y + r.height > innerHeight) y = e.clientY - r.height - pad;
      ui._tip.style.left = x + 'px'; ui._tip.style.top = y + 'px';
    },
    hideTip: function () { if (ui._tip) ui._tip.style.opacity = 0; },

    /* ----- 骨架 ----- */
    renderShell: function (active, opts) {
      opts = opts || {};
      var cur = NAV.filter(function (n) { return n.id === active; })[0] || NAV[0];
      var nav = NAV.map(function (n) {
        return '<a class="nav-item' + (n.id === active ? ' active' : '') + '" href="' + n.href + '">' +
          '<span class="ico">' + n.ico + '</span> ' + n.label +
          ' <span class="num">' + n.num + '</span></a>';
      }).join('');

      var health = ASA.data && ASA.data.health;
      var healthBlock = health ? (
        '<div class="health">' +
        ASA.charts.donut(health.score, ui.statusColor(health.status)) +
        '<div class="score">' + health.score + '<small> 分</small></div>' +
        '<div class="label">' + health.label + '</div></div>'
      ) : '';

      var sidebar =
        '<aside class="sidebar">' +
        '<a class="brand" href="index.html"><div class="logo">诊</div>' +
        '<div><div class="name">售后 AI 诊断</div><div class="sub">Diagnosis Copilot</div></div></a>' +
        nav +
        '<div class="spacer"></div>' + healthBlock +
        '</aside>';

      var topbar =
        '<div class="topbar">' +
        '<div><h1>' + cur.title + '</h1>' +
        '<div class="crumb">' + (opts.crumb || '旗舰店 · 女装类目 · 数据截至 2026-07-22') + '</div></div>' +
        '<div class="right">' +
        '<select class="select" id="storeSel"><option>🏬 XX 品牌旗舰店</option><option>XX 官方直营店</option><option>XX 奥莱店</option></select>' +
        '<select class="select" id="rangeSel"><option>近 7 天</option><option selected>近 30 天</option><option>近 90 天</option></select>' +
        '<button class="btn" id="themeBtn" title="切换主题">◐ 主题</button>' +
        '<button class="btn primary" id="diagBtn">▶ 一键 AI 诊断</button>' +
        '</div></div>';

      var host = document.getElementById('app');
      host.className = 'app';
      host.innerHTML = sidebar +
        '<div class="main">' + topbar +
        '<div class="content" id="content">' + (host.dataset.pending || '') + '</div></div>';

      // 绑定通用交互
      document.getElementById('themeBtn').addEventListener('click', ui.toggleTheme);
      var diag = document.getElementById('diagBtn');
      diag.addEventListener('click', function () {
        diag.textContent = '✓ 诊断完成';
        setTimeout(function () { diag.textContent = '▶ 一键 AI 诊断'; }, 1800);
      });
      document.addEventListener('mousemove', function (e) { if (ui._tip && ui._tip.style.opacity === '1') ui.moveTip(e); });

      return document.getElementById('content');
    }
  };

  ASA.ui = ui;
})(window);

/* ============================================================
   SVG 图表库 —— window.ASA.charts
   全部纯 SVG，取色走 CSS 变量，主题切换后需重绘。
   通用约定：传入 mountEl（DOM 或选择器）+ 配置对象。
   hover 交互统一走 ASA.ui.tip。
   ============================================================ */
(function (root) {
  var ASA = (root.ASA = root.ASA || {});
  var SVGNS = 'http://www.w3.org/2000/svg';

  function $(sel) { return typeof sel === 'string' ? document.querySelector(sel) : sel; }
  function cssv(v) { return getComputedStyle(document.documentElement).getPropertyValue(v).trim(); }
  function uid() { charts._n = (charts._n || 0) + 1; return 'c' + charts._n; }

  var charts = {};

  /* ---------- 迷你 sparkline ---------- */
  charts.sparkline = function (data, color, w, h) {
    w = w || 140; h = h || 36;
    var min = Math.min.apply(null, data), max = Math.max.apply(null, data), rng = (max - min) || 1;
    var step = w / (data.length - 1);
    var pts = data.map(function (d, i) { return [i * step, h - 4 - ((d - min) / rng) * (h - 8)]; });
    var path = pts.map(function (p, i) { return (i ? 'L' : 'M') + p[0].toFixed(1) + ' ' + p[1].toFixed(1); }).join(' ');
    var area = path + ' L' + w + ' ' + h + ' L0 ' + h + ' Z';
    var id = uid();
    var last = pts[pts.length - 1];
    return '<svg width="' + w + '" height="' + h + '" viewBox="0 0 ' + w + ' ' + h + '">' +
      '<defs><linearGradient id="' + id + '" x1="0" y1="0" x2="0" y2="1">' +
      '<stop offset="0" stop-color="' + color + '" stop-opacity=".22"/>' +
      '<stop offset="1" stop-color="' + color + '" stop-opacity="0"/></linearGradient></defs>' +
      '<path d="' + area + '" fill="url(#' + id + ')"/>' +
      '<path d="' + path + '" fill="none" stroke="' + color + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>' +
      '<circle cx="' + last[0].toFixed(1) + '" cy="' + last[1].toFixed(1) + '" r="3" fill="' + color + '"/></svg>';
  };

  /* ---------- 折线图（多系列 + 目标线 + hover 十字线 + 可选预测段/置信带） ----------
     cfg = {
       labels:[...], w, h,
       series:[{ name, color, data:[...], dash:false }],
       yLeft:{min,max,ticks,fmt}, yRight:{...}|null,   // series.axis 决定挂哪个轴
       target:{ value, axis:'left', label } | null,
       forecast:{ from:idx, redline:val, axis, band:[{lo,hi}...] } | null,  // 红线以下阴影
       xTicks:[{i,label}]
     }
  */
  charts.lineChart = function (mount, cfg) {
    var el = $(mount); if (!el) return;
    var w = cfg.w || 620, h = cfg.h || 280, pad = cfg.pad || { l: 42, r: cfg.yRight ? 42 : 18, t: 16, b: 28 };
    var iw = w - pad.l - pad.r, ih = h - pad.t - pad.b;
    var n = cfg.labels.length;
    var x = function (i) { return pad.l + (n <= 1 ? 0 : i / (n - 1) * iw); };
    function axisFn(ax) {
      return function (v) { return pad.t + ih - (v - ax.min) / ((ax.max - ax.min) || 1) * ih; };
    }
    var yL = axisFn(cfg.yLeft);
    var yR = cfg.yRight ? axisFn(cfg.yRight) : null;
    function yOf(s) { return s.axis === 'right' && yR ? yR : yL; }

    var svg = '';
    // 网格 + 左轴刻度
    var lt = cfg.yLeft.ticks || 4;
    for (var g = 0; g <= lt; g++) {
      var yy = pad.t + g / lt * ih;
      var val = cfg.yLeft.max - g / lt * (cfg.yLeft.max - cfg.yLeft.min);
      svg += '<line x1="' + pad.l + '" y1="' + yy + '" x2="' + (w - pad.r) + '" y2="' + yy + '" stroke="var(--grid)" stroke-width="1"/>';
      svg += '<text x="' + (pad.l - 8) + '" y="' + (yy + 3) + '" text-anchor="end" font-size="10" fill="var(--muted)">' +
        (cfg.yLeft.fmt ? cfg.yLeft.fmt(val) : val.toFixed(0)) + '</text>';
    }
    // 右轴刻度
    if (cfg.yRight) {
      var rt = cfg.yRight.ticks || lt;
      for (var g2 = 0; g2 <= rt; g2++) {
        var yy2 = pad.t + g2 / rt * ih;
        var val2 = cfg.yRight.max - g2 / rt * (cfg.yRight.max - cfg.yRight.min);
        svg += '<text x="' + (w - pad.r + 8) + '" y="' + (yy2 + 3) + '" text-anchor="start" font-size="10" fill="var(--muted)">' +
          (cfg.yRight.fmt ? cfg.yRight.fmt(val2) : val2.toFixed(0)) + '</text>';
      }
    }
    // x 轴标签
    (cfg.xTicks || []).forEach(function (t) {
      svg += '<text x="' + x(t.i) + '" y="' + (h - 9) + '" text-anchor="middle" font-size="10" fill="var(--muted)">' + t.label + '</text>';
    });

    // 预测：红线以下阴影 + 红线 + 置信带
    if (cfg.forecast) {
      var f = cfg.forecast, yf = f.axis === 'right' && yR ? yR : yL;
      var redY = yf(f.redline);
      svg += '<rect x="' + pad.l + '" y="' + redY + '" width="' + iw + '" height="' + (pad.t + ih - redY) + '" fill="var(--critical)" opacity="0.09"/>';
      svg += '<line x1="' + pad.l + '" y1="' + redY + '" x2="' + (w - pad.r) + '" y2="' + redY + '" stroke="var(--critical)" stroke-width="1.5" stroke-dasharray="5 4"/>';
      svg += '<text x="' + (w - pad.r) + '" y="' + (redY - 6) + '" text-anchor="end" font-size="10" fill="var(--critical)" font-weight="600">红线 ' + f.redline + '</text>';
      if (f.band && f.band.length) {
        var up = '', dn = '';
        f.band.forEach(function (b, k) {
          var xi = x(f.from + k);
          up += (k ? 'L' : 'M') + xi.toFixed(1) + ' ' + yf(b.hi).toFixed(1) + ' ';
        });
        for (var k2 = f.band.length - 1; k2 >= 0; k2--) {
          var xi2 = x(f.from + k2);
          dn += 'L' + xi2.toFixed(1) + ' ' + yf(f.band[k2].lo).toFixed(1) + ' ';
        }
        svg += '<path d="' + up + dn + 'Z" fill="var(--serious)" opacity="0.14"/>';
      }
    }

    // 目标线
    if (cfg.target) {
      var yt = cfg.target.axis === 'right' && yR ? yR : yL;
      var tY = yt(cfg.target.value);
      svg += '<line x1="' + pad.l + '" y1="' + tY + '" x2="' + (w - pad.r) + '" y2="' + tY + '" stroke="var(--baseline)" stroke-width="1.5" stroke-dasharray="5 4"/>';
      if (cfg.target.label)
        svg += '<text x="' + (pad.l + 2) + '" y="' + (tY - 5) + '" font-size="10" fill="var(--muted)">' + cfg.target.label + '</text>';
    }

    // 各系列折线
    cfg.series.forEach(function (s) {
      var yf = yOf(s);
      var d = s.data.map(function (v, i) {
        if (v == null) return null;
        return (i ? 'L' : 'M') + x(i).toFixed(1) + ' ' + yf(v).toFixed(1);
      });
      // 处理断点（null 之后重新 M）
      var path = '', started = false;
      s.data.forEach(function (v, i) {
        if (v == null) { started = false; return; }
        path += (started ? 'L' : 'M') + x(i).toFixed(1) + ' ' + yf(v).toFixed(1) + ' ';
        started = true;
      });
      svg += '<path d="' + path + '" fill="none" stroke="' + s.color + '" stroke-width="2.4" stroke-linejoin="round" stroke-linecap="round"' +
        (s.dash ? ' stroke-dasharray="6 4"' : '') + '/>';
      if (s.dots) {
        s.data.forEach(function (v, i) {
          if (v != null) svg += '<circle cx="' + x(i).toFixed(1) + '" cy="' + yf(v).toFixed(1) + '" r="3" fill="' + s.color + '"/>';
        });
      }
    });

    // 标注（如触红线点）
    (cfg.markers || []).forEach(function (m) {
      var yf = m.axis === 'right' && yR ? yR : yL;
      svg += '<circle cx="' + x(m.i).toFixed(1) + '" cy="' + yf(m.value).toFixed(1) + '" r="6" fill="none" stroke="var(--critical)" stroke-width="2"/>';
      if (m.label) svg += '<text x="' + x(m.i).toFixed(1) + '" y="' + (yf(m.value) + 22).toFixed(1) + '" text-anchor="middle" font-size="11" fill="var(--critical)" font-weight="700">' + m.label + '</text>';
    });

    // hover 层
    var cid = uid();
    svg += '<line class="' + cid + '-cross" x1="0" y1="' + pad.t + '" x2="0" y2="' + (pad.t + ih) + '" stroke="var(--baseline)" stroke-width="1" opacity="0"/>';
    cfg.series.forEach(function (s, si) {
      svg += '<circle class="' + cid + '-d' + si + '" r="4" fill="' + s.color + '" stroke="var(--surface-1)" stroke-width="2" opacity="0"/>';
    });
    svg += '<rect class="' + cid + '-hit" x="' + pad.l + '" y="' + pad.t + '" width="' + iw + '" height="' + ih + '" fill="transparent"/>';

    el.innerHTML = '<svg width="100%" viewBox="0 0 ' + w + ' ' + h + '" style="max-width:100%;display:block">' + svg + '</svg>';

    // 绑定 hover
    var svgEl = el.querySelector('svg');
    var hit = el.querySelector('.' + cid + '-hit');
    var cross = el.querySelector('.' + cid + '-cross');
    var dots = cfg.series.map(function (s, si) { return el.querySelector('.' + cid + '-d' + si); });
    if (hit) {
      hit.addEventListener('mousemove', function (e) {
        var rect = svgEl.getBoundingClientRect();
        var sx = (e.clientX - rect.left) / rect.width * w;
        var i = Math.round((sx - pad.l) / iw * (n - 1));
        i = Math.max(0, Math.min(n - 1, i));
        var px = x(i);
        cross.setAttribute('x1', px); cross.setAttribute('x2', px); cross.setAttribute('opacity', '1');
        var rows = '';
        cfg.series.forEach(function (s, si) {
          var v = s.data[i], yf = yOf(s);
          if (v == null) { dots[si].setAttribute('opacity', '0'); return; }
          dots[si].setAttribute('cx', px); dots[si].setAttribute('cy', yf(v)); dots[si].setAttribute('opacity', '1');
          rows += '<div class="tt-row"><span class="sw" style="background:' + s.color + '"></span>' + s.name +
            '<b>' + (s.fmt ? s.fmt(v) : v) + '</b></div>';
        });
        ASA.ui.tip('<div class="tt-title">' + (cfg.labels[i]) + '</div>' + rows, e);
      });
      hit.addEventListener('mouseleave', function () {
        ASA.ui.hideTip(); cross.setAttribute('opacity', '0');
        dots.forEach(function (d) { d.setAttribute('opacity', '0'); });
      });
    }
  };

  /* ---------- 雷达图 ---------- */
  charts.radar = function (mount, cfg) {
    var el = $(mount); if (!el) return;
    var size = cfg.size || 300, cx = size / 2, cy = size / 2, R = cfg.r || 105, n = cfg.axes.length;
    function ang(i) { return -Math.PI / 2 + i / n * 2 * Math.PI; }
    function pt(i, r) { return [cx + Math.cos(ang(i)) * r, cy + Math.sin(ang(i)) * r]; }
    var svg = '';
    for (var gi = 1; gi <= 4; gi++) {
      var r = R * gi / 4;
      var poly = cfg.axes.map(function (_, i) { return pt(i, r).map(function (v) { return v.toFixed(1); }).join(','); }).join(' ');
      svg += '<polygon points="' + poly + '" fill="none" stroke="var(--grid)" stroke-width="1"/>';
    }
    cfg.axes.forEach(function (a, i) {
      var e = pt(i, R);
      svg += '<line x1="' + cx + '" y1="' + cy + '" x2="' + e[0].toFixed(1) + '" y2="' + e[1].toFixed(1) + '" stroke="var(--grid)" stroke-width="1"/>';
      var l = pt(i, R + 22);
      var anchor = Math.abs(l[0] - cx) < 10 ? 'middle' : (l[0] > cx ? 'start' : 'end');
      svg += '<text x="' + l[0].toFixed(1) + '" y="' + (l[1] + 3).toFixed(1) + '" text-anchor="' + anchor + '" font-size="11" fill="var(--text-2)">' + a + '</text>';
    });
    (cfg.series || []).forEach(function (s) {
      var p = s.data.map(function (v, i) { return pt(i, R * v / 100).map(function (x) { return x.toFixed(1); }).join(','); }).join(' ');
      var dots = s.data.map(function (v, i) { var q = pt(i, R * v / 100); return '<circle cx="' + q[0].toFixed(1) + '" cy="' + q[1].toFixed(1) + '" r="3.2" fill="' + s.color + '"/>'; }).join('');
      svg += '<polygon points="' + p + '" fill="' + s.color + '" fill-opacity="' + (s.fill || 0.14) + '" stroke="' + s.color + '" stroke-width="2"/>' + dots;
    });
    el.innerHTML = '<svg width="' + (size + 40) + '" height="' + size + '" viewBox="-20 0 ' + (size + 40) + ' ' + size + '">' + svg + '</svg>';
  };

  /* ---------- meter（横向进度条 + 目标） ---------- */
  charts.meter = function (cur, target, statusColor) {
    var pct = Math.min(100, Math.max(0, cur / target * 100));
    return '<div class="meter-track"><div class="meter-fill" style="width:' + pct + '%;background:' + statusColor + '"></div></div>';
  };

  /* ---------- 差距条 ---------- */
  charts.gapBar = function (mount, items) {
    var el = $(mount); if (!el) return;
    var max = Math.max.apply(null, items.map(function (g) { return g.gap; }));
    el.innerHTML = items.slice().sort(function (a, b) { return b.gap - a.gap; }).map(function (g) {
      var col = g.gap >= 38 ? 'var(--critical)' : g.gap >= 30 ? 'var(--serious)' : 'var(--warning)';
      return '<div class="rc-row"><div class="rc-head"><span>' + g.name + '</span>' +
        '<span class="pct" style="color:' + col + '">落后 ' + g.gap + '%</span></div>' +
        '<div class="meter-track" style="height:14px"><div class="meter-fill" style="width:' + (g.gap / max * 100) + '%;background:' + col + '"></div></div></div>';
    }).join('');
  };

  /* ---------- 热力表（场景 × 工具匹配矩阵） ----------
     cfg = { rows:[{key,label}], cols:[{key,label}], value(rowKey,colKey)->0..100, onCell? }
  */
  charts.heatmapTable = function (mount, cfg) {
    var el = $(mount); if (!el) return;
    var seq = ['--seq-1', '--seq-2', '--seq-3', '--seq-4', '--seq-5', '--seq-6'];
    function colorFor(v) {
      var idx = Math.min(seq.length - 1, Math.floor(v / 100 * seq.length));
      return 'var(' + seq[idx] + ')';
    }
    var html = '<table class="heat"><thead><tr><th></th>';
    cfg.cols.forEach(function (c) { html += '<th>' + c.label + '</th>'; });
    html += '</tr></thead><tbody>';
    cfg.rows.forEach(function (r) {
      html += '<tr><th class="row-h">' + r.label + '</th>';
      cfg.cols.forEach(function (c) {
        var v = cfg.value(r.key, c.key);
        var dark = v >= 50;
        html += '<td data-r="' + r.key + '" data-c="' + c.key + '" style="background:' + colorFor(v) +
          ';color:' + (dark ? '#fff' : 'var(--text-1)') + '">' + v + '</td>';
      });
      html += '</tr>';
    });
    html += '</tbody></table>';
    el.innerHTML = html;
    if (cfg.onHover) {
      el.querySelectorAll('td[data-r]').forEach(function (td) {
        td.addEventListener('mousemove', function (e) { cfg.onHover(td.dataset.r, td.dataset.c, e); });
        td.addEventListener('mouseleave', function () { ASA.ui.hideTip(); });
      });
    }
  };

  /* ---------- 下钻条（可点击，联动） ----------
     cfg = { mount, nodes:[{id,name,pct,count,hasChildren}], selectedId, onSelect(node) }
  */
  charts.drilldownBar = function (cfg) {
    var el = $(cfg.mount); if (!el) return;
    var max = Math.max.apply(null, cfg.nodes.map(function (n) { return n.pct; }));
    var seq = ['--seq-5', '--seq-4', '--seq-3', '--seq-2', '--seq-1', '--seq-1'];
    el.innerHTML = cfg.nodes.map(function (nd, i) {
      var col = 'var(' + seq[Math.min(i, seq.length - 1)] + ')';
      var dark = i < 3;
      return '<div class="dd-row' + (nd.id === cfg.selectedId ? ' selected' : '') + '" data-id="' + nd.id + '">' +
        '<div class="dd-head"><span class="nm">' + nd.name +
        (nd.hasChildren ? ' <span class="chip">可下钻</span>' : '') + '</span>' +
        '<span><span class="pct">' + nd.pct + '%</span> ' +
        (nd.hasChildren ? '<span class="arrow">›</span>' : '') + '</span></div>' +
        '<div class="dd-bar-track"><div class="dd-bar-fill" style="width:' + (nd.pct / max * 100) + '%;background:' + col + ';color:' + (dark ? '#fff' : 'var(--text-1)') + '"></div></div>' +
        '</div>';
    }).join('');
    el.querySelectorAll('.dd-row').forEach(function (row) {
      row.addEventListener('click', function () {
        var nd = cfg.nodes.filter(function (n) { return n.id === row.dataset.id; })[0];
        cfg.onSelect(nd);
      });
    });
  };

  /* ---------- 环形（健康分） ---------- */
  charts.donut = function (score, color, size) {
    size = size || 72; var r = 30, c = 2 * Math.PI * r;
    var off = c * (1 - score / 100);
    return '<svg class="ring" width="' + size + '" height="' + size + '" viewBox="0 0 72 72">' +
      '<circle cx="36" cy="36" r="' + r + '" fill="none" stroke="var(--grid)" stroke-width="7"/>' +
      '<circle cx="36" cy="36" r="' + r + '" fill="none" stroke="' + color + '" stroke-width="7" stroke-linecap="round" ' +
      'stroke-dasharray="' + c.toFixed(1) + '" stroke-dashoffset="' + off.toFixed(1) + '" transform="rotate(-90 36 36)"/></svg>';
  };

  ASA.charts = charts;
})(window);

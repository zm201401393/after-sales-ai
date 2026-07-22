/* ============================================================
   格式化工具 —— window.ASA.fmt
   ============================================================ */
(function (root) {
  var ASA = (root.ASA = root.ASA || {});
  ASA.fmt = {
    /** 百分比：89.14 -> "89.1%" */
    pct: function (v, d) { return (v == null ? '—' : Number(v).toFixed(d == null ? 1 : d) + '%'); },
    /** 数值保留位 */
    num: function (v, d) { return (v == null ? '—' : Number(v).toFixed(d == null ? 1 : d)); },
    /** 千分位整数：1284 -> "1,284" */
    int: function (v) { return (v == null ? '—' : Math.round(v).toLocaleString('en-US')); },
    /** 带符号增量：-8.2 -> "▼ 8.2%"，正 -> "▲ 3.1%" */
    delta: function (v, unit) {
      if (v == null) return '—';
      var a = Math.abs(v).toFixed(1) + (unit || '%');
      return (v > 0 ? '▲ ' : v < 0 ? '▼ ' : '· ') + a;
    },
    /** 增量方向是否为“好”：invert=true 表示越小越好（如时效、纠纷率） */
    isGood: function (delta, invert) { return invert ? delta < 0 : delta > 0; },
    /** 天数 -> 中文描述 */
    eta: function (days) {
      if (days == null) return '—';
      if (days <= 0) return '已触红线';
      return '预计 ' + days + ' 天后触红线';
    },
    /** HTML 转义（渲染用户/评论文本时防注入） */
    esc: function (s) {
      return String(s == null ? '' : s)
        .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    },
    /** 在文本中高亮关键词（先转义再包 mark） */
    highlight: function (text, keywords) {
      var esc = ASA.fmt.esc(text);
      (keywords || []).forEach(function (kw) {
        if (!kw) return;
        var safe = ASA.fmt.esc(kw).replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
        esc = esc.replace(new RegExp(safe, 'g'), '<mark>' + ASA.fmt.esc(kw) + '</mark>');
      });
      return esc;
    }
  };
})(window);

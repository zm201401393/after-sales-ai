/* 模块1 智能指标看板 mock —— 按 contract.js 填充 */
(function (root) {
  var ASA = (root.ASA = root.ASA || {});
  var data = (ASA.data = ASA.data || {});

  /** @type {HealthScore} */
  data.health = { score: 74, status: 'warning', label: '店铺售后健康分 · 预警' };

  var satisfaction = [95.2,94.8,95.1,94.6,94.9,94.2,93.8,94.0,93.5,93.1,92.8,93.0,92.4,92.1,91.8,92.0,91.3,90.9,91.1,90.5,90.2,89.9,90.1,89.6,89.4,89.8,89.2,89.5,89.0,89.1];
  var timeliness  = [4.1,4.0,4.2,4.3,4.1,4.4,4.6,4.5,4.7,4.9,5.0,4.8,5.1,5.3,5.2,5.4,5.6,5.5,5.7,5.9,6.1,6.0,6.2,6.4,6.3,6.5,6.6,6.4,6.7,6.8];

  data.dashboard = {
    /** @type {Metric[]} */
    kpis: [
      { key:'satisfaction', name:'服务满意度', value:89.1, unit:'%', target:95, deltaPct:-8.2, invert:false, status:'warning', spark:satisfaction.slice(-14), confidence:92, sampleSize:1284 },
      { key:'timeliness',   name:'平均处理时效', value:6.8, unit:'h', target:4, deltaPct:65.9, invert:true, status:'critical', spark:timeliness.slice(-14), confidence:90, sampleSize:2013 },
      { key:'selfclose',    name:'退款自主完结率', value:71.4, unit:'%', target:85, deltaPct:-5.1, invert:false, status:'serious', spark:[80,79,78,77,76,75,74,74,73,72,72,71.8,71.5,71.4], confidence:88, sampleSize:967 },
      { key:'escalation',   name:'纠纷升级率', value:3.6, unit:'%', target:2, deltaPct:18.2, invert:true, status:'warning', spark:[2.4,2.6,2.7,2.9,3.0,3.1,3.0,3.2,3.3,3.4,3.5,3.4,3.5,3.6], confidence:85, sampleSize:412 }
    ],
    // 趋势图两条主线（满意度左轴 / 时效右轴）
    trend: {
      days: satisfaction.length,
      satisfaction: satisfaction,
      timeliness: timeliness,
      satisfactionTarget: 95,
      timelinessTarget: 4
    },
    /** 考核项完成度 */
    meters: [
      { name:'服务满意度', cur:89.1, target:95, unit:'%', status:'warning' },
      { name:'退款自主完结率', cur:71.4, target:85, unit:'%', status:'serious' },
      { name:'处理时效达标率', cur:63, target:90, unit:'%', status:'critical' },
      { name:'48h 响应率', cur:96.2, target:95, unit:'%', status:'good' }
    ]
  };
})(window);

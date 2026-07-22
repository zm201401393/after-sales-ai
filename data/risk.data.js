/* 模块3 预警与风险 mock —— 按 contract.js RiskItem / Forecast / AlertEvent */
(function (root) {
  var ASA = (root.ASA = root.ASA || {});
  var data = (ASA.data = ASA.data || {});

  data.risk = {
    /** @type {RiskItem[]} */
    items: [
      {
        key:'timeliness', name:'处理时效达标率', status:'critical', value:63, target:90, deviation:-30,
        trend:'持续恶化',
        forecast:{ etaDays:0, redline:90,
          actual:[82,80,77,74,71,68,65,63], forecast:[63,60,57,55,53,51,49],
          band:[{lo:63,hi:63},{lo:58,hi:62},{lo:54,hi:60},{lo:51,hi:59},{lo:48,hi:58},{lo:45,hi:57},{lo:43,hi:56}] }
      },
      {
        key:'selfclose', name:'退款自主完结率', status:'serious', value:71.4, target:85, deviation:-16,
        trend:'缓慢下滑',
        forecast:{ etaDays:11, redline:85,
          actual:[80,78,76,75,74,73,72,71.4], forecast:[71.4,70.5,69.6,68.7,67.8,66.9,66,65.1,64.2],
          band:[{lo:71.4,hi:71.4},{lo:69.5,hi:71.5},{lo:68,hi:71.2},{lo:66.5,hi:70.9},{lo:65,hi:70.6},{lo:63.8,hi:70},{lo:62.5,hi:69.5},{lo:61.3,hi:68.9},{lo:60,hi:68.4}] }
      },
      {
        key:'satisfaction', name:'服务满意度', status:'warning', value:89.1, target:95, deviation:-6.2,
        trend:'下滑趋缓',
        forecast:{ etaDays:23, redline:95,
          actual:[92.4,92.1,91.3,90.9,90.2,89.9,89.4,89.1], forecast:[89.1,88.9,88.7,88.6,88.5,88.4,88.3],
          band:[{lo:89.1,hi:89.1},{lo:88.4,hi:89.4},{lo:88,hi:89.4},{lo:87.8,hi:89.4},{lo:87.6,hi:89.4},{lo:87.4,hi:89.4},{lo:87.2,hi:89.4}] }
      },
      {
        key:'escalation', name:'纠纷升级率', status:'warning', value:3.6, target:2, deviation:80,
        trend:'波动上行',
        forecast:{ etaDays:0, redline:2,
          actual:[2.6,2.9,3.0,3.2,3.4,3.5,3.6], forecast:[3.6,3.7,3.8,3.9,4.0,4.1],
          band:[{lo:3.6,hi:3.6},{lo:3.4,hi:4.0},{lo:3.4,hi:4.2},{lo:3.4,hi:4.4},{lo:3.4,hi:4.6},{lo:3.4,hi:4.8}] }
      },
      {
        key:'response48', name:'48h 响应率', status:'good', value:96.2, target:95, deviation:1.3,
        trend:'稳定达标',
        forecast:{ etaDays:null, redline:95,
          actual:[95.5,95.8,96.0,95.9,96.1,96.2,96.2], forecast:[96.2,96.2,96.1,96.2,96.3,96.2],
          band:[{lo:96.2,hi:96.2},{lo:95.8,hi:96.6},{lo:95.6,hi:96.6},{lo:95.6,hi:96.8},{lo:95.6,hi:97},{lo:95.5,hi:96.9}] }
      }
    ],

    /** 预警规则（只读展示，标注可配置） */
    rules: [
      { name:'偏离阈值', desc:'指标低于目标 5% 触发预警，低于 15% 触发风险', current:'当前 3 项越过阈值' },
      { name:'滑坡速率', desc:'连续 7 日日均降幅 > 0.3pt 视为滑坡', current:'处理时效达标率命中' },
      { name:'触线预测窗口', desc:'趋势外推 30 天内将触红线即提前预警', current:'2 项在窗口内' }
    ],

    /** @type {AlertEvent[]}  最近预警事件 */
    alerts: [
      { time:'07-22 09:14', metric:'处理时效达标率', level:'critical', reason:'已跌破红线 90%，当前 63%，连续 8 日下滑' },
      { time:'07-21 16:40', metric:'退款自主完结率', level:'serious', reason:'滑坡速率超阈值，预测 11 天后触线' },
      { time:'07-20 11:02', metric:'纠纷升级率', level:'warning', reason:'环比上升 18.2%，越过偏离阈值' },
      { time:'07-18 08:30', metric:'服务满意度', level:'warning', reason:'跌破目标 95%，当前 89.1%' },
      { time:'07-15 14:22', metric:'处理时效达标率', level:'warning', reason:'首次越过偏离阈值，进入观察' }
    ]
  };
})(window);

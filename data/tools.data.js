/* 模块4 工具智能推荐 mock —— 按 contract.js Tool / SceneToolMatrix */
(function (root) {
  var ASA = (root.ASA = root.ASA || {});
  var data = (ASA.data = ASA.data || {});

  data.tools = {
    /** 当前店铺主要售后场景（来自根因聚合） */
    scenes: [
      { key:'goods', label:'商品描述差异', pct:48, status:'serious' },
      { key:'logistics', label:'物流破损', pct:21, status:'warning' },
      { key:'size', label:'尺码不符', pct:17, status:'good' },
      { key:'service', label:'客服响应', pct:9, status:'good' }
    ],

    /** @type {Tool[]} */
    list: [
      {
        key:'ai-nego', icon:'🤖', name:'AI 协商助手（外呼 + 会话）', index:96, scene:'商品 / 服务',
        desc:'针对「商品描述差异」类退款自动协商方案/补偿，秒级首响。复用现有售后系统能力。',
        entryUrl:'#', entryText:'打开协商中心 →',
        scoreBreakdown:{ fit:98, speed:95, cost:90, roi:94 },
        steps:['在协商中心配置人设/金额上限/让步阶梯','绑定退款场景自动分流规则','设置转人工关键词兜底','上线并监测协商成功率'],
        roi:'预估人工工作量 -35%，首响 6.8h→秒级'
      },
      {
        key:'fast-refund', icon:'💸', name:'极速退款 / 先行赔付', index:91, scene:'服务',
        desc:'低客单、高信誉买家一键秒退，减少纠纷升级，对齐 Top 商家打法。',
        entryUrl:'#', entryText:'配置规则 →',
        scoreBreakdown:{ fit:88, speed:96, cost:82, roi:92 },
        steps:['设定秒退适用金额上限与信誉门槛','接入风控白/黑名单','灰度 10% 流量验证坏账率','全量放开'],
        roi:'预估纠纷升级率 -1.2pt，坏账可控'
      },
      {
        key:'logistics-claim', icon:'📦', name:'物流破损理赔直通车', index:84, scene:'物流',
        desc:'破损场景自动核验并触发保险理赔，免除买家举证成本。',
        entryUrl:'#', entryText:'接入承运商 →',
        scoreBreakdown:{ fit:90, speed:80, cost:78, roi:85 },
        steps:['对接承运商理赔 API','配置破损判定规则（图片识别）','设置自动赔付额度','监测理赔时效'],
        roi:'预估破损投诉处理时长 -70%'
      },
      {
        key:'size-helper', icon:'📏', name:'智能尺码推荐组件', index:78, scene:'商品',
        desc:'下单前拦截尺码不符退货，嵌入详情页 / 购物车。',
        entryUrl:'#', entryText:'安装组件 →',
        scoreBreakdown:{ fit:82, speed:70, cost:74, roi:80 },
        steps:['导入历史退换尺码数据','在详情页嵌入推荐入口','A/B 测试推荐准确率','迭代模型'],
        roi:'预估尺码类退货率 -2.3pt'
      },
      {
        key:'qc', icon:'🔍', name:'全量智能质检', index:73, scene:'服务',
        desc:'100% 覆盖会话/通话质检，替代抽检，沉淀服务洞察。',
        entryUrl:'#', entryText:'开启质检 →',
        scoreBreakdown:{ fit:76, speed:68, cost:70, roi:78 },
        steps:['接入会话/通话数据源','配置质检维度与违规话术库','生成日报与坐席评分','闭环培训'],
        roi:'预估质检覆盖率 5%→100%，成本 -50%'
      }
    ],

    /** @type {SceneToolMatrix}  场景×工具匹配矩阵（0-100 匹配度） */
    matrix: {
      scenes: [
        { key:'goods', label:'商品描述差异' },
        { key:'logistics', label:'物流破损' },
        { key:'size', label:'尺码不符' },
        { key:'service', label:'客服响应' }
      ],
      tools: [
        { key:'ai-nego', label:'AI协商' },
        { key:'fast-refund', label:'极速退款' },
        { key:'logistics-claim', label:'破损理赔' },
        { key:'size-helper', label:'尺码助手' },
        { key:'qc', label:'全量质检' }
      ],
      match: {
        goods:     { 'ai-nego':96, 'fast-refund':74, 'logistics-claim':22, 'size-helper':40, 'qc':58 },
        logistics: { 'ai-nego':60, 'fast-refund':68, 'logistics-claim':95, 'size-helper':10, 'qc':44 },
        size:      { 'ai-nego':55, 'fast-refund':50, 'logistics-claim':12, 'size-helper':92, 'qc':38 },
        service:   { 'ai-nego':90, 'fast-refund':62, 'logistics-claim':30, 'size-helper':18, 'qc':85 }
      }
    },

    /** 组合处置套餐（针对当前 TOP 问题打包） */
    combo: {
      title: '针对当前 TOP 3 问题的推荐处置套餐',
      items: ['ai-nego', 'logistics-claim', 'size-helper'],
      effect: '预估综合满意度 +6.4pt · 退货率 -3.1pt · 人工工作量 -30%'
    }
  };
})(window);

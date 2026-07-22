/* 模块2 根因分析 mock —— 三级下钻树，按 contract.js RootCauseNode 填充 */
(function (root) {
  var ASA = (root.ASA = root.ASA || {});
  var data = (ASA.data = ASA.data || {});

  data.rootCause = {
    // 被诊断的目标指标
    target: { metric:'服务满意度', value:89.1, targetValue:95, deltaPct:-8.2, confidence:92, sampleSize:1284 },

    /** @type {RootCauseNode[]}  L1 根因大类 */
    tree: [
      {
        id: 'desc', name: '商品描述与实物差异', pct: 48, count: 616, confidence: 93,
        children: [
          {
            id: 'desc-color', name: '颜色 / 色差', pct: 42, count: 259, confidence: 90,
            evidence: {
              skus: [
                { sku:'W2026-0431', name:'法式碎花连衣裙 · 米白', impact: 88 },
                { sku:'W2026-0512', name:'醋酸缎面半身裙 · 雾蓝', impact: 71 },
                { sku:'W2026-0388', name:'羊毛混纺大衣 · 燕麦', impact: 55 },
                { sku:'W2026-0290', name:'真丝衬衫 · 藕粉', impact: 43 }
              ],
              reviews: [
                { text:'实物颜色和图片差好多，图片是米白实物偏黄，很失望', sentiment:'愤怒', keywords:['颜色','偏黄','差好多'] },
                { text:'色差太严重了，买家秀和卖家秀两个色', sentiment:'不满', keywords:['色差','两个色'] },
                { text:'雾蓝拍出来是灰的，客服说显示器问题', sentiment:'质疑', keywords:['雾蓝','灰','显示器'] }
              ]
            },
            advices: [
              { icon:'📸', title:'补充多光源实拍图', body:'对色差 TOP SKU 增加自然光/室内光/暖光三组实拍，并在详情页标注"以实物为准"。', impact:'预估该细分差评 -55%', tag:'内容' },
              { icon:'🎨', title:'标注标准色卡编号', body:'为面料标注 Pantone 或统一色卡编号，减少主观色彩预期偏差。', impact:'预估满意度 +2.1pt', tag:'内容' }
            ]
          },
          {
            id: 'desc-material', name: '材质 / 面料手感', pct: 31, count: 191, confidence: 87,
            evidence: {
              skus: [
                { sku:'W2026-0388', name:'羊毛混纺大衣 · 燕麦', impact: 79 },
                { sku:'W2026-0455', name:'针织开衫 · 焦糖', impact: 62 },
                { sku:'W2026-0501', name:'醋酸阔腿裤 · 黑', impact: 48 }
              ],
              reviews: [
                { text:'说是羊毛，摸起来全是化纤感，很扎', sentiment:'愤怒', keywords:['羊毛','化纤感','扎'] },
                { text:'面料很薄很廉价，跟描述的"高级醋酸"不符', sentiment:'不满', keywords:['薄','廉价','醋酸'] }
              ]
            },
            advices: [
              { icon:'🧵', title:'公示面料成分克重', body:'详情页明确标注成分比例、克重与手感说明，管理预期。', impact:'预估材质类退货 -40%', tag:'内容' },
              { icon:'🎥', title:'增加面料细节视频', body:'拍摄面料垂坠/拉伸/触感短视频，降低"想象落差"。', impact:'预估满意度 +1.8pt', tag:'内容' }
            ]
          },
          {
            id: 'desc-size', name: '尺寸描述模糊', pct: 18, count: 111, confidence: 84,
            evidence: {
              skus: [
                { sku:'W2026-0512', name:'醋酸缎面半身裙 · 雾蓝', impact: 66 },
                { sku:'W2026-0431', name:'法式碎花连衣裙 · 米白', impact: 51 }
              ],
              reviews: [
                { text:'尺码表和实物差2cm，按表选的还是小了', sentiment:'不满', keywords:['尺码表','差2cm','小了'] },
                { text:'没有模特身高体重参考，完全靠猜', sentiment:'困惑', keywords:['模特','身高体重','靠猜'] }
              ]
            },
            advices: [
              { icon:'📏', title:'补全平铺量法与模特参数', body:'统一标注平铺测量方式、模特身高体重及穿着码数。', impact:'预估尺寸类退货 -35%', tag:'内容' }
            ]
          },
          { id:'desc-other', name:'其他描述问题', pct:9, count:55, confidence:80,
            evidence:{ skus:[{sku:'—',name:'零散反馈，无集中 SKU',impact:20}], reviews:[{text:'配件和图片不一样，少了腰带',sentiment:'不满',keywords:['配件','少了腰带']}] },
            advices:[{icon:'📝',title:'核对赠品/配件清单',body:'详情页与实物配件清单逐项核对。',impact:'预估投诉 -20%',tag:'履约'}] }
        ]
      },
      {
        id: 'logistics', name: '物流破损 / 包装不当', pct: 21, count: 270, confidence: 91,
        children: [
          {
            id: 'log-broken', name: '运输破损', pct: 58, count: 157, confidence: 89,
            evidence: {
              skus: [
                { sku:'H2026-0071', name:'陶瓷香薰礼盒', impact: 92 },
                { sku:'H2026-0088', name:'玻璃摆件套装', impact: 77 }
              ],
              reviews: [
                { text:'收到就是碎的，包装就一层塑料袋', sentiment:'愤怒', keywords:['碎的','一层塑料袋'] },
                { text:'易碎品居然不加固，物流一摔就完了', sentiment:'愤怒', keywords:['易碎品','不加固'] }
              ]
            },
            advices: [
              { icon:'📦', title:'易碎品默认加固包装', body:'陶瓷/玻璃类目默认气泡膜+加固箱+易碎标，成本可转嫁部分至定价。', impact:'预估破损投诉 -60%', tag:'履约' }
            ]
          },
          {
            id: 'log-pack', name: '包装简陋', pct: 42, count: 113, confidence: 85,
            evidence: {
              skus: [{ sku:'W2026-0455', name:'针织开衫 · 焦糖', impact: 48 }],
              reviews: [{ text:'高价买的衣服，塑料袋一裹就发货，很掉价', sentiment:'不满', keywords:['塑料袋','掉价'] }]
            },
            advices: [
              { icon:'🎁', title:'升级品牌包装', body:'中高客单商品采用品牌礼盒/无纺布袋，提升开箱体验。', impact:'预估满意度 +1.5pt', tag:'履约' }
            ]
          }
        ]
      },
      {
        id: 'size', name: '尺码 / 规格不符', pct: 17, count: 218, confidence: 88,
        children: [
          { id:'size-fit', name:'版型偏差', pct:64, count:140, confidence:86,
            evidence:{ skus:[{sku:'W2026-0501',name:'醋酸阔腿裤 · 黑',impact:74},{sku:'W2026-0290',name:'真丝衬衫 · 藕粉',impact:52}],
              reviews:[{text:'平时M码，这个M穿上像L，版型太大',sentiment:'不满',keywords:['M码','像L','版型太大']}] },
            advices:[{icon:'📐',title:'上线智能尺码助手',body:'接入尺码推荐组件，基于历史退换数据个性化推荐。',impact:'预估退货率 -2.3pt',tag:'工具'}] },
          { id:'size-spec', name:'规格参数错误', pct:36, count:78, confidence:82,
            evidence:{ skus:[{sku:'H2026-0071',name:'陶瓷香薰礼盒',impact:40}],
              reviews:[{text:'页面写500ml实际300ml，虚标',sentiment:'愤怒',keywords:['500ml','300ml','虚标']}] },
            advices:[{icon:'✅',title:'规格参数复核',body:'上架前强制校验规格字段与实物一致。',impact:'预估投诉 -30%',tag:'履约'}] }
        ]
      },
      {
        id: 'service', name: '客服响应慢', pct: 9, count: 116, confidence: 86,
        children: [
          { id:'svc-slow', name:'首响超时', pct:70, count:81, confidence:88,
            evidence:{ skus:[{sku:'—',name:'非SKU相关，客服产能问题',impact:60}],
              reviews:[{text:'问了半天没人回，等了2小时',sentiment:'愤怒',keywords:['没人回','等了2小时']}] },
            advices:[{icon:'⚡',title:'启用 AI 协商自动应答',body:'复用现有 AI 协商助手对标准退款场景秒级首响。',impact:'预估时效 6.8h→2.1h',tag:'复用'}] },
          { id:'svc-quality', name:'话术生硬', pct:30, count:35, confidence:80,
            evidence:{ skus:[{sku:'—',name:'客服话术质检问题',impact:35}],
              reviews:[{text:'客服像机器人，一直复制粘贴模板',sentiment:'不满',keywords:['机器人','复制粘贴']}] },
            advices:[{icon:'🔍',title:'全量质检 + 话术优化',body:'AI 全量质检识别生硬话术，纳入坐席培训。',impact:'预估满意度 +1.2pt',tag:'工具'}] }
        ]
      },
      { id:'other', name:'其他', pct:5, count:64, confidence:78,
        children:[
          { id:'other-misc', name:'零散问题', pct:100, count:64, confidence:78,
            evidence:{ skus:[{sku:'—',name:'长尾零散反馈',impact:15}], reviews:[{text:'各种偶发问题，无明显集中',sentiment:'中性',keywords:['偶发']}] },
            advices:[{icon:'📊',title:'持续监测长尾',body:'保持监测，暂不单独立项。',impact:'—',tag:'内容'}] }
        ] }
    ]
  };
})(window);

/* ============================================================
   数据契约（Data Contract）—— window.ASA.data 的结构定义
   本文件只含 JSDoc typedef 与 REST 映射注释，不含数据本身。
   各模块 mock 数据在 data/*.data.js 中按此契约填充。

   命名空间约定：
     window.ASA.data = {
       health, dashboard, rootCause, risk, tools, benchmark
     }
   将来接后端时，把各 .data.js 换成 fetch 对应接口即可，
   页面渲染层不需改动（面向契约编程）。
   ============================================================ */

/**
 * @typedef {Object} HealthScore  店铺售后健康分（侧栏）
 * @property {number} score        0-100
 * @property {'good'|'warning'|'serious'|'critical'} status
 * @property {string} label        文案，如 "店铺售后健康分 · 预警"
 *  → GET /api/shops/{id}/health
 */

/**
 * @typedef {Object} MetricPoint
 * @property {string} date   "MM-DD" 或 "第 N 天"
 * @property {number} value
 */
/**
 * @typedef {Object} Metric  考核指标
 * @property {string} key
 * @property {string} name
 * @property {number} value
 * @property {string} unit           "%" | "h" | ...
 * @property {number} target
 * @property {number} deltaPct       环比增量（正=上升）
 * @property {boolean} invert        true=越小越好（时效、纠纷率）
 * @property {'good'|'warning'|'serious'|'critical'} status
 * @property {number[]} spark        近 N 期迷你趋势
 * @property {number} confidence     AI 置信度 0-100
 * @property {number} sampleSize     样本量
 *  → GET /api/shops/{id}/metrics?range=30d
 */

/**
 * @typedef {Object} RootCauseNode  根因树节点（支持多级下钻）
 * @property {string} id
 * @property {string} name
 * @property {number} pct            在父级中的占比
 * @property {number} count          归因样本条数
 * @property {number} [confidence]
 * @property {RootCauseNode[]} [children]   有则可继续下钻
 * @property {RCEvidence} [evidence]        叶子节点的证据层
 * @property {Advice[]} [advices]           该节点的改善建议
 *  → GET /api/shops/{id}/root-causes?metric={key}&path={id/id}
 */
/**
 * @typedef {Object} RCEvidence
 * @property {{sku:string,name:string,impact:number}[]} skus   受影响 TOP SKU（impact 0-100）
 * @property {{text:string,sentiment:string,keywords:string[]}[]} reviews  典型差评样本
 */
/**
 * @typedef {Object} Advice
 * @property {string} icon
 * @property {string} title
 * @property {string} body
 * @property {string} impact    预估收益文案
 * @property {string} tag       分类：内容/履约/工具/复用
 */

/**
 * @typedef {Object} RiskItem
 * @property {string} key
 * @property {string} name
 * @property {'good'|'warning'|'serious'|'critical'} status
 * @property {number} value
 * @property {number} target
 * @property {number} deviation      偏离百分比（负=低于目标）
 * @property {string} trend          趋势描述
 * @property {Forecast} forecast
 *  → GET /api/shops/{id}/risks
 */
/**
 * @typedef {Object} Forecast
 * @property {number|null} etaDays       预计触红线天数；<=0 已触线；null 安全
 * @property {number} redline            考核红线值
 * @property {number[]} actual           历史实际值
 * @property {number[]} forecast         外推预测值（首点与 actual 末点衔接）
 * @property {{lo:number,hi:number}[]} band  预测置信带
 */

/**
 * @typedef {Object} AlertEvent  预警事件（时间线）
 * @property {string} time       "07-20 14:32"
 * @property {string} metric
 * @property {'warning'|'serious'|'critical'} level
 * @property {string} reason
 *  → GET /api/shops/{id}/alerts?limit=N
 */

/**
 * @typedef {Object} Tool  处置工具
 * @property {string} key
 * @property {string} icon
 * @property {string} name
 * @property {string} desc
 * @property {number} index               推荐指数 0-100
 * @property {string} scene               主适用场景标签
 * @property {string} entryUrl            入口链接
 * @property {string} entryText
 * @property {{fit:number,speed:number,cost:number,roi:number}} scoreBreakdown  4 维评分 0-100
 * @property {string[]} steps             使用说明步骤
 * @property {string} roi                 预估 ROI 文案
 *  → GET /api/shops/{id}/tool-recommendations
 */
/**
 * @typedef {Object} SceneToolMatrix  场景×工具匹配矩阵
 * @property {{key:string,label:string}[]} scenes
 * @property {{key:string,label:string}[]} tools
 * @property {Object.<string,Object.<string,number>>} match  match[sceneKey][toolKey]=0..100
 */

/**
 * @typedef {Object} BenchAxis  对标维度
 * @property {string} name
 * @property {number} self
 * @property {number} top
 */
/**
 * @typedef {Object} Strategy  标杆策略
 * @property {string} icon
 * @property {string} name
 * @property {string} brief
 * @property {string} detail
 * @property {string} scene
 * @property {string} effect
 * @property {'低'|'中'|'高'} difficulty
 *  → GET /api/industry/{cat}/top-strategies
 */

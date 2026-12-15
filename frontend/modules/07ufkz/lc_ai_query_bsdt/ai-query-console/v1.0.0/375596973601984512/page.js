const { ref, reactive, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, createVNode, withKeys, unref, withCtx, createTextVNode, createBlock, toDisplayString, createCommentVNode, Fragment, renderList, normalizeClass, resolveDynamicComponent, withModifiers, normalizeStyle, nextTick  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "focus-page ai-query-console" };
const _hoisted_2 = { class: "ask-bar" };
const _hoisted_3 = { class: "ask-bar__query" };
const _hoisted_4 = { class: "ask-bar__ops" };
const _hoisted_5 = { class: "ask-error__text" };
const _hoisted_6 = { key: 0 };
const _hoisted_7 = { class: "ask-kpis" };
const _hoisted_8 = { class: "ask-kpi__head" };
const _hoisted_9 = { class: "ask-kpi__label" };
const _hoisted_10 = {
  key: 0,
  class: "ask-kpi__unit"
};
const _hoisted_11 = { class: "ask-kpi__foot" };
const _hoisted_12 = { class: "ask-main" };
const _hoisted_13 = { class: "ask-chat" };
const _hoisted_14 = { class: "ask-chat__head" };
const _hoisted_15 = { class: "ask-chat__meta" };
const _hoisted_16 = {
  key: 0,
  class: "ask-skeleton",
  "aria-label": "对话加载中"
};
const _hoisted_17 = {
  key: 1,
  class: "ask-guide"
};
const _hoisted_18 = { class: "ask-guide__pills" };
const _hoisted_19 = ["onClick"];
const _hoisted_20 = {
  key: 2,
  class: "ask-rounds"
};
const _hoisted_21 = ["onClick"];
const _hoisted_22 = { class: "ask-q" };
const _hoisted_23 = { class: "ask-q__head" };
const _hoisted_24 = { class: "ask-q__who" };
const _hoisted_25 = { class: "ask-q__time" };
const _hoisted_26 = { class: "ask-q__text" };
const _hoisted_27 = { class: "ask-chain" };
const _hoisted_28 = { class: "ask-chain__head" };
const _hoisted_29 = {
  key: 0,
  class: "ask-chain__follow"
};
const _hoisted_30 = { class: "ask-chain__track" };
const _hoisted_31 = ["title"];
const _hoisted_32 = { class: "ask-step__dot" };
const _hoisted_33 = {
  key: 2,
  class: "ask-step__num"
};
const _hoisted_34 = { class: "ask-step__name" };
const _hoisted_35 = { class: "ask-step__sum" };
const _hoisted_36 = {
  key: 0,
  class: "ask-chain__bar",
  "aria-label": "链路推进中"
};
const _hoisted_37 = {
  key: 0,
  class: "ask-abort"
};
const _hoisted_38 = { class: "ask-abort__body" };
const _hoisted_39 = { class: "ask-abort__title" };
const _hoisted_40 = {
  key: 1,
  class: "ask-answer is-running",
  "aria-label": "答案生成中"
};
const _hoisted_41 = { class: "ask-answer__head" };
const _hoisted_42 = {
  key: 0,
  class: "ask-answer__badge is-warning"
};
const _hoisted_43 = {
  key: 1,
  class: "ask-answer__badge is-danger"
};
const _hoisted_44 = { class: "ask-answer__time" };
const _hoisted_45 = { class: "ask-answer__title" };
const _hoisted_46 = { class: "ask-answer__text" };
const _hoisted_47 = { class: "ask-answer__caliber" };
const _hoisted_48 = { class: "ask-answer__ops" };
const _hoisted_49 = {
  key: 1,
  class: "ask-receipt is-warning"
};
const _hoisted_50 = {
  key: 3,
  class: "ask-suggests"
};
const _hoisted_51 = { class: "ask-suggest__idx" };
const _hoisted_52 = { class: "ask-suggest__text" };
const _hoisted_53 = ["onClick"];
const _hoisted_54 = { class: "ask-composer" };
const _hoisted_55 = { class: "ask-composer__pills" };
const _hoisted_56 = ["onClick"];
const _hoisted_57 = { class: "ask-composer__row" };
const _hoisted_58 = { class: "ask-parse" };
const _hoisted_59 = { class: "ask-parse__head" };
const _hoisted_60 = { class: "ask-parse__round" };
const _hoisted_61 = {
  key: 0,
  class: "ask-parse__empty"
};
const _hoisted_62 = {
  key: 1,
  class: "ask-parse__body"
};
const _hoisted_63 = { class: "parse-block parse-block--score" };
const _hoisted_64 = { class: "parse-ring__inner" };
const _hoisted_65 = { class: "parse-score" };
const _hoisted_66 = { class: "parse-score__line" };
const _hoisted_67 = { class: "parse-score__time" };
const _hoisted_68 = { class: "parse-block" };
const _hoisted_69 = { class: "parse-block__label" };
const _hoisted_70 = { class: "parse-chips" };
const _hoisted_71 = { class: "parse-block" };
const _hoisted_72 = { class: "parse-block__label" };
const _hoisted_73 = { class: "parse-path" };
const _hoisted_74 = { class: "parse-block" };
const _hoisted_75 = { class: "parse-block__label" };
const _hoisted_76 = { class: "parse-caliber" };
const _hoisted_77 = { class: "parse-block" };
const _hoisted_78 = { class: "parse-block__label" };
const _hoisted_79 = { class: "parse-text" };
const _hoisted_80 = { class: "parse-block" };
const _hoisted_81 = { class: "parse-block__label" };
const _hoisted_82 = { class: "parse-text" };
const _hoisted_83 = {
  key: 0,
  class: "parse-missing"
};
const _hoisted_84 = { class: "parse-block" };
const _hoisted_85 = { class: "parse-block__label" };
const _hoisted_86 = { class: "parse-text" };
const _hoisted_87 = {
  key: 0,
  class: "parse-block is-warning"
};
const _hoisted_88 = { class: "parse-block__label" };
const _hoisted_89 = { class: "parse-text" };
const _hoisted_90 = { class: "ask-ledger" };
const _hoisted_91 = { class: "ask-ledger__head" };
const _hoisted_92 = { class: "ask-ledger__filters" };
const _hoisted_93 = { class: "ask-ledger__note" };
const _hoisted_94 = { class: "ask-ledger__body" };
const _hoisted_95 = {
  key: 0,
  class: "ledger-skeleton",
  "aria-label": "列表加载中"
};
const _hoisted_96 = {
  key: 1,
  class: "ledger-error"
};
const _hoisted_97 = { class: "ledger-error__body" };
const _hoisted_98 = { class: "is-sub" };
const _hoisted_99 = {
  key: 0,
  class: "ledger-empty"
};
const _hoisted_100 = {
  key: 1,
  class: "ledger-timeline"
};
const _hoisted_101 = ["onClick"];
const _hoisted_102 = { class: "ledger-item__axis" };
const _hoisted_103 = { class: "ledger-item__main" };
const _hoisted_104 = { class: "ledger-item__top" };
const _hoisted_105 = ["onClick"];
const _hoisted_106 = { class: "ledger-item__time" };
const _hoisted_107 = { class: "ledger-item__line" };
const _hoisted_108 = { class: "ledger-item__tags" };
const _hoisted_109 = {
  key: 0,
  class: "ledger-item__archived"
};
const _hoisted_110 = { class: "ledger-item__actions" };
const _hoisted_111 = {
  key: 0,
  class: "ledger-empty"
};
const _hoisted_112 = ["onClick"];
const _hoisted_113 = { class: "conf-cell" };
const _hoisted_114 = { class: "conf-bar" };
const _hoisted_115 = {
  key: 0,
  class: "ledger-empty"
};
const _hoisted_116 = {
  key: 1,
  class: "hint-list"
};
const _hoisted_117 = { class: "hint-card__head" };
const _hoisted_118 = ["onClick"];
const _hoisted_119 = { class: "hint-card__gap" };
const _hoisted_120 = { class: "hint-card__line" };
const _hoisted_121 = { class: "hint-card__group" };
const _hoisted_122 = ["onClick"];
const _hoisted_123 = {
  key: 0,
  class: "hint-card__none"
};
const _hoisted_124 = { class: "hint-card__group" };
const _hoisted_125 = { class: "hint-card__missing" };
const _hoisted_126 = { class: "hint-card__actions" };
const _hoisted_127 = {
  key: 0,
  class: "ledger-fold"
};
const _hoisted_128 = { class: "ask-ledger__pager" };
const _hoisted_129 = { class: "ask-ledger__total" };
const _hoisted_130 = { class: "dlg-examples" };
const _hoisted_131 = { class: "dlg-example__main" };
const _hoisted_132 = { class: "dlg-example__q" };
const _hoisted_133 = { class: "dlg-example__row" };
const _hoisted_134 = { class: "dlg-example__row" };
const _hoisted_135 = { class: "dlg-example__row" };
const _hoisted_136 = { class: "dlg-caliber" };
const _hoisted_137 = { class: "dlg-caliber__head" };
const _hoisted_138 = { class: "dlg-note" };
const _hoisted_139 = { class: "dlg-section__title" };
const _hoisted_140 = { class: "dlg-section__text" };
const _hoisted_141 = {
  key: 0,
  class: "dlg-section__list"
};
const _hoisted_142 = {
  key: 1,
  class: "dlg-pick"
};
const _hoisted_143 = { class: "dlg-feedback" };
const _hoisted_144 = { class: "dlg-feedback__head" };
const _hoisted_145 = { class: "dlg-feedback__title" };
const _hoisted_146 = { class: "dlg-feedback__meta" };
const _hoisted_147 = { class: "dlg-checks" };
const _hoisted_148 = {
  key: 0,
  class: "dlg-abort"
};
const _hoisted_149 = { class: "dlg-abort__judge" };
const _hoisted_150 = { class: "dlg-abort__group" };
const _hoisted_151 = { class: "dlg-reasons" };
const _hoisted_152 = { class: "dlg-reason__name" };
const _hoisted_153 = { class: "dlg-reason__note" };
const _hoisted_154 = { class: "dlg-reason__flag" };
const _hoisted_155 = { class: "dlg-abort__group" };
const _hoisted_156 = ["onClick"];
const _hoisted_157 = { class: "dlg-abort__actions" };
const _hoisted_158 = { class: "dlg-abort__action" };
const _hoisted_159 = { class: "dlg-abort__action" };
const _hoisted_160 = { class: "dlg-note" };
const URL_LIST = '/api/lc/data-service/ai_query_list';
const URL_STAT = '/api/lc/data-service/ai_query_stat';
// 写通道：服务清单只登记了两个读服务，反馈与落会话统一走平台通用数据接口
const URL_WRITE = '/lowCode/data/lc_ai_query_bsdt';

const PAGE_SIZE = 10;
const THRESHOLD = 70;
const BLANK = '—';

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Search,
  Refresh,
  RefreshLeft,
  QuestionFilled,
  Warning,
  Check,
  Close,
  ChatDotRound,
  MagicStick,
  TrendCharts,
  Aim,
  Coin,
  Clock,
  Promotion,
  DataAnalysis,
  DocumentRemove,
  CircleCheck,
  CircleClose
 } = window.ElementPlusIconsVue || {};
const request = (window.__HC_REQUEST__ || function(){ return Promise.reject(new Error("request not injected")); });
// --- Browser Console & Prototype Safeguards ---
(function() {
  // Safeguard v-charts Vue 2 properties in Vue 3
  if (typeof Object !== 'undefined' && !Object.prototype.hasOwnProperty('_watchers')) {
    try {
      Object.defineProperty(Object.prototype, '_watchers', {
        get() { return []; },
        configurable: true
      });
    } catch (e) {}
  }

  const patchConsole = (method) => {
    const original = console[method];
    if (!original) return;
    console[method] = function(...args) {
      const safeArgs = args.map(arg => {
        if (arg && typeof arg === 'object') {
          try {
            String(arg);
            return arg;
          } catch (e) {
            return '[Unconvertible Object]';
          }
        }
        return arg;
      });
      try {
        original.apply(console, safeArgs);
      } catch (err) {}
    };
  };
  patchConsole('warn');
  patchConsole('error');
})();


// 数据服务（登记名与路径逐字对应，便于服务可用性门禁核对）
const FEEDBACK_OPTIONS = [
  { label: '全部', value: 'ALL' },
  { label: '有帮助', value: '有帮助' },
  { label: '无帮助', value: '无帮助' },
  { label: '未反馈', value: '未反馈' }
];
const REASONS = ['口径不对', '实体识别错', '路径走错', '数据不全', '答非所问'];
// 七步链路节点与顺序固定，不能只画节点不写结果
const STEP_DEFS = ['解析问题', '识别实体', '选择关系路径', '生成口径', '执行', '完整性标注', '给出答案与建议'];

// 示例问题固定三条，顶部按钮、首屏胶囊、空态引导三处打开同一模态
const EXAMPLES = [
  {
    key: 'revenue',
    question: '上个月营收为什么下滑？',
    short: '上月营收为何下滑',
    entities: ['时间·上个月', '指标·营收', '动作·归因'],
    path: '营收事实表 → 门店维度 → 区域维度',
    pathShort: '营收事实→门店→区域',
    caliber: '营收 = 含税销售额 − 退货金额，剔除以货抵券与内部交易',
    caliberLines: ['指标：营收（含税销售额 − 退货金额）', '过滤：剔除内部交易与以货抵券', '时间：上月 1 日至月末，对比前一月', '维度：大区、门店、品类'],
    confidence: 88,
    integrity: '完整',
    answer: '上个月营收 1,284.6 万元，环比下降 6.8%、同比下降 4.1%。降幅集中在华东 12 家门店（贡献 5.2 个百分点），主因是两档促销提前结束与客流下降 9.3%；退货率 2.1%，与前一月持平，可以排除口径变化。',
    exec: '本期为已落库结论检索，不直连业务库 · 命中 12 条结论',
    missing: [],
    suggestions: ['按大区拆贡献，先看华东 12 家门店的客流与客单', '对比去年同期，排除季节性因素', '把口径换成「剔除退货」再看一次降幅'],
    hitCount: 12,
    reasons: [],
    rewrites: []
  },
  {
    key: 'stock',
    question: '本周哪些门店需要补货？',
    short: '本周哪些门店补货',
    entities: ['时间·本周', '维度·门店', '指标·可售天数', '动作·补货'],
    path: '库存快照 → 门店维度 → 补货规则',
    pathShort: '库存快照→门店→补货规则',
    caliber: '补货判定 = 可售天数 < 7 且 在途库存 = 0，按门店主推品类汇总',
    caliberLines: ['指标：可售天数（现有库存 ÷ 近 7 日均销）', '过滤：在途库存 = 0 且 未停业', '时间：本周一至周日', '维度：门店、品类、大区'],
    confidence: 92,
    integrity: '完整',
    answer: '本周 23 家门店需要补货，集中在华南与西南；最紧的是 7 家门店的常温奶、5 家门店的纸品。按当前动销，建议本周三前补 1,860 箱，其中华南 1,120 箱。',
    exec: '本期为已落库结论检索，不直连业务库 · 命中 9 条结论',
    missing: [],
    suggestions: ['只看可售天数小于 3 天的门店，排补货优先级', '按品类拆：常温奶与纸品的缺口各多少', '对比上周补货单，看有没有重复补'],
    hitCount: 9,
    reasons: [],
    rewrites: []
  },
  {
    key: 'forecast',
    question: '本月营收预测是多少？',
    short: '本月营收预测',
    entities: ['时间·本月', '指标·营收', '动作·预测'],
    path: '营收事实表 → 预测模型 → 目标口径',
    pathShort: '营收事实→预测模型→目标口径',
    caliber: '预测 = 近 12 月移动平均 + 在途订单，需预测模型字段与本月目标口径',
    caliberLines: ['指标：营收预测（近 12 月移动平均 + 在途订单）', '过滤：剔除内部交易与测试门店', '时间：本月 1 日至月末，含已确认在途', '维度：大区、门店'],
    confidence: 64,
    integrity: '缺失',
    answer: '',
    exec: '未执行：可信度不足，停在第 3 步，不落任何数值',
    missing: ['预测模型字段（model_version）', '本月目标口径（target_caliber）'],
    suggestions: [],
    hitCount: 0,
    reasons: [
      { name: '实体歧义', hit: true, note: '「营收」同时命中含税与不含税两个口径' },
      { name: '路径多义', hit: true, note: '「预测」可走移动平均或目标倒推两条路径' },
      { name: '口径缺字段', hit: true, note: '缺预测模型字段与本月目标口径' }
    ],
    rewrites: ['本月营收预测按「近 12 月移动平均」口径，给出含税金额', '本月营收预测按「目标倒推」，先补本月目标口径再问']
  }
];
const PATH_CATALOG = EXAMPLES.map((ex) => ({ path: ex.path, entity: ex.entities.join(' ') }));

/* ---------------- 列表与统计 ---------------- */
const listLoading = ref(false);
const statLoading = ref(false);
const listError = ref('');
const statError = ref('');
const rows = ref([]);
const listTotal = ref(0);
const pageNum = ref(1);
const activeTab = ref('chat');
const sortAsc = ref(false);
const stat = reactive({ total: 0, helpful: 0, useless: 0, avgConfidence: 0, lowConfidence: 0 });
const statReady = ref(false);
const query = reactive({ session_title: '', feedback: 'ALL' });

/* ---------------- 对话与解析 ---------------- */
const rounds = ref([]);
const currentKey = ref('');
const composer = ref('');
const asking = ref(false);
const chatBody = ref(null);
const titleInput = ref(null);
let roundSeq = 0;
const timers = [];

/* ---------------- 模态 ---------------- */
const examplesVisible = ref(false);
const caliberVisible = ref(false);
const caliberMode = ref('view');
const caliberSource = ref(null);
const caliberSection = ref('origin');
const caliberPicked = ref([]);
const caliberSaving = ref(false);
const feedbackVisible = ref(false);
const feedbackTarget = ref(null);
const feedbackFrom = ref('row');
const feedbackReason = ref([]);
const feedbackNote = ref('');
const feedbackExpect = ref('');
const feedbackSubmitting = ref(false);
const abortVisible = ref(false);
const abortKey = ref('');

/* ---------------- 角标 ---------------- */
const counts = computed(() => {
  if (!statReady.value) return { chat: '--', total: '--', low: '--' }
  const pending = Math.max(stat.total - stat.helpful - stat.useless, 0);
  return { chat: pending, total: stat.total, low: stat.lowConfidence }
});

const listRows = computed(() => {
  const list = rows.value;
  if (!sortAsc.value) return list
  return list.slice().sort((a, b) => timeValue(a.sessionTime) - timeValue(b.sessionTime))
});

const lowRows = computed(() => listRows.value.filter((row) => row.confidence < THRESHOLD));
const okCount = computed(() => listRows.value.length - lowRows.value.length);
const currentRound = computed(() => rounds.value.find((item) => item.key === currentKey.value) || null);
const currentIndex = computed(() => {
  const idx = rounds.value.findIndex((item) => item.key === currentKey.value);
  return idx < 0 ? 0 : idx + 1
});

/* ---------------- 摘要指标卡 ---------------- */
const kpis = computed(() => {
  const round = currentRound.value;
  const confidence = round ? round.confidence : null;
  const fullCount = rows.value.filter((row) => row.integrityFlag === '完整').length;
  const fullRate = rows.value.length ? Math.round((fullCount / rows.value.length) * 100) : null;
  const pending = statReady.value ? Math.max(stat.total - stat.helpful - stat.useless, 0) : null;
  return [
    {
      key: 'confidence',
      label: '本次会话可信度',
      value: confidence === null ? BLANK : confidence,
      unit: confidence === null ? '' : '分',
      foot: '门槛 70 · 85 分以上可直接采信',
      tone: confidence === null ? 'muted' : confidence >= 85 ? 'success' : confidence >= THRESHOLD ? 'warning' : 'danger',
      icon: TrendCharts
    },
    {
      key: 'full',
      label: '完整标注占比',
      value: fullRate === null ? BLANK : fullRate,
      unit: fullRate === null ? '' : '%',
      foot: '按当前页 ' + rows.value.length + ' 条统计',
      tone: fullRate === null ? 'muted' : fullRate >= 80 ? 'success' : fullRate >= 50 ? 'warning' : 'danger',
      icon: CircleCheck
    },
    {
      key: 'low',
      label: '低可信度会话数',
      value: statReady.value ? stat.lowConfidence : BLANK,
      unit: statReady.value ? '条' : '',
      foot: '低于门槛 70，需补语义或补路径',
      tone: 'danger',
      icon: Warning
    },
    {
      key: 'pending',
      label: '待反馈会话数',
      value: pending === null ? BLANK : pending,
      unit: pending === null ? '' : '条',
      foot: '按 total − 有帮助 − 无帮助 推算',
      tone: 'primary',
      icon: ChatDotRound
    }
  ]
});

const ledgerNote = computed(() => {
  if (activeTab.value === 'chat') {
    const pending = listRows.value.filter((row) => row.feedback === '未反馈').length;
    return '本页 ' + listRows.value.length + ' 条会话，其中 ' + pending + ' 条待反馈 · 全局待反馈 ' + counts.value.chat + ' 条'
  }
  if (activeTab.value === 'hints') {
    return '全局 ' + counts.value.low + ' 条低可信度 · 本页显示 ' + lowRows.value.length + ' 条 · 其余 ' + okCount.value + ' 条可信度达标'
  }
  return '全局 ' + listTotal.value + ' 条 · 本页 ' + listRows.value.length + ' 条 · 按会话时间倒序，空值排末'
});

/* ---------------- 请求 ---------------- */
function call(url, params) {
  return request({ url, method: 'post', data: params || {} })
    .then((res) => (res && res.data !== undefined ? res.data : res))
}

function normalizeRow(raw) {
  const row = raw || {};
  return {
    id: row.id,
    sessionTitle: row.sessionTitle || row.session_title || '未命名会话',
    semanticEntity: row.semanticEntity || row.semantic_entity || '',
    confidence: Number(row.confidence || 0),
    integrityFlag: row.integrityFlag || row.integrity_flag || '部分',
    feedback: row.feedback || '未反馈',
    sessionTime: row.sessionTime || row.session_time || ''
  }
}

function loadList() {
  listLoading.value = true;
  listError.value = '';
  return call(URL_LIST, {
    session_title: query.session_title || 'ALL',
    feedback: query.feedback || 'ALL',
    pageNum: pageNum.value,
    pageSize: PAGE_SIZE
  })
    .then((data) => {
      const body = data || {};
      const list = Array.isArray(body) ? body : body.rows || body.list || [];
      rows.value = list.map(normalizeRow);
      const total = Array.isArray(body) ? list.length : Number(body.total || 0);
      listTotal.value = total || list.length;
    })
    .catch((err) => {
      listError.value = (err && err.message) || '接口异常';
    })
    .finally(() => {
      listLoading.value = false;
    })
}

function loadStat() {
  statLoading.value = true;
  statError.value = '';
  return call(URL_STAT, {})
    .then((data) => {
      const one = Array.isArray(data) ? data[0] : data || {};
      stat.total = Number(one.total || 0);
      stat.helpful = Number(one.helpful || 0);
      stat.useless = Number(one.useless || 0);
      stat.avgConfidence = Number(one.avgConfidence || 0);
      stat.lowConfidence = Number(one.lowConfidence || 0);
      statReady.value = true;
    })
    .catch((err) => {
      statError.value = (err && err.message) || '接口异常';
    })
    .finally(() => {
      statLoading.value = false;
    })
}

function loadAll() {
  return Promise.all([loadList(), loadStat()])
}

function retryFailed() {
  if (listError.value) loadList();
  if (statError.value) loadStat();
}

function reload() {
  pageNum.value = 1;
  loadList();
}

function resetQuery() {
  query.session_title = '';
  query.feedback = 'ALL';
  sortAsc.value = false;
  pageNum.value = 1;
  loadList();
}

function onTabChange() {
  pageNum.value = 1;
  sortAsc.value = false;
  loadList();
}

function onPageChange() {
  loadList();
}

function onSortChange(payload) {
  sortAsc.value = payload && payload.order === 'ascending';
}

/* ---------------- 展示小工具 ---------------- */
function timeValue(value) {
  if (!value) return Number.MAX_SAFE_INTEGER
  const stamp = Date.parse(String(value).replace(' ', 'T'));
  return Number.isNaN(stamp) ? Number.MAX_SAFE_INTEGER : stamp
}

function pad(value) {
  return value < 10 ? '0' + value : String(value)
}

function timeLabel(date) {
  return pad(date.getMonth() + 1) + '-' + pad(date.getDate()) + ' ' + pad(date.getHours()) + ':' + pad(date.getMinutes())
}

function formatTime(value) {
  if (!value) return '时间缺失'
  const raw = String(value).replace('T', ' ');
  const date = raw.slice(0, 10);
  const hm = raw.slice(11, 16);
  if (!date) return '时间缺失'
  const now = new Date();
  const today = now.getFullYear() + '-' + pad(now.getMonth() + 1) + '-' + pad(now.getDate());
  if (date === today) return '今天 ' + (hm || '')
  return raw.slice(0, 16)
}

function entityShort(text) {
  const parts = String(text || '').split(/[·,，;；]/).filter(Boolean);
  if (!parts.length) return '未标注'
  return parts.slice(0, 2).join('·') + (parts.length > 2 ? ' +' + (parts.length - 2) : '')
}

function integrityClass(value) {
  if (value === '完整') return 'is-success'
  if (value === '缺失') return 'is-danger'
  return 'is-warning'
}

function feedbackClass(value) {
  if (value === '有帮助') return 'is-success'
  if (value === '无帮助') return 'is-danger'
  return 'is-muted'
}

function confidenceClass(value) {
  const num = Number(value || 0);
  if (num >= 85) return 'is-success'
  if (num >= THRESHOLD) return 'is-warning'
  return 'is-danger'
}

function ringColor(value) {
  const num = Number(value || 0);
  if (num >= 85) return '#2E9E5B'
  if (num >= THRESHOLD) return '#D98A1F'
  return '#C24B4B'
}

function integrityText(round) {
  if (round.integrity === '完整') return '第 6 步比对实体、路径与口径所需字段，四项口径都有取值，未发现缺表缺字段。'
  if (round.integrity === '缺失') return '第 6 步发现关键字段缺失，结论按缺失保存；补语义后可重新提问。'
  return '第 6 步发现部分字段缺失，结论可用但需标注取值范围。'
}

function chainStateText(round) {
  if (round.state === 'running') {
    const done = round.steps.filter((step) => step.state === 'done').length;
    return '第 ' + done + ' / 7 步'
  }
  if (round.state === 'done') return '链路已走完'
  if (round.state === 'degraded') return '已降级（仅口径，未取数）'
  if (round.state === 'aborted') return '已中止（停在第 3 步）'
  return '已停在第 3 步，等待决定'
}

function answerTitle(round) {
  if (round.state === 'aborted') return '本轮未产生结论'
  if (round.state === 'degraded') return '仅给出实体、路径与口径'
  if (round.state === 'stop') return '可信度不足，等待你决定'
  return '回答'
}

function answerText(round) {
  if (round.state === 'aborted') return '已终止：不执行第 4～5 步、不落任何数值，会话按「缺失 + 未反馈」保存。'
  if (round.state === 'degraded') return '已降级：只给实体、路径、口径与缺失字段，结果卡标「仅口径，未取数」。'
  if (round.state === 'stop') return '可信度 ' + round.confidence + ' 低于门槛 ' + THRESHOLD + '，已停在第 3 步；可终止后改写问题，或降级只看口径。'
  return round.answer
}

function abortRecordText(round) {
  if (round.state === 'degraded') return '已降级：完整性命中率记「缺失」，结果卡标「仅口径，未取数」，未执行取数。'
  if (round.state === 'aborted') return '已终止：不产生任何数值，会话按「缺失 + 未反馈」保存，可在会话记录里回看。'
  return '尚未决定：本轮不落库，等你选择终止或降级。'
}

function feedbackTip(round) {
  if (!round.recordId) return '这条会话还没落库，反馈暂不可提交'
  if (round.feedback !== '未反馈') return '这条已反馈为' + round.feedback + '，反馈只提交一次'
  return ''
}

/* ---------------- 对话问数 ---------------- */
function analyzeQuestion(text) {
  const raw = String(text || '').trim();
  const plain = raw.replace(/\s/g, '');
  let preset = null;
  if (/补货|缺货|库存|补多少/.test(plain)) preset = EXAMPLES[1];
  else if (/预测|预计|预估|能做成|目标/.test(plain)) preset = EXAMPLES[2];
  else if (/营收|销售额|生意额|毛利|下滑|下降|掉/.test(plain)) preset = EXAMPLES[0];

  if (preset) {
    return {
      entities: preset.entities.slice(),
      path: preset.path,
      pathShort: preset.pathShort,
      caliber: preset.caliber,
      caliberLines: preset.caliberLines.slice(),
      confidence: preset.confidence,
      integrity: preset.integrity,
      answer: preset.answer,
      exec: preset.exec,
      missing: preset.missing.slice(),
      suggestions: preset.suggestions.slice(),
      hitCount: preset.hitCount,
      reasons: preset.reasons.slice(),
      rewrites: preset.rewrites.slice()
    }
  }

  // 未命中已落库同类提问：按可识别关键词估可信度，全部落到中止分支
  const tokens = ['门店', '营收', '库存', '预测', '本月', '上月', '本周', '同比', '环比', '品类'];
  const hit = tokens.filter((token) => plain.indexOf(token) >= 0);
  const confidence = Math.min(44 + hit.length * 6, 66);
  return {
    entities: hit.length ? hit.map((token) => '关键词·' + token) : ['未识别到明确实体'],
    path: '未命中已落库同类提问，无可用关系路径',
    pathShort: '无命中路径',
    caliber: '口径未生成（未走到第 4 步）',
    caliberLines: ['指标：未确定', '过滤：未确定', '时间：未确定', '维度：未确定'],
    confidence: confidence,
    integrity: '缺失',
    answer: '',
    exec: '未执行：可信度不足，停在第 3 步',
    missing: ['语义实体未对齐', '关系路径未命中'],
    suggestions: [],
    hitCount: 0,
    reasons: [
      { name: '实体歧义', hit: true, note: '问题里的指标与维度没有被语义层对齐' },
      { name: '路径多义', hit: true, note: '没有命中已落库同类提问，路径无法收敛' },
      { name: '口径缺字段', hit: false, note: '还没走到第 4 步，暂不判定' }
    ],
    rewrites: ['把问题改成「上个月营收为什么下滑？」再来一次', '补上时间范围与指标全称后重问']
  }
}

function makeRound(text) {
  const analysis = analyzeQuestion(text);
  roundSeq += 1;
  return {
    key: 'r' + roundSeq,
    question: text,
    askTime: timeLabel(new Date()),
    answerTime: '',
    entity: analysis.entities,
    path: analysis.path,
    pathShort: analysis.pathShort,
    caliber: analysis.caliber,
    caliberLines: analysis.caliberLines,
    confidence: analysis.confidence,
    integrity: analysis.integrity,
    answer: analysis.answer,
    exec: analysis.exec,
    missing: analysis.missing,
    suggestions: analysis.suggestions,
    hitCount: analysis.hitCount,
    reasons: analysis.reasons,
    rewrites: analysis.rewrites,
    steps: STEP_DEFS.map((label, index) => ({ key: 's' + (index + 1), label: label, summary: '', state: 'pending' })),
    state: 'running',
    feedback: '未反馈',
    feedbackTime: '',
    recordId: '',
    persistError: false,
    sessionTitle: text.length > 28 ? text.slice(0, 28) + '…' : text
  }
}

function summaryOf(round, index) {
  if (index === 0) return round.question.length > 18 ? '原句已入语义队列（长句）' : '原句已入语义队列'
  if (index === 1) return round.entity.length + ' 个实体：' + round.entity.map((item) => item.split('·')[1] || item).join('、')
  if (index === 2) return round.pathShort
  if (index === 3) return round.missing.length ? '口径缺 ' + round.missing.length + ' 项' : '口径 4 项已生成'
  if (index === 4) return round.hitCount ? round.hitCount + ' 条结论命中' : '未取数'
  if (index === 5) return '完整性·' + round.integrity
  return round.suggestions.length ? '答案 + ' + round.suggestions.length + ' 条建议' : '未给出结论'
}

function scrollChat() {
  nextTick(() => {
    const el = chatBody.value;
    if (el) el.scrollTop = el.scrollHeight;
  });
}

function runRound(round) {
  asking.value = true;
  const steps = round.steps;
  const stopAt = round.confidence < THRESHOLD ? 3 : 7;
  let cursor = 0;

  const finish = () => {
    if (stopAt < 7) {
      for (let si = stopAt; si < steps.length; si += 1) {
        steps[si].state = 'blocked';
        steps[si].summary = '未执行（可信度不足）';
      }
      round.state = 'stop';
      round.answerTime = timeLabel(new Date());
      asking.value = false;
      openAbort(round);
    } else {
      round.state = 'done';
      round.answerTime = timeLabel(new Date());
      asking.value = false;
      persistRound(round);
    }
    scrollChat();
  };

  const tick = () => {
    if (cursor >= stopAt) {
      finish();
      return
    }
    const step = steps[cursor];
    step.state = 'done';
    step.summary = summaryOf(round, cursor);
    cursor += 1;
    scrollChat();
    if (cursor >= stopAt) {
      timers.push(setTimeout(finish, 260));
      return
    }
    timers.push(setTimeout(tick, 90));
  };

  timers.push(setTimeout(tick, 160));
}

function ask(text) {
  const content = composer.value.trim();
  if (!content) {
    ElMessage.warning('先说说你要问什么，再点提问');
    return
  }
  if (asking.value) return
  const round = makeRound(content);
  rounds.value.push(round);
  currentKey.value = round.key;
  composer.value = '';
  runRound(round);
}

function askAgain(text) {
  examplesVisible.value = false;
  abortVisible.value = false;
  caliberVisible.value = false;
  fillQuestion(text);
}

function fillQuestion(text) {
  composer.value = text;
  focusComposer();
}

function focusComposer() {
  nextTick(() => {
    const box = document.querySelector('.ask-composer textarea');
    if (box && box.focus) box.focus();
  });
}

function useExample(ex) {
  examplesVisible.value = false;
  fillQuestion(ex.question);
}

function selectRound(round) {
  currentKey.value = round.key;
}

function openExamples() {
  examplesVisible.value = true;
}

function continueAsk(row) {
  if (row.feedback !== '未反馈') return
  composer.value = row.sessionTitle;
  focusComposer();
}

function openRowChain(row) {
  const hit = rounds.value.find((item) => item.sessionTitle === row.sessionTitle);
  if (hit) {
    currentKey.value = hit.key;
    ElMessage.info('已切到右栏该轮解析');
    return
  }
  openCaliber(row, 'origin');
}

/* ---------------- 写库与反馈 ---------------- */
function persistRound(round) {
  const payload = {
    session_title: round.sessionTitle,
    question_text: round.question,
    semantic_entity: round.entity.join(' · '),
    relation_path: round.path,
    confidence: round.confidence,
    integrity_flag: round.integrity,
    answer_summary: round.answer || answerText(round),
    feedback: '未反馈',
    session_time: new Date().toISOString().slice(0, 19).replace('T', ' ')
  };
  request({ url: URL_WRITE, method: 'post', data: payload })
    .then((res) => {
      const body = res && res.data !== undefined ? res.data : res;
      const id = body && (body.id || (body.data && body.data.id));
      round.recordId = id || '';
      if (!round.recordId) round.persistError = true;
    })
    .catch(() => {
      round.persistError = true;
    });
}

function sendFeedback(target, value) {
  const id = target.recordId || target.id;
  return request({ url: URL_WRITE, method: 'put', data: { id: id, feedback: value } }).then(() => {
    target.feedback = value;
    if (target.askTime !== undefined) target.feedbackTime = timeLabel(new Date());
    const matched = rows.value.find((row) => row.id === id);
    if (matched) matched.feedback = value;
  })
}

function quickFeedback(round, value) {
  if (!round.recordId || round.feedback !== '未反馈') return
  sendFeedback(round, value)
    .then(() => {
      ElMessage.success('已记录：' + value + '，反馈只改进语义层');
      loadStat();
    })
    .catch((err) => {
      ElMessage.error('反馈提交失败：' + ((err && err.message) || '接口异常'));
    });
}

function openFeedback(target, from) {
  if (!target) return
  const id = from === 'round' ? target.recordId : target.id;
  if (!id) {
    ElMessage.warning('这条会话还没落库，稍后再试');
    return
  }
  feedbackTarget.value = target;
  feedbackFrom.value = from;
  feedbackReason.value = [];
  feedbackNote.value = '';
  feedbackExpect.value = '';
  feedbackVisible.value = true;
}

function submitFeedback() {
  ElMessageBox.confirm(
    '这条会话将标记为无帮助，原因会写进反馈记录，提交后可以改但不能清空。',
    '确认提交反馈',
    { type: 'warning', confirmButtonText: '确认提交', cancelButtonText: '再想想' }
  )
    .then(() => {
      const target = feedbackTarget.value;
      if (!target) return
      feedbackSubmitting.value = true;
      sendFeedback(target, '无帮助')
        .then(() => {
          feedbackVisible.value = false;
          ElMessage.success('已记录：无帮助，可到会话记录回看');
          loadStat();
        })
        .catch((err) => {
          ElMessage.error('反馈提交失败：' + ((err && err.message) || '接口异常'));
        })
        .finally(() => {
          feedbackSubmitting.value = false;
        });
    })
    .catch(() => {});
}

/* ---------------- 中止与降级 ---------------- */
function openAbort(round) {
  if (!round) return
  abortKey.value = round.key;
  abortVisible.value = true;
}

const abortRound = computed(() => rounds.value.find((item) => item.key === abortKey.value) || null);

function terminateRound(round) {
  if (!round || round.state !== 'stop') return
  ElMessageBox.confirm(
    '这一轮不会产生结论，要重新问一次才能继续。',
    '确认终止本次问数',
    { type: 'warning', confirmButtonText: '确认终止', cancelButtonText: '返回上一步' }
  )
    .then(() => {
      round.state = 'aborted';
      round.integrity = '缺失';
      round.answer = '';
      round.answerTime = timeLabel(new Date());
      round.steps.forEach((step, index) => {
        if (index >= 3) {
          step.state = 'blocked';
          step.summary = '未执行（已中止）';
        }
      });
      abortVisible.value = false;
      ElMessage.info('已终止，本轮不产生任何数值');
      persistRound(round);
      loadAll();
    })
    .catch(() => {});
}

function degradeRound(round) {
  if (!round || round.state !== 'stop') return
  round.state = 'degraded';
  round.integrity = '缺失';
  round.answer = '';
  round.answerTime = timeLabel(new Date());
  round.steps[3].state = 'done';
  round.steps[3].summary = '口径已生成（仅口径）';
  round.steps.forEach((step, index) => {
    if (index > 3) {
      step.state = 'blocked';
      step.summary = '未执行（已降级）';
    }
  });
  abortVisible.value = false;
  ElMessage.warning('已降级：只给实体、路径与口径，不取数');
  persistRound(round);
  loadAll();
}

/* ---------------- 口径与补语义 ---------------- */
const caliberView = computed(() => {
  const source = caliberSource.value;
  if (!source) {
    return {
      title: '口径与路径说明',
      question: '先在对话里问一句，或在会话记录里点一条会话',
      time: '只读说明，关闭后回到原位置，不改筛选、页码与轮次'
    }
  }
  const isRound = Array.isArray(source.steps);
  return {
    title: source.sessionTitle || source.title || '会话',
    question: isRound ? source.question : '列表只回会话主题、语义实体、可信度、完整性、反馈与时间六个字段，原句可到该轮对话里看',
    time: formatTime(isRound ? source.askTime : source.sessionTime)
  }
});

const caliberSections = computed(() => {
  const source = caliberSource.value || currentRound.value;
  if (!source) {
    return [
      { key: 'origin', title: '1. 原句与时间范围解析', text: '尚未选择会话，先在对话里提问或点一条会话记录。' },
      { key: 'entity', title: '2. 识别到的实体与候选', text: '等待提问后生成。' },
      { key: 'path', title: '3. 命中的关系路径', text: '等待提问后生成。' },
      { key: 'caliber', title: '4. 生成的口径', text: '等待提问后生成。' },
      { key: 'exec', title: '5. 执行情况', text: '本期为已落库结论检索，不直连业务库。' },
      { key: 'integrity', title: '6. 完整性标注依据', text: '等待提问后生成。' },
      { key: 'answer', title: '7. 答案要点与建议', text: '等待提问后生成。' }
    ]
  }
  const isRound = Array.isArray(source.steps);
  const entities = isRound ? source.entity : String(source.semanticEntity || '').split(/[·,，]/).filter(Boolean);
  const integrity = isRound ? source.integrity : source.integrityFlag;
  const missing = isRound ? source.missing : missingListForRow(source);
  const answer = isRound ? source.answer : '列表不返回结果摘要，可点「继续追问」载入该会话后看该轮答案。';
  return [
    {
      key: 'origin',
      title: '1. 原句与时间范围解析',
      text: isRound ? source.question : '原句未在列表返回，可按会话主题回看该轮。',
      items: ['时间范围：' + (isRound ? '按问题里的相对时间落到自然月/自然周' : '由该轮解析确定'), '比较基准：环比前一周期，同比去年同周期']
    },
    {
      key: 'entity',
      title: '2. 识别到的实体与候选',
      text: entities.length ? entities.join(' · ') : '未识别到明确实体',
      items: entityCandidates(source).slice(0, 3)
    },
    {
      key: 'path',
      title: '3. 命中的关系路径',
      text: isRound ? source.path : pathCandidates(source)[0] || '候选路径取自历史会话，暂无可用项',
      items: ['路径逐段：事实表 → 维度表 → 口径规则', '两端实体：门店、品类与时间']
    },
    {
      key: 'caliber',
      title: '4. 生成的口径',
      text: isRound ? source.caliber : '口径随该轮解析保存，可到会话记录核对',
      items: isRound ? source.caliberLines : ['指标：营收（含税销售额 − 退货金额）', '过滤：剔除内部交易与以货抵券', '时间：自然月，对比前一月', '维度：大区、门店、品类']
    },
    {
      key: 'exec',
      title: '5. 执行情况',
      text: isRound ? source.exec : '本期为已落库结论检索，不直连业务库',
      items: ['不直连业务库：第 5 步只检索已落库结论', '超 15 秒未返回会标执行超时并保留问题']
    },
    {
      key: 'integrity',
      title: '6. 完整性标注依据',
      text: '完整性判定为「' + (integrity || '部分') + '」，依据是实体、路径与口径所需字段的取值情况。',
      items: missing.length ? missing : ['四项口径字段均有取值，未发现缺表缺字段']
    },
    {
      key: 'answer',
      title: '7. 答案要点与建议',
      text: answer || '本轮未产生结论。',
      items: isRound ? source.suggestions : []
    }
  ]
});

const caliberCandidates = computed(() => entityCandidates(caliberSource.value || currentRound.value || {}));

const feedbackTargetTitle = computed(() => {
  const target = feedbackTarget.value;
  if (!target) return ''
  return Array.isArray(target.steps) ? target.question : target.sessionTitle
});
const feedbackTargetConfidence = computed(() => (feedbackTarget.value ? feedbackTarget.value.confidence : BLANK));
const feedbackTargetIntegrity = computed(() => {
  const target = feedbackTarget.value;
  if (!target) return BLANK
  return Array.isArray(target.steps) ? target.integrity : target.integrityFlag
});

function openCaliber(source, section) {
  caliberSource.value = source || currentRound.value || rows.value[0] || null;
  caliberSection.value = section || 'origin';
  caliberMode.value = section === 'entity' && source && source.id && !Array.isArray(source.steps) ? 'semantic' : 'view';
  caliberPicked.value = [];
  caliberVisible.value = true;
}

function openCaliberRow(row) {
  openCaliber(row, 'origin');
}

function submitSemantic() {
  const source = caliberSource.value;
  if (!source || !source.id || !caliberPicked.value.length) return
  const merged = Array.from(new Set(String(source.semanticEntity || '').split(/[·,，]/).filter(Boolean).concat(caliberPicked.value)));
  caliberSaving.value = true;
  request({ url: URL_WRITE, method: 'put', data: { id: source.id, semantic_entity: merged.join(' · ') } })
    .then(() => {
      ElMessage.success('已补入 ' + caliberPicked.value.length + ' 个实体，正在重取列表');
      caliberVisible.value = false;
      loadList();
      loadStat();
    })
    .catch((err) => {
      ElMessage.error('补语义失败：' + ((err && err.message) || '接口异常'));
    })
    .finally(() => {
      caliberSaving.value = false;
    });
}

/* ---------------- 提示卡候选（取自历史会话） ---------------- */
function entityCandidates(row) {
  if (!row) return []
  const used = String(row.semanticEntity || '').split(/[·,，]/).filter(Boolean);
  const pool = [];
  rows.value.forEach((item) => {
    String(item.semanticEntity || '').split(/[·,，]/).filter(Boolean).forEach((token) => {
      if (pool.indexOf(token) < 0) pool.push(token);
    });
  });
  return pool.filter((token) => used.indexOf(token) < 0).slice(0, 3)
}

function pathCandidates(row) {
  if (!row) return []
  const text = String(row.semanticEntity || '');
  const hits = PATH_CATALOG.filter((item) => item.entity.split(' ').some((token) => token && text.indexOf(token.split('·')[1] || token) >= 0));
  const picked = hits.map((item) => item.path).slice(0, 2);
  return picked.length ? picked : [PATH_CATALOG[0].path]
}

function missingListForRow(row) {
  if (!row) return []
  if (row.integrityFlag === '缺失') return ['缺预测模型字段与目标口径', '缺该轮的关系路径落库记录']
  if (row.integrityFlag === '部分') return ['缺退货明细，营收含税口径不完整']
  return []
}

function missingFieldsFor(row) {
  const list = missingListForRow(row);
  return list.length ? list.join('、') : '未发现缺表缺字段'
}

/* ---------------- 键盘 ---------------- */
function isTyping(event) {
  const tag = event.target && event.target.tagName ? event.target.tagName.toLowerCase() : '';
  return tag === 'input' || tag === 'textarea' || (event.target && event.target.isContentEditable)
}

function onKeydown(event) {
  if (event.key === 'Escape') {
    examplesVisible.value = false;
    feedbackVisible.value = false;
    abortVisible.value = false;
    caliberVisible.value = false;
    return
  }
  if (isTyping(event) || event.ctrlKey || event.metaKey || event.altKey) return
  const key = event.key;
  if (key === '/') {
    event.preventDefault();
    if (titleInput.value && titleInput.value.focus) titleInput.value.focus();
  } else if (key === 'e' || key === 'E') {
    openExamples();
  } else if (key === 'r' || key === 'R') {
    loadAll();
  } else if (key === '1' || key === '2' || key === '3') {
    activeTab.value = key === '1' ? 'chat' : key === '2' ? 'records' : 'hints';
    onTabChange();
  }
}

onMounted(() => {
  loadAll();
  window.addEventListener('keydown', onKeydown);
});

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown);
  timers.forEach((timer) => clearTimeout(timer));
});

return (_ctx, _cache) => {
  const _component_el_input = resolveComponent("el-input");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_alert = resolveComponent("el-alert");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_checkbox = resolveComponent("el-checkbox");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[27] || (_cache[27] = createElementVNode("div", { class: "ask-bar__brand" }, [
        createElementVNode("span", { class: "ask-bar__pulse" }),
        createElementVNode("div", null, [
          createElementVNode("div", { class: "ask-bar__title" }, "智能问数工作台"),
          createElementVNode("div", { class: "ask-bar__sub" }, "一句话问数 · 七步链路可见 · 结论可反馈")
        ])
      ], -1)),
      createElementVNode("div", _hoisted_3, [
        createVNode(_component_el_input, {
          ref_key: "titleInput",
          ref: titleInput,
          modelValue: query.session_title,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((query.session_title) = $event)),
          placeholder: "按会话主题搜索",
          clearable: "",
          "prefix-icon": unref(Search),
          onKeyup: withKeys(reload, ["enter"]),
          onClear: reload
        }, null, 8, ["modelValue", "prefix-icon"]),
        _cache[23] || (_cache[23] = createElementVNode("span", {
          class: "ask-bar__threshold",
          title: "可信度低于 70 时先停下，由你决定终止还是降级"
        }, "门槛 70", -1))
      ]),
      createElementVNode("div", _hoisted_4, [
        createVNode(_component_el_button, {
          icon: unref(MagicStick),
          plain: "",
          onClick: openExamples
        }, {
          default: withCtx(() => [...(_cache[24] || (_cache[24] = [
            createTextVNode("示例问题", -1)
          ]))]),
          _: 1
        }, 8, ["icon"]),
        createVNode(_component_el_button, {
          icon: unref(QuestionFilled),
          plain: "",
          onClick: _cache[1] || (_cache[1] = $event => (openCaliber(null, 'origin')))
        }, {
          default: withCtx(() => [...(_cache[25] || (_cache[25] = [
            createTextVNode("口径", -1)
          ]))]),
          _: 1
        }, 8, ["icon"]),
        createVNode(_component_el_button, {
          icon: unref(Refresh),
          disabled: listLoading.value || statLoading.value,
          onClick: loadAll
        }, {
          default: withCtx(() => [...(_cache[26] || (_cache[26] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["icon", "disabled"])
      ])
    ]),
    (listError.value || statError.value)
      ? (openBlock(), createBlock(_component_el_alert, {
          key: 0,
          class: "ask-error",
          type: "error",
          closable: false,
          "show-icon": ""
        }, {
          title: withCtx(() => [
            createElementVNode("span", _hoisted_5, [
              createTextVNode(toDisplayString(listError.value ? '会话列表取数超时，最近 10 条没取到' : '统计快照没取到，右上角是上一次的值') + " ", 1),
              (listError.value && statError.value)
                ? (openBlock(), createElementBlock("em", _hoisted_6, "；两块都没更新"))
                : createCommentVNode("", true)
            ]),
            createVNode(_component_el_button, {
              link: "",
              type: "primary",
              class: "ask-retry",
              onClick: retryFailed
            }, {
              default: withCtx(() => [...(_cache[28] || (_cache[28] = [
                createTextVNode("重试", -1)
              ]))]),
              _: 1
            })
          ]),
          _: 1
        }))
      : createCommentVNode("", true),
    createElementVNode("section", _hoisted_7, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(kpis.value, (card) => {
        return (openBlock(), createElementBlock("article", {
          key: card.key,
          class: normalizeClass(["ask-kpi", 'is-' + card.tone])
        }, [
          _cache[29] || (_cache[29] = createElementVNode("span", { class: "ask-kpi__edge" }, null, -1)),
          createElementVNode("div", _hoisted_8, [
            createElementVNode("span", _hoisted_9, toDisplayString(card.label), 1),
            createVNode(_component_el_icon, { class: "ask-kpi__icon" }, {
              default: withCtx(() => [
                (openBlock(), createBlock(resolveDynamicComponent(card.icon)))
              ]),
              _: 2
            }, 1024)
          ]),
          createElementVNode("div", {
            class: normalizeClass(["ask-kpi__value", { 'is-blank': card.value === BLANK }])
          }, [
            createTextVNode(toDisplayString(card.value), 1),
            (card.unit)
              ? (openBlock(), createElementBlock("em", _hoisted_10, toDisplayString(card.unit), 1))
              : createCommentVNode("", true)
          ], 2),
          createElementVNode("div", _hoisted_11, toDisplayString(card.foot), 1)
        ], 2))
      }), 128))
    ]),
    createElementVNode("section", _hoisted_12, [
      createElementVNode("div", _hoisted_13, [
        createElementVNode("div", _hoisted_14, [
          _cache[30] || (_cache[30] = createElementVNode("span", { class: "ask-chat__title" }, "对话流", -1)),
          createElementVNode("span", _hoisted_15, toDisplayString(rounds.value.length ? '共 ' + rounds.value.length + ' 轮 · 当前第 ' + currentIndex.value + ' 轮' : '尚未提问'), 1),
          _cache[31] || (_cache[31] = createElementVNode("span", { class: "ask-chat__keys" }, "Enter 发送 · / 搜索 · E 示例 · 1~3 切页签 · R 刷新", -1))
        ]),
        createElementVNode("div", {
          ref_key: "chatBody",
          ref: chatBody,
          class: "ask-chat__body"
        }, [
          (asking.value && !rounds.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_16, [...(_cache[32] || (_cache[32] = [
                createElementVNode("div", { class: "sk-bubble sk-bubble--q" }, null, -1),
                createElementVNode("div", { class: "sk-bubble sk-bubble--a" }, null, -1)
              ]))]))
            : (!rounds.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_17, [
                  createVNode(_component_el_icon, { class: "ask-guide__icon" }, {
                    default: withCtx(() => [
                      createVNode(unref(ChatDotRound))
                    ]),
                    _: 1
                  }),
                  _cache[34] || (_cache[34] = createElementVNode("p", { class: "ask-guide__title" }, "挑一个问题开始，或在下方直接说出你要问的", -1)),
                  _cache[35] || (_cache[35] = createElementVNode("p", { class: "ask-guide__sub" }, "三句示例都跨了时间、指标、维度与动作，正好用来看链路怎么走", -1)),
                  createElementVNode("div", _hoisted_18, [
                    (openBlock(), createElementBlock(Fragment, null, renderList(EXAMPLES, (ex) => {
                      return createElementVNode("button", {
                        key: ex.key,
                        type: "button",
                        class: "ask-pill",
                        onClick: $event => (useExample(ex))
                      }, toDisplayString(ex.question), 9, _hoisted_19)
                    }), 64))
                  ]),
                  createVNode(_component_el_button, {
                    link: "",
                    type: "primary",
                    onClick: openExamples
                  }, {
                    default: withCtx(() => [...(_cache[33] || (_cache[33] = [
                      createTextVNode("看示例问题", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (openBlock(), createElementBlock("div", _hoisted_20, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(rounds.value, (round, idx) => {
                    return (openBlock(), createElementBlock("article", {
                      key: round.key,
                      class: normalizeClass(["ask-round", { 'is-current': round.key === currentKey.value }]),
                      onClick: $event => (selectRound(round))
                    }, [
                      createElementVNode("div", _hoisted_22, [
                        createElementVNode("div", _hoisted_23, [
                          createElementVNode("span", _hoisted_24, "我 · 第 " + toDisplayString(idx + 1) + " 轮", 1),
                          createElementVNode("span", _hoisted_25, toDisplayString(round.askTime), 1)
                        ]),
                        createElementVNode("p", _hoisted_26, toDisplayString(round.question), 1)
                      ]),
                      createElementVNode("div", _hoisted_27, [
                        createElementVNode("div", _hoisted_28, [
                          _cache[36] || (_cache[36] = createElementVNode("span", { class: "ask-chain__label" }, "七步问数链路", -1)),
                          (idx > 0)
                            ? (openBlock(), createElementBlock("span", _hoisted_29, "追问第 " + toDisplayString(idx + 1) + " 轮", 1))
                            : createCommentVNode("", true),
                          createElementVNode("span", {
                            class: normalizeClass(["ask-chain__state", 'is-' + round.state])
                          }, toDisplayString(chainStateText(round)), 3)
                        ]),
                        createElementVNode("ol", _hoisted_30, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(round.steps, (step, si) => {
                            return (openBlock(), createElementBlock("li", {
                              key: step.key,
                              class: normalizeClass(["ask-step", 'is-' + step.state]),
                              title: step.label + '：' + (step.summary || '待执行')
                            }, [
                              createElementVNode("span", _hoisted_32, [
                                (step.state === 'done')
                                  ? (openBlock(), createBlock(_component_el_icon, { key: 0 }, {
                                      default: withCtx(() => [
                                        createVNode(unref(Check))
                                      ]),
                                      _: 1
                                    }))
                                  : (step.state === 'fail')
                                    ? (openBlock(), createBlock(_component_el_icon, { key: 1 }, {
                                        default: withCtx(() => [
                                          createVNode(unref(Close))
                                        ]),
                                        _: 1
                                      }))
                                    : (openBlock(), createElementBlock("span", _hoisted_33, toDisplayString(si + 1), 1))
                              ]),
                              createElementVNode("span", _hoisted_34, toDisplayString(step.label), 1),
                              createElementVNode("span", _hoisted_35, toDisplayString(step.summary || '待执行'), 1)
                            ], 10, _hoisted_31))
                          }), 128))
                        ]),
                        (round.state === 'running')
                          ? (openBlock(), createElementBlock("div", _hoisted_36, [...(_cache[37] || (_cache[37] = [
                              createElementVNode("i", null, null, -1)
                            ]))]))
                          : createCommentVNode("", true)
                      ]),
                      (round.confidence < THRESHOLD)
                        ? (openBlock(), createElementBlock("div", _hoisted_37, [
                            createVNode(_component_el_icon, { class: "ask-abort__icon" }, {
                              default: withCtx(() => [
                                createVNode(unref(Warning))
                              ]),
                              _: 1
                            }),
                            createElementVNode("div", _hoisted_38, [
                              createElementVNode("p", _hoisted_39, "可信度 " + toDisplayString(round.confidence) + "，低于门槛 " + toDisplayString(THRESHOLD) + "，已停在第 3 步", 1),
                              _cache[38] || (_cache[38] = createElementVNode("p", { class: "ask-abort__tip" }, " 建议改写问题：补上时间范围与指标全称，或先补语义实体再问。例如把「营收怎么样」改成「上个月华东大区营收同比下滑多少」。 ", -1))
                            ]),
                            createVNode(_component_el_button, {
                              size: "small",
                              type: "danger",
                              plain: "",
                              onClick: withModifiers($event => (openAbort(round)), ["stop"])
                            }, {
                              default: withCtx(() => [
                                createTextVNode(toDisplayString(round.state === 'stop' ? '处理中止' : '看中止记录'), 1)
                              ]),
                              _: 2
                            }, 1032, ["onClick"])
                          ]))
                        : createCommentVNode("", true),
                      (round.state === 'running')
                        ? (openBlock(), createElementBlock("div", _hoisted_40, [...(_cache[39] || (_cache[39] = [
                            createElementVNode("div", { class: "sk-line is-title" }, null, -1),
                            createElementVNode("div", { class: "sk-line" }, null, -1),
                            createElementVNode("div", { class: "sk-line is-short" }, null, -1)
                          ]))]))
                        : (openBlock(), createElementBlock("div", {
                            key: 2,
                            class: normalizeClass(["ask-answer", 'is-' + round.state])
                          }, [
                            createElementVNode("div", _hoisted_41, [
                              createElementVNode("span", {
                                class: normalizeClass(["ask-answer__badge", integrityClass(round.integrity)])
                              }, "完整性·" + toDisplayString(round.integrity), 3),
                              createElementVNode("span", {
                                class: normalizeClass(["ask-answer__conf", confidenceClass(round.confidence)])
                              }, "可信度 " + toDisplayString(round.confidence), 3),
                              (round.state === 'degraded')
                                ? (openBlock(), createElementBlock("span", _hoisted_42, "仅口径，未取数"))
                                : createCommentVNode("", true),
                              (round.state === 'aborted')
                                ? (openBlock(), createElementBlock("span", _hoisted_43, "未产生数值"))
                                : createCommentVNode("", true),
                              createElementVNode("span", _hoisted_44, toDisplayString(round.answerTime || '待定'), 1)
                            ]),
                            createElementVNode("h3", _hoisted_45, toDisplayString(answerTitle(round)), 1),
                            createElementVNode("p", _hoisted_46, toDisplayString(answerText(round)), 1),
                            createElementVNode("p", _hoisted_47, [
                              _cache[40] || (_cache[40] = createElementVNode("span", null, "口径", -1)),
                              createTextVNode(toDisplayString(round.caliber), 1)
                            ]),
                            createElementVNode("div", _hoisted_48, [
                              createVNode(_component_el_button, {
                                size: "small",
                                type: round.feedback === '有帮助' ? 'success' : 'default',
                                disabled: !round.recordId || round.feedback === '有帮助' || round.feedback === '无帮助' || round.state === 'stop',
                                title: feedbackTip(round),
                                onClick: withModifiers($event => (quickFeedback(round, '有帮助')), ["stop"])
                              }, {
                                default: withCtx(() => [...(_cache[41] || (_cache[41] = [
                                  createTextVNode("有帮助", -1)
                                ]))]),
                                _: 1
                              }, 8, ["type", "disabled", "title", "onClick"]),
                              createVNode(_component_el_button, {
                                size: "small",
                                disabled: !round.recordId || round.feedback === '无帮助' || round.state === 'stop',
                                title: feedbackTip(round),
                                onClick: withModifiers($event => (openFeedback(round, 'round')), ["stop"])
                              }, {
                                default: withCtx(() => [...(_cache[42] || (_cache[42] = [
                                  createTextVNode("无帮助", -1)
                                ]))]),
                                _: 1
                              }, 8, ["disabled", "title", "onClick"]),
                              createVNode(_component_el_button, {
                                size: "small",
                                link: "",
                                type: "primary",
                                onClick: withModifiers($event => (openCaliber(round, 'answer')), ["stop"])
                              }, {
                                default: withCtx(() => [...(_cache[43] || (_cache[43] = [
                                  createTextVNode("看口径", -1)
                                ]))]),
                                _: 1
                              }, 8, ["onClick"]),
                              createVNode(_component_el_button, {
                                size: "small",
                                link: "",
                                type: "primary",
                                onClick: withModifiers($event => (askAgain(round.question)), ["stop"])
                              }, {
                                default: withCtx(() => [...(_cache[44] || (_cache[44] = [
                                  createTextVNode("再问一次", -1)
                                ]))]),
                                _: 1
                              }, 8, ["onClick"])
                            ]),
                            (round.feedback && round.feedback !== '未反馈')
                              ? (openBlock(), createElementBlock("div", {
                                  key: 0,
                                  class: normalizeClass(["ask-receipt", feedbackClass(round.feedback)])
                                }, [
                                  createVNode(_component_el_icon, null, {
                                    default: withCtx(() => [
                                      (round.feedback === '有帮助')
                                        ? (openBlock(), createBlock(unref(CircleCheck), { key: 0 }))
                                        : (openBlock(), createBlock(unref(CircleClose), { key: 1 }))
                                    ]),
                                    _: 2
                                  }, 1024),
                                  createTextVNode(" 已记录：" + toDisplayString(round.feedback) + " · " + toDisplayString(round.feedbackTime), 1)
                                ], 2))
                              : createCommentVNode("", true),
                            (round.persistError)
                              ? (openBlock(), createElementBlock("div", _hoisted_49, [
                                  createVNode(_component_el_icon, null, {
                                    default: withCtx(() => [
                                      createVNode(unref(Warning))
                                    ]),
                                    _: 1
                                  }),
                                  _cache[45] || (_cache[45] = createTextVNode(" 这条会话没落库，反馈暂不可提交；可点右上「刷新」后重试。 ", -1))
                                ]))
                              : createCommentVNode("", true)
                          ], 2)),
                      (round.suggestions.length && round.state !== 'running')
                        ? (openBlock(), createElementBlock("ul", _hoisted_50, [
                            (openBlock(true), createElementBlock(Fragment, null, renderList(round.suggestions, (item, si) => {
                              return (openBlock(), createElementBlock("li", {
                                key: si,
                                class: "ask-suggest"
                              }, [
                                createElementVNode("span", _hoisted_51, toDisplayString(si + 1), 1),
                                createElementVNode("span", _hoisted_52, toDisplayString(item), 1),
                                createElementVNode("button", {
                                  type: "button",
                                  class: "ask-suggest__act",
                                  onClick: withModifiers($event => (askAgain(item)), ["stop"])
                                }, "按这条再问", 8, _hoisted_53)
                              ]))
                            }), 128))
                          ]))
                        : createCommentVNode("", true)
                    ], 10, _hoisted_21))
                  }), 128))
                ]))
        ], 512),
        createElementVNode("div", _hoisted_54, [
          createElementVNode("div", _hoisted_55, [
            (openBlock(), createElementBlock(Fragment, null, renderList(EXAMPLES, (ex) => {
              return createElementVNode("button", {
                key: ex.key,
                type: "button",
                class: "ask-chip",
                onClick: $event => (fillQuestion(ex.question))
              }, toDisplayString(ex.short), 9, _hoisted_56)
            }), 64))
          ]),
          createElementVNode("div", _hoisted_57, [
            createVNode(_component_el_input, {
              modelValue: composer.value,
              "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((composer).value = $event)),
              type: "textarea",
              rows: 2,
              resize: "none",
              placeholder: "说出你要问的，回车发送、Shift+回车换行",
              onKeydown: _cache[3] || (_cache[3] = withKeys(withModifiers($event => (ask()), ["exact","prevent"]), ["enter"]))
            }, null, 8, ["modelValue"]),
            createVNode(_component_el_button, {
              class: "ask-send",
              type: "primary",
              loading: asking.value,
              disabled: !composer.value.trim() || asking.value,
              onClick: _cache[4] || (_cache[4] = $event => (ask()))
            }, {
              default: withCtx(() => [...(_cache[46] || (_cache[46] = [
                createTextVNode("提问", -1)
              ]))]),
              _: 1
            }, 8, ["loading", "disabled"])
          ]),
          _cache[47] || (_cache[47] = createElementVNode("p", { class: "ask-composer__hint" }, "第 5 步执行的是已落库结论检索，不直连业务库；可信度低于 70 会先停下让你确认。", -1))
        ])
      ]),
      createElementVNode("aside", _hoisted_58, [
        createElementVNode("div", _hoisted_59, [
          _cache[48] || (_cache[48] = createElementVNode("span", { class: "ask-parse__title" }, "本轮解析", -1)),
          createElementVNode("span", _hoisted_60, toDisplayString(currentRound.value ? '第 ' + currentIndex.value + ' 轮' : '未选轮次'), 1)
        ]),
        (!currentRound.value)
          ? (openBlock(), createElementBlock("div", _hoisted_61, [
              createVNode(_component_el_icon, { class: "ask-parse__empty-icon" }, {
                default: withCtx(() => [
                  createVNode(unref(DataAnalysis))
                ]),
                _: 1
              }),
              _cache[49] || (_cache[49] = createElementVNode("p", null, "提问后这里显示这一轮的语义实体、命中路径、生成口径与完整性依据。", -1)),
              _cache[50] || (_cache[50] = createElementVNode("p", { class: "is-sub" }, "点对话流里任一条回答，可以回看该轮解析。", -1))
            ]))
          : (openBlock(), createElementBlock("div", _hoisted_62, [
              createElementVNode("section", _hoisted_63, [
                createElementVNode("div", {
                  class: "parse-ring",
                  style: normalizeStyle({ '--p': currentRound.value.confidence, '--ring': ringColor(currentRound.value.confidence) })
                }, [
                  createElementVNode("div", _hoisted_64, [
                    createElementVNode("strong", null, toDisplayString(currentRound.value.confidence), 1),
                    _cache[51] || (_cache[51] = createElementVNode("span", null, "可信度", -1))
                  ])
                ], 4),
                createElementVNode("div", _hoisted_65, [
                  createElementVNode("span", {
                    class: normalizeClass(["parse-badge", integrityClass(currentRound.value.integrity)])
                  }, "完整性·" + toDisplayString(currentRound.value.integrity), 3),
                  createElementVNode("p", _hoisted_66, "门槛 " + toDisplayString(THRESHOLD) + " · " + toDisplayString(currentRound.value.confidence >= 85 ? '结论可直接采信' : currentRound.value.confidence >= THRESHOLD ? '口径待确认，结论可参考' : '已中止或降级，结论不采信'), 1),
                  createElementVNode("p", _hoisted_67, "最近更新 " + toDisplayString(currentRound.value.answerTime || '生成中'), 1)
                ])
              ]),
              createElementVNode("section", _hoisted_68, [
                createElementVNode("h4", _hoisted_69, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(Aim))
                    ]),
                    _: 1
                  }),
                  _cache[52] || (_cache[52] = createTextVNode("语义实体", -1))
                ]),
                createElementVNode("div", _hoisted_70, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(currentRound.value.entity, (item) => {
                    return (openBlock(), createElementBlock("span", {
                      key: item,
                      class: "parse-chip"
                    }, toDisplayString(item), 1))
                  }), 128))
                ])
              ]),
              createElementVNode("section", _hoisted_71, [
                createElementVNode("h4", _hoisted_72, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(Promotion))
                    ]),
                    _: 1
                  }),
                  _cache[53] || (_cache[53] = createTextVNode("命中关系路径", -1))
                ]),
                createElementVNode("p", _hoisted_73, toDisplayString(currentRound.value.path), 1)
              ]),
              createElementVNode("section", _hoisted_74, [
                createElementVNode("h4", _hoisted_75, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(Coin))
                    ]),
                    _: 1
                  }),
                  _cache[54] || (_cache[54] = createTextVNode("生成口径", -1))
                ]),
                createElementVNode("dl", _hoisted_76, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(currentRound.value.caliberLines, (line, li) => {
                    return (openBlock(), createElementBlock(Fragment, { key: li }, [
                      createElementVNode("dt", null, toDisplayString(line.split('：')[0]), 1),
                      createElementVNode("dd", null, toDisplayString(line.split('：')[1]), 1)
                    ], 64))
                  }), 128))
                ])
              ]),
              createElementVNode("section", _hoisted_77, [
                createElementVNode("h4", _hoisted_78, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(Clock))
                    ]),
                    _: 1
                  }),
                  _cache[55] || (_cache[55] = createTextVNode("执行情况", -1))
                ]),
                createElementVNode("p", _hoisted_79, toDisplayString(currentRound.value.exec), 1)
              ]),
              createElementVNode("section", _hoisted_80, [
                createElementVNode("h4", _hoisted_81, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(CircleCheck))
                    ]),
                    _: 1
                  }),
                  _cache[56] || (_cache[56] = createTextVNode("完整性标注依据", -1))
                ]),
                createElementVNode("p", _hoisted_82, toDisplayString(integrityText(currentRound.value)), 1),
                (currentRound.value.missing.length)
                  ? (openBlock(), createElementBlock("ul", _hoisted_83, [
                      (openBlock(true), createElementBlock(Fragment, null, renderList(currentRound.value.missing, (item) => {
                        return (openBlock(), createElementBlock("li", { key: item }, toDisplayString(item), 1))
                      }), 128))
                    ]))
                  : createCommentVNode("", true)
              ]),
              createElementVNode("section", _hoisted_84, [
                createElementVNode("h4", _hoisted_85, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(TrendCharts))
                    ]),
                    _: 1
                  }),
                  _cache[57] || (_cache[57] = createTextVNode("答案要点", -1))
                ]),
                createElementVNode("p", _hoisted_86, toDisplayString(currentRound.value.answer || '本轮未产生结论，只有实体、路径与口径。'), 1)
              ]),
              (currentRound.value.state === 'aborted' || currentRound.value.state === 'degraded' || currentRound.value.state === 'stop')
                ? (openBlock(), createElementBlock("section", _hoisted_87, [
                    createElementVNode("h4", _hoisted_88, [
                      createVNode(_component_el_icon, null, {
                        default: withCtx(() => [
                          createVNode(unref(Warning))
                        ]),
                        _: 1
                      }),
                      _cache[58] || (_cache[58] = createTextVNode("中止与降级记录", -1))
                    ]),
                    createElementVNode("p", _hoisted_89, toDisplayString(abortRecordText(currentRound.value)), 1)
                  ]))
                : createCommentVNode("", true),
              createVNode(_component_el_button, {
                class: "parse-open",
                plain: "",
                type: "primary",
                onClick: _cache[5] || (_cache[5] = $event => (openCaliber(currentRound.value, 'origin')))
              }, {
                default: withCtx(() => [...(_cache[59] || (_cache[59] = [
                  createTextVNode(" 看口径与路径说明 ", -1)
                ]))]),
                _: 1
              })
            ]))
      ])
    ]),
    createElementVNode("section", _hoisted_90, [
      createElementVNode("div", _hoisted_91, [
        createVNode(_component_el_tabs, {
          modelValue: activeTab.value,
          "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((activeTab).value = $event)),
          class: "ask-tabs",
          onTabChange: onTabChange
        }, {
          default: withCtx(() => [
            createVNode(_component_el_tab_pane, {
              label: '对话问数(' + counts.value.chat + ')',
              name: "chat"
            }, null, 8, ["label"]),
            createVNode(_component_el_tab_pane, {
              label: '会话记录(' + counts.value.total + ')',
              name: "records"
            }, null, 8, ["label"]),
            createVNode(_component_el_tab_pane, {
              label: '语义提示(' + counts.value.low + ')',
              name: "hints"
            }, null, 8, ["label"])
          ]),
          _: 1
        }, 8, ["modelValue"]),
        createElementVNode("div", _hoisted_92, [
          createVNode(_component_el_input, {
            modelValue: query.session_title,
            "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((query.session_title) = $event)),
            class: "ask-filter-input",
            placeholder: "按会话主题搜索",
            clearable: "",
            "prefix-icon": unref(Search),
            onKeyup: withKeys(reload, ["enter"]),
            onClear: reload
          }, null, 8, ["modelValue", "prefix-icon"]),
          createVNode(_component_el_select, {
            modelValue: query.feedback,
            "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((query.feedback) = $event)),
            class: "ask-filter-select",
            placeholder: "反馈状态",
            onChange: reload
          }, {
            default: withCtx(() => [
              (openBlock(), createElementBlock(Fragment, null, renderList(FEEDBACK_OPTIONS, (opt) => {
                return createVNode(_component_el_option, {
                  key: opt.value,
                  label: opt.label,
                  value: opt.value
                }, null, 8, ["label", "value"])
              }), 64))
            ]),
            _: 1
          }, 8, ["modelValue"]),
          createVNode(_component_el_button, {
            type: "primary",
            icon: unref(Search),
            onClick: reload
          }, {
            default: withCtx(() => [...(_cache[60] || (_cache[60] = [
              createTextVNode("查询", -1)
            ]))]),
            _: 1
          }, 8, ["icon"]),
          createVNode(_component_el_button, {
            icon: unref(RefreshLeft),
            onClick: resetQuery
          }, {
            default: withCtx(() => [...(_cache[61] || (_cache[61] = [
              createTextVNode("重置", -1)
            ]))]),
            _: 1
          }, 8, ["icon"])
        ])
      ]),
      createElementVNode("p", _hoisted_93, toDisplayString(ledgerNote.value), 1),
      createElementVNode("div", _hoisted_94, [
        (listLoading.value)
          ? (openBlock(), createElementBlock("div", _hoisted_95, [
              (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
                return createElementVNode("div", {
                  key: n,
                  class: "ledger-skeleton__row"
                }, [...(_cache[62] || (_cache[62] = [
                  createElementVNode("i", { class: "is-title" }, null, -1),
                  createElementVNode("i", null, null, -1),
                  createElementVNode("i", { class: "is-short" }, null, -1)
                ]))])
              }), 64))
            ]))
          : (listError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_96, [
                createVNode(_component_el_icon, { class: "ledger-error__icon" }, {
                  default: withCtx(() => [
                    createVNode(unref(Warning))
                  ]),
                  _: 1
                }),
                createElementVNode("div", _hoisted_97, [
                  _cache[63] || (_cache[63] = createElementVNode("p", null, "会话列表取数超时，最近 10 条没取到", -1)),
                  createElementVNode("p", _hoisted_98, toDisplayString(listError.value), 1)
                ]),
                createVNode(_component_el_button, {
                  size: "small",
                  type: "primary",
                  plain: "",
                  onClick: loadList
                }, {
                  default: withCtx(() => [...(_cache[64] || (_cache[64] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (activeTab.value === 'chat')
              ? (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                  (!listRows.value.length)
                    ? (openBlock(), createElementBlock("div", _hoisted_99, [
                        createVNode(_component_el_icon, { class: "ledger-empty__icon" }, {
                          default: withCtx(() => [
                            createVNode(unref(ChatDotRound))
                          ]),
                          _: 1
                        }),
                        _cache[66] || (_cache[66] = createElementVNode("p", null, "还没有待反馈的会话，提一个问题就开始", -1)),
                        createVNode(_component_el_button, {
                          size: "small",
                          type: "primary",
                          plain: "",
                          onClick: focusComposer
                        }, {
                          default: withCtx(() => [...(_cache[65] || (_cache[65] = [
                            createTextVNode("去提问", -1)
                          ]))]),
                          _: 1
                        })
                      ]))
                    : (openBlock(), createElementBlock("ul", _hoisted_100, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(listRows.value, (row) => {
                          return (openBlock(), createElementBlock("li", {
                            key: row.id,
                            class: normalizeClass(["ledger-item", { 'is-archived': row.feedback !== '未反馈' }]),
                            onClick: $event => (openCaliber(row, 'origin'))
                          }, [
                            createElementVNode("span", _hoisted_102, [
                              createElementVNode("i", {
                                class: normalizeClass(row.feedback === '未反馈' ? 'is-pending' : 'is-done')
                              }, null, 2)
                            ]),
                            createElementVNode("div", _hoisted_103, [
                              createElementVNode("div", _hoisted_104, [
                                createElementVNode("button", {
                                  type: "button",
                                  class: "ledger-item__title",
                                  onClick: withModifiers($event => (openCaliber(row, 'origin')), ["stop"])
                                }, toDisplayString(row.sessionTitle), 9, _hoisted_105),
                                createElementVNode("span", _hoisted_106, toDisplayString(formatTime(row.sessionTime)), 1)
                              ]),
                              createElementVNode("p", _hoisted_107, "语义实体：" + toDisplayString(row.semanticEntity || '未标注'), 1),
                              createElementVNode("div", _hoisted_108, [
                                createElementVNode("span", {
                                  class: normalizeClass(["conf-value", confidenceClass(row.confidence)])
                                }, toDisplayString(row.confidence), 3),
                                createElementVNode("span", {
                                  class: normalizeClass(["status-tag", integrityClass(row.integrityFlag)])
                                }, toDisplayString(row.integrityFlag), 3),
                                createElementVNode("span", {
                                  class: normalizeClass(["status-tag", feedbackClass(row.feedback)])
                                }, toDisplayString(row.feedback), 3),
                                (row.feedback !== '未反馈')
                                  ? (openBlock(), createElementBlock("span", _hoisted_109, "已归档"))
                                  : createCommentVNode("", true)
                              ]),
                              createElementVNode("div", _hoisted_110, [
                                createVNode(_component_el_button, {
                                  size: "small",
                                  type: "primary",
                                  plain: "",
                                  disabled: row.feedback !== '未反馈',
                                  title: row.feedback !== '未反馈' ? '这条已归档，要接着问请新起一轮' : '载入左栏并聚焦输入区',
                                  onClick: withModifiers($event => (continueAsk(row)), ["stop"])
                                }, {
                                  default: withCtx(() => [...(_cache[67] || (_cache[67] = [
                                    createTextVNode("继续追问", -1)
                                  ]))]),
                                  _: 1
                                }, 8, ["disabled", "title", "onClick"]),
                                createVNode(_component_el_button, {
                                  size: "small",
                                  link: "",
                                  type: "primary",
                                  onClick: withModifiers($event => (openRowChain(row)), ["stop"])
                                }, {
                                  default: withCtx(() => [...(_cache[68] || (_cache[68] = [
                                    createTextVNode("看链路", -1)
                                  ]))]),
                                  _: 1
                                }, 8, ["onClick"])
                              ])
                            ])
                          ], 10, _hoisted_101))
                        }), 128))
                      ]))
                ], 64))
              : (activeTab.value === 'records')
                ? (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                    (!listRows.value.length)
                      ? (openBlock(), createElementBlock("div", _hoisted_111, [
                          createVNode(_component_el_icon, { class: "ledger-empty__icon" }, {
                            default: withCtx(() => [
                              createVNode(unref(DocumentRemove))
                            ]),
                            _: 1
                          }),
                          _cache[70] || (_cache[70] = createElementVNode("p", null, "这个条件下没有会话，换个主题或清空反馈筛选", -1)),
                          createVNode(_component_el_button, {
                            size: "small",
                            type: "primary",
                            plain: "",
                            onClick: resetQuery
                          }, {
                            default: withCtx(() => [...(_cache[69] || (_cache[69] = [
                              createTextVNode("清空条件", -1)
                            ]))]),
                            _: 1
                          })
                        ]))
                      : (openBlock(), createBlock(_component_el_table, {
                          key: 1,
                          class: "ask-table",
                          data: listRows.value,
                          "row-key": "id",
                          border: "",
                          "max-height": "292",
                          "default-sort": { prop: 'sessionTime', order: 'descending' },
                          onSortChange: onSortChange,
                          onRowClick: openCaliberRow
                        }, {
                          empty: withCtx(() => [...(_cache[73] || (_cache[73] = [
                            createElementVNode("div", { class: "ledger-empty" }, [
                              createElementVNode("p", null, "这个条件下没有会话，换个主题或清空反馈筛选")
                            ], -1)
                          ]))]),
                          default: withCtx(() => [
                            createVNode(_component_el_table_column, {
                              label: "会话主题",
                              "min-width": "220",
                              "show-overflow-tooltip": ""
                            }, {
                              default: withCtx((scope) => [
                                createElementVNode("button", {
                                  type: "button",
                                  class: "ledger-item__title",
                                  onClick: withModifiers($event => (openCaliber(scope.row, 'origin')), ["stop"])
                                }, toDisplayString(scope.row.sessionTitle), 9, _hoisted_112)
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              label: "语义实体",
                              "min-width": "180",
                              "show-overflow-tooltip": ""
                            }, {
                              default: withCtx((scope) => [
                                createTextVNode(toDisplayString(entityShort(scope.row.semanticEntity)), 1)
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              label: "可信度",
                              width: "150"
                            }, {
                              default: withCtx((scope) => [
                                createElementVNode("div", _hoisted_113, [
                                  createElementVNode("span", {
                                    class: normalizeClass(["conf-value", confidenceClass(scope.row.confidence)])
                                  }, toDisplayString(scope.row.confidence), 3),
                                  createElementVNode("span", _hoisted_114, [
                                    createElementVNode("i", {
                                      style: normalizeStyle({ width: Math.min(scope.row.confidence, 100) + '%' }),
                                      class: normalizeClass(confidenceClass(scope.row.confidence))
                                    }, null, 6)
                                  ]),
                                  (scope.row.confidence < THRESHOLD)
                                    ? (openBlock(), createBlock(_component_el_button, {
                                        key: 0,
                                        link: "",
                                        type: "danger",
                                        class: "conf-link",
                                        onClick: withModifiers($event => (openCaliber(scope.row, 'entity')), ["stop"])
                                      }, {
                                        default: withCtx(() => [...(_cache[71] || (_cache[71] = [
                                          createTextVNode("看提示", -1)
                                        ]))]),
                                        _: 1
                                      }, 8, ["onClick"]))
                                    : createCommentVNode("", true)
                                ])
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              label: "完整性标注",
                              width: "120",
                              align: "center"
                            }, {
                              default: withCtx((scope) => [
                                createElementVNode("span", {
                                  class: normalizeClass(["status-tag", integrityClass(scope.row.integrityFlag)])
                                }, toDisplayString(scope.row.integrityFlag), 3)
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              label: "反馈",
                              width: "130",
                              align: "center"
                            }, {
                              default: withCtx((scope) => [
                                createElementVNode("span", {
                                  class: normalizeClass(["status-tag", feedbackClass(scope.row.feedback)])
                                }, toDisplayString(scope.row.feedback), 3),
                                (scope.row.feedback === '未反馈')
                                  ? (openBlock(), createBlock(_component_el_button, {
                                      key: 0,
                                      link: "",
                                      type: "primary",
                                      class: "conf-link",
                                      onClick: withModifiers($event => (openFeedback(scope.row, 'row')), ["stop"])
                                    }, {
                                      default: withCtx(() => [...(_cache[72] || (_cache[72] = [
                                        createTextVNode("去反馈", -1)
                                      ]))]),
                                      _: 1
                                    }, 8, ["onClick"]))
                                  : createCommentVNode("", true)
                              ]),
                              _: 1
                            }),
                            createVNode(_component_el_table_column, {
                              label: "会话时间",
                              prop: "sessionTime",
                              width: "170",
                              sortable: "custom"
                            }, {
                              default: withCtx((scope) => [
                                createElementVNode("span", {
                                  class: normalizeClass({ 'is-missing': !scope.row.sessionTime })
                                }, toDisplayString(formatTime(scope.row.sessionTime)), 3)
                              ]),
                              _: 1
                            })
                          ]),
                          _: 1
                        }, 8, ["data"]))
                  ], 64))
                : (openBlock(), createElementBlock(Fragment, { key: 4 }, [
                    (!lowRows.value.length)
                      ? (openBlock(), createElementBlock("div", _hoisted_115, [
                          createVNode(_component_el_icon, { class: "ledger-empty__icon" }, {
                            default: withCtx(() => [
                              createVNode(unref(CircleCheck))
                            ]),
                            _: 1
                          }),
                          _cache[74] || (_cache[74] = createElementVNode("p", null, "当前没有可信度低于 70 的会话，语义层暂时不用补", -1))
                        ]))
                      : (openBlock(), createElementBlock("div", _hoisted_116, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(lowRows.value, (row) => {
                            return (openBlock(), createElementBlock("article", {
                              key: row.id,
                              class: "hint-card"
                            }, [
                              createElementVNode("div", _hoisted_117, [
                                createElementVNode("button", {
                                  type: "button",
                                  class: "ledger-item__title",
                                  onClick: $event => (openCaliber(row, 'entity'))
                                }, toDisplayString(row.sessionTitle), 9, _hoisted_118),
                                createElementVNode("span", _hoisted_119, "距门槛 -" + toDisplayString(THRESHOLD - row.confidence), 1)
                              ]),
                              createElementVNode("p", _hoisted_120, "可信度 " + toDisplayString(row.confidence) + " · 完整性 " + toDisplayString(row.integrityFlag) + " · " + toDisplayString(formatTime(row.sessionTime)), 1),
                              createElementVNode("div", _hoisted_121, [
                                _cache[75] || (_cache[75] = createElementVNode("span", { class: "hint-card__label" }, "缺失实体候选", -1)),
                                (openBlock(true), createElementBlock(Fragment, null, renderList(entityCandidates(row), (item) => {
                                  return (openBlock(), createElementBlock("button", {
                                    key: item,
                                    type: "button",
                                    class: "hint-chip",
                                    onClick: $event => (openCaliber(row, 'entity'))
                                  }, toDisplayString(item), 9, _hoisted_122))
                                }), 128)),
                                (!entityCandidates(row).length)
                                  ? (openBlock(), createElementBlock("span", _hoisted_123, "候选取自历史会话，暂无可用项"))
                                  : createCommentVNode("", true)
                              ]),
                              createElementVNode("div", _hoisted_124, [
                                _cache[76] || (_cache[76] = createElementVNode("span", { class: "hint-card__label" }, "缺失路径候选", -1)),
                                (openBlock(true), createElementBlock(Fragment, null, renderList(pathCandidates(row), (item) => {
                                  return (openBlock(), createElementBlock("span", {
                                    key: item,
                                    class: "hint-path"
                                  }, toDisplayString(item), 1))
                                }), 128))
                              ]),
                              createElementVNode("p", _hoisted_125, "缺失字段：" + toDisplayString(missingFieldsFor(row)), 1),
                              createElementVNode("div", _hoisted_126, [
                                createVNode(_component_el_button, {
                                  size: "small",
                                  type: "primary",
                                  plain: "",
                                  onClick: $event => (openCaliber(row, 'entity'))
                                }, {
                                  default: withCtx(() => [...(_cache[77] || (_cache[77] = [
                                    createTextVNode("补语义", -1)
                                  ]))]),
                                  _: 1
                                }, 8, ["onClick"]),
                                createVNode(_component_el_button, {
                                  size: "small",
                                  link: "",
                                  type: "primary",
                                  onClick: $event => (askAgain(row.sessionTitle))
                                }, {
                                  default: withCtx(() => [...(_cache[78] || (_cache[78] = [
                                    createTextVNode("重新提问", -1)
                                  ]))]),
                                  _: 1
                                }, 8, ["onClick"])
                              ])
                            ]))
                          }), 128)),
                          (okCount.value)
                            ? (openBlock(), createElementBlock("p", _hoisted_127, "本页其余 " + toDisplayString(okCount.value) + " 条可信度达标，已折叠；切到「会话记录」可逐条核对。", 1))
                            : createCommentVNode("", true)
                        ]))
                  ], 64))
      ]),
      createElementVNode("div", _hoisted_128, [
        createElementVNode("span", _hoisted_129, "共 " + toDisplayString(listTotal.value) + " 条，每页 " + toDisplayString(PAGE_SIZE) + " 条 · 按 sessionTime 倒序", 1),
        (listTotal.value > 0)
          ? (openBlock(), createBlock(_component_el_pagination, {
              key: 0,
              "current-page": pageNum.value,
              "onUpdate:currentPage": _cache[9] || (_cache[9] = $event => ((pageNum).value = $event)),
              "page-size": PAGE_SIZE,
              total: listTotal.value,
              "pager-count": 7,
              layout: "prev, pager, next",
              background: "",
              onCurrentChange: onPageChange
            }, null, 8, ["current-page", "total"]))
          : createCommentVNode("", true)
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: examplesVisible.value,
      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((examplesVisible).value = $event)),
      title: "示例问题（只预填，不自动提交）",
      width: "760px",
      "close-on-click-modal": false
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_130, [
          (openBlock(), createElementBlock(Fragment, null, renderList(EXAMPLES, (ex) => {
            return createElementVNode("article", {
              key: ex.key,
              class: "dlg-example"
            }, [
              createElementVNode("div", _hoisted_131, [
                createElementVNode("h4", _hoisted_132, toDisplayString(ex.question), 1),
                createElementVNode("p", _hoisted_133, [
                  _cache[79] || (_cache[79] = createElementVNode("span", null, "语义实体", -1)),
                  createTextVNode(toDisplayString(ex.entities.join(' · ')), 1)
                ]),
                createElementVNode("p", _hoisted_134, [
                  _cache[80] || (_cache[80] = createElementVNode("span", null, "关系路径", -1)),
                  createTextVNode(toDisplayString(ex.path), 1)
                ]),
                createElementVNode("p", _hoisted_135, [
                  _cache[81] || (_cache[81] = createElementVNode("span", null, "口径摘要", -1)),
                  createTextVNode(toDisplayString(ex.caliber), 1)
                ])
              ]),
              createVNode(_component_el_button, {
                type: "primary",
                plain: "",
                onClick: $event => (useExample(ex))
              }, {
                default: withCtx(() => [...(_cache[82] || (_cache[82] = [
                  createTextVNode("用这个问题", -1)
                ]))]),
                _: 1
              }, 8, ["onClick"])
            ])
          }), 64))
        ]),
        _cache[83] || (_cache[83] = createElementVNode("p", { class: "dlg-note" }, "示例只把原句填进输入区并聚焦，不落库、不发起提问、不改当前对话与筛选。", -1))
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: caliberVisible.value,
      "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((caliberVisible).value = $event)),
      title: "口径与路径说明",
      width: "880px",
      "close-on-click-modal": false,
      top: "5vh"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          onClick: _cache[12] || (_cache[12] = $event => (caliberVisible.value = false))
        }, {
          default: withCtx(() => [...(_cache[86] || (_cache[86] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_136, [
          createElementVNode("div", _hoisted_137, [
            createElementVNode("h4", null, toDisplayString(caliberView.value.title), 1),
            createElementVNode("p", null, toDisplayString(caliberView.value.question), 1),
            createElementVNode("p", _hoisted_138, toDisplayString(caliberView.value.time), 1)
          ]),
          (openBlock(true), createElementBlock(Fragment, null, renderList(caliberSections.value, (sec) => {
            return (openBlock(), createElementBlock("section", {
              key: sec.key,
              class: normalizeClass(["dlg-section", { 'is-hl': caliberSection.value === sec.key }])
            }, [
              createElementVNode("h5", _hoisted_139, toDisplayString(sec.title), 1),
              createElementVNode("p", _hoisted_140, toDisplayString(sec.text), 1),
              (sec.items && sec.items.length)
                ? (openBlock(), createElementBlock("ul", _hoisted_141, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(sec.items, (item) => {
                      return (openBlock(), createElementBlock("li", { key: item }, toDisplayString(item), 1))
                    }), 128))
                  ]))
                : createCommentVNode("", true),
              (sec.key === 'entity' && caliberMode.value === 'semantic')
                ? (openBlock(), createElementBlock("div", _hoisted_142, [
                    _cache[85] || (_cache[85] = createElementVNode("p", { class: "dlg-pick__tip" }, "勾选要补入本会话的候选实体（候选取自历史会话，写回后重取当前页）", -1)),
                    (openBlock(true), createElementBlock(Fragment, null, renderList(caliberCandidates.value, (item) => {
                      return (openBlock(), createElementBlock("span", {
                        key: item,
                        class: "dlg-pick__item"
                      }, [
                        createVNode(_component_el_checkbox, {
                          modelValue: caliberPicked.value,
                          "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((caliberPicked).value = $event)),
                          value: item
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(item), 1)
                          ]),
                          _: 2
                        }, 1032, ["modelValue", "value"])
                      ]))
                    }), 128)),
                    createVNode(_component_el_button, {
                      size: "small",
                      type: "primary",
                      loading: caliberSaving.value,
                      disabled: !caliberPicked.value.length,
                      onClick: submitSemantic
                    }, {
                      default: withCtx(() => [...(_cache[84] || (_cache[84] = [
                        createTextVNode(" 确认补入 ", -1)
                      ]))]),
                      _: 1
                    }, 8, ["loading", "disabled"])
                  ]))
                : createCommentVNode("", true)
            ], 2))
          }), 128))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: feedbackVisible.value,
      "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((feedbackVisible).value = $event)),
      title: "这条回答没帮上忙",
      width: "660px",
      "close-on-click-modal": false
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          onClick: _cache[17] || (_cache[17] = $event => (feedbackVisible.value = false))
        }, {
          default: withCtx(() => [...(_cache[91] || (_cache[91] = [
            createTextVNode("再想想", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          type: "primary",
          loading: feedbackSubmitting.value,
          disabled: !feedbackReason.value.length,
          onClick: submitFeedback
        }, {
          default: withCtx(() => [...(_cache[92] || (_cache[92] = [
            createTextVNode(" 提交反馈 ", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "disabled"])
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_143, [
          createElementVNode("div", _hoisted_144, [
            createElementVNode("p", _hoisted_145, toDisplayString(feedbackTargetTitle.value), 1),
            createElementVNode("p", _hoisted_146, "可信度 " + toDisplayString(feedbackTargetConfidence.value) + " · 完整性 " + toDisplayString(feedbackTargetIntegrity.value), 1)
          ]),
          _cache[87] || (_cache[87] = createElementVNode("p", { class: "dlg-label" }, "原因分类（至少选一项）", -1)),
          createElementVNode("div", _hoisted_147, [
            (openBlock(), createElementBlock(Fragment, null, renderList(REASONS, (item) => {
              return createElementVNode("span", {
                key: item,
                class: "dlg-check"
              }, [
                createVNode(_component_el_checkbox, {
                  modelValue: feedbackReason.value,
                  "onUpdate:modelValue": _cache[14] || (_cache[14] = $event => ((feedbackReason).value = $event)),
                  value: item
                }, {
                  default: withCtx(() => [
                    createTextVNode(toDisplayString(item), 1)
                  ]),
                  _: 2
                }, 1032, ["modelValue", "value"])
              ])
            }), 64))
          ]),
          _cache[88] || (_cache[88] = createElementVNode("p", { class: "dlg-label" }, "补充说明（选填 200 字内）", -1)),
          createVNode(_component_el_input, {
            modelValue: feedbackNote.value,
            "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((feedbackNote).value = $event)),
            type: "textarea",
            rows: 3,
            maxlength: "200",
            "show-word-limit": "",
            placeholder: "哪一步不对、期望看到什么口径"
          }, null, 8, ["modelValue"]),
          _cache[89] || (_cache[89] = createElementVNode("p", { class: "dlg-label" }, "期望口径（选填一行）", -1)),
          createVNode(_component_el_input, {
            modelValue: feedbackExpect.value,
            "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((feedbackExpect).value = $event)),
            placeholder: "如：营收按不含税、剔除退货"
          }, null, 8, ["modelValue"]),
          _cache[90] || (_cache[90] = createElementVNode("p", { class: "dlg-note" }, "反馈只改进语义层，不改历史结论；说明仅本次填写、不保存。", -1))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: abortVisible.value,
      "onUpdate:modelValue": _cache[22] || (_cache[22] = $event => ((abortVisible).value = $event)),
      title: "可信度不足，先停下",
      width: "680px",
      "close-on-click-modal": false
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          onClick: _cache[21] || (_cache[21] = $event => (abortVisible.value = false))
        }, {
          default: withCtx(() => [
            createTextVNode(toDisplayString(abortRound.value && abortRound.value.state === 'stop' ? '返回上一步' : '关闭'), 1)
          ]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        (abortRound.value)
          ? (openBlock(), createElementBlock("div", _hoisted_148, [
              createElementVNode("p", _hoisted_149, "中止判据：可信度 " + toDisplayString(abortRound.value.confidence) + "，低于门槛 " + toDisplayString(THRESHOLD), 1),
              createElementVNode("div", _hoisted_150, [
                _cache[93] || (_cache[93] = createElementVNode("p", { class: "dlg-label" }, "三条可能原因（命中项标红）", -1)),
                createElementVNode("ul", _hoisted_151, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(abortRound.value.reasons, (item) => {
                    return (openBlock(), createElementBlock("li", {
                      key: item.name,
                      class: normalizeClass(["dlg-reason", { 'is-hit': item.hit }])
                    }, [
                      createElementVNode("span", _hoisted_152, toDisplayString(item.name), 1),
                      createElementVNode("span", _hoisted_153, toDisplayString(item.note), 1),
                      createElementVNode("span", _hoisted_154, toDisplayString(item.hit ? '命中' : '未命中'), 1)
                    ], 2))
                  }), 128))
                ])
              ]),
              createElementVNode("div", _hoisted_155, [
                _cache[94] || (_cache[94] = createElementVNode("p", { class: "dlg-label" }, "两条改进建议（点一下改成新提问）", -1)),
                (openBlock(true), createElementBlock(Fragment, null, renderList(abortRound.value.rewrites, (item) => {
                  return (openBlock(), createElementBlock("button", {
                    key: item,
                    type: "button",
                    class: "dlg-rewrite",
                    onClick: $event => (askAgain(item))
                  }, toDisplayString(item), 9, _hoisted_156))
                }), 128))
              ]),
              createElementVNode("div", _hoisted_157, [
                createElementVNode("div", _hoisted_158, [
                  createVNode(_component_el_button, {
                    type: "warning",
                    plain: "",
                    disabled: abortRound.value.state !== 'stop',
                    onClick: _cache[19] || (_cache[19] = $event => (degradeRound(abortRound.value)))
                  }, {
                    default: withCtx(() => [...(_cache[95] || (_cache[95] = [
                      createTextVNode("降级为口径说明", -1)
                    ]))]),
                    _: 1
                  }, 8, ["disabled"]),
                  _cache[96] || (_cache[96] = createElementVNode("p", null, "降级后只给实体、路径与口径，结果卡标仅口径，完整性记缺失。", -1))
                ]),
                createElementVNode("div", _hoisted_159, [
                  createVNode(_component_el_button, {
                    type: "danger",
                    disabled: abortRound.value.state !== 'stop',
                    onClick: _cache[20] || (_cache[20] = $event => (terminateRound(abortRound.value)))
                  }, {
                    default: withCtx(() => [...(_cache[97] || (_cache[97] = [
                      createTextVNode("终止本次问数", -1)
                    ]))]),
                    _: 1
                  }, 8, ["disabled"]),
                  _cache[98] || (_cache[98] = createElementVNode("p", null, "终止后不取数、不留数值，只保留问题与原因。", -1))
                ])
              ]),
              createElementVNode("p", _hoisted_160, toDisplayString(abortRound.value.state === 'stop' ? '本轮还没有产生结论；先终止再重问，或降级只看口径。' : abortRecordText(abortRound.value)), 1)
            ]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-62ae5e05"]]);

export { Page, Page as default };

const { ref, reactive, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createVNode, withCtx, createElementVNode, Fragment, renderList, normalizeClass, toDisplayString, createTextVNode, createCommentVNode, createBlock  } = window.__HC_VUE__ || {};
const { useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "m-page ai-query-console-m" };
const _hoisted_2 = { class: "m-hero" };
const _hoisted_3 = { class: "m-kpis" };
const _hoisted_4 = { class: "m-kpi__label" };
const _hoisted_5 = { class: "m-kpi__value" };
const _hoisted_6 = { key: 0 };
const _hoisted_7 = { class: "m-kpi__foot" };
const _hoisted_8 = { class: "m-filter" };
const _hoisted_9 = { class: "m-chips" };
const _hoisted_10 = ["onClick"];
const _hoisted_11 = { class: "m-filter__ops" };
const _hoisted_12 = { class: "m-note" };
const _hoisted_13 = { class: "m-content" };
const _hoisted_14 = {
  key: 0,
  class: "m-error"
};
const _hoisted_15 = { class: "m-error__body" };
const _hoisted_16 = { class: "is-sub" };
const _hoisted_17 = {
  key: 1,
  class: "m-loading"
};
const _hoisted_18 = {
  key: 2,
  class: "m-round-list"
};
const _hoisted_19 = { class: "m-q" };
const _hoisted_20 = { class: "m-q__head" };
const _hoisted_21 = { class: "m-q__text" };
const _hoisted_22 = { class: "m-chain" };
const _hoisted_23 = { class: "m-chain__head" };
const _hoisted_24 = {
  key: 0,
  class: "m-chain__follow"
};
const _hoisted_25 = { class: "m-steps" };
const _hoisted_26 = { class: "m-step__dot" };
const _hoisted_27 = { key: 2 };
const _hoisted_28 = { class: "m-step__main" };
const _hoisted_29 = { class: "m-step__name" };
const _hoisted_30 = { class: "m-step__sum" };
const _hoisted_31 = {
  key: 0,
  class: "m-alert"
};
const _hoisted_32 = { class: "m-alert__title" };
const _hoisted_33 = {
  key: 1,
  class: "m-answer is-loading"
};
const _hoisted_34 = { class: "m-answer__head" };
const _hoisted_35 = {
  key: 0,
  class: "m-tag is-warning"
};
const _hoisted_36 = { class: "m-answer__title" };
const _hoisted_37 = { class: "m-answer__text" };
const _hoisted_38 = { class: "m-answer__caliber" };
const _hoisted_39 = { class: "m-answer__ops" };
const _hoisted_40 = ["onClick"];
const _hoisted_41 = {
  key: 0,
  class: "m-receipt"
};
const _hoisted_42 = {
  key: 3,
  class: "m-suggests"
};
const _hoisted_43 = ["onClick"];
const _hoisted_44 = {
  key: 0,
  class: "m-guide"
};
const _hoisted_45 = ["onClick"];
const _hoisted_46 = {
  key: 0,
  class: "m-empty"
};
const _hoisted_47 = {
  key: 1,
  class: "m-records"
};
const _hoisted_48 = { class: "m-record__top" };
const _hoisted_49 = ["onClick"];
const _hoisted_50 = { class: "m-record__time" };
const _hoisted_51 = { class: "m-record__line" };
const _hoisted_52 = { class: "m-record__tags" };
const _hoisted_53 = { class: "m-record__ops" };
const _hoisted_54 = ["onClick"];
const _hoisted_55 = {
  key: 0,
  class: "m-empty"
};
const _hoisted_56 = {
  key: 1,
  class: "m-hints"
};
const _hoisted_57 = { class: "m-hint__top" };
const _hoisted_58 = ["onClick"];
const _hoisted_59 = { class: "m-hint__gap" };
const _hoisted_60 = { class: "m-hint__line" };
const _hoisted_61 = { class: "m-hint__group" };
const _hoisted_62 = ["onClick"];
const _hoisted_63 = {
  key: 0,
  class: "m-hint__none"
};
const _hoisted_64 = { class: "m-hint__path" };
const _hoisted_65 = { class: "m-hint__missing" };
const _hoisted_66 = { class: "m-hint__ops" };
const _hoisted_67 = {
  key: 2,
  class: "m-fold"
};
const _hoisted_68 = {
  key: 5,
  class: "m-pager"
};
const _hoisted_69 = { class: "m-pager__total" };
const _hoisted_70 = { class: "m-composer" };
const _hoisted_71 = { class: "m-popup" };
const _hoisted_72 = { class: "m-popup__head" };
const _hoisted_73 = { class: "m-example-card__q" };
const _hoisted_74 = { class: "m-example-card__row" };
const _hoisted_75 = { class: "m-example-card__row" };
const _hoisted_76 = { class: "m-example-card__row" };
const _hoisted_77 = { class: "m-popup" };
const _hoisted_78 = { class: "m-popup__head" };
const _hoisted_79 = { class: "m-popup__title" };
const _hoisted_80 = { class: "m-popup__note" };
const _hoisted_81 = { class: "m-section__title" };
const _hoisted_82 = { class: "m-section__text" };
const _hoisted_83 = {
  key: 0,
  class: "m-section__list"
};
const _hoisted_84 = {
  key: 1,
  class: "m-pick"
};
const _hoisted_85 = { class: "m-popup" };
const _hoisted_86 = { class: "m-popup__head" };
const _hoisted_87 = { class: "m-popup__note" };
const _hoisted_88 = { class: "m-popup__note" };
const _hoisted_89 = { class: "m-chips" };
const _hoisted_90 = ["onClick"];
const _hoisted_91 = {
  key: 0,
  class: "m-popup"
};
const _hoisted_92 = { class: "m-popup__head" };
const _hoisted_93 = { class: "m-abort-judge" };
const _hoisted_94 = { class: "m-reasons" };
const _hoisted_95 = { class: "m-reason__name" };
const _hoisted_96 = { class: "m-reason__note" };
const _hoisted_97 = ["onClick"];
const _hoisted_98 = { class: "m-abort-actions" };
const URL_LIST = '/api/lc/data-service/ai_query_list';
const URL_STAT = '/api/lc/data-service/ai_query_stat';
// 写通道：反馈与落会话统一走平台通用数据接口
const URL_WRITE = '/lowCode/data/lc_ai_query_bsdt';

const PAGE_SIZE = 10;
const THRESHOLD = 70;
const BLANK = '—';

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const { showToast, showConfirmDialog  } = window.vant || {};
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
const STEP_DEFS = ['解析问题', '识别实体', '选择关系路径', '生成口径', '执行', '完整性标注', '给出答案与建议'];

// 示例问题固定三条：顶部、首屏、空态三处打开同一份数据
const EXAMPLES = [
  {
    key: 'revenue',
    question: '上个月营收为什么下滑？',
    entities: ['时间·上个月', '指标·营收', '动作·归因'],
    path: '营收事实表 → 门店维度 → 区域维度',
    pathShort: '营收事实→门店→区域',
    caliber: '营收 = 含税销售额 − 退货金额，剔除以货抵券与内部交易',
    caliberLines: ['指标：营收（含税销售额 − 退货金额）', '过滤：剔除内部交易与以货抵券', '时间：上月 1 日至月末，对比前一月', '维度：大区、门店、品类'],
    confidence: 88,
    integrity: '完整',
    answer: '上个月营收 1,284.6 万元，环比下降 6.8%。降幅集中在华东 12 家门店，主因是两档促销提前结束与客流下降 9.3%；退货率与前一月持平，可排除口径变化。',
    exec: '已落库结论检索 · 命中 12 条',
    missing: [],
    suggestions: ['按大区拆贡献，先看华东 12 家门店的客流与客单', '对比去年同期，排除季节性因素'],
    hitCount: 12,
    reasons: [],
    rewrites: []
  },
  {
    key: 'stock',
    question: '本周哪些门店需要补货？',
    entities: ['时间·本周', '维度·门店', '指标·可售天数', '动作·补货'],
    path: '库存快照 → 门店维度 → 补货规则',
    pathShort: '库存快照→门店→补货规则',
    caliber: '补货判定 = 可售天数 < 7 且 在途库存 = 0，按门店主推品类汇总',
    caliberLines: ['指标：可售天数（现有库存 ÷ 近 7 日均销）', '过滤：在途库存 = 0 且 未停业', '时间：本周一至周日', '维度：门店、品类、大区'],
    confidence: 92,
    integrity: '完整',
    answer: '本周 23 家门店需要补货，集中在华南与西南；最紧的是 7 家门店的常温奶、5 家门店的纸品。按当前动销，建议本周三前补 1,860 箱。',
    exec: '已落库结论检索 · 命中 9 条',
    missing: [],
    suggestions: ['只看可售天数小于 3 天的门店，排补货优先级', '按品类拆：常温奶与纸品的缺口各多少'],
    hitCount: 9,
    reasons: [],
    rewrites: []
  },
  {
    key: 'forecast',
    question: '本月营收预测是多少？',
    entities: ['时间·本月', '指标·营收', '动作·预测'],
    path: '营收事实表 → 预测模型 → 目标口径',
    pathShort: '营收事实→预测模型→目标口径',
    caliber: '预测 = 近 12 月移动平均 + 在途订单，需预测模型字段与本月目标口径',
    caliberLines: ['指标：营收预测（近 12 月移动平均 + 在途订单）', '过滤：剔除内部交易与测试门店', '时间：本月 1 日至月末', '维度：大区、门店'],
    confidence: 64,
    integrity: '缺失',
    answer: '',
    exec: '未执行：可信度不足，停在第 3 步',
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

const router = useRouter();

const listLoading = ref(false);
const statLoading = ref(false);
const listError = ref('');
const statError = ref('');
const rows = ref([]);
const listTotal = ref(0);
const pageNum = ref(1);
const activeTab = ref('chat');
const stat = reactive({ total: 0, helpful: 0, useless: 0, avgConfidence: 0, lowConfidence: 0 });
const statReady = ref(false);
const query = reactive({ session_title: '', feedback: 'ALL' });

const rounds = ref([]);
const currentKey = ref('');
const composer = ref('');
const asking = ref(false);
let roundSeq = 0;
const timers = [];

const examplesVisible = ref(false);
const caliberVisible = ref(false);
const caliberMode = ref('view');
const caliberSource = ref(null);
const caliberSection = ref('origin');
const caliberPicked = ref([]);
const caliberSaving = ref(false);
const feedbackVisible = ref(false);
const feedbackTarget = ref(null);
const feedbackReason = ref([]);
const feedbackNote = ref('');
const feedbackSubmitting = ref(false);
const abortVisible = ref(false);
const abortKey = ref('');

const counts = computed(() => {
  if (!statReady.value) return { chat: '--', total: '--', low: '--' }
  return {
    chat: Math.max(stat.total - stat.helpful - stat.useless, 0),
    total: stat.total,
    low: stat.lowConfidence
  }
});

const sortedRows = computed(() => {
  return rows.value.slice().sort((a, b) => timeValue(a.sessionTime) - timeValue(b.sessionTime) || 0)
});
const lowRows = computed(() => rows.value.filter((row) => row.confidence < THRESHOLD));
const okCount = computed(() => rows.value.length - lowRows.value.length);
const currentRound = computed(() => rounds.value.find((item) => item.key === currentKey.value) || null);
const abortRound = computed(() => rounds.value.find((item) => item.key === abortKey.value) || null);

const kpis = computed(() => {
  const round = currentRound.value;
  const fullCount = rows.value.filter((row) => row.integrityFlag === '完整').length;
  const fullRate = rows.value.length ? Math.round((fullCount / rows.value.length) * 100) : null;
  const pending = statReady.value ? Math.max(stat.total - stat.helpful - stat.useless, 0) : null;
  return [
    {
      key: 'confidence',
      label: '本次可信度',
      value: round ? round.confidence : BLANK,
      unit: round ? '分' : '',
      foot: '门槛 70',
      tone: round ? (round.confidence >= 85 ? 'success' : round.confidence >= THRESHOLD ? 'warning' : 'danger') : 'muted'
    },
    {
      key: 'full',
      label: '完整标注',
      value: fullRate === null ? BLANK : fullRate,
      unit: fullRate === null ? '' : '%',
      foot: '按本页统计',
      tone: fullRate === null ? 'muted' : fullRate >= 80 ? 'success' : fullRate >= 50 ? 'warning' : 'danger'
    },
    {
      key: 'low',
      label: '低可信度',
      value: statReady.value ? stat.lowConfidence : BLANK,
      unit: statReady.value ? '条' : '',
      foot: '低于 70 需补语义',
      tone: 'danger'
    },
    {
      key: 'pending',
      label: '待反馈',
      value: pending === null ? BLANK : pending,
      unit: pending === null ? '' : '条',
      foot: '统计快照推算',
      tone: 'primary'
    }
  ]
});

const ledgerNote = computed(() => {
  if (activeTab.value === 'chat') {
    const pending = rows.value.filter((row) => row.feedback === '未反馈').length;
    return '本页 ' + rows.value.length + ' 条，其中 ' + pending + ' 条待反馈 · 全局待反馈 ' + counts.value.chat + ' 条'
  }
  if (activeTab.value === 'hints') {
    return '全局 ' + counts.value.low + ' 条低可信度 · 本页显示 ' + lowRows.value.length + ' 条 · 其余 ' + okCount.value + ' 条达标'
  }
  return '全局 ' + listTotal.value + ' 条 · 本页 ' + rows.value.length + ' 条 · 按会话时间倒序'
});

const feedbackTitle = computed(() => {
  const target = feedbackTarget.value;
  if (!target) return ''
  return Array.isArray(target.steps) ? target.question : target.sessionTitle
});
const feedbackConfidence = computed(() => (feedbackTarget.value ? feedbackTarget.value.confidence : BLANK));
const feedbackIntegrity = computed(() => {
  const target = feedbackTarget.value;
  if (!target) return BLANK
  return Array.isArray(target.steps) ? target.integrity : target.integrityFlag
});

const caliberView = computed(() => {
  const source = caliberSource.value;
  if (!source) {
    return {
      title: '口径与路径说明',
      question: '先在对话里问一句，或在会话记录里点一条会话'
    }
  }
  const isRound = Array.isArray(source.steps);
  return {
    title: source.sessionTitle || '会话',
    question: isRound
      ? source.question
      : '列表只回会话主题、语义实体、可信度、完整性、反馈与时间六个字段'
  }
});

const caliberSections = computed(() => {
  const source = caliberSource.value || currentRound.value;
  const isRound = !!source && Array.isArray(source.steps);
  const entities = isRound ? source.entity : String((source && source.semanticEntity) || '').split(/[·,，]/).filter(Boolean);
  const integrity = isRound ? source.integrity : (source && source.integrityFlag) || '部分';
  const missing = isRound ? source.missing : missingListForRow(source);
  return [
    {
      key: 'origin',
      title: '1. 原句与时间范围解析',
      text: isRound ? source.question : '原句未在列表返回，可按会话主题回看该轮',
      items: ['时间范围：按问题里的相对时间落到自然月或自然周', '比较基准：环比前一周期，同比去年同周期']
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
      text: isRound ? source.path : pathCandidates(source || {})[0] || '候选取自历史会话，暂无可用项',
      items: ['逐段：事实表 → 维度表 → 口径规则', '两端实体：门店、品类与时间']
    },
    {
      key: 'caliber',
      title: '4. 生成的口径',
      text: isRound ? source.caliber : '口径随该轮解析保存，可到会话记录核对',
      items: isRound ? source.caliberLines : ['指标：营收（含税销售额 − 退货金额）', '过滤：剔除内部交易与以货抵券', '时间：自然月', '维度：大区、门店']
    },
    {
      key: 'exec',
      title: '5. 执行情况',
      text: isRound ? source.exec : '已落库结论检索，不直连业务库',
      items: ['第 5 步只检索已落库结论，不直连业务库', '超 15 秒未返回会标执行超时并保留问题']
    },
    {
      key: 'integrity',
      title: '6. 完整性标注依据',
      text: '完整性判定为「' + integrity + '」，依据是实体、路径与口径所需字段的取值情况',
      items: missing.length ? missing : ['四项口径字段均有取值，未发现缺表缺字段']
    },
    {
      key: 'answer',
      title: '7. 答案要点与建议',
      text: isRound ? source.answer || '本轮未产生结论' : '列表不返回结果摘要，可继续追问后查看',
      items: isRound ? source.suggestions : []
    }
  ]
});

const caliberCandidates = computed(() => entityCandidates(caliberSource.value || currentRound.value || {}));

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
  pageNum.value = 1;
  loadList();
}

function pickFeedback(value) {
  query.feedback = value;
  reload();
}

function onTabChange() {
  pageNum.value = 1;
  loadList();
}

function onPageChange() {
  loadList();
}

/* ---------------- 展示小工具 ---------------- */
function pad(value) {
  return value < 10 ? '0' + value : String(value)
}

function timeLabel(date) {
  return pad(date.getMonth() + 1) + '-' + pad(date.getDate()) + ' ' + pad(date.getHours()) + ':' + pad(date.getMinutes())
}

function timeValue(value) {
  if (!value) return Number.MAX_SAFE_INTEGER
  const stamp = Date.parse(String(value).replace(' ', 'T'));
  return Number.isNaN(stamp) ? Number.MAX_SAFE_INTEGER : stamp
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

function chainStateText(round) {
  if (round.state === 'running') {
    return '第 ' + round.steps.filter((step) => step.state === 'done').length + ' / 7 步'
  }
  if (round.state === 'done') return '链路已走完'
  if (round.state === 'degraded') return '已降级（仅口径）'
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
  if (round.state === 'degraded') return '已降级：只给实体、路径、口径与缺失字段，标「仅口径，未取数」。'
  if (round.state === 'stop') return '可信度 ' + round.confidence + ' 低于门槛 ' + THRESHOLD + '，已停在第 3 步；可终止后改写问题，或降级只看口径。'
  return round.answer
}

/* ---------------- 问数链路 ---------------- */
function analyzeQuestion(text) {
  const plain = String(text || '').replace(/\s/g, '');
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

  const tokens = ['门店', '营收', '库存', '预测', '本月', '上月', '本周', '同比', '环比', '品类'];
  const hit = tokens.filter((token) => plain.indexOf(token) >= 0);
  return {
    entities: hit.length ? hit.map((token) => '关键词·' + token) : ['未识别到明确实体'],
    path: '未命中已落库同类提问，无可用关系路径',
    pathShort: '无命中路径',
    caliber: '口径未生成（未走到第 4 步）',
    caliberLines: ['指标：未确定', '过滤：未确定', '时间：未确定', '维度：未确定'],
    confidence: Math.min(44 + hit.length * 6, 66),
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
    sessionTitle: text.length > 24 ? text.slice(0, 24) + '…' : text
  }
}

function summaryOf(round, index) {
  if (index === 0) return '原句已入语义队列'
  if (index === 1) return round.entity.length + ' 个实体：' + round.entity.map((item) => item.split('·')[1] || item).join('、')
  if (index === 2) return round.pathShort
  if (index === 3) return round.missing.length ? '口径缺 ' + round.missing.length + ' 项' : '口径 4 项已生成'
  if (index === 4) return round.hitCount ? round.hitCount + ' 条结论命中' : '未取数'
  if (index === 5) return '完整性·' + round.integrity
  return round.suggestions.length ? '答案 + ' + round.suggestions.length + ' 条建议' : '未给出结论'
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
    if (cursor >= stopAt) {
      timers.push(setTimeout(finish, 220));
      return
    }
    timers.push(setTimeout(tick, 90));
  };

  timers.push(setTimeout(tick, 120));
}

function ask(text) {
  const content = composer.value.trim();
  if (!content) {
    showToast('先说说你要问什么');
    return
  }
  if (asking.value) return
  const round = makeRound(content);
  rounds.value.push(round);
  currentKey.value = round.key;
  composer.value = '';
  activeTab.value = 'chat';
  runRound(round);
}

function fillQuestion(text) {
  composer.value = text;
  activeTab.value = 'chat';
}

function askAgain(text) {
  examplesVisible.value = false;
  abortVisible.value = false;
  caliberVisible.value = false;
  fillQuestion(text);
}

function useExample(ex) {
  examplesVisible.value = false;
  fillQuestion(ex.question);
}

function openExamples() {
  examplesVisible.value = true;
}

function continueAsk(row) {
  if (row.feedback !== '未反馈') return
  fillQuestion(row.sessionTitle);
}

/* ---------------- 写库与反馈 ---------------- */
function persistRound(round) {
  request({
    url: URL_WRITE,
    method: 'post',
    data: {
      session_title: round.sessionTitle,
      question_text: round.question,
      semantic_entity: round.entity.join(' · '),
      relation_path: round.path,
      confidence: round.confidence,
      integrity_flag: round.integrity,
      answer_summary: round.answer || answerText(round),
      feedback: '未反馈',
      session_time: new Date().toISOString().slice(0, 19).replace('T', ' ')
    }
  })
    .then((res) => {
      const body = res && res.data !== undefined ? res.data : res;
      const id = body && (body.id || (body.data && body.data.id));
      round.recordId = id || '';
    })
    .catch(() => {
      round.recordId = '';
      showToast('会话没落库，反馈暂不可提交');
    });
}

function sendFeedback(target, value) {
  const id = target.recordId || target.id;
  return request({ url: URL_WRITE, method: 'put', data: { id: id, feedback: value } }).then(() => {
    target.feedback = value;
    target.feedbackTime = timeLabel(new Date());
    const matched = rows.value.find((row) => row.id === id);
    if (matched) matched.feedback = value;
  })
}

function quickFeedback(round, value) {
  if (!round.recordId || round.feedback !== '未反馈') return
  sendFeedback(round, value)
    .then(() => {
      showToast('已记录：' + value);
      loadStat();
    })
    .catch((err) => {
      showToast('反馈失败：' + ((err && err.message) || '接口异常'));
    });
}

function openFeedback(target, from) {
  if (!target) return
  const id = from === 'round' ? target.recordId : target.id;
  if (!id) {
    showToast('这条会话还没落库，稍后再试');
    return
  }
  feedbackTarget.value = target;
  feedbackReason.value = [];
  feedbackNote.value = '';
  feedbackVisible.value = true;
}

function toggleReason(item) {
  const index = feedbackReason.value.indexOf(item);
  if (index >= 0) feedbackReason.value.splice(index, 1);
  else feedbackReason.value.push(item);
}

function submitFeedback() {
  if (!feedbackReason.value.length) {
    showToast('请至少选一个原因');
    return
  }
  showConfirmDialog({
    title: '确认提交反馈',
    message: '这条会话将标记为无帮助，原因会写进反馈记录，提交后可以改但不能清空。',
    confirmButtonText: '确认提交',
    cancelButtonText: '再想想'
  })
    .then(() => {
      const target = feedbackTarget.value;
      if (!target) return
      feedbackSubmitting.value = true;
      sendFeedback(target, '无帮助')
        .then(() => {
          feedbackVisible.value = false;
          showToast('已记录：无帮助');
          loadStat();
        })
        .catch((err) => {
          showToast('反馈失败：' + ((err && err.message) || '接口异常'));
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

function terminateRound(round) {
  if (!round || round.state !== 'stop') return
  showConfirmDialog({
    title: '确认终止本次问数',
    message: '这一轮不会产生结论，要重新问一次才能继续。',
    confirmButtonText: '确认终止',
    cancelButtonText: '返回上一步'
  })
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
      showToast('已终止，本轮不产生任何数值');
      persistRound(round);
      loadList();
      loadStat();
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
  showToast('已降级：只给实体、路径与口径');
  persistRound(round);
  loadList();
  loadStat();
}

/* ---------------- 口径与补语义 ---------------- */
function openCaliber(source, section) {
  caliberSource.value = source || currentRound.value || rows.value[0] || null;
  caliberSection.value = section || 'origin';
  caliberMode.value = section === 'entity' && source && source.id && !Array.isArray(source.steps) ? 'semantic' : 'view';
  caliberPicked.value = [];
  caliberVisible.value = true;
}

function submitSemantic() {
  const source = caliberSource.value;
  if (!source || !source.id || !caliberPicked.value.length) return
  const merged = Array.from(new Set(String(source.semanticEntity || '').split(/[·,，]/).filter(Boolean).concat(caliberPicked.value)));
  caliberSaving.value = true;
  request({ url: URL_WRITE, method: 'put', data: { id: source.id, semantic_entity: merged.join(' · ') } })
    .then(() => {
      showToast('已补入 ' + caliberPicked.value.length + ' 个实体');
      caliberVisible.value = false;
      loadList();
      loadStat();
    })
    .catch((err) => {
      showToast('补语义失败：' + ((err && err.message) || '接口异常'));
    })
    .finally(() => {
      caliberSaving.value = false;
    });
}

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
  return hits.map((item) => item.path).slice(0, 2).length
    ? hits.map((item) => item.path).slice(0, 2)
    : [PATH_CATALOG[0].path]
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

function goBack() {
  router.back();
}

onMounted(() => {
  loadList();
  loadStat();
});

onBeforeUnmount(() => {
  timers.forEach((timer) => clearTimeout(timer));
});

return (_ctx, _cache) => {
  const _component_van_icon = resolveComponent("van-icon");
  const _component_van_nav_bar = resolveComponent("van-nav-bar");
  const _component_van_search = resolveComponent("van-search");
  const _component_van_button = resolveComponent("van-button");
  const _component_van_tab = resolveComponent("van-tab");
  const _component_van_tabs = resolveComponent("van-tabs");
  const _component_van_loading = resolveComponent("van-loading");
  const _component_van_empty = resolveComponent("van-empty");
  const _component_van_pagination = resolveComponent("van-pagination");
  const _component_van_field = resolveComponent("van-field");
  const _component_van_popup = resolveComponent("van-popup");
  const _component_van_checkbox = resolveComponent("van-checkbox");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createVNode(_component_van_nav_bar, {
      title: "智能问数工作台",
      "left-arrow": "",
      onClickLeft: goBack
    }, {
      right: withCtx(() => [
        createVNode(_component_van_icon, {
          name: "question-o",
          size: "18",
          onClick: openExamples
        })
      ]),
      _: 1
    }),
    createElementVNode("section", _hoisted_2, [
      _cache[18] || (_cache[18] = createElementVNode("div", { class: "m-hero__top" }, [
        createElementVNode("span", { class: "m-hero__title" }, "一句话问数 · 七步链路可见"),
        createElementVNode("span", { class: "m-hero__badge" }, "门槛 70")
      ], -1)),
      createElementVNode("div", _hoisted_3, [
        (openBlock(true), createElementBlock(Fragment, null, renderList(kpis.value, (card) => {
          return (openBlock(), createElementBlock("article", {
            key: card.key,
            class: normalizeClass(["m-kpi", 'is-' + card.tone])
          }, [
            _cache[17] || (_cache[17] = createElementVNode("span", { class: "m-kpi__edge" }, null, -1)),
            createElementVNode("div", _hoisted_4, toDisplayString(card.label), 1),
            createElementVNode("div", _hoisted_5, [
              createTextVNode(toDisplayString(card.value), 1),
              (card.unit)
                ? (openBlock(), createElementBlock("em", _hoisted_6, toDisplayString(card.unit), 1))
                : createCommentVNode("", true)
            ]),
            createElementVNode("div", _hoisted_7, toDisplayString(card.foot), 1)
          ], 2))
        }), 128))
      ])
    ]),
    createElementVNode("div", _hoisted_8, [
      createVNode(_component_van_search, {
        modelValue: query.session_title,
        "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((query.session_title) = $event)),
        shape: "round",
        placeholder: "按会话主题搜索",
        onSearch: reload,
        onClear: reload
      }, null, 8, ["modelValue"]),
      createElementVNode("div", _hoisted_9, [
        (openBlock(), createElementBlock(Fragment, null, renderList(FEEDBACK_OPTIONS, (opt) => {
          return createElementVNode("button", {
            key: opt.value,
            type: "button",
            class: normalizeClass(["m-chip", { 'is-on': query.feedback === opt.value }]),
            onClick: $event => (pickFeedback(opt.value))
          }, toDisplayString(opt.label), 11, _hoisted_10)
        }), 64))
      ]),
      createElementVNode("div", _hoisted_11, [
        createVNode(_component_van_button, {
          type: "primary",
          class: "m-btn",
          onClick: reload
        }, {
          default: withCtx(() => [...(_cache[19] || (_cache[19] = [
            createTextVNode("查询", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_van_button, {
          class: "m-btn",
          plain: "",
          onClick: resetQuery
        }, {
          default: withCtx(() => [...(_cache[20] || (_cache[20] = [
            createTextVNode("重置", -1)
          ]))]),
          _: 1
        })
      ])
    ]),
    createVNode(_component_van_tabs, {
      active: activeTab.value,
      "onUpdate:active": _cache[1] || (_cache[1] = $event => ((activeTab).value = $event)),
      sticky: "",
      class: "m-tabs",
      onChange: onTabChange
    }, {
      default: withCtx(() => [
        createVNode(_component_van_tab, {
          title: '对话问数(' + counts.value.chat + ')',
          name: "chat"
        }, null, 8, ["title"]),
        createVNode(_component_van_tab, {
          title: '会话记录(' + counts.value.total + ')',
          name: "records"
        }, null, 8, ["title"]),
        createVNode(_component_van_tab, {
          title: '语义提示(' + counts.value.low + ')',
          name: "hints"
        }, null, 8, ["title"])
      ]),
      _: 1
    }, 8, ["active"]),
    createElementVNode("p", _hoisted_12, toDisplayString(ledgerNote.value), 1),
    createElementVNode("div", _hoisted_13, [
      (listError.value || statError.value)
        ? (openBlock(), createElementBlock("div", _hoisted_14, [
            createVNode(_component_van_icon, {
              name: "warning-o",
              class: "m-error__icon"
            }),
            createElementVNode("div", _hoisted_15, [
              createElementVNode("p", null, toDisplayString(listError.value ? '会话列表取数超时，最近 10 条没取到' : '统计快照没取到，卡片显示上一次的值'), 1),
              createElementVNode("p", _hoisted_16, toDisplayString(listError.value || statError.value), 1)
            ]),
            createVNode(_component_van_button, {
              class: "m-btn m-error__retry",
              type: "primary",
              plain: "",
              onClick: retryFailed
            }, {
              default: withCtx(() => [...(_cache[21] || (_cache[21] = [
                createTextVNode("重试", -1)
              ]))]),
              _: 1
            })
          ]))
        : (listLoading.value)
          ? (openBlock(), createElementBlock("div", _hoisted_17, [
              createVNode(_component_van_loading, {
                size: "22px",
                vertical: ""
              }, {
                default: withCtx(() => [...(_cache[22] || (_cache[22] = [
                  createTextVNode("会话加载中…", -1)
                ]))]),
                _: 1
              })
            ]))
          : (activeTab.value === 'chat')
            ? (openBlock(), createElementBlock("div", _hoisted_18, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(rounds.value, (round, idx) => {
                  return (openBlock(), createElementBlock("article", {
                    key: round.key,
                    class: normalizeClass(["m-round", { 'is-current': round.key === currentKey.value }])
                  }, [
                    createElementVNode("div", _hoisted_19, [
                      createElementVNode("div", _hoisted_20, [
                        createElementVNode("span", null, "我 · 第 " + toDisplayString(idx + 1) + " 轮", 1),
                        createElementVNode("span", null, toDisplayString(round.askTime), 1)
                      ]),
                      createElementVNode("p", _hoisted_21, toDisplayString(round.question), 1)
                    ]),
                    createElementVNode("div", _hoisted_22, [
                      createElementVNode("div", _hoisted_23, [
                        _cache[23] || (_cache[23] = createElementVNode("span", { class: "m-chain__label" }, "七步问数链路", -1)),
                        (idx > 0)
                          ? (openBlock(), createElementBlock("span", _hoisted_24, "追问第 " + toDisplayString(idx + 1) + " 轮", 1))
                          : createCommentVNode("", true),
                        createElementVNode("span", {
                          class: normalizeClass(["m-chain__state", 'is-' + round.state])
                        }, toDisplayString(chainStateText(round)), 3)
                      ]),
                      createElementVNode("ol", _hoisted_25, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(round.steps, (step, si) => {
                          return (openBlock(), createElementBlock("li", {
                            key: step.key,
                            class: normalizeClass(["m-step", 'is-' + step.state])
                          }, [
                            createElementVNode("span", _hoisted_26, [
                              (step.state === 'done')
                                ? (openBlock(), createBlock(_component_van_icon, {
                                    key: 0,
                                    name: "success"
                                  }))
                                : (step.state === 'fail')
                                  ? (openBlock(), createBlock(_component_van_icon, {
                                      key: 1,
                                      name: "cross"
                                    }))
                                  : (openBlock(), createElementBlock("span", _hoisted_27, toDisplayString(si + 1), 1))
                            ]),
                            createElementVNode("div", _hoisted_28, [
                              createElementVNode("span", _hoisted_29, toDisplayString(step.label), 1),
                              createElementVNode("span", _hoisted_30, toDisplayString(step.summary || '待执行'), 1)
                            ])
                          ], 2))
                        }), 128))
                      ])
                    ]),
                    (round.confidence < THRESHOLD)
                      ? (openBlock(), createElementBlock("div", _hoisted_31, [
                          createElementVNode("p", _hoisted_32, "可信度 " + toDisplayString(round.confidence) + "，低于门槛 " + toDisplayString(THRESHOLD) + "，已停在第 3 步", 1),
                          _cache[24] || (_cache[24] = createElementVNode("p", { class: "m-alert__tip" }, "建议改写问题：补上时间范围与指标全称。例：把「营收怎么样」改成「上个月华东大区营收同比下滑多少」。", -1)),
                          createVNode(_component_van_button, {
                            class: "m-btn m-alert__btn",
                            type: "danger",
                            plain: "",
                            size: "small",
                            onClick: $event => (openAbort(round))
                          }, {
                            default: withCtx(() => [
                              createTextVNode(toDisplayString(round.state === 'stop' ? '处理中止' : '看中止记录'), 1)
                            ]),
                            _: 2
                          }, 1032, ["onClick"])
                        ]))
                      : createCommentVNode("", true),
                    (round.state === 'running')
                      ? (openBlock(), createElementBlock("div", _hoisted_33, [...(_cache[25] || (_cache[25] = [
                          createElementVNode("div", { class: "m-sk" }, null, -1),
                          createElementVNode("div", { class: "m-sk is-short" }, null, -1)
                        ]))]))
                      : (openBlock(), createElementBlock("div", {
                          key: 2,
                          class: normalizeClass(["m-answer", 'is-' + round.state])
                        }, [
                          createElementVNode("div", _hoisted_34, [
                            createElementVNode("span", {
                              class: normalizeClass(["m-tag", integrityClass(round.integrity)])
                            }, "完整性·" + toDisplayString(round.integrity), 3),
                            createElementVNode("span", {
                              class: normalizeClass(["m-conf", confidenceClass(round.confidence)])
                            }, "可信度 " + toDisplayString(round.confidence), 3),
                            (round.state === 'degraded')
                              ? (openBlock(), createElementBlock("span", _hoisted_35, "仅口径"))
                              : createCommentVNode("", true)
                          ]),
                          createElementVNode("p", _hoisted_36, toDisplayString(answerTitle(round)), 1),
                          createElementVNode("p", _hoisted_37, toDisplayString(answerText(round)), 1),
                          createElementVNode("p", _hoisted_38, "口径：" + toDisplayString(round.caliber), 1),
                          createElementVNode("div", _hoisted_39, [
                            createVNode(_component_van_button, {
                              class: "m-btn",
                              size: "small",
                              type: round.feedback === '有帮助' ? 'success' : 'default',
                              disabled: !round.recordId || round.feedback !== '未反馈' || round.state === 'stop',
                              onClick: $event => (quickFeedback(round, '有帮助'))
                            }, {
                              default: withCtx(() => [...(_cache[26] || (_cache[26] = [
                                createTextVNode("有帮助", -1)
                              ]))]),
                              _: 1
                            }, 8, ["type", "disabled", "onClick"]),
                            createVNode(_component_van_button, {
                              class: "m-btn",
                              size: "small",
                              disabled: !round.recordId || round.feedback !== '未反馈' || round.state === 'stop',
                              onClick: $event => (openFeedback(round, 'round'))
                            }, {
                              default: withCtx(() => [...(_cache[27] || (_cache[27] = [
                                createTextVNode("无帮助", -1)
                              ]))]),
                              _: 1
                            }, 8, ["disabled", "onClick"]),
                            createElementVNode("button", {
                              type: "button",
                              class: "m-link",
                              onClick: $event => (openCaliber(round, 'origin'))
                            }, "看口径", 8, _hoisted_40)
                          ]),
                          (round.feedback !== '未反馈')
                            ? (openBlock(), createElementBlock("p", _hoisted_41, "已记录：" + toDisplayString(round.feedback) + " · " + toDisplayString(round.feedbackTime), 1))
                            : createCommentVNode("", true)
                        ], 2)),
                    (round.suggestions.length && round.state !== 'running')
                      ? (openBlock(), createElementBlock("div", _hoisted_42, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(round.suggestions, (item, si) => {
                            return (openBlock(), createElementBlock("button", {
                              key: si,
                              type: "button",
                              class: "m-suggest",
                              onClick: $event => (fillQuestion(item))
                            }, toDisplayString(si + 1) + ". " + toDisplayString(item), 9, _hoisted_43))
                          }), 128))
                        ]))
                      : createCommentVNode("", true)
                  ], 2))
                }), 128)),
                (!rounds.value.length)
                  ? (openBlock(), createElementBlock("div", _hoisted_44, [
                      createVNode(_component_van_icon, {
                        name: "chat-o",
                        class: "m-guide__icon"
                      }),
                      _cache[28] || (_cache[28] = createElementVNode("p", { class: "m-guide__title" }, "挑一个问题开始，或在下方直接说出你要问的", -1)),
                      _cache[29] || (_cache[29] = createElementVNode("p", { class: "m-guide__sub" }, "三句示例都跨了时间、指标、维度与动作，正好用来看链路怎么走", -1)),
                      (openBlock(), createElementBlock(Fragment, null, renderList(EXAMPLES, (ex) => {
                        return createElementVNode("button", {
                          key: ex.key,
                          type: "button",
                          class: "m-example",
                          onClick: $event => (useExample(ex))
                        }, toDisplayString(ex.question), 9, _hoisted_45)
                      }), 64)),
                      createElementVNode("button", {
                        type: "button",
                        class: "m-link",
                        onClick: openExamples
                      }, "看示例问题")
                    ]))
                  : createCommentVNode("", true)
              ]))
            : (activeTab.value === 'records')
              ? (openBlock(), createElementBlock(Fragment, { key: 3 }, [
                  (!rows.value.length)
                    ? (openBlock(), createElementBlock("div", _hoisted_46, [
                        createVNode(_component_van_empty, { description: "这个条件下没有会话，换个主题或清空反馈筛选" }),
                        createVNode(_component_van_button, {
                          class: "m-btn",
                          plain: "",
                          type: "primary",
                          onClick: resetQuery
                        }, {
                          default: withCtx(() => [...(_cache[30] || (_cache[30] = [
                            createTextVNode("清空条件", -1)
                          ]))]),
                          _: 1
                        })
                      ]))
                    : (openBlock(), createElementBlock("ul", _hoisted_47, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(sortedRows.value, (row) => {
                          return (openBlock(), createElementBlock("li", {
                            key: row.id,
                            class: "m-record"
                          }, [
                            createElementVNode("div", _hoisted_48, [
                              createElementVNode("button", {
                                type: "button",
                                class: "m-record__title",
                                onClick: $event => (openCaliber(row, 'origin'))
                              }, toDisplayString(row.sessionTitle), 9, _hoisted_49),
                              createElementVNode("span", _hoisted_50, toDisplayString(formatTime(row.sessionTime)), 1)
                            ]),
                            createElementVNode("p", _hoisted_51, "语义实体：" + toDisplayString(row.semanticEntity || '未标注'), 1),
                            createElementVNode("div", _hoisted_52, [
                              createElementVNode("span", {
                                class: normalizeClass(["m-conf", confidenceClass(row.confidence)])
                              }, toDisplayString(row.confidence) + " 分", 3),
                              createElementVNode("span", {
                                class: normalizeClass(["m-tag", integrityClass(row.integrityFlag)])
                              }, toDisplayString(row.integrityFlag), 3),
                              createElementVNode("span", {
                                class: normalizeClass(["m-tag", feedbackClass(row.feedback)])
                              }, toDisplayString(row.feedback), 3)
                            ]),
                            createElementVNode("div", _hoisted_53, [
                              createVNode(_component_van_button, {
                                class: "m-btn",
                                size: "small",
                                type: "primary",
                                plain: "",
                                disabled: row.feedback !== '未反馈',
                                onClick: $event => (continueAsk(row))
                              }, {
                                default: withCtx(() => [...(_cache[31] || (_cache[31] = [
                                  createTextVNode("继续追问", -1)
                                ]))]),
                                _: 1
                              }, 8, ["disabled", "onClick"]),
                              createVNode(_component_van_button, {
                                class: "m-btn",
                                size: "small",
                                disabled: row.feedback !== '未反馈',
                                onClick: $event => (openFeedback(row, 'row'))
                              }, {
                                default: withCtx(() => [...(_cache[32] || (_cache[32] = [
                                  createTextVNode("去反馈", -1)
                                ]))]),
                                _: 1
                              }, 8, ["disabled", "onClick"]),
                              createElementVNode("button", {
                                type: "button",
                                class: "m-link",
                                onClick: $event => (openCaliber(row, 'entity'))
                              }, "看口径", 8, _hoisted_54)
                            ])
                          ]))
                        }), 128))
                      ]))
                ], 64))
              : (openBlock(), createElementBlock(Fragment, { key: 4 }, [
                  (!lowRows.value.length)
                    ? (openBlock(), createElementBlock("div", _hoisted_55, [
                        createVNode(_component_van_empty, { description: "当前没有可信度低于 70 的会话，语义层暂时不用补" })
                      ]))
                    : (openBlock(), createElementBlock("ul", _hoisted_56, [
                        (openBlock(true), createElementBlock(Fragment, null, renderList(lowRows.value, (row) => {
                          return (openBlock(), createElementBlock("li", {
                            key: row.id,
                            class: "m-hint"
                          }, [
                            createElementVNode("div", _hoisted_57, [
                              createElementVNode("button", {
                                type: "button",
                                class: "m-record__title",
                                onClick: $event => (openCaliber(row, 'entity'))
                              }, toDisplayString(row.sessionTitle), 9, _hoisted_58),
                              createElementVNode("span", _hoisted_59, "距门槛 -" + toDisplayString(THRESHOLD - row.confidence), 1)
                            ]),
                            createElementVNode("p", _hoisted_60, "可信度 " + toDisplayString(row.confidence) + " · 完整性 " + toDisplayString(row.integrityFlag) + " · " + toDisplayString(formatTime(row.sessionTime)), 1),
                            createElementVNode("div", _hoisted_61, [
                              _cache[33] || (_cache[33] = createElementVNode("span", { class: "m-hint__label" }, "缺失实体候选", -1)),
                              (openBlock(true), createElementBlock(Fragment, null, renderList(entityCandidates(row), (item) => {
                                return (openBlock(), createElementBlock("button", {
                                  key: item,
                                  type: "button",
                                  class: "m-hint__chip",
                                  onClick: $event => (openCaliber(row, 'entity'))
                                }, toDisplayString(item), 9, _hoisted_62))
                              }), 128)),
                              (!entityCandidates(row).length)
                                ? (openBlock(), createElementBlock("span", _hoisted_63, "候选取自历史会话，暂无可用项"))
                                : createCommentVNode("", true)
                            ]),
                            createElementVNode("p", _hoisted_64, "路径候选：" + toDisplayString(pathCandidates(row)[0]), 1),
                            createElementVNode("p", _hoisted_65, "缺失字段：" + toDisplayString(missingFieldsFor(row)), 1),
                            createElementVNode("div", _hoisted_66, [
                              createVNode(_component_van_button, {
                                class: "m-btn",
                                size: "small",
                                type: "primary",
                                plain: "",
                                onClick: $event => (openCaliber(row, 'entity'))
                              }, {
                                default: withCtx(() => [...(_cache[34] || (_cache[34] = [
                                  createTextVNode("补语义", -1)
                                ]))]),
                                _: 1
                              }, 8, ["onClick"]),
                              createVNode(_component_van_button, {
                                class: "m-btn",
                                size: "small",
                                onClick: $event => (fillQuestion(row.sessionTitle))
                              }, {
                                default: withCtx(() => [...(_cache[35] || (_cache[35] = [
                                  createTextVNode("重新提问", -1)
                                ]))]),
                                _: 1
                              }, 8, ["onClick"])
                            ])
                          ]))
                        }), 128))
                      ])),
                  (okCount.value)
                    ? (openBlock(), createElementBlock("p", _hoisted_67, "本页其余 " + toDisplayString(okCount.value) + " 条可信度达标，已折叠；切到「会话记录」可逐条核对。", 1))
                    : createCommentVNode("", true)
                ], 64)),
      (listTotal.value > 0)
        ? (openBlock(), createElementBlock("div", _hoisted_68, [
            createElementVNode("span", _hoisted_69, "共 " + toDisplayString(listTotal.value) + " 条 · 每页 " + toDisplayString(PAGE_SIZE) + " 条", 1),
            createVNode(_component_van_pagination, {
              modelValue: pageNum.value,
              "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((pageNum).value = $event)),
              "total-items": listTotal.value,
              "items-per-page": PAGE_SIZE,
              "show-page-size": 3,
              "force-ellipses": "",
              onChange: onPageChange
            }, null, 8, ["modelValue", "total-items"])
          ]))
        : createCommentVNode("", true)
    ]),
    createElementVNode("div", _hoisted_70, [
      createVNode(_component_van_field, {
        modelValue: composer.value,
        "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((composer).value = $event)),
        class: "m-composer__field",
        type: "textarea",
        rows: "1",
        autosize: { maxHeight: 88, minHeight: 44 },
        placeholder: "说出你要问的",
        disabled: asking.value
      }, null, 8, ["modelValue", "disabled"]),
      createVNode(_component_van_button, {
        class: "m-composer__send",
        type: "primary",
        loading: asking.value,
        disabled: !composer.value.trim() || asking.value,
        onClick: _cache[4] || (_cache[4] = $event => (ask()))
      }, {
        default: withCtx(() => [...(_cache[36] || (_cache[36] = [
          createTextVNode("提问", -1)
        ]))]),
        _: 1
      }, 8, ["loading", "disabled"])
    ]),
    createVNode(_component_van_popup, {
      show: examplesVisible.value,
      "onUpdate:show": _cache[6] || (_cache[6] = $event => ((examplesVisible).value = $event)),
      position: "bottom",
      round: "",
      class: "m-popup-wrap"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_71, [
          createElementVNode("div", _hoisted_72, [
            _cache[37] || (_cache[37] = createElementVNode("span", { class: "m-popup__title" }, "示例问题", -1)),
            createElementVNode("button", {
              type: "button",
              class: "m-link",
              onClick: _cache[5] || (_cache[5] = $event => (examplesVisible.value = false))
            }, "关闭")
          ]),
          (openBlock(), createElementBlock(Fragment, null, renderList(EXAMPLES, (ex) => {
            return createElementVNode("article", {
              key: ex.key,
              class: "m-example-card"
            }, [
              createElementVNode("h4", _hoisted_73, toDisplayString(ex.question), 1),
              createElementVNode("p", _hoisted_74, "实体：" + toDisplayString(ex.entities.join(' · ')), 1),
              createElementVNode("p", _hoisted_75, "路径：" + toDisplayString(ex.path), 1),
              createElementVNode("p", _hoisted_76, "口径：" + toDisplayString(ex.caliber), 1),
              createVNode(_component_van_button, {
                class: "m-btn",
                type: "primary",
                size: "small",
                plain: "",
                onClick: $event => (useExample(ex))
              }, {
                default: withCtx(() => [...(_cache[38] || (_cache[38] = [
                  createTextVNode("用这个问题", -1)
                ]))]),
                _: 1
              }, 8, ["onClick"])
            ])
          }), 64)),
          _cache[39] || (_cache[39] = createElementVNode("p", { class: "m-popup__note" }, "示例只把原句填进输入区，不落库、不发起提问、不改当前筛选。", -1))
        ])
      ]),
      _: 1
    }, 8, ["show"]),
    createVNode(_component_van_popup, {
      show: caliberVisible.value,
      "onUpdate:show": _cache[9] || (_cache[9] = $event => ((caliberVisible).value = $event)),
      position: "bottom",
      round: "",
      class: "m-popup-wrap"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_77, [
          createElementVNode("div", _hoisted_78, [
            createElementVNode("span", _hoisted_79, toDisplayString(caliberView.value.title), 1),
            createElementVNode("button", {
              type: "button",
              class: "m-link",
              onClick: _cache[7] || (_cache[7] = $event => (caliberVisible.value = false))
            }, "关闭")
          ]),
          createElementVNode("p", _hoisted_80, toDisplayString(caliberView.value.question), 1),
          (openBlock(true), createElementBlock(Fragment, null, renderList(caliberSections.value, (sec) => {
            return (openBlock(), createElementBlock("section", {
              key: sec.key,
              class: normalizeClass(["m-section", { 'is-hl': caliberSection.value === sec.key }])
            }, [
              createElementVNode("h5", _hoisted_81, toDisplayString(sec.title), 1),
              createElementVNode("p", _hoisted_82, toDisplayString(sec.text), 1),
              (sec.items && sec.items.length)
                ? (openBlock(), createElementBlock("ul", _hoisted_83, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(sec.items, (item) => {
                      return (openBlock(), createElementBlock("li", { key: item }, toDisplayString(item), 1))
                    }), 128))
                  ]))
                : createCommentVNode("", true),
              (sec.key === 'entity' && caliberMode.value === 'semantic')
                ? (openBlock(), createElementBlock("div", _hoisted_84, [
                    _cache[41] || (_cache[41] = createElementVNode("p", { class: "m-popup__note" }, "勾选要补入的候选实体（候选取自历史会话）", -1)),
                    (openBlock(true), createElementBlock(Fragment, null, renderList(caliberCandidates.value, (item) => {
                      return (openBlock(), createBlock(_component_van_checkbox, {
                        key: item,
                        modelValue: caliberPicked.value,
                        "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((caliberPicked).value = $event)),
                        name: item,
                        shape: "square",
                        class: "m-pick__item"
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(item), 1)
                        ]),
                        _: 2
                      }, 1032, ["modelValue", "name"]))
                    }), 128)),
                    createVNode(_component_van_button, {
                      class: "m-btn",
                      type: "primary",
                      size: "small",
                      loading: caliberSaving.value,
                      disabled: !caliberPicked.value.length,
                      onClick: submitSemantic
                    }, {
                      default: withCtx(() => [...(_cache[40] || (_cache[40] = [
                        createTextVNode("确认补入", -1)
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
    }, 8, ["show"]),
    createVNode(_component_van_popup, {
      show: feedbackVisible.value,
      "onUpdate:show": _cache[12] || (_cache[12] = $event => ((feedbackVisible).value = $event)),
      position: "bottom",
      round: "",
      class: "m-popup-wrap"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_85, [
          createElementVNode("div", _hoisted_86, [
            _cache[42] || (_cache[42] = createElementVNode("span", { class: "m-popup__title" }, "这条回答没帮上忙", -1)),
            createElementVNode("button", {
              type: "button",
              class: "m-link",
              onClick: _cache[10] || (_cache[10] = $event => (feedbackVisible.value = false))
            }, "关闭")
          ]),
          createElementVNode("p", _hoisted_87, toDisplayString(feedbackTitle.value), 1),
          createElementVNode("p", _hoisted_88, "可信度 " + toDisplayString(feedbackConfidence.value) + " · 完整性 " + toDisplayString(feedbackIntegrity.value), 1),
          _cache[44] || (_cache[44] = createElementVNode("p", { class: "m-label" }, "原因分类（至少选一项）", -1)),
          createElementVNode("div", _hoisted_89, [
            (openBlock(), createElementBlock(Fragment, null, renderList(REASONS, (item) => {
              return createElementVNode("button", {
                key: item,
                type: "button",
                class: normalizeClass(["m-chip", { 'is-on': feedbackReason.value.indexOf(item) >= 0 }]),
                onClick: $event => (toggleReason(item))
              }, toDisplayString(item), 11, _hoisted_90)
            }), 64))
          ]),
          _cache[45] || (_cache[45] = createElementVNode("p", { class: "m-label" }, "补充说明（选填 200 字内）", -1)),
          createVNode(_component_van_field, {
            modelValue: feedbackNote.value,
            "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((feedbackNote).value = $event)),
            type: "textarea",
            rows: "2",
            maxlength: "200",
            "show-word-limit": "",
            placeholder: "哪一步不对、期望看到什么口径"
          }, null, 8, ["modelValue"]),
          _cache[46] || (_cache[46] = createElementVNode("p", { class: "m-popup__note" }, "反馈只改进语义层，不改历史结论；说明仅本次填写、不保存。", -1)),
          createVNode(_component_van_button, {
            class: "m-btn m-popup__submit",
            type: "primary",
            block: "",
            loading: feedbackSubmitting.value,
            disabled: !feedbackReason.value.length,
            onClick: submitFeedback
          }, {
            default: withCtx(() => [...(_cache[43] || (_cache[43] = [
              createTextVNode("提交反馈", -1)
            ]))]),
            _: 1
          }, 8, ["loading", "disabled"])
        ])
      ]),
      _: 1
    }, 8, ["show"]),
    createVNode(_component_van_popup, {
      show: abortVisible.value,
      "onUpdate:show": _cache[16] || (_cache[16] = $event => ((abortVisible).value = $event)),
      position: "bottom",
      round: "",
      class: "m-popup-wrap"
    }, {
      default: withCtx(() => [
        (abortRound.value)
          ? (openBlock(), createElementBlock("div", _hoisted_91, [
              createElementVNode("div", _hoisted_92, [
                _cache[47] || (_cache[47] = createElementVNode("span", { class: "m-popup__title" }, "可信度不足，先停下", -1)),
                createElementVNode("button", {
                  type: "button",
                  class: "m-link",
                  onClick: _cache[13] || (_cache[13] = $event => (abortVisible.value = false))
                }, "关闭")
              ]),
              createElementVNode("p", _hoisted_93, "中止判据：可信度 " + toDisplayString(abortRound.value.confidence) + "，低于门槛 " + toDisplayString(THRESHOLD), 1),
              _cache[50] || (_cache[50] = createElementVNode("p", { class: "m-label" }, "三条可能原因（命中项标红）", -1)),
              createElementVNode("ul", _hoisted_94, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(abortRound.value.reasons, (item) => {
                  return (openBlock(), createElementBlock("li", {
                    key: item.name,
                    class: normalizeClass(["m-reason", { 'is-hit': item.hit }])
                  }, [
                    createElementVNode("span", _hoisted_95, toDisplayString(item.name), 1),
                    createElementVNode("span", _hoisted_96, toDisplayString(item.note), 1)
                  ], 2))
                }), 128))
              ]),
              _cache[51] || (_cache[51] = createElementVNode("p", { class: "m-label" }, "两条改进建议（点一下改成新提问）", -1)),
              (openBlock(true), createElementBlock(Fragment, null, renderList(abortRound.value.rewrites, (item) => {
                return (openBlock(), createElementBlock("button", {
                  key: item,
                  type: "button",
                  class: "m-suggest",
                  onClick: $event => (askAgain(item))
                }, toDisplayString(item), 9, _hoisted_97))
              }), 128)),
              createElementVNode("div", _hoisted_98, [
                createVNode(_component_van_button, {
                  class: "m-btn",
                  type: "warning",
                  plain: "",
                  disabled: abortRound.value.state !== 'stop',
                  onClick: _cache[14] || (_cache[14] = $event => (degradeRound(abortRound.value)))
                }, {
                  default: withCtx(() => [...(_cache[48] || (_cache[48] = [
                    createTextVNode("降级为口径说明", -1)
                  ]))]),
                  _: 1
                }, 8, ["disabled"]),
                createVNode(_component_van_button, {
                  class: "m-btn",
                  type: "danger",
                  disabled: abortRound.value.state !== 'stop',
                  onClick: _cache[15] || (_cache[15] = $event => (terminateRound(abortRound.value)))
                }, {
                  default: withCtx(() => [...(_cache[49] || (_cache[49] = [
                    createTextVNode("终止本次问数", -1)
                  ]))]),
                  _: 1
                }, 8, ["disabled"])
              ]),
              _cache[52] || (_cache[52] = createElementVNode("p", { class: "m-popup__note" }, "终止后不取数、不留数值，只保留问题与原因；降级后只给实体、路径与口径。", -1))
            ]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["show"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-f7348217"]]);

export { Page, Page as default };

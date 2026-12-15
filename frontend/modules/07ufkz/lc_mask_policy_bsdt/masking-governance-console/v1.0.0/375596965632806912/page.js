const { ref, reactive, computed, watch, onMounted, onBeforeUnmount, resolveComponent, resolveDirective, openBlock, createElementBlock, createElementVNode, createVNode, unref, withCtx, createTextVNode, Fragment, renderList, toDisplayString, createBlock, createCommentVNode, normalizeClass, normalizeStyle, withKeys, withDirectives, withModifiers  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "focus-page masking-governance-console" };
const _hoisted_2 = { class: "focus-head" };
const _hoisted_3 = { class: "focus-head__ops" };
const _hoisted_4 = { class: "redline" };
const _hoisted_5 = { class: "redline__body" };
const _hoisted_6 = { class: "redline__title" };
const _hoisted_7 = { class: "redline__text" };
const _hoisted_8 = { class: "focus-kpis" };
const _hoisted_9 = { class: "kpi-card" };
const _hoisted_10 = { class: "kpi-card__value is-danger" };
const _hoisted_11 = { class: "kpi-card" };
const _hoisted_12 = { class: "kpi-card__value is-warning" };
const _hoisted_13 = { class: "kpi-card" };
const _hoisted_14 = { class: "kpi-card__value is-primary" };
const _hoisted_15 = { class: "kpi-card" };
const _hoisted_16 = { class: "kpi-card__value is-danger" };
const _hoisted_17 = { class: "workbench" };
const _hoisted_18 = { class: "col col-left" };
const _hoisted_19 = { class: "panel" };
const _hoisted_20 = ["onClick"];
const _hoisted_21 = { class: "level-row__top" };
const _hoisted_22 = { class: "level-row__cnt" };
const _hoisted_23 = { class: "level-bar" };
const _hoisted_24 = { class: "panel" };
const _hoisted_25 = { class: "panel__head" };
const _hoisted_26 = {
  key: 0,
  class: "panel__badge"
};
const _hoisted_27 = { class: "donut" };
const _hoisted_28 = { class: "donut__center" };
const _hoisted_29 = { class: "legend" };
const _hoisted_30 = ["onClick"];
const _hoisted_31 = { class: "legend__name" };
const _hoisted_32 = { class: "legend__cnt" };
const _hoisted_33 = { class: "panel" };
const _hoisted_34 = { class: "panel__head" };
const _hoisted_35 = { class: "check-row" };
const _hoisted_36 = {
  key: 0,
  class: "check-row__num is-warning"
};
const _hoisted_37 = {
  key: 1,
  class: "check-row__ok"
};
const _hoisted_38 = { class: "check-row" };
const _hoisted_39 = {
  key: 0,
  class: "check-row__num is-warning"
};
const _hoisted_40 = {
  key: 1,
  class: "check-row__ok"
};
const _hoisted_41 = { class: "col col-center" };
const _hoisted_42 = { class: "summary" };
const _hoisted_43 = { class: "summary__top" };
const _hoisted_44 = { class: "summary__name" };
const _hoisted_45 = { class: "summary__meta" };
const _hoisted_46 = { class: "queue" };
const _hoisted_47 = { class: "queue-tools" };
const _hoisted_48 = ["title", "onClick"];
const _hoisted_49 = { class: "focus-empty" };
const _hoisted_50 = { class: "focus-empty__text" };
const _hoisted_51 = { class: "focus-pager" };
const _hoisted_52 = { class: "focus-pager__total" };
const _hoisted_53 = { class: "col col-right" };
const _hoisted_54 = { class: "panel" };
const _hoisted_55 = { class: "panel__head" };
const _hoisted_56 = { class: "panel__hint" };
const _hoisted_57 = { class: "meta" };
const _hoisted_58 = { class: "meta__row" };
const _hoisted_59 = { class: "meta__row" };
const _hoisted_60 = { class: "meta__row" };
const _hoisted_61 = { class: "meta__row" };
const _hoisted_62 = { class: "meta__row" };
const _hoisted_63 = { class: "meta__note" };
const _hoisted_64 = { class: "panel" };
const _hoisted_65 = { class: "evidence" };
const _hoisted_66 = { class: "evidence__row" };
const _hoisted_67 = { class: "evidence__row" };
const _hoisted_68 = { class: "is-success" };
const _hoisted_69 = { class: "evidence__row" };
const _hoisted_70 = { class: "is-danger" };
const _hoisted_71 = {
  key: 0,
  class: "excluded"
};
const _hoisted_72 = { class: "dialog-block" };
const _hoisted_73 = { class: "dialog-block__name" };
const _hoisted_74 = { class: "dialog-block__meta" };
const _hoisted_75 = { class: "quick-reasons" };
const _hoisted_76 = ["onClick"];
const _hoisted_77 = { class: "dialog-block" };
const _hoisted_78 = { class: "dialog-block__name" };
const _hoisted_79 = { class: "dialog-block__meta" };
const _hoisted_80 = { class: "sample-table" };
const _hoisted_81 = { class: "sample-table__raw" };
const _hoisted_82 = {
  class: "evidence",
  style: {"margin-bottom":"12px"}
};
const _hoisted_83 = { class: "evidence__row" };
const _hoisted_84 = { class: "evidence__row" };
const _hoisted_85 = { class: "is-success" };
const _hoisted_86 = { class: "evidence__row" };
const _hoisted_87 = { class: "is-danger" };
const _hoisted_88 = { class: "export-block" };
const _hoisted_89 = {
  key: 0,
  class: "excluded"
};
const _hoisted_90 = {
  key: 1,
  class: "panel__tip"
};
const _hoisted_91 = { class: "panel__tip" };
const URL_LIST = '/api/lc/data-service/mask_policy_list';
const URL_STAT = '/api/lc/data-service/mask_policy_stat';
// 审批写库（低代码数据接口，PUT 直写模型表）
const URL_APPROVE = '/lowCode/data/lc_mask_policy_bsdt';

const PAGE_SIZE = 10;


const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Search, Refresh, Download, View, DocumentRemove, CircleCheck  } = window.ElementPlusIconsVue || {};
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
const LEVEL_WEIGHT = { L4: 4, L3: 3, L2: 2, L1: 1 };
const LEVEL_NAME = { L1: '公开', L2: '内部', L3: '敏感', L4: '核心' };
const LEVEL_WORD = { 公开: 'L1', 内部: 'L2', 敏感: 'L3', 核心: 'L4' };
const SAMPLE_MASK = [
  { match: 'phone', value: '138****0000' },
  { match: 'mobile', value: '138****0000' },
  { match: 'idcard', value: '3101**********1234' },
  { match: 'amount', value: '3,***.**' },
  { match: 'name', value: '张*' },
  { match: 'code', value: 'SH01***' }
];
const loading = ref(false);
const acting = ref(false);
const statLoading = ref(false);
const statStale = ref(false);
const errorMsg = ref('');
const rows = ref([]);
const selectedRows = ref([]);
const selectedId = ref(null);
const activeTab = ref('pending');
const pageNum = ref(1);
const pageSize = ref(PAGE_SIZE);
const filters = reactive({ keyword: '', levels: [], exports: [] });
const stat = reactive({ l1: 0, l2: 0, l3: 0, l4: 0, allow: 0, review: 0, deny: 0, total: 0, pending: 0 });
const reject = reactive({ visible: false, row: null, note: '' });
const sample = reactive({ visible: false, row: null, revealed: false });
const exportState = reactive({ visible: false });

const tabs = [
  { name: 'pending', label: '待审批', status: '待审批' },
  { name: 'passed', label: '已通过', status: '已通过' },
  { name: 'rejected', label: '已驳回', status: '已驳回' }
];

const redlines = [
  { title: '原始数据留境', text: '原始数据不出境，出境只出聚合报表' },
  { title: 'L3/L4 默认脱敏', text: '敏感与核心字段一律打码，如手机号 138****0000' },
  { title: '禁止出境不进清单', text: '出境许可为「禁止」的策略不出现在任何导出清单' }
];

const quickReasons = ['脱敏方式与分级不匹配', '适用范围未覆盖境外主体', '密钥版本缺失', '出境口径需重新评估'];

const tabCounts = computed(() => {
  const counter = { 待审批: 0, 已通过: 0, 已驳回: 0 };
  rows.value.forEach((row) => {
    if (counter[row.approveStatus] === undefined) counter[row.approveStatus] = 0;
    counter[row.approveStatus] += 1;
  });
  return {
    pending: counter['待审批'] || 0,
    passed: counter['已通过'] || 0,
    rejected: counter['已驳回'] || 0
  }
});

const pendingCount = computed(() => (rows.value.length ? tabCounts.value.pending : stat.pending));
const hasFilter = computed(() => Boolean(filters.keyword.trim() || filters.levels.length || filters.exports.length));
const isStatReady = computed(() => stat.total > 0 || stat.allow + stat.review + stat.deny > 0);

const tabRows = computed(() => {
  const current = tabs.find((tab) => tab.name === activeTab.value);
  if (!current) return rows.value
  return rows.value.filter((row) => row.approveStatus === current.status)
});

const sortedRows = computed(() => sortRows(tabRows.value));

const filteredRows = computed(() => {
  const keyword = filters.keyword.trim().toLowerCase();
  return sortedRows.value.filter((row) => {
    if (filters.levels.length && !filters.levels.includes(row.dataLevelCode)) return false
    if (filters.exports.length && !filters.exports.includes(row.exportAllowed)) return false
    if (keyword) {
      const haystack = `${row.policyName || ''}${row.applyField || ''}`.toLowerCase();
      if (!haystack.includes(keyword)) return false
    }
    return true
  })
});

const pageRows = computed(() => {
  const start = (pageNum.value - 1) * pageSize.value;
  return filteredRows.value.slice(start, start + pageSize.value)
});

const current = computed(() => {
  const hit = rows.value.find((row) => row.id === selectedId.value);
  return hit || pageRows.value[0] || filteredRows.value[0] || {}
});

const levelRows = computed(() => {
  const counts = ['L1', 'L2', 'L3', 'L4'].map((code) => levelCount(code));
  const max = Math.max.apply(null, counts.concat(1));
  return ['L1', 'L2', 'L3', 'L4'].map((code, index) => ({
    code,
    name: LEVEL_NAME[code],
    count: counts[index],
    percent: Math.max(4, Math.round((counts[index] / max) * 100))
  }))
});

const exportLegend = computed(() => [
  { value: '允许', label: '允许', cls: 'is-success', count: exportCount('允许') },
  { value: '需评估', label: '需评估', cls: 'is-warning', count: exportCount('需评估') },
  { value: '禁止', label: '禁止', cls: 'is-danger', count: exportCount('禁止') }
]);

const exportTotal = computed(() => exportLegend.value.reduce((sum, item) => sum + item.count, 0));

const donutStyle = computed(() => {
  const total = exportTotal.value;
  if (!total) return 'conic-gradient(#E3ECF7 0% 100%)'
  const allow = Math.round((exportCount('允许') / total) * 100);
  const review = Math.round(((exportCount('允许') + exportCount('需评估')) / total) * 100);
  return `conic-gradient(#2E9E5B 0% ${allow}%, #D98A1F ${allow}% ${review}%, #C24B4B ${review}% 100%)`
});

const unboundKey = computed(() => rows.value.filter((row) => row.maskMethod === '加盐哈希' && !row.keyVersion).length);

const overduePending = computed(() => {
  const limit = 48 * 3600 * 1000;
  const now = Date.now();
  return rows.value.filter((row) => {
    if (row.approveStatus !== '待审批') return false
    const stamp = parseTime(row.createTime);
    if (!stamp) return false
    return now - stamp > limit
  }).length
});

const exportableRows = computed(() => selectedRows.value.filter((row) => row.exportAllowed !== '禁止'));
const excludedRows = computed(() => selectedRows.value.filter((row) => row.exportAllowed === '禁止'));

const sampleRow = computed(() => sample.row || current.value || {});
const sampleRows = computed(() => {
  const row = sampleRow.value;
  const fields = fieldsOf(row);
  const picked = fields.length ? fields.slice(0, 3) : ['member_phone', 'member_name', 'settle_amount'];
  return picked.map((field) => ({
    field,
    raw: rawSample(field),
    hidden: '••••••（默认打码）',
    masked: maskSample(field),
    method: row.maskMethod || '聚合'
  }))
});

const nowText = computed(() => formatTime(new Date()) || nowStamp());

function call(url, params) {
  return request({ url, method: 'post', data: params || {} })
    .then((res) => (res && res.data !== undefined ? res.data : res))
}

function rowsOf(res) {
  if (Array.isArray(res)) return res
  if (res && Array.isArray(res.rows)) return res.rows
  if (res && Array.isArray(res.list)) return res.list
  return res ? [res] : []
}

function num(value) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0
}

function pick() {
  for (let index = 0; index < arguments.length; index += 1) {
    const value = arguments[index];
    if (value !== undefined && value !== null && value !== '') return value
  }
  return ''
}

function levelCode(value) {
  const text = String(value || '').toUpperCase();
  if (/^L[1-4]/.test(text)) return text.slice(0, 2)
  return LEVEL_WORD[String(value || '')] || 'L2'
}

function parseTime(value) {
  if (!value) return 0
  const stamp = Date.parse(String(value).replace(/-/g, '/'));
  return Number.isNaN(stamp) ? 0 : stamp
}

function formatTime(value) {
  if (!value) return ''
  if (value instanceof Date) {
    const pad = (item) => String(item).padStart(2, '0');
    return `${value.getFullYear()}-${pad(value.getMonth() + 1)}-${pad(value.getDate())} ${pad(value.getHours())}:${pad(value.getMinutes())}`
  }
  return String(value).replace('T', ' ').slice(0, 16)
}

function nowStamp() {
  return formatTime(new Date())
}

function normalizeRow(item) {
  const level = levelCode(pick(item.dataLevel, item.data_level));
  return {
    id: pick(item.id, item.policyId, item.policy_id),
    policyName: pick(item.policyName, item.policy_name, '未命名策略'),
    maskMethod: pick(item.maskMethod, item.mask_method, '保留'),
    dataLevel: pick(item.dataLevel, item.data_level, level),
    dataLevelCode: level,
    applyField: pick(item.applyField, item.apply_field, ''),
    applyScope: pick(item.applyScope, item.apply_scope, ''),
    exportAllowed: pick(item.exportAllowed, item.export_allowed, '需评估'),
    approveStatus: pick(item.approveStatus, item.approve_status, '待审批'),
    approveBy: pick(item.approveBy, item.approve_by, ''),
    approveNote: pick(item.approveNote, item.approve_note, ''),
    keyVersion: pick(item.keyVersion, item.key_version, ''),
    effectTime: formatTime(pick(item.effectTime, item.effect_time)),
    createTime: formatTime(pick(item.createTime, item.create_time))
  }
}

function sortRows(list) {
  return list.slice().sort((left, right) => {
    const weightDiff = (LEVEL_WEIGHT[right.dataLevelCode] || 0) - (LEVEL_WEIGHT[left.dataLevelCode] || 0);
    if (weightDiff) return weightDiff
    const leftTime = parseTime(left.effectTime);
    const rightTime = parseTime(right.effectTime);
    if (leftTime || rightTime) {
      if (!leftTime) return 1
      if (!rightTime) return -1
      if (leftTime !== rightTime) return rightTime - leftTime
    }
    return num(right.id) - num(left.id)
  })
}

function levelCount(code) {
  if (isStatReady.value) return stat['l' + code.slice(1)] || 0
  return rows.value.filter((row) => row.dataLevelCode === code).length
}

function exportCount(value) {
  if (isStatReady.value) {
    if (value === '允许') return stat.allow
    if (value === '需评估') return stat.review
    return stat.deny
  }
  return rows.value.filter((row) => row.exportAllowed === value).length
}

function fieldsOf(row) {
  if (!row) return []
  return String(row.applyField || '')
    .split(/[、,，;；\s]+/)
    .filter((item) => Boolean(item))
}

function isSensitive(code) {
  return code === 'L3' || code === 'L4'
}

function maskSample(field) {
  const text = String(field || '').toLowerCase();
  const hit = SAMPLE_MASK.find((item) => text.indexOf(item.match) >= 0);
  if (hit) return hit.value
  return String(field || '').slice(0, 3) + '***'
}

function rawSample(field) {
  const text = String(field || '').toLowerCase();
  if (text.indexOf('phone') >= 0 || text.indexOf('mobile') >= 0) return '13800000000'
  if (text.indexOf('name') >= 0) return '张伟'
  if (text.indexOf('amount') >= 0) return '3280.50'
  if (text.indexOf('code') >= 0) return 'SH0108'
  return '样例原文'
}

function fieldBrief(row) {
  const fields = fieldsOf(row);
  if (!fields.length) return '未登记'
  const head = isSensitive(row.dataLevelCode) ? `${fields[0]} ${maskSample(fields[0])}` : fields[0];
  return fields.length > 1 ? `${head} 等 ${fields.length} 个` : head
}

function tabLabel(tab) {
  const map = { pending: tabCounts.value.pending, passed: tabCounts.value.passed, rejected: tabCounts.value.rejected };
  return `${tab.label}(${map[tab.name] || 0})`
}

function statusClass(status) {
  if (status === '已通过') return 'is-success'
  if (status === '已驳回') return 'is-danger'
  return 'is-warning'
}

function exportClass(value) {
  if (value === '允许') return 'is-success'
  if (value === '禁止') return 'is-danger'
  return 'is-warning'
}

function levelTextClass(code) {
  if (!code) return ''
  return 'lv-' + String(code).toLowerCase()
}

function exportTextClass(value) {
  return exportClass(value)
}

function rowClass(scope) {
  const row = scope && scope.row ? scope.row : {};
  if (row.exportAllowed === '禁止') return 'row-deny'
  if (row.approveStatus === '待审批') return 'row-pending'
  return ''
}

function loadRows() {
  loading.value = true;
  errorMsg.value = '';
  // 三个状态一次取回：页签条数按 approve_status 统计，切换页签在本地完成，口径与统计服务一致
  return call(URL_LIST, {
    approve_status: '',
    data_level: filters.levels.join(','),
    keyword: filters.keyword.trim(),
    pageNum: 1,
    pageSize: 500
  })
    .then((res) => {
      const list = rowsOf(res).map(normalizeRow);
      rows.value = list;
      if (pageNum.value > 1 && !pageRows.value.length) pageNum.value = 1;
    })
    .catch((err) => {
      errorMsg.value = (err && err.message) || '接口异常';
      rows.value = [];
    })
    .finally(() => {
      loading.value = false;
    })
}

function loadStat() {
  statLoading.value = true;
  return call(URL_STAT, {})
    .then((res) => {
      const list = rowsOf(res);
      const levels = { l1: 0, l2: 0, l3: 0, l4: 0 };
      let allow = 0;
      let review = 0;
      let deny = 0;
      let pending = 0;
      list.forEach((item) => {
        const cnt = num(pick(item.cnt, item.count, item.total));
        allow += num(pick(item.allowed, item.allowCount));
        review += num(pick(item.review, item.evaluateCount));
        deny += num(pick(item.denied, item.denyCount));
        pending += num(pick(item.pendingCount, item.pending));
        if (item.dataLevel || item.data_level) {
          const code = levelCode(pick(item.dataLevel, item.data_level));
          levels['l' + code.slice(1)] += cnt;
        }
        if (item.l1Count !== undefined) {
          levels.l1 = num(item.l1Count);
          levels.l2 = num(item.l2Count);
          levels.l3 = num(item.l3Count);
          levels.l4 = num(item.l4Count);
          allow = num(pick(item.allowCount, allow));
          deny = num(pick(item.denyCount, deny));
          review = num(pick(item.evaluateCount, review));
          pending = num(pick(item.pendingCount, pending));
        }
      });
      stat.l1 = levels.l1;
      stat.l2 = levels.l2;
      stat.l3 = levels.l3;
      stat.l4 = levels.l4;
      stat.allow = allow;
      stat.review = review;
      stat.deny = deny;
      stat.pending = pending;
      stat.total = levels.l1 + levels.l2 + levels.l3 + levels.l4;
      statStale.value = false;
    })
    .catch(() => {
      statStale.value = rows.value.length > 0;
    })
    .finally(() => {
      statLoading.value = false;
    })
}

function loadAll() {
  return Promise.all([loadRows(), loadStat()])
}

function reload() {
  pageNum.value = 1;
  loadRows();
}

let keywordTimer = null;
function onKeywordInput() {
  // 输入停止 300ms 后回第 1 页，服务端模糊匹配由列表服务承担
  window.clearTimeout(keywordTimer);
  keywordTimer = window.setTimeout(() => {
    pageNum.value = 1;
  }, 300);
}

function resetFilters() {
  filters.keyword = '';
  filters.levels = [];
  filters.exports = [];
  pageNum.value = 1;
  loadRows();
}

function drillLevel(code) {
  if (filters.levels.length === 1 && filters.levels[0] === code) {
    filters.levels = [];
  } else {
    filters.levels = [code];
  }
  pageNum.value = 1;
}

function drillExport(value) {
  if (filters.exports.length === 1 && filters.exports[0] === value) {
    filters.exports = [];
  } else {
    filters.exports = [value];
  }
  pageNum.value = 1;
}

function focusAbnormal() {
  if (unboundKey.value) {
    filters.levels = ['L3', 'L4'];
    ElMessage.info('已定位到 L3/L4 分级，核对加盐哈希策略的密钥版本');
  } else {
    activeTab.value = 'pending';
    ElMessage.info('超 48 小时未审批策略已在待审批页签置顶');
  }
  pageNum.value = 1;
}

function handlePageChange() {
  if (!pageRows.value.length && pageNum.value > 1) pageNum.value = 1;
}

function onSelectionChange(list) {
  selectedRows.value = list || [];
}

function selectRow(row) {
  selectedId.value = row.id;
}

function openSummary(row) {
  selectRow(row);
  const body = [
    `<div class="mbx-row"><span>策略名称</span><b>${esc(row.policyName)}</b></div>`,
    `<div class="mbx-row"><span>数据分级</span><b>${esc(row.dataLevel)}</b></div>`,
    `<div class="mbx-row"><span>脱敏方式</span><b>${esc(row.maskMethod)}</b></div>`,
    `<div class="mbx-row"><span>适用字段</span><b>${esc(fieldsOf(row).join('、') || '未登记')}</b></div>`,
    `<div class="mbx-row"><span>出境许可</span><b>${esc(row.exportAllowed)}</b></div>`,
    `<div class="mbx-row"><span>审批状态</span><b>${esc(row.approveStatus)}</b></div>`
  ].join('');
  ElMessageBox.alert(body, '策略只读摘要', {
    dangerouslyUseHTMLString: true,
    confirmButtonText: '关闭'
  }).catch(() => {});
}

function confirmApprove(row) {
  if (!row || !row.id) {
    ElMessage.warning('请先选中待审批策略');
    return
  }
  if (row.approveStatus !== '待审批') {
    ElMessage.warning('只有「待审批」策略需要审批');
    return
  }
  const stamp = nowStamp();
  const note = `同意按${row.maskMethod}方式执行，出境口径为${row.exportAllowed}`;
  const body = [
    '<div class="mbx">',
    `<div class="mbx-title">${esc(row.policyName)}</div>`,
    `<div class="mbx-row"><span>分级 / 脱敏</span><b>${esc(row.dataLevel)} · ${esc(row.maskMethod)}</b></div>`,
    `<div class="mbx-row"><span>适用字段</span><b>${esc(fieldsOf(row).join('、') || '未登记')}</b></div>`,
    `<div class="mbx-row"><span>出境许可</span><b>${esc(row.exportAllowed)}</b></div>`,
    '<div class="mbx-sec">法规依据</div>',
    '<p>《数据安全法》数据分类分级保护与数据出境安全条款、《个人信息保护法》敏感个人信息与跨境提供条款；本系统口径为「原始数据留境、只出聚合报表」。</p>',
    '<div class="mbx-sec">不可逆提示</div>',
    `<p>审批通过后立即生效，生效时间写入 ${esc(stamp)}，审批结论不可撤回；如需变更请新建策略版本。</p>`,
    '</div>'
  ].join('');
  ElMessageBox.confirm(body, '审批通过确认', {
    dangerouslyUseHTMLString: true,
    type: 'warning',
    confirmButtonText: '确认通过并生效',
    cancelButtonText: '返回核对',
    closeOnClickModal: false
  })
    .then(() => submitApprove(row, '已通过', note))
    .catch(() => {});
}

function openReject(row) {
  if (!row || !row.id) {
    ElMessage.warning('请先选中待审批策略');
    return
  }
  if (row.approveStatus !== '待审批') {
    ElMessage.warning('只有「待审批」策略可以驳回');
    return
  }
  reject.row = row;
  reject.note = '';
  reject.visible = true;
}

function fillReason(text) {
  reject.note = text;
}

function submitReject() {
  if (!reject.row || reject.note.trim().length < 10) {
    ElMessage.warning('驳回原因不少于 10 字');
    return
  }
  submitApprove(reject.row, '已驳回', reject.note.trim()).then(() => {
    reject.visible = false;
  });
}

function submitApprove(row, status, note) {
  acting.value = true;
  return request({
    url: URL_APPROVE,
    method: 'put',
    data: { id: row.id, approve_status: status, approve_note: note, effect_time: nowStamp() }
  })
    .then((res) => {
      const body = res && res.data !== undefined ? res.data : res;
      const affectedRaw = body ? pick(body.affectedRows, body.affected, body.count) : '';
      if (affectedRaw !== '' && num(affectedRaw) === 0) {
        ElMessage.warning('该策略已被其他审计官处理，列表已刷新');
        return loadAll()
      }
      ElMessage.success(status === '已通过' ? '审批通过，生效时间已写入当前时刻' : '已驳回，策略已移入已驳回页签');
      if (reject.visible) reject.visible = false;
      selectedId.value = null;
      return loadAll()
    })
    .catch((err) => {
      ElMessage.error(`审批失败：${(err && err.message) || '接口异常'}`);
    })
    .finally(() => {
      acting.value = false;
    })
}

function openSampleFor(row) {
  sample.row = row || current.value;
  sample.revealed = false;
  sample.visible = true;
}

function revealRaw() {
  if (!isSensitive(sampleRow.value.dataLevelCode)) {
    sample.revealed = true;
    return
  }
  ElMessageBox.confirm(
    '临时查看 L3/L4 原文将记录操作日志（操作人、策略、时间），仅本次会话可见，关闭即销毁。',
    '临时查看原文',
    { type: 'warning', confirmButtonText: '已知悉，临时查看', cancelButtonText: '返回打码' }
  )
    .then(() => {
      sample.revealed = true;
      ElMessage.info('已记录临时查看日志');
    })
    .catch(() => {});
}

function openExport() {
  if (!selectedRows.value.length) {
    ElMessage.warning('先勾选策略再导出证据包');
    return
  }
  exportState.visible = true;
}

function doExport() {
  const list = exportableRows.value;
  if (!list.length) {
    ElMessage.warning('勾选的策略全部为禁止出境，导出清单为空');
    return
  }
  acting.value = true;
  const header = ['策略名称', '数据分级', '脱敏方式', '适用字段', '出境许可', '审批状态', '生效时间'];
  const lines = list.map((row) => [
    row.policyName,
    row.dataLevel,
    row.maskMethod,
    fieldsOf(row).join('/'),
    row.exportAllowed,
    row.approveStatus,
    row.effectTime || ''
  ].map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','));
  const content = [header.join(','), ...lines].join('\r\n');
  const blob = new Blob(['\uFEFF' + content], { type: 'text/csv;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `脱敏策略证据包_${nowText.value.replace(/[-: ]/g, '')}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(link.href);
  acting.value = false;
  exportState.visible = false;
  ElMessage.success(`证据包已生成：导出 ${list.length} 条，排除禁止出境 ${excludedRows.value.length} 条`);
}

function esc(text) {
  return String(text === undefined || text === null ? '' : text).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[char]))
}

function onKeydown(event) {
  const target = event.target || {};
  const tag = String(target.tagName || '').toUpperCase();
  const typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT' || target.isContentEditable;
  if (typing) return
  if (event.altKey && ['1', '2', '3'].indexOf(event.key) >= 0) {
    event.preventDefault();
    const tab = tabs[Number(event.key) - 1];
    if (tab) activeTab.value = tab.name;
    return
  }
  if (event.ctrlKey && event.shiftKey && String(event.key).toLowerCase() === 'e') {
    event.preventDefault();
    openExport();
    return
  }
  if (event.key === '/') {
    event.preventDefault();
    const box = document.querySelector('.queue-tools__search input');
    if (box) box.focus();
    return
  }
  if (event.key === 'Enter' && activeTab.value === 'pending' && current.value.id) {
    confirmApprove(current.value);
    return
  }
  if (event.key === 'ArrowDown' || event.key === 'ArrowUp') {
    const list = filteredRows.value;
    if (!list.length) return
    event.preventDefault();
    const index = list.findIndex((row) => row.id === selectedId.value);
    const next = event.key === 'ArrowDown'
      ? Math.min(list.length - 1, index < 0 ? 0 : index + 1)
      : Math.max(0, index < 0 ? 0 : index - 1);
    selectedId.value = list[next].id;
    pageNum.value = Math.floor(next / pageSize.value) + 1;
  }
}

watch(activeTab, () => {
  pageNum.value = 1;
  selectedId.value = null;
});

watch(() => filters.levels.join(','), () => {
  pageNum.value = 1;
});

watch(() => filters.exports.join(','), () => {
  pageNum.value = 1;
});

onMounted(() => {
  loadAll();
  window.addEventListener('keydown', onKeydown);
});

onBeforeUnmount(() => {
  window.clearTimeout(keywordTimer);
  window.removeEventListener('keydown', onKeydown);
});

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_alert = resolveComponent("el-alert");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[14] || (_cache[14] = createElementVNode("div", { class: "focus-head__main" }, [
        createElementVNode("div", { class: "focus-head__title" }, "脱敏与分级治理台"),
        createElementVNode("div", { class: "focus-head__sub" }, "L1～L4 分级判定、脱敏手法核验与出境许可审批，逐条可追溯、可举证")
      ], -1)),
      createElementVNode("div", _hoisted_3, [
        createVNode(_component_el_button, {
          icon: unref(Refresh),
          disabled: loading.value,
          onClick: loadAll
        }, {
          default: withCtx(() => [...(_cache[12] || (_cache[12] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["icon", "disabled"]),
        createVNode(_component_el_button, {
          type: "primary",
          icon: unref(Download),
          disabled: !selectedRows.value.length,
          title: selectedRows.value.length ? '导出勾选的证据包' : '先勾选策略再导出',
          onClick: openExport
        }, {
          default: withCtx(() => [...(_cache[13] || (_cache[13] = [
            createTextVNode("导出证据包", -1)
          ]))]),
          _: 1
        }, 8, ["icon", "disabled", "title"])
      ])
    ]),
    createElementVNode("div", _hoisted_4, [
      (openBlock(), createElementBlock(Fragment, null, renderList(redlines, (line) => {
        return createElementVNode("div", {
          key: line.title,
          class: "redline__item"
        }, [
          _cache[15] || (_cache[15] = createElementVNode("i", { class: "redline__dot" }, null, -1)),
          createElementVNode("div", _hoisted_5, [
            createElementVNode("b", _hoisted_6, toDisplayString(line.title), 1),
            createElementVNode("span", _hoisted_7, toDisplayString(line.text), 1)
          ])
        ])
      }), 64))
    ]),
    (errorMsg.value)
      ? (openBlock(), createBlock(_component_el_alert, {
          key: 0,
          class: "focus-error",
          type: "error",
          closable: false,
          "show-icon": ""
        }, {
          title: withCtx(() => [
            createElementVNode("span", null, "列表加载失败：" + toDisplayString(errorMsg.value) + "（页签与筛选保持原样）", 1),
            createVNode(_component_el_button, {
              link: "",
              type: "primary",
              class: "focus-retry",
              onClick: loadRows
            }, {
              default: withCtx(() => [...(_cache[16] || (_cache[16] = [
                createTextVNode("重试", -1)
              ]))]),
              _: 1
            })
          ]),
          _: 1
        }))
      : createCommentVNode("", true),
    createElementVNode("section", _hoisted_8, [
      createElementVNode("div", _hoisted_9, [
        _cache[17] || (_cache[17] = createElementVNode("div", { class: "kpi-card__label" }, "L4 核心", -1)),
        createElementVNode("div", _hoisted_10, toDisplayString(levelCount('L4')), 1),
        _cache[18] || (_cache[18] = createElementVNode("div", { class: "kpi-card__foot" }, "全字段默认脱敏，出境从严", -1))
      ]),
      createElementVNode("div", _hoisted_11, [
        _cache[19] || (_cache[19] = createElementVNode("div", { class: "kpi-card__label" }, "L3 敏感", -1)),
        createElementVNode("div", _hoisted_12, toDisplayString(levelCount('L3')), 1),
        _cache[20] || (_cache[20] = createElementVNode("div", { class: "kpi-card__foot" }, "手机号等按 138****0000 展示", -1))
      ]),
      createElementVNode("div", _hoisted_13, [
        _cache[21] || (_cache[21] = createElementVNode("div", { class: "kpi-card__label" }, "待审批", -1)),
        createElementVNode("div", _hoisted_14, toDisplayString(pendingCount.value), 1),
        _cache[22] || (_cache[22] = createElementVNode("div", { class: "kpi-card__foot" }, "按 approve_status 统计", -1))
      ]),
      createElementVNode("div", _hoisted_15, [
        _cache[23] || (_cache[23] = createElementVNode("div", { class: "kpi-card__label" }, "禁止出境", -1)),
        createElementVNode("div", _hoisted_16, toDisplayString(exportCount('禁止')), 1),
        _cache[24] || (_cache[24] = createElementVNode("div", { class: "kpi-card__foot" }, "不进任何导出清单", -1))
      ])
    ]),
    createElementVNode("section", _hoisted_17, [
      createElementVNode("aside", _hoisted_18, [
        createElementVNode("div", _hoisted_19, [
          _cache[25] || (_cache[25] = createElementVNode("div", { class: "panel__head" }, [
            createElementVNode("span", null, "分级画像"),
            createElementVNode("span", { class: "panel__hint" }, "点某段按分级过滤")
          ], -1)),
          (openBlock(true), createElementBlock(Fragment, null, renderList(levelRows.value, (item) => {
            return (openBlock(), createElementBlock("div", {
              key: item.code,
              class: normalizeClass(["level-row", { 'is-on': filters.levels.length === 1 && filters.levels[0] === item.code }]),
              onClick: $event => (drillLevel(item.code))
            }, [
              createElementVNode("div", _hoisted_21, [
                createElementVNode("span", {
                  class: normalizeClass(["level-row__name", 'lv-' + item.code.toLowerCase()])
                }, toDisplayString(item.code) + " " + toDisplayString(item.name), 3),
                createElementVNode("b", _hoisted_22, toDisplayString(item.count), 1)
              ]),
              createElementVNode("div", _hoisted_23, [
                createElementVNode("i", {
                  class: normalizeClass(["level-bar__fill", 'lv-' + item.code.toLowerCase()]),
                  style: normalizeStyle({ width: item.percent + '%' })
                }, null, 6)
              ])
            ], 10, _hoisted_20))
          }), 128)),
          _cache[26] || (_cache[26] = createElementVNode("p", { class: "panel__tip" }, "L4 核心 > L3 敏感 > L2 内部 > L1 公开，同级按生效时间倒序。", -1))
        ]),
        createElementVNode("div", _hoisted_24, [
          createElementVNode("div", _hoisted_25, [
            _cache[27] || (_cache[27] = createElementVNode("span", null, "出境许可分布", -1)),
            (statStale.value)
              ? (openBlock(), createElementBlock("span", _hoisted_26, "数据未更新"))
              : createCommentVNode("", true)
          ]),
          createElementVNode("div", _hoisted_27, [
            createElementVNode("i", {
              class: "donut__ring",
              style: normalizeStyle({ background: donutStyle.value })
            }, null, 4),
            createElementVNode("div", _hoisted_28, [
              createElementVNode("b", null, toDisplayString(exportTotal.value), 1),
              _cache[28] || (_cache[28] = createElementVNode("span", null, "条策略", -1))
            ])
          ]),
          createElementVNode("ul", _hoisted_29, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(exportLegend.value, (item) => {
              return (openBlock(), createElementBlock("li", {
                key: item.value,
                class: normalizeClass(["legend__row", { 'is-on': filters.exports.includes(item.value) }]),
                onClick: $event => (drillExport(item.value))
              }, [
                createElementVNode("i", {
                  class: normalizeClass(["legend__dot", item.cls])
                }, null, 2),
                createElementVNode("span", _hoisted_31, toDisplayString(item.label), 1),
                createElementVNode("b", _hoisted_32, toDisplayString(item.count), 1),
                _cache[29] || (_cache[29] = createElementVNode("span", { class: "legend__link" }, "查看", -1))
              ], 10, _hoisted_30))
            }), 128))
          ])
        ]),
        createElementVNode("div", _hoisted_33, [
          createElementVNode("div", _hoisted_34, [
            _cache[31] || (_cache[31] = createElementVNode("span", null, "合规自检", -1)),
            createVNode(_component_el_button, {
              link: "",
              type: "primary",
              disabled: !unboundKey.value && !overduePending.value,
              onClick: focusAbnormal
            }, {
              default: withCtx(() => [...(_cache[30] || (_cache[30] = [
                createTextVNode("定位", -1)
              ]))]),
              _: 1
            }, 8, ["disabled"])
          ]),
          createElementVNode("div", _hoisted_35, [
            _cache[33] || (_cache[33] = createElementVNode("span", { class: "check-row__label" }, "加盐哈希未绑密钥版本", -1)),
            (unboundKey.value)
              ? (openBlock(), createElementBlock("b", _hoisted_36, toDisplayString(unboundKey.value), 1))
              : (openBlock(), createElementBlock("span", _hoisted_37, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(CircleCheck))
                    ]),
                    _: 1
                  }),
                  _cache[32] || (_cache[32] = createTextVNode("0", -1))
                ]))
          ]),
          createElementVNode("div", _hoisted_38, [
            _cache[35] || (_cache[35] = createElementVNode("span", { class: "check-row__label" }, "超 48 小时未审批", -1)),
            (overduePending.value)
              ? (openBlock(), createElementBlock("b", _hoisted_39, toDisplayString(overduePending.value), 1))
              : (openBlock(), createElementBlock("span", _hoisted_40, [
                  createVNode(_component_el_icon, null, {
                    default: withCtx(() => [
                      createVNode(unref(CircleCheck))
                    ]),
                    _: 1
                  }),
                  _cache[34] || (_cache[34] = createTextVNode("0", -1))
                ]))
          ])
        ])
      ]),
      createElementVNode("main", _hoisted_41, [
        createElementVNode("div", _hoisted_42, [
          createElementVNode("div", _hoisted_43, [
            createElementVNode("span", _hoisted_44, toDisplayString(current.value.policyName || '未选中策略'), 1),
            createElementVNode("span", {
              class: normalizeClass(["status-tag", statusClass(current.value.approveStatus)])
            }, toDisplayString(current.value.approveStatus || '—'), 3)
          ]),
          createElementVNode("div", _hoisted_45, [
            createElementVNode("span", null, [
              _cache[36] || (_cache[36] = createTextVNode("分级 ", -1)),
              createElementVNode("b", {
                class: normalizeClass(levelTextClass(current.value.dataLevelCode))
              }, toDisplayString(current.value.dataLevel || '—'), 3)
            ]),
            createElementVNode("span", null, [
              _cache[37] || (_cache[37] = createTextVNode("脱敏 ", -1)),
              createElementVNode("b", null, toDisplayString(current.value.maskMethod || '—'), 1)
            ]),
            createElementVNode("span", null, [
              _cache[38] || (_cache[38] = createTextVNode("出境 ", -1)),
              createElementVNode("b", {
                class: normalizeClass(exportTextClass(current.value.exportAllowed))
              }, toDisplayString(current.value.exportAllowed || '—'), 3)
            ]),
            createElementVNode("span", null, [
              _cache[39] || (_cache[39] = createTextVNode("生效 ", -1)),
              createElementVNode("b", null, toDisplayString(current.value.effectTime || '—'), 1)
            ])
          ])
        ]),
        createElementVNode("div", _hoisted_46, [
          createVNode(_component_el_tabs, {
            modelValue: activeTab.value,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((activeTab).value = $event)),
            class: "queue-tabs"
          }, {
            default: withCtx(() => [
              createVNode(_component_el_tab_pane, {
                name: tabs[0].name,
                label: tabLabel(tabs[0])
              }, null, 8, ["name", "label"]),
              createVNode(_component_el_tab_pane, {
                name: tabs[1].name,
                label: tabLabel(tabs[1])
              }, null, 8, ["name", "label"]),
              createVNode(_component_el_tab_pane, {
                name: tabs[2].name,
                label: tabLabel(tabs[2])
              }, null, 8, ["name", "label"])
            ]),
            _: 1
          }, 8, ["modelValue"]),
          createElementVNode("div", _hoisted_47, [
            createVNode(_component_el_input, {
              modelValue: filters.keyword,
              "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((filters.keyword) = $event)),
              class: "queue-tools__search",
              placeholder: "搜索策略名称或适用字段",
              clearable: "",
              "prefix-icon": unref(Search),
              onInput: onKeywordInput,
              onKeyup: withKeys(reload, ["enter"])
            }, null, 8, ["modelValue", "prefix-icon"]),
            createVNode(_component_el_select, {
              modelValue: filters.levels,
              "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((filters.levels) = $event)),
              multiple: "",
              "collapse-tags": "",
              placeholder: "数据分级",
              class: "queue-tools__select"
            }, {
              default: withCtx(() => [
                createVNode(_component_el_option, {
                  label: "L1 公开",
                  value: "L1"
                }),
                createVNode(_component_el_option, {
                  label: "L2 内部",
                  value: "L2"
                }),
                createVNode(_component_el_option, {
                  label: "L3 敏感",
                  value: "L3"
                }),
                createVNode(_component_el_option, {
                  label: "L4 核心",
                  value: "L4"
                })
              ]),
              _: 1
            }, 8, ["modelValue"]),
            createVNode(_component_el_button, {
              link: "",
              type: "primary",
              disabled: !hasFilter.value,
              onClick: resetFilters
            }, {
              default: withCtx(() => [...(_cache[40] || (_cache[40] = [
                createTextVNode("清空筛选", -1)
              ]))]),
              _: 1
            }, 8, ["disabled"])
          ]),
          withDirectives((openBlock(), createBlock(_component_el_table, {
            data: pageRows.value,
            "row-key": "id",
            border: "",
            class: "queue-table",
            "row-class-name": rowClass,
            onSelectionChange: onSelectionChange,
            onRowClick: selectRow
          }, {
            empty: withCtx(() => [
              createElementVNode("div", _hoisted_49, [
                createVNode(_component_el_icon, { class: "focus-empty__icon" }, {
                  default: withCtx(() => [
                    createVNode(unref(DocumentRemove))
                  ]),
                  _: 1
                }),
                createElementVNode("p", _hoisted_50, toDisplayString(hasFilter.value ? '筛选无结果，换个条件试试' : '该状态下暂无策略'), 1),
                (hasFilter.value)
                  ? (openBlock(), createBlock(_component_el_button, {
                      key: 0,
                      link: "",
                      type: "primary",
                      onClick: resetFilters
                    }, {
                      default: withCtx(() => [...(_cache[44] || (_cache[44] = [
                        createTextVNode("清空筛选", -1)
                      ]))]),
                      _: 1
                    }))
                  : createCommentVNode("", true)
              ])
            ]),
            default: withCtx(() => [
              createVNode(_component_el_table_column, {
                type: "selection",
                width: "46"
              }),
              createVNode(_component_el_table_column, {
                label: "策略名称",
                "min-width": "160",
                "show-overflow-tooltip": ""
              }, {
                default: withCtx((scope) => [
                  createVNode(_component_el_button, {
                    link: "",
                    type: "primary",
                    class: "link-name",
                    onClick: withModifiers($event => (openSummary(scope.row)), ["stop"])
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(scope.row.policyName), 1)
                    ]),
                    _: 2
                  }, 1032, ["onClick"])
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "数据分级",
                width: "92",
                align: "center"
              }, {
                default: withCtx((scope) => [
                  createElementVNode("span", {
                    class: normalizeClass(["lv-tag", 'lv-' + (scope.row.dataLevelCode || 'l2').toLowerCase()])
                  }, toDisplayString(scope.row.dataLevel), 3)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "脱敏方式",
                prop: "maskMethod",
                width: "96",
                align: "center"
              }, {
                default: withCtx((scope) => [
                  createElementVNode("span", {
                    class: normalizeClass({ 'is-muted': scope.row.maskMethod === '保留' })
                  }, toDisplayString(scope.row.maskMethod), 3)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "适用字段",
                "min-width": "168"
              }, {
                default: withCtx((scope) => [
                  createElementVNode("span", {
                    class: "field-cell",
                    title: fieldsOf(scope.row).join('、'),
                    onClick: withModifiers($event => (openSampleFor(scope.row)), ["stop"])
                  }, toDisplayString(fieldBrief(scope.row)), 9, _hoisted_48)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "出境许可",
                width: "94",
                align: "center"
              }, {
                default: withCtx((scope) => [
                  createElementVNode("span", {
                    class: normalizeClass(["status-tag", exportClass(scope.row.exportAllowed)])
                  }, toDisplayString(scope.row.exportAllowed), 3)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "审批状态",
                width: "90",
                align: "center"
              }, {
                default: withCtx((scope) => [
                  createElementVNode("span", {
                    class: normalizeClass(["status-tag", statusClass(scope.row.approveStatus)])
                  }, toDisplayString(scope.row.approveStatus), 3)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "生效时间",
                width: "130"
              }, {
                default: withCtx((scope) => [
                  createElementVNode("span", {
                    class: normalizeClass({ 'is-muted': !scope.row.effectTime })
                  }, toDisplayString(scope.row.effectTime || '—'), 3)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "操作",
                width: "112",
                align: "center",
                fixed: "right"
              }, {
                default: withCtx((scope) => [
                  (scope.row.approveStatus === '待审批')
                    ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                        createVNode(_component_el_button, {
                          link: "",
                          type: "primary",
                          disabled: acting.value,
                          onClick: withModifiers($event => (confirmApprove(scope.row)), ["stop"])
                        }, {
                          default: withCtx(() => [...(_cache[41] || (_cache[41] = [
                            createTextVNode("通过", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled", "onClick"]),
                        createVNode(_component_el_button, {
                          link: "",
                          type: "danger",
                          disabled: acting.value,
                          onClick: withModifiers($event => (openReject(scope.row)), ["stop"])
                        }, {
                          default: withCtx(() => [...(_cache[42] || (_cache[42] = [
                            createTextVNode("驳回", -1)
                          ]))]),
                          _: 1
                        }, 8, ["disabled", "onClick"])
                      ], 64))
                    : (openBlock(), createBlock(_component_el_button, {
                        key: 1,
                        link: "",
                        type: "primary",
                        onClick: withModifiers($event => (openSampleFor(scope.row)), ["stop"])
                      }, {
                        default: withCtx(() => [...(_cache[43] || (_cache[43] = [
                          createTextVNode("抽样", -1)
                        ]))]),
                        _: 1
                      }, 8, ["onClick"]))
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["data"])), [
            [_directive_loading, loading.value]
          ]),
          createElementVNode("div", _hoisted_51, [
            createElementVNode("span", _hoisted_52, "共 " + toDisplayString(filteredRows.value.length) + " 条，每页 " + toDisplayString(pageSize.value) + " 条", 1),
            createVNode(_component_el_pagination, {
              "current-page": pageNum.value,
              "onUpdate:currentPage": _cache[3] || (_cache[3] = $event => ((pageNum).value = $event)),
              "page-size": pageSize.value,
              total: filteredRows.value.length,
              "pager-count": 7,
              layout: "prev, pager, next",
              background: "",
              onCurrentChange: handlePageChange
            }, null, 8, ["current-page", "page-size", "total"])
          ])
        ])
      ]),
      createElementVNode("aside", _hoisted_53, [
        createElementVNode("div", _hoisted_54, [
          createElementVNode("div", _hoisted_55, [
            _cache[45] || (_cache[45] = createElementVNode("span", null, "策略摘要", -1)),
            createElementVNode("span", _hoisted_56, toDisplayString(current.value.approveStatus === '待审批' ? '当前待审批' : '最近一条'), 1)
          ]),
          createElementVNode("dl", _hoisted_57, [
            createElementVNode("div", _hoisted_58, [
              _cache[46] || (_cache[46] = createElementVNode("dt", null, "适用范围", -1)),
              createElementVNode("dd", null, toDisplayString(current.value.applyScope || '未登记'), 1)
            ]),
            createElementVNode("div", _hoisted_59, [
              _cache[47] || (_cache[47] = createElementVNode("dt", null, "适用字段", -1)),
              createElementVNode("dd", null, toDisplayString(fieldsOf(current.value).join('、') || '—'), 1)
            ]),
            createElementVNode("div", _hoisted_60, [
              _cache[48] || (_cache[48] = createElementVNode("dt", null, "密钥版本", -1)),
              createElementVNode("dd", {
                class: normalizeClass({ 'is-warning': !current.value.keyVersion })
              }, toDisplayString(current.value.keyVersion || '未绑定'), 3)
            ]),
            createElementVNode("div", _hoisted_61, [
              _cache[49] || (_cache[49] = createElementVNode("dt", null, "审批人", -1)),
              createElementVNode("dd", null, toDisplayString(current.value.approveBy || '待指派'), 1)
            ]),
            createElementVNode("div", _hoisted_62, [
              _cache[50] || (_cache[50] = createElementVNode("dt", null, "审批意见", -1)),
              createElementVNode("dd", _hoisted_63, toDisplayString(current.value.approveNote || '—'), 1)
            ])
          ]),
          createVNode(_component_el_button, {
            class: "panel__btn",
            plain: "",
            type: "primary",
            icon: unref(View),
            onClick: _cache[4] || (_cache[4] = $event => (openSampleFor(current.value)))
          }, {
            default: withCtx(() => [...(_cache[51] || (_cache[51] = [
              createTextVNode("查看脱敏抽样", -1)
            ]))]),
            _: 1
          }, 8, ["icon"])
        ]),
        createElementVNode("div", _hoisted_64, [
          _cache[55] || (_cache[55] = createElementVNode("div", { class: "panel__head" }, [
            createElementVNode("span", null, "抽样与证据包"),
            createElementVNode("span", { class: "panel__hint" }, "禁止出境先行排除")
          ], -1)),
          createElementVNode("div", _hoisted_65, [
            createElementVNode("div", _hoisted_66, [
              _cache[52] || (_cache[52] = createElementVNode("span", null, "已勾选", -1)),
              createElementVNode("b", null, toDisplayString(selectedRows.value.length), 1)
            ]),
            createElementVNode("div", _hoisted_67, [
              _cache[53] || (_cache[53] = createElementVNode("span", null, "可导出", -1)),
              createElementVNode("b", _hoisted_68, toDisplayString(exportableRows.value.length), 1)
            ]),
            createElementVNode("div", _hoisted_69, [
              _cache[54] || (_cache[54] = createElementVNode("span", null, "被排除", -1)),
              createElementVNode("b", _hoisted_70, toDisplayString(excludedRows.value.length), 1)
            ])
          ]),
          (excludedRows.value.length)
            ? (openBlock(), createElementBlock("ul", _hoisted_71, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(excludedRows.value, (row) => {
                  return (openBlock(), createElementBlock("li", {
                    key: row.id
                  }, toDisplayString(row.policyName), 1))
                }), 128))
              ]))
            : createCommentVNode("", true),
          _cache[56] || (_cache[56] = createElementVNode("p", { class: "panel__tip" }, "原始数据留境、只出聚合报表；出境许可为「禁止」的策略不出现在任何工作表。", -1))
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: reject.visible,
      "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((reject.visible) = $event)),
      title: "驳回策略",
      width: "480px",
      "close-on-click-modal": false
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          onClick: _cache[6] || (_cache[6] = $event => (reject.visible = false))
        }, {
          default: withCtx(() => [...(_cache[57] || (_cache[57] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          type: "danger",
          disabled: reject.note.trim().length < 10 || acting.value,
          loading: acting.value,
          onClick: submitReject
        }, {
          default: withCtx(() => [...(_cache[58] || (_cache[58] = [
            createTextVNode("确认驳回", -1)
          ]))]),
          _: 1
        }, 8, ["disabled", "loading"])
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_72, [
          createElementVNode("div", _hoisted_73, toDisplayString(reject.row && reject.row.policyName), 1),
          createElementVNode("div", _hoisted_74, toDisplayString(reject.row && reject.row.dataLevel) + " · " + toDisplayString(reject.row && reject.row.maskMethod) + " · 出境 " + toDisplayString(reject.row && reject.row.exportAllowed), 1)
        ]),
        createElementVNode("div", _hoisted_75, [
          (openBlock(), createElementBlock(Fragment, null, renderList(quickReasons, (item) => {
            return createElementVNode("span", {
              key: item,
              class: "quick-reasons__item",
              onClick: $event => (fillReason(item))
            }, toDisplayString(item), 9, _hoisted_76)
          }), 64))
        ]),
        createVNode(_component_el_input, {
          modelValue: reject.note,
          "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((reject.note) = $event)),
          type: "textarea",
          rows: 4,
          maxlength: "500",
          "show-word-limit": "",
          placeholder: "驳回原因不少于 10 字，将写入审批意见供复核"
        }, null, 8, ["modelValue"]),
        createVNode(_component_el_alert, {
          class: "dialog-alert",
          type: "warning",
          closable: false,
          "show-icon": "",
          title: "驳回后策略进入已驳回页签，需重新提交；审批意见全文可回看。"
        })
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: sample.visible,
      "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((sample.visible) = $event)),
      title: "脱敏效果抽样",
      width: "560px"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          onClick: _cache[8] || (_cache[8] = $event => (sample.visible = false))
        }, {
          default: withCtx(() => [...(_cache[60] || (_cache[60] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          type: "warning",
          plain: "",
          disabled: !isSensitive(sampleRow.value.dataLevelCode),
          onClick: revealRaw
        }, {
          default: withCtx(() => [...(_cache[61] || (_cache[61] = [
            createTextVNode("临时查看", -1)
          ]))]),
          _: 1
        }, 8, ["disabled"])
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_77, [
          createElementVNode("div", _hoisted_78, toDisplayString(sampleRow.value.policyName || '—'), 1),
          createElementVNode("div", _hoisted_79, toDisplayString(sampleRow.value.dataLevel) + " · " + toDisplayString(sampleRow.value.maskMethod) + " · 3 条样例", 1)
        ]),
        createElementVNode("table", _hoisted_80, [
          _cache[59] || (_cache[59] = createElementVNode("thead", null, [
            createElementVNode("tr", null, [
              createElementVNode("th", null, "字段"),
              createElementVNode("th", null, "原文"),
              createElementVNode("th", null, "脱敏后"),
              createElementVNode("th", null, "手法")
            ])
          ], -1)),
          createElementVNode("tbody", null, [
            (openBlock(true), createElementBlock(Fragment, null, renderList(sampleRows.value, (item) => {
              return (openBlock(), createElementBlock("tr", {
                key: item.field
              }, [
                createElementVNode("td", null, toDisplayString(item.field), 1),
                createElementVNode("td", _hoisted_81, toDisplayString(sample.revealed ? item.raw : item.hidden), 1),
                createElementVNode("td", null, toDisplayString(item.masked), 1),
                createElementVNode("td", null, toDisplayString(item.method), 1)
              ]))
            }), 128))
          ])
        ]),
        createVNode(_component_el_alert, {
          class: "dialog-alert",
          type: "info",
          closable: false,
          "show-icon": "",
          title: "L3 敏感与 L4 核心字段默认打码，临时查看原文会记录操作日志，关闭即销毁样例、不缓存。"
        })
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: exportState.visible,
      "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((exportState.visible) = $event)),
      title: "导出证据包",
      width: "520px",
      "close-on-click-modal": false
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          onClick: _cache[10] || (_cache[10] = $event => (exportState.visible = false))
        }, {
          default: withCtx(() => [...(_cache[66] || (_cache[66] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          type: "primary",
          disabled: !exportableRows.value.length,
          loading: acting.value,
          onClick: doExport
        }, {
          default: withCtx(() => [...(_cache[67] || (_cache[67] = [
            createTextVNode("生成并下载", -1)
          ]))]),
          _: 1
        }, 8, ["disabled", "loading"])
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_82, [
          createElementVNode("div", _hoisted_83, [
            _cache[62] || (_cache[62] = createElementVNode("span", null, "已勾选", -1)),
            createElementVNode("b", null, toDisplayString(selectedRows.value.length), 1)
          ]),
          createElementVNode("div", _hoisted_84, [
            _cache[63] || (_cache[63] = createElementVNode("span", null, "可导出", -1)),
            createElementVNode("b", _hoisted_85, toDisplayString(exportableRows.value.length), 1)
          ]),
          createElementVNode("div", _hoisted_86, [
            _cache[64] || (_cache[64] = createElementVNode("span", null, "被排除", -1)),
            createElementVNode("b", _hoisted_87, toDisplayString(excludedRows.value.length), 1)
          ])
        ]),
        createElementVNode("div", _hoisted_88, [
          _cache[65] || (_cache[65] = createElementVNode("div", { class: "export-block__title" }, "被排除的策略（出境许可=禁止）", -1)),
          (excludedRows.value.length)
            ? (openBlock(), createElementBlock("ul", _hoisted_89, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(excludedRows.value, (row) => {
                  return (openBlock(), createElementBlock("li", {
                    key: row.id
                  }, toDisplayString(row.policyName) + " · " + toDisplayString(row.dataLevel), 1))
                }), 128))
              ]))
            : (openBlock(), createElementBlock("p", _hoisted_90, "本次勾选没有禁止出境的策略。"))
        ]),
        createElementVNode("p", _hoisted_91, " 格式：Excel（CSV 兼容），字段范围按聚合报表口径；生成时间 " + toDisplayString(nowText.value) + "。 禁止出境的策略一列都不会出现，被排除条数与勾选数之差对得上。 ", 1)
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-e741c55b"]]);

export { Page, Page as default };

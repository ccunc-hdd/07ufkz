const { ref, reactive, computed, watch, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createElementVNode, Fragment, renderList, normalizeClass, toDisplayString, normalizeStyle, createVNode, withCtx, createBlock, resolveDynamicComponent, createTextVNode, unref, createCommentVNode, withModifiers, nextTick  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = {
  class: "focus-page collect-doc-review",
  "aria-label": "单据识别复核台"
};
const _hoisted_2 = {
  class: "channel-band",
  "aria-label": "单据渠道分段"
};
const _hoisted_3 = ["title", "onClick"];
const _hoisted_4 = { class: "channel-seg__name" };
const _hoisted_5 = { class: "channel-seg__meta" };
const _hoisted_6 = { class: "channel-seg__track" };
const _hoisted_7 = {
  class: "batch-card",
  "aria-label": "当前批次基本信息"
};
const _hoisted_8 = {
  key: 0,
  class: "batch-card__main"
};
const _hoisted_9 = { class: "batch-card__title-row" };
const _hoisted_10 = ["title"];
const _hoisted_11 = { class: "batch-card__id" };
const _hoisted_12 = { class: "batch-card__meta" };
const _hoisted_13 = {
  key: 1,
  class: "batch-card__empty"
};
const _hoisted_14 = { class: "batch-card__ops" };
const _hoisted_15 = { class: "workbench" };
const _hoisted_16 = {
  class: "queue-panel",
  "aria-label": "复核队列"
};
const _hoisted_17 = { class: "queue-filter" };
const _hoisted_18 = { class: "queue-body" };
const _hoisted_19 = {
  key: 0,
  class: "queue-loading",
  "aria-busy": "true"
};
const _hoisted_20 = {
  key: 1,
  class: "queue-error"
};
const _hoisted_21 = { class: "queue-error__title" };
const _hoisted_22 = { class: "channel-type" };
const _hoisted_23 = { class: "mono" };
const _hoisted_24 = { class: "quality-cell" };
const _hoisted_25 = { class: "quality-cell__top" };
const _hoisted_26 = { class: "quality-cell__hint" };
const _hoisted_27 = { class: "quality-bar" };
const _hoisted_28 = { class: "queue-empty" };
const _hoisted_29 = { class: "queue-empty__title" };
const _hoisted_30 = { class: "queue-empty__sub" };
const _hoisted_31 = { class: "queue-empty__ops" };
const _hoisted_32 = { class: "queue-pager" };
const _hoisted_33 = { class: "queue-pager__left" };
const _hoisted_34 = { class: "queue-pager__total" };
const _hoisted_35 = {
  key: 0,
  class: "queue-pager__selected"
};
const _hoisted_36 = {
  class: "proof-panel",
  "aria-label": "票面校对台"
};
const _hoisted_37 = { class: "proof-head" };
const _hoisted_38 = { class: "proof-head__position" };
const _hoisted_39 = { class: "proof-head__nav" };
const _hoisted_40 = { class: "proof-canvas-wrap" };
const _hoisted_41 = ["title", "onClick"];
const _hoisted_42 = { class: "hotspot__tag" };
const _hoisted_43 = { class: "proof-toolbar" };
const _hoisted_44 = { class: "shortcut-list" };
const _hoisted_45 = {
  key: 0,
  class: "doubt-banner"
};
const _hoisted_46 = { class: "field-card" };
const _hoisted_47 = { class: "field-row__label" };
const _hoisted_48 = {
  key: 0,
  class: "field-row__flag"
};
const _hoisted_49 = { class: "proof-actions" };
const _hoisted_50 = {
  key: 1,
  class: "proof-note"
};
const _hoisted_51 = {
  key: 1,
  class: "proof-empty"
};
const _hoisted_52 = { class: "batch-summary" };
const _hoisted_53 = { class: "batch-summary__row" };
const _hoisted_54 = { class: "batch-summary__row" };
const _hoisted_55 = { class: "batch-summary__row" };
const _hoisted_56 = {
  key: 0,
  class: "batch-progress"
};
const _hoisted_57 = { class: "batch-progress__top" };
const _hoisted_58 = {
  key: 0,
  class: "return-target"
};
const _hoisted_59 = { class: "return-target__name" };
const _hoisted_60 = { class: "quick-reasons" };
const _hoisted_61 = ["onClick"];
const _hoisted_62 = { class: "preview-toolbar" };
const _hoisted_63 = { class: "preview-toolbar__name" };
const _hoisted_64 = { class: "preview-toolbar__ops" };
const _hoisted_65 = { class: "preview-toolbar__zoom" };
const _hoisted_66 = { class: "preview-stage" };
const URL_LIST = '/api/lc/data-service/collect_doc_list';
const URL_STAT = '/api/lc/data-service/collect_doc_stat';
const URL_SAVE = '/lowCode/data/lc_collect_doc_bsdt';

const PAGE_SIZE = 10;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Refresh,
  CircleCheck,
  CircleClose,
  WarningFilled,
  ArrowLeft,
  ArrowRight,
  ZoomIn,
  QuestionFilled,
  Flag,
  DocumentRemove,
  Clock,
  Loading,
  Remove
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


// 承载模型与写接口（PUT 直写模型表，body 带 id、review_status、exception_note）
const TABS = ['待复核', '复核中', '已通过', '已退回'];
const CHANNELS = ['商场网站', '企业邮箱', '商场小程序', '纸质单据'];
const QUICK_REASONS = ['识别模糊', '页序错乱', '缺页', '金额对不上'];
const SHORTCUTS = [
  { key: 'J / K', label: '下移 / 上移一行' },
  { key: '空格', label: '勾选或取消当前行' },
  { key: 'O', label: '打开 OCR 原件预览' },
  { key: 'P', label: '打开复核确认' },
  { key: 'R', label: '打开退回原因' },
  { key: 'Ctrl + Enter', label: '模态内提交' },
  { key: 'Esc', label: '关闭最上层模态' },
  { key: '/', label: '焦点跳到账期选择器' }
];

const loading = ref(false);
const acting = ref(false);
const confirming = ref(false);
const errorMsg = ref('');
const rows = ref([]);
const total = ref(0);
const serverPaged = ref(true);
const pageNum = ref(1);
const pageSize = ref(PAGE_SIZE);
const activeTab = ref('待复核');
const selectedRow = ref(null);
const tableRef = ref(null);
const periodRef = ref(null);
const canvasRef = ref(null);
const previewCanvasRef = ref(null);

const counts = reactive({ 待复核: 0, 复核中: 0, 已通过: 0, 已退回: 0 });
const countsLoading = ref(true);
const countsError = ref(false);
const statRows = ref([]);
const statLoading = ref(true);
const statError = ref(false);

const query = reactive({ channel_type: 'ALL', period_month: '' });
const feedback = reactive({ type: 'success', text: '' });
const selectedMap = reactive(new Map());
const doubtKeys = reactive(new Set());
const focusedField = ref('');
const highlightKey = ref('');

const batch = reactive({ visible: false, running: false, total: 0, done: 0, failedMsg: '' });
const returnForm = reactive({ visible: false, row: null, note: '', submitting: false });
const preview = reactive({ visible: false, row: null, zoom: 100 });

let feedbackTimer = null;
let highlightTimer = null;

/* ---------- 取数 ---------- */

function call(url, params) {
  return request({ url, method: 'post', data: params || {} })
    .then((res) => (res && res.data !== undefined ? res.data : res))
}

function readTotal(data) {
  if (Array.isArray(data)) return data.length
  if (!data) return 0
  return Number(data.total || data.totalCount || (data.rows ? data.rows.length : 0) || 0)
}

function normalize(row, index) {
  const source = row || {};
  return {
    ...source,
    channelName: source.channelName || source.channel_name || '未命名渠道',
    channelType: source.channelType || source.channel_type || '商场网站',
    periodMonth: source.periodMonth || source.period_month || '',
    fileCount: Number(source.fileCount || source.file_count || 0),
    identifyQuality: Number(source.identifyQuality || source.identify_quality || 0),
    reviewStatus: source.reviewStatus || source.review_status || '待复核',
    submitTime: source.submitTime || source.submit_time || '',
    accountList: source.accountList || source.account_list || '',
    exceptionNote: source.exceptionNote || source.exception_note || '',
    pending: source.pending === undefined ? undefined : Number(source.pending),
    __key: String(
      source.id || source.docId || source.doc_id ||
      `${source.channelName || source.channel_name || ''}|${source.periodMonth || source.period_month || ''}|${source.submitTime || source.submit_time || ''}|${index}`
    )
  }
}

function sortRows(list) {
  // 服务端已按 identify_quality 升序、submit_time 倒序排序，这里只做同值稳定兜底
  return list.slice().sort((a, b) => {
    const qa = Number(a.identifyQuality || 0);
    const qb = Number(b.identifyQuality || 0);
    if (qa !== qb) return qa - qb
    const ta = toTime(a.submitTime);
    const tb = toTime(b.submitTime);
    if (ta !== tb) return tb - ta
    return String(docIdOf(a)).localeCompare(String(docIdOf(b)))
  })
}

async function loadQueue() {
  loading.value = true;
  errorMsg.value = '';
  try {
    const data = await call(URL_LIST, {
      channel_type: query.channel_type,
      review_status: activeTab.value,
      period_month: query.period_month || '',
      pageNum: pageNum.value,
      pageSize: pageSize.value
    });
    if (Array.isArray(data)) {
      serverPaged.value = false;
      rows.value = sortRows(data.map((item, index) => normalize(item, index)));
      total.value = rows.value.length;
    } else {
      serverPaged.value = true;
      const list = (data && (data.rows || data.list)) || [];
      rows.value = sortRows(list.map((item, index) => normalize(item, index)));
      total.value = readTotal(data);
    }
    if (!rows.value.length && pageNum.value > 1 && total.value > 0) {
      pageNum.value -= 1;
      await loadQueue();
      return
    }
    ensureSelection();
  } catch (err) {
    errorMsg.value = (err && err.message) || '接口异常';
    rows.value = [];
    total.value = 0;
    selectedRow.value = null;
  } finally {
    loading.value = false;
  }
  // 表格在 loading 结束后才渲染，勾选回填与票面重绘必须放在下一帧
  await nextTick();
  restoreSelection();
  drawProof();
}

async function loadCounts() {
  countsLoading.value = true;
  countsError.value = false;
  try {
    const results = await Promise.all(
      TABS.map((status) =>
        call(URL_LIST, {
          channel_type: query.channel_type,
          review_status: status,
          period_month: query.period_month || '',
          pageNum: 1,
          pageSize: 1
        })
          .then((data) => ({ status, total: readTotal(data) }))
          .catch(() => ({ status, total: -1 }))
      )
    );
    results.forEach((item) => {
      if (item.total >= 0) counts[item.status] = item.total;
      else countsError.value = true;
    });
  } finally {
    countsLoading.value = false;
  }
}

async function loadStat() {
  statLoading.value = true;
  statError.value = false;
  try {
    // 分段带要四条渠道并排比较，统计固定按 ALL 取四段
    const data = await call(URL_STAT, { channel_type: 'ALL' });
    statRows.value = Array.isArray(data) ? data : (data && (data.rows || data.list)) || [];
  } catch (err) {
    statRows.value = [];
    statError.value = true;
  } finally {
    statLoading.value = false;
  }
}

async function loadAll() {
  await Promise.all([loadStat(), loadCounts(), loadQueue()]);
}

function reload() {
  query.period_month = query.period_month || '';
  pageNum.value = 1;
  clearSelection();
  loadAll();
}

function resetQuery() {
  query.period_month = '';
  query.channel_type = 'ALL';
  pageNum.value = 1;
  clearSelection();
  loadAll();
}

function selectChannel(type) {
  if (query.channel_type === type) return
  query.channel_type = type;
  pageNum.value = 1;
  clearSelection();
  loadAll();
}

function onTabChange() {
  pageNum.value = 1;
  focusedField.value = '';
  clearSelection();
  loadQueue();
}

async function onPageChange() {
  await loadQueue();
  scrollQueueTop();
}

function switchToPending() {
  activeTab.value = '待复核';
  pageNum.value = 1;
  loadQueue();
}

function scrollQueueTop() {
  const body = document.querySelector('.collect-doc-review .queue-body .el-scrollbar__wrap');
  if (body) body.scrollTop = 0;
}

/* ---------- 选择与选中行 ---------- */

const pageRows = computed(() => {
  if (serverPaged.value) return rows.value
  const start = (pageNum.value - 1) * pageSize.value;
  return rows.value.slice(start, start + pageSize.value)
});

const currentRow = computed(() => selectedRow.value);

const selectedRows = computed(() => Array.from(selectedMap.values()));

const totalPages = computed(() => Math.max(1, Math.ceil(total.value / pageSize.value)));

const currentIndex = computed(() => {
  const key = currentRow.value ? rowKeyOf(currentRow.value) : '';
  return pageRows.value.findIndex((row) => rowKeyOf(row) === key)
});

const positionIndex = computed(() => {
  if (currentIndex.value < 0) return 0
  if (serverPaged.value) return (pageNum.value - 1) * pageSize.value + currentIndex.value + 1
  return (pageNum.value - 1) * pageSize.value + currentIndex.value + 1
});

const hasPrev = computed(() => positionIndex.value > 1);
const hasNext = computed(() => positionIndex.value > 0 && positionIndex.value < total.value);

const rowLocked = computed(() => !!currentRow.value && ['已通过', '已退回'].includes(currentRow.value.reviewStatus));

const isDoubt = computed(() => !!currentRow.value && doubtKeys.has(rowKeyOf(currentRow.value)));

const batchInfo = computed(() => {
  const list = selectedRows.value;
  const channels = Array.from(new Set(list.map((row) => row.channelName))).join('、');
  const minQ = list.length ? Math.min(...list.map((row) => Number(row.identifyQuality || 0))) : 0;
  return { count: list.length, channels, minQ }
});

const batchPercent = computed(() => (batch.total ? Math.round((batch.done / batch.total) * 100) : 0));

function rowKeyOf(row) {
  return row && row.__key ? row.__key : ''
}

function docIdOf(row) {
  if (!row) return ''
  return row.id || row.docId || row.doc_id || ''
}

function ensureSelection() {
  const list = pageRows.value;
  if (!list.length) {
    selectedRow.value = null;
    return
  }
  const key = selectedRow.value ? rowKeyOf(selectedRow.value) : '';
  const keep = list.find((row) => rowKeyOf(row) === key);
  selectedRow.value = keep || list[0];
}

function restoreSelection() {
  if (!tableRef.value) return
  pageRows.value.forEach((row) => {
    if (selectedMap.has(rowKeyOf(row))) tableRef.value.toggleRowSelection(row, true);
  });
}

function onRowClick(row, column) {
  if (column && column.type === 'selection') return
  selectRow(row);
}

function selectRow(row) {
  selectedRow.value = row;
  focusedField.value = '';
  drawProof();
}

function onSelect(selection, row) {
  const key = rowKeyOf(row);
  if (selection.includes(row)) selectedMap.set(key, row);
  else selectedMap.delete(key);
}

function onSelectAll(selection) {
  pageRows.value.forEach((row) => {
    const key = rowKeyOf(row);
    if (selection.includes(row)) selectedMap.set(key, row);
    else selectedMap.delete(key);
  });
}

function clearSelection() {
  selectedMap.clear();
  if (tableRef.value) tableRef.value.clearSelection();
}

async function stepRow(delta) {
  const list = pageRows.value;
  const index = currentIndex.value;
  if (index < 0) return
  const next = index + delta;
  if (next >= 0 && next < list.length) {
    selectRow(list[next]);
    return
  }
  if (delta > 0 && pageNum.value < totalPages.value) {
    pageNum.value += 1;
    await loadQueue();
    if (pageRows.value.length) selectRow(pageRows.value[0]);
  } else if (delta < 0 && pageNum.value > 1) {
    pageNum.value -= 1;
    await loadQueue();
    if (pageRows.value.length) selectRow(pageRows.value[pageRows.value.length - 1]);
  }
}

function rowClassName({ row }) {
  const names = [];
  if (['已通过', '已退回'].includes(row.reviewStatus)) names.push('is-locked');
  if (currentRow.value && rowKeyOf(row) === rowKeyOf(currentRow.value)) names.push('is-active');
  if (highlightKey.value && rowKeyOf(row) === highlightKey.value) names.push('is-highlight');
  return names.join(' ')
}

/* ---------- 渠道分段与统计 ---------- */

const channelSegments = computed(() => {
  const map = new Map();
  statRows.value.forEach((item) => {
    const type = item.channelType || item.channel_type || '';
    if (type) map.set(type, item);
  });
  const all = { cnt: 0, passed: 0, returned: 0, weighted: 0, pending: 0 };
  const segments = CHANNELS.map((name) => {
    const item = map.get(name) || {};
    const cnt = Number(item.cnt || 0);
    const passed = Number(item.passed || 0);
    const returned = Number(item.returned || 0);
    const avg = Number(item.avgQuality || item.avg_quality || 0);
    const pending = item.pending !== undefined ? Number(item.pending) : Math.max(cnt - passed - returned, 0);
    all.cnt += cnt;
    all.passed += passed;
    all.returned += returned;
    all.weighted += avg * cnt;
    all.pending += pending;
    return {
      type: name,
      name,
      cnt,
      pending,
      avgQuality: avg,
      returnRate: cnt ? (returned / cnt) * 100 : 0,
      lineWidth: clampQuality(avg)
    }
  });
  const allSeg = {
    type: 'ALL',
    name: '全部渠道',
    cnt: all.cnt,
    pending: all.pending,
    avgQuality: all.cnt ? all.weighted / all.cnt : 0,
    returnRate: all.cnt ? (all.returned / all.cnt) * 100 : 0,
    lineWidth: clampQuality(all.cnt ? all.weighted / all.cnt : 0)
  };
  return [allSeg, ...segments]
});

const channelProcessed = computed(() => {
  if (statError.value) return '—'
  if (query.channel_type === 'ALL') {
    return statRows.value.reduce((sum, item) => sum + Number(item.passed || 0) + Number(item.returned || 0), 0)
  }
  const item = statRows.value.find((row) => (row.channelType || row.channel_type) === query.channel_type);
  return item ? Number(item.passed || 0) + Number(item.returned || 0) : 0
});

/* ---------- 展示辅助 ---------- */

function toTime(value) {
  if (!value) return 0
  const time = new Date(String(value).replace(' ', 'T')).getTime();
  return Number.isFinite(time) ? time : 0
}

function clampQuality(value) {
  const num = Number(value || 0);
  if (!Number.isFinite(num)) return 0
  return Math.min(100, Math.max(0, Math.round(num)))
}

function formatScore(value) {
  const num = Number(value || 0);
  return Number.isFinite(num) ? num.toFixed(1) : '0.0'
}

function qualityTone(value) {
  const num = Number(value || 0);
  if (num < 70) return 'is-danger'
  if (num <= 90) return 'is-warning'
  return 'is-success'
}

function qualityColor(value) {
  const num = Number(value || 0);
  if (num < 70) return '#C24B4B'
  if (num <= 90) return '#D98A1F'
  return '#2E9E5B'
}

function statusClass(status) {
  if (status === '已通过') return 'is-success'
  if (status === '已退回') return 'is-danger'
  if (status === '复核中') return 'is-warning'
  return 'is-primary'
}

function statusIcon(status) {
  if (status === '已通过') return CircleCheck
  if (status === '已退回') return CircleClose
  if (status === '复核中') return Loading
  if (status === '已归档') return Remove
  return Clock
}

function channelDotClass(type) {
  if (type === '企业邮箱') return 'is-mail'
  if (type === '商场小程序') return 'is-mini'
  if (type === '纸质单据') return 'is-paper'
  return 'is-web'
}

function relativeSubmit(value) {
  const time = toTime(value);
  if (!time) return value || '—'
  const diff = Date.now() - time;
  if (diff < 0) return String(value)
  const hours = Math.floor(diff / 3600000);
  if (hours < 1) return '刚刚提交'
  if (hours < 24) return `${hours} 小时前提交`
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days} 天前提交`
  return String(value).slice(0, 10)
}

function maskAccounts(value) {
  if (!value) return '—'
  return String(value)
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean)
    .map((item) => {
      const at = item.indexOf('@');
      if (at < 0) return item.slice(0, 2) + '***'
      return item.slice(0, 2) + '***' + item.slice(at)
    })
    .join('，')
}

function tabLabel(status) {
  if (countsLoading.value) return `${status}(…)`
  if (countsError.value) return `${status}(—)`
  const value = counts[status] || 0;
  return `${status}(${value > 999 ? '999+' : value})`
}

const EMPTY_TEXT = {
  待复核: '当前账期没有待复核批次，可切到已通过查看今日放行记录',
  复核中: '没有正在复核的批次，从待复核选中一行即进入复核中',
  已通过: '当前渠道与账期还没有放行的批次',
  已退回: '没有退回记录，退回时填写的异常说明会显示在这里'
};

const emptyTitle = computed(() => EMPTY_TEXT[activeTab.value] || '当前筛选下没有批次');
const emptySub = computed(() => (query.period_month ? `账期 ${query.period_month} · 渠道 ${channelNameOf(query.channel_type)}` : `不限账期 · 渠道 ${channelNameOf(query.channel_type)}`));

function channelNameOf(type) {
  return type === 'ALL' ? '全部渠道' : type
}

const fieldList = computed(() => {
  const row = currentRow.value;
  if (!row) return []
  const low = Number(row.identifyQuality || 0) < 90;
  return [
    { key: 'docId', label: '单据编号', value: docIdOf(row) || '—' },
    { key: 'channelName', label: '单据渠道', value: row.channelName },
    { key: 'channelType', label: '渠道类型', value: row.channelType },
    { key: 'periodMonth', label: '采集账期', value: row.periodMonth || '不限' },
    { key: 'fileCount', label: '文件数量', value: `${row.fileCount} 份` },
    {
      key: 'identifyQuality',
      label: '识别质量',
      value: `${formatScore(row.identifyQuality)} 分`,
      cls: qualityTone(row.identifyQuality),
      low: Number(row.identifyQuality || 0) < 70
    },
    { key: 'reviewStatus', label: '复核状态', value: row.reviewStatus },
    { key: 'submitTime', label: '提交时间', value: row.submitTime || '—' },
    { key: 'accountList', label: '登录账号', value: maskAccounts(row.accountList), low },
    {
      key: 'exceptionNote',
      label: '异常说明',
      value: row.exceptionNote || (low ? '识别质量偏低，建议退回重采' : '暂无异常说明'),
      low: false
    }
  ]
});

const hotspots = computed(() => {
  const row = currentRow.value;
  if (!row) return []
  const q = Number(row.identifyQuality || 0);
  const base = Math.min(0.99, Math.max(0.42, q / 100 - 0.08));
  return [
    { key: 'account', field: 'accountList', short: '账号', label: '账号置信', conf: Math.max(0.4, base - 0.06).toFixed(2), tone: base - 0.06 < 0.7 ? 'is-danger' : 'is-warning', top: 26.6, left: 4.2, width: 58, height: 6.9 },
    { key: 'amount', field: 'identifyQuality', short: '金额', label: '金额置信', conf: base.toFixed(2), tone: qualityTone(q), top: 33.5, left: 80.4, width: 15, height: 6.9 },
    { key: 'stamp', field: 'reviewStatus', short: '签章', label: '签章置信', conf: Math.max(0.35, base - 0.12).toFixed(2), tone: base - 0.12 < 0.7 ? 'is-danger' : 'is-warning', top: 58.8, left: 70.4, width: 18.8, height: 14 }
  ]
});

function spotStyle(spot) {
  return {
    top: spot.top + '%',
    left: spot.left + '%',
    width: spot.width + '%',
    height: spot.height + '%'
  }
}

function focusField(key) {
  focusedField.value = key;
  const card = document.querySelector('.collect-doc-review .field-card');
  if (card) card.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
}

/* ---------- 票面 Canvas ---------- */

function paintReceipt(canvas, row, displayWidth) {
  if (!canvas || !row) return
  const dpr = window.devicePixelRatio || 1;
  const W = 480;
  const H = 640;
  const dw = Math.max(Math.round(displayWidth || W), 240);
  canvas.width = Math.round(dw * dpr);
  canvas.height = Math.round((dw * H / W) * dpr);
  canvas.style.width = dw + 'px';
  canvas.style.height = (dw * H / W) + 'px';
  const ctx = canvas.getContext('2d');
  if (!ctx) return
  ctx.setTransform(1, 0, 0, 1, 0, 0);
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  const k = (dw / W) * dpr;
  ctx.scale(k, k);

  const q = Number(row.identifyQuality || 0);
  const tone = qualityColor(q);
  const pages = Math.max(1, Math.ceil(Number(row.fileCount || 0) / 20));

  ctx.fillStyle = '#F5F8FC';
  ctx.fillRect(0, 0, W, H);
  ctx.strokeStyle = '#E3ECF7';
  ctx.lineWidth = 1;
  ctx.strokeRect(0.5, 0.5, W - 1, H - 1);

  ctx.fillStyle = '#0B2A52';
  ctx.fillRect(1, 1, W - 2, 62);

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = '600 16px "PingFang SC", "Microsoft YaHei", sans-serif';
  ctx.fillStyle = '#F5F8FC';
  ctx.fillText('单据批次票面', 20, 28);
  ctx.font = '400 11px "PingFang SC", "Microsoft YaHei", sans-serif';
  ctx.fillStyle = '#7FB6E8';
  ctx.fillText('版式模拟件 · 非真实扫描件', 20, 48);
  ctx.textAlign = 'right';
  ctx.fillStyle = '#7FB6E8';
  ctx.fillText(`第 1 页 / 共 ${pages} 页`, W - 20, 46);

  ctx.textAlign = 'left';
  ctx.font = '600 14px "PingFang SC", "Microsoft YaHei", sans-serif';
  ctx.fillStyle = '#06122A';
  ctx.fillText(String(row.channelName || '未命名渠道'), 20, 92);
  ctx.font = '400 12px "PingFang SC", "Microsoft YaHei", sans-serif';
  ctx.fillStyle = '#5B6B82';
  ctx.fillText(`${row.periodMonth || '不限账期'} · ${row.fileCount} 份 · ${row.channelType}`, 20, 112);

  const bx = 318;
  const by = 76;
  const bw = 142;
  const bh = 46;
  const toneBg = q < 70 ? 'rgba(194,75,75,.12)' : q <= 90 ? 'rgba(217,138,31,.12)' : 'rgba(46,158,91,.12)';
  ctx.fillStyle = toneBg;
  ctx.fillRect(bx, by, bw, bh);
  ctx.strokeStyle = tone;
  ctx.strokeRect(bx + 0.5, by + 0.5, bw - 1, bh - 1);
  ctx.font = '400 10px "PingFang SC", "Microsoft YaHei", sans-serif';
  ctx.fillStyle = '#5B6B82';
  ctx.fillText('识别质量', bx + 12, by + 17);
  ctx.font = '700 20px "DIN Alternate", "PingFang SC", monospace';
  ctx.fillStyle = tone;
  ctx.fillText(q.toFixed(1), bx + 12, by + 39);
  ctx.font = '400 10px "PingFang SC", "Microsoft YaHei", sans-serif';
  ctx.fillStyle = '#5B6B82';
  ctx.fillText(q < 70 ? '需逐字段核对' : q <= 90 ? '建议抽核' : '可批量放行', bx + 78, by + 38);

  const left = 20;
  const right = W - 20;
  const col1 = 300;
  const col2 = 386;
  ctx.fillStyle = '#E3ECF7';
  ctx.fillRect(left, 140, right - left, 30);
  ctx.font = '600 11px "PingFang SC", "Microsoft YaHei", sans-serif';
  ctx.fillStyle = '#0B2A52';
  ctx.fillText('项目', left + 12, 160);
  ctx.fillText('数量', 330, 160);
  ctx.textAlign = 'right';
  ctx.fillText('金额', right - 10, 160);
  ctx.textAlign = 'left';

  const labels = ['登录账号明细', '订单金额合计', '签章页', '附件清单'];
  const counts = [`${row.fileCount} 个`, '1 项', '1 枚', `${Math.max(1, Math.ceil(row.fileCount / 2))} 份`];
  const amount = (Number(row.fileCount || 0) * 3180.5).toFixed(2);
  const amounts = ['—', amount, '—', '—'];
  for (let i = 0; i < 4; i += 1) {
    const y = 170 + i * 44;
    ctx.strokeStyle = '#E3ECF7';
    ctx.beginPath();
    ctx.moveTo(left, y + 44);
    ctx.lineTo(right, y + 44);
    ctx.stroke();
    ctx.font = '400 11px "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.fillStyle = '#06122A';
    ctx.fillText(labels[i], left + 12, y + 27);
    ctx.fillStyle = '#5B6B82';
    ctx.fillText(counts[i], 330, y + 27);
    ctx.textAlign = 'right';
    ctx.fillStyle = i === 1 ? '#06122A' : '#5B6B82';
    ctx.fillText(amounts[i], right - 10, y + 27);
    ctx.textAlign = 'left';
  }

  if (q < 90) {
    ctx.setLineDash([4, 3]);
    ctx.strokeStyle = tone;
    ctx.lineWidth = 1.5;
    ctx.strokeRect(col2 + 4, 170 + 44 + 8, right - col2 - 24, 28);
    ctx.setLineDash([]);
  }
  if (q < 70) {
    ctx.setLineDash([4, 3]);
    ctx.strokeStyle = '#C24B4B';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(left + 4, 170 + 8, col1 - left - 12, 28);
    ctx.setLineDash([]);
  }

  ctx.beginPath();
  ctx.arc(382, 470, 46, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(194,75,75,.06)';
  ctx.fill();
  ctx.setLineDash([5, 4]);
  ctx.strokeStyle = '#C24B4B';
  ctx.lineWidth = 2;
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.textAlign = 'center';
  ctx.font = '600 13px "PingFang SC", "Microsoft YaHei", sans-serif';
  ctx.fillStyle = '#C24B4B';
  ctx.fillText('复核', 382, 466);
  ctx.fillText(row.reviewStatus === '已通过' ? '通过' : row.reviewStatus === '已退回' ? '退回' : '待定', 382, 486);
  ctx.textAlign = 'left';

  ctx.strokeStyle = '#E3ECF7';
  ctx.beginPath();
  ctx.moveTo(left, 552);
  ctx.lineTo(right, 552);
  ctx.stroke();

  ctx.font = '400 11px "PingFang SC", "Microsoft YaHei", sans-serif';
  ctx.fillStyle = '#5B6B82';
  ctx.fillText('识别人：OCR 引擎 · 复核人：数据工程师', left, 576);
  ctx.textAlign = 'right';
  ctx.fillText(`批次 ${docIdOf(row) || '—'}`, right, 576);
  ctx.textAlign = 'left';
  ctx.fillStyle = '#7FB6E8';
  ctx.fillText('低置信字段以虚线与热区标出，点击热区可在右侧定位', left, 600);
}

function drawProof() {
  nextTick(() => {
    const canvas = canvasRef.value;
    if (!canvas || !currentRow.value) return
    const wrap = canvas.parentElement;
    const width = wrap ? wrap.clientWidth : 360;
    paintReceipt(canvas, currentRow.value, width);
  });
}

function drawPreview() {
  nextTick(() => {
    const canvas = previewCanvasRef.value;
    if (!canvas || !preview.row) return
    const base = Math.min(560, Math.max(280, (window.innerWidth || 1200) * 0.56));
    paintReceipt(canvas, preview.row, base * (preview.zoom / 100));
  });
}

watch(currentRow, () => {
  focusedField.value = '';
  drawProof();
});

watch(
  () => query.channel_type + '|' + query.period_month + '|' + activeTab.value,
  () => drawProof()
);

watch(
  () => preview.zoom,
  () => {
    if (preview.visible) drawPreview();
  }
);

watch(
  () => preview.visible,
  (visible) => {
    if (visible) drawPreview();
  }
);

function handleResize() {
  drawProof();
  if (preview.visible) drawPreview();
}

/* ---------- 复核动作 ---------- */

function submitReview(row, status, note) {
  const id = docIdOf(row);
  if (!id) return Promise.reject(new Error('批次缺少主键，无法提交'))
  return request({
    url: URL_SAVE,
    method: 'put',
    data: { id, review_status: status, exception_note: note || '' }
  })
}

function confirmPass(row) {
  if (!row || ['已通过', '已退回'].includes(row.reviewStatus) || acting.value || confirming.value) return
  confirming.value = true;
  ElMessageBox.confirm(
    `确认通过批次「${row.channelName}」？账期 ${row.periodMonth || '不限'}，文件 ${row.fileCount} 份，识别质量 ${formatScore(row.identifyQuality)}。通过后批次直接入库，不可在本页撤回。`,
    '复核确认',
    {
      type: 'warning',
      confirmButtonText: '通过并入库',
      cancelButtonText: '再看看',
      closeOnClickModal: false
    }
  )
    .then(async () => {
      confirming.value = false;
      acting.value = true;
      try {
        await submitReview(row, '已通过', '');
        selectedMap.delete(rowKeyOf(row));
        showFeedback('success', `批次「${row.channelName}」已通过并入库，队列与页签计数已同步`);
        ElMessage.success('复核通过，已入库');
        await loadAll();
      } catch (err) {
        ElMessage.error(`提交失败：${(err && err.message) || '接口异常'}`);
        await loadQueue();
      } finally {
        acting.value = false;
      }
    })
    .catch(() => { confirming.value = false; });
}

function openBatchPass() {
  if (!selectedRows.value.length) {
    ElMessage.warning('请先在左侧队列勾选要批量通过的批次');
    return
  }
  if (acting.value) return
  // 先校验已选行数，再打开二次确认模态；确认按钮文案带条数
  batch.total = selectedRows.value.length;
  batch.done = 0;
  batch.running = false;
  batch.failedMsg = '';
  batch.visible = true;
}

async function runBatch() {
  const list = selectedRows.value.slice();
  batch.visible = true;
  batch.running = true;
  batch.total = list.length;
  batch.done = 0;
  batch.failedMsg = '';
  acting.value = true;
  for (const row of list) {
    try {
      await submitReview(row, '已通过', '');
      batch.done += 1;
      selectedMap.delete(rowKeyOf(row));
    } catch (err) {
      batch.failedMsg = `批次「${row.channelName}」提交失败：${(err && err.message) || '接口异常'}，已停止后续提交`;
      break
    }
  }
  batch.running = false;
  acting.value = false;
  if (batch.failedMsg) {
    ElMessage.error(batch.failedMsg);
    await loadAll();
    return
  }
  showFeedback('success', `批量通过完成：${batch.done} 条批次已入库，队列与页签计数已同步`);
  ElMessage.success(`批量通过 ${batch.done} 条`);
  batch.visible = false;
  clearSelection();
  await loadAll();
}

function openReturn(row) {
  if (!row || ['已通过', '已退回'].includes(row.reviewStatus)) return
  returnForm.row = row;
  returnForm.note = '';
  if (doubtKeys.has(rowKeyOf(row))) returnForm.note = '识别质量偏低，需退回重采：';
  returnForm.visible = true;
}

function appendReason(reason) {
  const text = returnForm.note.trim();
  if (text.includes(reason)) return
  returnForm.note = (text ? text + '；' : '') + reason;
}

async function submitReturn() {
  const note = returnForm.note.trim();
  if (note.length < 10) {
    ElMessage.warning('退回原因不少于 10 个字');
    return
  }
  if (!returnForm.row) return
  returnForm.submitting = true;
  try {
    const row = returnForm.row;
    await submitReview(row, '已退回', note);
    returnForm.visible = false;
    doubtKeys.delete(rowKeyOf(row));
    showFeedback('danger', `批次「${row.channelName}」已退回，异常说明可在「已退回」页签查看`);
    ElMessage.success('已退回，已写入异常说明');
    highlightKey.value = rowKeyOf(row);
    clearSelection();
    activeTab.value = '已退回';
    pageNum.value = 1;
    if (highlightTimer) clearTimeout(highlightTimer);
    highlightTimer = setTimeout(() => { highlightKey.value = ''; }, 3000);
    await loadAll();
  } catch (err) {
    ElMessage.error(`退回失败：${(err && err.message) || '接口异常'}`);
  } finally {
    returnForm.submitting = false;
  }
}

function markDoubt() {
  const row = currentRow.value;
  if (!row || rowLocked.value) return
  const key = rowKeyOf(row);
  if (doubtKeys.has(key)) {
    doubtKeys.delete(key);
    showFeedback('success', `已取消「${row.channelName}」的存疑标记`);
  } else {
    doubtKeys.add(key);
    showFeedback('warning', `已标记存疑：${row.channelName}；退回时会带入原因草稿`);
  }
}

/* ---------- 预览 ---------- */

function openPreview(row) {
  if (!row) return
  preview.row = row;
  preview.zoom = 100;
  preview.visible = true;
}

function setZoom(delta) {
  preview.zoom = Math.min(200, Math.max(50, preview.zoom + delta));
}

function locateField() {
  if (!preview.row) return
  focusedField.value = 'identifyQuality';
  preview.visible = false;
  showFeedback('success', '已定位到识别质量字段，低置信热区可在校对台点选');
}

/* ---------- 反馈与键盘 ---------- */

function showFeedback(type, text) {
  feedback.type = type;
  feedback.text = text;
  if (feedbackTimer) clearTimeout(feedbackTimer);
  feedbackTimer = setTimeout(() => { feedback.text = ''; }, 3000);
}

function isEditable(target) {
  if (!target) return false
  const tag = String(target.tagName || '').toLowerCase();
  return tag === 'input' || tag === 'textarea' || tag === 'select' || target.isContentEditable === true
}

function isDialogOpen() {
  return confirming.value || batch.visible || returnForm.visible || preview.visible
}

function onKeydown(event) {
  if (isEditable(event.target)) return
  if ((event.ctrlKey || event.metaKey) && event.key === 'Enter') {
    if (returnForm.visible) {
      event.preventDefault();
      submitReturn();
    } else if (batch.visible && !batch.running && !batch.failedMsg) {
      event.preventDefault();
      runBatch();
    }
    return
  }
  if (isDialogOpen()) return
  const key = String(event.key || '').toLowerCase();
  if (key === 'j') {
    event.preventDefault();
    stepRow(1);
  } else if (key === 'k') {
    event.preventDefault();
    stepRow(-1);
  } else if (key === ' ' || key === 'spacebar') {
    event.preventDefault();
    if (!currentRow.value || !tableRef.value) return
    tableRef.value.toggleRowSelection(currentRow.value);
  } else if (key === 'o') {
    event.preventDefault();
    openPreview(currentRow.value);
  } else if (key === 'p') {
    event.preventDefault();
    confirmPass(currentRow.value);
  } else if (key === 'r') {
    event.preventDefault();
    openReturn(currentRow.value);
  } else if (key === '/') {
    event.preventDefault();
    if (periodRef.value && periodRef.value.focus) periodRef.value.focus();
  }
}

onMounted(() => {
  loadAll();
  window.addEventListener('keydown', onKeydown);
  window.addEventListener('resize', handleResize);
});

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown);
  window.removeEventListener('resize', handleResize);
  if (feedbackTimer) clearTimeout(feedbackTimer);
  if (highlightTimer) clearTimeout(highlightTimer);
});

return (_ctx, _cache) => {
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_date_picker = resolveComponent("el-date-picker");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_popover = resolveComponent("el-popover");
  const _component_el_alert = resolveComponent("el-alert");
  const _component_el_progress = resolveComponent("el-progress");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_input = resolveComponent("el-input");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("section", _hoisted_2, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(channelSegments.value, (seg) => {
        return (openBlock(), createElementBlock("button", {
          key: seg.type,
          type: "button",
          class: normalizeClass(["channel-seg", { 'is-active': query.channel_type === seg.type }]),
          title: `${seg.name}：待复核 ${seg.pending} 条，平均识别质量 ${seg.avgQuality.toFixed(1)}，退回率 ${seg.returnRate.toFixed(1)}%`,
          onClick: $event => (selectChannel(seg.type))
        }, [
          createElementVNode("span", _hoisted_4, toDisplayString(seg.name), 1),
          createElementVNode("span", _hoisted_5, [
            createElementVNode("span", null, "待复核 " + toDisplayString(statLoading.value ? '…' : statError.value ? '—' : seg.pending), 1),
            createElementVNode("span", null, toDisplayString(statLoading.value || statError.value ? '—' : seg.avgQuality.toFixed(1)) + " 分", 1),
            createElementVNode("span", null, "退回 " + toDisplayString(statLoading.value || statError.value ? '—' : seg.returnRate.toFixed(1) + '%'), 1)
          ]),
          createElementVNode("span", _hoisted_6, [
            createElementVNode("span", {
              class: "channel-seg__line",
              style: normalizeStyle({ width: seg.lineWidth + '%' })
            }, null, 4)
          ])
        ], 10, _hoisted_3))
      }), 128))
    ]),
    createElementVNode("section", _hoisted_7, [
      (currentRow.value)
        ? (openBlock(), createElementBlock("div", _hoisted_8, [
            createElementVNode("div", _hoisted_9, [
              createElementVNode("span", {
                class: "batch-card__name",
                title: currentRow.value.channelName
              }, toDisplayString(currentRow.value.channelName), 9, _hoisted_10),
              createElementVNode("span", {
                class: normalizeClass(["status-tag", statusClass(currentRow.value.reviewStatus)])
              }, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    (openBlock(), createBlock(resolveDynamicComponent(statusIcon(currentRow.value.reviewStatus))))
                  ]),
                  _: 1
                }),
                createTextVNode(" " + toDisplayString(currentRow.value.reviewStatus), 1)
              ], 2),
              createElementVNode("span", _hoisted_11, "批次 " + toDisplayString(docIdOf(currentRow.value) || '—'), 1)
            ]),
            createElementVNode("div", _hoisted_12, [
              createElementVNode("span", null, "账期 " + toDisplayString(currentRow.value.periodMonth || '不限'), 1),
              createElementVNode("span", null, "文件 " + toDisplayString(currentRow.value.fileCount) + " 份", 1),
              createElementVNode("span", null, "识别质量 " + toDisplayString(formatScore(currentRow.value.identifyQuality)), 1),
              createElementVNode("span", null, "提交 " + toDisplayString(currentRow.value.submitTime || '—'), 1)
            ])
          ]))
        : (openBlock(), createElementBlock("div", _hoisted_13, "队列为空时，先切到待复核或重置筛选，再选择一条批次")),
      createElementVNode("div", _hoisted_14, [
        createVNode(_component_el_button, {
          icon: unref(Refresh),
          disabled: loading.value,
          onClick: loadAll
        }, {
          default: withCtx(() => [...(_cache[17] || (_cache[17] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["icon", "disabled"]),
        createVNode(_component_el_button, {
          type: "primary",
          icon: unref(CircleCheck),
          disabled: !selectedRows.value.length || acting.value,
          title: selectedRows.value.length ? '二次确认后逐条放行' : '请先在左侧队列勾选批次',
          onClick: openBatchPass
        }, {
          default: withCtx(() => [
            createTextVNode("批量通过" + toDisplayString(selectedRows.value.length ? '(' + selectedRows.value.length + ')' : ''), 1)
          ]),
          _: 1
        }, 8, ["icon", "disabled", "title"])
      ])
    ]),
    (feedback.text)
      ? (openBlock(), createElementBlock("div", {
          key: 0,
          class: normalizeClass(["feedback-bar", 'is-' + feedback.type]),
          role: "status",
          "aria-live": "polite"
        }, toDisplayString(feedback.text), 3))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_15, [
      createElementVNode("section", _hoisted_16, [
        createElementVNode("div", _hoisted_17, [
          _cache[19] || (_cache[19] = createElementVNode("span", { class: "queue-filter__label" }, "采集账期", -1)),
          createVNode(_component_el_date_picker, {
            ref_key: "periodRef",
            ref: periodRef,
            modelValue: query.period_month,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((query.period_month) = $event)),
            type: "month",
            "value-format": "YYYY-MM",
            placeholder: "不限账期",
            clearable: "",
            disabled: loading.value,
            class: "queue-filter__picker",
            onChange: reload
          }, null, 8, ["modelValue", "disabled"]),
          createVNode(_component_el_button, {
            link: "",
            type: "primary",
            disabled: loading.value,
            onClick: resetQuery
          }, {
            default: withCtx(() => [...(_cache[18] || (_cache[18] = [
              createTextVNode("重置", -1)
            ]))]),
            _: 1
          }, 8, ["disabled"]),
          _cache[20] || (_cache[20] = createElementVNode("span", {
            class: "queue-filter__sort",
            title: "识别质量升序，同质量按提交时间倒序"
          }, "识别质量升序 · 提交时间倒序", -1))
        ]),
        createVNode(_component_el_tabs, {
          modelValue: activeTab.value,
          "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((activeTab).value = $event)),
          class: "queue-tabs",
          onTabChange: onTabChange
        }, {
          default: withCtx(() => [
            createVNode(_component_el_tab_pane, {
              label: tabLabel('待复核'),
              name: "待复核"
            }, null, 8, ["label"]),
            createVNode(_component_el_tab_pane, {
              label: tabLabel('复核中'),
              name: "复核中"
            }, null, 8, ["label"]),
            createVNode(_component_el_tab_pane, {
              label: tabLabel('已通过'),
              name: "已通过"
            }, null, 8, ["label"]),
            createVNode(_component_el_tab_pane, {
              label: tabLabel('已退回'),
              name: "已退回"
            }, null, 8, ["label"])
          ]),
          _: 1
        }, 8, ["modelValue"]),
        createElementVNode("div", _hoisted_18, [
          (loading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_19, [
                _cache[22] || (_cache[22] = createElementVNode("span", { class: "queue-loading__hint" }, "正在加载队列…", -1)),
                (openBlock(), createElementBlock(Fragment, null, renderList(5, (n) => {
                  return createElementVNode("div", {
                    key: n,
                    class: "skeleton-row"
                  }, [...(_cache[21] || (_cache[21] = [
                    createElementVNode("span", { class: "skeleton-block skeleton-block--thumb" }, null, -1),
                    createElementVNode("span", { class: "skeleton-block skeleton-block--wide" }, null, -1),
                    createElementVNode("span", { class: "skeleton-block skeleton-block--mid" }, null, -1),
                    createElementVNode("span", { class: "skeleton-block skeleton-block--short" }, null, -1)
                  ]))])
                }), 64))
              ]))
            : (errorMsg.value)
              ? (openBlock(), createElementBlock("div", _hoisted_20, [
                  createVNode(_component_el_icon, { class: "queue-error__icon" }, {
                    default: withCtx(() => [
                      createVNode(unref(WarningFilled))
                    ]),
                    _: 1
                  }),
                  createElementVNode("p", _hoisted_21, "队列取数失败（" + toDisplayString(errorMsg.value) + "）", 1),
                  _cache[24] || (_cache[24] = createElementVNode("p", { class: "queue-error__sub" }, "检查网络后重试，恢复后停留原页签与账期", -1)),
                  createVNode(_component_el_button, {
                    type: "primary",
                    icon: unref(Refresh),
                    onClick: loadAll
                  }, {
                    default: withCtx(() => [...(_cache[23] || (_cache[23] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  }, 8, ["icon"])
                ]))
              : (openBlock(), createBlock(_component_el_table, {
                  key: 2,
                  ref_key: "tableRef",
                  ref: tableRef,
                  data: pageRows.value,
                  "row-key": "__key",
                  height: "100%",
                  border: "",
                  class: "queue-table",
                  "row-class-name": rowClassName,
                  onRowClick: onRowClick,
                  onSelect: onSelect,
                  onSelectAll: onSelectAll
                }, {
                  empty: withCtx(() => [
                    createElementVNode("div", _hoisted_28, [
                      createVNode(_component_el_icon, { class: "queue-empty__icon" }, {
                        default: withCtx(() => [
                          createVNode(unref(DocumentRemove))
                        ]),
                        _: 1
                      }),
                      createElementVNode("p", _hoisted_29, toDisplayString(emptyTitle.value), 1),
                      createElementVNode("p", _hoisted_30, toDisplayString(emptySub.value), 1),
                      createElementVNode("div", _hoisted_31, [
                        createVNode(_component_el_button, {
                          size: "small",
                          type: "primary",
                          onClick: switchToPending
                        }, {
                          default: withCtx(() => [...(_cache[25] || (_cache[25] = [
                            createTextVNode("切到待复核", -1)
                          ]))]),
                          _: 1
                        }),
                        createVNode(_component_el_button, {
                          size: "small",
                          onClick: resetQuery
                        }, {
                          default: withCtx(() => [...(_cache[26] || (_cache[26] = [
                            createTextVNode("重置筛选", -1)
                          ]))]),
                          _: 1
                        })
                      ])
                    ])
                  ]),
                  default: withCtx(() => [
                    createVNode(_component_el_table_column, {
                      type: "selection",
                      width: "42",
                      "reserve-selection": ""
                    }),
                    createVNode(_component_el_table_column, {
                      label: "单据渠道",
                      "min-width": "132",
                      "show-overflow-tooltip": ""
                    }, {
                      default: withCtx((scope) => [
                        createVNode(_component_el_button, {
                          link: "",
                          type: "primary",
                          class: "queue-link",
                          onClick: withModifiers($event => (openPreview(scope.row)), ["stop"])
                        }, {
                          default: withCtx(() => [
                            createTextVNode(toDisplayString(scope.row.channelName), 1)
                          ]),
                          _: 2
                        }, 1032, ["onClick"])
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "渠道类型",
                      width: "96"
                    }, {
                      default: withCtx((scope) => [
                        createElementVNode("span", {
                          class: normalizeClass(["channel-dot", channelDotClass(scope.row.channelType)])
                        }, null, 2),
                        createElementVNode("span", _hoisted_22, toDisplayString(scope.row.channelType), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "采集账期",
                      width: "86"
                    }, {
                      default: withCtx((scope) => [
                        createElementVNode("span", _hoisted_23, toDisplayString(scope.row.periodMonth || '不限'), 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "文件",
                      width: "64",
                      align: "right"
                    }, {
                      default: withCtx((scope) => [
                        createTextVNode(toDisplayString(scope.row.fileCount) + " 份", 1)
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "识别质量",
                      width: "142"
                    }, {
                      default: withCtx((scope) => [
                        createElementVNode("div", _hoisted_24, [
                          createElementVNode("div", _hoisted_25, [
                            createElementVNode("span", {
                              class: normalizeClass(["quality-cell__num", qualityTone(scope.row.identifyQuality)])
                            }, toDisplayString(formatScore(scope.row.identifyQuality)), 3),
                            createElementVNode("span", _hoisted_26, toDisplayString(relativeSubmit(scope.row.submitTime)), 1)
                          ]),
                          createElementVNode("span", _hoisted_27, [
                            createElementVNode("span", {
                              class: normalizeClass(["quality-bar__fill", qualityTone(scope.row.identifyQuality)]),
                              style: normalizeStyle({ width: clampQuality(scope.row.identifyQuality) + '%' })
                            }, null, 6)
                          ])
                        ])
                      ]),
                      _: 1
                    }),
                    createVNode(_component_el_table_column, {
                      label: "复核状态",
                      width: "92"
                    }, {
                      default: withCtx((scope) => [
                        createElementVNode("span", {
                          class: normalizeClass(["status-tag status-tag--sm", statusClass(scope.row.reviewStatus)])
                        }, [
                          createVNode(_component_el_icon, null, {
                            default: withCtx(() => [
                              (openBlock(), createBlock(resolveDynamicComponent(statusIcon(scope.row.reviewStatus))))
                            ]),
                            _: 2
                          }, 1024),
                          createTextVNode(" " + toDisplayString(scope.row.reviewStatus), 1)
                        ], 2)
                      ]),
                      _: 1
                    })
                  ]),
                  _: 1
                }, 8, ["data"]))
        ]),
        createElementVNode("div", _hoisted_32, [
          createElementVNode("div", _hoisted_33, [
            createElementVNode("span", _hoisted_34, "共 " + toDisplayString(total.value) + " 条 · 每页 10 条", 1),
            (selectedRows.value.length)
              ? (openBlock(), createElementBlock("span", _hoisted_35, [
                  createTextVNode(" 已选 " + toDisplayString(selectedRows.value.length) + " 条 ", 1),
                  createVNode(_component_el_button, {
                    link: "",
                    type: "primary",
                    onClick: clearSelection
                  }, {
                    default: withCtx(() => [...(_cache[27] || (_cache[27] = [
                      createTextVNode("清空选择", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : createCommentVNode("", true)
          ]),
          (!loading.value && !errorMsg.value && total.value > 0)
            ? (openBlock(), createBlock(_component_el_pagination, {
                key: 0,
                "current-page": pageNum.value,
                "onUpdate:currentPage": _cache[2] || (_cache[2] = $event => ((pageNum).value = $event)),
                "page-size": pageSize.value,
                total: total.value,
                "pager-count": 7,
                layout: "prev, pager, next",
                background: "",
                disabled: loading.value,
                onCurrentChange: onPageChange
              }, null, 8, ["current-page", "page-size", "total", "disabled"]))
            : createCommentVNode("", true)
        ])
      ]),
      createElementVNode("aside", _hoisted_36, [
        (currentRow.value)
          ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
              createElementVNode("div", _hoisted_37, [
                createElementVNode("div", _hoisted_38, [
                  createElementVNode("strong", null, "第 " + toDisplayString(positionIndex.value) + " 条 / 共 " + toDisplayString(total.value) + " 条", 1),
                  createElementVNode("span", null, "本渠道已处理 " + toDisplayString(channelProcessed.value) + " 条", 1)
                ]),
                createElementVNode("div", _hoisted_39, [
                  createVNode(_component_el_button, {
                    size: "small",
                    icon: unref(ArrowLeft),
                    disabled: !hasPrev.value,
                    onClick: _cache[3] || (_cache[3] = $event => (stepRow(-1)))
                  }, {
                    default: withCtx(() => [...(_cache[28] || (_cache[28] = [
                      createTextVNode("上一条", -1)
                    ]))]),
                    _: 1
                  }, 8, ["icon", "disabled"]),
                  createVNode(_component_el_button, {
                    size: "small",
                    disabled: !hasNext.value,
                    onClick: _cache[4] || (_cache[4] = $event => (stepRow(1)))
                  }, {
                    default: withCtx(() => [
                      _cache[29] || (_cache[29] = createTextVNode(" 下一条 ", -1)),
                      createVNode(_component_el_icon, { class: "el-icon--right" }, {
                        default: withCtx(() => [
                          createVNode(unref(ArrowRight))
                        ]),
                        _: 1
                      })
                    ]),
                    _: 1
                  }, 8, ["disabled"])
                ])
              ]),
              createElementVNode("div", _hoisted_40, [
                createElementVNode("canvas", {
                  ref_key: "canvasRef",
                  ref: canvasRef,
                  class: "proof-canvas",
                  "aria-label": "单据票面模拟件"
                }, null, 512),
                (openBlock(true), createElementBlock(Fragment, null, renderList(hotspots.value, (spot) => {
                  return (openBlock(), createElementBlock("button", {
                    key: spot.key,
                    type: "button",
                    class: normalizeClass(["hotspot", spot.tone]),
                    style: normalizeStyle(spotStyle(spot)),
                    title: `${spot.label} 置信度 ${spot.conf}`,
                    onClick: $event => (focusField(spot.field))
                  }, [
                    createElementVNode("span", _hoisted_42, toDisplayString(spot.label) + " " + toDisplayString(spot.conf), 1)
                  ], 14, _hoisted_41))
                }), 128))
              ]),
              createElementVNode("div", _hoisted_43, [
                createVNode(_component_el_button, {
                  link: "",
                  type: "primary",
                  icon: unref(ZoomIn),
                  onClick: _cache[5] || (_cache[5] = $event => (openPreview(currentRow.value)))
                }, {
                  default: withCtx(() => [...(_cache[30] || (_cache[30] = [
                    createTextVNode("看大图", -1)
                  ]))]),
                  _: 1
                }, 8, ["icon"]),
                _cache[32] || (_cache[32] = createElementVNode("span", { class: "proof-toolbar__tip" }, "低置信字段已在票面上标出", -1)),
                createVNode(_component_el_popover, {
                  placement: "top-end",
                  width: 252,
                  trigger: "click"
                }, {
                  reference: withCtx(() => [
                    createVNode(_component_el_button, {
                      link: "",
                      icon: unref(QuestionFilled)
                    }, {
                      default: withCtx(() => [...(_cache[31] || (_cache[31] = [
                        createTextVNode("快捷键", -1)
                      ]))]),
                      _: 1
                    }, 8, ["icon"])
                  ]),
                  default: withCtx(() => [
                    createElementVNode("div", _hoisted_44, [
                      (openBlock(), createElementBlock(Fragment, null, renderList(SHORTCUTS, (item) => {
                        return createElementVNode("div", {
                          key: item.key,
                          class: "shortcut-row"
                        }, [
                          createElementVNode("kbd", null, toDisplayString(item.key), 1),
                          createElementVNode("span", null, toDisplayString(item.label), 1)
                        ])
                      }), 64))
                    ])
                  ]),
                  _: 1
                })
              ]),
              (isDoubt.value)
                ? (openBlock(), createElementBlock("div", _hoisted_45, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(Flag))
                      ]),
                      _: 1
                    }),
                    _cache[33] || (_cache[33] = createTextVNode(" 已标记存疑，退回时会带入原因草稿 ", -1))
                  ]))
                : createCommentVNode("", true),
              createElementVNode("div", _hoisted_46, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(fieldList.value, (field) => {
                  return (openBlock(), createElementBlock("div", {
                    key: field.key,
                    class: normalizeClass(["field-row", { 'is-focused': focusedField.value === field.key, 'is-low': field.low }])
                  }, [
                    createElementVNode("span", _hoisted_47, toDisplayString(field.label), 1),
                    createElementVNode("span", {
                      class: normalizeClass(["field-row__value", field.cls])
                    }, toDisplayString(field.value), 3),
                    (field.low)
                      ? (openBlock(), createElementBlock("span", _hoisted_48, "低置信"))
                      : createCommentVNode("", true)
                  ], 2))
                }), 128))
              ]),
              createElementVNode("div", _hoisted_49, [
                createVNode(_component_el_button, {
                  plain: "",
                  type: "warning",
                  icon: unref(Flag),
                  disabled: rowLocked.value,
                  onClick: markDoubt
                }, {
                  default: withCtx(() => [...(_cache[34] || (_cache[34] = [
                    createTextVNode("标记存疑", -1)
                  ]))]),
                  _: 1
                }, 8, ["icon", "disabled"]),
                createVNode(_component_el_button, {
                  plain: "",
                  type: "danger",
                  icon: unref(CircleClose),
                  disabled: rowLocked.value || acting.value,
                  onClick: _cache[6] || (_cache[6] = $event => (openReturn(currentRow.value)))
                }, {
                  default: withCtx(() => [...(_cache[35] || (_cache[35] = [
                    createTextVNode("退回", -1)
                  ]))]),
                  _: 1
                }, 8, ["icon", "disabled"]),
                createVNode(_component_el_button, {
                  type: "primary",
                  icon: unref(CircleCheck),
                  disabled: rowLocked.value || acting.value,
                  loading: acting.value,
                  onClick: _cache[7] || (_cache[7] = $event => (confirmPass(currentRow.value)))
                }, {
                  default: withCtx(() => [...(_cache[36] || (_cache[36] = [
                    createTextVNode("通过", -1)
                  ]))]),
                  _: 1
                }, 8, ["icon", "disabled", "loading"])
              ]),
              (rowLocked.value)
                ? (openBlock(), createElementBlock("p", _hoisted_50, "该批次已" + toDisplayString(currentRow.value.reviewStatus) + "，不可再复核", 1))
                : createCommentVNode("", true)
            ], 64))
          : (openBlock(), createElementBlock("div", _hoisted_51, [
              createVNode(_component_el_icon, { class: "proof-empty__icon" }, {
                default: withCtx(() => [
                  createVNode(unref(DocumentRemove))
                ]),
                _: 1
              }),
              _cache[37] || (_cache[37] = createElementVNode("p", { class: "proof-empty__title" }, "从左侧选一条批次", -1)),
              _cache[38] || (_cache[38] = createElementVNode("p", { class: "proof-empty__sub" }, "选中后这里显示票面、十个字段与复核动作", -1))
            ]))
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: batch.visible,
      "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((batch.visible) = $event)),
      title: "批量通过确认",
      width: "480px",
      class: "focus-dialog",
      "close-on-click-modal": false,
      "close-on-press-escape": !batch.running,
      "show-close": !batch.running
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          disabled: batch.running,
          onClick: _cache[8] || (_cache[8] = $event => (batch.visible = false))
        }, {
          default: withCtx(() => [
            createTextVNode(toDisplayString(batch.failedMsg ? '关闭' : '取消'), 1)
          ]),
          _: 1
        }, 8, ["disabled"]),
        (!batch.failedMsg)
          ? (openBlock(), createBlock(_component_el_button, {
              key: 0,
              type: "primary",
              loading: batch.running,
              disabled: batch.running,
              onClick: runBatch
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(batch.running ? '正在提交 ' + batch.done + '/' + batch.total : '确认通过 ' + batch.total + ' 条'), 1)
              ]),
              _: 1
            }, 8, ["loading", "disabled"]))
          : createCommentVNode("", true)
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_52, [
          createElementVNode("div", _hoisted_53, [
            _cache[39] || (_cache[39] = createElementVNode("span", null, "选中条数", -1)),
            createElementVNode("strong", null, toDisplayString(batch.total) + " 条", 1)
          ]),
          createElementVNode("div", _hoisted_54, [
            _cache[40] || (_cache[40] = createElementVNode("span", null, "涉及渠道", -1)),
            createElementVNode("strong", null, toDisplayString(batchInfo.value.channels || '—'), 1)
          ]),
          createElementVNode("div", _hoisted_55, [
            _cache[41] || (_cache[41] = createElementVNode("span", null, "最低识别质量", -1)),
            createElementVNode("strong", {
              class: normalizeClass(qualityTone(batchInfo.value.minQ))
            }, toDisplayString(formatScore(batchInfo.value.minQ)), 3)
          ])
        ]),
        createVNode(_component_el_alert, {
          type: "warning",
          closable: false,
          "show-icon": "",
          title: "通过后批次直接入库，不可在本页撤回；低质量批次建议先核对票面。"
        }),
        (batch.running || batch.done > 0)
          ? (openBlock(), createElementBlock("div", _hoisted_56, [
              createElementVNode("div", _hoisted_57, [
                _cache[42] || (_cache[42] = createElementVNode("span", null, "提交进度", -1)),
                createElementVNode("span", null, toDisplayString(batch.done) + " / " + toDisplayString(batch.total), 1)
              ]),
              createVNode(_component_el_progress, {
                percentage: batchPercent.value,
                "stroke-width": 8,
                status: batch.failedMsg ? 'exception' : undefined
              }, null, 8, ["percentage", "status"])
            ]))
          : createCommentVNode("", true),
        (batch.failedMsg)
          ? (openBlock(), createBlock(_component_el_alert, {
              key: 1,
              type: "error",
              closable: false,
              "show-icon": "",
              title: batch.failedMsg
            }, null, 8, ["title"]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["modelValue", "close-on-press-escape", "show-close"]),
    createVNode(_component_el_dialog, {
      modelValue: returnForm.visible,
      "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((returnForm.visible) = $event)),
      title: "退回原因",
      width: "520px",
      class: "focus-dialog",
      "close-on-click-modal": false
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          disabled: returnForm.submitting,
          onClick: _cache[11] || (_cache[11] = $event => (returnForm.visible = false))
        }, {
          default: withCtx(() => [...(_cache[43] || (_cache[43] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }, 8, ["disabled"]),
        createVNode(_component_el_button, {
          type: "danger",
          loading: returnForm.submitting,
          disabled: returnForm.note.trim().length < 10,
          onClick: submitReturn
        }, {
          default: withCtx(() => [...(_cache[44] || (_cache[44] = [
            createTextVNode("确认退回", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "disabled"])
      ]),
      default: withCtx(() => [
        (returnForm.row)
          ? (openBlock(), createElementBlock("div", _hoisted_58, [
              createElementVNode("span", _hoisted_59, toDisplayString(returnForm.row.channelName), 1),
              createElementVNode("span", null, toDisplayString(returnForm.row.periodMonth), 1),
              createElementVNode("span", null, "识别质量 " + toDisplayString(formatScore(returnForm.row.identifyQuality)), 1),
              createElementVNode("span", null, toDisplayString(returnForm.row.fileCount) + " 份", 1)
            ]))
          : createCommentVNode("", true),
        createElementVNode("div", _hoisted_60, [
          (openBlock(), createElementBlock(Fragment, null, renderList(QUICK_REASONS, (reason) => {
            return createElementVNode("button", {
              key: reason,
              type: "button",
              class: "quick-reason",
              onClick: $event => (appendReason(reason))
            }, toDisplayString(reason), 9, _hoisted_61)
          }), 64))
        ]),
        createVNode(_component_el_input, {
          modelValue: returnForm.note,
          "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((returnForm.note) = $event)),
          type: "textarea",
          rows: 4,
          maxlength: "500",
          "show-word-limit": "",
          placeholder: "写清缺什么、由谁补采；不少于 10 个字，会写入异常说明"
        }, null, 8, ["modelValue"]),
        createElementVNode("p", {
          class: normalizeClass(["return-tip", { 'is-invalid': returnForm.note.trim().length < 10 }])
        }, " 当前 " + toDisplayString(returnForm.note.trim().length) + " 字，至少 10 字才能提交；退回后批次移到「已退回」页签。 ", 3)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: preview.visible,
      "onUpdate:modelValue": _cache[16] || (_cache[16] = $event => ((preview.visible) = $event)),
      title: "OCR 原件预览",
      width: "90%",
      top: "4vh",
      class: "focus-dialog focus-dialog--preview",
      onOpened: drawPreview
    }, {
      footer: withCtx(() => [
        _cache[49] || (_cache[49] = createElementVNode("span", { class: "preview-foot" }, "票面由 Canvas 与 DOM 热区绘制，无位图资源；低置信字段可点选定位。", -1)),
        createVNode(_component_el_button, {
          type: "primary",
          onClick: _cache[15] || (_cache[15] = $event => (preview.visible = false))
        }, {
          default: withCtx(() => [...(_cache[48] || (_cache[48] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_62, [
          createElementVNode("span", _hoisted_63, toDisplayString(preview.row ? preview.row.channelName : ''), 1),
          createElementVNode("div", _hoisted_64, [
            createVNode(_component_el_button, {
              size: "small",
              disabled: preview.zoom <= 50,
              onClick: _cache[13] || (_cache[13] = $event => (setZoom(-25)))
            }, {
              default: withCtx(() => [...(_cache[45] || (_cache[45] = [
                createTextVNode("缩小", -1)
              ]))]),
              _: 1
            }, 8, ["disabled"]),
            createElementVNode("span", _hoisted_65, toDisplayString(preview.zoom) + "%", 1),
            createVNode(_component_el_button, {
              size: "small",
              disabled: preview.zoom >= 200,
              onClick: _cache[14] || (_cache[14] = $event => (setZoom(25)))
            }, {
              default: withCtx(() => [...(_cache[46] || (_cache[46] = [
                createTextVNode("放大", -1)
              ]))]),
              _: 1
            }, 8, ["disabled"]),
            createVNode(_component_el_button, {
              size: "small",
              type: "primary",
              plain: "",
              onClick: locateField
            }, {
              default: withCtx(() => [...(_cache[47] || (_cache[47] = [
                createTextVNode("定位到字段", -1)
              ]))]),
              _: 1
            })
          ])
        ]),
        createElementVNode("div", _hoisted_66, [
          createElementVNode("canvas", {
            ref_key: "previewCanvasRef",
            ref: previewCanvasRef,
            class: "preview-canvas",
            "aria-label": "票面预览"
          }, null, 512)
        ])
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-10630d43"]]);

export { Page, Page as default };

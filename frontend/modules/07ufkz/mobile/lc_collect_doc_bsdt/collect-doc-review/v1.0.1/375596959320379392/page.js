const { ref, reactive, computed, watch, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createVNode, createElementVNode, Fragment, renderList, normalizeClass, toDisplayString, withCtx, createCommentVNode, createTextVNode, createBlock, withModifiers, normalizeStyle, nextTick  } = window.__HC_VUE__ || {};
const { useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "m-page collect-doc-review-m" };
const _hoisted_2 = {
  class: "m-summary",
  "aria-label": "复核概览"
};
const _hoisted_3 = { class: "m-summary__label" };
const _hoisted_4 = {
  class: "m-channels",
  "aria-label": "单据渠道筛选"
};
const _hoisted_5 = ["onClick"];
const _hoisted_6 = { class: "m-chip__name" };
const _hoisted_7 = { class: "m-chip__count" };
const _hoisted_8 = { class: "m-filter" };
const _hoisted_9 = { class: "m-filter__value" };
const _hoisted_10 = {
  key: 0,
  class: "m-batchbar"
};
const _hoisted_11 = { class: "m-batchbar__pct" };
const _hoisted_12 = {
  key: 1,
  class: "m-error"
};
const _hoisted_13 = { class: "m-error__title" };
const _hoisted_14 = {
  key: 3,
  class: "m-empty"
};
const _hoisted_15 = { class: "m-empty__title" };
const _hoisted_16 = { class: "m-empty__sub" };
const _hoisted_17 = { class: "m-empty__ops" };
const _hoisted_18 = {
  key: 4,
  class: "m-list"
};
const _hoisted_19 = ["onClick"];
const _hoisted_20 = { class: "m-card__body" };
const _hoisted_21 = { class: "m-card__head" };
const _hoisted_22 = { class: "m-card__name" };
const _hoisted_23 = { class: "m-card__meta" };
const _hoisted_24 = { class: "m-quality" };
const _hoisted_25 = { class: "m-quality__track" };
const _hoisted_26 = {
  key: 5,
  class: "m-pager"
};
const _hoisted_27 = { class: "m-pager__total" };
const _hoisted_28 = { class: "m-actions" };
const _hoisted_29 = { class: "m-actions__count" };
const _hoisted_30 = {
  key: 0,
  class: "m-detail"
};
const _hoisted_31 = { class: "m-detail__head" };
const _hoisted_32 = { class: "m-detail__title-wrap" };
const _hoisted_33 = { class: "m-detail__title" };
const _hoisted_34 = { class: "m-detail__scroll" };
const _hoisted_35 = { class: "m-position" };
const _hoisted_36 = { class: "m-position__ops" };
const _hoisted_37 = ["disabled"];
const _hoisted_38 = ["disabled"];
const _hoisted_39 = { class: "m-canvas-wrap" };
const _hoisted_40 = ["title", "onClick"];
const _hoisted_41 = { class: "m-hotspot__tag" };
const _hoisted_42 = {
  key: 0,
  class: "m-doubt"
};
const _hoisted_43 = { class: "m-fields" };
const _hoisted_44 = { class: "m-field__label" };
const _hoisted_45 = { class: "m-detail__actions" };
const _hoisted_46 = { class: "m-popup" };
const _hoisted_47 = { class: "m-popup__head" };
const _hoisted_48 = { class: "m-popup__target" };
const _hoisted_49 = { class: "m-quick" };
const _hoisted_50 = ["onClick"];
const URL_LIST = '/api/lc/data-service/collect_doc_list';
const URL_STAT = '/api/lc/data-service/collect_doc_stat';
const URL_SAVE = '/lowCode/data/lc_collect_doc_bsdt';

const PAGE_SIZE = 10;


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


const TABS = ['待复核', '复核中', '已通过', '已退回'];
const CHANNELS = ['商场网站', '企业邮箱', '商场小程序', '纸质单据'];
const QUICK_REASONS = ['识别模糊', '页序错乱', '缺页', '金额对不上'];
const router = useRouter();
const loading = ref(false);
const acting = ref(false);
const errorMsg = ref('');
const rows = ref([]);
const total = ref(0);
const serverPaged = ref(true);
const pageNum = ref(1);
const pageSize = ref(PAGE_SIZE);
const activeTab = ref('待复核');
const canvasRef = ref(null);
const focusedField = ref('');

const counts = reactive({ 待复核: 0, 复核中: 0, 已通过: 0, 已退回: 0 });
const countsLoading = ref(true);
const countsError = ref(false);
const statRows = ref([]);
const statLoading = ref(true);
const statError = ref(false);

const query = reactive({ channel_type: 'ALL', period_month: '' });
const selectedMap = reactive(new Map());
const doubtKeys = reactive(new Set());
const detail = reactive({ visible: false, row: null });
const returnForm = reactive({ visible: false, row: null, note: '' });
const monthPicker = reactive({ visible: false });
const batch = reactive({ running: false, total: 0, done: 0 });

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
      period_month: query.period_month,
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
    if (detail.row) {
      const keep = rows.value.find((row) => row.__key === detail.row.__key);
      if (keep) detail.row = keep;
    }
  } catch (err) {
    errorMsg.value = (err && err.message) || '接口异常';
    rows.value = [];
    total.value = 0;
  } finally {
    loading.value = false;
  }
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
          period_month: query.period_month,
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
  pageNum.value = 1;
  selectedMap.clear();
  loadAll();
}

function resetQuery() {
  query.period_month = '';
  query.channel_type = 'ALL';
  pageNum.value = 1;
  selectedMap.clear();
  loadAll();
}

function selectChannel(type) {
  if (query.channel_type === type) return
  query.channel_type = type;
  pageNum.value = 1;
  selectedMap.clear();
  loadAll();
}

function onTabChange() {
  pageNum.value = 1;
  focusedField.value = '';
  selectedMap.clear();
  loadQueue();
}

function onPageChange() {
  loadQueue();
}

function switchToPending() {
  activeTab.value = '待复核';
  pageNum.value = 1;
  loadQueue();
}

function goBack() {
  router.back();
}

const pageRows = computed(() => {
  if (serverPaged.value) return rows.value
  const start = (pageNum.value - 1) * pageSize.value;
  return rows.value.slice(start, start + pageSize.value)
});

const selectedRows = computed(() => Array.from(selectedMap.values()));

const rowLocked = computed(() => !!detail.row && ['已通过', '已退回'].includes(detail.row.reviewStatus));

const isDoubt = computed(() => !!detail.row && doubtKeys.has(detail.row.__key));

const batchPercent = computed(() => (batch.total ? Math.round((batch.done / batch.total) * 100) : 0));

function docIdOf(row) {
  if (!row) return ''
  return row.id || row.docId || row.doc_id || ''
}

function rowKeyOf(row) {
  return row && row.__key ? row.__key : ''
}

function isLocked(row) {
  return ['已通过', '已退回'].includes(row.reviewStatus)
}

function toggleSelect(row) {
  const key = rowKeyOf(row);
  if (selectedMap.has(key)) selectedMap.delete(key);
  else selectedMap.set(key, row);
}

const positionIndex = computed(() => {
  if (!detail.row) return 0
  const index = pageRows.value.findIndex((row) => row.__key === detail.row.__key);
  if (index < 0) return 0
  return (pageNum.value - 1) * pageSize.value + index + 1
});

const hasPrev = computed(() => positionIndex.value > 1);
const hasNext = computed(() => positionIndex.value > 0 && positionIndex.value < total.value);

async function stepRow(delta) {
  const index = pageRows.value.findIndex((row) => detail.row && row.__key === detail.row.__key);
  if (index < 0) return
  const next = index + delta;
  if (next >= 0 && next < pageRows.value.length) {
    openDetail(pageRows.value[next]);
    return
  }
  const targetPage = pageNum.value + delta;
  if (targetPage < 1 || targetPage > Math.max(1, Math.ceil(total.value / pageSize.value))) return
  pageNum.value = targetPage;
  await loadQueue();
  if (!pageRows.value.length) return
  openDetail(delta > 0 ? pageRows.value[0] : pageRows.value[pageRows.value.length - 1]);
}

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
    return { type: name, name, cnt, pending, avgQuality: avg, returnRate: cnt ? (returned / cnt) * 100 : 0 }
  });
  const allSeg = {
    type: 'ALL',
    name: '全部渠道',
    cnt: all.cnt,
    pending: all.pending,
    avgQuality: all.cnt ? all.weighted / all.cnt : 0,
    returnRate: all.cnt ? (all.returned / all.cnt) * 100 : 0
  };
  return [allSeg, ...segments]
});

const summary = computed(() => {
  const allSeg = channelSegments.value[0];
  return [
    { label: '待复核', value: countsLoading.value ? '…' : allSeg.pending, cls: '' },
    { label: '平均质量', value: statLoading.value || statError.value ? '—' : allSeg.avgQuality.toFixed(1), cls: 'is-primary' },
    { label: '退回率', value: statLoading.value || statError.value ? '—' : allSeg.returnRate.toFixed(1) + '%', cls: 'is-danger' },
    { label: '已通过', value: countsLoading.value ? '…' : counts['已通过'], cls: 'is-success' }
  ]
});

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
const emptySub = computed(() => `渠道 ${query.channel_type === 'ALL' ? '全部渠道' : query.channel_type} · ${query.period_month || '不限账期'}`);

const monthColumns = computed(() => {
  const now = new Date();
  const list = [{ text: '不限账期', value: '' }];
  for (let i = 0; i < 12; i += 1) {
    const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
    const value = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    list.push({ text: value, value });
  }
  return list
});

function onMonthConfirm(payload) {
  const picked = Array.isArray(payload) ? payload[0] : (payload && payload.selectedValues ? payload.selectedValues[0] : '');
  query.period_month = picked || '';
  monthPicker.visible = false;
  reload();
}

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

function relativeSubmit(value) {
  const time = toTime(value);
  if (!time) return value || '—'
  const diff = Date.now() - time;
  if (diff < 0) return String(value)
  const hours = Math.floor(diff / 3600000);
  if (hours < 1) return '刚刚提交'
  if (hours < 24) return `${hours} 小时前`
  const days = Math.floor(hours / 24);
  if (days < 30) return `${days} 天前`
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

const fieldList = computed(() => {
  const row = detail.row;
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
  const row = detail.row;
  if (!row) return []
  const q = Number(row.identifyQuality || 0);
  const base = Math.min(0.99, Math.max(0.42, q / 100 - 0.08));
  return [
    { key: 'account', field: 'accountList', short: '账号', label: '账号置信', conf: Math.max(0.4, base - 0.06).toFixed(2), tone: base - 0.06 < 0.7 ? 'is-danger' : 'is-warning', top: 26.3, left: 3.9, width: 73.9, height: 6.7 },
    { key: 'amount', field: 'identifyQuality', short: '金额', label: '金额置信', conf: base.toFixed(2), tone: qualityTone(q), top: 32.9, left: 78.3, width: 17.8, height: 6.7 },
    { key: 'stamp', field: 'reviewStatus', short: '签章', label: '签章置信', conf: Math.max(0.35, base - 0.12).toFixed(2), tone: base - 0.12 < 0.7 ? 'is-danger' : 'is-warning', top: 62.5, left: 70, width: 16.7, height: 12.5 }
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

function openDetail(row) {
  detail.row = row;
  detail.visible = true;
  focusedField.value = '';
  nextTick(drawProof);
}

function paintReceipt(canvas, row, displayWidth) {
  if (!canvas || !row) return
  const dpr = window.devicePixelRatio || 1;
  const W = 360;
  const H = 480;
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
  ctx.fillRect(1, 1, W - 2, 44);

  ctx.textAlign = 'left';
  ctx.textBaseline = 'alphabetic';
  ctx.font = '600 12px "PingFang SC", "Microsoft YaHei", sans-serif';
  ctx.fillStyle = '#F5F8FC';
  ctx.fillText('单据批次票面', 14, 22);
  ctx.font = '400 12px "PingFang SC", "Microsoft YaHei", sans-serif';
  ctx.fillStyle = '#7FB6E8';
  ctx.fillText('版式模拟件 · 非真实扫描件', 14, 36);
  ctx.textAlign = 'right';
  ctx.fillStyle = '#7FB6E8';
  ctx.fillText(`第 1 页 / 共 ${pages} 页`, W - 14, 34);

  ctx.textAlign = 'left';
  ctx.font = '600 12px "PingFang SC", "Microsoft YaHei", sans-serif';
  ctx.fillStyle = '#06122A';
  ctx.fillText(String(row.channelName || '未命名渠道'), 14, 66);
  ctx.font = '400 12px "PingFang SC", "Microsoft YaHei", sans-serif';
  ctx.fillStyle = '#5B6B82';
  ctx.fillText(`${row.periodMonth || '不限账期'} · ${row.fileCount} 份 · ${row.channelType}`, 14, 82);

  const bx = 236;
  const by = 54;
  const bw = 110;
  const bh = 34;
  const toneBg = q < 70 ? 'rgba(194,75,75,.12)' : q <= 90 ? 'rgba(217,138,31,.12)' : 'rgba(46,158,91,.12)';
  ctx.fillStyle = toneBg;
  ctx.fillRect(bx, by, bw, bh);
  ctx.strokeStyle = tone;
  ctx.strokeRect(bx + 0.5, by + 0.5, bw - 1, bh - 1);
  ctx.font = '400 12px "PingFang SC", "Microsoft YaHei", sans-serif';
  ctx.fillStyle = '#5B6B82';
  ctx.fillText('识别质量', bx + 8, by + 12);
  ctx.font = '700 15px "DIN Alternate", "PingFang SC", monospace';
  ctx.fillStyle = tone;
  ctx.fillText(q.toFixed(1), bx + 8, by + 29);
  ctx.font = '400 12px "PingFang SC", "Microsoft YaHei", sans-serif';
  ctx.fillStyle = '#5B6B82';
  ctx.fillText(q < 70 ? '需核对' : q <= 90 ? '建议抽核' : '可放行', bx + 62, by + 28);

  const left = 14;
  const right = W - 14;
  const col1 = 210;
  const col2 = 280;
  ctx.fillStyle = '#E3ECF7';
  ctx.fillRect(left, 104, right - left, 22);
  ctx.font = '600 12px "PingFang SC", "Microsoft YaHei", sans-serif';
  ctx.fillStyle = '#0B2A52';
  ctx.fillText('项目', left + 8, 119);
  ctx.fillText('数量', 232, 119);
  ctx.textAlign = 'right';
  ctx.fillText('金额', right - 8, 119);
  ctx.textAlign = 'left';

  const labels = ['登录账号明细', '订单金额合计', '签章页', '附件清单'];
  const counts = [`${row.fileCount} 个`, '1 项', '1 枚', `${Math.max(1, Math.ceil(row.fileCount / 2))} 份`];
  const amount = (Number(row.fileCount || 0) * 3180.5).toFixed(2);
  const amounts = ['—', amount, '—', '—'];
  for (let i = 0; i < 4; i += 1) {
    const y = 126 + i * 32;
    ctx.strokeStyle = '#E3ECF7';
    ctx.beginPath();
    ctx.moveTo(left, y + 32);
    ctx.lineTo(right, y + 32);
    ctx.stroke();
    ctx.font = '400 12px "PingFang SC", "Microsoft YaHei", sans-serif';
    ctx.fillStyle = '#06122A';
    ctx.fillText(labels[i], left + 8, y + 21);
    ctx.fillStyle = '#5B6B82';
    ctx.fillText(counts[i], 232, y + 21);
    ctx.textAlign = 'right';
    ctx.fillStyle = i === 1 ? '#06122A' : '#5B6B82';
    ctx.fillText(amounts[i], right - 8, y + 21);
    ctx.textAlign = 'left';
  }

  if (q < 90) {
    ctx.setLineDash([3, 2]);
    ctx.strokeStyle = tone;
    ctx.lineWidth = 1.2;
    ctx.strokeRect(col2 + 2, 126 + 32 + 6, right - col2 - 12, 20);
    ctx.setLineDash([]);
  }
  if (q < 70) {
    ctx.setLineDash([3, 2]);
    ctx.strokeStyle = '#C24B4B';
    ctx.lineWidth = 1.2;
    ctx.strokeRect(left + 3, 126 + 6, col1 - left - 6, 20);
    ctx.setLineDash([]);
  }

  ctx.beginPath();
  ctx.arc(282, 330, 30, 0, Math.PI * 2);
  ctx.fillStyle = 'rgba(194,75,75,.06)';
  ctx.fill();
  ctx.setLineDash([4, 3]);
  ctx.strokeStyle = '#C24B4B';
  ctx.lineWidth = 1.5;
  ctx.stroke();
  ctx.setLineDash([]);
  ctx.textAlign = 'center';
  ctx.font = '600 12px "PingFang SC", "Microsoft YaHei", sans-serif';
  ctx.fillStyle = '#C24B4B';
  ctx.fillText('复核', 282, 327);
  ctx.fillText(row.reviewStatus === '已通过' ? '通过' : row.reviewStatus === '已退回' ? '退回' : '待定', 282, 342);
  ctx.textAlign = 'left';

  ctx.strokeStyle = '#E3ECF7';
  ctx.beginPath();
  ctx.moveTo(left, 396);
  ctx.lineTo(right, 396);
  ctx.stroke();

  ctx.font = '400 12px "PingFang SC", "Microsoft YaHei", sans-serif';
  ctx.fillStyle = '#5B6B82';
  ctx.fillText('识别人：OCR 引擎 · 复核人：数据工程师', left, 414);
  ctx.textAlign = 'right';
  ctx.fillText(`批次 ${docIdOf(row) || '—'}`, right, 414);
  ctx.textAlign = 'left';
  ctx.fillStyle = '#7FB6E8';
  ctx.fillText('虚线为低置信字段，点击热区可定位', left, 434);
}

function drawProof() {
  nextTick(() => {
    const canvas = canvasRef.value;
    if (!canvas || !detail.row) return
    const wrap = canvas.parentElement;
    const width = wrap ? wrap.clientWidth : 320;
    paintReceipt(canvas, detail.row, width);
  });
}

watch(
  () => detail.row && detail.row.__key,
  () => {
    if (detail.visible) drawProof();
  }
);

function handleResize() {
  if (detail.visible) drawProof();
}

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
  if (!row || rowLocked.value || acting.value) return
  showConfirmDialog({
    title: '复核确认',
    message: `确认通过「${row.channelName}」？账期 ${row.periodMonth || '不限'}，质量 ${formatScore(row.identifyQuality)}。通过后直接入库，不可在本页撤回。`,
    confirmButtonText: '通过并入库',
    cancelButtonText: '再看看'
  })
    .then(async () => {
      acting.value = true;
      try {
        await submitReview(row, '已通过', '');
        selectedMap.delete(row.__key);
        detail.visible = false;
        showToast('复核通过，已入库');
        await loadAll();
      } catch (err) {
        showToast(`提交失败：${(err && err.message) || '接口异常'}`);
      } finally {
        acting.value = false;
      }
    })
    .catch(() => {});
}

function openBatchPass() {
  if (!selectedRows.value.length) {
    showToast('请先勾选要批量通过的批次');
    return
  }
  if (acting.value || batch.running) return
  const list = selectedRows.value.slice();
  const channels = Array.from(new Set(list.map((row) => row.channelName))).join('、');
  const minQ = Math.min(...list.map((row) => Number(row.identifyQuality || 0)));
  showConfirmDialog({
    title: '批量通过确认',
    message: `本次将放行 ${list.length} 条批次，涉及渠道：${channels}，最低识别质量 ${formatScore(minQ)}。通过后直接入库，不可在本页撤回。`,
    confirmButtonText: `确认通过 ${list.length} 条`,
    cancelButtonText: '取消'
  })
    .then(() => runBatch(list))
    .catch(() => {});
}

async function runBatch(list) {
  batch.running = true;
  batch.total = list.length;
  batch.done = 0;
  acting.value = true;
  let failed = '';
  for (const row of list) {
    try {
      await submitReview(row, '已通过', '');
      batch.done += 1;
      selectedMap.delete(row.__key);
    } catch (err) {
      failed = `「${row.channelName}」提交失败：${(err && err.message) || '接口异常'}`;
      break
    }
  }
  batch.running = false;
  acting.value = false;
  if (failed) {
    showToast(failed);
    await loadAll();
    return
  }
  showToast(`批量通过 ${batch.done} 条`);
  await loadAll();
}

function openReturn(row) {
  if (!row || rowLocked.value) return
  returnForm.row = row;
  returnForm.note = doubtKeys.has(row.__key) ? '识别质量偏低，需退回重采：' : '';
  returnForm.visible = true;
}

function appendReason(reason) {
  const text = returnForm.note.trim();
  if (text.includes(reason)) return
  returnForm.note = (text ? text + '；' : '') + reason;
}

function submitReturn() {
  const note = returnForm.note.trim();
  if (note.length < 10) {
    showToast('退回原因不少于 10 个字');
    return
  }
  if (!returnForm.row) return
  const row = returnForm.row;
  showConfirmDialog({
    title: '退回确认',
    message: `确认退回「${row.channelName}」？异常说明会写入并通知提交人，批次移到「已退回」页签。`,
    confirmButtonText: '确认退回',
    cancelButtonText: '取消'
  })
    .then(async () => {
      acting.value = true;
      try {
        await submitReview(row, '已退回', note);
        returnForm.visible = false;
        detail.visible = false;
        doubtKeys.delete(row.__key);
        selectedMap.clear();
        showToast('已退回，已写入异常说明');
        activeTab.value = '已退回';
        pageNum.value = 1;
        await loadAll();
      } catch (err) {
        showToast(`退回失败：${(err && err.message) || '接口异常'}`);
      } finally {
        acting.value = false;
      }
    })
    .catch(() => {});
}

function markDoubt() {
  if (!detail.row || rowLocked.value) return
  const key = detail.row.__key;
  if (doubtKeys.has(key)) {
    doubtKeys.delete(key);
    showToast('已取消存疑标记');
  } else {
    doubtKeys.add(key);
    showToast('已标记存疑，退回时带入原因草稿');
  }
}

onMounted(() => {
  loadAll();
  window.addEventListener('resize', handleResize);
});

onBeforeUnmount(() => {
  window.removeEventListener('resize', handleResize);
});

return (_ctx, _cache) => {
  const _component_van_nav_bar = resolveComponent("van-nav-bar");
  const _component_van_tab = resolveComponent("van-tab");
  const _component_van_tabs = resolveComponent("van-tabs");
  const _component_van_icon = resolveComponent("van-icon");
  const _component_van_button = resolveComponent("van-button");
  const _component_van_loading = resolveComponent("van-loading");
  const _component_van_checkbox = resolveComponent("van-checkbox");
  const _component_van_pagination = resolveComponent("van-pagination");
  const _component_van_popup = resolveComponent("van-popup");
  const _component_van_field = resolveComponent("van-field");
  const _component_van_picker = resolveComponent("van-picker");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createVNode(_component_van_nav_bar, {
      title: "单据识别复核台",
      "left-arrow": "",
      class: "m-nav",
      onClickLeft: goBack
    }),
    createElementVNode("section", _hoisted_2, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(summary.value, (item) => {
        return (openBlock(), createElementBlock("div", {
          key: item.label,
          class: "m-summary__item"
        }, [
          createElementVNode("span", {
            class: normalizeClass(["m-summary__value", item.cls])
          }, toDisplayString(item.value), 3),
          createElementVNode("span", _hoisted_3, toDisplayString(item.label), 1)
        ]))
      }), 128))
    ]),
    createElementVNode("section", _hoisted_4, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(channelSegments.value, (seg) => {
        return (openBlock(), createElementBlock("button", {
          key: seg.type,
          type: "button",
          class: normalizeClass(["m-chip", { 'is-active': query.channel_type === seg.type }]),
          onClick: $event => (selectChannel(seg.type))
        }, [
          createElementVNode("span", _hoisted_6, toDisplayString(seg.name), 1),
          createElementVNode("span", _hoisted_7, toDisplayString(statLoading.value ? '…' : statError.value ? '—' : seg.pending), 1)
        ], 10, _hoisted_5))
      }), 128))
    ]),
    createElementVNode("div", _hoisted_8, [
      createElementVNode("button", {
        type: "button",
        class: "m-filter__period",
        onClick: _cache[0] || (_cache[0] = $event => (monthPicker.visible = true))
      }, [
        _cache[15] || (_cache[15] = createElementVNode("span", { class: "m-filter__label" }, "采集账期", -1)),
        createElementVNode("span", _hoisted_9, toDisplayString(query.period_month || '不限账期'), 1)
      ]),
      createElementVNode("button", {
        type: "button",
        class: "m-filter__reset",
        onClick: resetQuery
      }, "重置")
    ]),
    createVNode(_component_van_tabs, {
      active: activeTab.value,
      "onUpdate:active": _cache[1] || (_cache[1] = $event => ((activeTab).value = $event)),
      class: "m-tabs",
      sticky: "",
      onChange: onTabChange
    }, {
      default: withCtx(() => [
        createVNode(_component_van_tab, {
          title: tabLabel('待复核'),
          name: "待复核"
        }, null, 8, ["title"]),
        createVNode(_component_van_tab, {
          title: tabLabel('复核中'),
          name: "复核中"
        }, null, 8, ["title"]),
        createVNode(_component_van_tab, {
          title: tabLabel('已通过'),
          name: "已通过"
        }, null, 8, ["title"]),
        createVNode(_component_van_tab, {
          title: tabLabel('已退回'),
          name: "已退回"
        }, null, 8, ["title"])
      ]),
      _: 1
    }, 8, ["active"]),
    (batch.running)
      ? (openBlock(), createElementBlock("div", _hoisted_10, [
          createElementVNode("span", null, "正在提交 " + toDisplayString(batch.done) + " / " + toDisplayString(batch.total), 1),
          createElementVNode("span", _hoisted_11, toDisplayString(batchPercent.value) + "%", 1)
        ]))
      : createCommentVNode("", true),
    (errorMsg.value)
      ? (openBlock(), createElementBlock("div", _hoisted_12, [
          createVNode(_component_van_icon, {
            name: "warning-o",
            size: "28",
            class: "m-error__icon"
          }),
          createElementVNode("p", _hoisted_13, "队列取数失败（" + toDisplayString(errorMsg.value) + "）", 1),
          _cache[17] || (_cache[17] = createElementVNode("p", { class: "m-error__sub" }, "检查网络后重试，恢复后仍停留在原页签", -1)),
          createVNode(_component_van_button, {
            class: "m-btn m-btn--inline",
            type: "primary",
            onClick: loadAll
          }, {
            default: withCtx(() => [...(_cache[16] || (_cache[16] = [
              createTextVNode("重试", -1)
            ]))]),
            _: 1
          })
        ]))
      : (loading.value)
        ? (openBlock(), createBlock(_component_van_loading, {
            key: 2,
            class: "m-loading",
            size: "24px"
          }, {
            default: withCtx(() => [...(_cache[18] || (_cache[18] = [
              createTextVNode("加载中…", -1)
            ]))]),
            _: 1
          }))
        : (!pageRows.value.length)
          ? (openBlock(), createElementBlock("div", _hoisted_14, [
              createVNode(_component_van_icon, {
                name: "records",
                size: "36",
                class: "m-empty__icon"
              }),
              createElementVNode("p", _hoisted_15, toDisplayString(emptyTitle.value), 1),
              createElementVNode("p", _hoisted_16, toDisplayString(emptySub.value), 1),
              createElementVNode("div", _hoisted_17, [
                createVNode(_component_van_button, {
                  class: "m-btn",
                  type: "primary",
                  onClick: switchToPending
                }, {
                  default: withCtx(() => [...(_cache[19] || (_cache[19] = [
                    createTextVNode("切到待复核", -1)
                  ]))]),
                  _: 1
                }),
                createVNode(_component_van_button, {
                  class: "m-btn",
                  plain: "",
                  type: "primary",
                  onClick: resetQuery
                }, {
                  default: withCtx(() => [...(_cache[20] || (_cache[20] = [
                    createTextVNode("重置筛选", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]))
          : (openBlock(), createElementBlock("div", _hoisted_18, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(pageRows.value, (row) => {
                return (openBlock(), createElementBlock("article", {
                  key: row.__key,
                  class: normalizeClass(["m-card", { 'is-active': detail.row && row.__key === detail.row.__key, 'is-locked': isLocked(row) }]),
                  onClick: $event => (openDetail(row))
                }, [
                  createElementVNode("div", {
                    class: "m-card__check",
                    onClick: _cache[2] || (_cache[2] = withModifiers(() => {}, ["stop"]))
                  }, [
                    createVNode(_component_van_checkbox, {
                      "model-value": selectedMap.has(row.__key),
                      "icon-size": "22px",
                      onClick: withModifiers($event => (toggleSelect(row)), ["stop"])
                    }, null, 8, ["model-value", "onClick"])
                  ]),
                  createElementVNode("div", _hoisted_20, [
                    createElementVNode("div", _hoisted_21, [
                      createElementVNode("span", _hoisted_22, toDisplayString(row.channelName), 1),
                      createElementVNode("span", {
                        class: normalizeClass(["m-tag", statusClass(row.reviewStatus)])
                      }, toDisplayString(row.reviewStatus), 3)
                    ]),
                    createElementVNode("div", _hoisted_23, [
                      createElementVNode("span", null, toDisplayString(row.periodMonth || '不限账期'), 1),
                      createElementVNode("span", null, toDisplayString(row.fileCount) + " 份", 1),
                      createElementVNode("span", null, toDisplayString(relativeSubmit(row.submitTime)), 1)
                    ]),
                    createElementVNode("div", _hoisted_24, [
                      createElementVNode("span", {
                        class: normalizeClass(["m-quality__num", qualityTone(row.identifyQuality)])
                      }, toDisplayString(formatScore(row.identifyQuality)), 3),
                      createElementVNode("span", _hoisted_25, [
                        createElementVNode("span", {
                          class: normalizeClass(["m-quality__fill", qualityTone(row.identifyQuality)]),
                          style: normalizeStyle({ width: clampQuality(row.identifyQuality) + '%' })
                        }, null, 6)
                      ]),
                      _cache[21] || (_cache[21] = createElementVNode("span", { class: "m-quality__label" }, "识别质量", -1))
                    ])
                  ])
                ], 10, _hoisted_19))
              }), 128))
            ])),
    (!loading.value && !errorMsg.value && total.value > 0)
      ? (openBlock(), createElementBlock("div", _hoisted_26, [
          createElementVNode("span", _hoisted_27, "共 " + toDisplayString(total.value) + " 条", 1),
          createVNode(_component_van_pagination, {
            modelValue: pageNum.value,
            "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((pageNum).value = $event)),
            "total-items": total.value,
            "items-per-page": pageSize.value,
            "show-page-size": 3,
            "force-ellipses": "",
            onChange: onPageChange
          }, null, 8, ["modelValue", "total-items", "items-per-page"])
        ]))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_28, [
      createElementVNode("span", _hoisted_29, "已选 " + toDisplayString(selectedRows.value.length) + " 条", 1),
      createVNode(_component_van_button, {
        class: "m-btn m-actions__btn",
        type: "primary",
        disabled: !selectedRows.value.length || acting.value || batch.running,
        title: selectedRows.value.length ? '二次确认后逐条放行' : '请先在列表中勾选批次',
        onClick: openBatchPass
      }, {
        default: withCtx(() => [
          createTextVNode("批量通过" + toDisplayString(selectedRows.value.length ? '(' + selectedRows.value.length + ')' : ''), 1)
        ]),
        _: 1
      }, 8, ["disabled", "title"])
    ]),
    createVNode(_component_van_popup, {
      show: detail.visible,
      "onUpdate:show": _cache[9] || (_cache[9] = $event => ((detail.visible) = $event)),
      position: "bottom",
      round: "",
      class: "m-detail-popup",
      style: { height: '90%' }
    }, {
      default: withCtx(() => [
        (detail.row)
          ? (openBlock(), createElementBlock("div", _hoisted_30, [
              createElementVNode("div", _hoisted_31, [
                createElementVNode("div", _hoisted_32, [
                  createElementVNode("span", _hoisted_33, toDisplayString(detail.row.channelName), 1),
                  createElementVNode("span", {
                    class: normalizeClass(["m-tag", statusClass(detail.row.reviewStatus)])
                  }, toDisplayString(detail.row.reviewStatus), 3)
                ]),
                createElementVNode("button", {
                  type: "button",
                  class: "m-close",
                  "aria-label": "关闭校对台",
                  onClick: _cache[4] || (_cache[4] = $event => (detail.visible = false))
                }, [
                  createVNode(_component_van_icon, {
                    name: "cross",
                    size: "20"
                  })
                ])
              ]),
              createElementVNode("div", _hoisted_34, [
                createElementVNode("div", _hoisted_35, [
                  createElementVNode("span", null, "第 " + toDisplayString(positionIndex.value) + " 条 / 共 " + toDisplayString(total.value) + " 条", 1),
                  createElementVNode("div", _hoisted_36, [
                    createElementVNode("button", {
                      type: "button",
                      class: "m-mini",
                      disabled: !hasPrev.value,
                      onClick: _cache[5] || (_cache[5] = $event => (stepRow(-1)))
                    }, "上一条", 8, _hoisted_37),
                    createElementVNode("button", {
                      type: "button",
                      class: "m-mini",
                      disabled: !hasNext.value,
                      onClick: _cache[6] || (_cache[6] = $event => (stepRow(1)))
                    }, "下一条", 8, _hoisted_38)
                  ])
                ]),
                createElementVNode("div", _hoisted_39, [
                  createElementVNode("canvas", {
                    ref_key: "canvasRef",
                    ref: canvasRef,
                    class: "m-canvas",
                    "aria-label": "单据票面模拟件"
                  }, null, 512),
                  (openBlock(true), createElementBlock(Fragment, null, renderList(hotspots.value, (spot) => {
                    return (openBlock(), createElementBlock("button", {
                      key: spot.key,
                      type: "button",
                      class: normalizeClass(["m-hotspot", spot.tone]),
                      style: normalizeStyle(spotStyle(spot)),
                      title: `${spot.label} 置信度 ${spot.conf}`,
                      onClick: $event => (focusedField.value = spot.field)
                    }, [
                      createElementVNode("span", _hoisted_41, toDisplayString(spot.short) + " " + toDisplayString(spot.conf), 1)
                    ], 14, _hoisted_40))
                  }), 128))
                ]),
                (isDoubt.value)
                  ? (openBlock(), createElementBlock("div", _hoisted_42, [
                      createVNode(_component_van_icon, {
                        name: "flag-o",
                        size: "14"
                      }),
                      _cache[22] || (_cache[22] = createTextVNode(" 已标记存疑，退回时会带入原因草稿 ", -1))
                    ]))
                  : createCommentVNode("", true),
                createElementVNode("div", _hoisted_43, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(fieldList.value, (field) => {
                    return (openBlock(), createElementBlock("div", {
                      key: field.key,
                      class: normalizeClass(["m-field", { 'is-focused': focusedField.value === field.key, 'is-low': field.low }])
                    }, [
                      createElementVNode("span", _hoisted_44, toDisplayString(field.label), 1),
                      createElementVNode("span", {
                        class: normalizeClass(["m-field__value", field.cls])
                      }, toDisplayString(field.value), 3)
                    ], 2))
                  }), 128))
                ])
              ]),
              createElementVNode("div", _hoisted_45, [
                createVNode(_component_van_button, {
                  class: "m-btn",
                  plain: "",
                  type: "warning",
                  disabled: rowLocked.value,
                  onClick: markDoubt
                }, {
                  default: withCtx(() => [...(_cache[23] || (_cache[23] = [
                    createTextVNode("标记存疑", -1)
                  ]))]),
                  _: 1
                }, 8, ["disabled"]),
                createVNode(_component_van_button, {
                  class: "m-btn",
                  plain: "",
                  type: "danger",
                  disabled: rowLocked.value || acting.value,
                  onClick: _cache[7] || (_cache[7] = $event => (openReturn(detail.row)))
                }, {
                  default: withCtx(() => [...(_cache[24] || (_cache[24] = [
                    createTextVNode("退回", -1)
                  ]))]),
                  _: 1
                }, 8, ["disabled"]),
                createVNode(_component_van_button, {
                  class: "m-btn",
                  type: "primary",
                  disabled: rowLocked.value || acting.value,
                  loading: acting.value,
                  onClick: _cache[8] || (_cache[8] = $event => (confirmPass(detail.row)))
                }, {
                  default: withCtx(() => [...(_cache[25] || (_cache[25] = [
                    createTextVNode("通过", -1)
                  ]))]),
                  _: 1
                }, 8, ["disabled", "loading"])
              ])
            ]))
          : createCommentVNode("", true)
      ]),
      _: 1
    }, 8, ["show"]),
    createVNode(_component_van_popup, {
      show: returnForm.visible,
      "onUpdate:show": _cache[12] || (_cache[12] = $event => ((returnForm.visible) = $event)),
      position: "bottom",
      round: "",
      class: "m-return-popup"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_46, [
          createElementVNode("div", _hoisted_47, [
            _cache[26] || (_cache[26] = createElementVNode("span", { class: "m-popup__title" }, "退回原因", -1)),
            createElementVNode("button", {
              type: "button",
              class: "m-close",
              "aria-label": "关闭退回原因",
              onClick: _cache[10] || (_cache[10] = $event => (returnForm.visible = false))
            }, [
              createVNode(_component_van_icon, {
                name: "cross",
                size: "20"
              })
            ])
          ]),
          createElementVNode("p", _hoisted_48, toDisplayString(returnForm.row ? returnForm.row.channelName + ' · ' + (returnForm.row.periodMonth || '不限账期') + ' · ' + returnForm.row.fileCount + ' 份' : ''), 1),
          createElementVNode("div", _hoisted_49, [
            (openBlock(), createElementBlock(Fragment, null, renderList(QUICK_REASONS, (reason) => {
              return createElementVNode("button", {
                key: reason,
                type: "button",
                class: "m-quick__item",
                onClick: $event => (appendReason(reason))
              }, toDisplayString(reason), 9, _hoisted_50)
            }), 64))
          ]),
          createVNode(_component_van_field, {
            modelValue: returnForm.note,
            "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((returnForm.note) = $event)),
            type: "textarea",
            rows: "4",
            maxlength: "500",
            "show-word-limit": "",
            placeholder: "写清缺什么、由谁补采，不少于 10 个字",
            class: "m-return-field"
          }, null, 8, ["modelValue"]),
          createElementVNode("p", {
            class: normalizeClass(["m-popup__tip", { 'is-invalid': returnForm.note.trim().length < 10 }])
          }, " 当前 " + toDisplayString(returnForm.note.trim().length) + " 字，至少 10 字才能提交；退回后批次移到「已退回」页签。 ", 3),
          createVNode(_component_van_button, {
            class: "m-btn m-btn--block",
            type: "danger",
            disabled: returnForm.note.trim().length < 10 || acting.value,
            loading: acting.value,
            onClick: submitReturn
          }, {
            default: withCtx(() => [...(_cache[27] || (_cache[27] = [
              createTextVNode("确认退回", -1)
            ]))]),
            _: 1
          }, 8, ["disabled", "loading"])
        ])
      ]),
      _: 1
    }, 8, ["show"]),
    createVNode(_component_van_popup, {
      show: monthPicker.visible,
      "onUpdate:show": _cache[14] || (_cache[14] = $event => ((monthPicker.visible) = $event)),
      position: "bottom",
      round: ""
    }, {
      default: withCtx(() => [
        createVNode(_component_van_picker, {
          title: "采集账期",
          columns: monthColumns.value,
          onConfirm: onMonthConfirm,
          onCancel: _cache[13] || (_cache[13] = $event => (monthPicker.visible = false))
        }, null, 8, ["columns"])
      ]),
      _: 1
    }, 8, ["show"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-75a815b2"]]);

export { Page, Page as default };

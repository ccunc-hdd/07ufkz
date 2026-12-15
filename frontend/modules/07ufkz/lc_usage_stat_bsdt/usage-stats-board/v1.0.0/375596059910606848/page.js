const { ref, reactive, computed, onMounted, onBeforeUnmount, resolveComponent, resolveDirective, openBlock, createElementBlock, createElementVNode, createStaticVNode, createVNode, withCtx, unref, toDisplayString, createTextVNode, createBlock, createCommentVNode, Fragment, renderList, normalizeClass, resolveDynamicComponent, normalizeStyle, withDirectives  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "focus-page usage-stats-board" };
const _hoisted_2 = { class: "usb-head" };
const _hoisted_3 = { class: "usb-head__ops" };
const _hoisted_4 = ["disabled"];
const _hoisted_5 = { class: "usb-period__value" };
const _hoisted_6 = { class: "usb-head__stamp" };
const _hoisted_7 = { class: "usb-kpis" };
const _hoisted_8 = ["title"];
const _hoisted_9 = { class: "usb-kpi__head" };
const _hoisted_10 = { class: "usb-kpi__label" };
const _hoisted_11 = { class: "usb-kpi__value" };
const _hoisted_12 = { class: "usb-kpi__foot" };
const _hoisted_13 = { class: "usb-band" };
const _hoisted_14 = { class: "usb-card usb-band__main" };
const _hoisted_15 = {
  key: 0,
  class: "usb-skeleton"
};
const _hoisted_16 = { class: "usb-skeleton__tip" };
const _hoisted_17 = {
  key: 1,
  class: "usb-empty"
};
const _hoisted_18 = {
  key: 2,
  class: "usb-cov"
};
const _hoisted_19 = ["title", "onClick"];
const _hoisted_20 = { class: "usb-cov__name" };
const _hoisted_21 = { class: "usb-cov__track" };
const _hoisted_22 = { class: "usb-cov__num" };
const _hoisted_23 = { class: "usb-cov__sub" };
const _hoisted_24 = { class: "usb-card usb-band__side" };
const _hoisted_25 = { class: "usb-ring-wrap" };
const _hoisted_26 = { class: "usb-tabsbar" };
const _hoisted_27 = { class: "usb-tabsbar__ops" };
const _hoisted_28 = {
  key: 0,
  class: "usb-filter-tip"
};
const _hoisted_29 = {
  key: 1,
  class: "usb-list"
};
const _hoisted_30 = {
  key: 0,
  class: "usb-list__error"
};
const _hoisted_31 = { class: "usb-num" };
const _hoisted_32 = { class: "usb-share" };
const _hoisted_33 = { class: "usb-rate" };
const _hoisted_34 = { class: "usb-time" };
const _hoisted_35 = { class: "usb-empty" };
const _hoisted_36 = { class: "usb-empty__text" };
const _hoisted_37 = {
  key: 2,
  class: "usb-list usb-rank"
};
const _hoisted_38 = {
  key: 0,
  class: "usb-skeleton"
};
const _hoisted_39 = { class: "usb-skeleton__tip" };
const _hoisted_40 = {
  key: 1,
  class: "usb-empty"
};
const _hoisted_41 = ["title"];
const _hoisted_42 = { class: "usb-rank__no" };
const _hoisted_43 = { class: "usb-rank__name" };
const _hoisted_44 = { class: "usb-rank__track" };
const _hoisted_45 = { class: "usb-rank__num" };
const _hoisted_46 = { class: "usb-rank__sub" };
const _hoisted_47 = { class: "usb-pager" };
const _hoisted_48 = { class: "usb-pager__total" };
const _hoisted_49 = {
  key: 0,
  class: "usb-pager__tip"
};
const _hoisted_50 = { class: "usb-periods" };
const _hoisted_51 = ["onClick"];
const _hoisted_52 = { class: "usb-periods__label" };
const _hoisted_53 = { class: "usb-periods__meta" };
const _hoisted_54 = { class: "usb-dialog__note" };
// 数据服务（登记名与路径逐字对应，便于服务可用性门禁核对）
const URL_LIST = '/api/lc/data-service/usage_stat_list';
const URL_STAT = '/api/lc/data-service/usage_stat_board';
const URL_RANK = '/api/lc/data-service/usage_dept_rank';

const PAGE_SIZE = 10;

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Refresh, Download, Calendar, QuestionFilled, DocumentRemove,
  View, DataLine, PieChart, Grid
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


const TYPE_COLORS = { 看板: '#1B5FA8', 报表: '#2E9E5B', 'API服务': '#D98A1F', 问数: '#5B6B82' };
const TYPE_LABELS = { ALL: '全部资源', 看板: '看板', 报表: '报表', 'API服务': 'API服务', 问数: '问数' };
const PERIODS = [
  { value: '2026-10', label: '2026-10 当月', meta: '已结算 · 数据可对外引用' },
  { value: '2026-W44', label: '2026-W44 当周', meta: '滚动统计 · 每日 T+1 重算' },
  { value: '2026-09', label: '2026-09 上月', meta: '已归档 · 只读' }
];
const TAB_LABELS = { resource: '资源使用', service: '服务调用', dept: '部门排行' };
const TAB_TYPES = { service: 'API服务' };

// 页面状态
const loading = ref(false);
const statLoading = ref(false);
const listLoading = ref(false);
const deptLoading = ref(false);
const exporting = ref(false);
const errorMsg = ref('');
const listError = ref('');
const updatedAt = ref('');

const boardRows = ref([]);
const listRows = ref([]);
const listTotal = ref(0);
const deptRows = ref([]);
const tabCount = reactive({ all: null, api: null, dept: null });

const activeTab = ref('resource');
const currentPeriod = ref('2026-10');
const resourceType = ref('ALL');
const pageNum = ref(1);
const pageSize = ref(PAGE_SIZE);

const periodVisible = ref(false);
const periodDraft = ref('2026-10');
const exportVisible = ref(false);
const noteVisible = ref(false);
const noteRow = reactive({ statObject: '', resourceType: '', visitCount: undefined, callQty: undefined, coverRate: undefined, statTime: '' });

// ---------- 数值与文案工具 ----------
function call(url, params) {
  return request({ url, method: 'post', data: params || {} })
    .then((res) => (res && res.data !== undefined ? res.data : res))
}

function num(value) {
  const n = Number(value);
  return Number.isFinite(n) ? n : 0
}

function numText(value) {
  if (value === null || value === undefined || value === '') return '—'
  const n = Number(value);
  return Number.isFinite(n) ? n.toLocaleString('zh-CN') : '—'
}

function callText(value) {
  if (value === null || value === undefined || value === '') return '—'
  const n = Number(value);
  if (!Number.isFinite(n)) return '—'
  return n === 0 ? '—' : n.toLocaleString('zh-CN')
}

function coverPercent(value) {
  if (value === null || value === undefined || value === '') return null
  const n = Number(value);
  if (!Number.isFinite(n)) return null
  const pct = n > 0 && n <= 1 ? n * 100 : n;
  return Math.round(pct * 10) / 10
}

function coverText(value) {
  const pct = coverPercent(value);
  return pct === null ? '—' : pct + '%'
}

function toneOf(value) {
  const pct = coverPercent(value);
  if (pct === null) return 'muted'
  if (pct >= 60) return 'success'
  if (pct >= 10) return 'warning'
  return 'danger'
}

function tagTone(type) {
  if (type === '看板') return 'info'
  if (type === '报表') return 'success'
  if (type === 'API服务') return 'warning'
  return 'muted'
}

function colorOf(type) {
  return TYPE_COLORS[type] || '#5B6B82'
}

function countText(value) {
  return value === null || value === undefined ? '--' : String(value)
}

function nowText() {
  const d = new Date();
  const pad = (n) => (n < 10 ? '0' + n : String(n));
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate()) + ' ' + pad(d.getHours()) + ':' + pad(d.getMinutes())
}

// ---------- 列表解析（兼容平台注入分页与整表返回两种形态） ----------
function pickList(payload) {
  if (Array.isArray(payload)) return { rows: payload, total: payload.length }
  const rows = (payload && (payload.rows || payload.list || payload.records || payload.data)) || [];
  const safe = Array.isArray(rows) ? rows : [];
  const total = payload && payload.total !== undefined ? num(payload.total) : safe.length;
  return { rows: safe, total }
}

function sortRows(rows) {
  return rows.slice().sort((a, b) => {
    const diff = num(b.visitCount) - num(a.visitCount);
    if (diff !== 0) return diff
    return String(b.statTime || '').localeCompare(String(a.statTime || ''))
  })
}

function pageRowsOf(payload, page) {
  const picked = pickList(payload);
  const full = sortRows(picked.rows);
  if (full.length > PAGE_SIZE && picked.total === full.length) {
    const start = (page - 1) * PAGE_SIZE;
    return { rows: full.slice(start, start + PAGE_SIZE), total: full.length }
  }
  return { rows: full, total: picked.total || full.length }
}

// ---------- 取数 ----------
const periodLabel = computed(() => {
  const hit = PERIODS.filter((item) => item.value === currentPeriod.value)[0];
  return hit ? hit.label : currentPeriod.value
});

const listType = computed(() => (activeTab.value === 'service' ? TAB_TYPES.service : (resourceType.value || 'ALL')));

const typeLabel = computed(() => TYPE_LABELS[listType.value] || listType.value);

const tabLabel = computed(() => TAB_LABELS[activeTab.value] || '');

const filteredTip = computed(() => {
  if (activeTab.value !== 'resource' || resourceType.value === 'ALL') return ''
  return '已按 ' + typeLabel.value + ' 过滤，指标卡与覆盖率保持全类型口径'
});

const emptyText = computed(() => {
  if (activeTab.value === 'service') return '本周期没有 API 服务被调用，可切到资源使用页签看全类型记录'
  return '本周期暂无资源使用记录，换个周期或把资源类型改回全部'
});

function loadBoard() {
  statLoading.value = true;
  return call(URL_STAT, { stat_period: currentPeriod.value })
    .then((payload) => {
      const rows = Array.isArray(payload) ? payload : (payload && (payload.rows || payload.data)) || [];
      boardRows.value = (Array.isArray(rows) ? rows : []).filter((row) => row && (row.resourceType || row.visits !== undefined));
      updatedAt.value = nowText();
    })
    .catch((err) => {
      errorMsg.value = (err && err.message) || '接口异常';
      boardRows.value = [];
    })
    .finally(() => {
      statLoading.value = false;
    })
}

function loadList() {
  if (activeTab.value === 'dept') return Promise.resolve()
  listLoading.value = true;
  listError.value = '';
  return call(URL_LIST, {
    stat_period: currentPeriod.value,
    resource_type: listType.value,
    pageNum: pageNum.value,
    pageSize: PAGE_SIZE
  })
    .then((payload) => {
      const page = pageRowsOf(payload, pageNum.value);
      listRows.value = page.rows;
      listTotal.value = page.total;
      if (page.total === 0 && pageNum.value > 1) {
        pageNum.value = 1;
        return loadList()
      }
      return null
    })
    .catch((err) => {
      listError.value = (err && err.message) || '接口异常';
      listRows.value = [];
      listTotal.value = 0;
    })
    .finally(() => {
      listLoading.value = false;
    })
}

function fetchCount(type) {
  return call(URL_LIST, {
    stat_period: currentPeriod.value,
    resource_type: type,
    pageNum: 1,
    pageSize: 1
  }).then((payload) => pickList(payload).total)
}

function loadCounts() {
  return Promise.all([fetchCount('ALL'), fetchCount('API服务')])
    .then(([all, api]) => {
      tabCount.all = all;
      tabCount.api = api;
    })
    .catch(() => {
      // 条数取不到时标题显示 (--)，不显示 0，避免把「没取到」读成「没数据」
      tabCount.all = null;
      tabCount.api = null;
    })
}

function loadDept() {
  deptLoading.value = true;
  return call(URL_RANK, { stat_period: currentPeriod.value, limit: 10 })
    .then((payload) => {
      deptRows.value = sortRows(pickList(payload).rows);
      tabCount.dept = deptRows.value.length;
    })
    .catch(() => {
      deptRows.value = [];
      tabCount.dept = null;
    })
    .finally(() => {
      deptLoading.value = false;
    })
}

function reloadAll() {
  loading.value = true;
  errorMsg.value = '';
  listError.value = '';
  pageNum.value = 1;
  return Promise.all([loadBoard(), loadCounts(), loadDept()])
    .then(() => loadList())
    .finally(() => {
      loading.value = false;
    })
}

// ---------- 计算属性 ----------
const boardSum = computed(() => {
  let visits = 0;
  let calls = 0;
  let cnt = 0;
  let coverSum = 0;
  let coverN = 0;
  boardRows.value.forEach((row) => {
    visits += num(row.visits);
    calls += num(row.calls);
    cnt += num(row.cnt);
    const pct = coverPercent(row.avgCover);
    if (pct !== null) {
      coverSum += pct;
      coverN += 1;
    }
  });
  const avg = coverN ? Math.round((coverSum / coverN) * 10) / 10 : null;
  return { visits, calls, cnt, avgCover: avg, types: boardRows.value.length }
});

const boardAvgCover = computed(() => boardSum.value.avgCover);

const kpis = computed(() => {
  const sum = boardSum.value;
  return [
    {
      key: 'visits',
      label: '总访问',
      value: numText(sum.visits),
      foot: '本周期 ' + sum.types + ' 类资源合计',
      tone: 'info',
      icon: View
    },
    {
      key: 'calls',
      label: '总调用',
      value: numText(sum.calls),
      foot: 'API 服务调用合计',
      tone: sum.calls > 0 ? 'success' : 'muted',
      icon: DataLine
    },
    {
      key: 'cover',
      label: '平均覆盖率',
      value: coverText(sum.avgCover),
      foot: '按资源类型取平均，分子分母见右侧说明',
      tone: toneOf(sum.avgCover),
      icon: PieChart
    },
    {
      key: 'types',
      label: '资源类型数',
      value: String(sum.types),
      foot: '统计对象 ' + numText(sum.cnt) + ' 个',
      tone: 'info',
      icon: Grid
    }
  ]
});

const typeRows = computed(() => boardRows.value.filter((row) => row && row.resourceType));

const maxVisits = computed(() => {
  const list = typeRows.value.map((row) => num(row.visits));
  return list.length ? Math.max.apply(null, list) : 0
});

const ringPercent = computed(() => {
  const pct = coverPercent(boardAvgCover.value);
  return pct === null ? 0 : Math.max(0, Math.min(100, pct))
});

const hasData = computed(() => boardRows.value.length > 0 || listRows.value.length > 0 || deptRows.value.length > 0);

const pagerTotal = computed(() => (activeTab.value === 'dept' ? deptRows.value.length : listTotal.value));

const pagerText = computed(() => {
  if (activeTab.value === 'dept') {
    return '共 ' + deptRows.value.length + ' 条，只取前十，每页 ' + pageSize.value + ' 条'
  }
  return '共 ' + listTotal.value + ' 条，每页 ' + pageSize.value + ' 条，访问次数倒序'
});

const exportFileName = computed(() => {
  const tab = activeTab.value === 'dept' ? 'dept-rank' : (activeTab.value === 'service' ? 'api-call' : 'resource-use');
  return 'usage-stats-board_' + currentPeriod.value + '_' + tab + '.csv'
});

const exportRowsHint = computed(() => {
  if (activeTab.value === 'dept') return deptRows.value.length + ' 行（前十）'
  return listTotal.value + ' 行（当前页签全部记录）'
});

function covWidth(row) {
  const max = maxVisits.value;
  if (!max) return '8%'
  return Math.max(8, Math.round((num(row.visits) / max) * 100)) + '%'
}

function shareWidth(row) {
  const list = listRows.value.map((item) => num(item.visitCount));
  const max = list.length ? Math.max.apply(null, list) : 0;
  if (!max) return '0%'
  return Math.max(4, Math.round((num(row.visitCount) / max) * 100)) + '%'
}

function rateWidth(value) {
  const pct = coverPercent(value);
  if (pct === null) return '0%'
  return Math.max(2, Math.min(100, pct)) + '%'
}

function deptWidth(row) {
  const list = deptRows.value.map((item) => num(item.visits));
  const max = list.length ? Math.max.apply(null, list) : 0;
  if (!max) return '0%'
  return Math.max(4, Math.round((num(row.visits) / max) * 100)) + '%'
}

// ---------- 交互 ----------
function handleTabChange() {
  pageNum.value = 1;
  listError.value = '';
  if (activeTab.value === 'dept') {
    if (!deptRows.value.length && !deptLoading.value) loadDept();
    return
  }
  loadList();
}

function handleTypeChange() {
  if (activeTab.value === 'dept') {
    activeTab.value = 'resource';
  }
  pageNum.value = 1;
  loadList();
}

function handlePageChange() {
  loadList();
}

function openPeriod() {
  periodDraft.value = currentPeriod.value;
  periodVisible.value = true;
}

function applyPeriod() {
  if (periodDraft.value === currentPeriod.value) {
    periodVisible.value = false;
    return
  }
  currentPeriod.value = periodDraft.value;
  periodVisible.value = false;
  reloadAll().then(() => {
    ElMessage.success('已切换到 ' + periodLabel.value + '，条数与分页已刷新');
  });
}

function openNote(row) {
  noteRow.statObject = (row && row.statObject) || '';
  noteRow.resourceType = (row && row.resourceType) || '';
  noteRow.visitCount = row ? (row.visitCount !== undefined ? row.visitCount : row.visits) : boardSum.value.visits;
  noteRow.callQty = row ? (row.callQty !== undefined ? row.callQty : row.calls) : boardSum.value.calls;
  noteRow.coverRate = row ? (row.coverRate !== undefined ? row.coverRate : row.avgCover) : boardSum.value.avgCover;
  noteRow.statTime = (row && row.statTime) || updatedAt.value;
  noteVisible.value = true;
}

function openExport() {
  if (!hasData.value) {
    ElMessage.warning('当前周期还没有可导出的记录，先切换周期');
    return
  }
  exportVisible.value = true;
}

function csvCell(value) {
  const text = value === null || value === undefined ? '' : String(value);
  return '"' + text.replace(/"/g, '""') + '"'
}

function buildCsv(rows) {
  const head = ['统计对象', '资源类型', '访问次数', '服务调用量', '覆盖率', '统计时间'];
  const lines = [head.map(csvCell).join(',')];
  rows.forEach((row) => {
    lines.push([
      row.statObject || row.deptName || '',
      row.resourceType || '部门',
      row.visitCount !== undefined ? row.visitCount : row.visits,
      row.callQty !== undefined ? row.callQty : row.calls,
      coverText(row.coverRate !== undefined ? row.coverRate : row.avgCover),
      row.statTime || updatedAt.value
    ].map(csvCell).join(','));
  });
  return '\ufeff' + lines.join('\r\n')
}

function saveCsv(text, fileName) {
  const blob = new Blob([text], { type: 'text/csv;charset=utf-8' });
  const href = window.URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = href;
  link.download = fileName;
  link.style.display = 'none';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  window.setTimeout(() => window.URL.revokeObjectURL(href), 1500);
}

function collectExportRows() {
  if (activeTab.value === 'dept') return Promise.resolve(deptRows.value.slice())
  const want = Math.min(Math.max(listTotal.value, PAGE_SIZE), 500);
  return call(URL_LIST, {
    stat_period: currentPeriod.value,
    resource_type: listType.value,
    pageNum: 1,
    pageSize: want
  }).then((payload) => sortRows(pickList(payload).rows))
}

function confirmExport() {
  exporting.value = true;
  collectExportRows()
    .then((rows) => {
      if (!rows.length) {
        ElMessage.warning('当前页签没有可导出的记录');
        exportVisible.value = false;
        return
      }
      saveCsv(buildCsv(rows), exportFileName.value);
      ElMessage.success('已导出 ' + rows.length + ' 行');
      exportVisible.value = false;
    })
    .catch((err) => {
      ElMessage.error('导出失败：' + ((err && err.message) || '接口异常'));
    })
    .finally(() => {
      exporting.value = false;
    });
}

function onKeydown(event) {
  if (!event) return
  if (event.ctrlKey && (event.key === 'e' || event.key === 'E')) {
    event.preventDefault();
    openExport();
    return
  }
  if (event.altKey && (event.key === '1' || event.key === '2' || event.key === '3')) {
    event.preventDefault();
    const map = { '1': 'resource', '2': 'service', '3': 'dept' };
    activeTab.value = map[event.key];
    handleTabChange();
  }
}

onMounted(() => {
  reloadAll();
  window.addEventListener('keydown', onKeydown);
});

onBeforeUnmount(() => {
  window.removeEventListener('keydown', onKeydown);
});

return (_ctx, _cache) => {
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_alert = resolveComponent("el-alert");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[14] || (_cache[14] = createStaticVNode("<div class=\"usb-head__brand\" data-v-1816a8e2><span class=\"usb-head__mark\" aria-hidden=\"true\" data-v-1816a8e2></span><div class=\"usb-head__text\" data-v-1816a8e2><div class=\"usb-head__title\" data-v-1816a8e2>数据利用统计看板</div><div class=\"usb-head__sub\" data-v-1816a8e2>总访问、服务调用与部门覆盖率按周期聚合，三个页签落到具体统计对象</div></div></div>", 1)),
      createElementVNode("div", _hoisted_3, [
        createElementVNode("button", {
          type: "button",
          class: "usb-period",
          disabled: loading.value,
          onClick: openPeriod
        }, [
          createVNode(_component_el_icon, { class: "usb-period__icon" }, {
            default: withCtx(() => [
              createVNode(unref(Calendar))
            ]),
            _: 1
          }),
          createElementVNode("span", _hoisted_5, toDisplayString(periodLabel.value), 1),
          _cache[10] || (_cache[10] = createElementVNode("span", { class: "usb-period__hint" }, "切换周期", -1))
        ], 8, _hoisted_4),
        createElementVNode("span", _hoisted_6, "数据截止 " + toDisplayString(updatedAt.value || '尚未取到'), 1),
        createVNode(_component_el_button, {
          icon: unref(QuestionFilled),
          plain: "",
          onClick: _cache[0] || (_cache[0] = $event => (openNote(null)))
        }, {
          default: withCtx(() => [...(_cache[11] || (_cache[11] = [
            createTextVNode("口径", -1)
          ]))]),
          _: 1
        }, 8, ["icon"]),
        createVNode(_component_el_button, {
          type: "primary",
          icon: unref(Download),
          loading: exporting.value,
          disabled: !hasData.value,
          onClick: openExport
        }, {
          default: withCtx(() => [...(_cache[12] || (_cache[12] = [
            createTextVNode("导出", -1)
          ]))]),
          _: 1
        }, 8, ["icon", "loading", "disabled"]),
        createVNode(_component_el_button, {
          icon: unref(Refresh),
          disabled: loading.value,
          onClick: reloadAll
        }, {
          default: withCtx(() => [...(_cache[13] || (_cache[13] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["icon", "disabled"])
      ])
    ]),
    (errorMsg.value)
      ? (openBlock(), createBlock(_component_el_alert, {
          key: 0,
          class: "usb-error",
          type: "error",
          closable: false,
          "show-icon": ""
        }, {
          title: withCtx(() => [
            createElementVNode("span", null, "统计服务未返回：" + toDisplayString(errorMsg.value), 1),
            createVNode(_component_el_button, {
              link: "",
              type: "primary",
              class: "usb-error__retry",
              onClick: reloadAll
            }, {
              default: withCtx(() => [...(_cache[15] || (_cache[15] = [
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
          class: normalizeClass(["usb-kpi", 'is-' + card.tone]),
          title: card.foot
        }, [
          _cache[16] || (_cache[16] = createElementVNode("span", {
            class: "usb-kpi__edge",
            "aria-hidden": "true"
          }, null, -1)),
          createElementVNode("div", _hoisted_9, [
            createElementVNode("span", _hoisted_10, toDisplayString(card.label), 1),
            createVNode(_component_el_icon, { class: "usb-kpi__icon" }, {
              default: withCtx(() => [
                (openBlock(), createBlock(resolveDynamicComponent(card.icon)))
              ]),
              _: 2
            }, 1024)
          ]),
          createElementVNode("div", _hoisted_11, toDisplayString(card.value), 1),
          createElementVNode("div", _hoisted_12, toDisplayString(card.foot), 1)
        ], 10, _hoisted_8))
      }), 128))
    ]),
    createElementVNode("section", _hoisted_13, [
      createElementVNode("div", _hoisted_14, [
        _cache[19] || (_cache[19] = createElementVNode("div", { class: "usb-card__head" }, [
          createElementVNode("span", { class: "usb-card__title" }, "资源类型覆盖与访问构成"),
          createElementVNode("span", { class: "usb-card__tip" }, "按资源类型统计 · 条长为访问次数占比 · 分母为在册部门数")
        ], -1)),
        (statLoading.value)
          ? (openBlock(), createElementBlock("div", _hoisted_15, [
              (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
                return createElementVNode("i", {
                  key: n,
                  style: normalizeStyle({ width: 34 + n * 13 + '%' })
                }, null, 4)
              }), 64)),
              createElementVNode("p", _hoisted_16, "正在加载 " + toDisplayString(periodLabel.value) + " 的统计数据…", 1)
            ]))
          : (!typeRows.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_17, [
                createVNode(_component_el_icon, { class: "usb-empty__icon" }, {
                  default: withCtx(() => [
                    createVNode(unref(DocumentRemove))
                  ]),
                  _: 1
                }),
                _cache[18] || (_cache[18] = createElementVNode("p", { class: "usb-empty__text" }, "本周期暂无资源使用记录，换个周期再看", -1)),
                createVNode(_component_el_button, {
                  size: "small",
                  type: "primary",
                  plain: "",
                  onClick: openPeriod
                }, {
                  default: withCtx(() => [...(_cache[17] || (_cache[17] = [
                    createTextVNode("切换统计周期", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (openBlock(), createElementBlock("div", _hoisted_18, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(typeRows.value, (row) => {
                  return (openBlock(), createElementBlock("div", {
                    key: row.resourceType,
                    class: "usb-cov__row",
                    title: row.resourceType + ' 访问 ' + numText(row.visits) + ' 次、调用 ' + callText(row.calls) + '、覆盖率 ' + coverText(row.avgCover),
                    onClick: $event => (openNote(row))
                  }, [
                    createElementVNode("span", _hoisted_20, [
                      createElementVNode("i", {
                        class: "usb-cov__dot",
                        style: normalizeStyle({ background: colorOf(row.resourceType) })
                      }, null, 4),
                      createTextVNode(" " + toDisplayString(row.resourceType), 1)
                    ]),
                    createElementVNode("span", _hoisted_21, [
                      createElementVNode("i", {
                        class: "usb-cov__fill",
                        style: normalizeStyle({ width: covWidth(row), background: colorOf(row.resourceType) })
                      }, null, 4)
                    ]),
                    createElementVNode("span", _hoisted_22, toDisplayString(numText(row.visits)), 1),
                    createElementVNode("span", {
                      class: normalizeClass(["usb-cov__pct", 'is-' + toneOf(row.avgCover)])
                    }, "覆盖 " + toDisplayString(coverText(row.avgCover)), 3),
                    createElementVNode("span", _hoisted_23, "对象 " + toDisplayString(numText(row.cnt)) + " 个 · 调用 " + toDisplayString(callText(row.calls)), 1)
                  ], 8, _hoisted_19))
                }), 128))
              ]))
      ]),
      createElementVNode("div", _hoisted_24, [
        _cache[21] || (_cache[21] = createElementVNode("div", { class: "usb-card__head" }, [
          createElementVNode("span", { class: "usb-card__title" }, "部门覆盖率"),
          createElementVNode("span", { class: "usb-card__tip" }, "按部门数口径")
        ], -1)),
        createElementVNode("div", _hoisted_25, [
          createElementVNode("div", {
            class: "usb-ring",
            style: normalizeStyle({ '--p': ringPercent.value })
          }, [
            createElementVNode("span", {
              class: normalizeClass(["usb-ring__inner", 'is-' + toneOf(boardAvgCover.value)])
            }, toDisplayString(coverText(boardAvgCover.value)), 3)
          ], 4),
          _cache[20] || (_cache[20] = createElementVNode("p", { class: "usb-ring__note" }, "分子为当期有访问的部门数，分母为在册部门数；迟到数据 T+1 重算。", -1))
        ]),
        _cache[22] || (_cache[22] = createStaticVNode("<ul class=\"usb-legend\" data-v-1816a8e2><li class=\"usb-legend__item is-success\" data-v-1816a8e2><i data-v-1816a8e2></i>用量健康：覆盖率不低于 60%</li><li class=\"usb-legend__item is-warning\" data-v-1816a8e2><i data-v-1816a8e2></i>接近上限：覆盖率 10% 至 60%</li><li class=\"usb-legend__item is-danger\" data-v-1816a8e2><i data-v-1816a8e2></i>超限：覆盖率低于 10%</li><li class=\"usb-legend__item is-info\" data-v-1816a8e2><i data-v-1816a8e2></i>统计正常：周期已结算，可对外引用</li></ul>", 1))
      ])
    ]),
    createElementVNode("div", _hoisted_26, [
      createVNode(_component_el_tabs, {
        modelValue: activeTab.value,
        "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((activeTab).value = $event)),
        class: "usb-tabs",
        onTabChange: handleTabChange
      }, {
        default: withCtx(() => [
          createVNode(_component_el_tab_pane, {
            label: '资源使用(' + countText(tabCount.all) + ')',
            name: "resource"
          }, null, 8, ["label"]),
          createVNode(_component_el_tab_pane, {
            label: '服务调用(' + countText(tabCount.api) + ')',
            name: "service"
          }, null, 8, ["label"]),
          createVNode(_component_el_tab_pane, {
            label: '部门排行(' + countText(tabCount.dept) + ')',
            name: "dept"
          }, null, 8, ["label"])
        ]),
        _: 1
      }, 8, ["modelValue"]),
      createElementVNode("div", _hoisted_27, [
        createVNode(_component_el_select, {
          modelValue: resourceType.value,
          "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((resourceType).value = $event)),
          class: "usb-select",
          size: "default",
          disabled: activeTab.value === 'dept',
          placeholder: "资源类型",
          onChange: handleTypeChange
        }, {
          default: withCtx(() => [
            createVNode(_component_el_option, {
              label: "全部资源",
              value: "ALL"
            }),
            createVNode(_component_el_option, {
              label: "看板",
              value: "看板"
            }),
            createVNode(_component_el_option, {
              label: "报表",
              value: "报表"
            }),
            createVNode(_component_el_option, {
              label: "API服务",
              value: "API服务"
            }),
            createVNode(_component_el_option, {
              label: "问数",
              value: "问数"
            })
          ]),
          _: 1
        }, 8, ["modelValue", "disabled"]),
        (filteredTip.value)
          ? (openBlock(), createElementBlock("span", _hoisted_28, toDisplayString(filteredTip.value), 1))
          : createCommentVNode("", true)
      ])
    ]),
    (activeTab.value !== 'dept')
      ? (openBlock(), createElementBlock("section", _hoisted_29, [
          (listError.value)
            ? (openBlock(), createElementBlock("div", _hoisted_30, [
                createElementVNode("span", null, "列表数据加载失败：" + toDisplayString(listError.value), 1),
                createVNode(_component_el_button, {
                  link: "",
                  type: "primary",
                  onClick: loadList
                }, {
                  default: withCtx(() => [...(_cache[23] || (_cache[23] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : createCommentVNode("", true),
          withDirectives((openBlock(), createBlock(_component_el_table, {
            data: listRows.value,
            "row-key": "statObject",
            border: "",
            class: "usb-table"
          }, {
            empty: withCtx(() => [
              createElementVNode("div", _hoisted_35, [
                createVNode(_component_el_icon, { class: "usb-empty__icon" }, {
                  default: withCtx(() => [
                    createVNode(unref(DocumentRemove))
                  ]),
                  _: 1
                }),
                createElementVNode("p", _hoisted_36, toDisplayString(emptyText.value), 1),
                createVNode(_component_el_button, {
                  size: "small",
                  type: "primary",
                  plain: "",
                  onClick: openPeriod
                }, {
                  default: withCtx(() => [...(_cache[24] || (_cache[24] = [
                    createTextVNode("切换统计周期", -1)
                  ]))]),
                  _: 1
                })
              ])
            ]),
            default: withCtx(() => [
              createVNode(_component_el_table_column, {
                type: "index",
                label: "#",
                width: "56",
                align: "center"
              }),
              createVNode(_component_el_table_column, {
                label: "统计对象",
                "min-width": "240",
                "show-overflow-tooltip": ""
              }, {
                default: withCtx((scope) => [
                  createVNode(_component_el_button, {
                    link: "",
                    type: "primary",
                    class: "usb-link",
                    onClick: $event => (openNote(scope.row))
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(scope.row.statObject), 1)
                    ]),
                    _: 2
                  }, 1032, ["onClick"])
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "资源类型",
                width: "110",
                align: "center"
              }, {
                default: withCtx((scope) => [
                  createElementVNode("span", {
                    class: normalizeClass(["usb-tag", 'tone-' + tagTone(scope.row.resourceType)])
                  }, toDisplayString(scope.row.resourceType), 3)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "访问次数",
                width: "150",
                align: "right"
              }, {
                default: withCtx((scope) => [
                  createElementVNode("span", _hoisted_31, toDisplayString(numText(scope.row.visitCount)), 1),
                  createElementVNode("span", _hoisted_32, [
                    createElementVNode("i", {
                      style: normalizeStyle({ width: shareWidth(scope.row) })
                    }, null, 4)
                  ])
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "服务调用量",
                width: "120",
                align: "right"
              }, {
                default: withCtx((scope) => [
                  createElementVNode("span", {
                    class: normalizeClass(["usb-num", { 'is-blank': callText(scope.row.callQty) === '—' }])
                  }, toDisplayString(callText(scope.row.callQty)), 3)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "覆盖率",
                width: "160"
              }, {
                default: withCtx((scope) => [
                  createElementVNode("span", _hoisted_33, [
                    createElementVNode("i", {
                      class: normalizeClass(["usb-rate__fill", 'is-' + toneOf(scope.row.coverRate)]),
                      style: normalizeStyle({ width: rateWidth(scope.row.coverRate) })
                    }, null, 6)
                  ]),
                  createElementVNode("span", {
                    class: normalizeClass(["usb-rate__text", 'is-' + toneOf(scope.row.coverRate)])
                  }, toDisplayString(coverText(scope.row.coverRate)), 3)
                ]),
                _: 1
              }),
              createVNode(_component_el_table_column, {
                label: "统计时间",
                width: "170"
              }, {
                default: withCtx((scope) => [
                  createElementVNode("span", _hoisted_34, toDisplayString(scope.row.statTime || '—'), 1)
                ]),
                _: 1
              })
            ]),
            _: 1
          }, 8, ["data"])), [
            [_directive_loading, listLoading.value]
          ])
        ]))
      : (openBlock(), createElementBlock("section", _hoisted_37, [
          (deptLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_38, [
                (openBlock(), createElementBlock(Fragment, null, renderList(5, (n) => {
                  return createElementVNode("i", {
                    key: n,
                    style: normalizeStyle({ width: 40 + n * 11 + '%' })
                  }, null, 4)
                }), 64)),
                createElementVNode("p", _hoisted_39, "正在加载 " + toDisplayString(periodLabel.value) + " 的部门排行…", 1)
              ]))
            : (!deptRows.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_40, [
                  createVNode(_component_el_icon, { class: "usb-empty__icon" }, {
                    default: withCtx(() => [
                      createVNode(unref(DocumentRemove))
                    ]),
                    _: 1
                  }),
                  _cache[26] || (_cache[26] = createElementVNode("p", { class: "usb-empty__text" }, "本周期部门覆盖率尚未生成，切到有数据的周期再看", -1)),
                  createVNode(_component_el_button, {
                    size: "small",
                    type: "primary",
                    plain: "",
                    onClick: openPeriod
                  }, {
                    default: withCtx(() => [...(_cache[25] || (_cache[25] = [
                      createTextVNode("切换统计周期", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
                  _cache[27] || (_cache[27] = createElementVNode("div", { class: "usb-rank__head" }, [
                    createElementVNode("span", { class: "usb-rank__title" }, "部门访问排行"),
                    createElementVNode("span", { class: "usb-rank__tip" }, "按访问次数倒序 · 只取前十 · 前三名用浅底块区分")
                  ], -1)),
                  (openBlock(true), createElementBlock(Fragment, null, renderList(deptRows.value, (row, idx) => {
                    return (openBlock(), createElementBlock("div", {
                      key: row.deptName + '-' + idx,
                      class: normalizeClass(["usb-rank__row", idx < 3 ? 'is-top' + (idx + 1) : '']),
                      title: '访问 ' + numText(row.visits) + ' 次、调用 ' + callText(row.calls) + '、覆盖率 ' + coverText(row.avgCover)
                    }, [
                      createElementVNode("span", _hoisted_42, toDisplayString(idx + 1), 1),
                      createElementVNode("span", _hoisted_43, toDisplayString(row.deptName), 1),
                      createElementVNode("span", _hoisted_44, [
                        createElementVNode("i", {
                          style: normalizeStyle({ width: deptWidth(row) })
                        }, null, 4)
                      ]),
                      createElementVNode("span", _hoisted_45, toDisplayString(numText(row.visits)), 1),
                      createElementVNode("span", _hoisted_46, "调用 " + toDisplayString(callText(row.calls)), 1),
                      createElementVNode("span", {
                        class: normalizeClass(["usb-rank__pct", 'is-' + toneOf(row.avgCover)])
                      }, toDisplayString(coverText(row.avgCover)), 3)
                    ], 10, _hoisted_41))
                  }), 128))
                ], 64))
        ])),
    createElementVNode("div", _hoisted_47, [
      createElementVNode("span", _hoisted_48, toDisplayString(pagerText.value), 1),
      (activeTab.value === 'dept')
        ? (openBlock(), createElementBlock("span", _hoisted_49, "部门排行只取前十，恒为一页"))
        : createCommentVNode("", true),
      createVNode(_component_el_pagination, {
        "current-page": pageNum.value,
        "onUpdate:currentPage": _cache[3] || (_cache[3] = $event => ((pageNum).value = $event)),
        "page-size": pageSize.value,
        total: pagerTotal.value,
        disabled: activeTab.value === 'dept' || listLoading.value,
        layout: "prev, pager, next, jumper",
        background: "",
        onCurrentChange: handlePageChange
      }, null, 8, ["current-page", "page-size", "total", "disabled"])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: periodVisible.value,
      "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((periodVisible).value = $event)),
      title: "切换统计周期",
      width: "460px",
      "close-on-click-modal": false
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          onClick: _cache[4] || (_cache[4] = $event => (periodVisible.value = false))
        }, {
          default: withCtx(() => [...(_cache[28] || (_cache[28] = [
            createTextVNode("再改条件", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          type: "primary",
          loading: loading.value,
          onClick: applyPeriod
        }, {
          default: withCtx(() => [...(_cache[29] || (_cache[29] = [
            createTextVNode("确认切换", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ]),
      default: withCtx(() => [
        _cache[30] || (_cache[30] = createElementVNode("p", { class: "usb-dialog__tip" }, "周期是全页唯一总控条件：切换后指标卡、覆盖率与三个页签同步重取，分页回到第 1 页。", -1)),
        createElementVNode("div", _hoisted_50, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(_ctx.periods, (item) => {
            return (openBlock(), createElementBlock("button", {
              key: item.value,
              type: "button",
              class: normalizeClass(["usb-periods__item", { 'is-active': periodDraft.value === item.value }]),
              onClick: $event => (periodDraft.value = item.value)
            }, [
              createElementVNode("span", _hoisted_52, toDisplayString(item.label), 1),
              createElementVNode("span", _hoisted_53, toDisplayString(item.meta), 1)
            ], 10, _hoisted_51))
          }), 128))
        ]),
        createElementVNode("div", _hoisted_54, "数据截止 " + toDisplayString(updatedAt.value || '尚未取到') + "，迟到数据在 T+1 重算。", 1)
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: exportVisible.value,
      "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((exportVisible).value = $event)),
      title: "导出确认",
      width: "480px",
      "close-on-click-modal": false
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          onClick: _cache[6] || (_cache[6] = $event => (exportVisible.value = false))
        }, {
          default: withCtx(() => [...(_cache[32] || (_cache[32] = [
            createTextVNode("再改条件", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          type: "primary",
          loading: exporting.value,
          disabled: exporting.value,
          onClick: confirmExport
        }, {
          default: withCtx(() => [...(_cache[33] || (_cache[33] = [
            createTextVNode("确认导出", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "disabled"])
      ]),
      default: withCtx(() => [
        _cache[34] || (_cache[34] = createElementVNode("p", { class: "usb-dialog__tip" }, "将按当前条件在前端生成 CSV 文件并直接下载，不经过后端导出服务。", -1)),
        createVNode(_component_el_descriptions, {
          column: 2,
          border: "",
          size: "small"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "统计周期" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(periodLabel.value), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "页签" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(tabLabel.value), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "资源类型" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(typeLabel.value), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "预计行数" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(exportRowsHint.value), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "文件格式" }, {
              default: withCtx(() => [...(_cache[31] || (_cache[31] = [
                createTextVNode("CSV（UTF-8，含表头）", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "文件名" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(exportFileName.value), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: noteVisible.value,
      "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((noteVisible).value = $event)),
      title: "口径说明",
      width: "520px"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          type: "primary",
          onClick: _cache[8] || (_cache[8] = $event => (noteVisible.value = false))
        }, {
          default: withCtx(() => [...(_cache[35] || (_cache[35] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 2,
          border: "",
          size: "small"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "统计对象" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(noteRow.statObject || noteRow.resourceType || '全周期合计'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "资源类型" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(noteRow.resourceType || '全部'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "访问次数" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(numText(noteRow.visitCount !== undefined ? noteRow.visitCount : noteRow.visits)), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "服务调用量" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(callText(noteRow.callQty !== undefined ? noteRow.callQty : noteRow.calls)), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "覆盖率" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(coverText(noteRow.coverRate !== undefined ? noteRow.coverRate : noteRow.avgCover)), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "统计时间" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(noteRow.statTime || updatedAt.value || '—'), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        _cache[36] || (_cache[36] = createElementVNode("p", { class: "usb-dialog__note" }, " 取数来源：usage_stat_board / usage_stat_list；覆盖率分子为当期有访问的部门数，分母为在册部门数； 访问次数按页面访问按日汇总，迟到数据 T+1 重算。口径为空时请到台账页补录。 ", -1))
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-1816a8e2"]]);

export { Page, Page as default };

const { ref, reactive, computed, onMounted, resolveComponent, openBlock, createElementBlock, createVNode, withCtx, unref, createElementVNode, Fragment, renderList, normalizeClass, toDisplayString, normalizeStyle, createTextVNode, createBlock, createCommentVNode  } = window.__HC_VUE__ || {};
const { useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "m-page usage-stats-board-m" };
const _hoisted_2 = { class: "m-kpis" };
const _hoisted_3 = { class: "m-kpi__label" };
const _hoisted_4 = { class: "m-kpi__value" };
const _hoisted_5 = { class: "m-kpi__foot" };
const _hoisted_6 = { class: "m-block" };
const _hoisted_7 = { class: "m-block__head" };
const _hoisted_8 = { class: "m-block__tip" };
const _hoisted_9 = {
  key: 0,
  class: "m-skeleton"
};
const _hoisted_10 = { class: "m-skeleton__tip" };
const _hoisted_11 = {
  key: 1,
  class: "m-empty"
};
const _hoisted_12 = {
  key: 2,
  class: "m-cov"
};
const _hoisted_13 = ["onClick"];
const _hoisted_14 = { class: "m-cov__name" };
const _hoisted_15 = { class: "m-cov__track" };
const _hoisted_16 = { class: "m-cov__sub" };
const _hoisted_17 = {
  key: 0,
  class: "m-error"
};
const _hoisted_18 = { class: "m-error__text" };
const _hoisted_19 = {
  key: 0,
  class: "m-list"
};
const _hoisted_20 = {
  key: 0,
  class: "m-empty"
};
const _hoisted_21 = { class: "m-empty__text" };
const _hoisted_22 = ["onClick"];
const _hoisted_23 = { class: "m-card__top" };
const _hoisted_24 = { class: "m-card__name" };
const _hoisted_25 = { class: "m-card__figs" };
const _hoisted_26 = { class: "m-card__fig" };
const _hoisted_27 = { class: "m-card__fig" };
const _hoisted_28 = { class: "m-card__bar" };
const _hoisted_29 = { class: "m-card__time" };
const _hoisted_30 = {
  key: 1,
  class: "m-list"
};
const _hoisted_31 = {
  key: 0,
  class: "m-empty"
};
const _hoisted_32 = { class: "m-rank__no" };
const _hoisted_33 = { class: "m-rank__name" };
const _hoisted_34 = { class: "m-rank__track" };
const _hoisted_35 = { class: "m-rank__sub" };
const _hoisted_36 = { class: "m-pager" };
const _hoisted_37 = { class: "m-pager__total" };
const _hoisted_38 = {
  key: 0,
  class: "m-pager__tip"
};
const _hoisted_39 = { class: "m-actions" };
const _hoisted_40 = { class: "m-popup" };
// 数据服务（登记名与路径逐字对应，便于服务可用性门禁核对）
const URL_LIST = '/api/lc/data-service/usage_stat_list';
const URL_STAT = '/api/lc/data-service/usage_stat_board';
const URL_RANK = '/api/lc/data-service/usage_dept_rank';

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


const router = useRouter();
const TYPE_COLORS = { 看板: '#1B5FA8', 报表: '#2E9E5B', 'API服务': '#D98A1F', 问数: '#5B6B82' };
const TYPE_LABELS = { ALL: '全部资源', 看板: '看板', 报表: '报表', 'API服务': 'API服务', 问数: '问数' };
const PERIODS = [
  { value: '2026-10', label: '2026-10 当月' },
  { value: '2026-W44', label: '2026-W44 当周' },
  { value: '2026-09', label: '2026-09 上月' }
];
const TAB_LABELS = { resource: '资源使用', service: '服务调用', dept: '部门排行' };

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

const noteVisible = ref(false);
const noteRow = reactive({ statObject: '', resourceType: '', visitCount: undefined, callQty: undefined, coverRate: undefined, statTime: '' });

const periodOptions = PERIODS.map((item) => ({ text: item.label, value: item.value }));
const typeOptions = [
  { text: '全部资源', value: 'ALL' },
  { text: '看板', value: '看板' },
  { text: '报表', value: '报表' },
  { text: 'API服务', value: 'API服务' },
  { text: '问数', value: '问数' }
];

// ---------- 文案工具 ----------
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

// ---------- 列表解析 ----------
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

const listType = computed(() => (activeTab.value === 'service' ? 'API服务' : (resourceType.value || 'ALL')));

const typeLabel = computed(() => TYPE_LABELS[listType.value] || listType.value);

const emptyText = computed(() => {
  if (activeTab.value === 'service') return '本周期没有 API 服务被调用，可切到资源使用页签看全类型记录'
  return '本周期暂无资源使用记录，换个周期或把资源类型改回全部'
});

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

const kpis = computed(() => {
  const sum = boardSum.value;
  return [
    { key: 'visits', label: '总访问', value: numText(sum.visits), foot: sum.types + ' 类资源合计', tone: 'info' },
    { key: 'calls', label: '总调用', value: numText(sum.calls), foot: 'API 服务调用合计', tone: sum.calls > 0 ? 'success' : 'muted' },
    { key: 'cover', label: '平均覆盖率', value: coverText(sum.avgCover), foot: '按资源类型取平均', tone: toneOf(sum.avgCover) },
    { key: 'types', label: '资源类型数', value: String(sum.types), foot: '对象 ' + numText(sum.cnt) + ' 个', tone: 'info' }
  ]
});

const typeRows = computed(() => boardRows.value.filter((row) => row && row.resourceType));

const maxVisits = computed(() => {
  const list = typeRows.value.map((row) => num(row.visits));
  return list.length ? Math.max.apply(null, list) : 0
});

const hasData = computed(() => boardRows.value.length > 0 || listRows.value.length > 0 || deptRows.value.length > 0);

const pagerTotal = computed(() => (activeTab.value === 'dept' ? deptRows.value.length : listTotal.value));

const pagerText = computed(() => {
  if (activeTab.value === 'dept') return '共 ' + deptRows.value.length + ' 条，只取前十'
  return '共 ' + listTotal.value + ' 条，每页 ' + pageSize.value + ' 条'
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

function deptWidth(row) {
  const list = deptRows.value.map((item) => num(item.visits));
  const max = list.length ? Math.max.apply(null, list) : 0;
  if (!max) return '0%'
  return Math.max(4, Math.round((num(row.visits) / max) * 100)) + '%'
}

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
  if (activeTab.value === 'dept') activeTab.value = 'resource';
  pageNum.value = 1;
  loadList();
}

function handlePageChange() {
  loadList();
}

function goBack() {
  router.back();
}

function openRow(row) {
  noteRow.statObject = (row && row.statObject) || '';
  noteRow.resourceType = (row && row.resourceType) || '';
  noteRow.visitCount = row ? (row.visitCount !== undefined ? row.visitCount : row.visits) : undefined;
  noteRow.callQty = row ? (row.callQty !== undefined ? row.callQty : row.calls) : undefined;
  noteRow.coverRate = row ? (row.coverRate !== undefined ? row.coverRate : row.avgCover) : undefined;
  noteRow.statTime = (row && row.statTime) || updatedAt.value;
  noteVisible.value = true;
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

function exportFileName() {
  const tab = activeTab.value === 'dept' ? 'dept-rank' : (activeTab.value === 'service' ? 'api-call' : 'resource-use');
  return 'usage-stats-board_' + currentPeriod.value + '_' + tab + '.csv'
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

function openExport() {
  if (!hasData.value) {
    showToast('当前周期还没有可导出的记录');
    return
  }
  const expect = activeTab.value === 'dept'
    ? deptRows.value.length + ' 行（前十）'
    : listTotal.value + ' 行';
  showConfirmDialog({
    title: '导出确认',
    message: '统计周期：' + periodLabel.value
      + '\n页签：' + (TAB_LABELS[activeTab.value] || '')
      + '\n资源类型：' + typeLabel.value
      + '\n预计行数：' + expect
      + '\n文件：' + exportFileName(),
    confirmButtonText: '确认导出',
    cancelButtonText: '再改条件'
  }).then(() => {
    exporting.value = true;
    return collectExportRows()
      .then((rows) => {
        if (!rows.length) {
          showToast('当前页签没有可导出的记录');
          return
        }
        saveCsv(buildCsv(rows), exportFileName());
        showToast('已导出 ' + rows.length + ' 行');
      })
      .catch((err) => {
        showToast('导出失败：' + ((err && err.message) || '接口异常'));
      })
      .finally(() => {
        exporting.value = false;
      })
  }).catch(() => {});
}

onMounted(reloadAll);

return (_ctx, _cache) => {
  const _component_van_nav_bar = resolveComponent("van-nav-bar");
  const _component_van_dropdown_item = resolveComponent("van-dropdown-item");
  const _component_van_dropdown_menu = resolveComponent("van-dropdown-menu");
  const _component_van_button = resolveComponent("van-button");
  const _component_van_tab = resolveComponent("van-tab");
  const _component_van_tabs = resolveComponent("van-tabs");
  const _component_van_loading = resolveComponent("van-loading");
  const _component_van_pagination = resolveComponent("van-pagination");
  const _component_van_cell = resolveComponent("van-cell");
  const _component_van_cell_group = resolveComponent("van-cell-group");
  const _component_van_popup = resolveComponent("van-popup");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createVNode(_component_van_nav_bar, {
      title: "数据利用统计看板",
      "left-arrow": "",
      fixed: "",
      placeholder: "",
      onClickLeft: goBack
    }),
    createVNode(_component_van_dropdown_menu, {
      class: "m-filter",
      "active-color": "#1B5FA8"
    }, {
      default: withCtx(() => [
        createVNode(_component_van_dropdown_item, {
          modelValue: currentPeriod.value,
          "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((currentPeriod).value = $event)),
          options: unref(periodOptions),
          disabled: loading.value,
          onChange: reloadAll
        }, null, 8, ["modelValue", "options", "disabled"]),
        createVNode(_component_van_dropdown_item, {
          modelValue: resourceType.value,
          "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((resourceType).value = $event)),
          options: typeOptions,
          disabled: activeTab.value === 'dept' || loading.value,
          onChange: handleTypeChange
        }, null, 8, ["modelValue", "disabled"])
      ]),
      _: 1
    }),
    createElementVNode("section", _hoisted_2, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(kpis.value, (card) => {
        return (openBlock(), createElementBlock("article", {
          key: card.key,
          class: normalizeClass(["m-kpi", 'is-' + card.tone])
        }, [
          createElementVNode("span", _hoisted_3, toDisplayString(card.label), 1),
          createElementVNode("span", _hoisted_4, toDisplayString(card.value), 1),
          createElementVNode("span", _hoisted_5, toDisplayString(card.foot), 1)
        ], 2))
      }), 128))
    ]),
    createElementVNode("section", _hoisted_6, [
      createElementVNode("div", _hoisted_7, [
        _cache[6] || (_cache[6] = createElementVNode("span", { class: "m-block__title" }, "资源类型覆盖", -1)),
        createElementVNode("span", _hoisted_8, toDisplayString(periodLabel.value) + " · 条长为访问占比", 1)
      ]),
      (statLoading.value)
        ? (openBlock(), createElementBlock("div", _hoisted_9, [
            (openBlock(), createElementBlock(Fragment, null, renderList(4, (n) => {
              return createElementVNode("i", {
                key: n,
                style: normalizeStyle({ width: 36 + n * 12 + '%' })
              }, null, 4)
            }), 64)),
            createElementVNode("p", _hoisted_10, "正在加载 " + toDisplayString(periodLabel.value) + " 的统计数据…", 1)
          ]))
        : (!typeRows.value.length)
          ? (openBlock(), createElementBlock("div", _hoisted_11, [
              _cache[8] || (_cache[8] = createElementVNode("p", { class: "m-empty__text" }, "本周期暂无资源使用记录，换个周期再看", -1)),
              createVNode(_component_van_button, {
                size: "small",
                type: "primary",
                plain: "",
                class: "m-mini-btn",
                onClick: reloadAll
              }, {
                default: withCtx(() => [...(_cache[7] || (_cache[7] = [
                  createTextVNode("重新加载", -1)
                ]))]),
                _: 1
              })
            ]))
          : (openBlock(), createElementBlock("div", _hoisted_12, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(typeRows.value, (row) => {
                return (openBlock(), createElementBlock("div", {
                  key: row.resourceType,
                  class: "m-cov__row",
                  onClick: $event => (openRow(row))
                }, [
                  createElementVNode("span", _hoisted_14, [
                    createElementVNode("i", {
                      class: "m-cov__dot",
                      style: normalizeStyle({ background: colorOf(row.resourceType) })
                    }, null, 4),
                    createTextVNode(" " + toDisplayString(row.resourceType), 1)
                  ]),
                  createElementVNode("span", {
                    class: normalizeClass(["m-cov__pct", 'is-' + toneOf(row.avgCover)])
                  }, toDisplayString(coverText(row.avgCover)), 3),
                  createElementVNode("span", _hoisted_15, [
                    createElementVNode("i", {
                      class: "m-cov__fill",
                      style: normalizeStyle({ width: covWidth(row), background: colorOf(row.resourceType) })
                    }, null, 4)
                  ]),
                  createElementVNode("span", _hoisted_16, "访问 " + toDisplayString(numText(row.visits)) + " · 调用 " + toDisplayString(callText(row.calls)) + " · 对象 " + toDisplayString(numText(row.cnt)) + " 个", 1)
                ], 8, _hoisted_13))
              }), 128)),
              _cache[9] || (_cache[9] = createElementVNode("p", { class: "m-cov__note" }, "覆盖率分子为当期有访问的部门数，分母为在册部门数；迟到数据 T+1 重算。", -1))
            ]))
    ]),
    createVNode(_component_van_tabs, {
      active: activeTab.value,
      "onUpdate:active": _cache[2] || (_cache[2] = $event => ((activeTab).value = $event)),
      class: "m-tabs",
      sticky: "",
      "offset-top": 46,
      "active-color": "#1B5FA8",
      onChange: handleTabChange
    }, {
      default: withCtx(() => [
        createVNode(_component_van_tab, {
          title: '资源使用(' + countText(tabCount.all) + ')',
          name: "resource"
        }, null, 8, ["title"]),
        createVNode(_component_van_tab, {
          title: '服务调用(' + countText(tabCount.api) + ')',
          name: "service"
        }, null, 8, ["title"]),
        createVNode(_component_van_tab, {
          title: '部门排行(' + countText(tabCount.dept) + ')',
          name: "dept"
        }, null, 8, ["title"])
      ]),
      _: 1
    }, 8, ["active"]),
    (errorMsg.value || listError.value)
      ? (openBlock(), createElementBlock("div", _hoisted_17, [
          createElementVNode("p", _hoisted_18, "统计服务未返回：" + toDisplayString(errorMsg.value || listError.value), 1),
          createVNode(_component_van_button, {
            size: "small",
            type: "primary",
            class: "m-mini-btn",
            onClick: reloadAll
          }, {
            default: withCtx(() => [...(_cache[10] || (_cache[10] = [
              createTextVNode("重试", -1)
            ]))]),
            _: 1
          })
        ]))
      : (loading.value || listLoading.value || deptLoading.value)
        ? (openBlock(), createBlock(_component_van_loading, {
            key: 1,
            class: "m-loading",
            size: "24px"
          }, {
            default: withCtx(() => [
              createTextVNode(" 正在加载 " + toDisplayString(periodLabel.value) + " 的统计数据… ", 1)
            ]),
            _: 1
          }))
        : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
            (activeTab.value !== 'dept')
              ? (openBlock(), createElementBlock("div", _hoisted_19, [
                  (!listRows.value.length)
                    ? (openBlock(), createElementBlock("div", _hoisted_20, [
                        createElementVNode("p", _hoisted_21, toDisplayString(emptyText.value), 1),
                        createVNode(_component_van_button, {
                          size: "small",
                          type: "primary",
                          plain: "",
                          class: "m-mini-btn",
                          onClick: reloadAll
                        }, {
                          default: withCtx(() => [...(_cache[11] || (_cache[11] = [
                            createTextVNode("重新加载", -1)
                          ]))]),
                          _: 1
                        })
                      ]))
                    : createCommentVNode("", true),
                  (openBlock(true), createElementBlock(Fragment, null, renderList(listRows.value, (row, idx) => {
                    return (openBlock(), createElementBlock("article", {
                      key: row.statObject + '-' + idx,
                      class: "m-card",
                      onClick: $event => (openRow(row))
                    }, [
                      createElementVNode("div", _hoisted_23, [
                        createElementVNode("span", _hoisted_24, toDisplayString(row.statObject), 1),
                        createElementVNode("span", {
                          class: normalizeClass(["m-tag", 'tone-' + tagTone(row.resourceType)])
                        }, toDisplayString(row.resourceType), 3)
                      ]),
                      createElementVNode("div", _hoisted_25, [
                        createElementVNode("span", _hoisted_26, [
                          _cache[12] || (_cache[12] = createTextVNode("访问 ", -1)),
                          createElementVNode("b", null, toDisplayString(numText(row.visitCount)), 1)
                        ]),
                        createElementVNode("span", _hoisted_27, [
                          _cache[13] || (_cache[13] = createTextVNode("调用 ", -1)),
                          createElementVNode("b", null, toDisplayString(callText(row.callQty)), 1)
                        ]),
                        createElementVNode("span", {
                          class: normalizeClass(["m-card__fig", 'is-' + toneOf(row.coverRate)])
                        }, [
                          _cache[14] || (_cache[14] = createTextVNode("覆盖 ", -1)),
                          createElementVNode("b", null, toDisplayString(coverText(row.coverRate)), 1)
                        ], 2)
                      ]),
                      createElementVNode("span", _hoisted_28, [
                        createElementVNode("i", {
                          style: normalizeStyle({ width: shareWidth(row) })
                        }, null, 4)
                      ]),
                      createElementVNode("span", _hoisted_29, "统计时间 " + toDisplayString(row.statTime || '—'), 1)
                    ], 8, _hoisted_22))
                  }), 128))
                ]))
              : (openBlock(), createElementBlock("div", _hoisted_30, [
                  (!deptRows.value.length)
                    ? (openBlock(), createElementBlock("div", _hoisted_31, [
                        _cache[16] || (_cache[16] = createElementVNode("p", { class: "m-empty__text" }, "本周期部门覆盖率尚未生成，切到有数据的周期再看", -1)),
                        createVNode(_component_van_button, {
                          size: "small",
                          type: "primary",
                          plain: "",
                          class: "m-mini-btn",
                          onClick: reloadAll
                        }, {
                          default: withCtx(() => [...(_cache[15] || (_cache[15] = [
                            createTextVNode("重新加载", -1)
                          ]))]),
                          _: 1
                        })
                      ]))
                    : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
                        _cache[17] || (_cache[17] = createElementVNode("p", { class: "m-list__tip" }, "按访问次数倒序，只取前十，前三名用浅底块区分", -1)),
                        (openBlock(true), createElementBlock(Fragment, null, renderList(deptRows.value, (row, idx) => {
                          return (openBlock(), createElementBlock("div", {
                            key: row.deptName + '-' + idx,
                            class: normalizeClass(["m-rank", idx < 3 ? 'is-top' + (idx + 1) : ''])
                          }, [
                            createElementVNode("span", _hoisted_32, toDisplayString(idx + 1), 1),
                            createElementVNode("span", _hoisted_33, toDisplayString(row.deptName), 1),
                            createElementVNode("span", {
                              class: normalizeClass(["m-rank__pct", 'is-' + toneOf(row.avgCover)])
                            }, toDisplayString(coverText(row.avgCover)), 3),
                            createElementVNode("span", _hoisted_34, [
                              createElementVNode("i", {
                                style: normalizeStyle({ width: deptWidth(row) })
                              }, null, 4)
                            ]),
                            createElementVNode("span", _hoisted_35, "访问 " + toDisplayString(numText(row.visits)) + " · 调用 " + toDisplayString(callText(row.calls)), 1)
                          ], 2))
                        }), 128))
                      ], 64))
                ])),
            createElementVNode("div", _hoisted_36, [
              createElementVNode("span", _hoisted_37, toDisplayString(pagerText.value), 1),
              createVNode(_component_van_pagination, {
                modelValue: pageNum.value,
                "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((pageNum).value = $event)),
                "total-items": pagerTotal.value,
                "items-per-page": pageSize.value,
                "show-page-size": 3,
                "force-ellipses": "",
                disabled: activeTab.value === 'dept',
                onChange: handlePageChange
              }, null, 8, ["modelValue", "total-items", "items-per-page", "disabled"]),
              (activeTab.value === 'dept')
                ? (openBlock(), createElementBlock("span", _hoisted_38, "部门排行只取前十，恒为一页"))
                : createCommentVNode("", true)
            ])
          ], 64)),
    createElementVNode("div", _hoisted_39, [
      createVNode(_component_van_button, {
        block: "",
        type: "primary",
        class: "m-btn",
        icon: "down",
        loading: exporting.value,
        disabled: !hasData.value,
        onClick: openExport
      }, {
        default: withCtx(() => [...(_cache[18] || (_cache[18] = [
          createTextVNode("导出 CSV", -1)
        ]))]),
        _: 1
      }, 8, ["loading", "disabled"])
    ]),
    createVNode(_component_van_popup, {
      show: noteVisible.value,
      "onUpdate:show": _cache[5] || (_cache[5] = $event => ((noteVisible).value = $event)),
      position: "bottom",
      round: "",
      closeable: ""
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_40, [
          _cache[20] || (_cache[20] = createElementVNode("div", { class: "m-popup__title" }, "口径说明", -1)),
          createVNode(_component_van_cell_group, { inset: "" }, {
            default: withCtx(() => [
              createVNode(_component_van_cell, {
                title: "统计对象",
                value: noteRow.statObject || noteRow.resourceType || '全周期合计'
              }, null, 8, ["value"]),
              createVNode(_component_van_cell, {
                title: "资源类型",
                value: noteRow.resourceType || '全部'
              }, null, 8, ["value"]),
              createVNode(_component_van_cell, {
                title: "访问次数",
                value: numText(noteRow.visitCount)
              }, null, 8, ["value"]),
              createVNode(_component_van_cell, {
                title: "服务调用量",
                value: callText(noteRow.callQty)
              }, null, 8, ["value"]),
              createVNode(_component_van_cell, {
                title: "覆盖率",
                value: coverText(noteRow.coverRate)
              }, null, 8, ["value"]),
              createVNode(_component_van_cell, {
                title: "统计时间",
                value: noteRow.statTime || updatedAt.value || '—'
              }, null, 8, ["value"])
            ]),
            _: 1
          }),
          _cache[21] || (_cache[21] = createElementVNode("p", { class: "m-popup__tip" }, " 取数来源：usage_stat_board / usage_stat_list；覆盖率分子为当期有访问的部门数，分母为在册部门数，迟到数据 T+1 重算。 ", -1)),
          createVNode(_component_van_button, {
            block: "",
            plain: "",
            type: "primary",
            class: "m-btn",
            onClick: _cache[4] || (_cache[4] = $event => (noteVisible.value = false))
          }, {
            default: withCtx(() => [...(_cache[19] || (_cache[19] = [
              createTextVNode("关闭", -1)
            ]))]),
            _: 1
          })
        ])
      ]),
      _: 1
    }, 8, ["show"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-79590a9f"]]);

export { Page, Page as default };

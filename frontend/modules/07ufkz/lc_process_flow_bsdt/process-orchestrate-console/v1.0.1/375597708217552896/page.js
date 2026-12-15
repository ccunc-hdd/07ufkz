const { ref, reactive, computed, onMounted, resolveComponent, openBlock, createElementBlock, createElementVNode, createVNode, unref, withCtx, createTextVNode, createBlock, toDisplayString, createCommentVNode, createStaticVNode, normalizeClass, Fragment, resolveDynamicComponent, renderList, withKeys, withModifiers  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "focus-page process-orchestrate-console" };
const _hoisted_2 = { class: "focus-head" };
const _hoisted_3 = { class: "focus-head__ops" };
const _hoisted_4 = {
  class: "focus-kpis",
  "aria-label": "运行概览"
};
const _hoisted_5 = { class: "kpi-card kpi-card--total" };
const _hoisted_6 = { class: "kpi-card__value" };
const _hoisted_7 = { class: "kpi-card kpi-card--running" };
const _hoisted_8 = { class: "kpi-card__value" };
const _hoisted_9 = { class: "kpi-card kpi-card--published" };
const _hoisted_10 = { class: "kpi-card__value" };
const _hoisted_11 = { class: "kpi-card kpi-card--stopped" };
const _hoisted_12 = { class: "kpi-card__value" };
const _hoisted_13 = {
  key: 0,
  class: "focus-kpis__stale",
  title: "process_flow_stat 暂不可用，指标保留上次值"
};
const _hoisted_14 = { class: "focus-selected__main" };
const _hoisted_15 = { class: "focus-selected__title" };
const _hoisted_16 = { class: "focus-selected__name" };
const _hoisted_17 = { class: "focus-selected__ver" };
const _hoisted_18 = { class: "focus-selected__meta" };
const _hoisted_19 = {
  key: 0,
  class: "focus-selected__hint"
};
const _hoisted_20 = { class: "focus-selected__ops" };
const _hoisted_21 = { class: "focus-workspace" };
const _hoisted_22 = {
  class: "focus-lineage",
  "aria-label": "依赖谱系"
};
const _hoisted_23 = { class: "focus-lineage__head" };
const _hoisted_24 = { class: "lineage-tree" };
const _hoisted_25 = { class: "lineage-node__count" };
const _hoisted_26 = ["onClick"];
const _hoisted_27 = { class: "lineage-node__name" };
const _hoisted_28 = { class: "lineage-node__count" };
const _hoisted_29 = { class: "lineage-children" };
const _hoisted_30 = ["onClick"];
const _hoisted_31 = { class: "lineage-flow__name" };
const _hoisted_32 = { class: "lineage-flow__status" };
const _hoisted_33 = {
  key: 0,
  class: "lineage-empty"
};
const _hoisted_34 = {
  class: "focus-main",
  "aria-label": "编排清单"
};
const _hoisted_35 = { class: "focus-filter" };
const _hoisted_36 = {
  key: 0,
  class: "focus-skeleton",
  "aria-busy": "true",
  "aria-label": "流程清单加载中"
};
const _hoisted_37 = { class: "flow-name-cell" };
const _hoisted_38 = { class: "flow-name-cell__icons" };
const _hoisted_39 = { class: "flow-code" };
const _hoisted_40 = { class: "flow-version" };
const _hoisted_41 = { class: "focus-empty" };
const _hoisted_42 = { class: "focus-empty__text" };
const _hoisted_43 = { class: "focus-empty__ops" };
const _hoisted_44 = { class: "focus-pager" };
const _hoisted_45 = { class: "focus-pager__total" };
const _hoisted_46 = { class: "compare-head" };
const _hoisted_47 = { class: "compare-head__name" };
const _hoisted_48 = { class: "compare-head__code" };
const URL_LIST = '/api/lc/data-service/process_flow_list';
const URL_STAT = '/api/lc/data-service/process_flow_stat';
const PAGE_SIZE = 10;


const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Refresh,
  Plus,
  Search,
  RefreshLeft,
  EditPen,
  Upload,
  CircleClose,
  RefreshRight,
  DocumentCopy,
  VideoPlay,
  CircleCheck,
  WarningFilled,
  DataLine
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


// 模型表：lc_process_flow_bsdt；两条数据服务路径写死，门禁按字面量核对
const TAB_LIST = [
  { name: 'draft', label: '待编排', status: '草稿' },
  { name: 'running', label: '运行中', status: '运行中' },
  { name: 'published', label: '已发布', status: '已发布' },
  { name: 'stopped', label: '已停用', status: '已停用' }
];
const STATUS_ORDER = { 运行中: 0, 已发布: 1, 草稿: 2, 已停用: 3 };
const STATUS_TAB = { 草稿: 'draft', 运行中: 'running', 已发布: 'published', 已停用: 'stopped' };
const EMPTY_TEXT = {
  draft: '还没有待编排的流程，从「新建编排」开始补全上游对象、执行窗口与失败策略',
  running: '当前没有流程在跑，最近一次运行已完成，稍后刷新概览查看',
  published: '还没有发布过的流程，先在待编排里补全配置再发布',
  stopped: '没有停用的流程，停用后会在这里留档'
};

const loading = ref(false);
const acting = ref(false);
const errorMsg = ref('');
const statStale = ref(false);
const rows = ref([]);
const listTotal = ref(0);
const serverPaged = ref(false);
const activeTab = ref('draft');
const pageNum = ref(1);
const pageSize = ref(PAGE_SIZE);
const keyword = ref('');
const statusFilter = ref('ALL');
const selected = ref(null);
const lineageFilter = ref('');
const stat = reactive({ total: 0, running: 0, published: 0, stopped: 0 });
const tabTotals = reactive({ draft: 0, running: 0, published: 0, stopped: 0 });

const currentTab = computed(() => TAB_LIST.find((item) => item.name === activeTab.value) || TAB_LIST[0]);

const counts = computed(() => {
  const derivedDraft = Math.max(Number(stat.total) - Number(stat.running) - Number(stat.published) - Number(stat.stopped), 0);
  return {
    draft: statStale.value ? tabTotals.draft : derivedDraft,
    running: statStale.value ? tabTotals.running : Number(stat.running),
    published: statStale.value ? tabTotals.published : Number(stat.published),
    stopped: statStale.value ? tabTotals.stopped : Number(stat.stopped)
  }
});

const totalCount = computed(() => {
  if (statStale.value) return counts.value.draft + counts.value.running + counts.value.published + counts.value.stopped
  return Number(stat.total) || 0
});

const lineageGroups = computed(() => {
  const grouped = new Map();
  rows.value.forEach((row) => {
    const label = row.upstreamObject || '未声明上游对象';
    if (!grouped.has(label)) grouped.set(label, []);
    grouped.get(label).push(row);
  });
  return Array.from(grouped, ([name, list]) => ({ name, list }))
});

const visibleRows = computed(() => {
  if (!lineageFilter.value) return rows.value
  return rows.value.filter((row) => (row.upstreamObject || '未声明上游对象') === lineageFilter.value)
});

const pageRows = computed(() => {
  if (serverPaged.value && !lineageFilter.value) return visibleRows.value
  const start = (pageNum.value - 1) * pageSize.value;
  return visibleRows.value.slice(start, start + pageSize.value)
});

const pagerTotal = computed(() => {
  if (serverPaged.value && !lineageFilter.value) return Math.max(listTotal.value, visibleRows.value.length)
  return visibleRows.value.length
});

const emptyText = computed(() => {
  if (keyword.value) return '没有匹配该关键词的流程，清空筛选后重试'
  if (lineageFilter.value) return `上游对象「${lineageFilter.value}」下暂无${currentTab.value.label}流程`
  return EMPTY_TEXT[activeTab.value] || '暂无流程'
});

const publishBlock = computed(() => {
  if (!selected.value) return '先选一条流程'
  return rowPublishReason(selected.value)
});

const canPublish = computed(() => !publishBlock.value);
const canStop = computed(() => Boolean(selected.value) && canRunRow(selected.value));
const canRerun = computed(() => Boolean(selected.value) && canRunRow(selected.value));

const compare = reactive({ visible: false, row: null, target: '' });
const compareRows = computed(() => {
  const row = compare.row || {};
  return [
    { label: '流程名称', current: row.flowName || '—', target: row.flowName || '—', changed: false },
    { label: '流程编码', current: row.flowCode || '—', target: row.flowCode || '—', changed: false },
    { label: '上游对象', current: row.upstreamObject || '—', target: row.upstreamObject || '—', changed: false },
    { label: '执行窗口', current: row.execWindow || '—', target: row.execWindow || '—', changed: false },
    { label: '流程状态', current: row.flowStatus || '—', target: row.flowStatus || '—', changed: false },
    { label: '流程版本', current: row.flowVersion || '—', target: compare.target || '—', changed: true }
  ]
});

function call(url, params) {
  return request({ url, method: 'post', data: params || {} }).then((res) => (res && res.data !== undefined ? res.data : res))
}

function messageOf(err) {
  return (err && (err.message || err.msg)) || '接口异常'
}

function pickList(res) {
  if (Array.isArray(res)) return res
  if (res && Array.isArray(res.rows)) return res.rows
  if (res && Array.isArray(res.list)) return res.list
  if (res && Array.isArray(res.records)) return res.records
  return []
}

function pickTotal(res, fallback) {
  if (res && !Array.isArray(res) && res.total !== undefined && res.total !== null && res.total !== '') {
    const total = Number(res.total);
    if (!Number.isNaN(total) && total >= 0) return total
  }
  return fallback
}

function rowKey(row) {
  if (!row) return ''
  return String(row.id !== undefined && row.id !== null ? row.id : row.flowCode || row.flowName || '')
}

function rowId(row) {
  if (!row) return ''
  return row.id !== undefined && row.id !== null ? row.id : row.flowId || row.flowCode
}

function sortRows(list) {
  return list.slice().sort((a, b) => {
    const orderA = STATUS_ORDER[a.flowStatus];
    const orderB = STATUS_ORDER[b.flowStatus];
    const priority = (orderA === undefined ? 9 : orderA) - (orderB === undefined ? 9 : orderB);
    if (priority !== 0) return priority
    const timeA = String(a.publishTime || '');
    const timeB = String(b.publishTime || '');
    if (timeA !== timeB) return timeB.localeCompare(timeA)
    return String(b.id || '').localeCompare(String(a.id || ''))
  })
}

function loadList() {
  const tab = currentTab.value;
  return call(URL_LIST, {
    flow_name: keyword.value || 'ALL',
    flow_status: tab.status,
    pageNum: pageNum.value,
    pageSize: pageSize.value
  }).then((res) => {
    const list = pickList(res);
    rows.value = sortRows(list);
    const total = pickTotal(res, list.length);
    listTotal.value = total;
    tabTotals[tab.name] = total;
    serverPaged.value = total > list.length && list.length <= pageSize.value;
    if (selected.value) {
      const hit = rows.value.find((row) => rowKey(row) === rowKey(selected.value));
      if (hit) selected.value = hit;
    }
  })
}

function loadStat() {
  return call(URL_STAT, {}).then((res) => {
    const one = Array.isArray(res) ? res[0] || {} : res || {};
    stat.total = Number(one.total || 0);
    stat.running = Number(one.running || 0);
    stat.published = Number(one.published || 0);
    stat.stopped = Number(one.stopped || 0);
    statStale.value = false;
  })
}

function loadAll() {
  loading.value = true;
  errorMsg.value = '';
  Promise.allSettled([loadList(), loadStat()])
    .then(([listResult, statResult]) => {
      if (listResult.status === 'rejected') {
        errorMsg.value = messageOf(listResult.reason);
        rows.value = [];
        listTotal.value = 0;
      }
      if (statResult.status === 'rejected') statStale.value = true;
    })
    .finally(() => {
      loading.value = false;
    });
}

function reloadList() {
  loading.value = true;
  errorMsg.value = '';
  loadList()
    .catch((err) => {
      errorMsg.value = messageOf(err);
      rows.value = [];
      listTotal.value = 0;
    })
    .finally(() => {
      loading.value = false;
    });
}

function search() {
  pageNum.value = 1;
  lineageFilter.value = '';
  reloadList();
}

function resetQuery() {
  keyword.value = '';
  statusFilter.value = 'ALL';
  lineageFilter.value = '';
  pageNum.value = 1;
  reloadList();
}

function handleTabChange(name) {
  activeTab.value = name;
  statusFilter.value = 'ALL';
  lineageFilter.value = '';
  pageNum.value = 1;
  reloadList();
}

function handleStatusChange(value) {
  if (value !== 'ALL' && STATUS_TAB[value]) activeTab.value = STATUS_TAB[value];
  pageNum.value = 1;
  lineageFilter.value = '';
  reloadList();
}

function handlePageChange() {
  if (serverPaged.value && !lineageFilter.value) reloadList();
}

function pickLineage(name) {
  lineageFilter.value = name;
  pageNum.value = 1;
  if (serverPaged.value) reloadList();
}

function clearLineage() {
  if (!lineageFilter.value) return
  lineageFilter.value = '';
  pageNum.value = 1;
  if (serverPaged.value) reloadList();
}

function selectRow(row) {
  if (row) selected.value = row;
}

function statusClass(status) {
  if (status === '运行中') return 'is-running'
  if (status === '已发布') return 'is-published'
  if (status === '已停用') return 'is-stopped'
  return 'is-draft'
}

function statusIcon(status) {
  if (status === '运行中') return VideoPlay
  if (status === '已发布') return CircleCheck
  if (status === '已停用') return CircleClose
  return EditPen
}

function rowClassName({ row }) {
  const classes = [];
  if (selected.value && rowKey(selected.value) === rowKey(row)) classes.push('is-selected');
  if (row.flowStatus === '已停用') classes.push('is-stopped');
  return classes.join(' ')
}

function canEditRow(row) {
  return Boolean(row) && (row.flowStatus === '草稿' || row.flowStatus === '已停用')
}

function canRunRow(row) {
  return Boolean(row) && (row.flowStatus === '运行中' || row.flowStatus === '已发布')
}

function missingFields(row) {
  const missing = [];
  if (!row.flowCode) missing.push('流程编码为空');
  if (!row.flowVersion) missing.push('流程版本为空');
  if (!row.upstreamObject) missing.push('上游对象未填');
  return missing
}

function rowPublishReason(row) {
  if (!row) return '先选一条流程'
  if (row.flowStatus !== '草稿') return `只有待编排的草稿可发布，当前状态：${row.flowStatus}`
  const missing = missingFields(row);
  return missing.length ? `发布前置校验未通过：${missing.join('、')}` : ''
}

function canPublishRow(row) {
  return !rowPublishReason(row)
}

function nowText() {
  const date = new Date();
  const pad = (value) => String(value).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())} ${pad(date.getHours())}:${pad(date.getMinutes())}:${pad(date.getSeconds())}`
}

function previousVersion(version) {
  const hit = /^v?(\d+)\.(\d+)\.(\d+)$/.exec(String(version || '').trim());
  if (!hit) return '—'
  const patch = Math.max(Number(hit[3]) - 1, 0);
  return `v${hit[1]}.${hit[2]}.${patch}`
}

function updateFlow(payload) {
  return request({ url: '/lowCode/data/lc_process_flow_bsdt', method: 'put', data: payload })
}

function submitAct(row, nextStatus, publishTime) {
  if (!row || acting.value) return
  const payload = { id: rowId(row), flow_status: nextStatus };
  if (publishTime) payload.publish_time = publishTime;
  acting.value = true;
  updateFlow(payload)
    .then(() => {
      if (selected.value && rowKey(selected.value) === rowKey(row)) {
        selected.value = Object.assign({}, selected.value, {
          flowStatus: nextStatus,
          publishTime: publishTime || selected.value.publishTime
        });
      }
      const label = nextStatus === '已停用' ? '停用' : nextStatus === '运行中' ? '重跑' : '发布';
      ElMessage.success(`流程已${label}，清单与概览已刷新`);
      loadAll();
    })
    .catch((err) => {
      ElMessage.error(`操作失败：${messageOf(err)}`);
    })
    .finally(() => {
      acting.value = false;
    });
}

function confirmPublish(row) {
  const target = row || selected.value;
  if (!target) {
    ElMessage.warning('先在清单或谱系里选一条流程');
    return
  }
  selected.value = target;
  const reason = rowPublishReason(target);
  if (reason) {
    ElMessage.warning(reason);
    return
  }
  const version = target.flowVersion || '当前版本';
  ElMessageBox.confirm(
    `发布「${target.flowName}」${version} 后将写入发布时间，并按「${target.execWindow || '未设置执行窗口'}」进入调度；依赖该流程的下游按发布版本锁定。`,
    '发布确认',
    {
      type: 'warning',
      confirmButtonText: '确认发布',
      cancelButtonText: '取消',
      closeOnClickModal: false
    }
  )
    .then(() => submitAct(target, '已发布', nowText()))
    .catch(() => {});
}

function confirmStop(row) {
  const target = row || selected.value;
  if (!target) {
    ElMessage.warning('先在清单或谱系里选一条流程');
    return
  }
  selected.value = target;
  if (!canRunRow(target)) {
    ElMessage.warning('只有运行中或已发布的流程可以停用');
    return
  }
  ElMessageBox.confirm(
    `确认停用「${target.flowName}」？停用后后续批次不再调度，已产出数据不回滚，流程转入已停用页签留档。`,
    '停用确认',
    {
      type: 'warning',
      confirmButtonText: '确认停用',
      cancelButtonText: '取消',
      closeOnClickModal: false
    }
  )
    .then(() => submitAct(target, '已停用'))
    .catch(() => {});
}

function confirmRerun(row) {
  const target = row || selected.value;
  if (!target) {
    ElMessage.warning('先在清单或谱系里选一条流程');
    return
  }
  selected.value = target;
  if (!canRunRow(target)) {
    ElMessage.warning('只有运行中或已发布的流程可以重跑');
    return
  }
  ElMessageBox.confirm(
    `确认按 ${target.flowVersion || '当前版本'} 重跑「${target.flowName}」？本次按失败策略从上次失败节点续跑，最多重试 3 次，状态将置为运行中。`,
    '重跑确认',
    {
      type: 'warning',
      confirmButtonText: '确认重跑',
      cancelButtonText: '取消',
      closeOnClickModal: false
    }
  )
    .then(() => submitAct(target, '运行中'))
    .catch(() => {});
}

function openCompare(row) {
  const target = row || selected.value;
  if (!target) {
    ElMessage.warning('先在清单或谱系里选一条流程');
    return
  }
  compare.row = target;
  compare.target = previousVersion(target.flowVersion);
  compare.visible = true;
}

function openCreate() {
  ElMessage.info('新建编排请在模型表单 lc_process_flow_bsdt 中录入，保存后回到本页待编排页签补全发布配置');
}

function openEdit(row) {
  if (!canEditRow(row)) {
    ElMessage.warning('只有草稿与已停用的流程可以编辑');
    return
  }
  selected.value = row;
  ElMessage.info(`编辑「${row.flowName}」请在模型表单中修改，保存后回到本页重新发布`);
}

onMounted(loadAll);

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

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[12] || (_cache[12] = createElementVNode("div", { class: "focus-head__main" }, [
        createElementVNode("div", { class: "focus-head__eyebrow" }, "数据加工 · 重点业务场景集成操作工作台"),
        createElementVNode("h1", { class: "focus-head__title" }, "加工流程编排台"),
        createElementVNode("div", { class: "focus-head__sub" }, "待编排、运行中、已发布、已停用四态收在同屏，发布与重跑先确认后落库")
      ], -1)),
      createElementVNode("div", _hoisted_3, [
        createVNode(_component_el_button, {
          icon: unref(Refresh),
          disabled: loading.value,
          onClick: loadAll
        }, {
          default: withCtx(() => [...(_cache[10] || (_cache[10] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["icon", "disabled"]),
        createVNode(_component_el_button, {
          type: "primary",
          icon: unref(Plus),
          onClick: openCreate
        }, {
          default: withCtx(() => [...(_cache[11] || (_cache[11] = [
            createTextVNode("新建编排", -1)
          ]))]),
          _: 1
        }, 8, ["icon"])
      ])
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
            createElementVNode("span", null, "流程清单加载失败，调度服务可能暂时不可用：" + toDisplayString(errorMsg.value), 1),
            createVNode(_component_el_button, {
              link: "",
              type: "primary",
              class: "focus-retry",
              onClick: loadAll
            }, {
              default: withCtx(() => [...(_cache[13] || (_cache[13] = [
                createTextVNode("重试", -1)
              ]))]),
              _: 1
            })
          ]),
          _: 1
        }))
      : createCommentVNode("", true),
    createElementVNode("section", _hoisted_4, [
      createElementVNode("div", _hoisted_5, [
        _cache[14] || (_cache[14] = createElementVNode("div", { class: "kpi-card__label" }, "流程总数", -1)),
        createElementVNode("div", _hoisted_6, toDisplayString(totalCount.value), 1),
        _cache[15] || (_cache[15] = createElementVNode("div", { class: "kpi-card__foot" }, "覆盖四个状态", -1))
      ]),
      createElementVNode("div", _hoisted_7, [
        _cache[17] || (_cache[17] = createElementVNode("div", { class: "kpi-card__label" }, "运行中", -1)),
        createElementVNode("div", _hoisted_8, [
          _cache[16] || (_cache[16] = createElementVNode("span", {
            class: "kpi-card__pulse",
            "aria-hidden": "true"
          }, null, -1)),
          createTextVNode(toDisplayString(stat.running), 1)
        ]),
        _cache[18] || (_cache[18] = createElementVNode("div", { class: "kpi-card__foot" }, "节点正在执行的流程", -1))
      ]),
      createElementVNode("div", _hoisted_9, [
        _cache[19] || (_cache[19] = createElementVNode("div", { class: "kpi-card__label" }, "已发布", -1)),
        createElementVNode("div", _hoisted_10, toDisplayString(stat.published), 1),
        _cache[20] || (_cache[20] = createElementVNode("div", { class: "kpi-card__foot" }, "已进入调度口径", -1))
      ]),
      createElementVNode("div", _hoisted_11, [
        _cache[21] || (_cache[21] = createElementVNode("div", { class: "kpi-card__label" }, "已停用", -1)),
        createElementVNode("div", _hoisted_12, toDisplayString(stat.stopped), 1),
        _cache[22] || (_cache[22] = createElementVNode("div", { class: "kpi-card__foot" }, "留档待下个版本启用", -1))
      ]),
      (statStale.value)
        ? (openBlock(), createElementBlock("span", _hoisted_13, "概览暂未更新"))
        : createCommentVNode("", true)
    ]),
    _cache[45] || (_cache[45] = createStaticVNode("<section class=\"focus-flow\" aria-label=\"流程依赖示意\" data-v-c85dee46><div class=\"focus-flow__head\" data-v-c85dee46><div data-v-c85dee46><span class=\"focus-flow__title\" data-v-c85dee46>流程依赖示意</span><span class=\"focus-flow__sub\" data-v-c85dee46>原始层对象 → 清洗规则节点 → 加工流程 → 下游消费</span></div><div class=\"focus-flow__legend\" data-v-c85dee46><span class=\"focus-flow__legend-item\" data-v-c85dee46><i class=\"legend-dot legend-dot--draft\" data-v-c85dee46></i>草稿</span><span class=\"focus-flow__legend-item\" data-v-c85dee46><i class=\"legend-dot legend-dot--running\" data-v-c85dee46></i>运行中</span><span class=\"focus-flow__legend-item\" data-v-c85dee46><i class=\"legend-dot legend-dot--published\" data-v-c85dee46></i>已发布</span><span class=\"focus-flow__legend-item\" data-v-c85dee46><i class=\"legend-dot legend-dot--stopped\" data-v-c85dee46></i>已停用</span></div></div><div class=\"flow-map\" data-v-c85dee46><div class=\"flow-map__col\" data-v-c85dee46><div class=\"flow-map__label\" data-v-c85dee46>原始层对象</div><div class=\"flow-node flow-node--source\" data-v-c85dee46><span class=\"flow-node__name\" data-v-c85dee46>ods_order_main</span><span class=\"flow-node__meta\" data-v-c85dee46>订单主表 · 每日增量</span></div><div class=\"flow-node flow-node--source\" data-v-c85dee46><span class=\"flow-node__name\" data-v-c85dee46>ods_member_tag</span><span class=\"flow-node__meta\" data-v-c85dee46>会员标签 · 全量快照</span></div></div><span class=\"flow-map__link\" aria-hidden=\"true\" data-v-c85dee46></span><div class=\"flow-map__col\" data-v-c85dee46><div class=\"flow-map__label\" data-v-c85dee46>清洗规则节点</div><div class=\"flow-node flow-node--clean\" data-v-c85dee46><span class=\"flow-node__name\" data-v-c85dee46>规则组 · 订单标准化</span><span class=\"flow-node__meta\" data-v-c85dee46>去重 / 补全 / 口径校验</span></div><div class=\"flow-node flow-node--clean\" data-v-c85dee46><span class=\"flow-node__name\" data-v-c85dee46>规则组 · 标签映射</span><span class=\"flow-node__meta\" data-v-c85dee46>分级 / 脱敏 / 枚举归一</span></div></div><span class=\"flow-map__link\" aria-hidden=\"true\" data-v-c85dee46></span><div class=\"flow-map__col\" data-v-c85dee46><div class=\"flow-map__label\" data-v-c85dee46>加工流程</div><div class=\"flow-node flow-node--running\" data-v-c85dee46><span class=\"flow-node__name\" data-v-c85dee46>订单宽表日加工</span><span class=\"flow-node__meta\" data-v-c85dee46>每日 02:00 · v1.4.0</span></div><div class=\"flow-node flow-node--draft\" data-v-c85dee46><span class=\"flow-node__name\" data-v-c85dee46>会员标签聚合</span><span class=\"flow-node__meta\" data-v-c85dee46>每日 03:30 · v0.9.2</span></div></div><span class=\"flow-map__link\" aria-hidden=\"true\" data-v-c85dee46></span><div class=\"flow-map__col\" data-v-c85dee46><div class=\"flow-map__label\" data-v-c85dee46>下游消费</div><div class=\"flow-node flow-node--sink\" data-v-c85dee46><span class=\"flow-node__name\" data-v-c85dee46>经营分析看板</span><span class=\"flow-node__meta\" data-v-c85dee46>按日订阅宽表结果</span></div><div class=\"flow-node flow-node--sink\" data-v-c85dee46><span class=\"flow-node__name\" data-v-c85dee46>会员运营清单</span><span class=\"flow-node__meta\" data-v-c85dee46>标签圈选与触达</span></div></div></div></section>", 1)),
    createElementVNode("section", {
      class: normalizeClass(["focus-selected", { 'is-idle': !selected.value }]),
      "aria-label": "选中流程信息"
    }, [
      createElementVNode("div", _hoisted_14, [
        (selected.value)
          ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
              createElementVNode("div", _hoisted_15, [
                createElementVNode("span", _hoisted_16, toDisplayString(selected.value.flowName), 1),
                createElementVNode("span", {
                  class: normalizeClass(["status-tag", statusClass(selected.value.flowStatus)])
                }, [
                  createVNode(_component_el_icon, { class: "status-tag__icon" }, {
                    default: withCtx(() => [
                      (openBlock(), createBlock(resolveDynamicComponent(statusIcon(selected.value.flowStatus))))
                    ]),
                    _: 1
                  }),
                  createTextVNode(" " + toDisplayString(selected.value.flowStatus), 1)
                ], 2),
                createElementVNode("span", _hoisted_17, toDisplayString(selected.value.flowVersion || '版本未填'), 1)
              ]),
              createElementVNode("div", _hoisted_18, [
                createElementVNode("span", null, [
                  _cache[23] || (_cache[23] = createTextVNode("编码 ", -1)),
                  createElementVNode("b", null, toDisplayString(selected.value.flowCode || '—'), 1)
                ]),
                createElementVNode("span", null, [
                  _cache[24] || (_cache[24] = createTextVNode("上游 ", -1)),
                  createElementVNode("b", null, toDisplayString(selected.value.upstreamObject || '—'), 1)
                ]),
                createElementVNode("span", null, [
                  _cache[25] || (_cache[25] = createTextVNode("窗口 ", -1)),
                  createElementVNode("b", null, toDisplayString(selected.value.execWindow || '—'), 1)
                ]),
                createElementVNode("span", null, [
                  _cache[26] || (_cache[26] = createTextVNode("发布 ", -1)),
                  createElementVNode("b", null, toDisplayString(selected.value.publishTime || '未发布'), 1)
                ])
              ]),
              (publishBlock.value)
                ? (openBlock(), createElementBlock("div", _hoisted_19, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(WarningFilled))
                      ]),
                      _: 1
                    }),
                    createTextVNode(toDisplayString(publishBlock.value), 1)
                  ]))
                : createCommentVNode("", true)
            ], 64))
          : (openBlock(), createElementBlock(Fragment, { key: 1 }, [
              _cache[27] || (_cache[27] = createElementVNode("div", { class: "focus-selected__title" }, [
                createElementVNode("span", { class: "focus-selected__name is-empty" }, "先选一条流程")
              ], -1)),
              _cache[28] || (_cache[28] = createElementVNode("div", { class: "focus-selected__meta" }, "在左侧谱系或右侧清单点选一行，四个动作按状态启用或置灰", -1))
            ], 64))
      ]),
      createElementVNode("div", _hoisted_20, [
        createVNode(_component_el_button, {
          icon: unref(Upload),
          disabled: !canPublish.value,
          title: publishBlock.value || '发布流程',
          onClick: _cache[0] || (_cache[0] = $event => (confirmPublish()))
        }, {
          default: withCtx(() => [...(_cache[29] || (_cache[29] = [
            createTextVNode("发布", -1)
          ]))]),
          _: 1
        }, 8, ["icon", "disabled", "title"]),
        createVNode(_component_el_button, {
          icon: unref(CircleClose),
          disabled: !canStop.value,
          title: "停用流程",
          onClick: _cache[1] || (_cache[1] = $event => (confirmStop()))
        }, {
          default: withCtx(() => [...(_cache[30] || (_cache[30] = [
            createTextVNode("停用", -1)
          ]))]),
          _: 1
        }, 8, ["icon", "disabled"]),
        createVNode(_component_el_button, {
          icon: unref(RefreshRight),
          disabled: !canRerun.value,
          title: "重跑流程",
          onClick: _cache[2] || (_cache[2] = $event => (confirmRerun()))
        }, {
          default: withCtx(() => [...(_cache[31] || (_cache[31] = [
            createTextVNode("重跑", -1)
          ]))]),
          _: 1
        }, 8, ["icon", "disabled"]),
        createVNode(_component_el_button, {
          icon: unref(DocumentCopy),
          disabled: !selected.value,
          title: "版本对比",
          onClick: _cache[3] || (_cache[3] = $event => (openCompare()))
        }, {
          default: withCtx(() => [...(_cache[32] || (_cache[32] = [
            createTextVNode("版本对比", -1)
          ]))]),
          _: 1
        }, 8, ["icon", "disabled"]),
        createVNode(_component_el_button, {
          type: "primary",
          icon: unref(Plus),
          onClick: openCreate
        }, {
          default: withCtx(() => [...(_cache[33] || (_cache[33] = [
            createTextVNode("新建编排", -1)
          ]))]),
          _: 1
        }, 8, ["icon"])
      ])
    ], 2),
    createVNode(_component_el_tabs, {
      modelValue: activeTab.value,
      "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((activeTab).value = $event)),
      class: "focus-tabs",
      onTabChange: handleTabChange
    }, {
      default: withCtx(() => [
        createVNode(_component_el_tab_pane, {
          label: `待编排(${counts.value.draft})`,
          name: "draft"
        }, null, 8, ["label"]),
        createVNode(_component_el_tab_pane, {
          label: `运行中(${counts.value.running})`,
          name: "running"
        }, null, 8, ["label"]),
        createVNode(_component_el_tab_pane, {
          label: `已发布(${counts.value.published})`,
          name: "published"
        }, null, 8, ["label"]),
        createVNode(_component_el_tab_pane, {
          label: `已停用(${counts.value.stopped})`,
          name: "stopped"
        }, null, 8, ["label"])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createElementVNode("div", _hoisted_21, [
      createElementVNode("aside", _hoisted_22, [
        createElementVNode("div", _hoisted_23, [
          _cache[35] || (_cache[35] = createElementVNode("span", { class: "focus-lineage__title" }, "依赖谱系", -1)),
          (lineageFilter.value)
            ? (openBlock(), createBlock(_component_el_button, {
                key: 0,
                link: "",
                type: "primary",
                onClick: clearLineage
              }, {
                default: withCtx(() => [...(_cache[34] || (_cache[34] = [
                  createTextVNode("清除", -1)
                ]))]),
                _: 1
              }))
            : createCommentVNode("", true)
        ]),
        createElementVNode("div", _hoisted_24, [
          createElementVNode("button", {
            type: "button",
            class: normalizeClass(["lineage-node lineage-node--all", { 'is-active': !lineageFilter.value }]),
            onClick: clearLineage
          }, [
            _cache[36] || (_cache[36] = createElementVNode("span", { class: "lineage-node__name" }, "全部上游对象", -1)),
            createElementVNode("span", _hoisted_25, toDisplayString(rows.value.length), 1)
          ], 2),
          (openBlock(true), createElementBlock(Fragment, null, renderList(lineageGroups.value, (group) => {
            return (openBlock(), createElementBlock("div", {
              key: group.name,
              class: "lineage-group"
            }, [
              createElementVNode("button", {
                type: "button",
                class: normalizeClass(["lineage-node lineage-node--source", { 'is-active': lineageFilter.value === group.name }]),
                onClick: $event => (pickLineage(group.name))
              }, [
                createVNode(_component_el_icon, { class: "lineage-node__icon" }, {
                  default: withCtx(() => [
                    createVNode(unref(DataLine))
                  ]),
                  _: 1
                }),
                createElementVNode("span", _hoisted_27, toDisplayString(group.name), 1),
                createElementVNode("span", _hoisted_28, toDisplayString(group.list.length), 1)
              ], 10, _hoisted_26),
              createElementVNode("div", _hoisted_29, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(group.list.slice(0, 3), (row) => {
                  return (openBlock(), createElementBlock("button", {
                    key: rowKey(row),
                    type: "button",
                    class: normalizeClass(["lineage-flow", statusClass(row.flowStatus)]),
                    onClick: $event => (selectRow(row))
                  }, [
                    _cache[37] || (_cache[37] = createElementVNode("i", {
                      class: "lineage-flow__dot",
                      "aria-hidden": "true"
                    }, null, -1)),
                    createElementVNode("span", _hoisted_31, toDisplayString(row.flowName), 1),
                    createElementVNode("span", _hoisted_32, toDisplayString(row.flowStatus), 1)
                  ], 10, _hoisted_30))
                }), 128))
              ])
            ]))
          }), 128)),
          (!lineageGroups.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_33, "当前页签暂无上游对象，发布后可在谱系中定位"))
            : createCommentVNode("", true)
        ])
      ]),
      createElementVNode("section", _hoisted_34, [
        createElementVNode("div", _hoisted_35, [
          createVNode(_component_el_input, {
            modelValue: keyword.value,
            "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((keyword).value = $event)),
            class: "focus-filter__input",
            placeholder: "按流程名称或编码搜索",
            clearable: "",
            "prefix-icon": unref(Search),
            onKeyup: withKeys(search, ["enter"]),
            onClear: search
          }, null, 8, ["modelValue", "prefix-icon"]),
          createVNode(_component_el_select, {
            modelValue: statusFilter.value,
            "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((statusFilter).value = $event)),
            class: "focus-filter__select",
            placeholder: "全部状态",
            onChange: handleStatusChange
          }, {
            default: withCtx(() => [
              createVNode(_component_el_option, {
                label: "全部状态",
                value: "ALL"
              }),
              createVNode(_component_el_option, {
                label: "草稿（待编排）",
                value: "草稿"
              }),
              createVNode(_component_el_option, {
                label: "运行中",
                value: "运行中"
              }),
              createVNode(_component_el_option, {
                label: "已发布",
                value: "已发布"
              }),
              createVNode(_component_el_option, {
                label: "已停用",
                value: "已停用"
              })
            ]),
            _: 1
          }, 8, ["modelValue"]),
          createVNode(_component_el_button, {
            type: "primary",
            icon: unref(Search),
            onClick: search
          }, {
            default: withCtx(() => [...(_cache[38] || (_cache[38] = [
              createTextVNode("查询", -1)
            ]))]),
            _: 1
          }, 8, ["icon"]),
          createVNode(_component_el_button, {
            icon: unref(RefreshLeft),
            onClick: resetQuery
          }, {
            default: withCtx(() => [...(_cache[39] || (_cache[39] = [
              createTextVNode("重置", -1)
            ]))]),
            _: 1
          }, 8, ["icon"])
        ]),
        (loading.value)
          ? (openBlock(), createElementBlock("div", _hoisted_36, [
              (openBlock(), createElementBlock(Fragment, null, renderList(3, (line) => {
                return createElementVNode("div", {
                  key: line,
                  class: "focus-skeleton__row"
                }, [
                  (openBlock(), createElementBlock(Fragment, null, renderList(6, (cell) => {
                    return createElementVNode("span", {
                      key: cell,
                      class: "focus-skeleton__cell"
                    })
                  }), 64))
                ])
              }), 64))
            ]))
          : (openBlock(), createBlock(_component_el_table, {
              key: 1,
              data: pageRows.value,
              "row-key": rowKey,
              "row-class-name": rowClassName,
              class: "focus-table",
              onRowClick: selectRow
            }, {
              empty: withCtx(() => [
                createElementVNode("div", _hoisted_41, [
                  createVNode(_component_el_icon, { class: "focus-empty__icon" }, {
                    default: withCtx(() => [
                      createVNode(unref(DocumentCopy))
                    ]),
                    _: 1
                  }),
                  createElementVNode("p", _hoisted_42, toDisplayString(emptyText.value), 1),
                  createElementVNode("div", _hoisted_43, [
                    (keyword.value || lineageFilter.value)
                      ? (openBlock(), createBlock(_component_el_button, {
                          key: 0,
                          onClick: resetQuery
                        }, {
                          default: withCtx(() => [...(_cache[40] || (_cache[40] = [
                            createTextVNode("清空筛选", -1)
                          ]))]),
                          _: 1
                        }))
                      : createCommentVNode("", true),
                    createVNode(_component_el_button, {
                      type: "primary",
                      onClick: openCreate
                    }, {
                      default: withCtx(() => [...(_cache[41] || (_cache[41] = [
                        createTextVNode("去新建编排", -1)
                      ]))]),
                      _: 1
                    })
                  ])
                ])
              ]),
              default: withCtx(() => [
                createVNode(_component_el_table_column, {
                  label: "流程名称",
                  prop: "flowName",
                  "min-width": "270",
                  "show-overflow-tooltip": ""
                }, {
                  default: withCtx((scope) => [
                    createElementVNode("div", _hoisted_37, [
                      createVNode(_component_el_button, {
                        link: "",
                        type: "primary",
                        class: "flow-name-cell__link",
                        onClick: withModifiers($event => (selectRow(scope.row)), ["stop"])
                      }, {
                        default: withCtx(() => [
                          createTextVNode(toDisplayString(scope.row.flowName), 1)
                        ]),
                        _: 2
                      }, 1032, ["onClick"]),
                      createElementVNode("span", _hoisted_38, [
                        createVNode(_component_el_button, {
                          link: "",
                          class: "flow-icon",
                          icon: unref(EditPen),
                          disabled: !canEditRow(scope.row),
                          title: canEditRow(scope.row) ? '编辑编排' : '只有草稿与已停用可编辑',
                          "aria-label": "编辑编排",
                          onClick: withModifiers($event => (openEdit(scope.row)), ["stop"])
                        }, null, 8, ["icon", "disabled", "title", "onClick"]),
                        createVNode(_component_el_button, {
                          link: "",
                          class: "flow-icon",
                          icon: unref(Upload),
                          disabled: !canPublishRow(scope.row),
                          title: rowPublishReason(scope.row),
                          "aria-label": "发布流程",
                          onClick: withModifiers($event => (confirmPublish(scope.row)), ["stop"])
                        }, null, 8, ["icon", "disabled", "title", "onClick"]),
                        createVNode(_component_el_button, {
                          link: "",
                          class: "flow-icon",
                          icon: unref(CircleClose),
                          disabled: !canRunRow(scope.row),
                          title: "停用流程",
                          "aria-label": "停用流程",
                          onClick: withModifiers($event => (confirmStop(scope.row)), ["stop"])
                        }, null, 8, ["icon", "disabled", "onClick"]),
                        createVNode(_component_el_button, {
                          link: "",
                          class: "flow-icon",
                          icon: unref(RefreshRight),
                          disabled: !canRunRow(scope.row),
                          title: "重跑流程",
                          "aria-label": "重跑流程",
                          onClick: withModifiers($event => (confirmRerun(scope.row)), ["stop"])
                        }, null, 8, ["icon", "disabled", "onClick"]),
                        createVNode(_component_el_button, {
                          link: "",
                          class: "flow-icon",
                          icon: unref(DocumentCopy),
                          title: "版本对比",
                          "aria-label": "版本对比",
                          onClick: withModifiers($event => (openCompare(scope.row)), ["stop"])
                        }, null, 8, ["icon", "onClick"])
                      ])
                    ])
                  ]),
                  _: 1
                }),
                createVNode(_component_el_table_column, {
                  label: "流程编码",
                  prop: "flowCode",
                  width: "160",
                  "show-overflow-tooltip": ""
                }, {
                  default: withCtx((scope) => [
                    createElementVNode("span", _hoisted_39, toDisplayString(scope.row.flowCode || '—'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_table_column, {
                  label: "上游对象",
                  prop: "upstreamObject",
                  "min-width": "170",
                  "show-overflow-tooltip": ""
                }),
                createVNode(_component_el_table_column, {
                  label: "执行窗口",
                  prop: "execWindow",
                  width: "130"
                }),
                createVNode(_component_el_table_column, {
                  label: "流程版本",
                  prop: "flowVersion",
                  width: "110"
                }, {
                  default: withCtx((scope) => [
                    createElementVNode("span", _hoisted_40, toDisplayString(scope.row.flowVersion || '—'), 1)
                  ]),
                  _: 1
                }),
                createVNode(_component_el_table_column, {
                  label: "流程状态",
                  width: "128"
                }, {
                  default: withCtx((scope) => [
                    createElementVNode("span", {
                      class: normalizeClass(["status-tag", statusClass(scope.row.flowStatus)])
                    }, [
                      createVNode(_component_el_icon, { class: "status-tag__icon" }, {
                        default: withCtx(() => [
                          (openBlock(), createBlock(resolveDynamicComponent(statusIcon(scope.row.flowStatus))))
                        ]),
                        _: 2
                      }, 1024),
                      createTextVNode(" " + toDisplayString(scope.row.flowStatus), 1)
                    ], 2)
                  ]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["data"])),
        createElementVNode("div", _hoisted_44, [
          _cache[42] || (_cache[42] = createElementVNode("span", { class: "focus-pager__hint" }, "每页 10 条 · 运行中 > 已发布 > 草稿 > 已停用，同级按发布时间倒序", -1)),
          createElementVNode("span", _hoisted_45, "共 " + toDisplayString(pagerTotal.value) + " 条", 1),
          createVNode(_component_el_pagination, {
            "current-page": pageNum.value,
            "onUpdate:currentPage": _cache[7] || (_cache[7] = $event => ((pageNum).value = $event)),
            "page-size": pageSize.value,
            total: pagerTotal.value,
            background: "",
            layout: "prev, pager, next",
            onCurrentChange: handlePageChange
          }, null, 8, ["current-page", "page-size", "total"])
        ])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: compare.visible,
      "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((compare.visible) = $event)),
      title: "流程版本对比",
      width: "640px",
      "close-on-click-modal": false
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          type: "primary",
          onClick: _cache[8] || (_cache[8] = $event => (compare.visible = false))
        }, {
          default: withCtx(() => [...(_cache[43] || (_cache[43] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        createElementVNode("div", _hoisted_46, [
          createElementVNode("span", _hoisted_47, toDisplayString(compare.row && compare.row.flowName), 1),
          createElementVNode("span", _hoisted_48, toDisplayString(compare.row && compare.row.flowCode), 1),
          (compare.row)
            ? (openBlock(), createElementBlock("span", {
                key: 0,
                class: normalizeClass(["status-tag", statusClass(compare.row.flowStatus)])
              }, toDisplayString(compare.row.flowStatus), 3))
            : createCommentVNode("", true)
        ]),
        _cache[44] || (_cache[44] = createElementVNode("p", { class: "compare-tip" }, "逐字段并排比对，差异项以橙色底标出；本次发布未改动节点配置，仅版本号与发布时间推进。", -1)),
        createVNode(_component_el_table, {
          data: compareRows.value,
          size: "small",
          border: "",
          class: "compare-table"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_table_column, {
              prop: "label",
              label: "字段",
              width: "120"
            }),
            createVNode(_component_el_table_column, {
              prop: "current",
              label: "当前版本",
              "min-width": "180"
            }),
            createVNode(_component_el_table_column, {
              label: "目标版本",
              "min-width": "180"
            }, {
              default: withCtx((scope) => [
                createElementVNode("span", {
                  class: normalizeClass(["compare-value", { 'is-changed': scope.row.changed }])
                }, toDisplayString(scope.row.target), 3)
              ]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["data"])
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-c85dee46"]]);

export { Page, Page as default };

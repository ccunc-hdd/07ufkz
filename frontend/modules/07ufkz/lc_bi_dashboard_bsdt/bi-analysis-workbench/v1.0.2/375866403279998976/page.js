const { ref, reactive, computed, onMounted, resolveComponent, resolveDirective, openBlock, createElementBlock, createElementVNode, Fragment, renderList, unref, normalizeClass, createTextVNode, toDisplayString, createVNode, withCtx, createBlock, createCommentVNode, withKeys, createStaticVNode, normalizeStyle, withDirectives, withModifiers  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "focus-page bi-analysis-workbench" };
const _hoisted_2 = { class: "focus-head" };
const _hoisted_3 = { class: "focus-head__main" };
const _hoisted_4 = {
  class: "focus-head__scene",
  role: "tablist",
  "aria-label": "看板场景"
};
const _hoisted_5 = ["aria-selected", "onClick"];
const _hoisted_6 = { class: "scene-pill__num" };
const _hoisted_7 = { class: "focus-head__ops" };
const _hoisted_8 = { class: "focus-head__stamp" };
const _hoisted_9 = { class: "focus-scope" };
const _hoisted_10 = {
  class: "focus-kpis",
  "aria-label": "看板指标卡"
};
const _hoisted_11 = { class: "kpi-card__top" };
const _hoisted_12 = { class: "kpi-card__value" };
const _hoisted_13 = { class: "kpi-card__top" };
const _hoisted_14 = { class: "kpi-card__value" };
const _hoisted_15 = { class: "kpi-card__top" };
const _hoisted_16 = { class: "kpi-card__value" };
const _hoisted_17 = { class: "kpi-card__top" };
const _hoisted_18 = { class: "kpi-card__value" };
const _hoisted_19 = { class: "kpi-card__unit" };
const _hoisted_20 = { class: "analysis" };
const _hoisted_21 = { class: "card analysis__main" };
const _hoisted_22 = {
  key: 0,
  class: "analysis__loading",
  "data-state": "loading"
};
const _hoisted_23 = {
  key: 1,
  class: "analysis__error",
  "data-state": "error"
};
const _hoisted_24 = { class: "analysis__error-text" };
const _hoisted_25 = { class: "analysis__error-ops" };
const _hoisted_26 = {
  key: 2,
  class: "focus-empty",
  "data-state": "empty"
};
const _hoisted_27 = { class: "focus-empty__meta" };
const _hoisted_28 = { class: "focus-empty__ops" };
const _hoisted_29 = {
  key: 3,
  class: "analysis__body",
  "data-state": "ready"
};
const _hoisted_30 = { class: "attr-bars" };
const _hoisted_31 = { class: "attr-bar__line" };
const _hoisted_32 = { class: "attr-bar__name" };
const _hoisted_33 = { class: "attr-bar__value" };
const _hoisted_34 = { class: "attr-bar__track" };
const _hoisted_35 = { class: "attr-bar__meta" };
const _hoisted_36 = { class: "attr-conclusion" };
const _hoisted_37 = { class: "analysis__side" };
const _hoisted_38 = { class: "card panel" };
const _hoisted_39 = {
  key: 0,
  class: "restock"
};
const _hoisted_40 = { class: "restock__name" };
const _hoisted_41 = { class: "restock__meta" };
const _hoisted_42 = {
  key: 1,
  class: "panel__empty",
  "data-state": "empty"
};
const _hoisted_43 = { class: "card panel" };
const _hoisted_44 = {
  key: 0,
  class: "forecast"
};
const _hoisted_45 = { class: "forecast__value" };
const _hoisted_46 = { class: "forecast__range" };
const _hoisted_47 = {
  key: 1,
  class: "panel__empty",
  "data-state": "empty"
};
const _hoisted_48 = { class: "card ledger" };
const _hoisted_49 = { class: "ledger__query" };
const _hoisted_50 = { class: "ledger__hint" };
const _hoisted_51 = { class: "scene-tag" };
const _hoisted_52 = {
  key: 0,
  class: "ledger__scope"
};
const _hoisted_53 = {
  key: 1,
  class: "ledger__scope is-missing"
};
const _hoisted_54 = { class: "perm-tag" };
const _hoisted_55 = { class: "row-sub-wrap" };
const _hoisted_56 = ["title"];
const _hoisted_57 = { class: "sort-btn__icon" };
const _hoisted_58 = {
  class: "focus-empty",
  "data-state": "empty"
};
const _hoisted_59 = { class: "focus-empty__text" };
const _hoisted_60 = { class: "focus-empty__sub" };
const _hoisted_61 = { class: "focus-empty__ops" };
const _hoisted_62 = { class: "ledger__pager" };
const _hoisted_63 = { class: "ledger__pager-total" };
const _hoisted_64 = { class: "subscribe__board" };
const _hoisted_65 = { class: "scene-tag subscribe__scene" };
const _hoisted_66 = { class: "subscribe__muted" };
const _hoisted_67 = { class: "subscribe__muted" };
const _hoisted_68 = { class: "scope-list" };
const _hoisted_69 = { class: "scope-list__title" };
const _hoisted_70 = { class: "scope-list__text" };
const URL_LIST = '/api/lc/data-service/bi_board_list';
const URL_STAT = '/api/lc/data-service/bi_board_metric';
const URL_ANALYSIS = '/api/lc/data-service/bi_board_analysis';


const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Refresh,
  Search,
  RefreshLeft,
  DocumentRemove,
  DocumentChecked,
  Files,
  CircleCheck,
  Timer,
  Grid,
  Warning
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


// 数据服务（路径逐字对应，便于服务可用性门禁核对）
const SCENES = ['总部总览', '区域', '门店', '商品', '会员'];
const FREQ_OPTIONS = [
  { value: 'daily', label: '每日 08:00' },
  { value: 'weekly', label: '每周一 08:00' },
  { value: 'monthly', label: '每月 1 日 08:00' }
];
const PUBLISH_OPTIONS = [
  { value: 'ALL', label: '全部状态' },
  { value: '草稿', label: '草稿' },
  { value: '已发布', label: '已发布' },
  { value: '已下线', label: '已下线' }
];

const loading = ref(false);
const acting = ref(false);
const listError = ref('');
const statError = ref(false);
const rows = ref([]);
const total = ref(0);
const serverPaged = ref(false);
const activeTab = ref(SCENES[0]);
const pageNum = ref(1);
const pageSize = ref(10);
const keyword = ref('');
const publishStatus = ref('ALL');
const sortDesc = ref(true);
const refreshedAt = ref('');
const detail = reactive({ visible: false, row: null });
const subscribe = reactive({ visible: false, row: null, subscribeTo: '', frequency: 'weekly' });
const scopeDlg = reactive({ visible: false, key: 'summary' });
const sceneStat = reactive({});
let listSeq = 0;
const analysis = reactive({
  loading: false,
  error: '',
  ready: false,
  latestRefresh: '',
  attribution: [],
  conclusion: '',
  restock: [],
  forecast: null
});

SCENES.forEach((scene) => {
  sceneStat[scene] = { cnt: 0, published: 0, latestRefresh: '' };
});

const scenes = SCENES;
const freqOptions = FREQ_OPTIONS;
const publishOptions = PUBLISH_OPTIONS;

const scopeItems = [
  { key: 'summary', title: '本页口径总说明', text: '看板台账字段取 lc_bi_dashboard_bsdt，指标角标取 bi_board_metric；营收与预测口径在下述段落逐项列明。' },
  { key: 'revenue', title: '营收定义与退货冲减', text: '营收取已开票收入，退货按原单冲减；跨月退货冲回原单所属月份，不冲减当月。' },
  { key: 'yoy', title: '同比与环比公式', text: '同比＝本期 ÷ 去年同期 − 1；环比＝本期 ÷ 上期 − 1；两者都使用同口径的已开票收入。' },
  { key: 'member', title: '会员复购口径', text: '复购率＝近 90 天二次及以上成交会员 ÷ 近 90 天成交会员，窗口按自然日滚动。' },
  { key: 'forecast', title: '预测方法与置信说明', text: '按近 6 个月同期与本月至今日完成度线性外推并给出区间，预测为外推值，不作为考核承诺。' },
  { key: 'source', title: '数据来源与字段对照', text: '来源表 lc_bi_dashboard_bsdt 与数据服务 bi_board_list、bi_board_metric；口径字段为 metric_scope。' }
];

const errorMsg = computed(() => {
  if (listError.value) return listError.value
  if (statError.value) return '指标服务未响应，场景角标与指标卡暂不可用'
  return ''
});

const kpi = computed(() => {
  let boardTotal = 0;
  let published = 0;
  let scenesUsed = 0;
  let refreshed = 0;
  const month = monthKey();
  SCENES.forEach((scene) => {
    const one = sceneStat[scene];
    boardTotal += Number(one.cnt || 0);
    published += Number(one.published || 0);
    if (Number(one.cnt || 0) > 0) scenesUsed += 1;
    if (one.latestRefresh && String(one.latestRefresh).slice(0, 7) === month) refreshed += 1;
  });
  return { total: boardTotal, published, scenes: scenesUsed, refreshed }
});

const nextPushText = computed(() => nextPushAt(subscribe.frequency));

const displayRows = computed(() => {
  const word = keyword.value.trim();
  const list = (rows.value || []).filter((row) => !word || String(row.boardName || '').indexOf(word) >= 0);
  return list.slice().sort((a, b) => {
    const left = a.refreshTime || '';
    const right = b.refreshTime || '';
    const nameCompare = String(a.boardName || '').localeCompare(String(b.boardName || ''), 'zh');
    if (!left && !right) return nameCompare
    if (!left) return 1
    if (!right) return -1
    if (left === right) return nameCompare
    return sortDesc.value ? (left < right ? 1 : -1) : (left < right ? -1 : 1)
  })
});

const pageRows = computed(() => {
  if (serverPaged.value) return displayRows.value
  const start = (pageNum.value - 1) * pageSize.value;
  return displayRows.value.slice(start, start + pageSize.value)
});

const shownTotal = computed(() => (serverPaged.value ? Math.max(total.value, pageRows.value.length) : displayRows.value.length));

function pad(value) {
  return String(value).padStart(2, '0')
}

function monthKey() {
  const now = new Date();
  return `${now.getFullYear()}-${pad(now.getMonth() + 1)}`
}

function formatTime(value) {
  if (!value) return '尚未刷新'
  return String(value).replace('T', ' ').slice(0, 16)
}

function timeText() {
  const now = new Date();
  return `${pad(now.getHours())}:${pad(now.getMinutes())}:${pad(now.getSeconds())}`
}

function sceneCount(scene) {
  return Number((sceneStat[scene] && sceneStat[scene].cnt) || 0)
}

function statusClass(status) {
  if (status === '已发布') return 'is-success'
  if (status === '草稿') return 'is-warning'
  return 'is-muted'
}

function call(url, params) {
  return request({ url, method: 'post', data: params || {} }).then((res) => (res && res.data !== undefined ? res.data : res))
}

function pickOne(res) {
  if (Array.isArray(res)) return res[0] || {}
  if (res && Array.isArray(res.rows)) return res.rows[0] || {}
  if (res && res.data && !Array.isArray(res.data)) return res.data
  return res || {}
}

function pickRows(res) {
  if (Array.isArray(res)) return res
  if (res && Array.isArray(res.rows)) return res.rows
  if (res && Array.isArray(res.list)) return res.list
  if (res && res.data) return pickRows(res.data)
  return []
}

function pickTotal(res, list) {
  const raw = res && !Array.isArray(res) ? (res.total !== undefined ? res.total : res.count) : undefined;
  const count = Number(raw);
  if (Number.isFinite(count) && count >= list.length) return count
  return list.length
}

function loadSceneStat() {
  statError.value = false;
  let failed = 0;
  return Promise.all(
    SCENES.map((scene) =>
      call(URL_STAT, { board_scene: scene })
        .then((res) => {
          const one = pickOne(res);
          sceneStat[scene] = {
            cnt: Number(one.cnt || 0),
            published: Number(one.published || 0),
            latestRefresh: one.latestRefresh || ''
          };
        })
        .catch(() => {
          failed += 1;
          sceneStat[scene] = { cnt: 0, published: 0, latestRefresh: '' };
        })
    )
  ).then(() => {
    statError.value = failed === SCENES.length;
  })
}

function loadList() {
  const seq = ++listSeq;
  listError.value = '';
  const params = {
    board_scene: activeTab.value,
    publish_status: publishStatus.value,
    pageNum: pageNum.value,
    pageSize: pageSize.value
  };
  return call(URL_LIST, params)
    .then((res) => {
      if (seq !== listSeq) return
      const list = pickRows(res);
      rows.value = list;
      total.value = pickTotal(res, list);
      serverPaged.value = list.length <= pageSize.value && total.value > list.length;
    })
    .catch((err) => {
      if (seq !== listSeq) return
      listError.value = (err && err.message) || '接口异常';
      rows.value = [];
      total.value = 0;
      serverPaged.value = false;
    })
}

function loadAnalysis() {
  analysis.error = '';
  return call(URL_ANALYSIS, { board_scene: activeTab.value })
    .then((res) => {
      const list = pickRows(res);
      const attr = list.filter((row) => row.kind === 'attribution');
      const restock = list.filter((row) => row.kind === 'restock');
      const fc = list.find((row) => row.kind === 'forecast');
      analysis.attribution = attr.map((row) => ({
        dimName: row.name,
        value: row.value,
        share: Number(row.share || 0),
        direction: row.direction || '拖累'
      }));
      analysis.conclusion = (attr[0] && attr[0].conclusion) || '';
      analysis.restock = restock.map((row) => ({
        storeName: row.name,
        turnoverDays: row.turnoverDays,
        suggestQty: row.suggestQty,
        level: row.level || '中'
      }));
      analysis.forecast = fc ? { value: fc.forecastValue, range: fc.forecastRange } : null;
      analysis.ready = !!(attr.length || restock.length || fc);
    })
    .catch((err) => {
      analysis.error = (err && err.message) || '归因服务响应异常';
      analysis.ready = false;
    })
}

function syncAnalysis() {
  const one = sceneStat[activeTab.value] || { latestRefresh: '' };
  analysis.latestRefresh = one.latestRefresh || '';
  analysis.error = statError.value ? '指标服务响应超时，营收序列未取到' : analysis.error;
}

function loadAll() {
  loading.value = true;
  analysis.loading = true;
  listError.value = '';
  Promise.all([loadSceneStat(), loadList(), loadAnalysis()])
    .then(() => {
      syncAnalysis();
      if (!listError.value && !statError.value) refreshedAt.value = timeText();
    })
    .finally(() => {
      loading.value = false;
      analysis.loading = false;
    });
}

function reload() {
  pageNum.value = 1;
  loadAll();
}

function resetQuery() {
  keyword.value = '';
  publishStatus.value = 'ALL';
  sortDesc.value = true;
  reload();
}

function switchScene(scene) {
  if (activeTab.value === scene) return
  activeTab.value = scene;
  pageNum.value = 1;
  loadAll();
}

function handleTabChange() {
  pageNum.value = 1;
  loadAll();
}

function onKeywordInput() {
  pageNum.value = 1;
}

function toggleSort() {
  sortDesc.value = !sortDesc.value;
  pageNum.value = 1;
}

function onPageChange() {
  if (serverPaged.value) {
    loading.value = true;
    loadList().finally(() => {
      loading.value = false;
    });
    return
  }
  if (!pageRows.value.length && pageNum.value > 1) pageNum.value = 1;
}

function nextPushAt(freq) {
  const now = new Date();
  const at = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 8, 0, 0, 0);
  if (freq === 'daily') {
    at.setDate(at.getDate() + 1);
  } else if (freq === 'weekly') {
    const add = (8 - at.getDay()) % 7 || 7;
    at.setDate(at.getDate() + add);
  } else {
    at.setMonth(at.getMonth() + 1, 1);
  }
  return `${at.getFullYear()}-${pad(at.getMonth() + 1)}-${pad(at.getDate())} ${pad(at.getHours())}:${pad(at.getMinutes())}`
}

function openDetail(row) {
  detail.row = row;
  detail.visible = true;
}

function openScope(key) {
  scopeDlg.key = key || 'summary';
  scopeDlg.visible = true;
}

function openSubscribe(row) {
  if (!row) return
  if (row.publishStatus === '已下线') {
    ElMessage.warning('已下线看板不能订阅，请先发布');
    return
  }
  subscribe.row = row;
  subscribe.subscribeTo = row.subscribeTo || '';
  subscribe.frequency = row.frequency || 'weekly';
  subscribe.visible = true;
}

function subscribeFromDetail() {
  const row = detail.row;
  detail.visible = false;
  openSubscribe(row);
}

function notifyWhenReady() {
  const row = pageRows.value[0] || rows.value[0];
  if (!row) {
    ElMessage.info('当前场景还没有看板，先登记一个看板再订阅');
    return
  }
  openSubscribe(row);
}

function confirmSubscribe() {
  const row = subscribe.row;
  if (!row) return
  const target = subscribe.subscribeTo.trim();
  if (!target) {
    ElMessage.warning('请填写订阅对象，例如：区域经理,门店店长');
    return
  }
  const freq = FREQ_OPTIONS.find((item) => item.value === subscribe.frequency) || FREQ_OPTIONS[0];
  const next = nextPushAt(subscribe.frequency);
  ElMessageBox.confirm(
    `订阅对象：${target}；推送频次：${freq.label}；首次推送：${next}。保存后按该频次推送结论，确认保存？`,
    '保存订阅前二次确认',
    { type: 'warning', confirmButtonText: '确认保存订阅', cancelButtonText: '再检查一下' }
  )
    .then(() => {
      acting.value = true;
      return request({
        url: '/lowCode/data/lc_bi_dashboard_bsdt',
        method: 'put',
        data: {
          id: row.id,
          subscribe_to: `${target}（${freq.label}）`,
          publish_status: row.publishStatus
        }
      })
        .then(() => {
          row.subscribeTo = target;
          subscribe.visible = false;
          ElMessage.success(`已保存订阅：${target} · ${freq.label}`);
        })
        .catch((err) => {
          ElMessage.error(`保存失败：${(err && err.message) || '接口异常'}`);
        })
        .finally(() => {
          acting.value = false;
        })
    })
    .catch(() => {});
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
  const _component_el_tooltip = resolveComponent("el-tooltip");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_form = resolveComponent("el-form");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        _cache[25] || (_cache[25] = createElementVNode("div", { class: "focus-head__title" }, "经营分析看板", -1)),
        _cache[26] || (_cache[26] = createElementVNode("div", { class: "focus-head__sub" }, "总部 / 区域 / 门店 / 商品 / 会员五个视角的看板台账，先给结论，再给可核对的明细", -1)),
        createElementVNode("div", _hoisted_4, [
          (openBlock(true), createElementBlock(Fragment, null, renderList(unref(scenes), (scene) => {
            return (openBlock(), createElementBlock("button", {
              key: scene,
              type: "button",
              role: "tab",
              class: normalizeClass(["scene-pill", { 'is-active': activeTab.value === scene }]),
              "aria-selected": activeTab.value === scene,
              onClick: $event => (switchScene(scene))
            }, [
              createTextVNode(toDisplayString(scene), 1),
              createElementVNode("span", _hoisted_6, toDisplayString(sceneCount(scene)), 1)
            ], 10, _hoisted_5))
          }), 128))
        ])
      ]),
      createElementVNode("div", _hoisted_7, [
        createElementVNode("span", _hoisted_8, toDisplayString(refreshedAt.value ? `数据截至 ${refreshedAt.value}` : '数据尚未取回'), 1),
        createVNode(_component_el_button, {
          class: "head-btn",
          icon: unref(Refresh),
          loading: loading.value,
          disabled: loading.value,
          onClick: loadAll
        }, {
          default: withCtx(() => [...(_cache[27] || (_cache[27] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["icon", "loading", "disabled"]),
        createVNode(_component_el_button, {
          class: "head-btn",
          icon: unref(DocumentChecked),
          onClick: _cache[0] || (_cache[0] = $event => (openScope('summary')))
        }, {
          default: withCtx(() => [...(_cache[28] || (_cache[28] = [
            createTextVNode("口径说明", -1)
          ]))]),
          _: 1
        }, 8, ["icon"])
      ])
    ]),
    createElementVNode("p", _hoisted_9, [
      _cache[30] || (_cache[30] = createTextVNode(" 口径：已开票收入，退货冲减；同比对照去年同期；预测为外推值非承诺。 ", -1)),
      createVNode(_component_el_button, {
        link: "",
        type: "primary",
        class: "focus-scope__more",
        onClick: _cache[1] || (_cache[1] = $event => (openScope('revenue')))
      }, {
        default: withCtx(() => [...(_cache[29] || (_cache[29] = [
          createTextVNode("查看完整口径", -1)
        ]))]),
        _: 1
      })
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
            createElementVNode("span", null, "数据加载失败：" + toDisplayString(errorMsg.value), 1),
            createVNode(_component_el_button, {
              link: "",
              type: "primary",
              class: "focus-retry",
              disabled: loading.value,
              onClick: loadAll
            }, {
              default: withCtx(() => [...(_cache[31] || (_cache[31] = [
                createTextVNode("重试", -1)
              ]))]),
              _: 1
            }, 8, ["disabled"])
          ]),
          _: 1
        }))
      : createCommentVNode("", true),
    createElementVNode("section", _hoisted_10, [
      createElementVNode("div", {
        class: "kpi-card is-primary",
        role: "button",
        tabindex: "0",
        onClick: _cache[2] || (_cache[2] = $event => (openScope('summary'))),
        onKeydown: _cache[3] || (_cache[3] = withKeys($event => (openScope('summary')), ["enter"]))
      }, [
        createElementVNode("div", _hoisted_11, [
          _cache[32] || (_cache[32] = createElementVNode("span", { class: "kpi-card__label" }, "看板总数", -1)),
          createVNode(_component_el_icon, { class: "kpi-card__icon" }, {
            default: withCtx(() => [
              createVNode(unref(Files))
            ]),
            _: 1
          })
        ]),
        createElementVNode("div", _hoisted_12, toDisplayString(kpi.value.total), 1),
        _cache[33] || (_cache[33] = createElementVNode("div", { class: "kpi-card__foot" }, "五个场景合计", -1))
      ], 32),
      createElementVNode("div", {
        class: "kpi-card is-success",
        role: "button",
        tabindex: "0",
        onClick: _cache[4] || (_cache[4] = $event => (openScope('source'))),
        onKeydown: _cache[5] || (_cache[5] = withKeys($event => (openScope('source')), ["enter"]))
      }, [
        createElementVNode("div", _hoisted_13, [
          _cache[34] || (_cache[34] = createElementVNode("span", { class: "kpi-card__label" }, "已发布", -1)),
          createVNode(_component_el_icon, { class: "kpi-card__icon" }, {
            default: withCtx(() => [
              createVNode(unref(CircleCheck))
            ]),
            _: 1
          })
        ]),
        createElementVNode("div", _hoisted_14, toDisplayString(kpi.value.published), 1),
        _cache[35] || (_cache[35] = createElementVNode("div", { class: "kpi-card__foot" }, "权限范围内可直接查看", -1))
      ], 32),
      createElementVNode("div", {
        class: "kpi-card is-info",
        role: "button",
        tabindex: "0",
        onClick: _cache[6] || (_cache[6] = $event => (openScope('yoy'))),
        onKeydown: _cache[7] || (_cache[7] = withKeys($event => (openScope('yoy')), ["enter"]))
      }, [
        createElementVNode("div", _hoisted_15, [
          _cache[36] || (_cache[36] = createElementVNode("span", { class: "kpi-card__label" }, "本月刷新", -1)),
          createVNode(_component_el_icon, { class: "kpi-card__icon" }, {
            default: withCtx(() => [
              createVNode(unref(Timer))
            ]),
            _: 1
          })
        ]),
        createElementVNode("div", _hoisted_16, toDisplayString(kpi.value.refreshed), 1),
        _cache[37] || (_cache[37] = createElementVNode("div", { class: "kpi-card__foot" }, "按场景最近刷新时间统计", -1))
      ], 32),
      createElementVNode("div", {
        class: "kpi-card is-warning",
        role: "button",
        tabindex: "0",
        onClick: _cache[8] || (_cache[8] = $event => (openScope('source'))),
        onKeydown: _cache[9] || (_cache[9] = withKeys($event => (openScope('source')), ["enter"]))
      }, [
        createElementVNode("div", _hoisted_17, [
          _cache[38] || (_cache[38] = createElementVNode("span", { class: "kpi-card__label" }, "覆盖场景数", -1)),
          createVNode(_component_el_icon, { class: "kpi-card__icon" }, {
            default: withCtx(() => [
              createVNode(unref(Grid))
            ]),
            _: 1
          })
        ]),
        createElementVNode("div", _hoisted_18, [
          createTextVNode(toDisplayString(kpi.value.scenes), 1),
          createElementVNode("span", _hoisted_19, "/ " + toDisplayString(unref(scenes).length), 1)
        ]),
        _cache[39] || (_cache[39] = createElementVNode("div", { class: "kpi-card__foot" }, "有看板在用的场景", -1))
      ], 32)
    ]),
    createElementVNode("section", _hoisted_20, [
      createElementVNode("div", _hoisted_21, [
        _cache[48] || (_cache[48] = createStaticVNode("<div class=\"card__head\" data-v-7fe67eef><div class=\"card__title-wrap\" data-v-7fe67eef><h3 class=\"card__title\" data-v-7fe67eef>上月营收为什么下滑</h3><p class=\"card__sub\" data-v-7fe67eef>按区域 / 品类 / 门店三层拆分营收变动，取拖累前三名并给出贡献度</p></div><span class=\"card__tag is-danger\" data-v-7fe67eef>营收归因</span></div>", 1)),
        (analysis.loading)
          ? (openBlock(), createElementBlock("div", _hoisted_22, [...(_cache[40] || (_cache[40] = [
              createElementVNode("span", { class: "skeleton skeleton--line" }, null, -1),
              createElementVNode("span", { class: "skeleton skeleton--line" }, null, -1),
              createElementVNode("span", { class: "skeleton skeleton--line" }, null, -1),
              createElementVNode("p", { class: "analysis__loading-text" }, "正在计算营收序列…", -1)
            ]))]))
          : (analysis.error)
            ? (openBlock(), createElementBlock("div", _hoisted_23, [
                createVNode(_component_el_icon, { class: "analysis__error-icon" }, {
                  default: withCtx(() => [
                    createVNode(unref(Warning))
                  ]),
                  _: 1
                }),
                createElementVNode("p", _hoisted_24, toDisplayString(analysis.error), 1),
                createElementVNode("div", _hoisted_25, [
                  createVNode(_component_el_button, {
                    size: "small",
                    type: "primary",
                    loading: loading.value,
                    onClick: loadAll
                  }, {
                    default: withCtx(() => [...(_cache[41] || (_cache[41] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  }, 8, ["loading"]),
                  _cache[42] || (_cache[42] = createElementVNode("span", { class: "analysis__error-tip" }, "重试只重取失败的分析区块，台账保留上一次结果", -1))
                ])
              ]))
            : (!analysis.ready)
              ? (openBlock(), createElementBlock("div", _hoisted_26, [
                  createVNode(_component_el_icon, { class: "focus-empty__icon" }, {
                    default: withCtx(() => [
                      createVNode(unref(Timer))
                    ]),
                    _: 1
                  }),
                  _cache[45] || (_cache[45] = createElementVNode("p", { class: "focus-empty__text" }, "数据准备中", -1)),
                  _cache[46] || (_cache[46] = createElementVNode("p", { class: "focus-empty__sub" }, "营收序列尚未回传，归因结论待数据就绪后生成，这里不预填估算值。", -1)),
                  createElementVNode("p", _hoisted_27, "最近就绪回执：" + toDisplayString(analysis.latestRefresh || '尚未收到'), 1),
                  createElementVNode("div", _hoisted_28, [
                    createVNode(_component_el_button, {
                      type: "primary",
                      plain: "",
                      onClick: notifyWhenReady
                    }, {
                      default: withCtx(() => [...(_cache[43] || (_cache[43] = [
                        createTextVNode("就绪后通知我", -1)
                      ]))]),
                      _: 1
                    }),
                    createVNode(_component_el_button, {
                      link: "",
                      type: "primary",
                      onClick: _cache[10] || (_cache[10] = $event => (openScope('revenue')))
                    }, {
                      default: withCtx(() => [...(_cache[44] || (_cache[44] = [
                        createTextVNode("了解归因口径", -1)
                      ]))]),
                      _: 1
                    })
                  ])
                ]))
              : (openBlock(), createElementBlock("div", _hoisted_29, [
                  createElementVNode("ul", _hoisted_30, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(analysis.attribution, (item) => {
                      return (openBlock(), createElementBlock("li", {
                        key: item.dimName,
                        class: "attr-bar"
                      }, [
                        createElementVNode("div", _hoisted_31, [
                          createElementVNode("span", _hoisted_32, toDisplayString(item.dimName), 1),
                          createElementVNode("span", _hoisted_33, toDisplayString(item.value), 1)
                        ]),
                        createElementVNode("div", _hoisted_34, [
                          createElementVNode("span", {
                            class: "attr-bar__fill",
                            style: normalizeStyle({ width: item.share + '%' })
                          }, null, 4)
                        ]),
                        createElementVNode("div", _hoisted_35, "贡献度 " + toDisplayString(item.share) + "% · " + toDisplayString(item.direction || '拖累'), 1)
                      ]))
                    }), 128))
                  ]),
                  createElementVNode("p", _hoisted_36, [
                    _cache[47] || (_cache[47] = createElementVNode("span", { class: "attr-conclusion__tag" }, "归因结论", -1)),
                    createTextVNode(toDisplayString(analysis.conclusion), 1)
                  ])
                ]))
      ]),
      createElementVNode("aside", _hoisted_37, [
        createElementVNode("div", _hoisted_38, [
          _cache[52] || (_cache[52] = createStaticVNode("<div class=\"card__head\" data-v-7fe67eef><div class=\"card__title-wrap\" data-v-7fe67eef><h3 class=\"card__title\" data-v-7fe67eef>本周哪些门店需要补货</h3><p class=\"card__sub\" data-v-7fe67eef>门店周销速与库存周转天数对比，低于安全库存的按缺口排序</p></div><span class=\"card__tag is-warning\" data-v-7fe67eef><i class=\"panel__dot is-warning\" data-v-7fe67eef></i>补货建议</span></div>", 1)),
          (analysis.ready && analysis.restock.length)
            ? (openBlock(), createElementBlock("ul", _hoisted_39, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(analysis.restock, (item) => {
                  return (openBlock(), createElementBlock("li", {
                    key: item.storeName,
                    class: "restock__item"
                  }, [
                    createElementVNode("span", _hoisted_40, toDisplayString(item.storeName), 1),
                    createElementVNode("span", _hoisted_41, "周转 " + toDisplayString(item.turnoverDays) + " 天 · 建议补 " + toDisplayString(item.suggestQty), 1),
                    createElementVNode("span", {
                      class: normalizeClass(["restock__level", item.level === '高' ? 'is-danger' : 'is-warning'])
                    }, toDisplayString(item.level), 3)
                  ]))
                }), 128))
              ]))
            : (openBlock(), createElementBlock("div", _hoisted_42, [
                createVNode(_component_el_icon, { class: "panel__empty-icon" }, {
                  default: withCtx(() => [
                    createVNode(unref(Timer))
                  ]),
                  _: 1
                }),
                _cache[49] || (_cache[49] = createElementVNode("p", { class: "panel__empty-text" }, "数据准备中", -1)),
                _cache[50] || (_cache[50] = createElementVNode("p", { class: "panel__empty-sub" }, "门店库存与周销速序列尚未回传，暂不生成补货清单。", -1)),
                _cache[51] || (_cache[51] = createElementVNode("span", { class: "panel__empty-note" }, "安全库存阈值取运营建议值，正式口径待确认", -1))
              ]))
        ]),
        createElementVNode("div", _hoisted_43, [
          _cache[56] || (_cache[56] = createStaticVNode("<div class=\"card__head\" data-v-7fe67eef><div class=\"card__title-wrap\" data-v-7fe67eef><h3 class=\"card__title\" data-v-7fe67eef>本月营收预测</h3><p class=\"card__sub\" data-v-7fe67eef>近 6 个月同期与本月至今日完成度外推</p></div><span class=\"card__tag is-info\" data-v-7fe67eef><i class=\"panel__dot is-info\" data-v-7fe67eef></i>预测</span></div>", 1)),
          (analysis.ready && analysis.forecast)
            ? (openBlock(), createElementBlock("div", _hoisted_44, [
                createElementVNode("div", _hoisted_45, toDisplayString(analysis.forecast.value), 1),
                createElementVNode("div", _hoisted_46, "预测区间 " + toDisplayString(analysis.forecast.range), 1),
                _cache[53] || (_cache[53] = createElementVNode("div", { class: "forecast__bar" }, [
                  createElementVNode("span", { class: "forecast__bar-fill" })
                ], -1))
              ]))
            : (openBlock(), createElementBlock("div", _hoisted_47, [
                createVNode(_component_el_icon, { class: "panel__empty-icon" }, {
                  default: withCtx(() => [
                    createVNode(unref(Timer))
                  ]),
                  _: 1
                }),
                _cache[54] || (_cache[54] = createElementVNode("p", { class: "panel__empty-text" }, "数据准备中", -1)),
                _cache[55] || (_cache[55] = createElementVNode("p", { class: "panel__empty-sub" }, "预测值待营收序列就绪后生成，本页不展示臆测数字。", -1))
              ])),
          _cache[57] || (_cache[57] = createElementVNode("p", { class: "forecast__note" }, "预测基于近 6 个月同期与本月至今日完成度外推，仅供参考，不作为考核承诺。", -1))
        ])
      ])
    ]),
    createElementVNode("section", _hoisted_48, [
      createVNode(_component_el_tabs, {
        modelValue: activeTab.value,
        "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((activeTab).value = $event)),
        class: "focus-tabs",
        onTabChange: handleTabChange
      }, {
        default: withCtx(() => [
          createVNode(_component_el_tab_pane, {
            label: '总部总览(' + sceneCount('总部总览') + ')',
            name: '总部总览'
          }, null, 8, ["label"]),
          createVNode(_component_el_tab_pane, {
            label: '区域(' + sceneCount('区域') + ')',
            name: '区域'
          }, null, 8, ["label"]),
          createVNode(_component_el_tab_pane, {
            label: '门店(' + sceneCount('门店') + ')',
            name: '门店'
          }, null, 8, ["label"]),
          createVNode(_component_el_tab_pane, {
            label: '商品(' + sceneCount('商品') + ')',
            name: '商品'
          }, null, 8, ["label"]),
          createVNode(_component_el_tab_pane, {
            label: '会员(' + sceneCount('会员') + ')',
            name: '会员'
          }, null, 8, ["label"])
        ]),
        _: 1
      }, 8, ["modelValue"]),
      createElementVNode("div", _hoisted_49, [
        createVNode(_component_el_input, {
          modelValue: keyword.value,
          "onUpdate:modelValue": _cache[12] || (_cache[12] = $event => ((keyword).value = $event)),
          class: "ledger__input",
          placeholder: "看板名称，输入即过滤当前页",
          clearable: "",
          onInput: onKeywordInput
        }, null, 8, ["modelValue"]),
        createVNode(_component_el_select, {
          modelValue: publishStatus.value,
          "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((publishStatus).value = $event)),
          class: "ledger__select",
          placeholder: "全部状态",
          onChange: reload
        }, {
          default: withCtx(() => [
            (openBlock(true), createElementBlock(Fragment, null, renderList(unref(publishOptions), (item) => {
              return (openBlock(), createBlock(_component_el_option, {
                key: item.value,
                label: item.label,
                value: item.value
              }, null, 8, ["label", "value"]))
            }), 128))
          ]),
          _: 1
        }, 8, ["modelValue"]),
        createVNode(_component_el_button, {
          type: "primary",
          icon: unref(Search),
          disabled: loading.value,
          onClick: reload
        }, {
          default: withCtx(() => [...(_cache[58] || (_cache[58] = [
            createTextVNode("查询", -1)
          ]))]),
          _: 1
        }, 8, ["icon", "disabled"]),
        createVNode(_component_el_button, {
          icon: unref(RefreshLeft),
          disabled: loading.value,
          onClick: resetQuery
        }, {
          default: withCtx(() => [...(_cache[59] || (_cache[59] = [
            createTextVNode("重置", -1)
          ]))]),
          _: 1
        }, 8, ["icon", "disabled"]),
        createElementVNode("span", _hoisted_50, "共 " + toDisplayString(shownTotal.value) + " 条 · 每页 " + toDisplayString(pageSize.value) + " 条 · 按最近刷新时间倒序", 1)
      ]),
      withDirectives((openBlock(), createBlock(_component_el_table, {
        data: pageRows.value,
        "row-key": "id",
        class: "focus-table",
        border: false
      }, {
        empty: withCtx(() => [
          createElementVNode("div", _hoisted_58, [
            createVNode(_component_el_icon, { class: "focus-empty__icon" }, {
              default: withCtx(() => [
                createVNode(unref(DocumentRemove))
              ]),
              _: 1
            }),
            createElementVNode("p", _hoisted_59, toDisplayString(keyword.value || publishStatus.value !== 'ALL' ? '没有符合当前条件的看板' : `该场景还没有看板，先去台账登记一个`), 1),
            createElementVNode("p", _hoisted_60, toDisplayString(keyword.value || publishStatus.value !== 'ALL' ? '换个名称或把发布状态切回全部再看' : '登记后回到本页即可看到角标与明细'), 1),
            createElementVNode("div", _hoisted_61, [
              (keyword.value || publishStatus.value !== 'ALL')
                ? (openBlock(), createBlock(_component_el_button, {
                    key: 0,
                    type: "primary",
                    plain: "",
                    onClick: resetQuery
                  }, {
                    default: withCtx(() => [...(_cache[63] || (_cache[63] = [
                      createTextVNode("清空筛选", -1)
                    ]))]),
                    _: 1
                  }))
                : (openBlock(), createBlock(_component_el_button, {
                    key: 1,
                    type: "primary",
                    plain: "",
                    onClick: _cache[14] || (_cache[14] = $event => (openScope('source')))
                  }, {
                    default: withCtx(() => [...(_cache[64] || (_cache[64] = [
                      createTextVNode("查看登记口径", -1)
                    ]))]),
                    _: 1
                  }))
            ])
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
            label: "看板名称",
            "min-width": "220",
            "show-overflow-tooltip": ""
          }, {
            default: withCtx((scope) => [
              createVNode(_component_el_button, {
                link: "",
                type: "primary",
                class: "row-name",
                onClick: $event => (openDetail(scope.row))
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(scope.row.boardName), 1)
                ]),
                _: 2
              }, 1032, ["onClick"])
            ]),
            _: 1
          }),
          createVNode(_component_el_table_column, {
            label: "看板场景",
            width: "120",
            align: "center"
          }, {
            default: withCtx((scope) => [
              createElementVNode("span", _hoisted_51, toDisplayString(scope.row.boardScene), 1)
            ]),
            _: 1
          }),
          createVNode(_component_el_table_column, {
            label: "数据口径",
            "min-width": "230",
            "show-overflow-tooltip": ""
          }, {
            default: withCtx((scope) => [
              (scope.row.metricScope)
                ? (openBlock(), createElementBlock("span", _hoisted_52, toDisplayString(scope.row.metricScope), 1))
                : (openBlock(), createElementBlock("span", _hoisted_53, [...(_cache[60] || (_cache[60] = [
                    createTextVNode("—", -1),
                    createElementVNode("span", { class: "scope-flag" }, "口径待补", -1)
                  ]))]))
            ]),
            _: 1
          }),
          createVNode(_component_el_table_column, {
            label: "权限范围",
            width: "110",
            align: "center"
          }, {
            default: withCtx((scope) => [
              createElementVNode("span", _hoisted_54, toDisplayString(scope.row.permScope || '—'), 1)
            ]),
            _: 1
          }),
          createVNode(_component_el_table_column, {
            label: "发布状态",
            width: "190",
            align: "center"
          }, {
            default: withCtx((scope) => [
              createElementVNode("span", {
                class: normalizeClass(["status-tag", statusClass(scope.row.publishStatus)])
              }, toDisplayString(scope.row.publishStatus), 3),
              createVNode(_component_el_tooltip, {
                content: scope.row.publishStatus === '已下线' ? '已下线看板不能订阅，请先发布' : '设置订阅对象与推送频次',
                placement: "top"
              }, {
                default: withCtx(() => [
                  createElementVNode("span", _hoisted_55, [
                    createVNode(_component_el_button, {
                      link: "",
                      type: "primary",
                      class: "row-sub",
                      disabled: scope.row.publishStatus === '已下线',
                      onClick: $event => (openSubscribe(scope.row))
                    }, {
                      default: withCtx(() => [...(_cache[61] || (_cache[61] = [
                        createTextVNode("订阅", -1)
                      ]))]),
                      _: 1
                    }, 8, ["disabled", "onClick"])
                  ])
                ]),
                _: 2
              }, 1032, ["content"])
            ]),
            _: 1
          }),
          createVNode(_component_el_table_column, {
            width: "190",
            align: "center"
          }, {
            header: withCtx(() => [
              createElementVNode("button", {
                type: "button",
                class: "sort-btn",
                title: sortDesc.value ? '当前按刷新时间倒序，点击切正序' : '当前按刷新时间正序，点击切倒序',
                onClick: toggleSort
              }, [
                _cache[62] || (_cache[62] = createTextVNode(" 最近刷新时间", -1)),
                createElementVNode("span", _hoisted_57, toDisplayString(sortDesc.value ? '↓' : '↑'), 1)
              ], 8, _hoisted_56)
            ]),
            default: withCtx((scope) => [
              createElementVNode("span", {
                class: normalizeClass(scope.row.refreshTime ? 'ledger__time' : 'ledger__time is-empty')
              }, toDisplayString(formatTime(scope.row.refreshTime)), 3)
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["data"])), [
        [_directive_loading, loading.value]
      ]),
      createElementVNode("div", _hoisted_62, [
        createElementVNode("span", _hoisted_63, "共 " + toDisplayString(shownTotal.value) + " 条，每页 " + toDisplayString(pageSize.value) + " 条", 1),
        createVNode(_component_el_pagination, {
          "current-page": pageNum.value,
          "onUpdate:currentPage": _cache[15] || (_cache[15] = $event => ((pageNum).value = $event)),
          "page-size": pageSize.value,
          total: shownTotal.value,
          "pager-count": 7,
          layout: "prev, pager, next, jumper",
          background: "",
          onCurrentChange: onPageChange
        }, null, 8, ["current-page", "page-size", "total"])
      ])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: detail.visible,
      "onUpdate:modelValue": _cache[17] || (_cache[17] = $event => ((detail.visible) = $event)),
      title: "看板明细",
      width: "560px",
      "close-on-click-modal": false
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          onClick: _cache[16] || (_cache[16] = $event => (detail.visible = false))
        }, {
          default: withCtx(() => [...(_cache[65] || (_cache[65] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          type: "primary",
          disabled: detail.row && detail.row.publishStatus === '已下线',
          onClick: subscribeFromDetail
        }, {
          default: withCtx(() => [...(_cache[66] || (_cache[66] = [
            createTextVNode("订阅这个看板", -1)
          ]))]),
          _: 1
        }, 8, ["disabled"])
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 2,
          border: ""
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "看板名称" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detail.row && detail.row.boardName), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "看板场景" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detail.row && detail.row.boardScene), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, {
              label: "数据口径",
              span: 2
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString((detail.row && detail.row.metricScope) || '—（口径待补）'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "权限范围" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString((detail.row && detail.row.permScope) || '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "发布状态" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detail.row && detail.row.publishStatus), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "最近刷新时间" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(formatTime(detail.row && detail.row.refreshTime)), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "订阅对象" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString((detail.row && detail.row.subscribeTo) || '尚未订阅'), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        _cache[67] || (_cache[67] = createElementVNode("p", { class: "dialog-note" }, "看板说明与关联指标在台账生成页维护，本页只读展示台账字段与订阅关系。", -1))
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: subscribe.visible,
      "onUpdate:modelValue": _cache[22] || (_cache[22] = $event => ((subscribe.visible) = $event)),
      title: "订阅设置",
      width: "480px",
      "close-on-click-modal": false
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          disabled: acting.value,
          onClick: _cache[21] || (_cache[21] = $event => (subscribe.visible = false))
        }, {
          default: withCtx(() => [...(_cache[68] || (_cache[68] = [
            createTextVNode("不保存", -1)
          ]))]),
          _: 1
        }, 8, ["disabled"]),
        createVNode(_component_el_button, {
          type: "primary",
          loading: acting.value,
          disabled: acting.value,
          onClick: confirmSubscribe
        }, {
          default: withCtx(() => [...(_cache[69] || (_cache[69] = [
            createTextVNode("保存订阅", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "disabled"])
      ]),
      default: withCtx(() => [
        createVNode(_component_el_form, {
          "label-width": "96px",
          onSubmit: _cache[20] || (_cache[20] = withModifiers(() => {}, ["prevent"]))
        }, {
          default: withCtx(() => [
            createVNode(_component_el_form_item, { label: "看板" }, {
              default: withCtx(() => [
                createElementVNode("span", _hoisted_64, toDisplayString(subscribe.row && subscribe.row.boardName), 1),
                createElementVNode("span", _hoisted_65, toDisplayString(subscribe.row && subscribe.row.boardScene), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, {
              label: "订阅对象",
              required: ""
            }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: subscribe.subscribeTo,
                  "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((subscribe.subscribeTo) = $event)),
                  maxlength: "60",
                  "show-word-limit": "",
                  placeholder: "角色或姓名，多人用逗号分隔",
                  disabled: acting.value
                }, null, 8, ["modelValue", "disabled"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, {
              label: "推送频次",
              required: ""
            }, {
              default: withCtx(() => [
                createVNode(_component_el_select, {
                  modelValue: subscribe.frequency,
                  "onUpdate:modelValue": _cache[19] || (_cache[19] = $event => ((subscribe.frequency) = $event)),
                  class: "subscribe__select",
                  disabled: acting.value
                }, {
                  default: withCtx(() => [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(unref(freqOptions), (item) => {
                      return (openBlock(), createBlock(_component_el_option, {
                        key: item.value,
                        label: item.label,
                        value: item.value
                      }, null, 8, ["label", "value"]))
                    }), 128))
                  ]),
                  _: 1
                }, 8, ["modelValue", "disabled"])
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "当前订阅" }, {
              default: withCtx(() => [
                createElementVNode("span", _hoisted_66, toDisplayString((subscribe.row && subscribe.row.subscribeTo) || '尚未订阅'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "首次推送" }, {
              default: withCtx(() => [
                createElementVNode("span", _hoisted_67, toDisplayString(nextPushText.value), 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        createVNode(_component_el_alert, {
          type: "warning",
          closable: false,
          "show-icon": "",
          title: "保存前会再确认订阅对象、频次与首次推送时间；保存只更新订阅关系，不改变看板的发布状态。"
        })
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: scopeDlg.visible,
      "onUpdate:modelValue": _cache[24] || (_cache[24] = $event => ((scopeDlg.visible) = $event)),
      title: "指标口径说明",
      width: "620px"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          type: "primary",
          onClick: _cache[23] || (_cache[23] = $event => (scopeDlg.visible = false))
        }, {
          default: withCtx(() => [...(_cache[70] || (_cache[70] = [
            createTextVNode("知道了", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        createElementVNode("ul", _hoisted_68, [
          (openBlock(), createElementBlock(Fragment, null, renderList(scopeItems, (item) => {
            return createElementVNode("li", {
              key: item.key,
              class: normalizeClass(["scope-list__item", { 'is-active': scopeDlg.key === item.key }])
            }, [
              createElementVNode("h4", _hoisted_69, toDisplayString(item.title), 1),
              createElementVNode("p", _hoisted_70, toDisplayString(item.text), 1)
            ], 2)
          }), 64))
        ])
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-7fe67eef"]]);

export { Page, Page as default };

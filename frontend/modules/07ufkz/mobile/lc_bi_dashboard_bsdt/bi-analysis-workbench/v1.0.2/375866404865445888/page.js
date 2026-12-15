const { ref, reactive, computed, onMounted, resolveComponent, openBlock, createElementBlock, createVNode, createElementVNode, toDisplayString, unref, withCtx, createBlock, createTextVNode, Fragment, createCommentVNode, renderList, normalizeStyle, normalizeClass, withModifiers  } = window.__HC_VUE__ || {};
const { useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "m-page bi-analysis-workbench-m" };
const _hoisted_2 = { class: "m-summary" };
const _hoisted_3 = { class: "m-summary__item" };
const _hoisted_4 = { class: "m-summary__value" };
const _hoisted_5 = { class: "m-summary__item" };
const _hoisted_6 = { class: "m-summary__value is-success" };
const _hoisted_7 = { class: "m-summary__item" };
const _hoisted_8 = { class: "m-summary__value is-info" };
const _hoisted_9 = { class: "m-summary__item" };
const _hoisted_10 = { class: "m-summary__value is-warning" };
const _hoisted_11 = {
  key: 0,
  class: "m-error",
  "data-state": "error"
};
const _hoisted_12 = { class: "m-error__text" };
const _hoisted_13 = ["disabled"];
const _hoisted_14 = {
  key: 0,
  class: "m-warn"
};
const _hoisted_15 = { class: "m-card" };
const _hoisted_16 = {
  key: 0,
  class: "m-bars"
};
const _hoisted_17 = { class: "m-bar__line" };
const _hoisted_18 = { class: "m-bar__name" };
const _hoisted_19 = { class: "m-bar__value" };
const _hoisted_20 = { class: "m-bar__track" };
const _hoisted_21 = { class: "m-bar__meta" };
const _hoisted_22 = {
  key: 1,
  class: "m-conclusion"
};
const _hoisted_23 = {
  key: 1,
  class: "m-empty",
  "data-state": "empty"
};
const _hoisted_24 = { class: "m-empty__meta" };
const _hoisted_25 = ["disabled"];
const _hoisted_26 = { class: "m-card" };
const _hoisted_27 = {
  key: 0,
  class: "m-restock"
};
const _hoisted_28 = { class: "m-restock__name" };
const _hoisted_29 = { class: "m-restock__meta" };
const _hoisted_30 = {
  key: 1,
  class: "m-empty",
  "data-state": "empty"
};
const _hoisted_31 = { class: "m-card" };
const _hoisted_32 = {
  key: 0,
  class: "m-forecast"
};
const _hoisted_33 = { class: "m-forecast__value" };
const _hoisted_34 = { class: "m-forecast__range" };
const _hoisted_35 = {
  key: 1,
  class: "m-empty",
  "data-state": "empty"
};
const _hoisted_36 = { class: "m-filter" };
const _hoisted_37 = { class: "m-chips" };
const _hoisted_38 = ["disabled", "onClick"];
const _hoisted_39 = { class: "m-filter__hint" };
const _hoisted_40 = {
  key: 1,
  class: "m-empty m-empty--page",
  "data-state": "empty"
};
const _hoisted_41 = { class: "m-empty__text" };
const _hoisted_42 = { class: "m-empty__sub" };
const _hoisted_43 = ["disabled"];
const _hoisted_44 = {
  key: 2,
  class: "m-list"
};
const _hoisted_45 = ["onClick"];
const _hoisted_46 = { class: "m-item__main" };
const _hoisted_47 = { class: "m-item__head" };
const _hoisted_48 = { class: "m-item__name" };
const _hoisted_49 = { class: "m-item__meta" };
const _hoisted_50 = ["disabled", "title", "onClick"];
const _hoisted_51 = { class: "m-pager" };
const _hoisted_52 = { class: "m-popup" };
const _hoisted_53 = { class: "m-popup__head" };
const _hoisted_54 = { class: "m-detail" };
const _hoisted_55 = ["disabled"];
const _hoisted_56 = { class: "m-popup" };
const _hoisted_57 = { class: "m-popup__head" };
const _hoisted_58 = ["disabled"];
const _hoisted_59 = { class: "m-popup__board" };
const _hoisted_60 = { class: "m-radio-group" };
const _hoisted_61 = { class: "m-popup__line" };
const _hoisted_62 = { class: "m-popup__line" };
const _hoisted_63 = ["disabled"];
const _hoisted_64 = ["disabled"];
const _hoisted_65 = { class: "m-popup m-popup--scroll" };
const _hoisted_66 = { class: "m-popup__head" };
const _hoisted_67 = { class: "m-scope__title" };
const _hoisted_68 = { class: "m-scope__text" };
const URL_LIST = '/api/lc/data-service/bi_board_list';
const URL_STAT = '/api/lc/data-service/bi_board_metric';
const URL_ANALYSIS = '/api/lc/data-service/bi_board_analysis';

const pageSize = 10;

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
// 数据服务（路径逐字对应，便于服务可用性门禁核对）
const SCENES = ['总部总览', '区域', '门店', '商品', '会员'];
const FREQ_OPTIONS = [
  { value: 'daily', label: '每日 08:00' },
  { value: 'weekly', label: '每周一 08:00' },
  { value: 'monthly', label: '每月 1 日 08:00' }
];
const PUBLISH_OPTIONS = [
  { value: 'ALL', label: '全部' },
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
const keyword = ref('');
const publishStatus = ref('ALL');
const sceneStat = reactive({});
let listSeq = 0;
const detail = reactive({ visible: false, row: null });
const subscribe = reactive({ visible: false, row: null, subscribeTo: '', frequency: 'weekly' });
const scopeDlg = reactive({ visible: false, key: 'summary' });
const analysis = reactive({
  ready: false,
  error: '',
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
    return left < right ? 1 : -1
  })
});

const pageRows = computed(() => {
  if (serverPaged.value) return displayRows.value
  const start = (pageNum.value - 1) * pageSize;
  return displayRows.value.slice(start, start + pageSize)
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
  return call(URL_LIST, {
    board_scene: activeTab.value,
    publish_status: publishStatus.value,
    pageNum: pageNum.value,
    pageSize
  })
    .then((res) => {
      if (seq !== listSeq) return
      const list = pickRows(res);
      rows.value = list;
      total.value = pickTotal(res, list);
      serverPaged.value = list.length <= pageSize && total.value > list.length;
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
  listError.value = '';
  Promise.all([loadSceneStat(), loadList(), loadAnalysis()])
    .then(() => {
      syncAnalysis();
    })
    .finally(() => {
      loading.value = false;
    });
}

function reload() {
  pageNum.value = 1;
  loadAll();
}

function resetQuery() {
  keyword.value = '';
  publishStatus.value = 'ALL';
  reload();
}

function switchPublish(value) {
  if (publishStatus.value === value) return
  publishStatus.value = value;
  reload();
}

function onTabChange() {
  pageNum.value = 1;
  loadAll();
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

function goBack() {
  router.back();
}

function openScope(key) {
  scopeDlg.key = key || 'summary';
  scopeDlg.visible = true;
}

function openDetail(row) {
  detail.row = row;
  detail.visible = true;
}

function openSubscribe(row) {
  if (!row) return
  if (row.publishStatus === '已下线') {
    showToast('已下线看板不能订阅，请先发布');
    return
  }
  subscribe.row = row;
  subscribe.subscribeTo = row.subscribeTo || '';
  subscribe.frequency = row.frequency || 'weekly';
  subscribe.visible = true;
}

function subscribeFromDetail() {
  const row = detail.row;
  if (!row) return
  detail.visible = false;
  openSubscribe(row);
}

function notifyWhenReady() {
  const row = pageRows.value[0] || rows.value[0];
  if (!row) {
    showToast('当前场景还没有看板，先登记一个看板再订阅');
    return
  }
  openSubscribe(row);
}

function confirmSubscribe() {
  const row = subscribe.row;
  if (!row) return
  const target = subscribe.subscribeTo.trim();
  if (!target) {
    showToast('请填写订阅对象');
    return
  }
  const freq = FREQ_OPTIONS.find((item) => item.value === subscribe.frequency) || FREQ_OPTIONS[0];
  const next = nextPushAt(subscribe.frequency);
  showConfirmDialog({
    title: '保存订阅前二次确认',
    message: `订阅对象：${target}；推送频次：${freq.label}；首次推送：${next}。保存后按该频次推送结论，确认保存？`,
    confirmButtonText: '确认保存订阅',
    cancelButtonText: '再检查一下'
  })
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
          showToast(`已保存订阅：${target}`);
        })
        .catch((err) => {
          showToast(`保存失败：${(err && err.message) || '接口异常'}`);
        })
        .finally(() => {
          acting.value = false;
        })
    })
    .catch(() => {});
}

onMounted(loadAll);

return (_ctx, _cache) => {
  const _component_van_nav_bar = resolveComponent("van-nav-bar");
  const _component_van_tab = resolveComponent("van-tab");
  const _component_van_tabs = resolveComponent("van-tabs");
  const _component_van_loading = resolveComponent("van-loading");
  const _component_van_icon = resolveComponent("van-icon");
  const _component_van_search = resolveComponent("van-search");
  const _component_van_pagination = resolveComponent("van-pagination");
  const _component_van_popup = resolveComponent("van-popup");
  const _component_van_field = resolveComponent("van-field");
  const _component_van_radio = resolveComponent("van-radio");
  const _component_van_radio_group = resolveComponent("van-radio-group");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createVNode(_component_van_nav_bar, {
      title: "经营分析看板",
      "left-arrow": "",
      "right-text": "刷新",
      onClickLeft: goBack,
      onClickRight: loadAll
    }),
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        createElementVNode("span", _hoisted_4, toDisplayString(kpi.value.total), 1),
        _cache[14] || (_cache[14] = createElementVNode("span", { class: "m-summary__label" }, "看板总数", -1))
      ]),
      createElementVNode("div", _hoisted_5, [
        createElementVNode("span", _hoisted_6, toDisplayString(kpi.value.published), 1),
        _cache[15] || (_cache[15] = createElementVNode("span", { class: "m-summary__label" }, "已发布", -1))
      ]),
      createElementVNode("div", _hoisted_7, [
        createElementVNode("span", _hoisted_8, toDisplayString(kpi.value.refreshed), 1),
        _cache[16] || (_cache[16] = createElementVNode("span", { class: "m-summary__label" }, "本月刷新", -1))
      ]),
      createElementVNode("div", _hoisted_9, [
        createElementVNode("span", _hoisted_10, toDisplayString(kpi.value.scenes) + "/" + toDisplayString(unref(scenes).length), 1),
        _cache[17] || (_cache[17] = createElementVNode("span", { class: "m-summary__label" }, "覆盖场景", -1))
      ])
    ]),
    createVNode(_component_van_tabs, {
      active: activeTab.value,
      "onUpdate:active": _cache[0] || (_cache[0] = $event => ((activeTab).value = $event)),
      class: "m-tabs",
      shrink: "",
      ellipsis: false,
      swipeable: false,
      onChange: onTabChange
    }, {
      default: withCtx(() => [
        createVNode(_component_van_tab, {
          name: "总部总览",
          title: '总部总览(' + sceneCount('总部总览') + ')'
        }, null, 8, ["title"]),
        createVNode(_component_van_tab, {
          name: "区域",
          title: '区域(' + sceneCount('区域') + ')'
        }, null, 8, ["title"]),
        createVNode(_component_van_tab, {
          name: "门店",
          title: '门店(' + sceneCount('门店') + ')'
        }, null, 8, ["title"]),
        createVNode(_component_van_tab, {
          name: "商品",
          title: '商品(' + sceneCount('商品') + ')'
        }, null, 8, ["title"]),
        createVNode(_component_van_tab, {
          name: "会员",
          title: '会员(' + sceneCount('会员') + ')'
        }, null, 8, ["title"])
      ]),
      _: 1
    }, 8, ["active"]),
    (listError.value)
      ? (openBlock(), createElementBlock("div", _hoisted_11, [
          createElementVNode("p", _hoisted_12, toDisplayString(listError.value), 1),
          createElementVNode("button", {
            type: "button",
            class: "m-btn m-btn--primary",
            disabled: loading.value,
            onClick: loadAll
          }, "重试", 8, _hoisted_13)
        ]))
      : (loading.value)
        ? (openBlock(), createBlock(_component_van_loading, {
            key: 1,
            class: "m-loading",
            size: "24px",
            "data-state": "loading"
          }, {
            default: withCtx(() => [...(_cache[18] || (_cache[18] = [
              createTextVNode("加载中…", -1)
            ]))]),
            _: 1
          }))
        : (openBlock(), createElementBlock(Fragment, { key: 2 }, [
            (statError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_14, [
                  _cache[19] || (_cache[19] = createElementVNode("span", { class: "m-warn__text" }, "指标服务未响应，场景角标与指标卡暂不可用", -1)),
                  createElementVNode("button", {
                    type: "button",
                    class: "m-warn__btn",
                    onClick: loadAll
                  }, "重试")
                ]))
              : createCommentVNode("", true),
            createElementVNode("section", _hoisted_15, [
              _cache[22] || (_cache[22] = createElementVNode("div", { class: "m-card__head" }, [
                createElementVNode("div", null, [
                  createElementVNode("h3", { class: "m-card__title" }, "上月营收为什么下滑"),
                  createElementVNode("p", { class: "m-card__sub" }, "区域 / 品类 / 门店三层拆分，取拖累前三")
                ]),
                createElementVNode("span", { class: "m-tag is-danger" }, "归因")
              ], -1)),
              (analysis.ready)
                ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                    (analysis.attribution.length)
                      ? (openBlock(), createElementBlock("ul", _hoisted_16, [
                          (openBlock(true), createElementBlock(Fragment, null, renderList(analysis.attribution, (item) => {
                            return (openBlock(), createElementBlock("li", {
                              key: item.dimName,
                              class: "m-bar"
                            }, [
                              createElementVNode("div", _hoisted_17, [
                                createElementVNode("span", _hoisted_18, toDisplayString(item.dimName), 1),
                                createElementVNode("span", _hoisted_19, toDisplayString(item.value), 1)
                              ]),
                              createElementVNode("div", _hoisted_20, [
                                createElementVNode("span", {
                                  class: "m-bar__fill",
                                  style: normalizeStyle({ width: item.share + '%' })
                                }, null, 4)
                              ]),
                              createElementVNode("p", _hoisted_21, "贡献度 " + toDisplayString(item.share) + "% · " + toDisplayString(item.direction || '拖累'), 1)
                            ]))
                          }), 128))
                        ]))
                      : createCommentVNode("", true),
                    (analysis.conclusion)
                      ? (openBlock(), createElementBlock("p", _hoisted_22, toDisplayString(analysis.conclusion), 1))
                      : createCommentVNode("", true)
                  ], 64))
                : (openBlock(), createElementBlock("div", _hoisted_23, [
                    createVNode(_component_van_icon, {
                      name: "clock-o",
                      class: "m-empty__icon"
                    }),
                    _cache[20] || (_cache[20] = createElementVNode("p", { class: "m-empty__text" }, "数据准备中", -1)),
                    _cache[21] || (_cache[21] = createElementVNode("p", { class: "m-empty__sub" }, "营收序列尚未回传，归因结论待数据就绪后生成，这里不填估算值。", -1)),
                    createElementVNode("p", _hoisted_24, "最近就绪回执：" + toDisplayString(analysis.latestRefresh || '尚未收到'), 1),
                    createElementVNode("button", {
                      type: "button",
                      class: "m-btn m-btn--primary",
                      disabled: loading.value,
                      onClick: notifyWhenReady
                    }, "就绪后通知我", 8, _hoisted_25),
                    createElementVNode("button", {
                      type: "button",
                      class: "m-link",
                      onClick: _cache[1] || (_cache[1] = $event => (openScope('revenue')))
                    }, "了解归因口径")
                  ]))
            ]),
            createElementVNode("section", _hoisted_26, [
              _cache[26] || (_cache[26] = createElementVNode("div", { class: "m-card__head" }, [
                createElementVNode("div", null, [
                  createElementVNode("h3", { class: "m-card__title" }, "本周哪些门店需要补货"),
                  createElementVNode("p", { class: "m-card__sub" }, "周销速 × 周转天数，低于安全库存的按缺口排")
                ]),
                createElementVNode("span", { class: "m-tag is-warning" }, "补货")
              ], -1)),
              (analysis.ready && analysis.restock.length)
                ? (openBlock(), createElementBlock("ul", _hoisted_27, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(analysis.restock, (item) => {
                      return (openBlock(), createElementBlock("li", {
                        key: item.storeName,
                        class: "m-restock__item"
                      }, [
                        createElementVNode("span", _hoisted_28, toDisplayString(item.storeName), 1),
                        createElementVNode("span", _hoisted_29, "周转 " + toDisplayString(item.turnoverDays) + " 天 · 建议补 " + toDisplayString(item.suggestQty), 1),
                        createElementVNode("span", {
                          class: normalizeClass(["m-tag", item.level === '高' ? 'is-danger' : 'is-warning'])
                        }, toDisplayString(item.level), 3)
                      ]))
                    }), 128))
                  ]))
                : (openBlock(), createElementBlock("div", _hoisted_30, [
                    createVNode(_component_van_icon, {
                      name: "clock-o",
                      class: "m-empty__icon"
                    }),
                    _cache[23] || (_cache[23] = createElementVNode("p", { class: "m-empty__text" }, "数据准备中", -1)),
                    _cache[24] || (_cache[24] = createElementVNode("p", { class: "m-empty__sub" }, "门店库存与周销速序列尚未回传，暂不生成补货清单。", -1)),
                    _cache[25] || (_cache[25] = createElementVNode("p", { class: "m-empty__meta" }, "安全库存阈值取运营建议值，正式口径待确认", -1))
                  ]))
            ]),
            createElementVNode("section", _hoisted_31, [
              _cache[30] || (_cache[30] = createElementVNode("div", { class: "m-card__head" }, [
                createElementVNode("div", null, [
                  createElementVNode("h3", { class: "m-card__title" }, "本月营收预测"),
                  createElementVNode("p", { class: "m-card__sub" }, "近 6 个月同期与本月至今日完成度外推")
                ]),
                createElementVNode("span", { class: "m-tag is-info" }, "预测")
              ], -1)),
              (analysis.ready && analysis.forecast)
                ? (openBlock(), createElementBlock("div", _hoisted_32, [
                    createElementVNode("div", _hoisted_33, toDisplayString(analysis.forecast.value), 1),
                    createElementVNode("div", _hoisted_34, "预测区间 " + toDisplayString(analysis.forecast.range), 1),
                    _cache[27] || (_cache[27] = createElementVNode("div", { class: "m-forecast__bar" }, [
                      createElementVNode("span", { class: "m-forecast__fill" })
                    ], -1))
                  ]))
                : (openBlock(), createElementBlock("div", _hoisted_35, [
                    createVNode(_component_van_icon, {
                      name: "clock-o",
                      class: "m-empty__icon"
                    }),
                    _cache[28] || (_cache[28] = createElementVNode("p", { class: "m-empty__text" }, "数据准备中", -1)),
                    _cache[29] || (_cache[29] = createElementVNode("p", { class: "m-empty__sub" }, "预测值待营收序列就绪后生成，不展示臆测数字。", -1))
                  ])),
              _cache[31] || (_cache[31] = createElementVNode("p", { class: "m-note" }, "预测基于近 6 个月同期与本月至今日完成度外推，仅供参考，不作为考核承诺。", -1)),
              createElementVNode("button", {
                type: "button",
                class: "m-link",
                onClick: _cache[2] || (_cache[2] = $event => (openScope('forecast')))
              }, "查看指标口径")
            ]),
            createElementVNode("div", _hoisted_36, [
              createVNode(_component_van_search, {
                modelValue: keyword.value,
                "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((keyword).value = $event)),
                class: "m-search",
                placeholder: "看板名称，输入即过滤本页",
                onSearch: reload,
                onClear: reload
              }, null, 8, ["modelValue"]),
              createElementVNode("div", _hoisted_37, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(unref(publishOptions), (item) => {
                  return (openBlock(), createElementBlock("button", {
                    key: item.value,
                    type: "button",
                    class: normalizeClass(["m-chip", { 'is-active': publishStatus.value === item.value }]),
                    disabled: loading.value,
                    onClick: $event => (switchPublish(item.value))
                  }, toDisplayString(item.label), 11, _hoisted_38))
                }), 128))
              ]),
              createElementVNode("p", _hoisted_39, "共 " + toDisplayString(shownTotal.value) + " 条 · 每页 " + toDisplayString(pageSize) + " 条 · 按最近刷新时间倒序", 1)
            ]),
            (!pageRows.value.length)
              ? (openBlock(), createElementBlock("div", _hoisted_40, [
                  createVNode(_component_van_icon, {
                    name: "records-o",
                    class: "m-empty__icon"
                  }),
                  createElementVNode("p", _hoisted_41, toDisplayString(keyword.value || publishStatus.value !== 'ALL' ? '没有符合当前条件的看板' : '该场景还没有看板'), 1),
                  createElementVNode("p", _hoisted_42, toDisplayString(keyword.value || publishStatus.value !== 'ALL' ? '换个名称，或把发布状态切回全部再看' : '登记看板后回到本页即可看到角标与明细'), 1),
                  (keyword.value || publishStatus.value !== 'ALL')
                    ? (openBlock(), createElementBlock("button", {
                        key: 0,
                        type: "button",
                        class: "m-btn m-btn--plain",
                        disabled: loading.value,
                        onClick: resetQuery
                      }, "清空筛选", 8, _hoisted_43))
                    : createCommentVNode("", true)
                ]))
              : (openBlock(), createElementBlock("div", _hoisted_44, [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(pageRows.value, (row) => {
                    return (openBlock(), createElementBlock("article", {
                      key: row.id,
                      class: "m-item",
                      onClick: $event => (openDetail(row))
                    }, [
                      createElementVNode("div", _hoisted_46, [
                        createElementVNode("div", _hoisted_47, [
                          createElementVNode("span", _hoisted_48, toDisplayString(row.boardName), 1),
                          createElementVNode("span", {
                            class: normalizeClass(["m-tag", statusClass(row.publishStatus)])
                          }, toDisplayString(row.publishStatus), 3)
                        ]),
                        createElementVNode("p", _hoisted_49, toDisplayString(row.boardScene) + " · " + toDisplayString(row.permScope || '未标权限') + " · " + toDisplayString(formatTime(row.refreshTime)), 1),
                        createElementVNode("p", {
                          class: normalizeClass(["m-item__scope", { 'is-missing': !row.metricScope }])
                        }, toDisplayString(row.metricScope || '— 口径待补'), 3)
                      ]),
                      createElementVNode("button", {
                        type: "button",
                        class: "m-sub",
                        disabled: row.publishStatus === '已下线',
                        title: row.publishStatus === '已下线' ? '已下线看板不能订阅，请先发布' : '设置订阅对象与频次',
                        onClick: withModifiers($event => (openSubscribe(row)), ["stop"])
                      }, "订阅", 8, _hoisted_50)
                    ], 8, _hoisted_45))
                  }), 128))
                ])),
            createElementVNode("div", _hoisted_51, [
              createVNode(_component_van_pagination, {
                modelValue: pageNum.value,
                "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((pageNum).value = $event)),
                "total-items": shownTotal.value,
                "items-per-page": pageSize,
                "show-page-size": 3,
                "force-ellipses": "",
                onChange: onPageChange
              }, null, 8, ["modelValue", "total-items"])
            ])
          ], 64)),
    createVNode(_component_van_popup, {
      show: detail.visible,
      "onUpdate:show": _cache[6] || (_cache[6] = $event => ((detail.visible) = $event)),
      position: "bottom",
      round: ""
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_52, [
          createElementVNode("div", _hoisted_53, [
            _cache[32] || (_cache[32] = createElementVNode("h3", { class: "m-popup__title" }, "看板明细", -1)),
            createElementVNode("button", {
              type: "button",
              class: "m-close",
              onClick: _cache[5] || (_cache[5] = $event => (detail.visible = false))
            }, "关闭")
          ]),
          createElementVNode("dl", _hoisted_54, [
            _cache[33] || (_cache[33] = createElementVNode("dt", null, "看板名称", -1)),
            createElementVNode("dd", null, toDisplayString(detail.row && detail.row.boardName), 1),
            _cache[34] || (_cache[34] = createElementVNode("dt", null, "看板场景", -1)),
            createElementVNode("dd", null, toDisplayString(detail.row && detail.row.boardScene), 1),
            _cache[35] || (_cache[35] = createElementVNode("dt", null, "数据口径", -1)),
            createElementVNode("dd", null, toDisplayString((detail.row && detail.row.metricScope) || '— 口径待补'), 1),
            _cache[36] || (_cache[36] = createElementVNode("dt", null, "权限范围", -1)),
            createElementVNode("dd", null, toDisplayString((detail.row && detail.row.permScope) || '—'), 1),
            _cache[37] || (_cache[37] = createElementVNode("dt", null, "发布状态", -1)),
            createElementVNode("dd", null, toDisplayString(detail.row && detail.row.publishStatus), 1),
            _cache[38] || (_cache[38] = createElementVNode("dt", null, "最近刷新", -1)),
            createElementVNode("dd", null, toDisplayString(formatTime(detail.row && detail.row.refreshTime)), 1),
            _cache[39] || (_cache[39] = createElementVNode("dt", null, "订阅对象", -1)),
            createElementVNode("dd", null, toDisplayString((detail.row && detail.row.subscribeTo) || '尚未订阅'), 1)
          ]),
          _cache[40] || (_cache[40] = createElementVNode("p", { class: "m-popup__tip" }, "看板说明与关联指标在台账生成页维护，本页只读展示台账字段与订阅关系。", -1)),
          createElementVNode("button", {
            type: "button",
            class: "m-btn m-btn--primary",
            disabled: detail.row && detail.row.publishStatus === '已下线',
            onClick: subscribeFromDetail
          }, "订阅这个看板", 8, _hoisted_55)
        ])
      ]),
      _: 1
    }, 8, ["show"]),
    createVNode(_component_van_popup, {
      show: subscribe.visible,
      "onUpdate:show": _cache[11] || (_cache[11] = $event => ((subscribe.visible) = $event)),
      position: "bottom",
      round: "",
      "close-on-click-overlay": false
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_56, [
          createElementVNode("div", _hoisted_57, [
            _cache[41] || (_cache[41] = createElementVNode("h3", { class: "m-popup__title" }, "订阅设置", -1)),
            createElementVNode("button", {
              type: "button",
              class: "m-close",
              disabled: acting.value,
              onClick: _cache[7] || (_cache[7] = $event => (subscribe.visible = false))
            }, "不保存", 8, _hoisted_58)
          ]),
          createElementVNode("p", _hoisted_59, toDisplayString(subscribe.row && subscribe.row.boardName) + " · " + toDisplayString(subscribe.row && subscribe.row.boardScene), 1),
          createVNode(_component_van_field, {
            modelValue: subscribe.subscribeTo,
            "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((subscribe.subscribeTo) = $event)),
            class: "m-field",
            label: "订阅对象",
            placeholder: "角色或姓名，多人用逗号分隔",
            maxlength: "60",
            disabled: acting.value
          }, null, 8, ["modelValue", "disabled"]),
          createElementVNode("div", _hoisted_60, [
            _cache[42] || (_cache[42] = createElementVNode("span", { class: "m-radio-group__label" }, "推送频次", -1)),
            createVNode(_component_van_radio_group, {
              modelValue: subscribe.frequency,
              "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((subscribe.frequency) = $event)),
              class: "m-radios",
              disabled: acting.value
            }, {
              default: withCtx(() => [
                (openBlock(true), createElementBlock(Fragment, null, renderList(unref(freqOptions), (item) => {
                  return (openBlock(), createBlock(_component_van_radio, {
                    key: item.value,
                    name: item.value,
                    class: "m-radio"
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(item.label), 1)
                    ]),
                    _: 2
                  }, 1032, ["name"]))
                }), 128))
              ]),
              _: 1
            }, 8, ["modelValue", "disabled"])
          ]),
          createElementVNode("p", _hoisted_61, "当前订阅：" + toDisplayString((subscribe.row && subscribe.row.subscribeTo) || '尚未订阅'), 1),
          createElementVNode("p", _hoisted_62, "首次推送：" + toDisplayString(nextPushText.value), 1),
          _cache[43] || (_cache[43] = createElementVNode("p", { class: "m-popup__tip" }, "保存前会再确认订阅对象、频次与首次推送时间；保存只更新订阅关系，不改变看板的发布状态。", -1)),
          createElementVNode("button", {
            type: "button",
            class: "m-btn m-btn--primary",
            disabled: acting.value,
            onClick: confirmSubscribe
          }, toDisplayString(acting.value ? '保存中…' : '保存订阅'), 9, _hoisted_63),
          createElementVNode("button", {
            type: "button",
            class: "m-btn m-btn--plain",
            disabled: acting.value,
            onClick: _cache[10] || (_cache[10] = $event => (subscribe.visible = false))
          }, "不保存", 8, _hoisted_64)
        ])
      ]),
      _: 1
    }, 8, ["show"]),
    createVNode(_component_van_popup, {
      show: scopeDlg.visible,
      "onUpdate:show": _cache[13] || (_cache[13] = $event => ((scopeDlg.visible) = $event)),
      position: "bottom",
      round: ""
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_65, [
          createElementVNode("div", _hoisted_66, [
            _cache[44] || (_cache[44] = createElementVNode("h3", { class: "m-popup__title" }, "指标口径说明", -1)),
            createElementVNode("button", {
              type: "button",
              class: "m-close",
              onClick: _cache[12] || (_cache[12] = $event => (scopeDlg.visible = false))
            }, "关闭")
          ]),
          (openBlock(), createElementBlock(Fragment, null, renderList(scopeItems, (item) => {
            return createElementVNode("div", {
              key: item.key,
              class: normalizeClass(["m-scope", { 'is-active': scopeDlg.key === item.key }])
            }, [
              createElementVNode("h4", _hoisted_67, toDisplayString(item.title), 1),
              createElementVNode("p", _hoisted_68, toDisplayString(item.text), 1)
            ], 2)
          }), 64))
        ])
      ]),
      _: 1
    }, 8, ["show"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-36f7842a"]]);

export { Page, Page as default };

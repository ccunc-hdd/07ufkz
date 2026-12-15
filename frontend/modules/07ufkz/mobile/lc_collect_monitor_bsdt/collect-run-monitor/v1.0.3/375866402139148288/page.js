const { ref, reactive, computed, onMounted, onBeforeUnmount, resolveComponent, openBlock, createElementBlock, createVNode, createElementVNode, Fragment, renderList, normalizeClass, toDisplayString, withCtx, createTextVNode, createCommentVNode, normalizeStyle, createBlock  } = window.__HC_VUE__ || {};
const { useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "m-page collect-run-monitor-m" };
const _hoisted_2 = { class: "m-bar" };
const _hoisted_3 = {
  class: "m-bar__windows",
  role: "group",
  "aria-label": "统计窗口切换"
};
const _hoisted_4 = ["onClick"];
const _hoisted_5 = ["disabled"];
const _hoisted_6 = { class: "m-stamp" };
const _hoisted_7 = {
  key: 0,
  class: "m-error"
};
const _hoisted_8 = { class: "m-error__text" };
const _hoisted_9 = { class: "m-kpis" };
const _hoisted_10 = { class: "m-kpi__label" };
const _hoisted_11 = { class: "m-kpi__value" };
const _hoisted_12 = { key: 0 };
const _hoisted_13 = { class: "m-card" };
const _hoisted_14 = { class: "m-card__head" };
const _hoisted_15 = { class: "m-card__tip" };
const _hoisted_16 = {
  key: 0,
  class: "m-skeleton m-skeleton--bars",
  "aria-label": "图表加载中"
};
const _hoisted_17 = {
  key: 1,
  class: "m-chart-error"
};
const _hoisted_18 = {
  key: 2,
  class: "m-chart-empty"
};
const _hoisted_19 = {
  key: 3,
  class: "m-bars"
};
const _hoisted_20 = { class: "m-bars__value" };
const _hoisted_21 = { class: "m-bars__track" };
const _hoisted_22 = { class: "m-bars__label" };
const _hoisted_23 = { class: "m-card__foot" };
const _hoisted_24 = { class: "m-filter" };
const _hoisted_25 = { class: "m-filter__count" };
const _hoisted_26 = {
  key: 1,
  class: "m-skeleton m-skeleton--list",
  "aria-label": "列表加载中"
};
const _hoisted_27 = {
  key: 3,
  class: "m-empty"
};
const _hoisted_28 = { class: "m-row__head" };
const _hoisted_29 = { class: "m-row__name" };
const _hoisted_30 = { class: "m-row__grid" };
const _hoisted_31 = { class: "m-row__cell" };
const _hoisted_32 = { class: "m-row__v" };
const _hoisted_33 = { class: "m-row__cell" };
const _hoisted_34 = { class: "m-row__cell" };
const _hoisted_35 = { class: "m-row__cell" };
const _hoisted_36 = { class: "m-row__bar" };
const _hoisted_37 = { class: "m-row__foot" };
const _hoisted_38 = { class: "m-row__time" };
const _hoisted_39 = { class: "m-row__ops" };
const _hoisted_40 = {
  key: 0,
  class: "m-row__hint"
};
const _hoisted_41 = { class: "m-pager" };
const TABLE = 'lc_collect_monitor_bsdt';
// 数据服务（登记名与路径逐字对应，便于服务可用性门禁核对）
const URL_LIST = '/api/lc/data-service/collect_monitor_list';
const URL_STAT = '/api/lc/data-service/collect_monitor_stat';

const PAGE_SIZE = 10;
const REFRESH_SECONDS = 30;
const blank = '—';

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


const windows = ['近1小时', '近24小时', '近7天'];
const levels = ['严重', '警告', '提示', '正常'];
const LEVEL_ORDER = { 严重: 0, 警告: 1, 提示: 2, 正常: 3 };
const router = useRouter();

const statWindow = ref('近24小时');
const activeTab = ref('channel');
const levelFilter = ref('全部');
const rows = ref([]);
const series = reactive({ day: [], qty: [], rate: [], delay: [] });
const pageNum = ref(1);
const listLoading = ref(false);
const statLoading = ref(false);
const acting = ref(false);
const refreshing = ref(false);
const listError = ref('');
const statError = ref('');
const lastUpdated = ref('');
const countdown = ref(REFRESH_SECONDS);
let timer = null;

const levelOptions = computed(() => {
  const options = [{ text: '全部级别', value: '全部' }];
  levels.forEach((level) => options.push({ text: level, value: level }));
  return options
});

const counts = computed(() => {
  const list = rows.value;
  return {
    channel: list.length,
    task: list.filter((row) => row.alertLevel === '提示').length,
    alert: list.filter((row) => row.alertLevel === '警告' || row.alertLevel === '严重').length
  }
});

const tabRows = computed(() => {
  const list = rows.value;
  if (activeTab.value === 'task') return list.filter((row) => row.alertLevel === '提示')
  if (activeTab.value === 'alert') return list.filter((row) => row.alertLevel === '警告' || row.alertLevel === '严重')
  return levelFilter.value === '全部' ? list : list.filter((row) => row.alertLevel === levelFilter.value)
});

const sortedRows = computed(() => {
  return tabRows.value.slice().sort((a, b) => {
    const oa = LEVEL_ORDER[a.alertLevel];
    const ob = LEVEL_ORDER[b.alertLevel];
    const va = oa === undefined ? 9 : oa;
    const vb = ob === undefined ? 9 : ob;
    if (va !== vb) return va - vb
    return timeValue(b.recordTime) - timeValue(a.recordTime)
  })
});

const pageRows = computed(() => {
  const start = (pageNum.value - 1) * PAGE_SIZE;
  return sortedRows.value.slice(start, start + PAGE_SIZE)
});

const emptyText = computed(() => {
  if (activeTab.value === 'task') return '当前窗口暂无提示级运行偏差'
  if (activeTab.value === 'alert') return '当前窗口暂无警告级记录，可切到近24小时再看'
  return '当前窗口暂无该级别记录，可切换统计窗口或清空筛选'
});

const kpis = computed(() => {
  const list = rows.value;
  if (!list.length) {
    return [
      { key: 'objs', label: '监控对象数', value: blank, unit: '', tone: 'info' },
      { key: 'rate', label: '平均成功率', value: blank, unit: '', tone: 'success' },
      { key: 'delay', label: '平均延迟', value: blank, unit: '', tone: 'warning' },
      { key: 'severe', label: '严重告警数', value: blank, unit: '', tone: 'danger' }
    ]
  }
  const totalQty = list.reduce((sum, row) => sum + Number(row.collectQty || 0), 0);
  const weighted = list.reduce((sum, row) => sum + Number(row.successRate || 0) * Number(row.collectQty || 0), 0);
  const avgRate = totalQty > 0 ? weighted / totalQty : list.reduce((sum, row) => sum + Number(row.successRate || 0), 0) / list.length;
  const avgDelay = list.reduce((sum, row) => sum + Number(row.avgDelay || 0), 0) / list.length;
  const severe = list.filter((row) => row.alertLevel === '严重' && !row.handled).length;
  return [
    { key: 'objs', label: '监控对象数', value: String(list.length), unit: '个', tone: 'info' },
    { key: 'rate', label: '平均成功率', value: avgRate.toFixed(2), unit: '%', tone: 'success' },
    { key: 'delay', label: '平均延迟', value: avgDelay.toFixed(1), unit: '分', tone: 'warning' },
    { key: 'severe', label: '严重告警数', value: String(severe), unit: '条', tone: 'danger' }
  ]
});

const qtySeries = computed(() => toSeries(series.qty, series.day));
const rateSeries = computed(() => toSeries(series.rate, series.day));
const delaySeries = computed(() => toSeries(series.delay, series.day));
const qtyMax = computed(() => qtySeries.value.reduce((max, item) => Math.max(max, item.value), 0) || 1);
const backlogMax = computed(() => rows.value.reduce((max, row) => Math.max(max, Number(row.backlogQty || 0)), 0) || 1);

const rateRange = computed(() => {
  const list = rateSeries.value.map((item) => item.value);
  if (!list.length) return blank
  return Math.min.apply(null, list).toFixed(2) + '% ~ ' + Math.max.apply(null, list).toFixed(2) + '%'
});

const avgDelayText = computed(() => {
  const list = delaySeries.value.map((item) => item.value);
  if (!list.length) return blank
  const total = list.reduce((sum, value) => sum + value, 0);
  return (total / list.length).toFixed(1) + ' 分钟'
});

function toSeries(input, days) {
  if (!Array.isArray(input)) return []
  return input.map((item, idx) => {
    let value = 0;
    if (item !== null && typeof item === 'object') {
      value = Number(item.value !== undefined ? item.value : item.qty !== undefined ? item.qty : 0);
    } else {
      value = Number(item || 0);
    }
    const day = days && days[idx] !== undefined ? String(days[idx]) : String(idx + 1);
    return { label: day.length > 5 ? day.slice(5) : day, value: Number.isFinite(value) ? value : 0 }
  })
}

function timeValue(value) {
  const raw = String(value || '').replace(/-/g, '/');
  const time = Date.parse(raw);
  return Number.isNaN(time) ? 0 : time
}

function barHeight(value, max) {
  const pct = Math.max(6, Math.min(100, (Number(value) / max) * 100));
  return pct.toFixed(1) + '%'
}

function formatNumber(value) {
  return Number(value || 0).toLocaleString('zh-CN')
}

function formatRate(value) {
  if (value === null || value === undefined || value === '') return blank
  return Number(value).toFixed(2) + '%'
}

function formatDelay(value) {
  if (value === null || value === undefined || value === '') return blank
  return Number(value).toFixed(1) + ' 分'
}

function levelTone(level) {
  if (level === '严重') return 'danger'
  if (level === '警告') return 'warning'
  if (level === '提示') return 'info'
  return 'success'
}

function rateClass(value) {
  const rate = Number(value);
  if (!Number.isFinite(rate)) return ''
  if (rate < 95) return 'is-danger'
  if (rate < 99) return 'is-warning'
  return 'is-success'
}

function backlogWidth(row) {
  const pct = (Number(row.backlogQty || 0) / backlogMax.value) * 100;
  return Math.max(2, Math.min(100, pct)).toFixed(1) + '%'
}

function ackDisabled(row) {
  return acting.value || !row.id || !!row.handled
}

function ackReason(row) {
  if (!row.id) return '该记录缺少监控主键，无法回写确认状态'
  if (row.handled) return '该告警已处置，窗口内不再重复提醒'
  return ''
}

function call(url, params) {
  return request({ url, method: 'post', data: params || {} })
    .then((res) => (res && res.data !== undefined ? res.data : res))
}

function normalizeRows(payload) {
  if (Array.isArray(payload)) return payload
  if (!payload) return []
  if (Array.isArray(payload.rows)) return payload.rows
  if (Array.isArray(payload.list)) return payload.list
  if (payload.data) return normalizeRows(payload.data)
  return []
}

function normalizeSeries(payload) {
  const list = Array.isArray(payload) ? payload : (payload && Array.isArray(payload.rows) ? payload.rows : []);
  // 服务按“每天一行”返回时，前端拼成三条序列，避免只取第一行导致图表空白
  if (list.length && list[0] && list[0].day !== undefined && !Array.isArray(list[0].day)) {
    return {
      day: list.map((row) => String(row.day || '')),
      qty: list.map((row) => Number(row.qty || 0)),
      rate: list.map((row) => Number(row.rate || 0)),
      delay: list.map((row) => Number(row.delay || 0))
    }
  }
  const one = Array.isArray(payload) ? payload[0] : payload;
  const src = one || {};
  const day = Array.isArray(src.day) ? src.day : Array.isArray(src.days) ? src.days : [];
  const aliases = {
    qty: ['qty', 'qtySeries', 'collectQtySeries', 'collect_qty'],
    rate: ['rate', 'rateSeries', 'successRateSeries', 'success_rate'],
    delay: ['delay', 'delaySeries', 'avgDelaySeries', 'avg_delay']
  };
  const pick = (key) => {
    const names = aliases[key] || [key];
    for (let i = 0; i < names.length; i += 1) {
      if (Array.isArray(src[names[i]])) return src[names[i]]
    }
    return []
  };
  return { day, qty: pick('qty'), rate: pick('rate'), delay: pick('delay') }
}

function nowText() {
  const date = new Date();
  const pad = (num) => String(num).padStart(2, '0');
  return pad(date.getHours()) + ':' + pad(date.getMinutes()) + ':' + pad(date.getSeconds())
}

function loadList(options) {
  const silent = options && options.silent;
  if (!silent) listLoading.value = true;
  listError.value = '';
  return call(URL_LIST, {
    alert_level: 'ALL',
    stat_window: statWindow.value,
    pageNum: 1,
    pageSize: 200
  })
    .then((res) => {
      rows.value = normalizeRows(res);
      lastUpdated.value = nowText();
    })
    .catch((err) => {
      listError.value = (err && err.message) || '接口异常';
    })
    .finally(() => {
      listLoading.value = false;
    })
}

function loadStat(options) {
  const silent = options && options.silent;
  if (!silent) statLoading.value = true;
  statError.value = '';
  return call(URL_STAT, { stat_window: statWindow.value })
    .then((res) => {
      const next = normalizeSeries(res);
      series.day = next.day;
      series.qty = next.qty;
      series.rate = next.rate;
      series.delay = next.delay;
    })
    .catch((err) => {
      statError.value = (err && err.message) || '接口异常';
    })
    .finally(() => {
      statLoading.value = false;
    })
}

function reloadAll() {
  pageNum.value = 1;
  return Promise.all([loadList(), loadStat()])
}

function switchWindow(win) {
  if (statWindow.value === win && lastUpdated.value) return
  statWindow.value = win;
  pageNum.value = 1;
  countdown.value = REFRESH_SECONDS;
  reloadAll();
}

function onTabChange() {
  pageNum.value = 1;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function onFilterChange() {
  pageNum.value = 1;
}

function onPageChange() {
  if (!pageRows.value.length && pageNum.value > 1) pageNum.value = 1;
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

function resetFilter() {
  levelFilter.value = '全部';
  pageNum.value = 1;
}

function manualRefresh() {
  refreshing.value = true;
  countdown.value = REFRESH_SECONDS;
  Promise.all([loadList({ silent: true }), loadStat({ silent: true })]).then(() => {
    if (!listError.value) showToast('已更新 ' + lastUpdated.value);
  });
  window.setTimeout(() => { refreshing.value = false; }, 600);
}

function tick() {
  countdown.value -= 1;
  if (countdown.value <= 0) {
    countdown.value = REFRESH_SECONDS;
    loadList({ silent: true });
    loadStat({ silent: true });
  }
}

function startTimer() {
  stopTimer();
  timer = window.setInterval(tick, 1000);
}

function stopTimer() {
  if (timer) {
    window.clearInterval(timer);
    timer = null;
  }
}

function onVisibilityChange() {
  if (document.hidden) stopTimer();
  else {
    countdown.value = REFRESH_SECONDS;
    startTimer();
    loadList({ silent: true });
  }
}

function confirmRow(row, action) {
  if (ackDisabled(row)) {
    if (!row.id) showToast(ackReason(row));
    return
  }
  const isIgnore = action === 'ignore';
  showConfirmDialog({
    title: isIgnore ? '忽略告警' : '确认告警',
    message: isIgnore
      ? `忽略「${row.monitorName}」的${row.alertLevel}告警后，本窗口内不再提醒，告警级别保持「${row.alertLevel}」。`
      : `确认「${row.monitorName}」的${row.alertLevel}告警后，alert_level 回写为「正常」，本窗口内不再重复提醒。`,
    confirmButtonText: isIgnore ? '确认忽略' : '确认告警',
    cancelButtonText: '再想想'
  })
    .then(() => {
      acting.value = true;
      return request({
        url: `/lowCode/data/${TABLE}`,
        method: 'put',
        data: { id: row.id, alert_level: isIgnore ? row.alertLevel : '正常' }
      })
        .then(() => {
          row.handled = true;
          row.ackBy = row.ackBy || '当前值守人';
          row.ackTime = nowText();
          if (!isIgnore) row.alertLevel = '正常';
          showToast(isIgnore ? '已忽略本次提醒' : '已确认，已回写为正常');
        })
        .catch((err) => {
          showToast(`处置失败：${(err && err.message) || '接口异常'}`);
        })
        .finally(() => {
          acting.value = false;
        })
    })
    .catch(() => {});
}

function goBack() {
  router.back();
}

onMounted(() => {
  reloadAll();
  startTimer();
  document.addEventListener('visibilitychange', onVisibilityChange);
});

onBeforeUnmount(() => {
  stopTimer();
  document.removeEventListener('visibilitychange', onVisibilityChange);
});

return (_ctx, _cache) => {
  const _component_van_nav_bar = resolveComponent("van-nav-bar");
  const _component_van_icon = resolveComponent("van-icon");
  const _component_van_button = resolveComponent("van-button");
  const _component_van_tab = resolveComponent("van-tab");
  const _component_van_tabs = resolveComponent("van-tabs");
  const _component_van_dropdown_item = resolveComponent("van-dropdown-item");
  const _component_van_dropdown_menu = resolveComponent("van-dropdown-menu");
  const _component_van_loading = resolveComponent("van-loading");
  const _component_van_empty = resolveComponent("van-empty");
  const _component_van_pagination = resolveComponent("van-pagination");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createVNode(_component_van_nav_bar, {
      title: "采集运行监控大屏",
      "left-arrow": "",
      fixed: "",
      placeholder: "",
      onClickLeft: goBack
    }),
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        (openBlock(), createElementBlock(Fragment, null, renderList(windows, (win) => {
          return createElementVNode("button", {
            key: win,
            type: "button",
            class: normalizeClass(["m-pill", { 'is-active': statWindow.value === win }]),
            onClick: $event => (switchWindow(win))
          }, toDisplayString(win), 11, _hoisted_4)
        }), 64))
      ]),
      createElementVNode("button", {
        type: "button",
        class: normalizeClass(["m-refresh", { 'is-spinning': refreshing.value }]),
        disabled: listLoading.value,
        onClick: manualRefresh
      }, [
        createVNode(_component_van_icon, { name: "replay" }),
        createElementVNode("span", null, toDisplayString(refreshing.value ? '更新中' : '刷新'), 1)
      ], 10, _hoisted_5)
    ]),
    createElementVNode("div", _hoisted_6, toDisplayString(lastUpdated.value ? '更新于 ' + lastUpdated.value : '尚未取到数据') + " · " + toDisplayString(countdown.value) + " 秒后自动刷新", 1),
    (listError.value)
      ? (openBlock(), createElementBlock("div", _hoisted_7, [
          createElementVNode("p", _hoisted_8, "列表加载失败：" + toDisplayString(listError.value), 1),
          createVNode(_component_van_button, {
            class: "m-btn",
            size: "small",
            type: "primary",
            plain: "",
            onClick: reloadAll
          }, {
            default: withCtx(() => [...(_cache[4] || (_cache[4] = [
              createTextVNode("重试", -1)
            ]))]),
            _: 1
          })
        ]))
      : createCommentVNode("", true),
    createElementVNode("section", _hoisted_9, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(kpis.value, (card) => {
        return (openBlock(), createElementBlock("div", {
          key: card.key,
          class: normalizeClass(["m-kpi", 'is-' + card.tone])
        }, [
          createElementVNode("span", _hoisted_10, toDisplayString(card.label), 1),
          createElementVNode("span", _hoisted_11, [
            createTextVNode(toDisplayString(card.value), 1),
            (card.unit)
              ? (openBlock(), createElementBlock("em", _hoisted_12, toDisplayString(card.unit), 1))
              : createCommentVNode("", true)
          ])
        ], 2))
      }), 128))
    ]),
    createElementVNode("section", _hoisted_13, [
      createElementVNode("div", _hoisted_14, [
        _cache[5] || (_cache[5] = createElementVNode("span", { class: "m-card__title" }, "采集量趋势", -1)),
        createElementVNode("span", _hoisted_15, toDisplayString(statWindow.value), 1)
      ]),
      (statLoading.value)
        ? (openBlock(), createElementBlock("div", _hoisted_16, [
            (openBlock(), createElementBlock(Fragment, null, renderList(8, (n) => {
              return createElementVNode("i", {
                key: n,
                style: normalizeStyle({ height: 18 + ((n * 13) % 52) + 'px' })
              }, null, 4)
            }), 64))
          ]))
        : (statError.value)
          ? (openBlock(), createElementBlock("div", _hoisted_17, [
              _cache[7] || (_cache[7] = createElementVNode("p", null, "取数失败：采集量趋势未返回", -1)),
              createVNode(_component_van_button, {
                class: "m-btn",
                size: "small",
                type: "primary",
                plain: "",
                onClick: _cache[0] || (_cache[0] = $event => (loadStat()))
              }, {
                default: withCtx(() => [...(_cache[6] || (_cache[6] = [
                  createTextVNode("重试", -1)
                ]))]),
                _: 1
              })
            ]))
          : (!qtySeries.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_18, [
                createVNode(_component_van_icon, { name: "chart-trending-o" }),
                _cache[8] || (_cache[8] = createElementVNode("p", null, "当前窗口没有可聚合的时点", -1))
              ]))
            : (openBlock(), createElementBlock("div", _hoisted_19, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(qtySeries.value, (item, idx) => {
                  return (openBlock(), createElementBlock("div", {
                    key: 'q' + idx,
                    class: "m-bars__item"
                  }, [
                    createElementVNode("span", _hoisted_20, toDisplayString(item.value), 1),
                    createElementVNode("div", _hoisted_21, [
                      createElementVNode("i", {
                        style: normalizeStyle({ height: barHeight(item.value, qtyMax.value) })
                      }, null, 4)
                    ]),
                    createElementVNode("span", _hoisted_22, toDisplayString(item.label), 1)
                  ]))
                }), 128))
              ])),
      createElementVNode("div", _hoisted_23, [
        createElementVNode("span", null, "成功率 " + toDisplayString(rateRange.value), 1),
        createElementVNode("span", null, "平均延迟 " + toDisplayString(avgDelayText.value), 1)
      ])
    ]),
    createVNode(_component_van_tabs, {
      active: activeTab.value,
      "onUpdate:active": _cache[1] || (_cache[1] = $event => ((activeTab).value = $event)),
      class: "m-tabs",
      sticky: "",
      "offset-top": "46",
      onChange: onTabChange
    }, {
      default: withCtx(() => [
        createVNode(_component_van_tab, {
          name: "channel",
          title: '通道概览(' + counts.value.channel + ')'
        }, null, 8, ["title"]),
        createVNode(_component_van_tab, {
          name: "task",
          title: '任务运行(' + counts.value.task + ')'
        }, null, 8, ["title"]),
        createVNode(_component_van_tab, {
          name: "alert",
          title: '告警中心(' + counts.value.alert + ')'
        }, null, 8, ["title"])
      ]),
      _: 1
    }, 8, ["active"]),
    createElementVNode("div", _hoisted_24, [
      createVNode(_component_van_dropdown_menu, {
        class: "m-filter__menu",
        overlay: false
      }, {
        default: withCtx(() => [
          createVNode(_component_van_dropdown_item, {
            modelValue: levelFilter.value,
            "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((levelFilter).value = $event)),
            options: levelOptions.value,
            onChange: onFilterChange
          }, null, 8, ["modelValue", "options"])
        ]),
        _: 1
      }),
      createElementVNode("span", _hoisted_25, "共 " + toDisplayString(sortedRows.value.length) + " 条 · 每页 10 条", 1),
      (levelFilter.value !== '全部')
        ? (openBlock(), createElementBlock("button", {
            key: 0,
            type: "button",
            class: "m-filter__reset",
            onClick: resetFilter
          }, "清空筛选"))
        : createCommentVNode("", true)
    ]),
    (listLoading.value && !rows.value.length)
      ? (openBlock(), createElementBlock("div", _hoisted_26, [
          (openBlock(), createElementBlock(Fragment, null, renderList(3, (n) => {
            return createElementVNode("div", {
              key: n,
              class: "m-skeleton__row"
            })
          }), 64))
        ]))
      : (listLoading.value)
        ? (openBlock(), createBlock(_component_van_loading, {
            key: 2,
            class: "m-loading",
            size: "20px"
          }, {
            default: withCtx(() => [...(_cache[9] || (_cache[9] = [
              createTextVNode("加载中…", -1)
            ]))]),
            _: 1
          }))
        : (!sortedRows.value.length)
          ? (openBlock(), createElementBlock("div", _hoisted_27, [
              createVNode(_component_van_empty, { description: emptyText.value }, null, 8, ["description"]),
              (levelFilter.value !== '全部')
                ? (openBlock(), createBlock(_component_van_button, {
                    key: 0,
                    class: "m-btn",
                    size: "small",
                    type: "primary",
                    plain: "",
                    onClick: resetFilter
                  }, {
                    default: withCtx(() => [...(_cache[10] || (_cache[10] = [
                      createTextVNode("清空筛选", -1)
                    ]))]),
                    _: 1
                  }))
                : createCommentVNode("", true)
            ]))
          : (openBlock(), createElementBlock(Fragment, { key: 4 }, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(pageRows.value, (row) => {
                return (openBlock(), createElementBlock("article", {
                  key: row.id || row.monitorName,
                  class: normalizeClass(["m-row", 'is-' + levelTone(row.alertLevel)])
                }, [
                  createElementVNode("div", _hoisted_28, [
                    _cache[11] || (_cache[11] = createElementVNode("span", { class: "m-row__dot" }, null, -1)),
                    createElementVNode("span", _hoisted_29, toDisplayString(row.monitorName), 1),
                    createElementVNode("span", {
                      class: normalizeClass(["m-tag", row.handled ? 'is-muted' : 'is-' + levelTone(row.alertLevel)])
                    }, toDisplayString(row.handled ? '已处置' : row.alertLevel), 3)
                  ]),
                  createElementVNode("div", _hoisted_30, [
                    createElementVNode("div", _hoisted_31, [
                      _cache[12] || (_cache[12] = createElementVNode("span", { class: "m-row__k" }, "采集量", -1)),
                      createElementVNode("span", _hoisted_32, toDisplayString(formatNumber(row.collectQty)) + " 条", 1)
                    ]),
                    createElementVNode("div", _hoisted_33, [
                      _cache[13] || (_cache[13] = createElementVNode("span", { class: "m-row__k" }, "成功率", -1)),
                      createElementVNode("span", {
                        class: normalizeClass(["m-row__v", rateClass(row.successRate)])
                      }, toDisplayString(formatRate(row.successRate)), 3)
                    ]),
                    createElementVNode("div", _hoisted_34, [
                      _cache[14] || (_cache[14] = createElementVNode("span", { class: "m-row__k" }, "平均延迟", -1)),
                      createElementVNode("span", {
                        class: normalizeClass(["m-row__v", { 'is-warning': Number(row.avgDelay) > 30 }])
                      }, toDisplayString(formatDelay(row.avgDelay)), 3)
                    ]),
                    createElementVNode("div", _hoisted_35, [
                      _cache[15] || (_cache[15] = createElementVNode("span", { class: "m-row__k" }, "队列积压", -1)),
                      createElementVNode("span", {
                        class: normalizeClass(["m-row__v", { 'is-warning': Number(row.backlogQty) > 0 }])
                      }, toDisplayString(formatNumber(row.backlogQty)), 3)
                    ])
                  ]),
                  createElementVNode("div", _hoisted_36, [
                    createElementVNode("i", {
                      style: normalizeStyle({ width: backlogWidth(row) })
                    }, null, 4)
                  ]),
                  createElementVNode("div", _hoisted_37, [
                    createElementVNode("span", _hoisted_38, toDisplayString(row.recordTime || '—'), 1),
                    createElementVNode("div", _hoisted_39, [
                      createVNode(_component_van_button, {
                        class: "m-act",
                        size: "small",
                        type: "primary",
                        disabled: ackDisabled(row),
                        onClick: $event => (confirmRow(row, 'ack'))
                      }, {
                        default: withCtx(() => [...(_cache[16] || (_cache[16] = [
                          createTextVNode("确认", -1)
                        ]))]),
                        _: 1
                      }, 8, ["disabled", "onClick"]),
                      createVNode(_component_van_button, {
                        class: "m-act m-act--ghost",
                        size: "small",
                        plain: "",
                        disabled: ackDisabled(row),
                        onClick: $event => (confirmRow(row, 'ignore'))
                      }, {
                        default: withCtx(() => [...(_cache[17] || (_cache[17] = [
                          createTextVNode("忽略", -1)
                        ]))]),
                        _: 1
                      }, 8, ["disabled", "onClick"])
                    ])
                  ]),
                  (ackDisabled(row))
                    ? (openBlock(), createElementBlock("p", _hoisted_40, toDisplayString(ackReason(row)), 1))
                    : createCommentVNode("", true)
                ], 2))
              }), 128)),
              createElementVNode("div", _hoisted_41, [
                createVNode(_component_van_pagination, {
                  modelValue: pageNum.value,
                  "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((pageNum).value = $event)),
                  "total-items": sortedRows.value.length,
                  "items-per-page": PAGE_SIZE,
                  "show-page-size": 3,
                  "force-ellipses": "",
                  onChange: onPageChange
                }, null, 8, ["modelValue", "total-items"])
              ])
            ], 64))
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-a05dde28"]]);

export { Page, Page as default };

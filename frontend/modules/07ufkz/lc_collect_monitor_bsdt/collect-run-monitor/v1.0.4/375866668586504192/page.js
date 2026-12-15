const { ref, reactive, computed, onMounted, onBeforeUnmount, resolveComponent, resolveDirective, openBlock, createElementBlock, createElementVNode, Fragment, renderList, normalizeClass, toDisplayString, createVNode, normalizeStyle, unref, withCtx, createTextVNode, createBlock, createCommentVNode, resolveDynamicComponent, withDirectives, withModifiers, nextTick  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "focus-page collect-run-monitor" };
const _hoisted_2 = { class: "mon-bar" };
const _hoisted_3 = {
  class: "mon-bar__windows",
  role: "group",
  "aria-label": "统计窗口切换"
};
const _hoisted_4 = ["onClick"];
const _hoisted_5 = { class: "mon-bar__ops" };
const _hoisted_6 = { class: "mon-bar__stamp" };
const _hoisted_7 = { class: "mon-switch" };
const _hoisted_8 = { class: "mon-kpis" };
const _hoisted_9 = { class: "kpi__head" };
const _hoisted_10 = { class: "kpi__label" };
const _hoisted_11 = {
  key: 0,
  class: "kpi__unit"
};
const _hoisted_12 = { class: "kpi__foot" };
const _hoisted_13 = { class: "mon-matrix" };
const _hoisted_14 = { class: "mon-matrix__trend" };
const _hoisted_15 = { class: "chart-card" };
const _hoisted_16 = {
  key: 0,
  class: "chart-skeleton",
  "aria-label": "图表加载中"
};
const _hoisted_17 = {
  key: 1,
  class: "chart-error"
};
const _hoisted_18 = {
  key: 2,
  class: "chart-empty"
};
const _hoisted_19 = {
  key: 3,
  class: "bars"
};
const _hoisted_20 = ["title"];
const _hoisted_21 = { class: "bars__value" };
const _hoisted_22 = { class: "bars__track" };
const _hoisted_23 = { class: "bars__label" };
const _hoisted_24 = { class: "chart-card" };
const _hoisted_25 = {
  key: 0,
  class: "chart-skeleton",
  "aria-label": "图表加载中"
};
const _hoisted_26 = {
  key: 1,
  class: "chart-error"
};
const _hoisted_27 = {
  key: 2,
  class: "chart-empty"
};
const _hoisted_28 = {
  key: 3,
  class: "spark"
};
const _hoisted_29 = {
  viewBox: "0 0 320 120",
  preserveAspectRatio: "none",
  role: "img",
  "aria-label": "成功率趋势折线图"
};
const _hoisted_30 = ["points"];
const _hoisted_31 = ["points"];
const _hoisted_32 = { class: "spark__legend" };
const _hoisted_33 = { class: "chart-card chart-card--full" };
const _hoisted_34 = {
  key: 0,
  class: "chart-skeleton",
  "aria-label": "图表加载中"
};
const _hoisted_35 = {
  key: 1,
  class: "chart-error"
};
const _hoisted_36 = {
  key: 2,
  class: "chart-empty"
};
const _hoisted_37 = {
  key: 3,
  class: "bars bars--delay"
};
const _hoisted_38 = ["title"];
const _hoisted_39 = { class: "bars__value" };
const _hoisted_40 = { class: "bars__track" };
const _hoisted_41 = { class: "bars__label" };
const _hoisted_42 = { class: "mon-matrix__side" };
const _hoisted_43 = { class: "chart-card chart-card--side" };
const _hoisted_44 = { class: "donut-wrap" };
const _hoisted_45 = { class: "donut__hole" };
const _hoisted_46 = { class: "donut__num" };
const _hoisted_47 = { class: "donut-legend" };
const _hoisted_48 = { class: "donut-legend__name" };
const _hoisted_49 = { class: "donut-legend__num" };
const _hoisted_50 = { class: "donut-legend__pct" };
const _hoisted_51 = { class: "chart-card chart-card--side" };
const _hoisted_52 = {
  key: 0,
  class: "chart-empty chart-empty--sm"
};
const _hoisted_53 = {
  key: 1,
  class: "rank"
};
const _hoisted_54 = { class: "rank__body" };
const _hoisted_55 = { class: "rank__meta" };
const _hoisted_56 = { class: "rank__name" };
const _hoisted_57 = { class: "rank__num" };
const _hoisted_58 = { class: "rank__track" };
const _hoisted_59 = { class: "mon-list__head" };
const _hoisted_60 = { class: "mon-list__filters" };
const _hoisted_61 = { class: "obj" };
const _hoisted_62 = { class: "obj__body" };
const _hoisted_63 = { class: "obj__time" };
const _hoisted_64 = { class: "num" };
const _hoisted_65 = { class: "qty-cell" };
const _hoisted_66 = { class: "num" };
const _hoisted_67 = { class: "qty-cell__bar" };
const _hoisted_68 = { class: "focus-empty" };
const _hoisted_69 = { class: "focus-empty__text" };
const _hoisted_70 = { class: "mon-pager" };
const _hoisted_71 = { class: "mon-pager__total" };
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

const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Refresh,
  RefreshLeft,
  QuestionFilled,
  InfoFilled,
  Monitor,
  Timer,
  Warning,
  CircleCheck,
  CircleClose,
  DataLine,
  DocumentRemove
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


const windows = ['近1小时', '近24小时', '近7天'];
const levelOptions = ['全部', '正常', '提示', '警告', '严重'];
const levels = ['严重', '警告', '提示', '正常'];
const LEVEL_ORDER = { 严重: 0, 警告: 1, 提示: 2, 正常: 3 };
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
const failedTimes = ref(0);
const lastUpdated = ref('');
const autoRefresh = ref(true);
const countdown = ref(REFRESH_SECONDS);
const helpVisible = ref(false);
const listRef = ref(null);
let timer = null;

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
  if (activeTab.value === 'task') return '当前窗口暂无提示级运行偏差，可切到近24小时再看'
  if (activeTab.value === 'alert') return '当前窗口暂无警告级记录，可切到近24小时再看或清空告警级别'
  return '当前窗口暂无该级别记录，可切换统计窗口或清空筛选'
});

const kpis = computed(() => {
  const list = rows.value;
  if (!list.length) {
    return [
      { key: 'objs', label: '监控对象数', value: blank, unit: '', foot: '当前窗口无监控对象', tone: 'primary', icon: Monitor },
      { key: 'rate', label: '平均成功率', value: blank, unit: '', foot: '按采集量加权', tone: 'success', icon: CircleCheck },
      { key: 'delay', label: '平均延迟', value: blank, unit: '', foot: '各对象算术平均', tone: 'warning', icon: Timer },
      { key: 'severe', label: '严重告警数', value: blank, unit: '', foot: '警告与严重待确认', tone: 'danger', icon: Warning }
    ]
  }
  const totalQty = list.reduce((sum, row) => sum + Number(row.collectQty || 0), 0);
  const weighted = list.reduce((sum, row) => sum + Number(row.successRate || 0) * Number(row.collectQty || 0), 0);
  const avgRate = totalQty > 0 ? weighted / totalQty : list.reduce((sum, row) => sum + Number(row.successRate || 0), 0) / list.length;
  const avgDelay = list.reduce((sum, row) => sum + Number(row.avgDelay || 0), 0) / list.length;
  const severe = list.filter((row) => row.alertLevel === '严重' && !row.handled).length;
  return [
    { key: 'objs', label: '监控对象数', value: String(list.length), unit: '个', foot: '窗口内全部采集通道', tone: 'primary', icon: Monitor },
    { key: 'rate', label: '平均成功率', value: avgRate.toFixed(2), unit: '%', foot: '按采集量加权', tone: 'success', icon: CircleCheck },
    { key: 'delay', label: '平均延迟', value: avgDelay.toFixed(1), unit: '分钟', foot: '各对象算术平均', tone: 'warning', icon: Timer },
    { key: 'severe', label: '严重告警数', value: String(severe), unit: '条', foot: '警告与严重待确认', tone: 'danger', icon: Warning }
  ]
});

const levelDist = computed(() => {
  const total = rows.value.length || 1;
  return levels.map((level) => {
    const count = rows.value.filter((row) => row.alertLevel === level).length;
    const pct = (count / total) * 100;
    return { level, count, pct, pctLabel: count ? pct.toFixed(0) + '%' : '0%' }
  })
});

const donutStyle = computed(() => {
  let acc = 0;
  const stops = [];
  levelDist.value.forEach((item) => {
    if (!item.count) return
    const start = acc;
    acc += item.pct;
    stops.push(`${levelColor(item.level)} ${start.toFixed(2)}% ${acc.toFixed(2)}%`);
  });
  return { background: stops.length ? `conic-gradient(${stops.join(', ')})` : 'conic-gradient(#E3ECF7 0% 100%)' }
});

const topBacklog = computed(() => {
  return pageRows.value
    .slice()
    .sort((a, b) => Number(b.backlogQty || 0) - Number(a.backlogQty || 0))
    .slice(0, 5)
});

const backlogMax = computed(() => {
  return rows.value.reduce((max, row) => Math.max(max, Number(row.backlogQty || 0)), 0) || 1
});

const qtySeries = computed(() => toSeries(series.qty, series.day));
const rateSeries = computed(() => toSeries(series.rate, series.day));
const delaySeries = computed(() => toSeries(series.delay, series.day));
const qtyMax = computed(() => maxValue(qtySeries.value));
const delayMax = computed(() => maxValue(delaySeries.value));

const ratePoints = computed(() => {
  const list = rateSeries.value;
  if (list.length < 2) return ''
  const values = list.map((item) => item.value);
  const min = Math.min.apply(null, values.concat([99])) - 0.5;
  const span = Math.max(100 - min, 0.5);
  return list
    .map((item, idx) => {
      const x = (idx / (list.length - 1)) * 320;
      const y = 110 - ((item.value - min) / span) * 96;
      return `${x.toFixed(1)},${Math.max(6, Math.min(112, y)).toFixed(1)}`
    })
    .join(' ')
});

const rateAreaPoints = computed(() => {
  if (!ratePoints.value) return ''
  return `0,120 ${ratePoints.value} 320,120`
});

const rateRange = computed(() => {
  const list = rateSeries.value.map((item) => item.value);
  if (!list.length) return blank
  return Math.min.apply(null, list).toFixed(2) + '% ~ ' + Math.max.apply(null, list).toFixed(2) + '%'
});

const ringPercent = computed(() => (countdown.value / REFRESH_SECONDS) * 100);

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

function maxValue(list) {
  return list.reduce((max, item) => Math.max(max, item.value), 0) || 1
}

function barHeight(value, max) {
  const pct = Math.max(4, Math.min(100, (Number(value) / max) * 100));
  return pct.toFixed(1) + '%'
}

function timeValue(value) {
  const raw = String(value || '').replace(/-/g, '/');
  const time = Date.parse(raw);
  return Number.isNaN(time) ? 0 : time
}

function formatNumber(value) {
  const num = Number(value || 0);
  return num.toLocaleString('zh-CN')
}

function formatRate(value) {
  if (value === null || value === undefined || value === '') return blank
  return Number(value).toFixed(2) + '%'
}

function formatDelay(value) {
  if (value === null || value === undefined || value === '') return blank
  return Number(value).toFixed(1) + ' 分钟'
}

function levelTone(level) {
  if (level === '严重') return 'danger'
  if (level === '警告') return 'warning'
  if (level === '提示') return 'info'
  return 'success'
}

function levelColor(level) {
  if (level === '严重') return '#C24B4B'
  if (level === '警告') return '#D98A1F'
  if (level === '提示') return '#1B5FA8'
  return '#2E9E5B'
}

function levelIcon(level) {
  if (level === '严重') return CircleClose
  if (level === '警告') return Warning
  if (level === '提示') return InfoFilled
  return CircleCheck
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

function rowClass(props) {
  const row = props.row || {};
  if (row.handled) return 'is-done'
  if (row.alertLevel === '严重') return 'is-severe'
  if (row.alertLevel === '警告') return 'is-warning'
  return ''
}

function ackDisabled(row) {
  return acting.value || !row.id || !!row.handled
}

function ackReason(row) {
  if (!row.id) return '该记录缺少监控主键，无法回写确认状态'
  if (row.handled) return '该告警已处置，窗口内不再重复提醒'
  return '确认后回写 alert_level 为「正常」'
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
      failedTimes.value = 0;
      lastUpdated.value = nowText();
    })
    .catch((err) => {
      failedTimes.value += 1;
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
      if (!lastUpdated.value) lastUpdated.value = nowText();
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

function onWindowSelect(win) {
  if (!win) return
  statWindow.value = win;
  pageNum.value = 1;
  countdown.value = REFRESH_SECONDS;
  reloadAll();
}

function rowKey(row) {
  return row && (row.id || row.monitorName || JSON.stringify(row))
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
  scrollListTop();
}

function onFilterChange() {
  pageNum.value = 1;
  scrollListTop();
}

function resetFilter() {
  levelFilter.value = '全部';
  pageNum.value = 1;
  scrollListTop();
}

function onPageChange() {
  if (!pageRows.value.length && pageNum.value > 1) pageNum.value = 1;
  scrollListTop();
}

function scrollListTop() {
  nextTick(() => {
    const el = listRef.value;
    if (el && el.scrollIntoView) el.scrollIntoView({ block: 'start', behavior: 'smooth' });
  });
}

function nowText() {
  const date = new Date();
  const pad = (num) => String(num).padStart(2, '0');
  return pad(date.getHours()) + ':' + pad(date.getMinutes()) + ':' + pad(date.getSeconds())
}

function manualRefresh() {
  refreshing.value = true;
  countdown.value = REFRESH_SECONDS;
  Promise.all([loadList({ silent: true }), loadStat({ silent: true })]).then(() => {
    if (!listError.value) ElMessage.success('已更新 ' + lastUpdated.value);
  });
  window.setTimeout(() => { refreshing.value = false; }, 600);
}

function onAutoToggle() {
  countdown.value = REFRESH_SECONDS;
  if (autoRefresh.value) startTimer();
  else stopTimer();
}

function tick() {
  if (!autoRefresh.value) return
  countdown.value -= 1;
  if (countdown.value <= 0) {
    countdown.value = REFRESH_SECONDS;
    silentRefresh();
  }
}

function silentRefresh() {
  loadList({ silent: true });
  loadStat({ silent: true });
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
  if (document.hidden) {
    stopTimer();
  } else if (autoRefresh.value) {
    countdown.value = REFRESH_SECONDS;
    startTimer();
    silentRefresh();
  }
}

function onKeydown(event) {
  const tag = (event.target && event.target.tagName) || '';
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return
  const key = String(event.key || '').toLowerCase();
  if (key === 'r') {
    event.preventDefault();
    manualRefresh();
  } else if (key === '1' || key === '2' || key === '3') {
    const map = { 1: 'channel', 2: 'task', 3: 'alert' };
    activeTab.value = map[key];
    onTabChange();
  }
}

function openAck(row) {
  if (!row || !row.monitorName) return
  confirmRow(row, 'ack');
}

function confirmRow(row, action) {
  if (ackDisabled(row)) {
    if (!row.id) ElMessage.warning(ackReason(row));
    return
  }
  const isIgnore = action === 'ignore';
  const title = isIgnore ? '忽略告警' : '确认告警';
  const message = isIgnore
    ? `忽略「${row.monitorName}」的${row.alertLevel}告警？忽略后本窗口内不再提醒，告警级别保持「${row.alertLevel}」。`
    : `确认「${row.monitorName}」的${row.alertLevel}告警？确认后 alert_level 回写为「正常」，本窗口内不再重复提醒。`;
  ElMessageBox.confirm(message, title, {
    type: 'warning',
    confirmButtonText: isIgnore ? '确认忽略' : '确认告警',
    cancelButtonText: '再想想',
    closeOnClickModal: false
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
          ElMessage.success(isIgnore ? '已忽略本次提醒' : '已确认，告警级别回写为正常');
        })
        .catch((err) => {
          ElMessage.error(`处置失败：${(err && err.message) || '接口异常'}`);
        })
        .finally(() => {
          acting.value = false;
        })
    })
    .catch(() => {});
}

onMounted(() => {
  reloadAll();
  startTimer();
  document.addEventListener('visibilitychange', onVisibilityChange);
  window.addEventListener('keydown', onKeydown);
});

onBeforeUnmount(() => {
  stopTimer();
  document.removeEventListener('visibilitychange', onVisibilityChange);
  window.removeEventListener('keydown', onKeydown);
});

return (_ctx, _cache) => {
  const _component_el_switch = resolveComponent("el-switch");
  const _component_el_button = resolveComponent("el-button");
  const _component_el_alert = resolveComponent("el-alert");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_tooltip = resolveComponent("el-tooltip");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[14] || (_cache[14] = createElementVNode("div", { class: "mon-bar__brand" }, [
        createElementVNode("span", { class: "mon-bar__pulse" }),
        createElementVNode("div", null, [
          createElementVNode("div", { class: "mon-bar__title" }, "采集运行监控大屏"),
          createElementVNode("div", { class: "mon-bar__sub" }, "值守视角：窗口取数 · 趋势观测 · 告警确认")
        ])
      ], -1)),
      createElementVNode("div", _hoisted_3, [
        (openBlock(), createElementBlock(Fragment, null, renderList(windows, (win) => {
          return createElementVNode("button", {
            key: win,
            type: "button",
            class: normalizeClass(["mon-pill", { 'is-active': statWindow.value === win }]),
            onClick: $event => (switchWindow(win))
          }, toDisplayString(win), 11, _hoisted_4)
        }), 64))
      ]),
      createElementVNode("div", _hoisted_5, [
        createElementVNode("span", _hoisted_6, toDisplayString(lastUpdated.value ? '更新于 ' + lastUpdated.value : '尚未更新'), 1),
        createElementVNode("label", _hoisted_7, [
          createVNode(_component_el_switch, {
            modelValue: autoRefresh.value,
            "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((autoRefresh).value = $event)),
            size: "small",
            onChange: onAutoToggle
          }, null, 8, ["modelValue"]),
          _cache[11] || (_cache[11] = createElementVNode("span", null, "自动刷新", -1))
        ]),
        createElementVNode("span", {
          class: "mon-ring",
          style: normalizeStyle({ '--p': ringPercent.value })
        }, [
          createElementVNode("span", null, toDisplayString(autoRefresh.value ? countdown.value : '—'), 1)
        ], 4),
        createVNode(_component_el_button, {
          class: normalizeClass(["mon-refresh", { 'is-spinning': refreshing.value }]),
          icon: unref(Refresh),
          disabled: listLoading.value,
          onClick: manualRefresh
        }, {
          default: withCtx(() => [...(_cache[12] || (_cache[12] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["class", "icon", "disabled"]),
        createVNode(_component_el_button, {
          icon: unref(QuestionFilled),
          plain: "",
          onClick: _cache[1] || (_cache[1] = $event => (helpVisible.value = true))
        }, {
          default: withCtx(() => [...(_cache[13] || (_cache[13] = [
            createTextVNode("口径", -1)
          ]))]),
          _: 1
        }, 8, ["icon"])
      ])
    ]),
    (listError.value)
      ? (openBlock(), createBlock(_component_el_alert, {
          key: 0,
          class: "mon-error",
          type: failedTimes.value >= 2 ? 'warning' : 'error',
          closable: false,
          "show-icon": ""
        }, {
          title: withCtx(() => [
            createElementVNode("span", null, "列表加载失败：" + toDisplayString(listError.value) + toDisplayString(failedTimes.value >= 2 ? '（连续两次失败，已保留上次成功数据与时间）' : ''), 1),
            createVNode(_component_el_button, {
              link: "",
              type: "primary",
              class: "mon-retry",
              onClick: reloadAll
            }, {
              default: withCtx(() => [...(_cache[15] || (_cache[15] = [
                createTextVNode("重试", -1)
              ]))]),
              _: 1
            })
          ]),
          _: 1
        }, 8, ["type"]))
      : createCommentVNode("", true),
    createElementVNode("section", _hoisted_8, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(kpis.value, (card) => {
        return (openBlock(), createElementBlock("article", {
          key: card.key,
          class: normalizeClass(["kpi", 'kpi--' + card.tone])
        }, [
          _cache[16] || (_cache[16] = createElementVNode("span", { class: "kpi__edge" }, null, -1)),
          createElementVNode("div", _hoisted_9, [
            createElementVNode("span", _hoisted_10, toDisplayString(card.label), 1),
            createVNode(_component_el_icon, { class: "kpi__icon" }, {
              default: withCtx(() => [
                (openBlock(), createBlock(resolveDynamicComponent(card.icon)))
              ]),
              _: 2
            }, 1024)
          ]),
          createElementVNode("div", {
            class: normalizeClass(["kpi__value", { 'is-blank': card.value === blank }])
          }, [
            createTextVNode(toDisplayString(card.value), 1),
            (card.unit)
              ? (openBlock(), createElementBlock("em", _hoisted_11, toDisplayString(card.unit), 1))
              : createCommentVNode("", true)
          ], 2),
          createElementVNode("div", _hoisted_12, toDisplayString(card.foot), 1)
        ], 2))
      }), 128))
    ]),
    createElementVNode("section", _hoisted_13, [
      createElementVNode("div", _hoisted_14, [
        createElementVNode("div", _hoisted_15, [
          _cache[20] || (_cache[20] = createElementVNode("div", { class: "chart-card__head" }, [
            createElementVNode("span", { class: "chart-card__title" }, "采集量趋势"),
            createElementVNode("span", { class: "chart-card__tip" }, "按日期聚合 · 单位「条」")
          ], -1)),
          (statLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_16, [
                (openBlock(), createElementBlock(Fragment, null, renderList(8, (n) => {
                  return createElementVNode("i", {
                    key: n,
                    style: normalizeStyle({ height: 24 + ((n * 13) % 60) + 'px' })
                  }, null, 4)
                }), 64))
              ]))
            : (statError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_17, [
                  _cache[18] || (_cache[18] = createElementVNode("p", null, "取数失败：采集量趋势未返回", -1)),
                  createVNode(_component_el_button, {
                    size: "small",
                    type: "primary",
                    plain: "",
                    onClick: _cache[2] || (_cache[2] = $event => (loadStat()))
                  }, {
                    default: withCtx(() => [...(_cache[17] || (_cache[17] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!qtySeries.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_18, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(DataLine))
                      ]),
                      _: 1
                    }),
                    _cache[19] || (_cache[19] = createElementVNode("p", null, "当前窗口没有可聚合的时点", -1))
                  ]))
                : (openBlock(), createElementBlock("div", _hoisted_19, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(qtySeries.value, (item, idx) => {
                      return (openBlock(), createElementBlock("div", {
                        key: 'q' + idx,
                        class: "bars__item",
                        title: item.label + ' 采集 ' + item.value + ' 条'
                      }, [
                        createElementVNode("span", _hoisted_21, toDisplayString(item.value), 1),
                        createElementVNode("div", _hoisted_22, [
                          createElementVNode("i", {
                            class: "bars__fill",
                            style: normalizeStyle({ height: barHeight(item.value, qtyMax.value) })
                          }, null, 4)
                        ]),
                        createElementVNode("span", _hoisted_23, toDisplayString(item.label), 1)
                      ], 8, _hoisted_20))
                    }), 128))
                  ]))
        ]),
        createElementVNode("div", _hoisted_24, [
          _cache[28] || (_cache[28] = createElementVNode("div", { class: "chart-card__head" }, [
            createElementVNode("span", { class: "chart-card__title" }, "成功率趋势"),
            createElementVNode("span", { class: "chart-card__tip" }, "折线 + 99% 参考线")
          ], -1)),
          (statLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_25, [
                (openBlock(), createElementBlock(Fragment, null, renderList(8, (n) => {
                  return createElementVNode("i", {
                    key: n,
                    style: normalizeStyle({ height: 24 + ((n * 17) % 56) + 'px' })
                  }, null, 4)
                }), 64))
              ]))
            : (statError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_26, [
                  _cache[22] || (_cache[22] = createElementVNode("p", null, "取数失败：成功率趋势未返回", -1)),
                  createVNode(_component_el_button, {
                    size: "small",
                    type: "primary",
                    plain: "",
                    onClick: _cache[3] || (_cache[3] = $event => (loadStat()))
                  }, {
                    default: withCtx(() => [...(_cache[21] || (_cache[21] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (rateSeries.value.length < 2)
                ? (openBlock(), createElementBlock("div", _hoisted_27, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(DataLine))
                      ]),
                      _: 1
                    }),
                    _cache[23] || (_cache[23] = createElementVNode("p", null, "当前窗口没有可聚合的时点", -1))
                  ]))
                : (openBlock(), createElementBlock("div", _hoisted_28, [
                    (openBlock(), createElementBlock("svg", _hoisted_29, [
                      _cache[24] || (_cache[24] = createElementVNode("defs", null, [
                        createElementVNode("linearGradient", {
                          id: "rateArea",
                          x1: "0",
                          y1: "0",
                          x2: "0",
                          y2: "1"
                        }, [
                          createElementVNode("stop", {
                            offset: "0%",
                            "stop-color": "#7FB6E8",
                            "stop-opacity": "0.55"
                          }),
                          createElementVNode("stop", {
                            offset: "100%",
                            "stop-color": "#F5F8FC",
                            "stop-opacity": "0.05"
                          })
                        ])
                      ], -1)),
                      _cache[25] || (_cache[25] = createElementVNode("line", {
                        x1: "0",
                        y1: "18",
                        x2: "320",
                        y2: "18",
                        stroke: "#7FB6E8",
                        "stroke-width": "1",
                        "stroke-dasharray": "5 4"
                      }, null, -1)),
                      createElementVNode("polygon", {
                        points: rateAreaPoints.value,
                        fill: "url(#rateArea)"
                      }, null, 8, _hoisted_30),
                      createElementVNode("polyline", {
                        points: ratePoints.value,
                        fill: "none",
                        stroke: "#1B5FA8",
                        "stroke-width": "2",
                        "vector-effect": "non-scaling-stroke"
                      }, null, 8, _hoisted_31)
                    ])),
                    createElementVNode("div", _hoisted_32, [
                      _cache[26] || (_cache[26] = createElementVNode("span", { class: "spark__dot" }, null, -1)),
                      createElementVNode("span", null, "成功率 " + toDisplayString(rateRange.value), 1),
                      _cache[27] || (_cache[27] = createElementVNode("span", { class: "spark__ref" }, "虚线为 99% 参考线", -1))
                    ])
                  ]))
        ]),
        createElementVNode("div", _hoisted_33, [
          _cache[32] || (_cache[32] = createElementVNode("div", { class: "chart-card__head" }, [
            createElementVNode("span", { class: "chart-card__title" }, "平均延迟"),
            createElementVNode("span", { class: "chart-card__tip" }, "按日期算术平均 · 单位「分钟」，超过 30 分钟标橙")
          ], -1)),
          (statLoading.value)
            ? (openBlock(), createElementBlock("div", _hoisted_34, [
                (openBlock(), createElementBlock(Fragment, null, renderList(12, (n) => {
                  return createElementVNode("i", {
                    key: n,
                    style: normalizeStyle({ height: 18 + ((n * 11) % 52) + 'px' })
                  }, null, 4)
                }), 64))
              ]))
            : (statError.value)
              ? (openBlock(), createElementBlock("div", _hoisted_35, [
                  _cache[30] || (_cache[30] = createElementVNode("p", null, "取数失败：平均延迟未返回", -1)),
                  createVNode(_component_el_button, {
                    size: "small",
                    type: "primary",
                    plain: "",
                    onClick: _cache[4] || (_cache[4] = $event => (loadStat()))
                  }, {
                    default: withCtx(() => [...(_cache[29] || (_cache[29] = [
                      createTextVNode("重试", -1)
                    ]))]),
                    _: 1
                  })
                ]))
              : (!delaySeries.value.length)
                ? (openBlock(), createElementBlock("div", _hoisted_36, [
                    createVNode(_component_el_icon, null, {
                      default: withCtx(() => [
                        createVNode(unref(DataLine))
                      ]),
                      _: 1
                    }),
                    _cache[31] || (_cache[31] = createElementVNode("p", null, "当前窗口没有可聚合的时点", -1))
                  ]))
                : (openBlock(), createElementBlock("div", _hoisted_37, [
                    (openBlock(true), createElementBlock(Fragment, null, renderList(delaySeries.value, (item, idx) => {
                      return (openBlock(), createElementBlock("div", {
                        key: 'd' + idx,
                        class: "bars__item",
                        title: item.label + ' 平均延迟 ' + item.value + ' 分钟'
                      }, [
                        createElementVNode("span", _hoisted_39, toDisplayString(item.value), 1),
                        createElementVNode("div", _hoisted_40, [
                          createElementVNode("i", {
                            class: normalizeClass(["bars__fill", { 'is-over': item.value > 30 }]),
                            style: normalizeStyle({ height: barHeight(item.value, delayMax.value) })
                          }, null, 6)
                        ]),
                        createElementVNode("span", _hoisted_41, toDisplayString(item.label), 1)
                      ], 8, _hoisted_38))
                    }), 128))
                  ]))
        ])
      ]),
      createElementVNode("aside", _hoisted_42, [
        createElementVNode("div", _hoisted_43, [
          _cache[34] || (_cache[34] = createElementVNode("div", { class: "chart-card__head" }, [
            createElementVNode("span", { class: "chart-card__title" }, "告警级别分布"),
            createElementVNode("span", { class: "chart-card__tip" }, "窗口内对象占比")
          ], -1)),
          createElementVNode("div", _hoisted_44, [
            createElementVNode("div", {
              class: "donut",
              style: normalizeStyle(donutStyle.value),
              role: "img",
              "aria-label": "告警级别分布环形图"
            }, [
              createElementVNode("div", _hoisted_45, [
                createElementVNode("span", _hoisted_46, toDisplayString(rows.value.length), 1),
                _cache[33] || (_cache[33] = createElementVNode("span", { class: "donut__cap" }, "监控对象", -1))
              ])
            ], 4),
            createElementVNode("ul", _hoisted_47, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(levelDist.value, (item) => {
                return (openBlock(), createElementBlock("li", {
                  key: item.level
                }, [
                  createElementVNode("span", {
                    class: "donut-legend__dot",
                    style: normalizeStyle({ background: levelColor(item.level) })
                  }, null, 4),
                  createElementVNode("span", _hoisted_48, toDisplayString(item.level), 1),
                  createElementVNode("span", _hoisted_49, toDisplayString(item.count), 1),
                  createElementVNode("span", _hoisted_50, toDisplayString(item.pctLabel), 1)
                ]))
              }), 128))
            ])
          ])
        ]),
        createElementVNode("div", _hoisted_51, [
          _cache[36] || (_cache[36] = createElementVNode("div", { class: "chart-card__head" }, [
            createElementVNode("span", { class: "chart-card__title" }, "队列积压 Top5"),
            createElementVNode("span", { class: "chart-card__tip" }, "当前页积压最多的对象")
          ], -1)),
          (!topBacklog.value.length)
            ? (openBlock(), createElementBlock("div", _hoisted_52, [...(_cache[35] || (_cache[35] = [
                createElementVNode("p", null, "当前页没有积压数据", -1)
              ]))]))
            : (openBlock(), createElementBlock("ul", _hoisted_53, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(topBacklog.value, (row, idx) => {
                  return (openBlock(), createElementBlock("li", {
                    key: 'b' + idx,
                    class: "rank__item"
                  }, [
                    createElementVNode("span", {
                      class: normalizeClass(["rank__idx", { 'is-top': idx === 0 }])
                    }, toDisplayString(idx + 1), 3),
                    createElementVNode("div", _hoisted_54, [
                      createElementVNode("div", _hoisted_55, [
                        createElementVNode("span", _hoisted_56, toDisplayString(row.monitorName), 1),
                        createElementVNode("span", _hoisted_57, toDisplayString(formatNumber(row.backlogQty)), 1)
                      ]),
                      createElementVNode("div", _hoisted_58, [
                        createElementVNode("i", {
                          style: normalizeStyle({ width: backlogWidth(row) })
                        }, null, 4)
                      ])
                    ])
                  ]))
                }), 128))
              ]))
        ])
      ])
    ]),
    createElementVNode("section", {
      ref_key: "listRef",
      ref: listRef,
      class: "mon-list"
    }, [
      createElementVNode("div", _hoisted_59, [
        _cache[38] || (_cache[38] = createElementVNode("div", { class: "mon-list__title" }, [
          createTextVNode(" 明细列表 "),
          createElementVNode("span", { class: "mon-list__hint" }, "排序：严重 › 警告 › 提示 › 正常，同级按记录时间倒序")
        ], -1)),
        createElementVNode("div", _hoisted_60, [
          createVNode(_component_el_select, {
            modelValue: levelFilter.value,
            "onUpdate:modelValue": _cache[5] || (_cache[5] = $event => ((levelFilter).value = $event)),
            size: "small",
            placeholder: "告警级别",
            style: {"width":"132px"},
            onChange: onFilterChange
          }, {
            default: withCtx(() => [
              (openBlock(), createElementBlock(Fragment, null, renderList(levelOptions, (lv) => {
                return createVNode(_component_el_option, {
                  key: lv,
                  label: lv === '全部' ? '全部级别' : lv,
                  value: lv
                }, null, 8, ["label", "value"])
              }), 64))
            ]),
            _: 1
          }, 8, ["modelValue"]),
          createVNode(_component_el_select, {
            modelValue: statWindow.value,
            "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((statWindow).value = $event)),
            size: "small",
            placeholder: "统计窗口",
            style: {"width":"132px"},
            onChange: onWindowSelect
          }, {
            default: withCtx(() => [
              (openBlock(), createElementBlock(Fragment, null, renderList(windows, (win) => {
                return createVNode(_component_el_option, {
                  key: win,
                  label: win,
                  value: win
                }, null, 8, ["label", "value"])
              }), 64))
            ]),
            _: 1
          }, 8, ["modelValue"]),
          createVNode(_component_el_button, {
            size: "small",
            icon: unref(RefreshLeft),
            onClick: resetFilter
          }, {
            default: withCtx(() => [...(_cache[37] || (_cache[37] = [
              createTextVNode("重置", -1)
            ]))]),
            _: 1
          }, 8, ["icon"])
        ])
      ]),
      createVNode(_component_el_tabs, {
        modelValue: activeTab.value,
        "onUpdate:modelValue": _cache[7] || (_cache[7] = $event => ((activeTab).value = $event)),
        class: "mon-tabs",
        onTabChange: onTabChange
      }, {
        default: withCtx(() => [
          createVNode(_component_el_tab_pane, {
            label: '通道概览(' + counts.value.channel + ')',
            name: "channel"
          }, null, 8, ["label"]),
          createVNode(_component_el_tab_pane, {
            label: '任务运行(' + counts.value.task + ')',
            name: "task"
          }, null, 8, ["label"]),
          createVNode(_component_el_tab_pane, {
            label: '告警中心(' + counts.value.alert + ')',
            name: "alert"
          }, null, 8, ["label"])
        ]),
        _: 1
      }, 8, ["modelValue"]),
      withDirectives((openBlock(), createBlock(_component_el_table, {
        data: pageRows.value,
        "row-key": rowKey,
        "row-class-name": rowClass,
        class: "mon-table"
      }, {
        empty: withCtx(() => [
          createElementVNode("div", _hoisted_68, [
            createVNode(_component_el_icon, { class: "focus-empty__icon" }, {
              default: withCtx(() => [
                createVNode(unref(DocumentRemove))
              ]),
              _: 1
            }),
            createElementVNode("p", _hoisted_69, toDisplayString(emptyText.value), 1),
            (levelFilter.value !== '全部')
              ? (openBlock(), createBlock(_component_el_button, {
                  key: 0,
                  size: "small",
                  type: "primary",
                  plain: "",
                  onClick: resetFilter
                }, {
                  default: withCtx(() => [...(_cache[43] || (_cache[43] = [
                    createTextVNode("清空筛选", -1)
                  ]))]),
                  _: 1
                }))
              : createCommentVNode("", true)
          ])
        ]),
        default: withCtx(() => [
          createVNode(_component_el_table_column, {
            type: "index",
            label: "#",
            width: "52",
            align: "center"
          }),
          createVNode(_component_el_table_column, {
            label: "监控对象",
            "min-width": "220"
          }, {
            default: withCtx((scope) => [
              createElementVNode("div", _hoisted_61, [
                createElementVNode("span", {
                  class: normalizeClass(["obj__dot", 'is-' + levelTone(scope.row.alertLevel)])
                }, null, 2),
                createElementVNode("div", _hoisted_62, [
                  createVNode(_component_el_button, {
                    link: "",
                    type: "primary",
                    class: "obj__name",
                    onClick: withModifiers($event => (openAck(scope.row)), ["stop"])
                  }, {
                    default: withCtx(() => [
                      createTextVNode(toDisplayString(scope.row.monitorName), 1)
                    ]),
                    _: 2
                  }, 1032, ["onClick"]),
                  createElementVNode("span", _hoisted_63, toDisplayString(scope.row.recordTime || '—'), 1)
                ])
              ])
            ]),
            _: 1
          }),
          createVNode(_component_el_table_column, {
            label: "采集量",
            width: "112",
            align: "right"
          }, {
            default: withCtx((scope) => [
              createElementVNode("span", _hoisted_64, toDisplayString(formatNumber(scope.row.collectQty)), 1),
              _cache[39] || (_cache[39] = createTextVNode()),
              _cache[40] || (_cache[40] = createElementVNode("span", { class: "num__unit" }, "条", -1))
            ]),
            _: 1
          }),
          createVNode(_component_el_table_column, {
            label: "成功率",
            width: "112",
            align: "right"
          }, {
            default: withCtx((scope) => [
              createElementVNode("span", {
                class: normalizeClass(["num", rateClass(scope.row.successRate)])
              }, toDisplayString(formatRate(scope.row.successRate)), 3)
            ]),
            _: 1
          }),
          createVNode(_component_el_table_column, {
            label: "平均延迟",
            width: "112",
            align: "right"
          }, {
            default: withCtx((scope) => [
              createElementVNode("span", {
                class: normalizeClass(["num", { 'is-warning': Number(scope.row.avgDelay) > 30 }])
              }, toDisplayString(formatDelay(scope.row.avgDelay)), 3)
            ]),
            _: 1
          }),
          createVNode(_component_el_table_column, {
            label: "队列积压",
            width: "150"
          }, {
            default: withCtx((scope) => [
              createElementVNode("div", _hoisted_65, [
                createElementVNode("span", _hoisted_66, toDisplayString(formatNumber(scope.row.backlogQty)), 1),
                createElementVNode("span", _hoisted_67, [
                  createElementVNode("i", {
                    style: normalizeStyle({ width: backlogWidth(scope.row) }),
                    class: normalizeClass({ 'is-hot': Number(scope.row.backlogQty) > 0 })
                  }, null, 6)
                ])
              ])
            ]),
            _: 1
          }),
          createVNode(_component_el_table_column, {
            label: "告警级别",
            width: "120",
            align: "center"
          }, {
            default: withCtx((scope) => [
              createElementVNode("span", {
                class: normalizeClass(["level-tag", scope.row.handled ? 'is-muted' : 'is-' + levelTone(scope.row.alertLevel)])
              }, [
                createVNode(_component_el_icon, null, {
                  default: withCtx(() => [
                    (openBlock(), createBlock(resolveDynamicComponent(levelIcon(scope.row.alertLevel))))
                  ]),
                  _: 2
                }, 1024),
                createTextVNode(" " + toDisplayString(scope.row.handled ? '已处置' : scope.row.alertLevel), 1)
              ], 2)
            ]),
            _: 1
          }),
          createVNode(_component_el_table_column, {
            label: "操作",
            width: "184",
            align: "center"
          }, {
            default: withCtx((scope) => [
              createVNode(_component_el_tooltip, {
                content: scope.row.alertCondition || '该对象未配置阈值表达式',
                placement: "top",
                "show-after": 200
              }, {
                default: withCtx(() => [
                  createVNode(_component_el_icon, { class: "cond-icon" }, {
                    default: withCtx(() => [
                      createVNode(unref(InfoFilled))
                    ]),
                    _: 1
                  })
                ]),
                _: 1
              }, 8, ["content"]),
              createVNode(_component_el_button, {
                link: "",
                type: "primary",
                disabled: ackDisabled(scope.row),
                title: ackReason(scope.row),
                onClick: withModifiers($event => (confirmRow(scope.row, 'ack')), ["stop"])
              }, {
                default: withCtx(() => [...(_cache[41] || (_cache[41] = [
                  createTextVNode("确认", -1)
                ]))]),
                _: 1
              }, 8, ["disabled", "title", "onClick"]),
              createVNode(_component_el_button, {
                link: "",
                type: "warning",
                disabled: ackDisabled(scope.row),
                title: ackReason(scope.row),
                onClick: withModifiers($event => (confirmRow(scope.row, 'ignore')), ["stop"])
              }, {
                default: withCtx(() => [...(_cache[42] || (_cache[42] = [
                  createTextVNode("忽略", -1)
                ]))]),
                _: 1
              }, 8, ["disabled", "title", "onClick"])
            ]),
            _: 1
          })
        ]),
        _: 1
      }, 8, ["data"])), [
        [_directive_loading, listLoading.value]
      ]),
      createElementVNode("div", _hoisted_70, [
        createElementVNode("span", _hoisted_71, "共 " + toDisplayString(sortedRows.value.length) + " 条 · 每页 " + toDisplayString(PAGE_SIZE) + " 条 · 当前第 " + toDisplayString(pageNum.value) + " 页", 1),
        createVNode(_component_el_pagination, {
          "current-page": pageNum.value,
          "onUpdate:currentPage": _cache[8] || (_cache[8] = $event => ((pageNum).value = $event)),
          "page-size": PAGE_SIZE,
          total: sortedRows.value.length,
          layout: "prev, pager, next",
          background: "",
          onCurrentChange: onPageChange
        }, null, 8, ["current-page", "total"])
      ])
    ], 512),
    createVNode(_component_el_dialog, {
      modelValue: helpVisible.value,
      "onUpdate:modelValue": _cache[10] || (_cache[10] = $event => ((helpVisible).value = $event)),
      title: "指标口径说明",
      width: "560px"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          type: "primary",
          onClick: _cache[9] || (_cache[9] = $event => (helpVisible.value = false))
        }, {
          default: withCtx(() => [...(_cache[51] || (_cache[51] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 1,
          border: "",
          size: "small"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "统计窗口" }, {
              default: withCtx(() => [...(_cache[44] || (_cache[44] = [
                createTextVNode("近1小时 / 近24小时 / 近7天，切换后三个服务同时按新窗口重取。", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "监控对象数" }, {
              default: withCtx(() => [...(_cache[45] || (_cache[45] = [
                createTextVNode("当前窗口内 collect_monitor_list 返回的全部对象条数。", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "平均成功率" }, {
              default: withCtx(() => [...(_cache[46] || (_cache[46] = [
                createTextVNode("各对象 successRate 按 collectQty 加权平均。", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "平均延迟" }, {
              default: withCtx(() => [...(_cache[47] || (_cache[47] = [
                createTextVNode("各对象 avgDelay 的算术平均，单位分钟。", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "严重告警数" }, {
              default: withCtx(() => [...(_cache[48] || (_cache[48] = [
                createTextVNode("alertLevel 为「严重」且尚未确认的对象条数。", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "99% 参考线" }, {
              default: withCtx(() => [...(_cache[49] || (_cache[49] = [
                createTextVNode("成功率趋势中以 99% 作为值守基线，低于基线由服务侧标色。", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "刷新频率" }, {
              default: withCtx(() => [...(_cache[50] || (_cache[50] = [
                createTextVNode("大屏区 30 秒静默刷新，页面切到后台自动暂停，回到前台补一次。", -1)
              ]))]),
              _: 1
            })
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-c118f392"]]);

export { Page, Page as default };

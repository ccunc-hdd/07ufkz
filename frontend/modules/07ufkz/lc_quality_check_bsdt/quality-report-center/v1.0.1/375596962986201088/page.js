const { ref, reactive, computed, onMounted, resolveComponent, resolveDirective, openBlock, createElementBlock, createElementVNode, toDisplayString, createVNode, unref, withCtx, createTextVNode, createBlock, createCommentVNode, withKeys, normalizeClass, Fragment, renderList, normalizeStyle, withModifiers, withDirectives  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "focus-page quality-report-center" };
const _hoisted_2 = { class: "qr-head" };
const _hoisted_3 = { class: "qr-head__ops" };
const _hoisted_4 = { class: "qr-head__stamp" };
const _hoisted_5 = {
  class: "qr-kpis",
  "aria-label": "质量指标卡"
};
const _hoisted_6 = { class: "kpi-card__head" };
const _hoisted_7 = { class: "kpi-card__value is-success" };
const _hoisted_8 = {
  key: 0,
  class: "kpi-card__unit"
};
const _hoisted_9 = { class: "kpi-card__head" };
const _hoisted_10 = { class: "kpi-card__value is-danger" };
const _hoisted_11 = {
  key: 0,
  class: "kpi-card__unit"
};
const _hoisted_12 = { class: "kpi-card__head" };
const _hoisted_13 = { class: "kpi-card__value is-warning" };
const _hoisted_14 = {
  key: 0,
  class: "kpi-card__unit"
};
const _hoisted_15 = {
  class: "qr-dims",
  "aria-label": "五维通过率"
};
const _hoisted_16 = { class: "panel-head" };
const _hoisted_17 = {
  key: 0,
  class: "qr-skeleton",
  "aria-label": "五维指标加载中"
};
const _hoisted_18 = {
  key: 1,
  class: "qr-inline-error"
};
const _hoisted_19 = {
  key: 2,
  class: "qr-inline-empty"
};
const _hoisted_20 = {
  key: 3,
  class: "dim-list"
};
const _hoisted_21 = { class: "dim-item__name" };
const _hoisted_22 = { class: "dim-item__track" };
const _hoisted_23 = { class: "dim-item__issue" };
const _hoisted_24 = { class: "expand-box" };
const _hoisted_25 = { class: "obj-cell" };
const _hoisted_26 = { class: "obj-cell__time" };
const _hoisted_27 = { class: "dim-tag" };
const _hoisted_28 = { class: "rate-cell" };
const _hoisted_29 = { class: "rate-cell__track" };
const _hoisted_30 = { class: "focus-empty" };
const _hoisted_31 = { class: "focus-empty__text" };
const _hoisted_32 = { class: "qr-pager" };
const _hoisted_33 = { class: "qr-pager__total" };
const TABLE = 'lc_quality_check_bsdt';
// 数据服务（登记名与路径逐字对应，便于服务可用性门禁核对）
const URL_LIST = '/api/lc/data-service/quality_report_list';
const URL_STAT = '/api/lc/data-service/quality_report_stat';
const URL_ISSUE = '/api/lc/data-service/quality_issue_list';

const BLANK = '—';

const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Search, Refresh, RefreshLeft, QuestionFilled, DocumentRemove, CircleCheck, Warning, Timer  } = window.ElementPlusIconsVue || {};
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


const DIMS = ['完整性', '唯一性', '一致性', '准确性', '及时性'];
const pageSize = ref(10);

const activeTab = ref('dim');
const pageNum = ref(1);
const listLoading = ref(false);
const issueLoading = ref(false);
const statLoading = ref(false);
const acting = ref(false);
const listError = ref('');
const issueError = ref('');
const statError = ref('');
const dataDeadline = ref('');

const dimRows = ref([]);
const issueRows = ref([]);
const statRows = ref([]);
const dimTotal = ref(0);
const issueTotal = ref(0);

const filter = reactive({ check_dim: [], check_batch: '' });
const fixDialog = reactive({ visible: false, row: null, note: '' });
const detail = reactive({ visible: false, row: null });
const caliberVisible = ref(false);

const dimOptions = DIMS.slice();

const busy = computed(() => listLoading.value || issueLoading.value || statLoading.value);

const counts = computed(() => ({
  dim: dimTotal.value || dimRows.value.length,
  issue: issueTotal.value || issueRows.value.length,
  fix: issueRows.value.filter((row) => !isClosed(row)).length
}));

const fixRows = computed(() => issueRows.value.filter((row) => !isClosed(row)));

const baseRows = computed(() => {
  if (activeTab.value === 'dim') return dimRows.value
  if (activeTab.value === 'issue') return issueRows.value
  return fixRows.value
});

const sortedRows = computed(() => baseRows.value.slice().sort(compareRows));

const pageRows = computed(() => {
  const start = (pageNum.value - 1) * pageSize.value;
  return sortedRows.value.slice(start, start + pageSize.value)
});

const tabTotal = computed(() => sortedRows.value.length);

const kpi = computed(() => {
  const rows = statRows.value.filter((row) => row && row.checkDim);
  if (!rows.length) return { avg: BLANK, issues: BLANK, bad: BLANK }
  let weight = 0;
  let sum = 0;
  let issues = 0;
  let bad = 0;
  rows.forEach((row) => {
    const cnt = Number(row.cnt || 0) || 1;
    const pct = toPct(row.avgPass);
    if (pct !== null) {
      sum += pct * cnt;
      weight += cnt;
    }
    issues += Number(row.issues || 0);
    bad += Number(row.badCnt || 0);
  });
  return {
    avg: weight ? (sum / weight).toFixed(1) : BLANK,
    issues: issues,
    bad: bad
  }
});

const dimBars = computed(() => {
  const statMap = {};
  statRows.value.forEach((row) => {
    if (row && row.checkDim) statMap[row.checkDim] = row;
  });
  const agg = {};
  dimRows.value.forEach((row) => {
    const dim = row.checkDim;
    if (!dim) return
    if (!agg[dim]) agg[dim] = { sum: 0, count: 0, issues: 0, bad: 0 };
    const pct = toPct(row.passRate);
    if (pct !== null) {
      agg[dim].sum += pct;
      agg[dim].count += 1;
    }
    agg[dim].issues += Number(row.issueCount || 0);
    if (row.checkStatus === '不通过') agg[dim].bad += 1;
  });
  return DIMS.map((dim) => {
    const stat = statMap[dim];
    if (stat && stat.avgPass !== null && stat.avgPass !== undefined && stat.avgPass !== '') {
      return {
        checkDim: dim,
        avgPass: toPct(stat.avgPass),
        issues: Number(stat.issues || 0),
        badCnt: Number(stat.badCnt || 0),
        cnt: Number(stat.cnt || 0)
      }
    }
    const item = agg[dim];
    return {
      checkDim: dim,
      avgPass: item && item.count ? item.sum / item.count : null,
      issues: item ? item.issues : 0,
      badCnt: item ? item.bad : 0,
      cnt: item ? item.count : 0
    }
  })
});

const hasDimData = computed(() => dimBars.value.some((item) => item.avgPass !== null));

const emptyText = computed(() => {
  if (activeTab.value === 'dim') return '当前维度与批次下暂无校验批次，换个批次或清空筛选'
  if (activeTab.value === 'issue') return '当前条件下没有未闭环问题，可清空筛选查看全部记录'
  return '本期问题已全部闭环，可切到问题明细查看历史记录'
});

function call(url, params) {
  return request({ url, method: 'post', data: params || {} })
    .then((res) => (res && res.data !== undefined ? res.data : res))
}

function normalize(payload) {
  if (Array.isArray(payload)) return { rows: payload, total: payload.length }
  if (!payload) return { rows: [], total: 0 }
  if (Array.isArray(payload.rows)) return { rows: payload.rows, total: Number(payload.total || payload.rows.length) }
  if (Array.isArray(payload.list)) return { rows: payload.list, total: Number(payload.total || payload.list.length) }
  if (payload.data) return normalize(payload.data)
  return { rows: [], total: 0 }
}

function normalizeStat(payload) {
  if (Array.isArray(payload)) return payload
  if (!payload) return []
  if (Array.isArray(payload.rows)) return payload.rows
  if (Array.isArray(payload.list)) return payload.list
  if (Array.isArray(payload.dimPassRate)) return payload.dimPassRate
  if (payload.data) return normalizeStat(payload.data)
  return []
}

function toPct(value) {
  if (value === null || value === undefined || value === '') return null
  const num = Number(String(value).replace('%', '').trim());
  if (!Number.isFinite(num)) return null
  return num > 0 && num <= 1 ? num * 100 : num
}

function formatPct(value) {
  const pct = toPct(value);
  return pct === null ? BLANK : pct.toFixed(1) + '%'
}

function barWidth(value) {
  const pct = toPct(value);
  if (pct === null) return '0%'
  return Math.max(2, Math.min(100, pct)).toFixed(1) + '%'
}

function rateTone(value) {
  const pct = toPct(value);
  if (pct === null) return 'is-muted'
  if (pct < 80) return 'is-danger'
  if (pct < 90) return 'is-warning'
  return 'is-success'
}

function statusTone(status) {
  if (status === '通过') return 'is-success'
  if (status === '不通过') return 'is-danger'
  return 'is-muted'
}

function fixStatusText(row) {
  if (row.fixStatus) return row.fixStatus
  return String(row.fixNote || '').trim() ? '已整改' : '待整改'
}

function fixTone(row) {
  const text = fixStatusText(row);
  if (text === '已闭环' || text === '已整改') return 'is-success'
  if (text === '待复核') return 'is-info'
  if (text === '整改中') return 'is-warning'
  if (text === '未分派') return 'is-danger'
  return 'is-warning'
}

function isClosed(row) {
  const text = fixStatusText(row);
  return text === '已闭环' || text === '已整改'
}

function timeValue(value) {
  const raw = String(value || '').replace(/-/g, '/');
  const time = Date.parse(raw);
  return Number.isNaN(time) ? 0 : time
}

function compareRows(a, b) {
  const pa = toPct(a.passRate);
  const pb = toPct(b.passRate);
  const va = pa === null ? 101 : pa;
  const vb = pb === null ? 101 : pb;
  if (va !== vb) return va - vb
  return timeValue(b.checkTime) - timeValue(a.checkTime)
}

function rowKey(row) {
  return row.id || `${row.checkObject || 'row'}-${row.checkDim || 'dim'}-${row.checkTime || 'time'}`
}

function actionDisabled(row) {
  if (acting.value) return true
  if (!row || !row.id) return true
  if (row.checkStatus === '待校验') return true
  return false
}

function actionReason(row) {
  if (acting.value) return '正在提交整改，请稍候'
  if (!row || !row.id) return '该行缺少主键，无法回写整改说明'
  if (row.checkStatus === '待校验') return '该批次尚未出结论，不能整改复核'
  return '填写整改说明并二次确认后回写校验状态'
}

function loadStat() {
  statLoading.value = true;
  statError.value = '';
  return call(URL_STAT, {})
    .then((res) => {
      statRows.value = normalizeStat(res);
    })
    .catch((err) => {
      statError.value = (err && err.message) || '接口异常';
    })
    .finally(() => {
      statLoading.value = false;
    })
}

function loadList() {
  listLoading.value = true;
  listError.value = '';
  return call(URL_LIST, {
    check_dim: filter.check_dim.length ? filter.check_dim.join(',') : 'ALL',
    check_batch: String(filter.check_batch || '').trim() || 'ALL'
  })
    .then((res) => {
      const data = normalize(res);
      dimRows.value = data.rows;
      dimTotal.value = data.total;
    })
    .catch((err) => {
      listError.value = (err && err.message) || '接口异常';
      dimRows.value = [];
    })
    .finally(() => {
      listLoading.value = false;
    })
}

function loadIssues() {
  issueLoading.value = true;
  issueError.value = '';
  return call(URL_ISSUE, {
    check_dim: filter.check_dim.length ? filter.check_dim.join(',') : 'ALL'
  })
    .then((res) => {
      const data = normalize(res);
      issueRows.value = data.rows;
      issueTotal.value = data.total;
    })
    .catch((err) => {
      issueError.value = (err && err.message) || '接口异常';
      issueRows.value = [];
    })
    .finally(() => {
      issueLoading.value = false;
    })
}

function loadAll() {
  dataDeadline.value = new Date().toLocaleString('zh-CN', { hour12: false });
  return Promise.all([loadStat(), loadList(), loadIssues()]).then(() => {
    if (!pageRows.value.length && pageNum.value > 1) pageNum.value = 1;
  })
}

function reload() {
  pageNum.value = 1;
  loadAll();
}

function resetFilter() {
  filter.check_dim = [];
  filter.check_batch = '';
  reload();
}

function handleTabChange() {
  pageNum.value = 1;
}

function drill(tab) {
  activeTab.value = tab;
  pageNum.value = 1;
}

function onPageChange() {
  if (!pageRows.value.length && pageNum.value > 1) pageNum.value = 1;
}

function openFix(row) {
  if (!row) return
  if (actionDisabled(row)) {
    ElMessage.warning(actionReason(row));
    return
  }
  fixDialog.row = row;
  fixDialog.note = row.fixNote || '';
  fixDialog.visible = true;
}

function openDetail(row) {
  if (!row) return
  detail.row = row;
  detail.visible = true;
}

function submitFix() {
  const row = fixDialog.row;
  if (!row) return
  const note = String(fixDialog.note || '').trim();
  if (!note) {
    ElMessage.warning('请填写整改说明后再提交');
    return
  }
  ElMessageBox.confirm(
    `确认提交「${row.checkObject || '该批次'}」的${row.checkDim || ''}整改说明？提交后校验状态回写为「通过」，该条不再出现在整改跟踪。`,
    '整改提交确认',
    {
      type: 'warning',
      confirmButtonText: '确认提交整改',
      cancelButtonText: '再改一下',
      closeOnClickModal: false
    }
  )
    .then(() => {
      acting.value = true;
      return request({
        url: `/lowCode/data/${TABLE}`,
        method: 'put',
        data: { id: row.id, fix_note: note, check_status: '通过' }
      })
        .then(() => {
          row.fixNote = note;
          row.checkStatus = '通过';
          fixDialog.visible = false;
          detail.visible = false;
          ElMessage.success('整改说明已提交，校验状态已回写为通过');
          loadAll();
        })
        .catch((err) => {
          ElMessage.error(`整改提交失败：${(err && err.message) || '接口异常'}`);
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
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[23] || (_cache[23] = createElementVNode("div", { class: "qr-head__main" }, [
        createElementVNode("div", { class: "qr-head__title" }, "加工质量报告中心"),
        createElementVNode("div", { class: "qr-head__sub" }, "五维质量校验结果与整改闭环 · 通过率升序、最差维度优先")
      ], -1)),
      createElementVNode("div", _hoisted_3, [
        createElementVNode("span", _hoisted_4, "数据截止 " + toDisplayString(dataDeadline.value || '—'), 1),
        createVNode(_component_el_button, {
          icon: unref(Refresh),
          disabled: busy.value,
          onClick: loadAll
        }, {
          default: withCtx(() => [...(_cache[21] || (_cache[21] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["icon", "disabled"]),
        createVNode(_component_el_button, {
          icon: unref(QuestionFilled),
          plain: "",
          onClick: _cache[0] || (_cache[0] = $event => (caliberVisible.value = true))
        }, {
          default: withCtx(() => [...(_cache[22] || (_cache[22] = [
            createTextVNode("口径说明", -1)
          ]))]),
          _: 1
        }, 8, ["icon"])
      ])
    ]),
    (listError.value || issueError.value)
      ? (openBlock(), createBlock(_component_el_alert, {
          key: 0,
          class: "qr-error",
          type: "error",
          closable: false,
          "show-icon": ""
        }, {
          title: withCtx(() => [
            createElementVNode("span", null, "数据加载失败：" + toDisplayString(listError.value || issueError.value), 1),
            createVNode(_component_el_button, {
              link: "",
              type: "primary",
              class: "qr-retry",
              disabled: busy.value,
              onClick: loadAll
            }, {
              default: withCtx(() => [...(_cache[24] || (_cache[24] = [
                createTextVNode("重试", -1)
              ]))]),
              _: 1
            }, 8, ["disabled"])
          ]),
          _: 1
        }))
      : createCommentVNode("", true),
    createElementVNode("section", _hoisted_5, [
      createElementVNode("article", {
        class: normalizeClass(["kpi-card is-clickable", { 'is-active': activeTab.value === 'dim' }]),
        role: "button",
        tabindex: "0",
        onClick: _cache[1] || (_cache[1] = $event => (drill('dim'))),
        onKeyup: _cache[2] || (_cache[2] = withKeys($event => (drill('dim')), ["enter"]))
      }, [
        createElementVNode("div", _hoisted_6, [
          _cache[25] || (_cache[25] = createElementVNode("span", { class: "kpi-card__label" }, "平均通过率", -1)),
          createVNode(_component_el_icon, { class: "kpi-card__icon" }, {
            default: withCtx(() => [
              createVNode(unref(CircleCheck))
            ]),
            _: 1
          })
        ]),
        createElementVNode("div", _hoisted_7, [
          createTextVNode(toDisplayString(kpi.value.avg), 1),
          (kpi.value.avg !== '—')
            ? (openBlock(), createElementBlock("em", _hoisted_8, "%"))
            : createCommentVNode("", true)
        ]),
        _cache[26] || (_cache[26] = createElementVNode("div", { class: "kpi-card__foot" }, "各维度按批次条数加权 · 点击查看五维统计", -1))
      ], 34),
      createElementVNode("article", {
        class: normalizeClass(["kpi-card is-clickable", { 'is-active': activeTab.value === 'issue' }]),
        role: "button",
        tabindex: "0",
        onClick: _cache[3] || (_cache[3] = $event => (drill('issue'))),
        onKeyup: _cache[4] || (_cache[4] = withKeys($event => (drill('issue')), ["enter"]))
      }, [
        createElementVNode("div", _hoisted_9, [
          _cache[27] || (_cache[27] = createElementVNode("span", { class: "kpi-card__label" }, "问题条数", -1)),
          createVNode(_component_el_icon, { class: "kpi-card__icon" }, {
            default: withCtx(() => [
              createVNode(unref(Warning))
            ]),
            _: 1
          })
        ]),
        createElementVNode("div", _hoisted_10, [
          createTextVNode(toDisplayString(kpi.value.issues), 1),
          (kpi.value.issues !== '—')
            ? (openBlock(), createElementBlock("em", _hoisted_11, "条"))
            : createCommentVNode("", true)
        ]),
        _cache[28] || (_cache[28] = createElementVNode("div", { class: "kpi-card__foot" }, "quality_issue_list 统计口径 · 点击查看问题明细", -1))
      ], 34),
      createElementVNode("article", {
        class: normalizeClass(["kpi-card is-clickable", { 'is-active': activeTab.value === 'fix' }]),
        role: "button",
        tabindex: "0",
        onClick: _cache[5] || (_cache[5] = $event => (drill('fix'))),
        onKeyup: _cache[6] || (_cache[6] = withKeys($event => (drill('fix')), ["enter"]))
      }, [
        createElementVNode("div", _hoisted_12, [
          _cache[29] || (_cache[29] = createElementVNode("span", { class: "kpi-card__label" }, "不通过批次", -1)),
          createVNode(_component_el_icon, { class: "kpi-card__icon" }, {
            default: withCtx(() => [
              createVNode(unref(Timer))
            ]),
            _: 1
          })
        ]),
        createElementVNode("div", _hoisted_13, [
          createTextVNode(toDisplayString(kpi.value.bad), 1),
          (kpi.value.bad !== '—')
            ? (openBlock(), createElementBlock("em", _hoisted_14, "个"))
            : createCommentVNode("", true)
        ]),
        _cache[30] || (_cache[30] = createElementVNode("div", { class: "kpi-card__foot" }, "五维校验结论为不通过的批次 · 点击查看整改跟踪", -1))
      ], 34)
    ]),
    createElementVNode("section", _hoisted_15, [
      createElementVNode("div", _hoisted_16, [
        _cache[32] || (_cache[32] = createElementVNode("div", { class: "panel-head__main" }, [
          createElementVNode("span", { class: "panel-title" }, "五维通过率"),
          createElementVNode("span", { class: "panel-tip" }, "低于 90% 标橙、低于 80% 标红，条形长度即通过率")
        ], -1)),
        createVNode(_component_el_button, {
          link: "",
          type: "primary",
          onClick: _cache[7] || (_cache[7] = $event => (caliberVisible.value = true))
        }, {
          default: withCtx(() => [...(_cache[31] || (_cache[31] = [
            createTextVNode("口径", -1)
          ]))]),
          _: 1
        })
      ]),
      (statLoading.value)
        ? (openBlock(), createElementBlock("div", _hoisted_17, [
            (openBlock(), createElementBlock(Fragment, null, renderList(5, (n) => {
              return createElementVNode("div", {
                key: n,
                class: "qr-skeleton__row"
              }, [...(_cache[33] || (_cache[33] = [
                createElementVNode("i", null, null, -1)
              ]))])
            }), 64))
          ]))
        : (statError.value)
          ? (openBlock(), createElementBlock("div", _hoisted_18, [
              createElementVNode("p", null, "五维指标加载失败：" + toDisplayString(statError.value), 1),
              createVNode(_component_el_button, {
                size: "small",
                type: "primary",
                plain: "",
                disabled: statLoading.value,
                onClick: loadStat
              }, {
                default: withCtx(() => [...(_cache[34] || (_cache[34] = [
                  createTextVNode("重试", -1)
                ]))]),
                _: 1
              }, 8, ["disabled"])
            ]))
          : (!hasDimData.value)
            ? (openBlock(), createElementBlock("div", _hoisted_19, [
                _cache[36] || (_cache[36] = createElementVNode("p", null, "当前条件下没有可比较的五维通过率，换个批次或稍后重试", -1)),
                createVNode(_component_el_button, {
                  size: "small",
                  type: "primary",
                  plain: "",
                  onClick: loadAll
                }, {
                  default: withCtx(() => [...(_cache[35] || (_cache[35] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (openBlock(), createElementBlock("div", _hoisted_20, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(dimBars.value, (item) => {
                  return (openBlock(), createElementBlock("div", {
                    key: item.checkDim,
                    class: "dim-item"
                  }, [
                    createElementVNode("span", _hoisted_21, toDisplayString(item.checkDim), 1),
                    createElementVNode("div", _hoisted_22, [
                      createElementVNode("i", {
                        class: normalizeClass(["dim-item__fill", rateTone(item.avgPass)]),
                        style: normalizeStyle({ width: barWidth(item.avgPass) })
                      }, null, 6)
                    ]),
                    createElementVNode("span", {
                      class: normalizeClass(["dim-item__value", rateTone(item.avgPass)])
                    }, toDisplayString(formatPct(item.avgPass)), 3),
                    createElementVNode("span", _hoisted_23, "问题 " + toDisplayString(item.issues), 1)
                  ]))
                }), 128))
              ]))
    ]),
    createVNode(_component_el_form, {
      inline: true,
      class: "qr-filter",
      onSubmit: _cache[10] || (_cache[10] = withModifiers(() => {}, ["prevent"]))
    }, {
      default: withCtx(() => [
        createVNode(_component_el_form_item, { label: "校验维度" }, {
          default: withCtx(() => [
            createVNode(_component_el_select, {
              modelValue: filter.check_dim,
              "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((filter.check_dim) = $event)),
              multiple: "",
              "collapse-tags": "",
              clearable: "",
              placeholder: "全部维度",
              style: {"width":"280px"}
            }, {
              default: withCtx(() => [
                (openBlock(true), createElementBlock(Fragment, null, renderList(unref(dimOptions), (dim) => {
                  return (openBlock(), createBlock(_component_el_option, {
                    key: dim,
                    label: dim,
                    value: dim
                  }, null, 8, ["label", "value"]))
                }), 128))
              ]),
              _: 1
            }, 8, ["modelValue"])
          ]),
          _: 1
        }),
        createVNode(_component_el_form_item, { label: "校验批次" }, {
          default: withCtx(() => [
            createVNode(_component_el_input, {
              modelValue: filter.check_batch,
              "onUpdate:modelValue": _cache[9] || (_cache[9] = $event => ((filter.check_batch) = $event)),
              placeholder: "如 QC-202610",
              clearable: "",
              style: {"width":"190px"},
              onKeyup: withKeys(reload, ["enter"])
            }, null, 8, ["modelValue"])
          ]),
          _: 1
        }),
        createVNode(_component_el_form_item, null, {
          default: withCtx(() => [
            createVNode(_component_el_button, {
              type: "primary",
              icon: unref(Search),
              loading: listLoading.value,
              disabled: busy.value,
              onClick: reload
            }, {
              default: withCtx(() => [...(_cache[37] || (_cache[37] = [
                createTextVNode("查询", -1)
              ]))]),
              _: 1
            }, 8, ["icon", "loading", "disabled"]),
            createVNode(_component_el_button, {
              icon: unref(RefreshLeft),
              disabled: busy.value,
              onClick: resetFilter
            }, {
              default: withCtx(() => [...(_cache[38] || (_cache[38] = [
                createTextVNode("重置", -1)
              ]))]),
              _: 1
            }, 8, ["icon", "disabled"])
          ]),
          _: 1
        })
      ]),
      _: 1
    }),
    createVNode(_component_el_tabs, {
      modelValue: activeTab.value,
      "onUpdate:modelValue": _cache[11] || (_cache[11] = $event => ((activeTab).value = $event)),
      class: "qr-tabs",
      onTabChange: handleTabChange
    }, {
      default: withCtx(() => [
        createVNode(_component_el_tab_pane, {
          label: `五维统计(${counts.value.dim})`,
          name: "dim"
        }, null, 8, ["label"]),
        createVNode(_component_el_tab_pane, {
          label: `问题明细(${counts.value.issue})`,
          name: "issue"
        }, null, 8, ["label"]),
        createVNode(_component_el_tab_pane, {
          label: `整改跟踪(${counts.value.fix})`,
          name: "fix"
        }, null, 8, ["label"])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    withDirectives((openBlock(), createBlock(_component_el_table, {
      key: activeTab.value,
      data: pageRows.value,
      "row-key": rowKey,
      border: "",
      class: "qr-table"
    }, {
      empty: withCtx(() => [
        createElementVNode("div", _hoisted_30, [
          createVNode(_component_el_icon, { class: "focus-empty__icon" }, {
            default: withCtx(() => [
              createVNode(unref(DocumentRemove))
            ]),
            _: 1
          }),
          createElementVNode("p", _hoisted_31, toDisplayString(emptyText.value), 1),
          createVNode(_component_el_button, {
            size: "small",
            type: "primary",
            plain: "",
            disabled: busy.value,
            onClick: resetFilter
          }, {
            default: withCtx(() => [...(_cache[43] || (_cache[43] = [
              createTextVNode("清空筛选", -1)
            ]))]),
            _: 1
          }, 8, ["disabled"])
        ])
      ]),
      default: withCtx(() => [
        (activeTab.value === 'dim')
          ? (openBlock(), createBlock(_component_el_table_column, {
              key: 0,
              type: "expand",
              width: "48"
            }, {
              default: withCtx((scope) => [
                createElementVNode("div", _hoisted_24, [
                  createElementVNode("p", null, [
                    _cache[39] || (_cache[39] = createElementVNode("strong", null, "校验规则：", -1)),
                    createTextVNode(toDisplayString(scope.row.checkRule || '未配置校验规则'), 1)
                  ]),
                  createElementVNode("p", null, [
                    _cache[40] || (_cache[40] = createElementVNode("strong", null, "校验批次：", -1)),
                    createTextVNode(toDisplayString(scope.row.checkBatch || '—'), 1)
                  ]),
                  _cache[42] || (_cache[42] = createElementVNode("p", null, [
                    createElementVNode("strong", null, "取数口径："),
                    createTextVNode("通过率与问题条数均取该批次校验结论，待校验批次不计入平均通过率")
                  ], -1)),
                  createVNode(_component_el_button, {
                    link: "",
                    type: "primary",
                    disabled: actionDisabled(scope.row),
                    title: actionReason(scope.row),
                    onClick: $event => (openFix(scope.row))
                  }, {
                    default: withCtx(() => [...(_cache[41] || (_cache[41] = [
                      createTextVNode(" 分派整改 ", -1)
                    ]))]),
                    _: 1
                  }, 8, ["disabled", "title", "onClick"])
                ])
              ]),
              _: 1
            }))
          : createCommentVNode("", true),
        createVNode(_component_el_table_column, {
          label: "校验对象",
          "min-width": "200",
          "show-overflow-tooltip": ""
        }, {
          default: withCtx((scope) => [
            createElementVNode("div", _hoisted_25, [
              createVNode(_component_el_button, {
                link: "",
                type: "primary",
                class: "obj-cell__link",
                onClick: $event => (openDetail(scope.row))
              }, {
                default: withCtx(() => [
                  createTextVNode(toDisplayString(scope.row.checkObject || '未命名对象'), 1)
                ]),
                _: 2
              }, 1032, ["onClick"]),
              createElementVNode("span", _hoisted_26, toDisplayString(scope.row.checkTime || '—'), 1)
            ])
          ]),
          _: 1
        }),
        createVNode(_component_el_table_column, {
          label: "校验维度",
          width: "108",
          align: "center"
        }, {
          default: withCtx((scope) => [
            createElementVNode("span", _hoisted_27, toDisplayString(scope.row.checkDim || '—'), 1)
          ]),
          _: 1
        }),
        createVNode(_component_el_table_column, {
          label: "通过率",
          width: "190"
        }, {
          default: withCtx((scope) => [
            createElementVNode("div", _hoisted_28, [
              createElementVNode("span", _hoisted_29, [
                createElementVNode("i", {
                  class: normalizeClass(["rate-cell__fill", rateTone(scope.row.passRate)]),
                  style: normalizeStyle({ width: barWidth(scope.row.passRate) })
                }, null, 6)
              ]),
              createElementVNode("span", {
                class: normalizeClass(["rate-cell__text", rateTone(scope.row.passRate)])
              }, toDisplayString(formatPct(scope.row.passRate)), 3)
            ])
          ]),
          _: 1
        }),
        (activeTab.value === 'dim')
          ? (openBlock(), createBlock(_component_el_table_column, {
              key: 1,
              label: "问题条数",
              width: "100",
              align: "right"
            }, {
              default: withCtx((scope) => [
                createElementVNode("span", {
                  class: normalizeClass(["num", { 'is-zero': !Number(scope.row.issueCount) }])
                }, toDisplayString(Number(scope.row.issueCount || 0)), 3)
              ]),
              _: 1
            }))
          : createCommentVNode("", true),
        (activeTab.value === 'dim')
          ? (openBlock(), createBlock(_component_el_table_column, {
              key: 2,
              label: "校验状态",
              width: "116",
              align: "center"
            }, {
              default: withCtx((scope) => [
                createElementVNode("span", {
                  class: normalizeClass(["status-tag", statusTone(scope.row.checkStatus)])
                }, toDisplayString(scope.row.checkStatus || '待校验'), 3)
              ]),
              _: 1
            }))
          : createCommentVNode("", true),
        (activeTab.value !== 'dim')
          ? (openBlock(), createBlock(_component_el_table_column, {
              key: 3,
              label: "整改状态",
              width: "116",
              align: "center"
            }, {
              default: withCtx((scope) => [
                createElementVNode("span", {
                  class: normalizeClass(["status-tag", fixTone(scope.row)])
                }, toDisplayString(fixStatusText(scope.row)), 3)
              ]),
              _: 1
            }))
          : createCommentVNode("", true),
        (activeTab.value !== 'dim')
          ? (openBlock(), createBlock(_component_el_table_column, {
              key: 4,
              label: "整改说明",
              "min-width": "220",
              "show-overflow-tooltip": ""
            }, {
              default: withCtx((scope) => [
                createElementVNode("span", {
                  class: normalizeClass({ 'is-muted': !scope.row.fixNote })
                }, toDisplayString(scope.row.fixNote || '未填写整改说明'), 3)
              ]),
              _: 1
            }))
          : createCommentVNode("", true),
        createVNode(_component_el_table_column, {
          label: "操作",
          width: "118",
          align: "center",
          fixed: "right"
        }, {
          default: withCtx((scope) => [
            createVNode(_component_el_button, {
              link: "",
              type: "primary",
              disabled: actionDisabled(scope.row),
              title: actionReason(scope.row),
              onClick: $event => (openFix(scope.row))
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(scope.row.fixNote ? '补充整改' : '整改'), 1)
              ]),
              _: 2
            }, 1032, ["disabled", "title", "onClick"])
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["data"])), [
      [_directive_loading, listLoading.value || issueLoading.value]
    ]),
    createElementVNode("div", _hoisted_32, [
      createElementVNode("span", _hoisted_33, "共 " + toDisplayString(tabTotal.value) + " 条，每页 " + toDisplayString(pageSize.value) + " 条 · 排序：通过率升序、校验时间倒序", 1),
      createVNode(_component_el_pagination, {
        "current-page": pageNum.value,
        "onUpdate:currentPage": _cache[12] || (_cache[12] = $event => ((pageNum).value = $event)),
        "page-size": pageSize.value,
        total: tabTotal.value,
        layout: "prev, pager, next, jumper",
        background: "",
        onCurrentChange: onPageChange
      }, null, 8, ["current-page", "page-size", "total"])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: fixDialog.visible,
      "onUpdate:modelValue": _cache[15] || (_cache[15] = $event => ((fixDialog.visible) = $event)),
      title: "整改办理",
      width: "560px",
      "close-on-click-modal": false
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          disabled: acting.value,
          onClick: _cache[14] || (_cache[14] = $event => (fixDialog.visible = false))
        }, {
          default: withCtx(() => [...(_cache[44] || (_cache[44] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }, 8, ["disabled"]),
        createVNode(_component_el_button, {
          type: "primary",
          loading: acting.value,
          disabled: acting.value,
          onClick: submitFix
        }, {
          default: withCtx(() => [...(_cache[45] || (_cache[45] = [
            createTextVNode("提交整改", -1)
          ]))]),
          _: 1
        }, 8, ["loading", "disabled"])
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 2,
          border: "",
          size: "small"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "校验对象" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(fixDialog.row && fixDialog.row.checkObject), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "校验维度" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(fixDialog.row && fixDialog.row.checkDim), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "通过率" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(fixDialog.row ? formatPct(fixDialog.row.passRate) : '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "问题条数" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(fixDialog.row ? Number(fixDialog.row.issueCount || 0) : 0) + " 条", 1)
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        createVNode(_component_el_form, {
          "label-width": "84px",
          class: "qr-fix-form"
        }, {
          default: withCtx(() => [
            createVNode(_component_el_form_item, { label: "整改说明" }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: fixDialog.note,
                  "onUpdate:modelValue": _cache[13] || (_cache[13] = $event => ((fixDialog.note) = $event)),
                  type: "textarea",
                  rows: 4,
                  maxlength: "200",
                  "show-word-limit": "",
                  placeholder: "写清整改动作、责任人与完成时间，提交后回写校验状态"
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            })
          ]),
          _: 1
        }),
        _cache[46] || (_cache[46] = createElementVNode("p", { class: "qr-fix-tip" }, "提交后校验状态回写为「通过」，该条不再出现在整改跟踪；操作前会二次确认。", -1))
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: detail.visible,
      "onUpdate:modelValue": _cache[18] || (_cache[18] = $event => ((detail.visible) = $event)),
      title: "校验批次详情",
      width: "560px"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          disabled: acting.value || !detail.row || actionDisabled(detail.row),
          onClick: _cache[16] || (_cache[16] = $event => (openFix(detail.row)))
        }, {
          default: withCtx(() => [...(_cache[47] || (_cache[47] = [
            createTextVNode("整改", -1)
          ]))]),
          _: 1
        }, 8, ["disabled"]),
        createVNode(_component_el_button, {
          type: "primary",
          onClick: _cache[17] || (_cache[17] = $event => (detail.visible = false))
        }, {
          default: withCtx(() => [...(_cache[48] || (_cache[48] = [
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
            createVNode(_component_el_descriptions_item, { label: "校验对象" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detail.row && detail.row.checkObject), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "校验维度" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detail.row && detail.row.checkDim), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "通过率" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detail.row ? formatPct(detail.row.passRate) : '—'), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "问题条数" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detail.row ? Number(detail.row.issueCount || 0) : 0) + " 条", 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "校验状态" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detail.row && (detail.row.checkStatus || '待校验')), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "校验时间" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detail.row && (detail.row.checkTime || '—')), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, {
              label: "校验规则",
              span: 2
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detail.row && (detail.row.checkRule || '未配置校验规则')), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, {
              label: "整改说明",
              span: 2
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString((detail.row && detail.row.fixNote) || '未填写整改说明'), 1)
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
      modelValue: caliberVisible.value,
      "onUpdate:modelValue": _cache[20] || (_cache[20] = $event => ((caliberVisible).value = $event)),
      title: "指标口径说明",
      width: "560px"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          type: "primary",
          onClick: _cache[19] || (_cache[19] = $event => (caliberVisible.value = false))
        }, {
          default: withCtx(() => [...(_cache[56] || (_cache[56] = [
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
            createVNode(_component_el_descriptions_item, { label: "五维定义" }, {
              default: withCtx(() => [...(_cache[49] || (_cache[49] = [
                createTextVNode("完整性、唯一性、一致性、准确性、及时性，五维等权参与对比。", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "平均通过率" }, {
              default: withCtx(() => [...(_cache[50] || (_cache[50] = [
                createTextVNode("各维度 avgPass 按批次条数 cnt 加权，待校验批次不计入。", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "问题条数" }, {
              default: withCtx(() => [...(_cache[51] || (_cache[51] = [
                createTextVNode("quality_issue_list 在当前校验维度下返回的 total，页签标题同口径。", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "不通过批次" }, {
              default: withCtx(() => [...(_cache[52] || (_cache[52] = [
                createTextVNode("quality_report_stat 返回的 badCnt 汇总，仅统计已出结论批次。", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "整改跟踪" }, {
              default: withCtx(() => [...(_cache[53] || (_cache[53] = [
                createTextVNode("整改说明为空的记录视为未闭环，提交整改后从该页签移除。", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "排序规则" }, {
              default: withCtx(() => [...(_cache[54] || (_cache[54] = [
                createTextVNode("通过率升序（最差优先），同一通过率按校验时间倒序。", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "数据来源" }, {
              default: withCtx(() => [...(_cache[55] || (_cache[55] = [
                createTextVNode("lc_quality_check_bsdt，三个只读数据服务 quality_report_list、quality_report_stat、quality_issue_list。", -1)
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-d7567f67"]]);

export { Page, Page as default };

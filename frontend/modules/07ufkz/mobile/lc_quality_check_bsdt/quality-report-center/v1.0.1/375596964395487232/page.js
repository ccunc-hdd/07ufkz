const { ref, reactive, computed, onMounted, resolveComponent, openBlock, createElementBlock, createVNode, createElementVNode, createTextVNode, toDisplayString, createCommentVNode, Fragment, renderList, withCtx, normalizeStyle, normalizeClass, createBlock  } = window.__HC_VUE__ || {};
const { useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "m-page quality-report-center-m" };
const _hoisted_2 = { class: "m-summary" };
const _hoisted_3 = { class: "m-summary__item" };
const _hoisted_4 = { class: "m-summary__value is-success" };
const _hoisted_5 = { key: 0 };
const _hoisted_6 = { class: "m-summary__item" };
const _hoisted_7 = { class: "m-summary__value is-danger" };
const _hoisted_8 = { class: "m-summary__item" };
const _hoisted_9 = { class: "m-summary__value is-warning" };
const _hoisted_10 = { class: "m-card m-dims" };
const _hoisted_11 = {
  key: 0,
  class: "m-skeleton",
  "aria-label": "五维指标加载中"
};
const _hoisted_12 = {
  key: 1,
  class: "m-inline-error"
};
const _hoisted_13 = {
  key: 2,
  class: "m-inline-empty"
};
const _hoisted_14 = {
  key: 3,
  class: "m-dim-list"
};
const _hoisted_15 = { class: "m-dim__name" };
const _hoisted_16 = { class: "m-dim__track" };
const _hoisted_17 = {
  key: 0,
  class: "m-error"
};
const _hoisted_18 = {
  key: 2,
  class: "m-empty"
};
const _hoisted_19 = { class: "m-empty__text" };
const _hoisted_20 = { class: "m-pager" };
const _hoisted_21 = { class: "m-popup" };
const _hoisted_22 = { class: "m-popup__tip" };
const TABLE = 'lc_quality_check_bsdt';
// 数据服务（登记名与路径逐字对应，便于服务可用性门禁核对）
const URL_LIST = '/api/lc/data-service/quality_report_list';
const URL_STAT = '/api/lc/data-service/quality_report_stat';
const URL_ISSUE = '/api/lc/data-service/quality_issue_list';

const BLANK = '—';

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


const DIMS = ['完整性', '唯一性', '一致性', '准确性', '及时性'];
const pageSize = ref(10);

const router = useRouter();
const activeTab = ref('dim');
const pageNum = ref(1);
const listLoading = ref(false);
const issueLoading = ref(false);
const statLoading = ref(false);
const acting = ref(false);
const listError = ref('');
const issueError = ref('');
const statError = ref('');

const dimRows = ref([]);
const issueRows = ref([]);
const statRows = ref([]);
const dimTotal = ref(0);
const issueTotal = ref(0);
const fix = reactive({ visible: false, row: null, note: '' });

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
  return { avg: weight ? (sum / weight).toFixed(1) : BLANK, issues: issues, bad: bad }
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
    if (!agg[dim]) agg[dim] = { sum: 0, count: 0, issues: 0 };
    const pct = toPct(row.passRate);
    if (pct !== null) {
      agg[dim].sum += pct;
      agg[dim].count += 1;
    }
    agg[dim].issues += Number(row.issueCount || 0);
  });
  return DIMS.map((dim) => {
    const stat = statMap[dim];
    if (stat && stat.avgPass !== null && stat.avgPass !== undefined && stat.avgPass !== '') {
      return { checkDim: dim, avgPass: toPct(stat.avgPass), issues: Number(stat.issues || 0) }
    }
    const item = agg[dim];
    return { checkDim: dim, avgPass: item && item.count ? item.sum / item.count : null, issues: item ? item.issues : 0 }
  })
});

const hasDimData = computed(() => dimBars.value.some((item) => item.avgPass !== null));
const isFixed = computed(() => !!(fix.row && String(fix.row.fixNote || '').trim()));
const canSubmit = computed(() => {
  if (!fix.row || !fix.row.id) return false
  if (isFixed.value) return false
  if (fix.row.checkStatus === '待校验') return false
  return !acting.value
});

const emptyText = computed(() => {
  if (activeTab.value === 'dim') return '换个批次或清空筛选，再看该维度的校验批次'
  if (activeTab.value === 'issue') return '当前条件下没有未闭环问题，可清空筛选查看全部记录'
  return '本期问题已全部闭环，可切到问题明细查看历史记录'
});

const popupTip = computed(() => {
  if (!fix.row) return ''
  if (fix.row.checkStatus === '待校验') return '该批次尚未出结论，暂不能提交整改。'
  if (isFixed.value) return '该条已提交整改说明，校验状态已回写为通过。'
  return '提交后校验状态回写为「通过」，该条不再出现在整改跟踪；提交前会二次确认。'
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

function rowLabel(row) {
  const dim = row.checkDim || '未分维度';
  if (activeTab.value === 'dim') {
    return `${dim} · 通过率 ${formatPct(row.passRate)} · 问题 ${Number(row.issueCount || 0)} 条`
  }
  const note = row.fixNote ? `已整改：${row.fixNote}` : '未填写整改说明';
  return `${dim} · 通过率 ${formatPct(row.passRate)} · ${note}`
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
    check_dim: 'ALL',
    check_batch: 'ALL'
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
    check_dim: 'ALL'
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
  return Promise.all([loadStat(), loadList(), loadIssues()]).then(() => {
    if (!pageRows.value.length && pageNum.value > 1) pageNum.value = 1;
  })
}

function resetFilter() {
  pageNum.value = 1;
  loadAll();
}

function onTabChange() {
  pageNum.value = 1;
}

function onPageChange() {
  if (!pageRows.value.length && pageNum.value > 1) pageNum.value = 1;
}

function goBack() {
  router.back();
}

function openFix(row) {
  if (!row) return
  fix.row = row;
  fix.note = row.fixNote || '';
  fix.visible = true;
}

function submitFix() {
  const row = fix.row;
  if (!row || !row.id) {
    showToast('该行缺少主键，无法回写整改说明');
    return
  }
  if (row.checkStatus === '待校验') {
    showToast('该批次尚未出结论，不能整改复核');
    return
  }
  if (isFixed.value) {
    showToast('该条已提交整改说明');
    return
  }
  const note = String(fix.note || '').trim();
  if (!note) {
    showToast('请填写整改说明后再提交');
    return
  }
  showConfirmDialog({
    title: '整改提交确认',
    message: `确认提交「${row.checkObject || '该批次'}」的${row.checkDim || ''}整改说明？提交后校验状态回写为「通过」，该条不再出现在整改跟踪。`,
    confirmButtonText: '确认提交整改',
    cancelButtonText: '再改一下'
  })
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
          fix.visible = false;
          showToast('整改已提交，校验状态回写为通过');
          loadAll();
        })
        .catch((err) => {
          showToast(`整改提交失败：${(err && err.message) || '接口异常'}`);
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
  const _component_van_button = resolveComponent("van-button");
  const _component_van_tab = resolveComponent("van-tab");
  const _component_van_tabs = resolveComponent("van-tabs");
  const _component_van_loading = resolveComponent("van-loading");
  const _component_van_cell = resolveComponent("van-cell");
  const _component_van_cell_group = resolveComponent("van-cell-group");
  const _component_van_pagination = resolveComponent("van-pagination");
  const _component_van_field = resolveComponent("van-field");
  const _component_van_popup = resolveComponent("van-popup");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createVNode(_component_van_nav_bar, {
      title: "加工质量报告中心",
      "left-arrow": "",
      "right-text": "刷新",
      onClickLeft: goBack,
      onClickRight: loadAll
    }),
    createElementVNode("div", _hoisted_2, [
      createElementVNode("div", _hoisted_3, [
        createElementVNode("span", _hoisted_4, [
          createTextVNode(toDisplayString(kpi.value.avg), 1),
          (kpi.value.avg !== '—')
            ? (openBlock(), createElementBlock("em", _hoisted_5, "%"))
            : createCommentVNode("", true)
        ]),
        _cache[5] || (_cache[5] = createElementVNode("span", { class: "m-summary__label" }, "平均通过率", -1))
      ]),
      createElementVNode("div", _hoisted_6, [
        createElementVNode("span", _hoisted_7, toDisplayString(kpi.value.issues), 1),
        _cache[6] || (_cache[6] = createElementVNode("span", { class: "m-summary__label" }, "问题条数", -1))
      ]),
      createElementVNode("div", _hoisted_8, [
        createElementVNode("span", _hoisted_9, toDisplayString(kpi.value.bad), 1),
        _cache[7] || (_cache[7] = createElementVNode("span", { class: "m-summary__label" }, "不通过批次", -1))
      ])
    ]),
    createElementVNode("section", _hoisted_10, [
      _cache[11] || (_cache[11] = createElementVNode("div", { class: "m-card__head" }, [
        createElementVNode("span", { class: "m-card__title" }, "五维通过率"),
        createElementVNode("span", { class: "m-card__tip" }, "最差优先 · 低于 90% 标橙")
      ], -1)),
      (statLoading.value)
        ? (openBlock(), createElementBlock("div", _hoisted_11, [
            (openBlock(), createElementBlock(Fragment, null, renderList(5, (n) => {
              return createElementVNode("i", { key: n })
            }), 64))
          ]))
        : (statError.value)
          ? (openBlock(), createElementBlock("div", _hoisted_12, [
              createElementVNode("p", null, "五维指标加载失败：" + toDisplayString(statError.value), 1),
              createVNode(_component_van_button, {
                size: "small",
                type: "primary",
                plain: "",
                class: "m-mini-btn",
                onClick: loadStat
              }, {
                default: withCtx(() => [...(_cache[8] || (_cache[8] = [
                  createTextVNode("重试", -1)
                ]))]),
                _: 1
              })
            ]))
          : (!hasDimData.value)
            ? (openBlock(), createElementBlock("div", _hoisted_13, [
                _cache[10] || (_cache[10] = createElementVNode("p", null, "当前条件下没有可比较的五维通过率，换个批次或稍后重试", -1)),
                createVNode(_component_van_button, {
                  size: "small",
                  type: "primary",
                  plain: "",
                  class: "m-mini-btn",
                  onClick: loadAll
                }, {
                  default: withCtx(() => [...(_cache[9] || (_cache[9] = [
                    createTextVNode("重试", -1)
                  ]))]),
                  _: 1
                })
              ]))
            : (openBlock(), createElementBlock("div", _hoisted_14, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(dimBars.value, (item) => {
                  return (openBlock(), createElementBlock("div", {
                    key: item.checkDim,
                    class: "m-dim"
                  }, [
                    createElementVNode("span", _hoisted_15, toDisplayString(item.checkDim), 1),
                    createElementVNode("span", _hoisted_16, [
                      createElementVNode("i", {
                        class: normalizeClass(["m-dim__fill", rateTone(item.avgPass)]),
                        style: normalizeStyle({ width: barWidth(item.avgPass) })
                      }, null, 6)
                    ]),
                    createElementVNode("span", {
                      class: normalizeClass(["m-dim__value", rateTone(item.avgPass)])
                    }, toDisplayString(formatPct(item.avgPass)), 3)
                  ]))
                }), 128))
              ]))
    ]),
    createVNode(_component_van_tabs, {
      active: activeTab.value,
      "onUpdate:active": _cache[0] || (_cache[0] = $event => ((activeTab).value = $event)),
      class: "m-tabs",
      sticky: "",
      onChange: onTabChange
    }, {
      default: withCtx(() => [
        createVNode(_component_van_tab, {
          title: `五维统计(${counts.value.dim})`,
          name: "dim"
        }, null, 8, ["title"]),
        createVNode(_component_van_tab, {
          title: `问题明细(${counts.value.issue})`,
          name: "issue"
        }, null, 8, ["title"]),
        createVNode(_component_van_tab, {
          title: `整改跟踪(${counts.value.fix})`,
          name: "fix"
        }, null, 8, ["title"])
      ]),
      _: 1
    }, 8, ["active"]),
    (listError.value || issueError.value)
      ? (openBlock(), createElementBlock("div", _hoisted_17, [
          createElementVNode("p", null, "数据加载失败：" + toDisplayString(listError.value || issueError.value), 1),
          createVNode(_component_van_button, {
            type: "primary",
            class: "m-btn",
            onClick: loadAll
          }, {
            default: withCtx(() => [...(_cache[12] || (_cache[12] = [
              createTextVNode("重试", -1)
            ]))]),
            _: 1
          })
        ]))
      : (listLoading.value || issueLoading.value)
        ? (openBlock(), createBlock(_component_van_loading, {
            key: 1,
            class: "m-loading",
            size: "24px",
            vertical: ""
          }, {
            default: withCtx(() => [...(_cache[13] || (_cache[13] = [
              createTextVNode("加载中…", -1)
            ]))]),
            _: 1
          }))
        : (!pageRows.value.length)
          ? (openBlock(), createElementBlock("div", _hoisted_18, [
              _cache[15] || (_cache[15] = createElementVNode("p", { class: "m-empty__title" }, "当前页签暂无记录", -1)),
              createElementVNode("p", _hoisted_19, toDisplayString(emptyText.value), 1),
              createVNode(_component_van_button, {
                type: "primary",
                plain: "",
                class: "m-btn",
                onClick: resetFilter
              }, {
                default: withCtx(() => [...(_cache[14] || (_cache[14] = [
                  createTextVNode("清空筛选", -1)
                ]))]),
                _: 1
              })
            ]))
          : (openBlock(), createElementBlock(Fragment, { key: 3 }, [
              createVNode(_component_van_cell_group, {
                inset: "",
                class: "m-list"
              }, {
                default: withCtx(() => [
                  (openBlock(true), createElementBlock(Fragment, null, renderList(pageRows.value, (row) => {
                    return (openBlock(), createBlock(_component_van_cell, {
                      key: rowKey(row),
                      title: row.checkObject || '未命名对象',
                      label: rowLabel(row),
                      "is-link": "",
                      onClick: $event => (openFix(row))
                    }, {
                      value: withCtx(() => [
                        (activeTab.value === 'dim')
                          ? (openBlock(), createElementBlock("span", {
                              key: 0,
                              class: normalizeClass(["m-tag", statusTone(row.checkStatus)])
                            }, toDisplayString(row.checkStatus || '待校验'), 3))
                          : (openBlock(), createElementBlock("span", {
                              key: 1,
                              class: normalizeClass(["m-tag", fixTone(row)])
                            }, toDisplayString(fixStatusText(row)), 3))
                      ]),
                      _: 2
                    }, 1032, ["title", "label", "onClick"]))
                  }), 128))
                ]),
                _: 1
              }),
              createElementVNode("div", _hoisted_20, [
                createVNode(_component_van_pagination, {
                  modelValue: pageNum.value,
                  "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((pageNum).value = $event)),
                  "total-items": tabTotal.value,
                  "items-per-page": pageSize.value,
                  "show-page-size": 3,
                  "force-ellipses": "",
                  onChange: onPageChange
                }, null, 8, ["modelValue", "total-items", "items-per-page"])
              ])
            ], 64)),
    createVNode(_component_van_popup, {
      show: fix.visible,
      "onUpdate:show": _cache[4] || (_cache[4] = $event => ((fix.visible) = $event)),
      position: "bottom",
      round: "",
      style: { maxHeight: '86%' }
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_21, [
          _cache[18] || (_cache[18] = createElementVNode("div", { class: "m-popup__title" }, "整改办理", -1)),
          createVNode(_component_van_cell_group, { inset: "" }, {
            default: withCtx(() => [
              createVNode(_component_van_cell, {
                title: "校验对象",
                value: fix.row && fix.row.checkObject
              }, null, 8, ["value"]),
              createVNode(_component_van_cell, {
                title: "校验维度",
                value: fix.row && fix.row.checkDim
              }, null, 8, ["value"]),
              createVNode(_component_van_cell, {
                title: "通过率",
                value: fix.row ? formatPct(fix.row.passRate) : '—'
              }, null, 8, ["value"]),
              createVNode(_component_van_cell, {
                title: "问题条数",
                value: fix.row ? String(Number(fix.row.issueCount || 0)) + ' 条' : '—'
              }, null, 8, ["value"]),
              createVNode(_component_van_cell, {
                title: "校验时间",
                value: fix.row && (fix.row.checkTime || '—')
              }, null, 8, ["value"])
            ]),
            _: 1
          }),
          createVNode(_component_van_field, {
            modelValue: fix.note,
            "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((fix.note) = $event)),
            type: "textarea",
            rows: "3",
            maxlength: "200",
            "show-word-limit": "",
            label: "整改说明",
            placeholder: "写清整改动作、责任人与完成时间",
            readonly: isFixed.value
          }, null, 8, ["modelValue", "readonly"]),
          createElementVNode("p", _hoisted_22, toDisplayString(popupTip.value), 1),
          createVNode(_component_van_button, {
            block: "",
            type: "primary",
            class: "m-btn",
            loading: acting.value,
            disabled: !canSubmit.value,
            onClick: submitFix
          }, {
            default: withCtx(() => [...(_cache[16] || (_cache[16] = [
              createTextVNode("提交整改", -1)
            ]))]),
            _: 1
          }, 8, ["loading", "disabled"]),
          createVNode(_component_van_button, {
            block: "",
            plain: "",
            class: "m-btn m-btn--plain",
            onClick: _cache[3] || (_cache[3] = $event => (fix.visible = false))
          }, {
            default: withCtx(() => [...(_cache[17] || (_cache[17] = [
              createTextVNode("取消", -1)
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-c829c21e"]]);

export { Page, Page as default };

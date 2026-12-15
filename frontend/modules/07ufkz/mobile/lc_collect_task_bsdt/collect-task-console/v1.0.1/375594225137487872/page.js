const { ref, reactive, computed, onMounted, resolveComponent, openBlock, createElementBlock, createVNode, createElementVNode, Fragment, renderList, normalizeClass, toDisplayString, withCtx, createTextVNode, createBlock  } = window.__HC_VUE__ || {};
const { useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "m-page collect-task-console-m" };
const _hoisted_2 = { class: "m-summary" };
const _hoisted_3 = { class: "m-summary__label" };
const _hoisted_4 = {
  key: 0,
  class: "m-error"
};
const _hoisted_5 = { class: "m-pager" };
const _hoisted_6 = { class: "m-actions" };
const _hoisted_7 = { class: "m-popup" };
const _hoisted_8 = { class: "m-popup" };
const URL_LIST = '/api/lc/data-service/collect_task_list';
const URL_STAT = '/api/lc/data-service/collect_task_stat';
const TABLE = 'lc_collect_task_bsdt';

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
const loading = ref(false);
const acting = ref(false);
const errorMsg = ref('');
const rows = ref([]);
const keyword = ref('');
const activeTab = ref('all');
const pageNum = ref(1);
const pageSize = ref(10);
const stat = reactive({ total: 0, running: 0, abnormal: 0, paused: 0 });
const backfill = reactive({ visible: false, period: '' });
const detail = reactive({ visible: false, row: null });

const tabs = [
  { name: 'all', label: '全部' },
  { name: 'running', label: '运行中' },
  { name: 'abnormal', label: '异常' },
  { name: 'paused', label: '已暂停' }
];
const TAB_STATUS = { running: '运行中', abnormal: '异常', paused: '已暂停' };

const summary = computed(() => [
  { label: '总数', value: stat.total, cls: '' },
  { label: '运行中', value: stat.running, cls: 'is-success' },
  { label: '异常', value: stat.abnormal, cls: 'is-danger' },
  { label: '已暂停', value: stat.paused, cls: 'is-muted' }
]);

const filtered = computed(() => {
  const status = TAB_STATUS[activeTab.value];
  return status ? rows.value.filter((item) => item.taskStatus === status) : rows.value
});

const pageRows = computed(() => {
  const start = (pageNum.value - 1) * pageSize.value;
  return filtered.value.slice(start, start + pageSize.value)
});

function call(url, params) {
  return request({ url, method: 'post', data: params || {} })
    .then((res) => (res && res.data !== undefined ? res.data : res))
}

function loadAll() {
  loading.value = true;
  errorMsg.value = '';
  Promise.all([call(URL_LIST, { task_name: keyword.value }), call(URL_STAT, {})])
    .then(([list, ov]) => {
      rows.value = Array.isArray(list) ? list : (list && list.rows) || [];
      const one = Array.isArray(ov) ? ov[0] : ov || {};
      stat.total = Number(one.total || 0);
      stat.running = Number(one.running || 0);
      stat.abnormal = Number(one.abnormal || 0);
      stat.paused = Number(one.paused || 0);
    })
    .catch((err) => { errorMsg.value = (err && err.message) || '接口异常'; })
    .finally(() => { loading.value = false; });
}

function reload() { pageNum.value = 1; loadAll(); }
function onTabChange() { pageNum.value = 1; }
function onPageChange() {}
function goBack() { router.back(); }
function statusClass(status) {
  if (status === '异常') return 'is-danger'
  if (status === '运行中') return 'is-success'
  if (status === '已暂停') return 'is-muted'
  return 'is-warning'
}
function openDetail(row) { detail.row = row; detail.visible = true; }

function openBackfill() {
  if (!rows.value.length) { showToast('暂无可补采任务'); return }
  backfill.period = '';
  backfill.visible = true;
}

function submitBackfill() {
  if (!backfill.period) { showToast('请填写补采账期'); return }
  acting.value = true;
  request({ url: `/lowCode/data/${TABLE}`, method: 'put', data: { id: rows.value[0].id, task_status: '运行中', watermark_value: backfill.period } })
    .then(() => { showToast('补采已提交'); backfill.visible = false; loadAll(); })
    .catch((err) => { showToast(`补采失败：${(err && err.message) || '接口异常'}`); })
    .finally(() => { acting.value = false; });
}

onMounted(loadAll);

return (_ctx, _cache) => {
  const _component_van_nav_bar = resolveComponent("van-nav-bar");
  const _component_van_search = resolveComponent("van-search");
  const _component_van_tab = resolveComponent("van-tab");
  const _component_van_tabs = resolveComponent("van-tabs");
  const _component_van_button = resolveComponent("van-button");
  const _component_van_loading = resolveComponent("van-loading");
  const _component_van_empty = resolveComponent("van-empty");
  const _component_van_cell = resolveComponent("van-cell");
  const _component_van_cell_group = resolveComponent("van-cell-group");
  const _component_van_pagination = resolveComponent("van-pagination");
  const _component_van_field = resolveComponent("van-field");
  const _component_van_popup = resolveComponent("van-popup");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createVNode(_component_van_nav_bar, {
      title: "采集任务调度台",
      "left-arrow": "",
      onClickLeft: goBack
    }),
    createElementVNode("div", _hoisted_2, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(summary.value, (item) => {
        return (openBlock(), createElementBlock("div", {
          class: "m-summary__item",
          key: item.label
        }, [
          createElementVNode("span", {
            class: normalizeClass(["m-summary__value", item.cls])
          }, toDisplayString(item.value), 3),
          createElementVNode("span", _hoisted_3, toDisplayString(item.label), 1)
        ]))
      }), 128))
    ]),
    createVNode(_component_van_search, {
      modelValue: keyword.value,
      "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((keyword).value = $event)),
      placeholder: "搜索任务名称",
      onSearch: reload,
      onClear: reload
    }, null, 8, ["modelValue"]),
    createVNode(_component_van_tabs, {
      active: activeTab.value,
      "onUpdate:active": _cache[1] || (_cache[1] = $event => ((activeTab).value = $event)),
      sticky: "",
      onChange: onTabChange
    }, {
      default: withCtx(() => [
        (openBlock(), createElementBlock(Fragment, null, renderList(tabs, (tab) => {
          return createVNode(_component_van_tab, {
            key: tab.name,
            title: tab.label,
            name: tab.name
          }, null, 8, ["title", "name"])
        }), 64))
      ]),
      _: 1
    }, 8, ["active"]),
    (errorMsg.value)
      ? (openBlock(), createElementBlock("div", _hoisted_4, [
          createElementVNode("p", null, toDisplayString(errorMsg.value), 1),
          createVNode(_component_van_button, {
            size: "small",
            type: "primary",
            onClick: loadAll
          }, {
            default: withCtx(() => [...(_cache[7] || (_cache[7] = [
              createTextVNode("重试", -1)
            ]))]),
            _: 1
          })
        ]))
      : (loading.value)
        ? (openBlock(), createBlock(_component_van_loading, {
            key: 1,
            class: "m-loading",
            size: "24px"
          }, {
            default: withCtx(() => [...(_cache[8] || (_cache[8] = [
              createTextVNode("加载中…", -1)
            ]))]),
            _: 1
          }))
        : (!pageRows.value.length)
          ? (openBlock(), createBlock(_component_van_empty, {
              key: 2,
              description: "暂无采集任务"
            }))
          : (openBlock(), createBlock(_component_van_cell_group, {
              key: 3,
              inset: ""
            }, {
              default: withCtx(() => [
                (openBlock(true), createElementBlock(Fragment, null, renderList(pageRows.value, (row) => {
                  return (openBlock(), createBlock(_component_van_cell, {
                    key: row.id,
                    title: row.taskName,
                    label: `${row.sourceName} · ${row.collectMode} · SLA ${row.slaHours}小时`,
                    "is-link": "",
                    onClick: $event => (openDetail(row))
                  }, {
                    value: withCtx(() => [
                      createElementVNode("span", {
                        class: normalizeClass(["m-tag", statusClass(row.taskStatus)])
                      }, toDisplayString(row.taskStatus), 3)
                    ]),
                    _: 2
                  }, 1032, ["title", "label", "onClick"]))
                }), 128))
              ]),
              _: 1
            })),
    createElementVNode("div", _hoisted_5, [
      createVNode(_component_van_pagination, {
        modelValue: pageNum.value,
        "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((pageNum).value = $event)),
        "total-items": filtered.value.length,
        "items-per-page": pageSize.value,
        "show-page-size": 3,
        "force-ellipses": "",
        onChange: onPageChange
      }, null, 8, ["modelValue", "total-items", "items-per-page"])
    ]),
    createElementVNode("div", _hoisted_6, [
      createVNode(_component_van_button, {
        block: "",
        type: "primary",
        loading: acting.value,
        onClick: openBackfill
      }, {
        default: withCtx(() => [...(_cache[9] || (_cache[9] = [
          createTextVNode("补采当前账期", -1)
        ]))]),
        _: 1
      }, 8, ["loading"])
    ]),
    createVNode(_component_van_popup, {
      show: backfill.visible,
      "onUpdate:show": _cache[4] || (_cache[4] = $event => ((backfill.visible) = $event)),
      position: "bottom",
      round: ""
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_7, [
          _cache[11] || (_cache[11] = createElementVNode("div", { class: "m-popup__title" }, "按账期补采", -1)),
          createVNode(_component_van_field, {
            modelValue: backfill.period,
            "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((backfill.period) = $event)),
            label: "账期",
            placeholder: "如 2026-10"
          }, null, 8, ["modelValue"]),
          _cache[12] || (_cache[12] = createElementVNode("p", { class: "m-popup__tip" }, "补采会重跑该账期的抽取，缺口批次按水位线重新对齐。", -1)),
          createVNode(_component_van_button, {
            block: "",
            type: "primary",
            loading: acting.value,
            onClick: submitBackfill
          }, {
            default: withCtx(() => [...(_cache[10] || (_cache[10] = [
              createTextVNode("确认补采", -1)
            ]))]),
            _: 1
          }, 8, ["loading"])
        ])
      ]),
      _: 1
    }, 8, ["show"]),
    createVNode(_component_van_popup, {
      show: detail.visible,
      "onUpdate:show": _cache[6] || (_cache[6] = $event => ((detail.visible) = $event)),
      position: "bottom",
      round: ""
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_8, [
          _cache[14] || (_cache[14] = createElementVNode("div", { class: "m-popup__title" }, "任务详情", -1)),
          createVNode(_component_van_cell_group, { inset: "" }, {
            default: withCtx(() => [
              createVNode(_component_van_cell, {
                title: "任务名称",
                value: detail.row && detail.row.taskName
              }, null, 8, ["value"]),
              createVNode(_component_van_cell, {
                title: "数据源",
                value: detail.row && detail.row.sourceName
              }, null, 8, ["value"]),
              createVNode(_component_van_cell, {
                title: "采集模式",
                value: detail.row && detail.row.collectMode
              }, null, 8, ["value"]),
              createVNode(_component_van_cell, {
                title: "最近执行",
                value: detail.row && detail.row.lastRunTime
              }, null, 8, ["value"]),
              createVNode(_component_van_cell, {
                title: "状态",
                value: detail.row && detail.row.taskStatus
              }, null, 8, ["value"])
            ]),
            _: 1
          }),
          createVNode(_component_van_button, {
            block: "",
            plain: "",
            type: "primary",
            onClick: _cache[5] || (_cache[5] = $event => (detail.visible = false))
          }, {
            default: withCtx(() => [...(_cache[13] || (_cache[13] = [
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-23d7a56b"]]);

export { Page, Page as default };

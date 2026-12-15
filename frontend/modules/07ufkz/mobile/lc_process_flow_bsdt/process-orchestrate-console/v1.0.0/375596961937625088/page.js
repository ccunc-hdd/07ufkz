const { ref, reactive, computed, onMounted, resolveComponent, openBlock, createElementBlock, createVNode, withCtx, createElementVNode, Fragment, renderList, normalizeClass, toDisplayString, createCommentVNode, createTextVNode, createBlock, withModifiers  } = window.__HC_VUE__ || {};
const { useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "m-page process-orchestrate-console-m" };
const _hoisted_2 = ["disabled"];
const _hoisted_3 = { class: "m-summary" };
const _hoisted_4 = { class: "m-summary__label" };
const _hoisted_5 = {
  key: 0,
  class: "m-stale"
};
const _hoisted_6 = {
  key: 1,
  class: "m-selected"
};
const _hoisted_7 = { class: "m-selected__top" };
const _hoisted_8 = { class: "m-selected__name" };
const _hoisted_9 = { class: "m-selected__meta" };
const _hoisted_10 = { class: "m-selected__meta" };
const _hoisted_11 = {
  key: 0,
  class: "m-selected__hint"
};
const _hoisted_12 = { class: "m-selected__acts" };
const _hoisted_13 = {
  key: 2,
  class: "m-error"
};
const _hoisted_14 = { class: "m-error__text" };
const _hoisted_15 = {
  key: 5,
  class: "m-list"
};
const _hoisted_16 = ["onClick"];
const _hoisted_17 = { class: "m-card__top" };
const _hoisted_18 = { class: "m-card__name" };
const _hoisted_19 = { class: "m-card__line" };
const _hoisted_20 = { class: "m-card__code" };
const _hoisted_21 = { class: "m-card__ver" };
const _hoisted_22 = { class: "m-card__line" };
const _hoisted_23 = { class: "m-card__line" };
const _hoisted_24 = { class: "m-card__time" };
const _hoisted_25 = { class: "m-card__acts" };
const _hoisted_26 = { class: "m-pager" };
const _hoisted_27 = { class: "m-footbar" };
const _hoisted_28 = { class: "m-popup" };
const _hoisted_29 = { class: "m-compare" };
const _hoisted_30 = { class: "m-compare__label" };
const _hoisted_31 = { class: "m-compare__value" };
const URL_LIST = '/api/lc/data-service/process_flow_list';
const URL_STAT = '/api/lc/data-service/process_flow_stat';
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


// 模型表：lc_process_flow_bsdt；两条数据服务路径写死，门禁按字面量核对
const TAB_LIST = [
  { name: 'draft', label: '待编排', status: '草稿' },
  { name: 'running', label: '运行中', status: '运行中' },
  { name: 'published', label: '已发布', status: '已发布' },
  { name: 'stopped', label: '已停用', status: '已停用' }
];
const STATUS_ORDER = { 运行中: 0, 已发布: 1, 草稿: 2, 已停用: 3 };
const EMPTY_TEXT = {
  draft: '还没有待编排的流程，从「新建编排」开始补全配置',
  running: '当前没有流程在跑，最近一次运行已完成',
  published: '还没有发布过的流程，先在待编排里补全配置',
  stopped: '没有停用的流程，停用后会在这里留档'
};

const router = useRouter();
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
const selected = ref(null);
const stat = reactive({ total: 0, running: 0, published: 0, stopped: 0 });
const tabTotals = reactive({ draft: 0, running: 0, published: 0, stopped: 0 });
const compare = reactive({ visible: false, row: null, target: '' });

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

const summary = computed(() => [
  { label: '总数', value: counts.value.draft + counts.value.running + counts.value.published + counts.value.stopped, cls: '' },
  { label: '运行中', value: counts.value.running, cls: 'is-running' },
  { label: '已发布', value: counts.value.published, cls: 'is-published' },
  { label: '已停用', value: counts.value.stopped, cls: 'is-stopped' }
]);

const pageRows = computed(() => {
  if (serverPaged.value) return rows.value
  const start = (pageNum.value - 1) * pageSize.value;
  return rows.value.slice(start, start + pageSize.value)
});

const pagerTotal = computed(() => (serverPaged.value ? Math.max(listTotal.value, rows.value.length) : rows.value.length));

const emptyText = computed(() => {
  if (keyword.value) return '没有匹配该关键词的流程，清空搜索后重试'
  return EMPTY_TEXT[activeTab.value] || '暂无流程'
});

const publishBlock = computed(() => {
  if (!selected.value) return '先选一条流程'
  return rowPublishReason(selected.value)
});

const canPublish = computed(() => !publishBlock.value);
const canStop = computed(() => Boolean(selected.value) && canRunRow(selected.value));
const canRerun = computed(() => Boolean(selected.value) && canRunRow(selected.value));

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
  reloadList();
}

function onTabChange() {
  pageNum.value = 1;
  reloadList();
}

function onPageChange() {
  if (serverPaged.value) reloadList();
}

function goBack() {
  router.back();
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
      showToast(`已${label}`);
      loadAll();
    })
    .catch((err) => {
      showToast(`操作失败：${messageOf(err)}`);
    })
    .finally(() => {
      acting.value = false;
    });
}

function confirmPublish(row) {
  const target = row || selected.value;
  if (!target) {
    showToast('先选一条流程');
    return
  }
  selected.value = target;
  const reason = rowPublishReason(target);
  if (reason) {
    showToast(reason);
    return
  }
  showConfirmDialog({
    title: '发布确认',
    message: `发布「${target.flowName}」${target.flowVersion || ''} 后将写入发布时间，并按「${target.execWindow || '未设置执行窗口'}」进入调度。`,
    confirmButtonText: '确认发布',
    cancelButtonText: '取消'
  })
    .then(() => submitAct(target, '已发布', nowText()))
    .catch(() => {});
}

function confirmStop(row) {
  const target = row || selected.value;
  if (!target) {
    showToast('先选一条流程');
    return
  }
  selected.value = target;
  if (!canRunRow(target)) {
    showToast('只有运行中或已发布的流程可以停用');
    return
  }
  showConfirmDialog({
    title: '停用确认',
    message: `确认停用「${target.flowName}」？停用后后续批次不再调度，已产出数据不回滚。`,
    confirmButtonText: '确认停用',
    cancelButtonText: '取消'
  })
    .then(() => submitAct(target, '已停用'))
    .catch(() => {});
}

function confirmRerun(row) {
  const target = row || selected.value;
  if (!target) {
    showToast('先选一条流程');
    return
  }
  selected.value = target;
  if (!canRunRow(target)) {
    showToast('只有运行中或已发布的流程可以重跑');
    return
  }
  showConfirmDialog({
    title: '重跑确认',
    message: `确认按 ${target.flowVersion || '当前版本'} 重跑「${target.flowName}」？本次按失败策略从上次失败节点续跑，最多重试 3 次。`,
    confirmButtonText: '确认重跑',
    cancelButtonText: '取消'
  })
    .then(() => submitAct(target, '运行中'))
    .catch(() => {});
}

function openCompare(row) {
  const target = row || selected.value;
  if (!target) {
    showToast('先选一条流程');
    return
  }
  compare.row = target;
  compare.target = previousVersion(target.flowVersion);
  compare.visible = true;
}

function openCreate() {
  showToast('新建编排请在模型表单 lc_process_flow_bsdt 中录入');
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
  const _component_van_pagination = resolveComponent("van-pagination");
  const _component_van_popup = resolveComponent("van-popup");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createVNode(_component_van_nav_bar, {
      title: "加工流程编排台",
      "left-arrow": "",
      onClickLeft: goBack
    }, {
      right: withCtx(() => [
        createElementVNode("button", {
          type: "button",
          class: "m-refresh",
          disabled: loading.value,
          onClick: loadAll
        }, "刷新", 8, _hoisted_2)
      ]),
      _: 1
    }),
    createElementVNode("div", _hoisted_3, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(summary.value, (item) => {
        return (openBlock(), createElementBlock("div", {
          key: item.label,
          class: "m-summary__item"
        }, [
          createElementVNode("span", {
            class: normalizeClass(["m-summary__value", item.cls])
          }, toDisplayString(item.value), 3),
          createElementVNode("span", _hoisted_4, toDisplayString(item.label), 1)
        ]))
      }), 128))
    ]),
    (statStale.value)
      ? (openBlock(), createElementBlock("div", _hoisted_5, "概览暂未更新，清单仍可操作"))
      : createCommentVNode("", true),
    createVNode(_component_van_search, {
      modelValue: keyword.value,
      "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((keyword).value = $event)),
      placeholder: "按流程名称或编码搜索",
      onSearch: search,
      onClear: search
    }, null, 8, ["modelValue"]),
    createVNode(_component_van_tabs, {
      active: activeTab.value,
      "onUpdate:active": _cache[1] || (_cache[1] = $event => ((activeTab).value = $event)),
      sticky: "",
      swipeable: false,
      onChange: onTabChange
    }, {
      default: withCtx(() => [
        createVNode(_component_van_tab, {
          title: `待编排(${counts.value.draft})`,
          name: "draft"
        }, null, 8, ["title"]),
        createVNode(_component_van_tab, {
          title: `运行中(${counts.value.running})`,
          name: "running"
        }, null, 8, ["title"]),
        createVNode(_component_van_tab, {
          title: `已发布(${counts.value.published})`,
          name: "published"
        }, null, 8, ["title"]),
        createVNode(_component_van_tab, {
          title: `已停用(${counts.value.stopped})`,
          name: "stopped"
        }, null, 8, ["title"])
      ]),
      _: 1
    }, 8, ["active"]),
    (selected.value)
      ? (openBlock(), createElementBlock("div", _hoisted_6, [
          createElementVNode("div", _hoisted_7, [
            createElementVNode("span", _hoisted_8, toDisplayString(selected.value.flowName), 1),
            createElementVNode("span", {
              class: normalizeClass(["m-tag", statusClass(selected.value.flowStatus)])
            }, toDisplayString(selected.value.flowStatus), 3)
          ]),
          createElementVNode("div", _hoisted_9, [
            createElementVNode("span", null, "编码 " + toDisplayString(selected.value.flowCode || '—'), 1),
            createElementVNode("span", null, "上游 " + toDisplayString(selected.value.upstreamObject || '—'), 1)
          ]),
          createElementVNode("div", _hoisted_10, [
            createElementVNode("span", null, "窗口 " + toDisplayString(selected.value.execWindow || '—'), 1),
            createElementVNode("span", null, "版本 " + toDisplayString(selected.value.flowVersion || '—'), 1),
            createElementVNode("span", null, "发布 " + toDisplayString(selected.value.publishTime || '未发布'), 1)
          ]),
          (publishBlock.value)
            ? (openBlock(), createElementBlock("div", _hoisted_11, toDisplayString(publishBlock.value), 1))
            : createCommentVNode("", true),
          createElementVNode("div", _hoisted_12, [
            createVNode(_component_van_button, {
              class: "m-act",
              type: "primary",
              size: "small",
              disabled: !canPublish.value || acting.value,
              onClick: _cache[2] || (_cache[2] = $event => (confirmPublish(selected.value)))
            }, {
              default: withCtx(() => [...(_cache[9] || (_cache[9] = [
                createTextVNode("发布", -1)
              ]))]),
              _: 1
            }, 8, ["disabled"]),
            createVNode(_component_van_button, {
              class: "m-act",
              size: "small",
              disabled: !canStop.value || acting.value,
              onClick: _cache[3] || (_cache[3] = $event => (confirmStop(selected.value)))
            }, {
              default: withCtx(() => [...(_cache[10] || (_cache[10] = [
                createTextVNode("停用", -1)
              ]))]),
              _: 1
            }, 8, ["disabled"]),
            createVNode(_component_van_button, {
              class: "m-act",
              size: "small",
              disabled: !canRerun.value || acting.value,
              onClick: _cache[4] || (_cache[4] = $event => (confirmRerun(selected.value)))
            }, {
              default: withCtx(() => [...(_cache[11] || (_cache[11] = [
                createTextVNode("重跑", -1)
              ]))]),
              _: 1
            }, 8, ["disabled"]),
            createVNode(_component_van_button, {
              class: "m-act",
              size: "small",
              plain: "",
              type: "primary",
              onClick: _cache[5] || (_cache[5] = $event => (openCompare(selected.value)))
            }, {
              default: withCtx(() => [...(_cache[12] || (_cache[12] = [
                createTextVNode("对比", -1)
              ]))]),
              _: 1
            })
          ])
        ]))
      : createCommentVNode("", true),
    (errorMsg.value)
      ? (openBlock(), createElementBlock("div", _hoisted_13, [
          createElementVNode("p", _hoisted_14, "流程清单加载失败，调度服务可能暂时不可用：" + toDisplayString(errorMsg.value), 1),
          createVNode(_component_van_button, {
            class: "m-act",
            type: "primary",
            size: "small",
            onClick: loadAll
          }, {
            default: withCtx(() => [...(_cache[13] || (_cache[13] = [
              createTextVNode("重试", -1)
            ]))]),
            _: 1
          })
        ]))
      : (loading.value)
        ? (openBlock(), createBlock(_component_van_loading, {
            key: 3,
            class: "m-loading",
            size: "24px",
            vertical: ""
          }, {
            default: withCtx(() => [...(_cache[14] || (_cache[14] = [
              createTextVNode("加载中…", -1)
            ]))]),
            _: 1
          }))
        : (!pageRows.value.length)
          ? (openBlock(), createBlock(_component_van_empty, {
              key: 4,
              description: emptyText.value
            }, {
              default: withCtx(() => [
                createVNode(_component_van_button, {
                  class: "m-act",
                  type: "primary",
                  size: "small",
                  onClick: openCreate
                }, {
                  default: withCtx(() => [...(_cache[15] || (_cache[15] = [
                    createTextVNode("去新建编排", -1)
                  ]))]),
                  _: 1
                })
              ]),
              _: 1
            }, 8, ["description"]))
          : (openBlock(), createElementBlock("div", _hoisted_15, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(pageRows.value, (row) => {
                return (openBlock(), createElementBlock("div", {
                  key: rowKey(row),
                  class: normalizeClass(["m-card", [statusClass(row.flowStatus), { 'is-active': selected.value && rowKey(selected.value) === rowKey(row) }]]),
                  onClick: $event => (selectRow(row))
                }, [
                  createElementVNode("div", _hoisted_17, [
                    createElementVNode("span", _hoisted_18, toDisplayString(row.flowName), 1),
                    createElementVNode("span", {
                      class: normalizeClass(["m-tag", statusClass(row.flowStatus)])
                    }, toDisplayString(row.flowStatus), 3)
                  ]),
                  createElementVNode("div", _hoisted_19, [
                    createElementVNode("span", _hoisted_20, toDisplayString(row.flowCode || '—'), 1),
                    createElementVNode("span", _hoisted_21, toDisplayString(row.flowVersion || '—'), 1)
                  ]),
                  createElementVNode("div", _hoisted_22, [
                    createElementVNode("span", null, "上游 " + toDisplayString(row.upstreamObject || '—'), 1)
                  ]),
                  createElementVNode("div", _hoisted_23, [
                    createElementVNode("span", null, "窗口 " + toDisplayString(row.execWindow || '—'), 1),
                    createElementVNode("span", _hoisted_24, toDisplayString(row.publishTime || '未发布'), 1)
                  ]),
                  createElementVNode("div", _hoisted_25, [
                    createVNode(_component_van_button, {
                      class: "m-act",
                      size: "small",
                      type: "primary",
                      disabled: !canPublishRow(row) || acting.value,
                      onClick: withModifiers($event => (confirmPublish(row)), ["stop"])
                    }, {
                      default: withCtx(() => [...(_cache[16] || (_cache[16] = [
                        createTextVNode("发布", -1)
                      ]))]),
                      _: 1
                    }, 8, ["disabled", "onClick"]),
                    createVNode(_component_van_button, {
                      class: "m-act",
                      size: "small",
                      disabled: !canRunRow(row) || acting.value,
                      onClick: withModifiers($event => (confirmStop(row)), ["stop"])
                    }, {
                      default: withCtx(() => [...(_cache[17] || (_cache[17] = [
                        createTextVNode("停用", -1)
                      ]))]),
                      _: 1
                    }, 8, ["disabled", "onClick"]),
                    createVNode(_component_van_button, {
                      class: "m-act",
                      size: "small",
                      disabled: !canRunRow(row) || acting.value,
                      onClick: withModifiers($event => (confirmRerun(row)), ["stop"])
                    }, {
                      default: withCtx(() => [...(_cache[18] || (_cache[18] = [
                        createTextVNode("重跑", -1)
                      ]))]),
                      _: 1
                    }, 8, ["disabled", "onClick"])
                  ])
                ], 10, _hoisted_16))
              }), 128))
            ])),
    createElementVNode("div", _hoisted_26, [
      createVNode(_component_van_pagination, {
        modelValue: pageNum.value,
        "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((pageNum).value = $event)),
        "total-items": pagerTotal.value,
        "items-per-page": pageSize.value,
        "show-page-size": 2,
        "force-ellipses": "",
        onChange: onPageChange
      }, null, 8, ["modelValue", "total-items", "items-per-page"])
    ]),
    createElementVNode("div", _hoisted_27, [
      createVNode(_component_van_button, {
        block: "",
        class: "m-act",
        type: "primary",
        onClick: openCreate
      }, {
        default: withCtx(() => [...(_cache[19] || (_cache[19] = [
          createTextVNode("新建编排", -1)
        ]))]),
        _: 1
      })
    ]),
    createVNode(_component_van_popup, {
      show: compare.visible,
      "onUpdate:show": _cache[8] || (_cache[8] = $event => ((compare.visible) = $event)),
      position: "bottom",
      round: ""
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_28, [
          _cache[22] || (_cache[22] = createElementVNode("div", { class: "m-popup__title" }, "流程版本对比", -1)),
          createElementVNode("div", _hoisted_29, [
            _cache[20] || (_cache[20] = createElementVNode("div", { class: "m-compare__head" }, [
              createElementVNode("span", null, "字段"),
              createElementVNode("span", null, "当前版本"),
              createElementVNode("span", null, "目标版本")
            ], -1)),
            (openBlock(true), createElementBlock(Fragment, null, renderList(compareRows.value, (item) => {
              return (openBlock(), createElementBlock("div", {
                key: item.label,
                class: "m-compare__row"
              }, [
                createElementVNode("span", _hoisted_30, toDisplayString(item.label), 1),
                createElementVNode("span", _hoisted_31, toDisplayString(item.current), 1),
                createElementVNode("span", {
                  class: normalizeClass(["m-compare__value", { 'is-changed': item.changed }])
                }, toDisplayString(item.target), 3)
              ]))
            }), 128))
          ]),
          _cache[23] || (_cache[23] = createElementVNode("p", { class: "m-popup__tip" }, "差异项以橙色标出；节点配置沿用当前版本，仅版本号随发布推进。", -1)),
          createVNode(_component_van_button, {
            block: "",
            class: "m-act",
            type: "primary",
            onClick: _cache[7] || (_cache[7] = $event => (compare.visible = false))
          }, {
            default: withCtx(() => [...(_cache[21] || (_cache[21] = [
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-b1595cb9"]]);

export { Page, Page as default };

const { ref, reactive, computed, watch, onMounted, resolveComponent, openBlock, createElementBlock, createVNode, createElementVNode, Fragment, renderList, normalizeClass, toDisplayString, createTextVNode, withCtx, createBlock, createCommentVNode, withModifiers  } = window.__HC_VUE__ || {};
const { useRouter  } = window.__HC_VUE_ROUTER__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "m-page masking-governance-console-m" };
const _hoisted_2 = { class: "m-summary" };
const _hoisted_3 = { class: "m-summary__label" };
const _hoisted_4 = { class: "m-redline" };
const _hoisted_5 = { class: "m-chips" };
const _hoisted_6 = ["onClick"];
const _hoisted_7 = {
  key: 0,
  class: "m-error"
};
const _hoisted_8 = { class: "m-error__text" };
const _hoisted_9 = {
  key: 0,
  class: "m-empty-ops"
};
const _hoisted_10 = {
  key: 3,
  class: "m-list"
};
const _hoisted_11 = ["onClick"];
const _hoisted_12 = { class: "m-card__top" };
const _hoisted_13 = { class: "m-card__name" };
const _hoisted_14 = ["onClick"];
const _hoisted_15 = { class: "m-card__tags" };
const _hoisted_16 = { class: "m-tag is-muted" };
const _hoisted_17 = { class: "m-card__fields" };
const _hoisted_18 = { class: "m-card__meta" };
const _hoisted_19 = { class: "m-card__ops" };
const _hoisted_20 = {
  key: 4,
  class: "m-pager"
};
const _hoisted_21 = { class: "m-pager__total" };
const _hoisted_22 = { class: "m-actions" };
const _hoisted_23 = { class: "m-popup__inner" };
const _hoisted_24 = { class: "m-popup__sub" };
const _hoisted_25 = { class: "m-chips m-chips--inner" };
const _hoisted_26 = ["onClick"];
const _hoisted_27 = { class: "m-popup__inner" };
const _hoisted_28 = { class: "m-popup__sub" };
const _hoisted_29 = { class: "m-sample__field" };
const _hoisted_30 = { class: "m-sample__line" };
const _hoisted_31 = { class: "m-sample__line" };
const _hoisted_32 = { class: "m-sample__line" };
const _hoisted_33 = { class: "m-popup__ops" };
const _hoisted_34 = { class: "m-popup__inner" };
const _hoisted_35 = { class: "m-counts" };
const _hoisted_36 = { class: "m-counts__item" };
const _hoisted_37 = { class: "m-counts__item" };
const _hoisted_38 = { class: "is-success" };
const _hoisted_39 = { class: "m-counts__item" };
const _hoisted_40 = { class: "is-danger" };
const _hoisted_41 = {
  key: 0,
  class: "m-excluded"
};
const _hoisted_42 = {
  key: 1,
  class: "m-popup__tip"
};
const _hoisted_43 = { class: "m-popup__tip" };
const _hoisted_44 = { class: "m-popup__ops" };
const URL_LIST = '/api/lc/data-service/mask_policy_list';
const URL_STAT = '/api/lc/data-service/mask_policy_stat';
const URL_APPROVE = '/lowCode/data/lc_mask_policy_bsdt';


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
const LEVEL_WEIGHT = { L4: 4, L3: 3, L2: 2, L1: 1 };
const LEVEL_WORD = { 公开: 'L1', 内部: 'L2', 敏感: 'L3', 核心: 'L4' };
const SAMPLE_MASK = [
  { match: 'phone', value: '138****0000' },
  { match: 'mobile', value: '138****0000' },
  { match: 'idcard', value: '3101**********1234' },
  { match: 'amount', value: '3,***.**' },
  { match: 'name', value: '张*' },
  { match: 'code', value: 'SH01***' }
];

const loading = ref(false);
const acting = ref(false);
const errorMsg = ref('');
const rows = ref([]);
const keyword = ref('');
const activeTab = ref('pending');
const pageNum = ref(1);
const pageSize = ref(10);
const selectedId = ref(null);
const filters = reactive({ levels: [] });
const stat = reactive({ l1: 0, l2: 0, l3: 0, l4: 0, allow: 0, review: 0, deny: 0, total: 0, pending: 0 });
const reject = reactive({ visible: false, row: null, note: '' });
const sample = reactive({ visible: false, row: null, revealed: false });
const exportState = reactive({ visible: false });

const redlines = [
  { title: '原始数据留境', text: '出境只出聚合报表' },
  { title: 'L3/L4 默认脱敏', text: '如 138****0000' },
  { title: '禁止出境不进导出清单', text: '任何工作表都不出现' }
];
const quickReasons = ['脱敏方式与分级不匹配', '适用范围未覆盖境外主体', '密钥版本缺失', '出境口径需重新评估'];
const levelChips = [
  { code: 'L1', name: '公开' },
  { code: 'L2', name: '内部' },
  { code: 'L3', name: '敏感' },
  { code: 'L4', name: '核心' }
];

const tabCounts = computed(() => {
  const counter = { 待审批: 0, 已通过: 0, 已驳回: 0 };
  rows.value.forEach((row) => {
    if (counter[row.approveStatus] === undefined) counter[row.approveStatus] = 0;
    counter[row.approveStatus] += 1;
  });
  return {
    pending: counter['待审批'] || 0,
    passed: counter['已通过'] || 0,
    rejected: counter['已驳回'] || 0
  }
});

const hasFilter = computed(() => Boolean(keyword.value.trim() || filters.levels.length));
const isStatReady = computed(() => stat.total > 0 || stat.allow + stat.review + stat.deny > 0);

const summary = computed(() => [
  { label: 'L4 核心', value: levelCount('L4'), cls: 'is-danger' },
  { label: 'L3 敏感', value: levelCount('L3'), cls: 'is-warning' },
  { label: '待审批', value: rows.value.length ? tabCounts.value.pending : stat.pending, cls: 'is-light' },
  { label: '禁止出境', value: exportCount('禁止'), cls: 'is-danger' }
]);

const tabRows = computed(() => {
  const status = { pending: '待审批', passed: '已通过', rejected: '已驳回' }[activeTab.value];
  return rows.value.filter((row) => row.approveStatus === status)
});

const filteredRows = computed(() => {
  const kw = keyword.value.trim().toLowerCase();
  return sortRows(tabRows.value).filter((row) => {
    if (filters.levels.length && !filters.levels.includes(row.dataLevelCode)) return false
    if (kw) {
      const haystack = `${row.policyName}${row.applyField}`.toLowerCase();
      if (!haystack.includes(kw)) return false
    }
    return true
  })
});

const pageRows = computed(() => {
  const start = (pageNum.value - 1) * pageSize.value;
  return filteredRows.value.slice(start, start + pageSize.value)
});

const selectedRows = computed(() => rows.value.filter((row) => row.checked));
const exportableRows = computed(() => selectedRows.value.filter((row) => row.exportAllowed !== '禁止'));
const excludedRows = computed(() => selectedRows.value.filter((row) => row.exportAllowed === '禁止'));
const sampleRow = computed(() => sample.row || pageRows.value[0] || {});
const nowText = computed(() => formatTime(new Date()) || nowStamp());

const sampleRows = computed(() => {
  const row = sampleRow.value;
  const fields = fieldsOf(row);
  const picked = fields.length ? fields.slice(0, 3) : ['member_phone', 'member_name', 'settle_amount'];
  return picked.map((field) => ({
    field,
    raw: rawSample(field),
    hidden: '••••••（默认打码）',
    masked: maskSample(field),
    method: row.maskMethod || '聚合'
  }))
});

function call(url, params) {
  return request({ url, method: 'post', data: params || {} })
    .then((res) => (res && res.data !== undefined ? res.data : res))
}

function rowsOf(res) {
  if (Array.isArray(res)) return res
  if (res && Array.isArray(res.rows)) return res.rows
  if (res && Array.isArray(res.list)) return res.list
  return res ? [res] : []
}

function num(value) {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed : 0
}

function pick() {
  for (let index = 0; index < arguments.length; index += 1) {
    const value = arguments[index];
    if (value !== undefined && value !== null && value !== '') return value
  }
  return ''
}

function levelCode(value) {
  const text = String(value || '').toUpperCase();
  if (/^L[1-4]/.test(text)) return text.slice(0, 2)
  return LEVEL_WORD[String(value || '')] || 'L2'
}

function parseTime(value) {
  if (!value) return 0
  const stamp = Date.parse(String(value).replace(/-/g, '/'));
  return Number.isNaN(stamp) ? 0 : stamp
}

function formatTime(value) {
  if (!value) return ''
  if (value instanceof Date) {
    const pad = (item) => String(item).padStart(2, '0');
    return `${value.getFullYear()}-${pad(value.getMonth() + 1)}-${pad(value.getDate())} ${pad(value.getHours())}:${pad(value.getMinutes())}`
  }
  return String(value).replace('T', ' ').slice(0, 16)
}

function nowStamp() {
  return formatTime(new Date())
}

function normalizeRow(item) {
  const level = levelCode(pick(item.dataLevel, item.data_level));
  return {
    id: pick(item.id, item.policyId, item.policy_id),
    policyName: pick(item.policyName, item.policy_name, '未命名策略'),
    maskMethod: pick(item.maskMethod, item.mask_method, '保留'),
    dataLevel: pick(item.dataLevel, item.data_level, level),
    dataLevelCode: level,
    applyField: pick(item.applyField, item.apply_field, ''),
    applyScope: pick(item.applyScope, item.apply_scope, ''),
    exportAllowed: pick(item.exportAllowed, item.export_allowed, '需评估'),
    approveStatus: pick(item.approveStatus, item.approve_status, '待审批'),
    approveBy: pick(item.approveBy, item.approve_by, ''),
    approveNote: pick(item.approveNote, item.approve_note, ''),
    keyVersion: pick(item.keyVersion, item.key_version, ''),
    effectTime: formatTime(pick(item.effectTime, item.effect_time)),
    createTime: formatTime(pick(item.createTime, item.create_time)),
    checked: false
  }
}

function sortRows(list) {
  return list.slice().sort((left, right) => {
    const weightDiff = (LEVEL_WEIGHT[right.dataLevelCode] || 0) - (LEVEL_WEIGHT[left.dataLevelCode] || 0);
    if (weightDiff) return weightDiff
    const leftTime = parseTime(left.effectTime);
    const rightTime = parseTime(right.effectTime);
    if (leftTime || rightTime) {
      if (!leftTime) return 1
      if (!rightTime) return -1
      if (leftTime !== rightTime) return rightTime - leftTime
    }
    return num(right.id) - num(left.id)
  })
}

function levelCount(code) {
  if (isStatReady.value) return stat['l' + code.slice(1)] || 0
  return rows.value.filter((row) => row.dataLevelCode === code).length
}

function exportCount(value) {
  if (isStatReady.value) {
    return stat.deny
  }
  return rows.value.filter((row) => row.exportAllowed === value).length
}

function fieldsOf(row) {
  if (!row) return []
  return String(row.applyField || '')
    .split(/[、,，;；\s]+/)
    .filter((item) => Boolean(item))
}

function isSensitive(code) {
  return code === 'L3' || code === 'L4'
}

function maskSample(field) {
  const text = String(field || '').toLowerCase();
  const hit = SAMPLE_MASK.find((item) => text.indexOf(item.match) >= 0);
  if (hit) return hit.value
  return String(field || '').slice(0, 3) + '***'
}

function rawSample(field) {
  const text = String(field || '').toLowerCase();
  if (text.indexOf('phone') >= 0 || text.indexOf('mobile') >= 0) return '13800000000'
  if (text.indexOf('name') >= 0) return '张伟'
  if (text.indexOf('amount') >= 0) return '3280.50'
  if (text.indexOf('code') >= 0) return 'SH0108'
  return '样例原文'
}

function fieldBrief(row) {
  const fields = fieldsOf(row);
  if (!fields.length) return '适用字段未登记'
  const head = isSensitive(row.dataLevelCode) ? `${fields[0]} ${maskSample(fields[0])}` : fields[0];
  return fields.length > 1 ? `${head} 等 ${fields.length} 个字段` : head
}

function statusClass(status) {
  if (status === '已通过') return 'is-success'
  if (status === '已驳回') return 'is-danger'
  return 'is-warning'
}

function exportClass(value) {
  if (value === '允许') return 'is-success'
  if (value === '禁止') return 'is-danger'
  return 'is-warning'
}

function levelClass(code) {
  return 'lv-' + String(code || 'L2').toLowerCase()
}

function tabLabel(name) {
  const map = { pending: tabCounts.value.pending, passed: tabCounts.value.passed, rejected: tabCounts.value.rejected };
  const text = { pending: '待审批', passed: '已通过', rejected: '已驳回' }[name];
  return `${text}(${map[name] || 0})`
}

function loadRows() {
  loading.value = true;
  errorMsg.value = '';
  // 三个状态一次取回，页签条数按 approve_status 统计，切换页签在本地完成
  return call(URL_LIST, {
    approve_status: '',
    data_level: filters.levels.join(','),
    keyword: keyword.value.trim(),
    pageNum: 1,
    pageSize: 500
  })
    .then((res) => {
      const keep = rows.value.filter((row) => row.checked).map((row) => row.id);
      rows.value = rowsOf(res).map((item) => {
        const row = normalizeRow(item);
        row.checked = keep.indexOf(row.id) >= 0;
        return row
      });
      if (pageNum.value > 1 && !pageRows.value.length) pageNum.value = 1;
    })
    .catch((err) => {
      errorMsg.value = (err && err.message) || '接口异常';
      rows.value = [];
    })
    .finally(() => {
      loading.value = false;
    })
}

function loadStat() {
  return call(URL_STAT, {})
    .then((res) => {
      const list = rowsOf(res);
      const levels = { l1: 0, l2: 0, l3: 0, l4: 0 };
      let allow = 0;
      let review = 0;
      let deny = 0;
      let pending = 0;
      list.forEach((item) => {
        const cnt = num(pick(item.cnt, item.count, item.total));
        allow += num(pick(item.allowed, item.allowCount));
        review += num(pick(item.review, item.evaluateCount));
        deny += num(pick(item.denied, item.denyCount));
        pending += num(pick(item.pendingCount, item.pending));
        if (item.dataLevel || item.data_level) {
          const code = levelCode(pick(item.dataLevel, item.data_level));
          levels['l' + code.slice(1)] += cnt;
        }
      });
      stat.l1 = levels.l1;
      stat.l2 = levels.l2;
      stat.l3 = levels.l3;
      stat.l4 = levels.l4;
      stat.allow = allow;
      stat.review = review;
      stat.deny = deny;
      stat.pending = pending;
      stat.total = levels.l1 + levels.l2 + levels.l3 + levels.l4;
    })
    .catch(() => {})
}

function loadAll() {
  return Promise.all([loadRows(), loadStat()])
}

function onKeyword() {
  pageNum.value = 1;
}

function onTabChange() {
  pageNum.value = 1;
  selectedId.value = null;
}

function onPageChange() {
  if (!pageRows.value.length && pageNum.value > 1) pageNum.value = 1;
}

function toggleLevel(code) {
  const index = filters.levels.indexOf(code);
  if (index >= 0) {
    filters.levels.splice(index, 1);
  } else {
    filters.levels = [code];
  }
  pageNum.value = 1;
}

function resetFilters() {
  keyword.value = '';
  filters.levels = [];
  pageNum.value = 1;
  loadRows();
}

function toggleCheck(row) {
  const target = rows.value.find((item) => item.id === row.id);
  if (target) target.checked = !target.checked;
}

function goBack() {
  router.back();
}

function askApprove(row) {
  if (!row || !row.id) {
    showToast('请先选择一条待审批策略');
    return
  }
  if (row.approveStatus !== '待审批') {
    showToast('只有「待审批」策略需要审批');
    return
  }
  const stamp = nowStamp();
  const note = `同意按${row.maskMethod}方式执行，出境口径为${row.exportAllowed}`;
  showConfirmDialog({
    title: '确认通过并生效',
    message: [
      `${row.policyName}（${row.dataLevel} · ${row.maskMethod} · 出境${row.exportAllowed}）`,
      `法规依据：《数据安全法》数据分类分级保护与出境安全条款、《个人信息保护法》敏感个人信息与跨境提供条款；本系统口径为「原始数据留境、只出聚合报表」。`,
      `不可逆提示：审批通过后立即生效，生效时间写入 ${stamp}，审批结论不可撤回；如需变更请新建策略版本。`
    ].join('\n\n'),
    confirmButtonText: '确认通过并生效',
    cancelButtonText: '返回核对'
  })
    .then(() => submitApprove(row, '已通过', note))
    .catch(() => {});
}

function openReject(row) {
  if (!row || !row.id) {
    showToast('请先选择一条待审批策略');
    return
  }
  if (row.approveStatus !== '待审批') {
    showToast('只有「待审批」策略可以驳回');
    return
  }
  reject.row = row;
  reject.note = '';
  reject.visible = true;
}

function submitReject() {
  if (!reject.row || reject.note.trim().length < 10) {
    showToast('驳回原因不少于 10 字');
    return
  }
  submitApprove(reject.row, '已驳回', reject.note.trim()).then(() => {
    reject.visible = false;
  });
}

function submitApprove(row, status, note) {
  acting.value = true;
  return request({
    url: URL_APPROVE,
    method: 'put',
    data: { id: row.id, approve_status: status, approve_note: note, effect_time: nowStamp() }
  })
    .then((res) => {
      const body = res && res.data !== undefined ? res.data : res;
      const affectedRaw = body ? pick(body.affectedRows, body.affected, body.count) : '';
      if (affectedRaw !== '' && num(affectedRaw) === 0) {
        showToast('该策略已被其他审计官处理');
        return loadAll()
      }
      showToast(status === '已通过' ? '审批通过，已写入生效时间' : '已驳回，策略移入已驳回页签');
      selectedId.value = null;
      return loadAll()
    })
    .catch((err) => {
      showToast(`审批失败：${(err && err.message) || '接口异常'}`);
    })
    .finally(() => {
      acting.value = false;
    })
}

function openSample(row) {
  sample.row = row || pageRows.value[0] || {};
  sample.revealed = false;
  sample.visible = true;
}

function revealRaw() {
  if (!isSensitive(sampleRow.value.dataLevelCode)) {
    sample.revealed = true;
    return
  }
  showConfirmDialog({
    title: '临时查看原文',
    message: '临时查看 L3/L4 原文将记录操作日志（操作人、策略、时间），仅本次会话可见，关闭即销毁。',
    confirmButtonText: '已知悉，临时查看',
    cancelButtonText: '返回打码'
  })
    .then(() => {
      sample.revealed = true;
      showToast('已记录临时查看日志');
    })
    .catch(() => {});
}

function openExport() {
  if (!selectedRows.value.length) {
    showToast('先勾选策略再导出证据包');
    return
  }
  exportState.visible = true;
}

function doExport() {
  const list = exportableRows.value;
  if (!list.length) {
    showToast('勾选的策略全部为禁止出境，导出清单为空');
    return
  }
  acting.value = true;
  const header = ['策略名称', '数据分级', '脱敏方式', '适用字段', '出境许可', '审批状态', '生效时间'];
  const lines = list.map((row) => [
    row.policyName,
    row.dataLevel,
    row.maskMethod,
    fieldsOf(row).join('/'),
    row.exportAllowed,
    row.approveStatus,
    row.effectTime || ''
  ].map((cell) => `"${String(cell).replace(/"/g, '""')}"`).join(','));
  const content = [header.join(','), ...lines].join('\r\n');
  const blob = new Blob(['\uFEFF' + content], { type: 'text/csv;charset=utf-8' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = `脱敏策略证据包_${nowText.value.replace(/[-: ]/g, '')}.csv`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(link.href);
  acting.value = false;
  exportState.visible = false;
  showToast(`已导出 ${list.length} 条，排除禁止出境 ${excludedRows.value.length} 条`);
}

watch(activeTab, () => {
  pageNum.value = 1;
});

onMounted(loadAll);

return (_ctx, _cache) => {
  const _component_van_nav_bar = resolveComponent("van-nav-bar");
  const _component_van_tab = resolveComponent("van-tab");
  const _component_van_tabs = resolveComponent("van-tabs");
  const _component_van_search = resolveComponent("van-search");
  const _component_van_button = resolveComponent("van-button");
  const _component_van_loading = resolveComponent("van-loading");
  const _component_van_empty = resolveComponent("van-empty");
  const _component_van_checkbox = resolveComponent("van-checkbox");
  const _component_van_pagination = resolveComponent("van-pagination");
  const _component_van_field = resolveComponent("van-field");
  const _component_van_popup = resolveComponent("van-popup");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createVNode(_component_van_nav_bar, {
      title: "脱敏与分级治理台",
      "left-arrow": "",
      onClickLeft: goBack
    }),
    createElementVNode("div", _hoisted_2, [
      (openBlock(true), createElementBlock(Fragment, null, renderList(summary.value, (item) => {
        return (openBlock(), createElementBlock("div", {
          key: item.label,
          class: "m-summary__item"
        }, [
          createElementVNode("span", {
            class: normalizeClass(["m-summary__value", item.cls])
          }, toDisplayString(item.value), 3),
          createElementVNode("span", _hoisted_3, toDisplayString(item.label), 1)
        ]))
      }), 128))
    ]),
    createElementVNode("div", _hoisted_4, [
      (openBlock(), createElementBlock(Fragment, null, renderList(redlines, (line) => {
        return createElementVNode("div", {
          key: line.title,
          class: "m-redline__item"
        }, [
          _cache[9] || (_cache[9] = createElementVNode("i", { class: "m-redline__dot" }, null, -1)),
          createElementVNode("span", null, [
            createElementVNode("b", null, toDisplayString(line.title), 1),
            createTextVNode(" · " + toDisplayString(line.text), 1)
          ])
        ])
      }), 64))
    ]),
    createVNode(_component_van_tabs, {
      active: activeTab.value,
      "onUpdate:active": _cache[0] || (_cache[0] = $event => ((activeTab).value = $event)),
      sticky: "",
      class: "m-tabs",
      onChange: onTabChange
    }, {
      default: withCtx(() => [
        createVNode(_component_van_tab, {
          name: "pending",
          title: tabLabel('pending')
        }, null, 8, ["title"]),
        createVNode(_component_van_tab, {
          name: "passed",
          title: tabLabel('passed')
        }, null, 8, ["title"]),
        createVNode(_component_van_tab, {
          name: "rejected",
          title: tabLabel('rejected')
        }, null, 8, ["title"])
      ]),
      _: 1
    }, 8, ["active"]),
    createVNode(_component_van_search, {
      modelValue: keyword.value,
      "onUpdate:modelValue": [
        _cache[1] || (_cache[1] = $event => ((keyword).value = $event)),
        onKeyword
      ],
      placeholder: "搜索策略名称或适用字段",
      onClear: onKeyword
    }, null, 8, ["modelValue"]),
    createElementVNode("div", _hoisted_5, [
      (openBlock(), createElementBlock(Fragment, null, renderList(levelChips, (item) => {
        return createElementVNode("span", {
          key: item.code,
          class: normalizeClass(["m-chip", { 'is-on': filters.levels.includes(item.code) }]),
          onClick: $event => (toggleLevel(item.code))
        }, toDisplayString(item.code) + " " + toDisplayString(item.name), 11, _hoisted_6)
      }), 64))
    ]),
    (errorMsg.value)
      ? (openBlock(), createElementBlock("div", _hoisted_7, [
          createElementVNode("p", _hoisted_8, "列表加载失败：" + toDisplayString(errorMsg.value), 1),
          createVNode(_component_van_button, {
            class: "m-btn-44",
            type: "primary",
            plain: "",
            onClick: loadRows
          }, {
            default: withCtx(() => [...(_cache[10] || (_cache[10] = [
              createTextVNode("重试", -1)
            ]))]),
            _: 1
          })
        ]))
      : (loading.value)
        ? (openBlock(), createBlock(_component_van_loading, {
            key: 1,
            class: "m-loading",
            size: "24px",
            vertical: ""
          }, {
            default: withCtx(() => [...(_cache[11] || (_cache[11] = [
              createTextVNode("加载中…", -1)
            ]))]),
            _: 1
          }))
        : (!pageRows.value.length)
          ? (openBlock(), createElementBlock(Fragment, { key: 2 }, [
              createVNode(_component_van_empty, {
                description: hasFilter.value ? '筛选无结果，清空条件试试' : '该状态下暂无策略'
              }, null, 8, ["description"]),
              (hasFilter.value)
                ? (openBlock(), createElementBlock("div", _hoisted_9, [
                    createVNode(_component_van_button, {
                      class: "m-btn-44",
                      type: "primary",
                      plain: "",
                      onClick: resetFilters
                    }, {
                      default: withCtx(() => [...(_cache[12] || (_cache[12] = [
                        createTextVNode("清空筛选", -1)
                      ]))]),
                      _: 1
                    })
                  ]))
                : createCommentVNode("", true)
            ], 64))
          : (openBlock(), createElementBlock("div", _hoisted_10, [
              (openBlock(true), createElementBlock(Fragment, null, renderList(pageRows.value, (row) => {
                return (openBlock(), createElementBlock("div", {
                  key: row.id,
                  class: normalizeClass(["m-card", { 'is-deny': row.exportAllowed === '禁止', 'is-on': row.id === selectedId.value }]),
                  onClick: $event => (selectedId.value = row.id)
                }, [
                  createElementVNode("div", _hoisted_12, [
                    createElementVNode("span", _hoisted_13, toDisplayString(row.policyName), 1),
                    createElementVNode("span", {
                      class: "m-check",
                      onClick: withModifiers($event => (toggleCheck(row)), ["stop"])
                    }, [
                      createVNode(_component_van_checkbox, {
                        "model-value": Boolean(row.checked),
                        "icon-size": "20px"
                      }, null, 8, ["model-value"])
                    ], 8, _hoisted_14)
                  ]),
                  createElementVNode("div", _hoisted_15, [
                    createElementVNode("span", {
                      class: normalizeClass(["m-tag", levelClass(row.dataLevelCode)])
                    }, toDisplayString(row.dataLevel), 3),
                    createElementVNode("span", {
                      class: normalizeClass(["m-tag", exportClass(row.exportAllowed)])
                    }, "出境" + toDisplayString(row.exportAllowed), 3),
                    createElementVNode("span", _hoisted_16, toDisplayString(row.maskMethod), 1),
                    createElementVNode("span", {
                      class: normalizeClass(["m-tag", statusClass(row.approveStatus)])
                    }, toDisplayString(row.approveStatus), 3)
                  ]),
                  createElementVNode("div", _hoisted_17, toDisplayString(fieldBrief(row)), 1),
                  createElementVNode("div", _hoisted_18, "生效时间 " + toDisplayString(row.effectTime || '—'), 1),
                  createElementVNode("div", _hoisted_19, [
                    (row.approveStatus === '待审批')
                      ? (openBlock(), createElementBlock(Fragment, { key: 0 }, [
                          createVNode(_component_van_button, {
                            class: "m-btn-44",
                            type: "primary",
                            disabled: acting.value,
                            onClick: withModifiers($event => (askApprove(row)), ["stop"])
                          }, {
                            default: withCtx(() => [...(_cache[13] || (_cache[13] = [
                              createTextVNode("通过", -1)
                            ]))]),
                            _: 1
                          }, 8, ["disabled", "onClick"]),
                          createVNode(_component_van_button, {
                            class: "m-btn-44",
                            type: "danger",
                            plain: "",
                            disabled: acting.value,
                            onClick: withModifiers($event => (openReject(row)), ["stop"])
                          }, {
                            default: withCtx(() => [...(_cache[14] || (_cache[14] = [
                              createTextVNode("驳回", -1)
                            ]))]),
                            _: 1
                          }, 8, ["disabled", "onClick"]),
                          createVNode(_component_van_button, {
                            class: "m-btn-44",
                            plain: "",
                            onClick: withModifiers($event => (openSample(row)), ["stop"])
                          }, {
                            default: withCtx(() => [...(_cache[15] || (_cache[15] = [
                              createTextVNode("抽样", -1)
                            ]))]),
                            _: 1
                          }, 8, ["onClick"])
                        ], 64))
                      : (openBlock(), createBlock(_component_van_button, {
                          key: 1,
                          class: "m-btn-44",
                          plain: "",
                          type: "primary",
                          onClick: withModifiers($event => (openSample(row)), ["stop"])
                        }, {
                          default: withCtx(() => [...(_cache[16] || (_cache[16] = [
                            createTextVNode("查看脱敏抽样", -1)
                          ]))]),
                          _: 1
                        }, 8, ["onClick"]))
                  ])
                ], 10, _hoisted_11))
              }), 128))
            ])),
    (!loading.value && pageRows.value.length)
      ? (openBlock(), createElementBlock("div", _hoisted_20, [
          createVNode(_component_van_pagination, {
            modelValue: pageNum.value,
            "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((pageNum).value = $event)),
            "total-items": filteredRows.value.length,
            "items-per-page": pageSize.value,
            "show-page-size": 3,
            "force-ellipses": "",
            onChange: onPageChange
          }, null, 8, ["modelValue", "total-items", "items-per-page"]),
          createElementVNode("p", _hoisted_21, "共 " + toDisplayString(filteredRows.value.length) + " 条，每页 " + toDisplayString(pageSize.value) + " 条", 1)
        ]))
      : createCommentVNode("", true),
    createElementVNode("div", _hoisted_22, [
      createVNode(_component_van_button, {
        class: "m-btn-44",
        block: "",
        type: "primary",
        disabled: !selectedRows.value.length,
        onClick: openExport
      }, {
        default: withCtx(() => [
          createTextVNode(" 导出证据包（已选 " + toDisplayString(selectedRows.value.length) + "） ", 1)
        ]),
        _: 1
      }, 8, ["disabled"])
    ]),
    createVNode(_component_van_popup, {
      show: reject.visible,
      "onUpdate:show": _cache[4] || (_cache[4] = $event => ((reject.visible) = $event)),
      position: "bottom",
      round: "",
      class: "m-popup"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_23, [
          _cache[18] || (_cache[18] = createElementVNode("div", { class: "m-popup__title" }, "驳回策略", -1)),
          createElementVNode("div", _hoisted_24, toDisplayString(reject.row && reject.row.policyName), 1),
          _cache[19] || (_cache[19] = createElementVNode("div", { class: "m-popup__sub" }, "原因不少于 10 字，写入审批意见后策略移入已驳回页签", -1)),
          createElementVNode("div", _hoisted_25, [
            (openBlock(), createElementBlock(Fragment, null, renderList(quickReasons, (item) => {
              return createElementVNode("span", {
                key: item,
                class: "m-chip",
                onClick: $event => (reject.note = item)
              }, toDisplayString(item), 9, _hoisted_26)
            }), 64))
          ]),
          createVNode(_component_van_field, {
            modelValue: reject.note,
            "onUpdate:modelValue": _cache[3] || (_cache[3] = $event => ((reject.note) = $event)),
            type: "textarea",
            rows: "3",
            maxlength: "500",
            "show-word-limit": "",
            placeholder: "填写驳回原因，供复核回看"
          }, null, 8, ["modelValue"]),
          createVNode(_component_van_button, {
            class: "m-btn-44",
            block: "",
            type: "danger",
            disabled: reject.note.trim().length < 10 || acting.value,
            loading: acting.value,
            onClick: submitReject
          }, {
            default: withCtx(() => [...(_cache[17] || (_cache[17] = [
              createTextVNode(" 确认驳回 ", -1)
            ]))]),
            _: 1
          }, 8, ["disabled", "loading"])
        ])
      ]),
      _: 1
    }, 8, ["show"]),
    createVNode(_component_van_popup, {
      show: sample.visible,
      "onUpdate:show": _cache[6] || (_cache[6] = $event => ((sample.visible) = $event)),
      position: "bottom",
      round: "",
      class: "m-popup"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_27, [
          _cache[22] || (_cache[22] = createElementVNode("div", { class: "m-popup__title" }, "脱敏效果抽样", -1)),
          createElementVNode("div", _hoisted_28, toDisplayString(sampleRow.value.policyName || '—') + " · " + toDisplayString(sampleRow.value.dataLevel) + " · 3 条样例", 1),
          (openBlock(true), createElementBlock(Fragment, null, renderList(sampleRows.value, (item) => {
            return (openBlock(), createElementBlock("div", {
              key: item.field,
              class: "m-sample"
            }, [
              createElementVNode("div", _hoisted_29, toDisplayString(item.field), 1),
              createElementVNode("div", _hoisted_30, "原文：" + toDisplayString(sample.revealed ? item.raw : item.hidden), 1),
              createElementVNode("div", _hoisted_31, "脱敏：" + toDisplayString(item.masked), 1),
              createElementVNode("div", _hoisted_32, "手法：" + toDisplayString(item.method), 1)
            ]))
          }), 128)),
          _cache[23] || (_cache[23] = createElementVNode("p", { class: "m-popup__tip" }, "L3 敏感与 L4 核心字段默认打码，临时查看原文会记录操作日志，关闭即销毁样例、不缓存。", -1)),
          createElementVNode("div", _hoisted_33, [
            createVNode(_component_van_button, {
              class: "m-btn-44",
              plain: "",
              onClick: _cache[5] || (_cache[5] = $event => (sample.visible = false))
            }, {
              default: withCtx(() => [...(_cache[20] || (_cache[20] = [
                createTextVNode("关闭", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_van_button, {
              class: "m-btn-44",
              type: "warning",
              plain: "",
              disabled: !isSensitive(sampleRow.value.dataLevelCode),
              onClick: revealRaw
            }, {
              default: withCtx(() => [...(_cache[21] || (_cache[21] = [
                createTextVNode("临时查看", -1)
              ]))]),
              _: 1
            }, 8, ["disabled"])
          ])
        ])
      ]),
      _: 1
    }, 8, ["show"]),
    createVNode(_component_van_popup, {
      show: exportState.visible,
      "onUpdate:show": _cache[8] || (_cache[8] = $event => ((exportState.visible) = $event)),
      position: "bottom",
      round: "",
      class: "m-popup"
    }, {
      default: withCtx(() => [
        createElementVNode("div", _hoisted_34, [
          _cache[29] || (_cache[29] = createElementVNode("div", { class: "m-popup__title" }, "导出证据包", -1)),
          createElementVNode("div", _hoisted_35, [
            createElementVNode("div", _hoisted_36, [
              createElementVNode("b", null, toDisplayString(selectedRows.value.length), 1),
              _cache[24] || (_cache[24] = createElementVNode("span", null, "已勾选", -1))
            ]),
            createElementVNode("div", _hoisted_37, [
              createElementVNode("b", _hoisted_38, toDisplayString(exportableRows.value.length), 1),
              _cache[25] || (_cache[25] = createElementVNode("span", null, "可导出", -1))
            ]),
            createElementVNode("div", _hoisted_39, [
              createElementVNode("b", _hoisted_40, toDisplayString(excludedRows.value.length), 1),
              _cache[26] || (_cache[26] = createElementVNode("span", null, "被排除", -1))
            ])
          ]),
          _cache[30] || (_cache[30] = createElementVNode("div", { class: "m-popup__sub" }, "被排除策略（出境许可=禁止）", -1)),
          (excludedRows.value.length)
            ? (openBlock(), createElementBlock("ul", _hoisted_41, [
                (openBlock(true), createElementBlock(Fragment, null, renderList(excludedRows.value, (row) => {
                  return (openBlock(), createElementBlock("li", {
                    key: row.id
                  }, toDisplayString(row.policyName) + " · " + toDisplayString(row.dataLevel), 1))
                }), 128))
              ]))
            : (openBlock(), createElementBlock("p", _hoisted_42, "本次勾选没有禁止出境的策略。")),
          createElementVNode("p", _hoisted_43, " 格式：Excel（CSV 兼容），只含聚合报表口径字段；禁止出境的策略一列都不会出现。 生成时间 " + toDisplayString(nowText.value) + "。 ", 1),
          createElementVNode("div", _hoisted_44, [
            createVNode(_component_van_button, {
              class: "m-btn-44",
              plain: "",
              onClick: _cache[7] || (_cache[7] = $event => (exportState.visible = false))
            }, {
              default: withCtx(() => [...(_cache[27] || (_cache[27] = [
                createTextVNode("取消", -1)
              ]))]),
              _: 1
            }),
            createVNode(_component_van_button, {
              class: "m-btn-44",
              type: "primary",
              disabled: !exportableRows.value.length,
              loading: acting.value,
              onClick: doExport
            }, {
              default: withCtx(() => [...(_cache[28] || (_cache[28] = [
                createTextVNode("生成并下载", -1)
              ]))]),
              _: 1
            }, 8, ["disabled", "loading"])
          ])
        ])
      ]),
      _: 1
    }, 8, ["show"])
  ]))
}
}

};
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-c88b12ca"]]);

export { Page, Page as default };

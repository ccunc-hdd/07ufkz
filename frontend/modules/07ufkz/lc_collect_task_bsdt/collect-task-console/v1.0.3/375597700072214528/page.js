const { ref, reactive, computed, onMounted, resolveComponent, resolveDirective, openBlock, createElementBlock, createElementVNode, createVNode, unref, withCtx, createTextVNode, createBlock, toDisplayString, createCommentVNode, withKeys, withDirectives, normalizeClass  } = window.__HC_VUE__ || {};

const _export_sfc = (sfc, props) => {
  const target = sfc.__vccOpts || sfc;
  for (const [key, val] of props) {
    target[key] = val;
  }
  return target;
};

const _hoisted_1 = { class: "focus-page collect-task-console" };
const _hoisted_2 = { class: "focus-head" };
const _hoisted_3 = { class: "focus-head__ops" };
const _hoisted_4 = { class: "focus-kpis" };
const _hoisted_5 = { class: "kpi-card" };
const _hoisted_6 = { class: "kpi-card__value" };
const _hoisted_7 = { class: "kpi-card" };
const _hoisted_8 = { class: "kpi-card__value is-running" };
const _hoisted_9 = { class: "kpi-card" };
const _hoisted_10 = { class: "kpi-card__value is-danger" };
const _hoisted_11 = { class: "kpi-card" };
const _hoisted_12 = { class: "kpi-card__value is-info" };
const _hoisted_13 = { class: "focus-empty" };
const _hoisted_14 = { class: "focus-empty__text" };
const _hoisted_15 = { class: "focus-pager" };
const _hoisted_16 = { class: "focus-pager__total" };
const TABLE = 'lc_collect_task_bsdt';
// 数据服务（登记名与路径逐字对应，便于服务可用性门禁核对）
const URL_LIST = '/api/lc/data-service/collect_task_list';
const URL_STAT = '/api/lc/data-service/collect_task_stat';


const _sfc_main = {
  __name: 'Page',
  setup(__props) {

const ElMessageBox = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessageBox"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessageBox 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessageBox"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const ElMessage = new Proxy(function(){}, { apply(_t,_this,args){ const fn=(window.ElementPlus||{})["ElMessage"]; if(typeof fn==='function') return fn(...args); console.error('[lowcode] window.ElementPlus.ElMessage 未注入'); }, get(_t,prop){ const api=(window.ElementPlus||{})["ElMessage"]; const v=api&&api[prop]; return typeof v==='function'?v.bind(api):v; } });
const { Search, Refresh, Plus, RefreshLeft, DocumentRemove  } = window.ElementPlusIconsVue || {};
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


const loading = ref(false);
const acting = ref(false);
const errorMsg = ref('');
const rows = ref([]);
const stat = reactive({ total: 0, running: 0, abnormal: 0, paused: 0, todayQty: 0 });
const activeTab = ref('all');
const pageNum = ref(1);
const pageSize = ref(10);
const query = reactive({ task_name: '', collect_mode: '' });
const backfill = reactive({ visible: false, row: null, period: '' });
const detail = reactive({ visible: false, row: null });

const TAB_STATUS = { running: '运行中', abnormal: '异常', paused: '已暂停' };

const filtered = computed(() => {
  const status = TAB_STATUS[activeTab.value];
  if (!status) return rows.value
  return rows.value.filter((item) => item.taskStatus === status)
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
  Promise.all([
    call(URL_LIST, { task_name: query.task_name, collect_mode: query.collect_mode }),
    call(URL_STAT, {})
  ]).then(([list, ov]) => {
    rows.value = Array.isArray(list) ? list : (list && list.rows) || [];
    const one = Array.isArray(ov) ? ov[0] : ov || {};
    stat.total = Number(one.total || 0);
    stat.running = Number(one.running || 0);
    stat.abnormal = Number(one.abnormal || 0);
    stat.paused = Number(one.paused || 0);
    stat.todayQty = Number(one.todayQty || 0);
  }).catch((err) => {
    errorMsg.value = (err && err.message) || '接口异常';
    rows.value = [];
  }).finally(() => {
    loading.value = false;
  });
}

function reload() {
  pageNum.value = 1;
  loadAll();
}

function resetQuery() {
  query.task_name = '';
  query.collect_mode = '';
  reload();
}

function handleTabChange() {
  pageNum.value = 1;
}

function handlePageChange() {
  if (!pageRows.value.length && pageNum.value > 1) pageNum.value = 1;
}

function statusClass(status) {
  if (status === '异常') return 'is-danger'
  if (status === '运行中') return 'is-success'
  if (status === '已暂停') return 'is-muted'
  return 'is-warning'
}

function openCreate() {
  ElMessage.info('新建任务请在「采集任务」列表页使用「新增」，本页只做调度与处置');
}

function openDetail(row) {
  detail.row = row;
  detail.visible = true;
}

function openBackfill(row) {
  backfill.row = row;
  backfill.period = '';
  backfill.visible = true;
}

function updateTask(id, payload) {
  return request({ url: `/lowCode/data/${TABLE}`, method: 'put', data: Object.assign({ id }, payload) })
}

function confirmAct(row, action) {
  const label = action === 'start' ? '启动' : '暂停';
  ElMessageBox.confirm(
    `确认${label}任务「${row.taskName}」？${action === 'pause' ? '暂停后该任务在下一次调度前不再抽取。' : '启动后按调度规则重新排队。'}`,
    `${label}确认`,
    { type: 'warning', confirmButtonText: `确认${label}`, cancelButtonText: '再想想' }
  ).then(() => {
    acting.value = true;
    return updateTask(row.id, { task_status: action === 'start' ? '运行中' : '已暂停' })
      .then(() => {
        ElMessage.success(`任务已${label}`);
        loadAll();
      })
      .catch((err) => {
        ElMessage.error(`操作失败：${(err && err.message) || '接口异常'}`);
      })
      .finally(() => { acting.value = false; })
  }).catch(() => {});
}

function submitBackfill() {
  if (!backfill.period) {
    ElMessage.warning('请填写补采账期，如 2026-10');
    return
  }
  acting.value = true;
  updateTask(backfill.row.id, { task_status: '运行中', watermark_value: backfill.period })
    .then(() => {
      ElMessage.success(`已提交 ${backfill.period} 账期补采`);
      backfill.visible = false;
      loadAll();
    })
    .catch((err) => {
      ElMessage.error(`补采失败：${(err && err.message) || '接口异常'}`);
    })
    .finally(() => { acting.value = false; });
}

onMounted(loadAll);

return (_ctx, _cache) => {
  const _component_el_button = resolveComponent("el-button");
  const _component_el_alert = resolveComponent("el-alert");
  const _component_el_tab_pane = resolveComponent("el-tab-pane");
  const _component_el_tabs = resolveComponent("el-tabs");
  const _component_el_input = resolveComponent("el-input");
  const _component_el_form_item = resolveComponent("el-form-item");
  const _component_el_option = resolveComponent("el-option");
  const _component_el_select = resolveComponent("el-select");
  const _component_el_form = resolveComponent("el-form");
  const _component_el_table_column = resolveComponent("el-table-column");
  const _component_el_icon = resolveComponent("el-icon");
  const _component_el_table = resolveComponent("el-table");
  const _component_el_pagination = resolveComponent("el-pagination");
  const _component_el_dialog = resolveComponent("el-dialog");
  const _component_el_descriptions_item = resolveComponent("el-descriptions-item");
  const _component_el_descriptions = resolveComponent("el-descriptions");
  const _directive_loading = resolveDirective("loading");

  return (openBlock(), createElementBlock("div", _hoisted_1, [
    createElementVNode("header", _hoisted_2, [
      _cache[11] || (_cache[11] = createElementVNode("div", { class: "focus-head__main" }, [
        createElementVNode("div", { class: "focus-head__title" }, "采集任务调度台"),
        createElementVNode("div", { class: "focus-head__sub" }, "按模式分组下发采集任务，异常优先处置，缺口按账期补采")
      ], -1)),
      createElementVNode("div", _hoisted_3, [
        createVNode(_component_el_button, {
          icon: unref(Refresh),
          disabled: loading.value,
          onClick: loadAll
        }, {
          default: withCtx(() => [...(_cache[9] || (_cache[9] = [
            createTextVNode("刷新", -1)
          ]))]),
          _: 1
        }, 8, ["icon", "disabled"]),
        createVNode(_component_el_button, {
          type: "primary",
          icon: unref(Plus),
          onClick: openCreate
        }, {
          default: withCtx(() => [...(_cache[10] || (_cache[10] = [
            createTextVNode("新建任务", -1)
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
            createElementVNode("span", null, "数据加载失败：" + toDisplayString(errorMsg.value), 1),
            createVNode(_component_el_button, {
              link: "",
              type: "primary",
              class: "focus-retry",
              onClick: loadAll
            }, {
              default: withCtx(() => [...(_cache[12] || (_cache[12] = [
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
        _cache[13] || (_cache[13] = createElementVNode("div", { class: "kpi-card__label" }, "任务总数", -1)),
        createElementVNode("div", _hoisted_6, toDisplayString(stat.total || 0), 1),
        _cache[14] || (_cache[14] = createElementVNode("div", { class: "kpi-card__foot" }, "含已暂停与异常", -1))
      ]),
      createElementVNode("div", _hoisted_7, [
        _cache[15] || (_cache[15] = createElementVNode("div", { class: "kpi-card__label" }, "运行中", -1)),
        createElementVNode("div", _hoisted_8, toDisplayString(stat.running || 0), 1),
        _cache[16] || (_cache[16] = createElementVNode("div", { class: "kpi-card__foot" }, "正在抽取的任务", -1))
      ]),
      createElementVNode("div", _hoisted_9, [
        _cache[17] || (_cache[17] = createElementVNode("div", { class: "kpi-card__label" }, "异常", -1)),
        createElementVNode("div", _hoisted_10, toDisplayString(stat.abnormal || 0), 1),
        _cache[18] || (_cache[18] = createElementVNode("div", { class: "kpi-card__foot" }, "需当天处置", -1))
      ]),
      createElementVNode("div", _hoisted_11, [
        _cache[19] || (_cache[19] = createElementVNode("div", { class: "kpi-card__label" }, "今日执行", -1)),
        createElementVNode("div", _hoisted_12, toDisplayString(stat.todayQty || 0), 1),
        _cache[20] || (_cache[20] = createElementVNode("div", { class: "kpi-card__foot" }, "按 last_run_time 统计", -1))
      ])
    ]),
    createVNode(_component_el_tabs, {
      modelValue: activeTab.value,
      "onUpdate:modelValue": _cache[0] || (_cache[0] = $event => ((activeTab).value = $event)),
      class: "focus-tabs",
      onTabChange: handleTabChange
    }, {
      default: withCtx(() => [
        createVNode(_component_el_tab_pane, {
          label: `全部任务(${stat.total || 0})`,
          name: "all"
        }, null, 8, ["label"]),
        createVNode(_component_el_tab_pane, {
          label: `运行中(${stat.running || 0})`,
          name: "running"
        }, null, 8, ["label"]),
        createVNode(_component_el_tab_pane, {
          label: `异常待处理(${stat.abnormal || 0})`,
          name: "abnormal"
        }, null, 8, ["label"]),
        createVNode(_component_el_tab_pane, {
          label: `已暂停(${stat.paused || 0})`,
          name: "paused"
        }, null, 8, ["label"])
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_form, {
      inline: true,
      class: "focus-query"
    }, {
      default: withCtx(() => [
        createVNode(_component_el_form_item, { label: "任务名称" }, {
          default: withCtx(() => [
            createVNode(_component_el_input, {
              modelValue: query.task_name,
              "onUpdate:modelValue": _cache[1] || (_cache[1] = $event => ((query.task_name) = $event)),
              placeholder: "任务名称",
              clearable: "",
              style: {"width":"200px"},
              onKeyup: withKeys(reload, ["enter"])
            }, null, 8, ["modelValue"])
          ]),
          _: 1
        }),
        createVNode(_component_el_form_item, { label: "采集模式" }, {
          default: withCtx(() => [
            createVNode(_component_el_select, {
              modelValue: query.collect_mode,
              "onUpdate:modelValue": _cache[2] || (_cache[2] = $event => ((query.collect_mode) = $event)),
              placeholder: "全部模式",
              clearable: "",
              style: {"width":"160px"}
            }, {
              default: withCtx(() => [
                createVNode(_component_el_option, {
                  label: "全量",
                  value: "全量"
                }),
                createVNode(_component_el_option, {
                  label: "增量",
                  value: "增量"
                }),
                createVNode(_component_el_option, {
                  label: "变更触发",
                  value: "变更触发"
                }),
                createVNode(_component_el_option, {
                  label: "全量校验",
                  value: "全量校验"
                })
              ]),
              _: 1
            }, 8, ["modelValue"])
          ]),
          _: 1
        }),
        createVNode(_component_el_form_item, null, {
          default: withCtx(() => [
            createVNode(_component_el_button, {
              type: "primary",
              icon: unref(Search),
              onClick: reload
            }, {
              default: withCtx(() => [...(_cache[21] || (_cache[21] = [
                createTextVNode("查询", -1)
              ]))]),
              _: 1
            }, 8, ["icon"]),
            createVNode(_component_el_button, {
              icon: unref(RefreshLeft),
              onClick: resetQuery
            }, {
              default: withCtx(() => [...(_cache[22] || (_cache[22] = [
                createTextVNode("重置", -1)
              ]))]),
              _: 1
            }, 8, ["icon"])
          ]),
          _: 1
        })
      ]),
      _: 1
    }),
    withDirectives((openBlock(), createBlock(_component_el_table, {
      data: pageRows.value,
      "row-key": "id",
      border: "",
      class: "focus-table"
    }, {
      empty: withCtx(() => [
        createElementVNode("div", _hoisted_13, [
          createVNode(_component_el_icon, { class: "focus-empty__icon" }, {
            default: withCtx(() => [
              createVNode(unref(DocumentRemove))
            ]),
            _: 1
          }),
          createElementVNode("p", _hoisted_14, toDisplayString(query.task_name ? '没有匹配的任务，换个条件试试' : '暂无采集任务，先到「数据源接入」配置数据源'), 1)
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
          label: "任务名称",
          prop: "taskName",
          "min-width": "220",
          "show-overflow-tooltip": ""
        }, {
          default: withCtx((scope) => [
            createVNode(_component_el_button, {
              link: "",
              type: "primary",
              onClick: $event => (openDetail(scope.row))
            }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(scope.row.taskName), 1)
              ]),
              _: 2
            }, 1032, ["onClick"])
          ]),
          _: 1
        }),
        createVNode(_component_el_table_column, {
          label: "数据源",
          prop: "sourceName",
          "min-width": "160",
          "show-overflow-tooltip": ""
        }),
        createVNode(_component_el_table_column, {
          label: "采集模式",
          prop: "collectMode",
          width: "120",
          align: "center"
        }),
        createVNode(_component_el_table_column, {
          label: "SLA(小时)",
          prop: "slaHours",
          width: "110",
          align: "center"
        }),
        createVNode(_component_el_table_column, {
          label: "最近执行",
          prop: "lastRunTime",
          width: "170"
        }),
        createVNode(_component_el_table_column, {
          label: "状态",
          width: "110",
          align: "center"
        }, {
          default: withCtx((scope) => [
            createElementVNode("span", {
              class: normalizeClass(["status-tag", statusClass(scope.row.taskStatus)])
            }, toDisplayString(scope.row.taskStatus), 3)
          ]),
          _: 1
        }),
        createVNode(_component_el_table_column, {
          label: "操作",
          width: "210",
          align: "center",
          fixed: "right"
        }, {
          default: withCtx((scope) => [
            (scope.row.taskStatus === '运行中')
              ? (openBlock(), createBlock(_component_el_button, {
                  key: 0,
                  link: "",
                  type: "warning",
                  disabled: acting.value,
                  onClick: $event => (confirmAct(scope.row, 'pause'))
                }, {
                  default: withCtx(() => [...(_cache[23] || (_cache[23] = [
                    createTextVNode("暂停", -1)
                  ]))]),
                  _: 1
                }, 8, ["disabled", "onClick"]))
              : (openBlock(), createBlock(_component_el_button, {
                  key: 1,
                  link: "",
                  type: "primary",
                  disabled: acting.value,
                  onClick: $event => (confirmAct(scope.row, 'start'))
                }, {
                  default: withCtx(() => [...(_cache[24] || (_cache[24] = [
                    createTextVNode("启动", -1)
                  ]))]),
                  _: 1
                }, 8, ["disabled", "onClick"])),
            createVNode(_component_el_button, {
              link: "",
              type: "primary",
              disabled: acting.value,
              onClick: $event => (openBackfill(scope.row))
            }, {
              default: withCtx(() => [...(_cache[25] || (_cache[25] = [
                createTextVNode("补采", -1)
              ]))]),
              _: 1
            }, 8, ["disabled", "onClick"])
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["data"])), [
      [_directive_loading, loading.value]
    ]),
    createElementVNode("div", _hoisted_15, [
      createElementVNode("span", _hoisted_16, "共 " + toDisplayString(filtered.value.length) + " 条，每页 " + toDisplayString(pageSize.value) + " 条", 1),
      createVNode(_component_el_pagination, {
        "current-page": pageNum.value,
        "onUpdate:currentPage": _cache[3] || (_cache[3] = $event => ((pageNum).value = $event)),
        "page-size": pageSize.value,
        "page-sizes": [10, 20, 50],
        total: filtered.value.length,
        layout: "sizes, prev, pager, next, jumper",
        background: "",
        onChange: handlePageChange
      }, null, 8, ["current-page", "page-size", "total"])
    ]),
    createVNode(_component_el_dialog, {
      modelValue: backfill.visible,
      "onUpdate:modelValue": _cache[6] || (_cache[6] = $event => ((backfill.visible) = $event)),
      title: "按账期补采",
      width: "460px",
      "close-on-click-modal": false
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          onClick: _cache[5] || (_cache[5] = $event => (backfill.visible = false))
        }, {
          default: withCtx(() => [...(_cache[26] || (_cache[26] = [
            createTextVNode("取消", -1)
          ]))]),
          _: 1
        }),
        createVNode(_component_el_button, {
          type: "primary",
          loading: acting.value,
          onClick: submitBackfill
        }, {
          default: withCtx(() => [...(_cache[27] || (_cache[27] = [
            createTextVNode("确认补采", -1)
          ]))]),
          _: 1
        }, 8, ["loading"])
      ]),
      default: withCtx(() => [
        createVNode(_component_el_form, { "label-width": "90px" }, {
          default: withCtx(() => [
            createVNode(_component_el_form_item, { label: "任务" }, {
              default: withCtx(() => [
                createElementVNode("span", null, toDisplayString(backfill.row && backfill.row.taskName), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_form_item, { label: "补采账期" }, {
              default: withCtx(() => [
                createVNode(_component_el_input, {
                  modelValue: backfill.period,
                  "onUpdate:modelValue": _cache[4] || (_cache[4] = $event => ((backfill.period) = $event)),
                  placeholder: "如 2026-10"
                }, null, 8, ["modelValue"])
              ]),
              _: 1
            }),
            createVNode(_component_el_alert, {
              type: "warning",
              closable: false,
              "show-icon": "",
              title: "补采会重跑该账期的抽取，缺口批次按水位线重新对齐"
            })
          ]),
          _: 1
        })
      ]),
      _: 1
    }, 8, ["modelValue"]),
    createVNode(_component_el_dialog, {
      modelValue: detail.visible,
      "onUpdate:modelValue": _cache[8] || (_cache[8] = $event => ((detail.visible) = $event)),
      title: "任务详情",
      width: "520px"
    }, {
      footer: withCtx(() => [
        createVNode(_component_el_button, {
          type: "primary",
          onClick: _cache[7] || (_cache[7] = $event => (detail.visible = false))
        }, {
          default: withCtx(() => [...(_cache[28] || (_cache[28] = [
            createTextVNode("关闭", -1)
          ]))]),
          _: 1
        })
      ]),
      default: withCtx(() => [
        createVNode(_component_el_descriptions, {
          column: 2,
          border: ""
        }, {
          default: withCtx(() => [
            createVNode(_component_el_descriptions_item, { label: "任务名称" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detail.row && detail.row.taskName), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "数据源" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detail.row && detail.row.sourceName), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "采集模式" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detail.row && detail.row.collectMode), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "SLA 时限" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detail.row && detail.row.slaHours) + " 小时", 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "最近执行" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detail.row && detail.row.lastRunTime), 1)
              ]),
              _: 1
            }),
            createVNode(_component_el_descriptions_item, { label: "状态" }, {
              default: withCtx(() => [
                createTextVNode(toDisplayString(detail.row && detail.row.taskStatus), 1)
              ]),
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
const Page = /*#__PURE__*/_export_sfc(_sfc_main, [['__scopeId',"data-v-814fcc3b"]]);

export { Page, Page as default };

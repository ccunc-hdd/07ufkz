# 数据中台系统（零售行业旁路数据中台）

**系统标识**：`07ufkz` ｜ **版本**：V1.0.0 ｜ **项目地址**：<https://gitee.com/ccunc-hdd/07ufkz> ｜ **发布单位**：北京苏柏亚科技有限公司

一句话价值：为跨区域多渠道零售连锁做一条「可举证」的数据生产线——不替换任何上游交易系统，旁路只读抽取，在中台内完成清洗、脱敏、对账与合规输出，让联营结算差异三天内对清、出境报表每列可溯源。

## 一、产品定位

本产品面向拥有百年历史的法国高端厨具品牌大中华区业务：大陆 70 余家联营门店、香港 15 家、台湾 30 家及澳门门店的跨系统数据整合。行业为零售业（高端厨具直营 + 商场联营），目标客户是同时运营多套异构系统（财务、POS、CRM、小程序、BI）并需要向境外总部输出合规聚合报表的连锁零售企业。

- **本期范围**：数据采集、数据加工、数据利用 3 个子系统 12 个模块、12 项业务能力、11 条端到端流程、9 个智能体；
- **不做什么**：不替换 Navision 2009 R2 财务、Cegid POS 门店交易、D365 CRM 港台会员、百秋小程序 CRM 大陆私域与 Power BI 分析；不做自动调账，结算差异以差异台账呈现，避免与 Navision 双记账。

## 二、业务痛点

1. **数据入口散、人工汇总慢**：门店交易在 POS、会员在小程序、财务在 Navision，月底对账靠人肉导表，联营结算差异要拖两周才对清；不解决，结算争议与资金占用持续放大。
2. **口径各写各的、结论对不上**：大陆、香港、台湾、澳门的手机号格式、币种（人民币／港币／新台币）、日期口径不一致，经营会上两个部门拿两个营收数是常态；不解决，决策依据失真。
3. **出境合规举证不出**：原始交易与个人信息必须留在中国境内，向法国总部只允许出脱敏聚合报表；分级脱敏若在系统外做台账，一旦某列未定级就出了报表，返工与解释成本极高。
4. **采集质量无人值守**：商场网站、邮箱、小程序、纸质单据四条渠道的登录采集与 OCR 识别质量参差，错单流入下游才发现，返工链条长。
5. **报表口径沉淀在人脑里**：指标怎么算全靠老员工，人一走口径就断，新报表每次都要重新争论。

## 三、产品能力

系统由 **3 个子系统、12 个模块、12 项业务能力（C01～C12）、6 个重点页面、9 个智能体** 组成：

- **01 数据采集**：五类数据源接入、全量／增量／变更触发／全量校验四种采集模式、商场网站与邮箱与小程序与纸质单据四条渠道的登录采集与 OCR 复核、采集运行监控与分级告警。重点页面：采集任务调度台（collect-task-console）、采集运行监控大屏（collect-run-monitor）、单据识别复核台（collect-doc-review）。
- **02 数据加工**：有向无环图（DAG）的加工流程编排、清洗规整规则、L1～L4 数据分级与五种脱敏手法、五维质量统计与字段级溯源。重点页面：加工流程编排台（process-orchestrate-console）、加工质量报告中心（quality-report-center）、脱敏与分级治理台（masking-governance-console）。
- **03 数据利用**：总部／区域／门店／商品／会员五类经营看板、API 服务与推送与导出三类输出、语义层 + 关系路径 + 术语构成的智能问数底座、服务调用与部门覆盖率的利用统计。重点页面：经营分析看板（bi-analysis-workbench）、数据利用统计看板（usage-stats-board）、智能问数工作台（ai-query-console）。

**智能体**：9 个智能体按四类能力组织——口径问答、结构核对、质检拦截、生成与办理。它们均按《智能体需求分析》与《智能体设计》开发完成，实现了设计中的全部目标与功能；既具备只读的查询、比对与解读能力，也具备调用 MCP 工具、Skill 技能与连接器工具完成数据写入、数据修改、业务办理、业务托管与文件生成的能力；并具备连接外部平台完成数据查询、数据分析、报告生成、内容发布与智能客服的能力。

**能力边界与人工确认点**：九个智能体的输出分草稿与结论两级——草稿（补采清单、整改清单、归档草稿、订阅建议）回写后仍需对应岗位逐条确认；结论（拦截、中止、放行建议）对应明确的审核角色；落库与放行类动作一律由岗位人员在页面上确认后才生效，智能体不代替岗位做最终决定。智能体能力取决于挂载的 Skill／MCP 工具与知识库，MCP 工具需外部服务提供。

## 四、产品优势

1. **旁路架构，零侵入**：一句依据——对上游系统只读抽取，不写不锁，上线不改动 Navision／Cegid／D365 任何配置；
2. **一条生产线贯通采集到出境**：采集、加工、利用三段在同一系统内闭环，任一列未定级即拦截出境报表；
3. **分级脱敏在系统内留痕**：L1～L4 分级、五种脱敏手法、出境许可三态判定与审批留痕，出境数据都带脱敏执行记录；
4. **口径统一在语义层**：编码、币种、日期统一规整，指标口径登记进语义层，问数答案带出处；
5. **低代码底座可扩展**：基于慧点点智能开发平台，加字段、改流程、换口径不必回原厂；AI 工作台支持口径与页面随业务扩展；
6. **源码级双交付**：既交付应用系统源码，也同时交付 AI 智能开发平台完整底座源码——既交付应用，也交付能力。

## 五、技术架构

| 层 | 落点 |
|---|---|
| 接入层 | PC 浏览器（`huidiandian-ui` + 微前端模块）、手机版页面 |
| 业务应用层 | 数据采集、数据加工、数据利用 3 个子系统 12 个模块（12 个模型 129 个字段） |
| 底座与 AI 能力层 | 慧点点智能开发平台（建模、页面生成、流程／规则／报表／大屏引擎、系统管理与平台管理）+ AI 工作台 + AI 中台（智能体运行时、Skill／MCP／ACP 工具、知识库） |
| 数据层 | MySQL（`db_07ufkz`）、JimuReport／JimuBI 报表与大屏引擎 |

## 六、典型使用场景

1. **月度联营结算对账**：采集台自动拉取各商场结算单，加工层按统一口径规整，差异台账三天内出清单，结算争议当场举证；
2. **季度出境合规报表**：治理台逐列定级，出境许可三态判定，脱敏执行记录与审批留痕随报表交付法国总部；
3. **日常经营晨会**：经营分析看板按总部／区域／门店／商品／会员五类维度看板，问数工作台用自然语言查数并带口径出处；
4. **采集值守**：运行监控大屏按趋势、积压、告警分级值守，超时告警一键生成补采清单（草稿回写、岗位确认后执行）。

## 七、与 ccunc-hdd/AIcode 开源项目的关系

- **AIcode**（<https://gitee.com/ccunc-hdd/AIcode>，`dev` 分支）是平台全部源码：平台后端、前端、低代码构建服务与部署脚本，**不含应用数据**；
- **本项目（07ufkz）** 根目录即应用包，只放前端、数据库、README、项目信息、部署说明与使用手册；
- 两者是「**平台底座 + 应用增量**」关系，**合并后才是完整可运行系统**。

合并方式（推荐，保留 Git 关系）：

```bash
git clone https://gitee.com/ccunc-hdd/AIcode.git
cd AIcode
git checkout dev
git remote add app https://gitee.com/ccunc-hdd/07ufkz.git
git fetch app
git read-tree --prefix=07ufkz/ -u app/master
git commit -m "合并数据中台系统应用包"
```

`git read-tree` 把应用包根目录铺到平台的 `07ufkz/`，平台文件不动；提交后根目录出现 `07ufkz/`。

## 八、目录结构

```text
07ufkz/
├── README.md                  # 本文件
├── LICENSE                    # MIT 开源许可证
├── 项目信息.json              # 项目元数据（版本、链接、合并命令、凭证说明）
├── 部署说明.md                # 六步部署指引
├── 凭证清理报告.json          # 凭证占位化报告（before/after/占位符映射）
├── 发布清单.json              # 每个文件的 SHA256 指纹
├── app_manifest.json          # 平台应用清单
├── database/07ufkz.sql        # 全量数据库脚本（含结构与演示数据）
├── frontend/
│   ├── modules/07ufkz/        # 前端发布产物（12 个模块微前端 + 原型）
│   └── landing/07ufkz/        # PC/手机宣传落地页
├── manual/数据中台系统使用手册.docx
└── screenshots/               # 重点页面截图（发布展示用）
```

## 九、快速部署

完整步骤见 [部署说明.md](部署说明.md)，概要：

1. 克隆 AIcode 并切到 `dev`，按上文合并命令合并本项目；
2. 建库 `db_07ufkz` 并导入 `database/07ufkz.sql`；
3. 复制 `frontend/modules/07ufkz` 到 `huidiandian-ui/public/modules/`；
4. 启动后端 `huidiandian-admin` 与前端；
5. 用初始账号登录并验收菜单与页面；
6. 按需清理演示数据、配置真实凭证与外部服务。

**初始账号与口令**：初始账号 `admin`，初始口令 `admin123`，**首次登录后立即修改**；其余账号的 `sys_user.password` 是 `MOCK_USER_PASSWORD_PLACEHOLDER` 模拟占位符、不能登录，部署时需通过平台口令重置功能（或生成 BCrypt 哈希后更新 `sys_user`）设置真实口令。

**MOCK_* 占位符说明**：数据库脚本中的 `MOCK_API_KEY_PLACEHOLDER`、`MOCK_DB_PASSWORD_PLACEHOLDER`、`MOCK_SHARE_TOKEN_PLACEHOLDER`、`MOCK_SMS_ACCOUNT`／`MOCK_SMS_PASSWORD`、`MOCK_INIT_PASSWORD_PLACEHOLDER`、`MOCK_MCP_SECRET_PLACEHOLDER`、`MOCK_CREDENTIAL_PLACEHOLDER` 与 `MOCK_USER_PASSWORD_PLACEHOLDER` 均为**模拟占位符，不是真实可用凭证**；部署前必须在平台重新配置真实 API Key、数据库口令、分享令牌、短信账号与初始化口令。`MOCK_SMS_ACCOUNT`／`MOCK_SMS_PASSWORD` 为短信平台占位符，部署时需替换为真实短信服务账号。

## 十、系统使用手册

详细操作说明见 [《数据中台系统使用手册》V6.7](manual/数据中台系统使用手册.docx)（Word 格式，覆盖第一章系统概述、第二章整体设计、第三章逐子系统逐页操作说明与窗口截图）。

## 十一、重点页面截图

> 每个子系统选 2 个功能较复杂、界面较完整的重点页面；每个子系统一个折叠块，初始化全部展开，点击标题可收起/再展开。

**子系统页签**：01 数据采集 ｜ 02 数据加工 ｜ 03 数据利用 —— 每个子系统一个折叠块，**初始化全部展开**。

<details open>
<summary><b>01 数据采集</b> · 采集任务调度台 / 采集运行监控大屏</summary>

<img src="screenshots/01-collect-task-console.jpg" alt="采集任务调度台" width="49%"> <img src="screenshots/01-collect-run-monitor.jpg" alt="采集运行监控大屏" width="49%">

<sub>左：采集任务调度台（collect-task-console）｜右：采集运行监控大屏（collect-run-monitor）</sub>

</details>

<details open>
<summary><b>02 数据加工</b> · 加工流程编排台 / 脱敏与分级治理台</summary>

<img src="screenshots/02-process-orchestrate-console.jpg" alt="加工流程编排台" width="49%"> <img src="screenshots/02-masking-governance-console.jpg" alt="脱敏与分级治理台" width="49%">

<sub>左：加工流程编排台（process-orchestrate-console）｜右：脱敏与分级治理台（masking-governance-console）</sub>

</details>

<details open>
<summary><b>03 数据利用</b> · 经营分析看板 / 智能问数工作台</summary>

<img src="screenshots/03-bi-analysis-workbench.jpg" alt="经营分析看板" width="49%"> <img src="screenshots/03-ai-query-console.jpg" alt="智能问数工作台" width="49%">

<sub>左：经营分析看板（bi-analysis-workbench）｜右：智能问数工作台（ai-query-console）</sub>

</details>

## 十二、相关链接

- 公司官网：<http://www.ccunc.com/>
- PC 落地页：<http://sopia.cc/libs/07ufkz/index.html>
- 手机版落地页：<http://sopia.cc/libs/07ufkz/index_m.html>
- 应用市场：<http://sopia.cc/app/kxltki/portal/dynamic/lc_yysc/visitor-yysc>
- 套件市场：<http://sopia.cc/app/kxltki/portal/dynamic/lc_tjsc/visitor-tjsc>

## 十三、开源许可证

本项目以 **MIT 许可证** 开源（见根目录 [LICENSE](LICENSE)）：允许商业使用、修改、合并、发布、分发、再许可与私有化，唯一义务是保留版权声明与许可声明；不引入专利条款、NOTICE 附加要求与传染性约束。版权行：`Copyright (c) 2026 北京苏柏亚科技有限公司`。

## 十四、版本、发布范围与安全提示

- **版本**：V1.0.0（取自应用市场 `lc_yysc` 记录）；**提供方**：苏柏亚智能科技；**行业**：零售业（高端厨具直营 + 商场联营，大中华区）；
- **发布范围**：前端发布产物（411 个模块文件 + 8 个落地页文件）、全量数据库脚本、使用手册、重点页面截图与说明文档；
- **未包含项**：平台底座源码（在 AIcode 的 `dev` 分支）、外部 MCP 服务实现、真实短信/模型凭证；
- **发布单位与联系方式**：北京苏柏亚科技有限公司（<http://www.ccunc.com/>）；
- **备案信息**：数据中台系统 07ufkz 应用包，随 AIcode 平台底座一并部署使用；
- **安全提示**：`MOCK_*` 均为模拟占位符，部署前必须替换为真实凭证；数据库脚本含演示数据，生产部署前按需清理；初始账号 `admin`／初始口令 `admin123` 仅用于首次登录，**首次登录后立即修改**；出境数据务必经由分级脱敏流程输出。

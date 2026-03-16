---
theme: seriph
title: openclaw在政务领域的应用场景
titleTemplate: '%s'
info: |
  一个精简但完整展示 Slidev 能力的政务演示 demo。
addons:
  - slidev-addon-react
  - slidev-component-zoom
class: text-slate-900
transition: slide-left
mdc: true
drawings:
  persist: false
fonts:
  sans: Noto Sans SC
  serif: Noto Serif SC
  mono: IBM Plex Mono
---
 
<div class="hero-shell">
  <div class="hero-grid"></div>
  <div class="eyebrow">OpenClaw x 政务智能体</div>
  <h1 class="hero-title">openclaw在政务领域的应用场景</h1>
  <p class="hero-subtitle">
    用一个可启动的 Slidev demo，展示导航、动效、流程图、React 高级组件，以及从全局业务地图到局部场景的聚焦能力。
  </p>
 
  <div class="hero-actions">
    <Link to="agenda" title="进入目录" class="action-pill primary" />
    <Link to="capability-map" title="跳到业务地图" class="action-pill" />
    <Link to="react-cockpit" title="查看 React 驾驶舱" class="action-pill" />
  </div>
 
  <div class="hero-footer">
    <span>适合 5~8 分钟方案演示</span>
    <span><SlideCurrentNo /> / <SlidesTotal /></span>
  </div>
</div>
 
---
layout: statement
routeAlias: agenda
transition: fade
---
 
# 演示导航
 
<div class="agenda-shell">
  <div class="agenda-copy">
    <p class="section-kicker">本页展示 Slidev 的导航能力</p>
    <p class="muted">支持目录、页内跳转、别名导航，以及底部缩放控件。</p>
    <div class="quick-links">
      <Link to="scene-overview" title="01 场景概览" class="quick-link" />
      <Link to="gov-flow" title="02 流程图" class="quick-link" />
      <Link to="react-cockpit" title="03 React 高级效果" class="quick-link" />
      <Link to="capability-map" title="04 全局到局部" class="quick-link" />
    </div>
  </div>
  <div class="agenda-toc panel-card soft">
    <Toc minDepth="1" maxDepth="1" />
  </div>
</div>
 
---
layout: default
routeAlias: scene-overview
---
 
# 典型应用场景
 
<div class="grid grid-cols-2 gap-5 mt-8">
  <div
    v-motion
    :initial="{ x: -60, opacity: 0 }"
    :enter="{ x: 0, opacity: 1, transition: { duration: 500 } }"
    class="panel-card warm"
  >
    <div class="card-tag">咨询办理</div>
    <h3>政策问答与 12345 分流</h3>
    <p>自动理解诉求、匹配政策条款、生成标准答复草案。</p>
  </div>
 
  <div
    v-motion
    :initial="{ x: 60, opacity: 0 }"
    :enter="{ x: 0, opacity: 1, transition: { duration: 500, delay: 100 } }"
    class="panel-card cool"
  >
    <div class="card-tag">审批协同</div>
    <h3>材料预审与要点抽取</h3>
    <p>对申请材料进行缺漏识别，减少人工反复沟通。</p>
  </div>
 
  <div v-click class="panel-card olive">
    <div class="card-tag">监管预警</div>
    <h3>风险信号联动</h3>
    <p>整合投诉、舆情、执法记录，提前发现异常趋势。</p>
  </div>
 
  <div v-click class="panel-card ink">
    <div class="card-tag">内部办公</div>
    <h3>公文助手与知识检索</h3>
    <p>在授权边界内进行拟稿、摘要、归档与知识问答。</p>
  </div>
</div>
 
<v-click>
 
<div class="bottom-note mt-6">
  核心价值：更快响应、更稳合规、更可追溯。
</div>
 
</v-click>
 
---
layout: center
routeAlias: gov-flow
---
 
# 从诉求到办结的协同流程
 
```mermaid {scale: 0.9}
flowchart LR
    A[群众提问/诉求] --> B[OpenClaw意图识别]
    B --> C{场景分流}
    C -->|政策咨询| D[知识库检索]
    C -->|事项办理| E[材料核验]
    C -->|风险预警| F[多源信号聚合]
    D --> G[答复草案]
    E --> H[预审意见]
    F --> I[处置建议]
    G --> J[人工复核]
    H --> J
    I --> J
    J --> K[正式反馈与留痕]
```
 
<div class="flow-caption">
  <span>流程图能力</span>
  <span>人机协同闭环</span>
  <span>全程保留复核节点</span>
</div>
 
---
layout: default
routeAlias: react-cockpit
---
 
# React 驾驶舱
 
<div class="flex items-start gap-6 mt-6">
  <div class="w-85">
    <p class="section-kicker">本页通过 <code>slidev-addon-react</code> 挂载 React 组件</p>
    <h2 class="mt-2">用 Hooks 做交互式场景沙盘</h2>
    <div class="mt-4 grid gap-3">
      <div v-click class="panel-card soft">实时切换咨询、审批、监管模式</div>
      <div v-click class="panel-card soft">通过状态驱动评分环、趋势柱和事件流</div>
      <div v-click class="panel-card soft">展示适合在 Slidev 中嵌入的高级组件能力</div>
    </div>
  </div>
  <div class="flex-1">
    <React is="GovernanceCockpit" />
  </div>
</div>
 
---
layout: default
routeAlias: capability-map
transition: view-transition
comark: true
---
 
# 政务能力全景图
 
<div class="map-toolbar">
  <span class="section-kicker">插件演示：使用底部导航栏的 Zoom 控件放大页面</span>
  <Link to="approval-detail" title="直接跳到审批局部页" class="quick-link" />
</div>
 
<div class="capability-map">
  <div class="map-card view-card policy-card">
    <div class="map-label">政策服务</div>
    <strong>政策问答</strong>
    <span>解读、比对、答复草案</span>
  </div>
  <div class="map-card view-card hotline-card">
    <div class="map-label">热线中心</div>
    <strong>诉求分拨</strong>
    <span>意图识别、工单归类、优先级排序</span>
  </div>
  <div class="map-card view-card approval-card focus-token">
    <div class="map-label">审批中枢</div>
    <strong class="focus-title">材料预审</strong>
    <span>缺件识别、规则校验、要点抽取</span>
  </div>
  <div class="map-card view-card risk-card">
    <div class="map-label">监管协同</div>
    <strong>风险预警</strong>
    <span>投诉、舆情、执法记录联动</span>
  </div>
 
  <div class="map-connector connector-a"></div>
  <div class="map-connector connector-b"></div>
  <div class="map-connector connector-c"></div>
</div>
 
<div class="bottom-note mt-4">
  先看全局业务版图，再聚焦审批中枢的局部流程。
</div>
 
---
layout: default
routeAlias: approval-detail
transition: view-transition
comark: true
---
 
# 审批局部放大页
 
<div class="detail-shell">
  <div class="detail-main focus-token">
    <div class="map-label">审批中枢 / 局部视角</div>
    <h2 class="focus-title">材料预审工作台</h2>
    <p class="muted mt-2">从全景图切入到单一场景：用同一能力底座支撑受理、核验、反馈三个动作。</p>
 
    <div class="detail-steps">
      <div class="detail-step">
        <span>01</span>
        <strong>自动抽取</strong>
        <small>识别证照、表单、附件要点</small>
      </div>
      <div class="detail-step">
        <span>02</span>
        <strong>规则比对</strong>
        <small>校验完整性与政策约束</small>
      </div>
      <div class="detail-step">
        <span>03</span>
        <strong>人工确认</strong>
        <small>一键生成补正意见</small>
      </div>
    </div>
  </div>
 
  <div class="detail-side panel-card soft">
    <div class="card-tag">局部收益</div>
    <ul class="mini-list">
      <li>平均预审时间缩短</li>
      <li>补件沟通更标准</li>
      <li>留痕更完整、可审计</li>
    </ul>
    <Link to="closing" title="查看结论" class="quick-link mt-4 inline-flex" />
  </div>
</div>
 
---
layout: center
routeAlias: closing
transition: fade-out
---
 
# 演示结论
 
<div class="closing-card">
  <p>这份 demo 已完整覆盖：</p>
  <div class="closing-grid">
    <div>导航与页间跳转</div>
    <div>点击动效与页面转场</div>
    <div>Mermaid 流程图</div>
    <div>React 高级交互组件</div>
    <div>插件缩放与全局到局部</div>
  </div>
  <p class="muted mt-5">启动后可直接演示，也可以继续替换为真实政务数据与案例。</p>
</div>

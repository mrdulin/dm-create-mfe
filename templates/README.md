# {{projectName}}

由 `@d-matrix/create-mfe` 生成的 Module Federation 子应用骨架。构建、MF 与本地开发配置由 `@d-matrix/mf-preset` 提供，本仓库只声明身份参数。

## 迁移业务代码

生成产物中以下文件是占位桩，迁移业务代码时直接覆盖：

- `src/Page.tsx` — 页面组件
- `src/enums/reducerKey.ts` — slice key
- `src/store/reducer.ts` — reducer
- `src/components/antd/empty/index.tsx` — 空态组件（占位示例，迁移时替换为宿主同款实现）

`src/types/`、`src/hooks/`、`src/assets/` 是空目录，各有一个 `.gitkeep`，等待业务代码填充；`src/__tests__/structure.test.ts` 是生成即带的样式隔离/全局配置契约测试。迁移后的业务组件统一放 `src/components/`，不建 `views/` 或 `containers/`；测试文件（`*.test.ts(x)` / `*.spec.ts(x)`）统一放 `src/__tests__/`，`test-setup.ts` 留在 `src/`。

`src/App.tsx`、`src/export-app.tsx`、`src/global-ui-config.ts`、`src/standalone.tsx`、`src/index.html` 是入口骨架，保留其挂载契约（直连宿主类型桶 `dmWebHost/common` 取 store/injectReducer/history 同一实例、`dmWebHost/components` 取 `HostRuntimeProvider`、MF name 与 Tailwind 作用域锚点同名）；`AppProps` 只声明业务入参（如 `pageType`/`type`/`id`），不接收 `store` / `injectReducer` / `history` 等工程依赖 prop。架构溯源见宿主 `docs/adr/README.md`（0062 → 0061 → 0060）与 `apps/main/src/modules/bond/routes/CONTEXT.md`。模板入口只使用 `@dm/dmui-v4` 与 antd 4 locale（`antdV4`），不预装 `antd` v3、不 import `antd`。

业务代码迁移后若仍使用 `antd` v3 组件（如 `Table`），必须自行安装 `antd@3.25.0`，并在 `App.tsx` 的 dmui-v4 `ConfigProvider` **外层**补 antd v3 `ConfigProvider`（`antd/lib/locale-provider/zh_CN` + `renderEmpty={() => <Empty />}` + `getPopupContainer`）；dmui-v4 的 `ConfigProvider` 属于 antd v4 context，不会作用到 antd v3 组件，漏配的典型表现是表格空数据时显示 `No Data` 而不是「暂无数据」。同时把占位的 `src/components/antd/empty/index.tsx` 替换为宿主同款空态组件（图标 + 暂无数据），并迁移其图标与自包含主题样式。

## 样式锚点

`src/variables.scss` 定义锚点变量 `$mfe-anchor-class`（值 `.{{mfName}}`，与根元素 className 同源）与两个锚点 mixin，是样式锚点的唯一来源：`mfe-anchor` 保持锚点内类名为 CSS Module 局部类（覆盖本地组件样式），`mfe-global-anchor` 让锚点内类名按全局类处理（迁宿主 antd / dm- 组件全局样式）。其他样式文件通过 `@use "@/variables" as *;` 引用，并按场景 `@include mfe-anchor { ... }` / `@include mfe-global-anchor { ... }`；注释示例与不用 mixin 的场景见 `src/variables.scss`，全局类示例见 `src/components/antd/empty/styles.scss`。禁止在各样式文件硬编码锚点类名，也禁止依赖宿主全局样式（如 `.dm-empty-icon`、`.ant-empty-description`、`.dm-icon-text-*`、`html[theme] body ...`）；主题覆盖保留 `html[theme="black"]` / `html[theme="dark"]` 前缀并挂在锚点内。所有 `:global` 块必须挂在锚点或模块 hash 父级下：`:global { body { .foo { ... } } }` 与 `html[theme] .hash` 即使能通过构建期 `RemoteCssGuard`，仍属未隔离的全局规则；本地 hash 类内部的 `:global { .ant-* { ... } }` 已隔离，不需要再包 mixin。业务实际渲染的宿主自定义图标/全局 class 样式必须逐个迁入子应用并锚点化，不能只迁 `Empty` / `.dm-icon-colored-023`。

入口 `src/global-ui-config.ts` 只保留 `anchorRef` / `getAnchorContainer`，禁止在模块顶层调用 `message.config` / `notification.config`：`@dm/dmui-v4` 是共享单例，全局 `maxCount` / `duration` / `getContainer` 会改写宿主与其他应用的配置，弹层容器由 `ConfigProvider.getPopupContainer` 控制。需要控制 message 时长时在调用级传 `duration`。

模板基线 preset 为 `@d-matrix/mf-preset@0.13.0`（在 `0.12.3` 基础上将 `react-contexify` 纳入共享单例基线，修复宿主内嵌子应用右键菜单静默失效）。迁移完成后除 `pnpm build` 外，还需执行 skill 的 `verify-style-isolation.mjs <子应用根目录>` 校验锚点隔离与全局配置禁令。共享与状态型单例依赖（如 `react-dnd` / `react-dnd-html5-backend` / `react-contexify`）由 preset 共享基线统一提供，应用侧不在 `rspack.config.js` 自行声明 shared；业务代码实际 import 时仍按需安装，模板不预装业务包。

## 子应用路由

`src/Page.tsx` 默认带两个示例路由 `{{routeBase}}/example` 与 `{{routeBase}}/example/detail` 及两个 `<Link>`。生成时 `{{routeBase}}` 默认为 `/demo`，可用 `--route-base /bond/my-module` 覆盖；生成后按宿主完整路径修改。桥接与 standalone 模式都从 `dmWebHost/common` 取宿主同一份 history 单例（见宿主 ADR 0062），共用同一份 v5 Router 壳。示例中的 `<Link>` 只演示路由渲染；接入有 Tab 元数据的宿主页面时，跳转/菜单点击必须改成调用宿主暴露的 `dmWebHost/common` 的 `updateTab`，否则地址栏会变但 Tab 路径不会同步。不要启用 `enableBridgeRouter`：宿主为 hash history，bridge 自动推导的 basename 与 `BrowserRouter` 的路径语义不匹配。

`package.json` 只预装骨架可编译可构建所必需的依赖。`antdV4` 用于 dmui-v4 的中文 locale，`lodash-es` 用于补齐 dmui-v4 ESM 产物未声明的 import。业务代码用到 `echarts`、`ahooks`、`react-dnd`、`i18next` 等包时，由业务侧自行加到本仓库的 `dependencies` 并重新安装。

## 启动

```bash
pnpm install
pnpm gen:cert   # 仅 certs/ 为空时首次执行；已有证书请跳过并直接复制 certs/ 目录
pnpm dev
```

`pnpm dev` 启动独立页面（standalone 模式，保留 HTML 与全局样式）；`pnpm dev:remote` 启动宿主内嵌联调（remote 模式）；`pnpm build` 产出 remote 模式交付物。构建模式由 `@d-matrix/mf-preset@0.13.0` 要求，`rspack.config.js` 从 `MF_BUILD_MODE` 显式传参。`dev` / `dev:remote` 通过 `NODE_TLS_REJECT_UNAUTHORIZED=0` 放行宿主自签证书，仅作用于本地联调进程。

本地开发证书位于 `certs/<域名>.key/.crt`，`rspack serve` 必须读到证书才能启动，缺失会直接报错；`certs/` 已 gitignore，禁止提交。已有共享证书副本时直接把它复制到本仓库 `certs/`，不要执行 `pnpm gen:cert`；`certs/` 为空时执行一次 `pnpm gen:cert`（调用 `@d-matrix/mf-preset` 的 `mf gen:cert --if-empty`，目标目录已有任何 `.crt`/`.key` 即报错不覆盖）生成第一套证书，再把 `certs/` 复制给其他项目复用同一套证书。把域名解析到 `127.0.0.1` 并让浏览器信任该证书。`.env` 已由脚手架按 `.env.example` 生成（已 gitignore，丢失时手工复制 `.env.example`）；工厂只读取 `.env`、不读 `.env.example`。本地域名、端口与环境变量见 `.env.example`；`CONFIG_ENV` 取 `dev` / `qa` / `uat` / `prod`。

## 校验

```bash
pnpm type-check
pnpm test:run
pnpm build
```

`test:run` 会执行生成即带的 `src/__tests__/structure.test.ts`（样式锚点与无全局 `message.config` 契约）；脚本带 `--passWithNoTests` 仅为兼容删除测试后的场景。`rewrite-env` 是发布期脚本，由 `@d-matrix/mf-preset` 在 `pnpm build` 时把 `postbuild.js` 复制进产物目录后才可调用。

# {{projectName}}

由 `@d-matrix/create-mfe` 生成的 Module Federation 子应用骨架。构建、MF 与本地开发配置由 `@d-matrix/mf-preset` 提供，本仓库只声明身份参数。

## 迁移业务代码

生成产物中以下文件是占位桩，迁移业务代码时直接覆盖：

- `src/Page.tsx` — 页面组件
- `src/enums/reducerKey.ts` — slice key
- `src/store/reducer.ts` — reducer
- `src/components/antd/empty/index.tsx` — 空态组件

`src/types/`、`src/hooks/`、`src/assets/`、`src/__tests__/` 是空目录，各有一个 `.gitkeep`，等待业务代码填充。迁移后的业务组件统一放 `src/components/`，不建 `views/` 或 `containers/`；测试文件（`*.test.ts(x)` / `*.spec.ts(x)`）统一放 `src/__tests__/`，`test-setup.ts` 留在 `src/`。

`src/App.tsx`、`src/export-app.tsx`、`src/global-ui-config.ts`、`src/standalone.tsx`、`src/index.html` 是入口骨架，保留其挂载契约（宿主 store 注入、MF name 与 Tailwind 作用域锚点同名）；入口约定 `history` prop，业务入参由迁移后的页面自行声明。入口只使用 `@dm/dmui-v4` 与 antd 4 locale（`antdV4`），不引入 antd v3 的 ConfigProvider 与样式。

## 子应用路由

`src/Page.tsx` 默认带两个示例路由 `{{routeBase}}/example` 与 `{{routeBase}}/example/detail` 及两个 `<Link>`。生成时 `{{routeBase}}` 默认为 `/demo`，可用 `--route-base /bond/my-module` 覆盖；生成后按宿主完整路径修改。桥接模式下 `history` 由宿主通过 bridge prop 传入，standalone 模式由入口用 `createHashHistory()` 创建，两者共用同一份 v5 Router 壳。示例中的 `<Link>` 只演示路由渲染；接入有 Tab 元数据的宿主页面时，跳转/菜单点击必须改成调用宿主暴露的 `dmWebHost/common/tab` 的 `updateTab`，否则地址栏会变但 Tab 路径不会同步。不要启用 `enableBridgeRouter`：宿主为 hash history，bridge 自动推导的 basename 与 `BrowserRouter` 的路径语义不匹配。

`package.json` 只预装骨架可编译可构建所必需的依赖。`antdV4` 用于 dmui-v4 的中文 locale，`lodash-es` 用于补齐 dmui-v4 ESM 产物未声明的 import。业务代码用到 `echarts`、`ahooks`、`react-dnd`、`i18next` 等包时，由业务侧自行加到本仓库的 `dependencies` 并重新安装。

## 启动

```bash
pnpm install
cp .env.example .env
pnpm gen:cert
pnpm dev
```

`pnpm dev` 启动独立页面（standalone 模式，保留 HTML 与全局样式）；`pnpm dev:remote` 启动宿主内嵌联调（remote 模式）；`pnpm build` 产出 remote 模式交付物。构建模式由 `@d-matrix/mf-preset@0.7.2` 要求，`rspack.config.js` 从 `MF_BUILD_MODE` 显式传参。`dev` / `dev:remote` 通过 `NODE_TLS_REJECT_UNAUTHORIZED=0` 放行宿主自签证书，仅作用于本地联调进程。

`gen:cert` 从 `.env` 的 `LOCAL_DEV_HOSTS` 读取全部域名并生成 `certs/<域名>.key/.crt`；`rspack serve` 必须读到证书才能启动，缺失会直接报错。生成后需把域名解析到 `127.0.0.1` 并让浏览器信任自签证书。必须先 `cp .env.example .env`（`.env` 已 gitignore，工厂只读取它、不读 `.env.example`），再跑 `pnpm gen:cert`。本地域名、端口与环境变量见 `.env.example`；`CONFIG_ENV` 取 `dev` / `qa` / `uat` / `prod`。

## 校验

```bash
pnpm type-check
pnpm test:run
pnpm build
```

`test:run` 使用 `--passWithNoTests`：迁移业务用例前产物没有测试文件，脚本仍以退出码 0 结束；新增用例后照常执行。`rewrite-env` 是发布期脚本，由 `@d-matrix/mf-preset` 在 `pnpm build` 时把 `postbuild.js` 复制进产物目录后才可调用。

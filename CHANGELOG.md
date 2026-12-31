# @d-matrix/create-mfe

## 0.4.13

### Patch Changes

- 26c2a14: 模板入口改为从宿主顶层类型桶 expose 导入（`dmWebHost/common` 取 `store`/`injectReducer`/`history`、`dmWebHost/components` 取 `HostRuntimeProvider`），`@mf-types/dmWebHost/` 占位改为 `components`/`common`/`hooks`/`enums`/`store` 五个顶层类型桶；`vitest.config.ts` 用精确正则把五个 `dmWebHost/<type>` alias 到新增的 `src/__mocks__/host-common.ts` stub，并同步模板测试与维护文档。

## 0.4.12

### Patch Changes

- 3dc285e: 模板 `@d-matrix/mf-preset` 升级到 `0.13.0`（共享依赖基线新增 `react-contexify` 单例，修复宿主内嵌子应用右键菜单静默失效），并同步模板依赖、锁文件、版本断言与 README/维护文档基线说明。

## 0.4.11

### Patch Changes

- 829d1fb: README 只保留使用方法，模板维护与同步、发布、验证记录移至 docs/ 下；`files` 增加 `docs/*.md` 使 npm 页面上的文档链接有效

## 0.4.10

### Patch Changes

- 6c9274e: 模板 `src/App.tsx` 改为只引入 `tailwindcss/utilities.css`：remote 构建会排除 `tailwindcss/tailwind.css`，导致 `tailwind.config.js` 的 `important` 锚点不生效、生产环境 utility 只能命中宿主的裸全局规则；只引入 utilities 可让锚点生效且不重复注入 base/preflight。

## 0.4.9

### Patch Changes

- 模板新增 `gen:cert`（`mf gen:cert --if-empty`）与根 `.env` 自动生成：脚手架生成项目时直接写一份与 `.env.example` 同内容的 `.env`，证书优先复制共享证书目录的 `certs/`，仅在 `certs/` 为空时执行一次 `pnpm gen:cert` 首次生成后再把 `certs/` 复制给其他项目复用；模板 `@d-matrix/mf-preset` 升级到 `0.12.3`（含 `--if-empty`），同步更新 README、CONTEXT、ADR 0006 与测试。

## 0.4.8

### Patch Changes

- a56f93d: 模板 `@d-matrix/mf-preset` 升级到 `0.12.2`（修复 `dev:remote` 下 `postbuild.js` 拷贝触发 `ENOENT`），并同步模板依赖、锁文件、版本断言与 README 基线说明。

## 0.4.7

### Patch Changes

- 339caeb: 模板 `@d-matrix/mf-preset` 升级到 `0.12.1`（含宿主 remote 按部署槽运行时解析与 CSS 产物 `[name].[contenthash:8].css` 命名，避免 CDN 长期缓存旧 `styles.css`），并同步模板依赖、锁文件、版本断言与 README 基线说明。

## 0.4.6

### Patch Changes

- a52b4c9: 模板移除 `gen:cert` npm script 与 README 中的兼容保留说明：证书统一在项目外共享证书目录用 preset CLI `npx mf gen:cert` 一次生成，再用 `sync:cert` 分发到各应用，模板不再引导在应用仓库内执行证书生成。

## 0.4.5

### Patch Changes

- af2ca3b: 模板 `@d-matrix/mf-preset` 升级到 `0.11.1`（含 `react-dnd` / `react-dnd-html5-backend` 共享单例基线与 `remote-css-guard` 转义 CSS Module 类名修复），并在模板 README 说明共享基线依赖由 preset 统一提供、应用侧不自行声明 shared。

## 0.4.4

### Patch Changes

- 8f5ff9d: 模板新增锚点 mixin：`src/variables.scss` 定义 `mfe-anchor` 与 `mfe-global-anchor` 并附全场景注释示例，空态样式示例改用 `mfe-global-anchor`；同步模板样式隔离契约测试与 README/CONTEXT 说明。

## 0.4.3

### Patch Changes

- ec75fae: 模板移除 `global-ui-config.ts` 的全局 `message.config`，`@d-matrix/mf-preset` 升级到 0.9.5，并新增样式隔离契约测试与说明。

## 0.4.2

### Patch Changes

- 模板修复 vitest 的 `.scss` alias（整段匹配并指向绝对路径），新增 `src/variables.scss` 锚点变量与空态锚点样式示例，并在模板 README/CONTEXT 说明：业务保留 antd v3 组件时必须补 antd v3 `ConfigProvider` 与宿主同款中文空态，样式不得依赖宿主全局样式。

## 0.4.1

### Patch Changes

- 642d301: 脚手架内置模板的 `@d-matrix/mf-preset` 从 `0.9.2` 升至 `0.9.3`：新生成的子应用默认依赖、锁文件与模板 README 说明、`test/template.test.js` 版本断言同步更新。

## 0.4.0

### Minor Changes

- 67809fd: 模板对齐宿主 ADR 0062 的 exposes 直连契约：`App` 直连 `dmWebHost/common/store` 与 `dmWebHost/common/history`，`AppProps` 只保留业务参数，不再经 Bridge props 注入工程依赖；standalone 不再自建 hash history；新增 `@mf-types/dmWebHost/common/history.d.ts` 最小类型桩；`@d-matrix/mf-preset` 升至 `0.9.2`；文档同步共享证书分发与直连 exposes 说明。

## 0.3.2

### Patch Changes

- c765288: 脚手架模板的 `dev` / `dev:remote` 脚本显式设置 `NODE_TLS_REJECT_UNAUTHORIZED=0`，本地联调自签证书不再依赖 preset 工厂改写进程环境。

## 0.3.1

### Patch Changes

- 7ec9d73: 脚手架模板的 `@d-matrix/mf-preset` 从 0.7.0 升到 0.7.2：新生成的子应用不再开启 `dts.generateTypes`，避免无人消费的类型生成拖慢构建。模板 README 与 `test/template.test.js` 的版本断言同步更新。

## 0.3.0

### Minor Changes

- 脚手架模板对齐 `@d-matrix/mf-preset@0.7.0`：移除 `rspack.config.js` 的 `DEV_HOSTS`，本地域名唯一来源改为生成产物 `.env` 的 `LOCAL_DEV_HOSTS`（写入 dev/qa/uat/prod 四个环境的实际值），新增 `gen:cert` 脚本与证书生成步骤；模板依赖的 preset 升至 0.7.0。

## 0.2.0

### Minor Changes

- 33bbaa4: 脚手架模板默认支持子应用自有 React 路由：新增 `routeBase` 参数与示例 `<Route>`/`<Link>`，约定宿主 `history` prop 与 standalone hash history，并收紧路径前缀校验。

## 0.1.2

### Patch Changes

- 5d26d2f: 脚手架模板移除业务语义：`Page` 改为零 props，`App` 只保留宿主 store 注入并使用占位 reducer key；删除 `PageType` 枚举，清理机构持仓命名与文档中的业务契约描述。

## 0.1.1

### Patch Changes

- 首次发布因 registry 403 中断并占用 0.1.0 staged 版本，改用 0.1.1 发布。

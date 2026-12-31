# 模板维护与同步

## 开发

```bash
pnpm install
pnpm test
```

测试使用 `node:test`，不依赖网络。模板文件的变更直接改 `templates/`；同步检查清单见下方。

## 模板维护与同步

内置模板保留的入口文件与基础设施：

- `package.json`（只保留骨架实际 import 的依赖，版本锁定为模板验证时的值，另加 `engines.node` 与 `packageManager`）、`pnpm-lock.yaml`、`tsconfig.json`、`rspack.config.js`、`vitest.config.ts`、`tailwind.config.js`、`postcss.config.js`
- `.env.example`（生成时同时在根写一份 `.env`）、`.npmrc`、`.gitignore`、`scripts/node18-file-polyfill.cjs`
- `package.json` 的 `gen:cert`（`mf gen:cert --if-empty`）与脚手架结束提示的 `pnpm gen:cert`
- `src/App.tsx`、`src/export-app.tsx`、`src/global-ui-config.ts`、`src/standalone.tsx`、`src/standalone.css`、`src/index.html`、`src/test-setup.ts`
- `src/variables.scss`（`$mfe-anchor-class` 锚点变量 + `mfe-anchor` / `mfe-global-anchor` 锚点 mixin 与全场景注释示例）与 `src/components/antd/empty/index.tsx` + `styles.scss`（空态占位与 `mfe-global-anchor` 样式示例）
- `src/__tests__/structure.test.ts`（样式锚点与禁用全局 `message.config` 契约测试）；`src/types/` / `src/hooks/` / `src/assets/` 空目录各含 `.gitkeep`，`src/__tests__/` 保留 `.gitkeep`
- `src/global-ui-config.ts` 只保留 `anchorRef` / `getAnchorContainer`，不得在模块顶层调用 `message.config` / `notification.config`（共享单例配置会跨应用生效）；模板 preset 基线为 `@d-matrix/mf-preset@0.13.0`（在 `0.12.3` 基础上新增 `react-contexify` 共享单例，修复宿主内嵌子应用右键菜单静默失效）
- `@mf-types/dmWebHost/{components,common,hooks,enums,store}.d.ts` 五个顶层类型桶最小占位；`src/__mocks__/host-common.ts` 是 vitest 统一 stub（`vitest.config.ts` 用精确正则把 5 个 `dmWebHost/<type>` alias 到该文件）

同步检查清单（模板或工具链变更时核对）：

1. `package.json` 只保留骨架可编译可构建所必需的包，版本与模板验证时的值一致；新增包必须有模板代码直接 import，或补齐 `@dm/dmui-v4` 未声明的运行时依赖。业务可能用到的包不预装。`test/template.test.js` 的版本表与 npm scripts 断言必须随模板同步更新。锁文件变更时，把模板复制到临时目录、把 `name` 换成合法值、按规则 5 把无点文件名映射回原名，跑 `pnpm install --lockfile-only` 后把 `pnpm-lock.yaml` 复制回 `templates/`。
2. `rspack.config.js` 的 `createSubAppRspackConfig` 调用形态（不含域名声明）；本地域名来自 `.env.example` 中预填的 `LOCAL_DEV_HOSTS` 全部 4 个环境实际值。`gen:cert` script 固定为 `mf gen:cert --if-empty`，模板根 `.env.example` 在生成时由 `src/render.js` 的 `GENERATED_COPIES` 额外写一份 `.env`。
3. 四个入口文件的 import 契约：从类型桶 `dmWebHost/components`（`HostRuntimeProvider`）与 `dmWebHost/common`（`store` / `injectReducer` / `history`）具名导入；模板 `AppProps` 不声明工程依赖 props，只保留业务参数。新增宿主 expose 类型桶时同步补 `@mf-types/dmWebHost/<type>.d.ts` 顶层最小类型桩、`vitest.config.ts` alias 正则、`src/__mocks__/host-common.ts` 对应导出，并更新 `test/template.test.js` 的 expected 列表与断言。
4. 新增的可参数化值必须同时加入 `src/render.js` 的 `PLACEHOLDERS` 与 `src/cli.js` 的 `derive...` 默认值。
5. 模板中的 `.npmrc` / `.gitignore` / `.gitkeep` 以 `npmrc` / `gitignore` / `gitkeep` 存放（npm 打包会忽略点文件），由 `src/render.js` 的 `FILENAME_MAP` 在生成时映射回原名，不要改回点文件名。

脚手架模板独立维护，不从外部项目自动同步（跨仓库路径依赖脆弱）。

# @d-matrix/create-mfe

dm-web 微前端子应用脚手架。生成结构一致、只含通用模板代码的子应用仓库，业务代码由使用方迁移。

## 使用

```bash
npm create @d-matrix/mfe@latest dm-mfe-my-module
# 或
pnpm create @d-matrix/mfe@latest dm-mfe-my-module
```

参数：

- `<projectName>`：目标目录名，同时写入 `package.json` 的 `name`。
- `--yes` / `-y`：使用派生默认值，跳过交互。
- `--install`：生成后执行 `pnpm install`。
- `--route-base <path>`：示例路由的完整路径前缀，如 `/bond/my-module`；默认 `/demo`。

目标目录必须为空；脚手架不做覆盖。

交互会确认三个应用身份参数；路由前缀通过 `--route-base` 指定：

| 参数 | 用途 | 默认值 |
|---|---|---|
| `projectName` | 目录名、`package.json.name` | 位置参数 |
| `mfName` | MF 容器名、`uniqueName`、Tailwind 作用域锚点 | 从项目名派生，如 `mfeDemoModule` |
| `displayName` | `index.html` title、`package.json.description` | 从项目名派生 |
| `routeBase` | 生成模板中示例路由的完整路径前缀 | `/demo` |

生成产物中只保留入口骨架与必要基础设施，业务代码位置由占位桩占据。详见生成仓库内的 `README.md`。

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
- `src/global-ui-config.ts` 只保留 `anchorRef` / `getAnchorContainer`，不得在模块顶层调用 `message.config` / `notification.config`（共享单例配置会跨应用生效）；模板 preset 基线为 `@d-matrix/mf-preset@0.12.3`（在 `0.12.2` 基础上支持 `gen:cert --if-empty` 仅在空目录首次生成证书，以及 CLI 路径不加载构建依赖）
- `@mf-types/dmWebHost/{common/store.d.ts, common/history.d.ts, components/host-runtime/HostRuntimeProvider.d.ts}` 最小类型占位

同步检查清单（模板或工具链变更时核对）：

1. `package.json` 只保留骨架可编译可构建所必需的包，版本与模板验证时的值一致；新增包必须有模板代码直接 import，或补齐 `@dm/dmui-v4` 未声明的运行时依赖。业务可能用到的包不预装。`test/template.test.js` 的版本表与 npm scripts 断言必须随模板同步更新。锁文件变更时，把模板复制到临时目录、把 `name` 换成合法值、按规则 5 把无点文件名映射回原名，跑 `pnpm install --lockfile-only` 后把 `pnpm-lock.yaml` 复制回 `templates/`。
2. `rspack.config.js` 的 `createSubAppRspackConfig` 调用形态（不含域名声明）；本地域名来自 `.env.example` 中预填的 `LOCAL_DEV_HOSTS` 全部 4 个环境实际值。`gen:cert` script 固定为 `mf gen:cert --if-empty`，模板根 `.env.example` 在生成时由 `src/render.js` 的 `GENERATED_COPIES` 额外写一份 `.env`。
3. 四个入口文件的 import 契约（宿主 exposes key、直连 store/history）；模板 `AppProps` 不声明工程依赖 props，只保留业务参数。新增宿主 expose 时同步补 `@mf-types` 最小类型桩并更新 `test/template.test.js` 的 expected 列表。
4. 新增的可参数化值必须同时加入 `src/render.js` 的 `PLACEHOLDERS` 与 `src/cli.js` 的 `derive...` 默认值。
5. 模板中的 `.npmrc` / `.gitignore` / `.gitkeep` 以 `npmrc` / `gitignore` / `gitkeep` 存放（npm 打包会忽略点文件），由 `src/render.js` 的 `FILENAME_MAP` 在生成时映射回原名，不要改回点文件名。

脚手架模板独立维护，不从外部项目自动同步（跨仓库路径依赖脆弱）。

## 发布

复制 `.env.example` 为 `.env`，填入 `NPM_AUTHTOKEN`。发布入口只支持 `npm run release`；先 `npm run changeset` 生成变更集，再 `npm run version:packages`，最后 `npm run release`。直接 `npm publish` 不会加载 `.env`，不在支持范围内。

`@d-matrix` scope 指向 npmjs，以 public access 发布，内部镜像可正常拉取。

## 验证记录

| 命令 | 结果 |
|---|---|
| `pnpm install --frozen-lockfile` | 退出码 0；Node 18.20.8 / pnpm 8.6.5 |
| `pnpm test` | 退出码 0；轻量层覆盖参数派生、占位符替换、真实模板生成与骨架依赖白名单 |
| `node bin/create-mfe.js dm-mfe-demo --yes` | 退出码 0；无占位符残留 |
| 生成项目 `pnpm type-check` | 退出码 0 |
| 生成项目 `pnpm test:run` | 退出码 0；执行模板自带样式隔离/全局配置契约测试 |
| 生成项目 `pnpm build` | 退出码 0；生成 `remoteEntry.js` 与 `mf-manifest.json` |
| 生成项目 `pnpm gen:cert` | 首次在空 `certs/` 生成全部域名证书，再次执行报错退出且不覆盖（依赖含 `--if-empty` 的 preset） |

完整层脚本：`pnpm smoke:full`（本地按需，需访问内部镜像）。

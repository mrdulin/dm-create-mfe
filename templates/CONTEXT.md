# Sub-app Context

由 `@d-matrix/create-mfe` 生成的子应用骨架的通用词汇。迁移业务代码后，按实际领域补充术语。

## Language

**子应用**：本仓库生成的 Module Federation 应用，可被宿主通过 Bridge 挂载，也可独立启动。
_Avoid_: 微前端模块、remote 模块

**宿主运行时**：由宿主通过 MF exposes 提供的 Provider、store 与工具；子应用不提供实现，只保留 import 契约。
_Avoid_: 本地依赖、npm 包依赖

**作用域锚点**：与 MF name 同名的根元素，限定 Tailwind utility 只在本子应用 DOM 子树内生效。
_Avoid_: 样式前缀、全局 reset

**构建身份配置**：`rspack.config.js` 中的 `DEV_HOSTS`、`uniqueName`，由脚手架写入且不在运行时参数化，区分同一宿主下的不同子应用。`mfName` 是生成时的应用身份参数，不属于本条。
_Avoid_: 应用身份参数、环境变量、应用配置

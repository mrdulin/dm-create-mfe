# Sub-app Context

由 `@d-matrix/create-mfe` 生成的子应用骨架的通用词汇。迁移业务代码后，按实际领域补充术语。

## Language

**子应用**：本仓库生成的 Module Federation 应用，可被宿主通过 Bridge 挂载，也可独立启动。
_Avoid_: 微前端模块、remote 模块

**宿主运行时**：由宿主通过 MF exposes 提供的 Provider、store、history 与工具；子应用不提供实现，直连 exposes（见宿主 ADR 0062），不接收工程依赖 props。
_Avoid_: 本地依赖、npm 包依赖、通过 bridge prop 注入 store/history

**作用域锚点**：与 MF name 同名的根元素，限定 Tailwind utility 只在本子应用 DOM 子树内生效；SCSS 锚点类名统一放在 `src/variables.scss` 的 `$mfe-anchor-class`，其他样式文件 `@use` 引用，禁止硬编码或依赖宿主全局样式。
_Avoid_: 样式前缀、全局 reset

**锚点 mixin**：`src/variables.scss` 导出的两个 SCSS mixin：`mfe-anchor` 保持块内类名为 CSS Module 局部类，`mfe-global-anchor` 把块内类名按全局类处理；两者用于把样式块收进作用域锚点。
_Avoid_: 作用域包装器、前缀函数

**构建身份配置**：`rspack.config.js` 中的 `uniqueName`，由脚手架写入且不在运行时参数化，区分同一宿主下的不同子应用。`mfName` 是生成时的应用身份参数，`LOCAL_DEV_HOSTS` 是生成产物 `.env` 里的本地域名唯一来源，均不属于本条。
_Avoid_: DEV_HOSTS、应用身份参数、应用配置

**本地域名唯一来源**：生成产物 `.env` 的 `LOCAL_DEV_HOSTS`，按 `CONFIG_ENV` 取 host；dev serve 的 host、remote URL 与本地证书文件名都从这里推导，未配置即报错，没有内置回落。证书优先复用共享证书目录（复制到 `certs/`），`certs/` 为空时可执行一次 `pnpm gen:cert` 首次生成。
_Avoid_: DEV_HOSTS、个人覆盖、团队默认域名

**宿主路由**：宿主拥有 URL 完整路径与 Tab 元数据；history 单例经 `dmWebHost/common/history` expose 直连获取。
_Avoid_: 子应用改写宿主 URL 结构、basename 自动推导

**子应用路由**：子应用用宿主 history 声明 `<Route>` 并选择渲染页面；路径是宿主完整路径。
_Avoid_: 第二份 history、view prop、子应用自行维护 Tab 元数据

**路由前缀**：生成时写入的 `{{routeBase}}`，是示例路由的完整路径公共前缀，生成后按宿主路径修改。
_Avoid_: basename 同步、运行时拼接前缀

# @d-matrix/create-mfe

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

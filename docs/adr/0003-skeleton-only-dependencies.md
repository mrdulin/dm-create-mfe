# 模板只预装骨架依赖

内置模板的 `package.json` 只保留骨架可编译可构建所必需的包（`react`、`react-dom`、`react-redux`、`redux`、`@dm/dmui-v4`、`antdV4`、`@module-federation/bridge-react`、`lodash-es` 及构建/测试工具），不预装业务代码「可能用到」的包。业务侧迁移代码时自行安装其依赖。`antdV4` 例外保留是因为 `@dm/dmui-v4` 的 `ConfigProvider`（不是已移除的 antd v3 `ConfigProvider`）需要 antd 4 的中文 locale；`lodash-es` 例外保留是因为 `@dm/dmui-v4@1.4.6` 的 ESM 产物直接 import 它却未在其 `package.json` 声明，pnpm 严格隔离下不显式安装会导致构建失败。这样产物依赖面最小、安装更快；代价是业务侧需要自行补依赖，而不是开箱即有全套参考项目依赖。

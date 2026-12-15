---
"@d-matrix/create-mfe": minor
---

模板对齐宿主 ADR 0062 的 exposes 直连契约：`App` 直连 `dmWebHost/common/store` 与 `dmWebHost/common/history`，`AppProps` 只保留业务参数，不再经 Bridge props 注入工程依赖；standalone 不再自建 hash history；新增 `@mf-types/dmWebHost/common/history.d.ts` 最小类型桩；`@d-matrix/mf-preset` 升至 `0.9.2`；文档同步共享证书分发与直连 exposes 说明。

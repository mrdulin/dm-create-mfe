---
"@d-matrix/create-mfe": patch
---

模板入口改为从宿主顶层类型桶 expose 导入（`dmWebHost/common` 取 `store`/`injectReducer`/`history`、`dmWebHost/components` 取 `HostRuntimeProvider`），`@mf-types/dmWebHost/` 占位改为 `components`/`common`/`hooks`/`enums`/`store` 五个顶层类型桶；`vitest.config.ts` 用精确正则把五个 `dmWebHost/<type>` alias 到新增的 `src/__mocks__/host-common.ts` stub，并同步模板测试与维护文档。

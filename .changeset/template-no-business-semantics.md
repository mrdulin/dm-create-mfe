---
"@d-matrix/create-mfe": patch
---

脚手架模板移除业务语义：`Page` 改为零 props，`App` 只保留宿主 store 注入并使用占位 reducer key；删除 `PageType` 枚举，清理机构持仓命名与文档中的业务契约描述。

---
"@d-matrix/create-mfe": patch
---

模板移除 `gen:cert` npm script 与 README 中的兼容保留说明：证书统一在项目外共享证书目录用 preset CLI `npx mf gen:cert` 一次生成，再用 `sync:cert` 分发到各应用，模板不再引导在应用仓库内执行证书生成。

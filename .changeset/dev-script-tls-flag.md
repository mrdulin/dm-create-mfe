---
"@d-matrix/create-mfe": patch
---

脚手架模板的 `dev` / `dev:remote` 脚本显式设置 `NODE_TLS_REJECT_UNAUTHORIZED=0`，本地联调自签证书不再依赖 preset 工厂改写进程环境。

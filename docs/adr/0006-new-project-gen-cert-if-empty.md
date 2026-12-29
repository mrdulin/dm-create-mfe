---
status: accepted
---

# 新项目模板提供 `gen:cert` npm script 并生成根 `.env`，证书默认复用共享 `certs/`

本仓库内置模板的 `package.json` 新增 `"gen:cert": "mf gen:cert --if-empty"`，`src/render.js` 生成项目时在根目录额外写一份与 `.env.example` 同内容的 `.env`，CLI 结束提示增加一行 `pnpm gen:cert`（注释说明仅 `certs/` 为空时执行一次，已有共享证书直接复制 `certs/` 目录）。新项目仍可复用宿主与存量应用的共享证书：把共享证书目录的 `certs/` 复制到本仓库即可；`gen:cert` 只在没有任何证书时首次生成，后续手动复制已生成的证书目录到各项目，不再把 `sync:cert` 作为新项目的必经步骤。本次撤销提交 `a52b4c9`（移除模板 `gen:cert` script）中「模板不提供 `gen:cert`」的部分，但保留「共享证书是团队主流程」的定位。

## Why

`a52b4c9` 曾移除模板 `gen:cert` 以强制统一走仓库外共享证书目录 + `sync:cert` 分发，但新项目没有任何 `certs/` 时仍缺少项目内可执行的一次性入口，`pnpm dev` 直接因缺证书报错。恢复脚本同时用 `--if-empty` 兜底：目标目录已有任何 `.crt`/`.key` 时 `mf gen:cert --if-empty` 报错退出且不覆盖，避免重复执行生成与共享目录内容不同的第二套证书（那会破坏浏览器信任复用并触发跨源 manifest fetch 的 `RUNTIME-003`）。脚手架生成 `.env` 则省掉新项目必做的 `cp .env.example .env`，让 `gen:cert` 与 `dev` 开箱可用。

## Considered Options

- **不在模板提供 `gen:cert`，继续只用共享证书目录 + `sync:cert` 分发（现状）**：拒绝，新项目缺一个明确的首步入口，且脚手架与存量仓库流程无法同一套 README 说明。
- **模板脚本自己实现 openssl 生成**：拒绝，重复实现 `.env` 解析与 SAN/有效期/密钥参数，且与 preset 的 `gen:cert` 两份逻辑会漂移；调用 `mf gen:cert` 复用 `LOCAL_DEV_HOSTS` 解析与 Windows 处理。
- **脚手架生成时同时生成证书**：拒绝，证书依赖本机 openssl 且含域名，生成阶段写证书会把网络/openssl 失败混进脚手架；且跨项目复用需人工复制。
- **在模板 script 层做 `certs/` 存在性判断**：拒绝，需要额外脚本文件或绕过 preset 报错格式；在 preset CLI 增加 `--if-empty` 选项一处覆盖。

## Consequences

- 模板 `package.json` 的 `gen:cert` 依赖 `@d-matrix/mf-preset` 含 `--if-empty` 的新版本：需先发布 preset（`0.12.2` 之后的版本），再把模板 `devDependencies` 的 preset 版本、`pnpm-lock.yaml` 与 README 基线说明同步升级；在升级前已发布的 preset `0.12.2` 不认识该选项，会按「选项 `--if-empty` 缺少取值」报错而非静默忽略。
- `templates/README.md`、`templates/.env.example`、`templates/CONTEXT.md` 与根 `README.md` 的同步检查清单改为：`.env` 由生成时写入，`certs/` 从共享证书目录复制，`certs/` 为空时执行一次 `pnpm gen:cert`，再把 `certs/` 复制给其他项目。
- 宿主与存量应用不改脚本、不迁移；共享证书目录流程与 `sync:cert` 保持不变。

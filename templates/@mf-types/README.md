本目录在脚手架生成时只放入五个顶层类型桶最小类型占位：

- `dmWebHost/components.d.ts`
- `dmWebHost/common.d.ts`
- `dmWebHost/hooks.d.ts`
- `dmWebHost/enums.d.ts`
- `dmWebHost/store.d.ts`

它们只用于让生成产物通过 `pnpm type-check`。`pnpm dev` 启动时 `@d-matrix/mf-preset` 会从宿主 `local.<env>:8000/@mf-types.zip` 拉取真实类型快照并覆盖本目录；CI/部署构建不拉取，类型检查以提交进仓库的快照为准。迁移业务代码时如果新增宿主 exposes 的 import，需要把对应类型声明一并提交；不要手工抄写成员类型，以宿主 dev 生成的完整快照为准。

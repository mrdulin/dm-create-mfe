# 工具链版本声明在产物 package.json 元数据中

生成产物的 `package.json` 在保留 `volta` 字段的同时补充 `engines.node: ">=18.19"` 与 `packageManager: "pnpm@8.6.5"`，CLI 不在运行时检测或自动安装依赖。团队成员不一定使用 volta，单靠 `volta` 字段对非 volta 用户不生效；把版本约束放进标准元数据可由 corepack / pnpm 各自生效。不自动 `pnpm install` 是为了避免把网络或证书失败归因到脚手架，改为打印下一步命令，并提供可选 `--install` flag。

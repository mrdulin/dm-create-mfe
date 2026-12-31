# 验证记录

| 命令 | 结果 |
|---|---|
| `pnpm install --frozen-lockfile` | 退出码 0；Node 18.20.8 / pnpm 8.6.5 |
| `pnpm test` | 退出码 0；轻量层覆盖参数派生、占位符替换、真实模板生成与骨架依赖白名单 |
| `node bin/create-mfe.js dm-mfe-demo --yes` | 退出码 0；无占位符残留 |
| 生成项目 `pnpm type-check` | 退出码 0 |
| 生成项目 `pnpm test:run` | 退出码 0；执行模板自带样式隔离/全局配置契约测试 |
| 生成项目 `pnpm build` | 退出码 0；生成 `remoteEntry.js` 与 `mf-manifest.json` |
| 生成项目 `pnpm gen:cert` | 首次在空 `certs/` 生成全部域名证书，再次执行报错退出且不覆盖（依赖含 `--if-empty` 的 preset） |

完整层脚本：`pnpm smoke:full`（本地按需，需访问内部镜像）。

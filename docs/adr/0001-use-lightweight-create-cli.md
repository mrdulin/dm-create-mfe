# 使用轻量 create-* 脚手架方案

脚手架以 `@d-matrix/create-mfe` 发布，支持 `npm create @d-matrix/mfe@latest`，底层采用 `@clack/prompts` + `minimist` + `picocolors`，模板随包发布并用 Node 原生 `fs` 递归复制（文件名与内容都做占位符替换）。选择该方案而非 Yeoman / Plop / Hygen / degit：模板只有十几个固定文件、无交互式生成器链路或模板冲突处理需求，轻量方案与 create-vite 等主流 create-\* 工具一致，且避免额外模板仓库或重型运行时依赖。

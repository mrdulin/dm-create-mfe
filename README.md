# @d-matrix/create-mfe

dm-web 微前端子应用脚手架。生成结构一致、只含通用模板代码的子应用仓库，业务代码由使用方迁移。

## 使用

```bash
npm create @d-matrix/mfe@latest dm-mfe-my-module
# 或
pnpm create @d-matrix/mfe@latest dm-mfe-my-module
```

参数：

- `<projectName>`：目标目录名，同时写入 `package.json` 的 `name`。
- `--yes` / `-y`：使用派生默认值，跳过交互。
- `--install`：生成后执行 `pnpm install`。
- `--route-base <path>`：示例路由的完整路径前缀，如 `/bond/my-module`；默认 `/demo`。

目标目录必须为空；脚手架不做覆盖。

交互会确认三个应用身份参数；路由前缀通过 `--route-base` 指定：

| 参数 | 用途 | 默认值 |
|---|---|---|
| `projectName` | 目录名、`package.json.name` | 位置参数 |
| `mfName` | MF 容器名、`uniqueName`、Tailwind 作用域锚点 | 从项目名派生，如 `mfeDemoModule` |
| `displayName` | `index.html` title、`package.json.description` | 从项目名派生 |
| `routeBase` | 生成模板中示例路由的完整路径前缀 | `/demo` |

生成产物中只保留入口骨架与必要基础设施，业务代码位置由占位桩占据。详见生成仓库内的 `README.md`。

## 文档

- [模板维护与同步](./docs/maintenance.md)
- [发布](./docs/release.md)
- [验证记录](./docs/verification.md)

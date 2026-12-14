---
"@d-matrix/create-mfe": patch
---

脚手架模板的 `@d-matrix/mf-preset` 从 0.7.0 升到 0.7.2：新生成的子应用不再开启 `dts.generateTypes`，避免无人消费的类型生成拖慢构建。模板 README 与 `test/template.test.js` 的版本断言同步更新。

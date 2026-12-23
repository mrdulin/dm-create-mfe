# 模板提供两个锚点 mixin

内置模板在 `src/variables.scss` 提供 `mfe-anchor` 与 `mfe-global-anchor` 两个 mixin，而不是让业务样式手写 `:global { #{$mfe-anchor-class} { ... } }`，也不做 PostCSS 自动前缀。两者必须分开：`:global(.anchor)` 只把锚点本身变成全局选择器，块内嵌套类仍是 CSS Module 局部类，适合主题块覆盖本地哈希类；`:global { .anchor { ... } }` 才让块内所有类保持全局，适合迁移宿主 antd / dm- 组件样式。合成一个 mixin 会让其中一类场景的类被哈希而匹配不到 DOM。

不采用 PostCSS 自动包裹的原因：子应用 scss 链（`sass → lightningcss → css-loader`）当前没有 postcss-loader，加入插件要改共享 preset 并走三仓发版；自动前缀无法稳定处理 `html[theme]` 前缀、`body` 去除、`:global` 语法与 `@keyframes` 跳过；产物级校验（`RemoteCssGuardPlugin` + `verify-style-isolation.mjs`）已独立兜底，mixin 只负责编写一致性。代价是业务样式需显式选择 mixin 并在注释里区分场景；收益是生成产物与已迁移子应用写法一致，无需改构建链。

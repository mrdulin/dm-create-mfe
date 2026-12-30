---
"@d-matrix/create-mfe": patch
---

模板 `src/App.tsx` 改为只引入 `tailwindcss/utilities.css`：remote 构建会排除 `tailwindcss/tailwind.css`，导致 `tailwind.config.js` 的 `important` 锚点不生效、生产环境 utility 只能命中宿主的裸全局规则；只引入 utilities 可让锚点生效且不重复注入 base/preflight。

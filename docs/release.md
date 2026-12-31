# 发布

复制 `.env.example` 为 `.env`，填入 `NPM_AUTHTOKEN`。发布入口只支持 `npm run release`；先 `npm run changeset` 生成变更集，再 `npm run version:packages`，最后 `npm run release`。直接 `npm publish` 不会加载 `.env`，不在支持范围内。

`@d-matrix` scope 指向 npmjs，以 public access 发布，内部镜像可正常拉取。

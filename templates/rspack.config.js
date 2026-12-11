const { createSubAppRspackConfig } = require('@d-matrix/mf-preset');

// 两者当前取值相同但用途不同：mfName 是 MF 容器名与 CSS Module 类名前缀，
// uniqueName 是 rspack 产物在多容器间的唯一标识；分别声明以便独立演进。
const mfName = '{{mfName}}';
const uniqueName = '{{mfName}}';

// 构建、MF、本地开发与发布期配置全部由 preset 生成，应用只声明身份参数。
// 0.6.0 起 buildMode 为必需参数；npm script 通过 MF_BUILD_MODE 显式传值。
module.exports = createSubAppRspackConfig({
  uniqueName,
  mfName,
  buildMode: process.env.MF_BUILD_MODE,
});

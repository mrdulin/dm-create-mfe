// Node 18 缺少全局 File，enhanced 依赖的 undici 7 在加载时直接引用该全局对象。
if (typeof globalThis.File === "undefined") {
  globalThis.File = require("node:buffer").File;
}

// enhanced 的日志模块直接调用 util.styleText，Node 18 尚未提供。
const util = require("node:util");
if (typeof util.styleText !== "function") {
  util.styleText = (_style, text) => text;
}

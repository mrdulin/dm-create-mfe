import path from "path";
import { defineConfig } from "vitest/config";

// 通用骨架：只保留与业务无关的解析别名；宿主 remote 与业务 mock 在迁移业务代码时按需补充。
export default defineConfig({
  define: {
    API_ENV: JSON.stringify(""),
    CONFIG_ENV: JSON.stringify("dev"),
    VERSION: JSON.stringify("0.1.0"),
  },
  esbuild: {
    jsx: "transform",
    jsxFactory: "React.createElement",
    jsxFragment: "React.Fragment",
  },
  resolve: {
    alias: [
      {
        find: /^@dm\/dmui-v4$/,
        replacement: path.resolve(__dirname, "node_modules/@dm/dmui-v4/dist/dmui-v4.esm.js"),
      },
      {
        find: /^react\/jsx-runtime$/,
        replacement: path.resolve(__dirname, "node_modules/react/jsx-runtime.js"),
      },
      { find: "@", replacement: path.resolve(__dirname, "src") },
      // 整段匹配 import 路径并指向绝对路径，否则组件测试 import .scss 时只替换后缀会解析失败。
      { find: /^.*\.scss$/, replacement: path.resolve(__dirname, "node_modules/identity-obj-proxy/src/index.js") },
    ],
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/test-setup.ts"],
  },
});

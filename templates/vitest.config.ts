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
      { find: /\.scss$/, replacement: "identity-obj-proxy" },
    ],
  },
  test: {
    environment: "jsdom",
    globals: true,
    setupFiles: ["./src/test-setup.ts"],
  },
});

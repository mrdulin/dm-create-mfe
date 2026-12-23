import fs from "node:fs";
import path from "node:path";
import { describe, expect, it } from "vitest";

const root = path.resolve(__dirname, "../..");
const readSource = (relativePath: string) => fs.readFileSync(path.join(root, relativePath), "utf8");

const listScss = (dir: string): string[] => {
  if (!fs.existsSync(dir)) return [];
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const absolute = path.join(dir, entry.name);
    if (entry.isDirectory()) return listScss(absolute);
    return entry.isFile() && entry.name.endsWith(".scss") ? [absolute] : [];
  });
};

describe("样式隔离与全局配置护栏", () => {
  it("锚点变量与 App 根元素同源", () => {
    expect(readSource("src/variables.scss")).toContain('$mfe-anchor-class: ".{{mfName}}";');
    expect(readSource("src/App.tsx")).toContain('className="{{mfName}}"');
  });

  it("锚点变量文件提供局部类与全局类两个锚点 mixin", () => {
    const variables = readSource("src/variables.scss");
    expect(variables).toContain("@mixin mfe-anchor {");
    expect(variables).toContain("@mixin mfe-global-anchor {");
  });

  it("样式文件中的 :global 与主题规则必须挂在锚点下", () => {
    const files = listScss(path.join(root, "src")).filter((file) => path.basename(file) !== "variables.scss");
    expect(files.length).toBeGreaterThan(0);
    for (const file of files) {
      const source = fs.readFileSync(file, "utf8");
      if (!/:global\b|html\[theme|(^|\n)\s*body\s*\{/.test(source)) continue;
      const relative = path.relative(root, file).split(path.sep).join("/");
      expect(source.includes('@use "@/variables" as *;'), `${relative} 需引入锚点变量`).toBe(true);
      const anchoredByMixin = source.includes("@include mfe-anchor") || source.includes("@include mfe-global-anchor");
      expect(
        anchoredByMixin || source.includes("#{$mfe-anchor-class}"),
        `${relative} 的全局/主题规则需使用锚点 mixin 或挂在锚点下`,
      ).toBe(true);
      expect(/^\s*body\s*\{/m.test(source), `${relative} 不应直接包裹 body`).toBe(false);
    }
  });

  it("不在模块顶层改写共享 message/notification 全局配置", () => {
    expect(readSource("src/global-ui-config.ts")).not.toMatch(/\b(?:message|notification)\s*\.\s*config\s*\(/);
  });
});

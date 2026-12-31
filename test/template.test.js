const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { copyTemplate } = require('../src/render');
const { createParams } = require('../src/cli');

const TEMPLATE_ROOT = path.resolve(__dirname, '..', 'templates');

// 轻量层：对真实 templates/ 生成一次，断言文件树与占位符替换，不依赖网络。
test('真实模板生成后保留骨架文件且无占位符残留', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'create-mfe-template-'));
  const target = path.join(root, 'dm-mfe-verify');
  const params = createParams('dm-mfe-verify');

  fs.mkdirSync(target);
  copyTemplate(TEMPLATE_ROOT, target, params);

  const expected = [
    'package.json',
    'pnpm-lock.yaml',
    'tsconfig.json',
    'rspack.config.js',
    'vitest.config.ts',
    'tailwind.config.js',
    'postcss.config.js',
    'README.md',
    'CONTEXT.md',
    '.env.example',
    '.env',
    '.npmrc',
    '.gitignore',
    'scripts/node18-file-polyfill.cjs',
    'src/App.tsx',
    'src/export-app.tsx',
    'src/global-ui-config.ts',
    'src/standalone.tsx',
    'src/standalone.css',
    'src/index.html',
    'src/test-setup.ts',
    'src/Page.tsx',
    'src/enums/reducerKey.ts',
    'src/store/reducer.ts',
    'src/variables.scss',
    'src/components/antd/empty/index.tsx',
    'src/components/antd/empty/styles.scss',
    'src/types/.gitkeep',
    'src/hooks/.gitkeep',
    'src/assets/.gitkeep',
    'src/__tests__/structure.test.ts',
    'src/__tests__/.gitkeep',
    'src/__mocks__/host-common.ts',
    '@mf-types/dmWebHost/components.d.ts',
    '@mf-types/dmWebHost/common.d.ts',
    '@mf-types/dmWebHost/hooks.d.ts',
    '@mf-types/dmWebHost/enums.d.ts',
    '@mf-types/dmWebHost/store.d.ts',
  ];
  for (const file of expected) {
    assert.equal(fs.existsSync(path.join(target, file)), true, `缺少生成文件: ${file}`);
  }

  const walk = (dir) =>
    fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
      const full = path.join(dir, entry.name);
      return entry.isDirectory() ? walk(full) : [full];
    });
  for (const file of walk(target)) {
    const content = fs.readFileSync(file, 'utf8');
    for (const key of ['projectName', 'mfName', 'displayName', 'routeBase']) {
      assert.equal(content.includes(`{{${key}}}`), false, `${file} 残留占位符 ${key}`);
    }
  }

  const pkg = JSON.parse(fs.readFileSync(path.join(target, 'package.json'), 'utf8'));
  assert.equal(pkg.name, 'dm-mfe-verify');
  assert.equal(pkg.packageManager, 'pnpm@8.6.5');
  assert.equal(pkg.engines.node, '>=18.19');

  // 模板只预装骨架依赖；业务可能用到的包由业务侧迁移代码时自行安装。
  assert.deepEqual(Object.keys(pkg.dependencies).sort(), [
    '@dm/dmui-v4',
    '@module-federation/bridge-react',
    'antdV4',
    'history',
    'lodash-es',
    'react',
    'react-dom',
    'react-redux',
    'react-router-dom',
    'redux',
  ]);
  for (const dep of ['antd', 'react-dnd', 'react-dnd-html5-backend', 'react-i18next', 'react-resizable', 'react-resize-detector', 'styled-components', 'i18next', 'echarts', 'lodash', 'ahooks', '@reduxjs/toolkit']) {
    assert.equal(pkg.dependencies[dep], undefined, `不应预装业务依赖: ${dep}`);
    assert.equal(pkg.devDependencies[dep], undefined, `不应预装业务依赖: ${dep}`);
  }

  // 保留的包版本必须等于参考项目基线，防止基线升级后脚手架静默落后。
  const baselineVersions = {
    '@dm/dmui-v4': '1.4.6',
    '@module-federation/bridge-react': '2.9.0',
    'antdV4': 'npm:antd@4.24.16',
    'history': '4.10.1',
    'react': '16.14.0',
    'react-dom': '16.14.0',
    'react-redux': '7.2.1',
    'react-router-dom': '5.1.2',
    '@types/react-router-dom': '5.1.2',
    'redux': '4.1.1',
    '@d-matrix/mf-preset': '0.13.0',
    '@rspack/cli': '1.7.12',
    '@rspack/core': '1.7.12',
    '@testing-library/jest-dom': '5.17.0',
    '@types/node': '16.18.126',
    '@types/react': '16.9.56',
    '@types/react-dom': '16.9.19',
    '@types/react-redux': '7.1.34',
    'cross-env': '7.0.3',
    'identity-obj-proxy': '3.0.0',
    'jsdom': '22.1.0',
    'tailwindcss': '3.4.10',
    'typescript': '4.9.5',
    'vitest': '0.34.6',
  };
  for (const [dep, version] of Object.entries(baselineVersions)) {
    assert.equal(pkg.dependencies[dep] ?? pkg.devDependencies[dep], version, `${dep} 版本偏离基线`);
  }
  assert.equal(pkg.scripts.dev, 'cross-env MF_BUILD_MODE=standalone NODE_TLS_REJECT_UNAUTHORIZED=0 NODE_OPTIONS=--require=./scripts/node18-file-polyfill.cjs rspack serve');
  assert.equal(pkg.scripts['dev:remote'], 'cross-env MF_BUILD_MODE=remote NODE_TLS_REJECT_UNAUTHORIZED=0 NODE_OPTIONS=--require=./scripts/node18-file-polyfill.cjs rspack serve');
  assert.equal(pkg.scripts.build, 'cross-env MF_BUILD_MODE=remote NODE_OPTIONS=--require=./scripts/node18-file-polyfill.cjs rspack build');
  assert.equal(pkg.scripts['gen:cert'], 'mf gen:cert --if-empty', '模板 gen:cert 只在 certs/ 为空时首次生成');
  assert.equal(
    fs.readFileSync(path.join(target, '.env'), 'utf8'),
    fs.readFileSync(path.join(target, '.env.example'), 'utf8'),
    '生成的 .env 应与 .env.example 内容一致',
  );

  const app = fs.readFileSync(path.join(target, 'src', 'App.tsx'), 'utf8');
  assert.equal(app.includes('from "antd"'), false);
  assert.match(app, /antdV4\/lib\/locale-provider\/zh_CN/);
  assert.match(app, /import "tailwindcss\/utilities\.css";/);
  const standalone = fs.readFileSync(path.join(target, 'src', 'standalone.tsx'), 'utf8');
  assert.equal(standalone.includes('antd/dist/antd.css'), false);
  const globalUiConfig = fs.readFileSync(path.join(target, 'src', 'global-ui-config.ts'), 'utf8');
  assert.equal(
    /\b(?:message|notification)\s*\.\s*config\s*\(/.test(globalUiConfig),
    false,
    '模板不得在模块顶层改写共享 message/notification 全局配置',
  );
  const templateStructureTest = fs.readFileSync(path.join(target, 'src', '__tests__', 'structure.test.ts'), 'utf8');
  assert.match(templateStructureTest, /\$mfe-anchor-class/);
  assert.match(templateStructureTest, /@mixin mfe-anchor\s*\{/);
  assert.match(templateStructureTest, /@mixin mfe-global-anchor\s*\{/);
  assert.match(templateStructureTest, /@include mfe-(?:global-)?anchor/);
  assert.match(templateStructureTest, /message\|notification/);
  const lockfile = fs.readFileSync(path.join(target, 'pnpm-lock.yaml'), 'utf8');
  assert.match(lockfile, /@d-matrix\/mf-preset':\n\s+specifier: 0\.13\.0/);
  assert.equal(lockfile.includes('mf-preset@0.12.3'), false, '锁文件不应残留 0.12.3');

  assert.match(app, /history=\{history\}/);
  // AppProps 只保留业务参数；store/injectReducer/history 直连 expose，不经 Bridge props 注入
  assert.match(app, /import \{ history, injectReducer, store \} from "dmWebHost\/common"/);
  assert.equal(app.includes("dmWebHost/common/"), false, "App 不得再引用已删除的逐文件 expose key");
  assert.match(app, /export type AppProps = Record<string, never>;/);
  const exportApp = fs.readFileSync(path.join(target, 'src', 'export-app.tsx'), 'utf8');
  assert.match(exportApp, /import \{ HostRuntimeProvider \} from "dmWebHost\/components"/);
  assert.equal(exportApp.includes("dmWebHost/components/"), false, "export-app 不得再引用逐文件 expose key");
  assert.match(standalone, /await import\("dmWebHost\/components"\)/);
  assert.equal(standalone.includes("dmWebHost/components/"), false, "standalone 不得再引用逐文件 expose key");
  assert.match(standalone, /<App \/>/);
  assert.equal(standalone.includes("createHashHistory"), false);
  const page = fs.readFileSync(path.join(target, 'src', 'Page.tsx'), 'utf8');
  assert.match(page, /<Router history=\{history\}>/);
  assert.match(page, /path="\/demo\/example"/);
  assert.match(page, /path="\/demo\/example\/detail"/);
  assert.equal((page.match(/<Link/g) || []).length >= 2, true);
  const readme = fs.readFileSync(path.join(target, 'README.md'), 'utf8');
  assert.equal(readme.includes('零路由'), false);
  assert.equal(readme.includes('仅为兼容保留'), false);
  assert.match(readme, /pnpm gen:cert/);
  assert.match(readme, /--if-empty/);
  assert.match(readme, /复制.*certs\//);
  assert.match(readme, /updateTab/);
  const context = fs.readFileSync(path.join(target, 'CONTEXT.md'), 'utf8');
  assert.match(context, /子应用路由/);

  const variables = fs.readFileSync(path.join(target, 'src', 'variables.scss'), 'utf8');
  assert.match(variables, /\$mfe-anchor-class:\s*"\.mfeVerify";/);
  assert.match(variables, /@mixin mfe-anchor\s*\{/);
  assert.match(variables, /@mixin mfe-global-anchor\s*\{/);
  const empty = fs.readFileSync(path.join(target, 'src', 'components', 'antd', 'empty', 'index.tsx'), 'utf8');
  assert.match(empty, /import "\.\/styles\.scss"/);
  assert.match(empty, /mfe-empty-placeholder/);
  const emptyStyles = fs.readFileSync(path.join(target, 'src', 'components', 'antd', 'empty', 'styles.scss'), 'utf8');
  assert.match(emptyStyles, /@use "@\/variables" as \*;/);
  assert.match(emptyStyles, /@include mfe-global-anchor\s*\{/);
  const vitestConfig = fs.readFileSync(path.join(target, 'vitest.config.ts'), 'utf8');
  const hostAlias = vitestConfig.match(/find:\s*\/\^dmWebHost\\\/\(([^)]+)\)\$\//);
  assert.notEqual(hostAlias, null, 'vitest 必须为 5 个类型桶配置精确 alias');
  assert.equal(hostAlias[1], 'components|common|hooks|enums|store');
  assert.match(vitestConfig, /src\/__mocks__\/host-common\.ts/);
  const hostStub = fs.readFileSync(path.join(target, 'src', '__mocks__', 'host-common.ts'), 'utf8');
  assert.match(hostStub, /export const store/);
  assert.match(hostStub, /export const history/);
  assert.match(hostStub, /export const HostRuntimeProvider/);
  const scssAlias = vitestConfig.match(
    /\{\s*find:\s*\/(\^\.\*\\\.scss\$)\/,\s*replacement:\s*path\.resolve\(__dirname,\s*"([^"]+)"\)\s*\}/,
  );
  assert.notEqual(scssAlias, null, 'vitest 的 .scss alias 必须整段匹配并指向 path.resolve 绝对路径');
  assert.equal(scssAlias[1], '^.*\\.scss$');
  assert.equal(scssAlias[2], 'node_modules/identity-obj-proxy/src/index.js');

  const tailwind = fs.readFileSync(path.join(target, 'tailwind.config.js'), 'utf8');
  assert.match(tailwind, /important: "\.mfeVerify"/);
  assert.equal(tailwind.includes('clamp('), false);
  const rspack = fs.readFileSync(path.join(target, 'rspack.config.js'), 'utf8');
  assert.equal(rspack.includes('DEV_HOSTS'), false, 'rspack 配置不应声明本地域名');
  assert.match(rspack, /buildMode:\s*process\.env\.MF_BUILD_MODE/);
  const envExample = fs.readFileSync(path.join(target, '.env.example'), 'utf8');
  assert.match(envExample, /LOCAL_DEV_HOSTS=/);
  assert.equal(envExample.includes('# LOCAL_DEV_HOSTS'), false, 'LOCAL_DEV_HOSTS 必须是实际值而非注释');
  for (const host of ['local.dev-innodealing.com', 'local.qa-innodealing.com', 'local.uat-innodealing.com', 'local.innodealing.com']) {
    assert.equal(envExample.includes(host), true, `LOCAL_DEV_HOSTS 应含 ${host}`);
  }

  fs.rmSync(root, { recursive: true, force: true });
});

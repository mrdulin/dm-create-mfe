const test = require('node:test');
const assert = require('node:assert/strict');
const {
  splitWords,
  createParams,
  deriveMfName,
  deriveDisplayName,
  isValidProjectName,
  isValidRouteBase,
  parseArgs,
  isDirectoryNonEmpty,
} = require('../src/cli');

test('splitWords 把 kebab-case / snake_case 转为 PascalCase 词数组', () => {
  assert.deepEqual(splitWords('demo-module'), ['Demo', 'Module']);
  assert.deepEqual(splitWords('demo_market_new'), ['Demo', 'Market', 'New']);
});

test('createParams 一次产出应用身份与路由前缀参数并允许覆盖', () => {
  assert.deepEqual(createParams('dm-mfe-demo'), {
    projectName: 'dm-mfe-demo',
    mfName: 'mfeDemo',
    displayName: 'Demo',
    routeBase: '/demo',
  });
  assert.equal(createParams('dm-mfe-demo', { displayName: '演示' }).displayName, '演示');
  assert.equal(createParams('dm-mfe-demo', { routeBase: '/bond/demo' }).routeBase, '/bond/demo');
});

test('routeBase 必须由斜杠分隔的安全路径段组成', () => {
  assert.equal(isValidRouteBase('/demo'), true);
  assert.equal(isValidRouteBase('/bond/demo'), true);
  assert.equal(isValidRouteBase('/bond/demo_2'), true);
  assert.equal(isValidRouteBase('demo'), false);
  assert.equal(isValidRouteBase('/demo/'), false);
  assert.equal(isValidRouteBase(''), false);
  assert.equal(isValidRouteBase('/demo?x=1'), false);
  assert.equal(isValidRouteBase('/demo#hash'), false);
  assert.equal(isValidRouteBase('/de mo'), false);
  assert.equal(isValidRouteBase("/demo'"), false);
});

test('deriveMfName 去掉 dm-mfe- 前缀并加 mfe', () => {
  assert.equal(deriveMfName('dm-mfe-demo-module'), 'mfeDemoModule');
  assert.equal(deriveMfName('my-module'), 'mfeMyModule');
});

test('deriveDisplayName 生成可读英文名', () => {
  assert.equal(deriveDisplayName('dm-mfe-demo-module'), 'Demo Module');
});

test('项目名只允许小写字母、数字与连字符', () => {
  assert.equal(isValidProjectName('dm-mfe-demo'), true);
  assert.equal(isValidProjectName('123demo'), true);
  assert.equal(isValidProjectName('Demo'), false);
  assert.equal(isValidProjectName('-demo'), false);
  assert.equal(isValidProjectName('dm_mfe'), false);
});

test('parseArgs 识别 --yes、--install 与 --route-base', () => {
  const args = parseArgs(['dm-mfe-demo', '--yes', '--install', '--route-base', '/bond/demo']);
  assert.deepEqual(args._, ['dm-mfe-demo']);
  assert.equal(args.yes, true);
  assert.equal(args.install, true);
  assert.equal(args['route-base'], '/bond/demo');
  assert.equal(parseArgs(['dm-mfe-demo', '--force']).force, undefined);
});

test('isDirectoryNonEmpty 只对非空目录返回 true', () => {
  const fs = require('node:fs');
  const os = require('node:os');
  const path = require('node:path');
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'create-mfe-dir-'));
  assert.equal(isDirectoryNonEmpty(root), false);
  fs.writeFileSync(path.join(root, 'a.txt'), 'a');
  assert.equal(isDirectoryNonEmpty(root), true);
  assert.equal(isDirectoryNonEmpty(path.join(root, 'missing')), false);
  fs.rmSync(root, { recursive: true, force: true });
});

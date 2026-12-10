const test = require('node:test');
const assert = require('node:assert/strict');
const {
  splitWords,
  createParams,
  deriveMfName,
  deriveDisplayName,
  isValidProjectName,
  parseArgs,
  isDirectoryNonEmpty,
} = require('../src/cli');

test('splitWords 把 kebab-case / snake_case 转为 PascalCase 词数组', () => {
  assert.deepEqual(splitWords('institution-position'), ['Institution', 'Position']);
  assert.deepEqual(splitWords('bond_market_new'), ['Bond', 'Market', 'New']);
});

test('createParams 一次产出三个应用身份参数并允许覆盖', () => {
  assert.deepEqual(createParams('dm-mfe-demo'), {
    projectName: 'dm-mfe-demo',
    mfName: 'mfeDemo',
    displayName: 'Demo',
  });
  assert.equal(createParams('dm-mfe-demo', { displayName: '演示' }).displayName, '演示');
});

test('deriveMfName 去掉 dm-mfe- 前缀并加 mfe', () => {
  assert.equal(deriveMfName('dm-mfe-institution-position'), 'mfeInstitutionPosition');
  assert.equal(deriveMfName('my-module'), 'mfeMyModule');
});

test('deriveDisplayName 生成可读英文名', () => {
  assert.equal(deriveDisplayName('dm-mfe-institution-position'), 'Institution Position');
});

test('项目名只允许小写字母、数字与连字符', () => {
  assert.equal(isValidProjectName('dm-mfe-demo'), true);
  assert.equal(isValidProjectName('123demo'), true);
  assert.equal(isValidProjectName('Demo'), false);
  assert.equal(isValidProjectName('-demo'), false);
  assert.equal(isValidProjectName('dm_mfe'), false);
});

test('parseArgs 只识别 --yes 与 --install', () => {
  const args = parseArgs(['dm-mfe-demo', '--yes', '--install']);
  assert.deepEqual(args._, ['dm-mfe-demo']);
  assert.equal(args.yes, true);
  assert.equal(args.install, true);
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

const test = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { replacePlaceholders, copyTemplate } = require('../src/render');

test('替换应用身份与路由前缀占位符', () => {
  const text = '{{projectName}} / {{mfName}} / {{displayName}} / {{routeBase}}';
  const result = replacePlaceholders(text, {
    projectName: 'dm-mfe-demo',
    mfName: 'mfeDemo',
    displayName: 'Demo Module',
    routeBase: '/demo',
  });
  assert.equal(result, 'dm-mfe-demo / mfeDemo / Demo Module / /demo');
});

test('未提供的占位符保持原样，便于发现漏传', () => {
  assert.equal(replacePlaceholders('{{mfName}}', {}), '{{mfName}}');
});

test('复制模板时替换文件名与内容中的占位符', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'create-mfe-render-'));
  const templateRoot = path.join(root, 'templates');
  const targetRoot = path.join(root, 'target');
  fs.mkdirSync(path.join(templateRoot, 'src', '{{mfName}}'), { recursive: true });
  fs.writeFileSync(path.join(templateRoot, 'npmrc'), 'registry=npmrc');
  fs.writeFileSync(path.join(templateRoot, 'gitignore'), 'node_modules');
  fs.writeFileSync(path.join(templateRoot, 'package.json'), '{"name":"{{projectName}}"}');
  fs.writeFileSync(path.join(templateRoot, 'src', '{{mfName}}', 'index.ts'), 'export const name = "{{displayName}}";');
  fs.mkdirSync(targetRoot);

  copyTemplate(templateRoot, targetRoot, {
    projectName: 'dm-mfe-demo',
    mfName: 'mfeDemo',
    displayName: 'Demo',
  });

  assert.equal(fs.readFileSync(path.join(targetRoot, '.npmrc'), 'utf8'), 'registry=npmrc');
  assert.equal(fs.readFileSync(path.join(targetRoot, '.gitignore'), 'utf8'), 'node_modules');
  assert.equal(fs.readFileSync(path.join(targetRoot, 'package.json'), 'utf8'), '{"name":"dm-mfe-demo"}');
  assert.equal(
    fs.readFileSync(path.join(targetRoot, 'src', 'mfeDemo', 'index.ts'), 'utf8'),
    'export const name = "Demo";'
  );
});

test('模板根 .env.example 会同时生成 .env 副本，且不覆盖其他文件生成规则', () => {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'create-mfe-render-env-'));
  const templateRoot = path.join(root, 'templates');
  const targetRoot = path.join(root, 'target');
  fs.mkdirSync(templateRoot, { recursive: true });
  fs.mkdirSync(targetRoot);
  const envExample = "CONFIG_ENV=dev\nLOCAL_DEV_HOSTS='{\"dev\":\"local.demo.test\"}'\n";
  fs.writeFileSync(path.join(templateRoot, '.env.example'), envExample);
  fs.mkdirSync(path.join(templateRoot, 'nested'), { recursive: true });
  fs.writeFileSync(path.join(templateRoot, 'nested', '.env.example'), 'NESTED');

  copyTemplate(templateRoot, targetRoot, { projectName: 'dm-mfe-demo' });

  assert.equal(fs.readFileSync(path.join(targetRoot, '.env.example'), 'utf8'), envExample);
  assert.equal(fs.readFileSync(path.join(targetRoot, '.env'), 'utf8'), envExample);
  assert.equal(fs.readFileSync(path.join(targetRoot, 'nested', '.env.example'), 'utf8'), 'NESTED');
  assert.equal(fs.existsSync(path.join(targetRoot, 'nested', '.env')), false, '仅模板根 .env.example 生成 .env');

  fs.rmSync(root, { recursive: true, force: true });
});

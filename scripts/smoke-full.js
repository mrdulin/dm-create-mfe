const fs = require('node:fs');
const os = require('node:os');
const path = require('node:path');
const { copyTemplate } = require('../src/render');
const { createParams } = require('../src/cli');
const { runCommand } = require('../src/utils');

// 完整层验证：生成到临时目录后跑 install / type-check / build。
// 需访问内部 npm 镜像，故不进入 CI；本地按需执行 pnpm smoke:full。
const root = fs.mkdtempSync(path.join(os.tmpdir(), 'create-mfe-smoke-'));
const target = path.join(root, 'dm-mfe-smoke');
const params = createParams('dm-mfe-smoke', { displayName: 'Smoke' });

fs.mkdirSync(target);
copyTemplate(path.resolve(__dirname, '..', 'templates'), target, params);
console.log(`生成目录: ${target}`);

runCommand('pnpm', ['install'], target, 'pnpm install 失败');
runCommand('pnpm', ['type-check'], target, 'pnpm type-check 失败');
runCommand('pnpm', ['build'], target, 'pnpm build 失败');
console.log('完整层验证通过');

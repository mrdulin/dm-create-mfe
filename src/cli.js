const fs = require('node:fs');
const path = require('node:path');
const minimist = require('minimist');
const pc = require('picocolors');
const { copyTemplate } = require('./render');
const { runCommand } = require('./utils');

const TEMPLATE_ROOT = path.resolve(__dirname, '..', 'templates');

// 按分隔符切分并首字母大写，mfName 拼接与 displayName 派生共用。
function splitWords(value) {
  return value
    .split(/[-_\s]+/)
    .filter(Boolean)
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1));
}

// dm-mfe-demo-module -> mfeDemoModule；无前缀时直接在原名上加 mfe。
function deriveMfName(projectName) {
  const withoutPrefix = projectName.replace(/^dm-mfe-/, '');
  return `mfe${splitWords(withoutPrefix).join('')}`;
}

// 中文无法从项目名推导，默认给出可读英文，交互时由用户覆盖。
function deriveDisplayName(projectName) {
  return splitWords(projectName.replace(/^dm-mfe-/, '')).join(' ');
}

// 应用身份与路由前缀总是一起产出，集中构造避免四处重复拼装。
function createParams(projectName, overrides = {}) {
  return {
    projectName,
    mfName: overrides.mfName ?? deriveMfName(projectName),
    displayName: overrides.displayName ?? deriveDisplayName(projectName),
    routeBase: overrides.routeBase ?? '/demo',
  };
}

// npm 包名约束：小写字母、数字与连字符，不能以点或下划线开头。
function isValidProjectName(value) {
  return /^[a-z0-9][a-z0-9-]*$/.test(value);
}

// 路由前缀直接替换进模板的字符串字面量，路径段只允许字母、数字、下划线与连字符。
function isValidRouteBase(value) {
  return typeof value === 'string' && /^\/[A-Za-z0-9_-]+(?:\/[A-Za-z0-9_-]+)*$/.test(value);
}

function parseArgs(argv) {
  const parsed = minimist(argv, {
    boolean: ['yes', 'install'],
    alias: { y: 'yes' },
  });
  // 只暴露脚手架认识的开关，未知 flag 不进入后续逻辑（如旧版 --force 不再生效）。
  for (const key of Object.keys(parsed)) {
    if (!['_', 'yes', 'y', 'install', 'route-base'].includes(key)) delete parsed[key];
  }
  return parsed;
}

function isDirectoryNonEmpty(targetRoot) {
  return fs.existsSync(targetRoot) && fs.readdirSync(targetRoot).length > 0;
}

// @clack 的 text() 在用户取消时返回 Symbol，必须就地拦截，否则会被当成字符串进入校验。
function ensureNotCancelled(value, prompts) {
  if (prompts.isCancel(value)) {
    prompts.cancel('已取消');
    process.exit(0);
  }
  return value;
}

async function collectParams(args, prompts) {
  let projectName = args._[0];
  if (!projectName && !args.yes) {
    projectName = ensureNotCancelled(
      await prompts.text({
        message: '项目名（目录名与 package.json name）',
        placeholder: 'dm-mfe-my-module',
        validate: (value) => (isValidProjectName(value || '') ? undefined : '仅允许小写字母、数字与连字符'),
      }),
      prompts
    );
  }
  if (!projectName) {
    throw new Error('缺少项目名，请通过位置参数传入，或去掉 --yes 以进入交互');
  }
  if (!isValidProjectName(projectName)) {
    throw new Error(`非法项目名: ${projectName}（仅允许小写字母、数字与连字符，且以字母或数字开头）`);
  }

  const routeBase = args['route-base'] ?? '/demo';
  if (!isValidRouteBase(routeBase)) {
    throw new Error(`非法路由前缀: ${routeBase}（路径段只允许字母、数字、下划线与连字符）`);
  }

  const defaults = createParams(projectName, { routeBase });
  if (args.yes) return defaults;

  const mfName = ensureNotCancelled(
    await prompts.text({
      message: 'MF 容器名（同时决定 Tailwind 作用域锚点）',
      initialValue: defaults.mfName,
      validate: (value) => (/^[A-Za-z][A-Za-z0-9]*$/.test(value || '') ? undefined : '仅允许字母与数字，且以字母开头'),
    }),
    prompts
  );
  const displayName = ensureNotCancelled(
    await prompts.text({
      message: '展示名（用于 index.html title 与 package.json description）',
      initialValue: defaults.displayName,
      validate: (value) => (value ? undefined : '不能为空'),
    }),
    prompts
  );
  return { ...defaults, mfName, displayName };
}

async function run(argv = process.argv.slice(2)) {
  const args = parseArgs(argv);

  // @clack/prompts 是 ESM，用动态 import 以保持本包为 CommonJS。
  const prompts = await import('@clack/prompts');

  try {
    prompts.intro(pc.bgCyan(pc.black(' dm-create-mfe ')));
    const params = await collectParams(args, prompts);
    const targetRoot = path.resolve(process.cwd(), params.projectName);

    if (isDirectoryNonEmpty(targetRoot)) {
      throw new Error(`目标目录非空: ${targetRoot}（请在空目录中生成）`);
    }

    fs.mkdirSync(targetRoot, { recursive: true });
    copyTemplate(TEMPLATE_ROOT, targetRoot, params);

    if (args.install) {
      runCommand('pnpm', ['install'], targetRoot, 'pnpm install 失败，请在生成目录中手动重试');
    }

    prompts.outro('完成');
    console.log('');
    console.log(`  cd ${params.projectName}`);
    if (!args.install) console.log('  pnpm install');
    console.log('  pnpm gen:cert  # 仅 certs/ 为空时执行一次；已有共享证书请直接复制 certs/ 目录');
    console.log('  pnpm dev');
  } catch (error) {
    prompts.cancel(error.message);
    process.exitCode = 1;
  }
}

module.exports = {
  run,
  parseArgs,
  collectParams,
  splitWords,
  createParams,
  deriveMfName,
  deriveDisplayName,
  isValidProjectName,
  isValidRouteBase,
  isDirectoryNonEmpty,
};

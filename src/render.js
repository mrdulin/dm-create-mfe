const fs = require('node:fs');
const path = require('node:path');

// 模板占位符统一使用 {{key}} 形式，与 JS 模板字符串互不干扰。
const PLACEHOLDERS = ['projectName', 'mfName', 'displayName', 'routeBase'];

// npm 打包会忽略 .npmrc / .gitignore / .gitkeep 等点文件，模板中用无点文件名存放，生成时映射回原名。
const FILENAME_MAP = { npmrc: '.npmrc', gitignore: '.gitignore', gitkeep: '.gitkeep' };

// 模板根 .env.example 生成时额外写一份 .env，新项目可直接执行 gen:cert / dev。
const GENERATED_COPIES = { '.env.example': '.env' };

// 替换文本中的全部占位符；未提供的参数保持原样，便于发现漏传。
function replacePlaceholders(text, params) {
  let result = text;
  for (const key of PLACEHOLDERS) {
    if (params[key] !== undefined) {
      result = result.split(`{{${key}}}`).join(String(params[key]));
    }
  }
  return result;
}

// 递归复制模板目录，文件名与内容都做占位符替换；
// 仅模板根层级的 .env.example 额外生成一份 .env，嵌套同名文件不受影响。
function copyTemplate(templateRoot, targetRoot, params, isRoot = true) {
  for (const entry of fs.readdirSync(templateRoot, { withFileTypes: true })) {
    const source = path.join(templateRoot, entry.name);
    const mappedName = FILENAME_MAP[entry.name] || entry.name;
    const target = path.join(targetRoot, replacePlaceholders(mappedName, params));
    if (entry.isDirectory()) {
      fs.mkdirSync(target, { recursive: true });
      copyTemplate(source, target, params, false);
    } else if (entry.isFile()) {
      const content = replacePlaceholders(fs.readFileSync(source, 'utf8'), params);
      fs.writeFileSync(target, content, 'utf8');
      if (isRoot && GENERATED_COPIES[entry.name]) {
        fs.writeFileSync(path.join(path.dirname(target), GENERATED_COPIES[entry.name]), content, 'utf8');
      }
    }
  }
}

module.exports = { replacePlaceholders, copyTemplate };

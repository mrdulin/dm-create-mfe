const { spawnSync } = require('node:child_process');

// 统一子进程调用与失败处理，CLI 的 --install 与完整层脚本共用。
function runCommand(command, args, cwd, failureMessage) {
  const result = spawnSync(command, args, { cwd, stdio: 'inherit', shell: true });
  if (result.status !== 0) {
    throw new Error(failureMessage);
  }
}

module.exports = { runCommand };

const token = process.env.NPM_AUTHTOKEN;
if (!token || !token.trim()) {
  console.error('NPM_AUTHTOKEN 为空，请在 .env 中配置后重试');
  process.exit(1);
}

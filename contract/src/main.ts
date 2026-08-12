import { ClaudeClient } from './ClaudeClient.ts';

const CLAUDE_CODE_OAUTH_TOKEN = process.env.CLAUDE_CODE_OAUTH_TOKEN as string;

async function main() {
  const client = new ClaudeClient();
  const response = await client.sendMessage('Hello, world!', CLAUDE_CODE_OAUTH_TOKEN);
  console.log(JSON.stringify(response));
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});

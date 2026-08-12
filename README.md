# Claudemeter

Get your OAuth token (valid for 1 year):

```sh
claude setup-token
```

Use as CLAUDE_CODE_OAUTH_TOKEN env var that gets into /messages request that returns usage data as headers.

No official documented way to get usage for Claude, headers are considered to be stable-ish in practice.

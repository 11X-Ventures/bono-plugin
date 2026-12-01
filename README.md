# Bono AI plugin

Use [Bono AI](https://heybono.ai) from your AI assistant. Bono writes and publishes marketing content in the voice it has learned from you: LinkedIn and X posts, blogs, carousels and videos, newsletters, Autopilot campaigns, and posts drawn from your meetings.

This repo packages the Bono MCP server (`https://api.heybono.ai/mcp`) with a few guided workflows for Cursor, Claude Code and ChatGPT. You sign in with your Bono account the first time you use it. There is no key to copy.

## Install

| App | How |
|---|---|
| Cursor | Install **Bono** from the Cursor Marketplace, or add `{"mcpServers": {"bono": {"url": "https://api.heybono.ai/mcp"}}}` to `~/.cursor/mcp.json`. Click **Needs login** next to bono in Settings > MCP to sign in. |
| Claude Code | `/plugin marketplace add 11X-Ventures/bono-plugin`, then `/plugin install bono@bono`. Run `/mcp` and choose **Authenticate** for bono. |
| Claude (web and desktop) | Settings > Connectors > **Add custom connector**, URL `https://api.heybono.ai/mcp`, then **Connect**. |
| ChatGPT | Find **Bono AI** in the apps directory, or in Settings > Apps & Connectors > Advanced turn on developer mode, then **Create** with URL `https://api.heybono.ai/mcp` and OAuth. |
| Grok | grok.com/connectors > **New Connector** > **Custom**, URL `https://api.heybono.ai/mcp`. Grok Bot: send it "Add this MCP server: https://api.heybono.ai/mcp". |
| Meta Muse | Ask Muse: "Create a Custom Connector named Bono for https://api.heybono.ai/mcp using Streamable HTTP and OAuth." |

No Bono account yet? Create one on the sign-in page the app opens (Google, email or phone) and you're straight back to connecting. When you connect, Bono shows which parts of your account the app may use (content, creative, socials, brand and support by default). You can untick any of them. Manage or disconnect apps any time in Bono under **Settings > Developers > MCP**.

## What's inside

| Path | For |
|---|---|
| `.cursor-plugin/plugin.json`, `mcp.json` | Cursor plugin |
| `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json`, `.mcp.json` | Claude Code plugin and marketplace |
| `chatgpt/` | ChatGPT Apps package (Agent Plugins format). `scripts/build-chatgpt-zip.sh` builds the upload ZIP. |
| `skills/` | Guided workflows shared by every package |
| `submission/` | Directory submission material generated from the server's tool list |

### Skills

- **get-started**: right after connecting, including for a brand-new account: what Bono can do here, setting up the brand voice in chat, topic ideas and a first draft, and how to unlock more.
- **draft-post-in-my-voice**: draft a LinkedIn or X post from an idea in your trained voice, then schedule or publish it if you ask.
- **weekly-content-review**: what went out, what is coming up, what needs approval, and ideas for next week.
- **set-up-autopilot**: plan an Autopilot campaign, preview it, estimate credits, and turn it on only after you agree.
- **start-a-series**: design a recurring series and make or schedule the first episode.
- **turn-meeting-into-posts**: turn the best moments of a recorded meeting into draft posts.

The same workflows are available as MCP prompts on the server (`get_started`, `set_up_autopilot`, `weekly_content_review`, `start_a_series`, `turn_meeting_into_posts`).

## Safety and credits

- Paid actions (creating posts, images, carousels, videos) use your Bono credits at the same prices as the app. The assistant tells you the cost and waits for your yes.
- Anything public or irreversible (publishing, scheduling, emailing subscribers or guests, turning on Autopilot) needs your explicit confirmation.
- Each profile has daily publishing limits per channel.
- Tools are limited to the modules you approved for that app.

Privacy: [heybono.ai/privacy](https://heybono.ai/privacy). Terms: [heybono.ai/terms](https://heybono.ai/terms). Docs: [heybono.ai/docs/api/mcp](https://heybono.ai/docs/api/mcp). Support: [support@heybono.ai](mailto:support@heybono.ai).

## Development

```bash
node scripts/validate.mjs           # check every manifest and skill
./scripts/build-chatgpt-zip.sh      # dist/bono-chatgpt.zip for the OpenAI dashboard
claude plugin validate .claude-plugin/plugin.json
```

To try the Cursor plugin locally, copy this folder to `~/.cursor/plugins/local/bono` and reload the window. For Claude Code, run `/plugin marketplace add ./` from this folder.

Regenerate `submission/chatgpt-app-submission.json` from the Bono server repo after tools change:

```bash
cd server && npx tsx scripts/generate-chatgpt-app-submission.ts ../../bono-plugin/chatgpt/plugin.json ../../bono-plugin/submission/chatgpt-app-submission.json
```

## License

MIT. The plugin package is open source; the Bono service it connects to is not.

<p align="center">
  <img src="assets/icon.png" alt="Bono AI" width="72" height="72">
</p>

<h1 align="center">Bono AI plugin</h1>

<p align="center">
  Marketing content in your own voice, from the AI app you already use.<br>
  Claude · ChatGPT · Cursor · Claude Code · Grok · Meta Muse
</p>

<p align="center">
  <a href="https://cursor.com/en/install-mcp?name=bono&config=eyJ1cmwiOiJodHRwczovL2FwaS5oZXlib25vLmFpL21jcCJ9"><img src="https://cursor.com/deeplink/mcp-install-dark.svg" alt="Add Bono to Cursor" height="32"></a>
</p>

<p align="center">
  <a href="https://heybono.ai/sign-up?ref=github&utm_source=github&utm_medium=plugin&utm_campaign=bono-plugin">Create a free account</a> ·
  <a href="https://heybono.ai/plans-and-access?ref=github&utm_source=github&utm_medium=plugin&utm_campaign=bono-plugin">Plans and credits</a> ·
  <a href="https://heybono.ai/docs/api/mcp">Docs</a> ·
  <a href="https://heybono.ai/contact">Support</a>
</p>

![Bono drafting a LinkedIn post in your voice inside an AI app](assets/screenshots/chat.png)

[Bono AI](https://heybono.ai) writes and publishes marketing content in the voice it has learned from you: LinkedIn and X posts, blogs, carousels and videos, newsletters, Autopilot campaigns, and posts drawn from your meetings.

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

When you connect, Bono shows which parts of your account the app may use (content, creative, socials, brand and support by default). You can untick any of them. Manage or disconnect apps any time in Bono under **Settings > Developers > MCP**.

## New to Bono?

You don't need an account first. The sign-in page your AI app opens lets you create one with Google, email or phone, and takes you straight back to connecting. Your brand and voice can wait: set them up in the chat or in Bono later.

- **Free to start.** Reading your posts and calendar, topic ideas, editing and publishing use no credits. A new draft starts at 10 credits, and new accounts get welcome credits once the email is verified.
- **Some parts need approval or another plan.** Workflows such as Autopilot are turned on by the Bono team on request, and Newsletter, Meetings and scheduling need the Basic plan. The connect screen lists them under **More access**, and the assistant can explain what you'd need.
- [Create an account](https://heybono.ai/sign-up?ref=github&utm_source=github&utm_medium=plugin&utm_campaign=bono-plugin) now if you'd rather set up Bono first, or see [what each plan includes](https://heybono.ai/plans-and-access?ref=github&utm_source=github&utm_medium=plugin&utm_campaign=bono-plugin).

## How it looks

<table>
  <tr>
    <td width="50%"><img src="assets/screenshots/connect.png" alt="The Bono connect screen: choose what the app can use"></td>
    <td width="50%"><img src="assets/screenshots/sign-up.png" alt="Create a Bono account while connecting"></td>
  </tr>
  <tr>
    <td><b>Connect.</b> Choose what the app can use. Core is always on; untick anything else.</td>
    <td><b>No account yet?</b> Create one with Google, email or phone, then you're straight back to connecting.</td>
  </tr>
  <tr>
    <td colspan="2"><img src="assets/screenshots/sessions.jpg" alt="The post in Bono, ready to edit, preview and publish"></td>
  </tr>
  <tr>
    <td colspan="2"><b>Everything lands in Bono.</b> Drafts from the chat are in Bono to edit, preview and publish to your channels.</td>
  </tr>
  <tr>
    <td width="50%"><img src="assets/screenshots/connect-new.png" alt="Connecting with a brand-new Bono account"></td>
    <td width="50%"><img src="assets/screenshots/connected-apps.png" alt="Connected apps in Bono settings"></td>
  </tr>
  <tr>
    <td><b>A new account</b> starts on the free layer, with welcome credits once the email is verified.</td>
    <td><b>Connected apps.</b> See what each app used, and disconnect it any time.</td>
  </tr>
</table>

The chat at the top is an illustration drawn with the Bono design system; each AI app shows Bono's replies in its own style.

## What's inside

| Path | For |
|---|---|
| `.cursor-plugin/plugin.json`, `mcp.json` | Cursor plugin |
| `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json`, `.mcp.json` | Claude Code plugin and marketplace |
| `chatgpt/` | ChatGPT Apps package (Agent Plugins format). `scripts/build-chatgpt-zip.sh` builds the upload ZIP. |
| `server.json` | Official MCP Registry listing (`io.github.11X-Ventures/bono`) |
| `skills/` | Guided workflows shared by every package |
| `submission/` | Directory submission material generated from the server's tool list |
| `assets/` | Icons, and `screenshots/` for this README and directory listings |

### Skills

- **get-started**: right after connecting, including for a brand-new account: what Bono can do here, setting up the brand voice in chat, topic ideas and a first draft, and how to unlock more.
- **draft-post-in-my-voice**: draft a LinkedIn or X post from an idea in your trained voice, then schedule or publish it if you ask.
- **weekly-content-review**: what went out, what is coming up, what needs approval, and ideas for next week.
- **set-up-autopilot**: plan an Autopilot campaign, preview it, estimate credits, and turn it on only after you agree.
- **start-a-series**: design a recurring series and make or schedule the first episode.
- **turn-meeting-into-posts**: turn the best moments of a recorded meeting into draft posts.
- **check-draft-for-ai-tells**: check a draft for writing that sounds machine-made and for channel limits before it goes out, and fix only what was flagged.

## Open source

Two parts of how Bono writes are open source in [11X-Ventures/bono-kit](https://github.com/11X-Ventures/bono-kit) (MIT):

- [`@heybono/voice`](https://github.com/11X-Ventures/bono-kit/tree/main/packages/voice): the `voice.md` format for describing how someone writes, and a CLI that turns it into a system prompt or an editor rule.
- [`@heybono/unslop`](https://github.com/11X-Ventures/bono-kit/tree/main/packages/unslop): a linter for AI-sounding writing and channel limits. The `check-draft-for-ai-tells` skill uses its rules.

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

To publish a new version to the MCP Registry, bump `version` in `server.json` and the plugin manifests, then push a `v*` tag (or run the **Publish to MCP Registry** workflow by hand). The workflow signs in with GitHub Actions OIDC, which is what grants the `io.github.11X-Ventures` namespace.

To try the Cursor plugin locally, copy this folder to `~/.cursor/plugins/local/bono` and reload the window. For Claude Code, run `/plugin marketplace add ./` from this folder.

Regenerate `submission/chatgpt-app-submission.json` from the Bono server repo after tools change:

```bash
cd server && npx tsx scripts/generate-chatgpt-app-submission.ts ../../bono-plugin/chatgpt/plugin.json ../../bono-plugin/submission/chatgpt-app-submission.json
```

The screenshots come from the Bono design-system lab (`/design-system/connectors` in the Bono web app), which renders the real connect, sign-up and Connected apps screens on sample data in the default Cobalt theme. Each one opens full size at `/design-system/connectors/embed/<shot>` for a 1440 × 900 capture at 2x.

## License

MIT. The plugin package is open source; the Bono service it connects to is not.

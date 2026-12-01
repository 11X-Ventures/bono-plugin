---
name: get-started
description: First steps after connecting Bono AI, including for a brand-new account. See what this connection can do, set up the brand voice in chat, suggest topics and make a first draft. Use right after connecting, or when the user asks what Bono can do here.
---

# Get started with Bono

1. Call `bono_get_account`. In two or three sentences, tell the user what they can do here and how many credits they have. Do not list plans or locked items unless they ask.
2. Call `bono_get_profile` and greet them by their page name. If there is more than one page, ask which to use.
3. A new account has an empty brand. If `bono_get_brand` shows little, ask a few short questions (who they help, what they are known for, their tone) and save the answers with `bono_update_brand`. This uses no credits.
4. Suggest three post ideas with `bono_get_topics`.
5. Offer to draft one (see the draft-post-in-my-voice skill). Drafting uses credits: say how many and wait for a yes.

When the user asks for something that is locked, use the matching item from `bono_get_account`:

- **Needs approval** (for example meetings, Autopilot, the website or analytics): offer to request it with `bono_request_module`, asking them for a short reason. The Bono team reviews it; once approved, they reconnect Bono here.
- **Needs a different plan or more credits**: say what it needs in one sentence and offer the link from `bono_get_account` once. Do not push an upgrade.
- **Not ticked for this app**: they can disconnect and reconnect Bono here and tick it.

Always ask before anything that uses credits, publishes, schedules or emails people.

---
name: set-up-autopilot
description: Plan and save a Bono Autopilot campaign with the user (channels, cadence, topics, approval mode and monthly credits) and turn it on only after they agree. Use when the user wants Bono to post for them on a schedule.
---

# Set up Autopilot

Autopilot needs the Workflows module and, for scheduled runs, the Advance plan. If `bono_manage_autopilot` is not available, tell the user to request the Workflows module in Bono under Settings > Developers and reconnect.

1. Call `bono_get_profile` and ask which page the campaign is for if there is more than one. Ask what the campaign should achieve.
2. Check connected channels with `bono_get_channels` and the brand with `bono_get_brand`.
3. Propose a config: channels, cadence, topic source (their expertise pillars or a list) and approval mode. Recommend approval mode `approve` for a first campaign, so the user sees each post before it goes out.
4. Call `bono_manage_autopilot` with `action: "preview"`, then `action: "estimate"`. Show the next runs and the monthly credits, and compare them with the balance from `bono_get_credits`.
5. Save it with `action: "create"`. It stays paused.
6. Only turn it on after the user clearly says yes: call `bono_manage_autopilot` with `action: "resume"`, the `campaignId` and `confirm: true`. Once it is on, it publishes by itself.

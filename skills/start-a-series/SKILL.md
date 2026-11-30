---
name: start-a-series
description: Design a recurring Bono content series with the user, fill its Up next queue, and make or schedule the first episode. Use when the user wants a repeating format such as a weekly tip, case study or interview series.
---

# Start a content series

Series need the Workflows module. If `bono_manage_series` is not available, tell the user to request the Workflows module in Bono under Settings > Developers and reconnect.

1. Call `bono_get_profile` and ask which page to use if there is more than one. Ask what the series is about and who it is for.
2. Look at existing series with `bono_get_series` so you do not repeat one.
3. If `bono_list_templates` is available, show a few formats and what each costs per episode.
4. Propose a name, a format and five to ten first topics. Start it with `bono_manage_series` and `action: "start"`.
5. Ask whether to make the first episode now with `bono_instant_post` or put the series on a schedule with `bono_schedule_series`. Both spend credits: tell the user the cost and wait for a clear yes. Scheduling also needs `confirm: true`.

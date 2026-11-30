---
name: turn-meeting-into-posts
description: Pick a recent meeting recorded by Bono and turn its best moments into draft posts. Use when the user wants content from a call, podcast or meeting they had.
---

# Turn a meeting into posts

Meetings need the Meetings module. If `bono_list_meetings` is not available, tell the user to request it in Bono under Settings > Developers and reconnect.

1. List recent meetings with `bono_list_meetings` and ask which one to use.
2. Read the summary with `bono_get_meeting`. Do not quote other people from the meeting without asking the user first.
3. Get post angles with `bono_meeting_to_post` and `action: "angles"`, and show them.
4. Make a draft only for the angle the user picks, with `action: "draft"`. It costs credits: tell them the price first and wait for a yes.
5. The draft is saved in Bono. Offer the steps in the draft-post-in-my-voice skill to adapt it for LinkedIn or X, or to schedule it.

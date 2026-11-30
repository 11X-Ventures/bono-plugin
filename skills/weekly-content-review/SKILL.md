---
name: weekly-content-review
description: Review what went out on Bono last week, what is scheduled next, what needs approval, and suggest next week's topics. Use when the user asks how their content is doing or what is coming up.
---

# Weekly content review

1. Call `bono_get_profile` and ask which page to review if there is more than one.
2. Read the last 7 days and the next 7 days with `bono_get_calendar`.
3. If `bono_list_autopilots` is available, list upcoming Autopilot runs and call out any waiting for the user's approval.
4. If `bono_get_insights` is available, summarize website and newsletter results for the last 7 days. Use `bono_get_post_metrics` for posts that went out.
5. Suggest three topics for next week. `bono_get_topics` returns the saved ideas; asking for a fresh set replaces them, so only do that if the user wants new ones.

This is a read-only review: do not publish, approve runs or spend credits unless the user asks for that specific action afterwards.

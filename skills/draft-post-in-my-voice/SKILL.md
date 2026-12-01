---
name: draft-post-in-my-voice
description: Draft a LinkedIn or X post in the user's own trained Bono voice from an idea, notes or a link, then optionally schedule or publish it. Use when the user wants to write, draft or rework a social post with Bono.
---

# Draft a post in my voice

Bono keeps a trained model of how the user writes. Use it instead of writing in your own style.

1. Call `bono_get_profile` to find the user's pages. If there is more than one, ask which page the post is for.
2. Call `bono_get_brand` for that page (and `bono_get_training` when it is available) so the draft matches their pillars, audience and tone.
3. Write a short working draft from the user's idea: a title and a body in plain text. Check it with the `check-draft-for-ai-tells` skill and fix what it flags, then show it and let them adjust the angle before spending credits.
4. Creating the post costs credits. Check the price with `bono_get_credits`, tell the user, and wait for a clear yes. Then call `bono_create_post` with `pageId`, `title` and `content`.
5. For channel copy, call `bono_generate_content` with `format: "linkedin"` or `format: "twitter"` and the new `postId`. Each call costs credits, so ask first. Show the result.
6. Stop here unless the user asks to post it. Publishing is public and cannot be undone:
   - Check the connected channels and today's limits with `bono_get_channels`.
   - Confirm the exact post, network and time with the user.
   - Use `bono_schedule_post` for a time, or `bono_publish_post` to post now.

Never publish, schedule or spend credits without the user's explicit agreement to that exact action. If a tool is missing, the user's connection does not include that module: tell them to request it in Bono under Settings > Developers and reconnect.

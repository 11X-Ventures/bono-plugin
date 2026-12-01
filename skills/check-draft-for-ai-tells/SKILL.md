---
name: check-draft-for-ai-tells
description: Check a draft post, newsletter or thread for writing that sounds machine-made (hype words, "It's not X. It's Y.", throat-clearing openers, fake-profound endings) and for LinkedIn, X, Threads and newsletter limits, then fix only what was flagged. Use before showing, scheduling or publishing a draft, or when the user asks whether a post sounds like AI.
---

# Check a draft for AI tells

Bono drafts in the user's trained voice. This check catches what still reads as machine-written, using the open-source rules from `@heybono/unslop` (github.com/11X-Ventures/bono-kit).

1. Get the draft text and its channel (`linkedin`, `x`, `threads`, `newsletter`, or `generic`). For a Bono post, read it with `bono_get_post`.
2. Get the user's voice so their own words are respected: call `bono_get_brand` for the page. Treat its words to avoid as errors, and never flag words the user actually uses.
3. Run the check:
   - **If you can run shell commands**, pipe the draft in and read the JSON:
     ```bash
     printf '%s' "$DRAFT" | npx -y @heybono/unslop --channel linkedin --json --no-cta
     ```
     For a thread, separate posts with a line of `---`. If the project has a `voice.md`, it is picked up automatically; otherwise add the avoid words with a config file: `{"avoidWords": ["..."]}` passed as `--config`.
   - **Otherwise**, check the draft by reading it against the rules below.
4. Show the user a short list: the flagged phrase, why, and a suggested fix. Keep it to what was flagged; don't rewrite the rest.
5. Apply fixes only after the user agrees. To update a Bono post, use `bono_update_post` (free). Re-run the check once after the edits.

## The rules

| Rule | Flag |
|---|---|
| Avoid words | Anything on the user's avoid list. Always fix. |
| Hype words | "unlock", "game-changer", "delve", "leverage", "seamless", "revolutionize", "supercharge", "elevate", "utilize". Suggest the plain word. |
| Not X, it's Y | "It's not X. It's Y.", "less about X, more about Y", "not just X, but Y". Say what it is, once. |
| Throat-clearing | "Here's the thing", "Let's dive in", "In today's fast-paced world", "Picture this", "Unpopular opinion". Start with the point. |
| Fake-profound ending | "Let that sink in", "Read that again", "And that makes all the difference", or a bare "Thoughts?" / "Agree?" as the last line. End on the last real point. |
| Punctuation | More than about one em dash per 100 words; lines that trail off on "..."; more than three emoji or emoji as bullets; more than three hashtags (two on X). |
| Rhythm | "Faster. Simpler. Better." drumrolls; repeated lists of three; filler adverbs ("truly", "incredibly", "genuinely"). |
| Rhetorical opener | "Ever wondered...?", "Did you know...?" as the first line. Open with the answer, a number or a moment. |
| LinkedIn | Over 3,000 characters is an error. The first line should land within about 210 characters, before "see more". |
| X | 280 per post, where links count as 23 and emoji as 2. Offer to split a long post into a thread (`unslop --split --channel x`). |
| Threads | 500 characters per post. |
| Newsletter | Subject line (the first line) over about 60 characters. |

Skip code, links, quotes of other people, and hashtags the user asked for. Never publish or schedule as part of this check.

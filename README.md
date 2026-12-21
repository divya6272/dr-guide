# DR Guide: Anksh Physiotherapy Clinic, Indore

A small bilingual (English / हिन्दी) website that explains **Diastasis Recti (DR)** and the clinic's **Sunday online session**, so Dr. Shanu does not have to explain the same things in every Instagram DM.

## The problem
Dr. Shanu posts reels about DR. Women reply "DR" or send DMs, and the team then explains again, one by one: what DR is, what the session is, when it happens, how to join, whether there is a fee. The most common questions are *when, what time, how to join, what happens, is there a fee, how do I get added*.

## The solution
Send everyone one link. On that page they can:
1. Read **what DR is**, with a toggle for **before / after delivery** and a simple diagram.
2. Take a **Myth or Fact quiz**, or a **"which stage are you in?" quiz** that ends with a pre-written WhatsApp registration message.
3. See the **next Sunday session** (date calculated in IST), time, and how to register.
4. Ask the **assistant** a question. It answers only from the clinic's own information.
5. Contact the clinic: WhatsApp, call, Instagram, YouTube, directions.

## How the assistant stays safe
- **Grounded:** the model gets only the clinic's text (`content/content.js`) and must say "I do not have this information" otherwise.
- **No diagnosis, no exercises, no medicines, no promised results.** Questions about the user's own body are sent to the physiotherapist.
- **Red flags never reach the AI.** Heavy bleeding, fever, infected stitches, chest pain, severe pain, fainting, or thoughts of self-harm get a fixed reply (doctor / 112 / Tele-MANAS 14416) in both languages.
- **Falls back gracefully.** No key, AI down, rate limited: the FAQ matcher answers instead. The page works fully without any AI.
- **No health data is stored.** Quiz answers stay in the browser; nothing is saved on a server.

## Security
Strict Content-Security-Policy and other headers (`vercel.json`); the AI key lives only in a Vercel environment variable on the server, never in the browser or the repo; all text is rendered with `createElement`/text nodes (no `innerHTML`); input is length-limited and validated; best-effort rate limiting (8 questions / 10 min / visitor); contact links are built from digits-only / safe-character values.

## Project structure
```
index.html          page skeleton
css/style.css       design (colours from the clinic logo)
js/app.js, dom.js   rendering and interactions
content/content.js  ALL text in English + Hindi, edited by Dr. Shanu
lib/                pure logic: safety, faq, quiz, session, links, rate-limit, chat-core
api/chat.js         Vercel serverless function (thin wrapper around lib/chat-core.js)
tests/              unit tests (node --test)
```

## What Dr. Shanu must confirm (marked `CONFIRM` in `content/content.js`)
1. The **fee** (`SITE.session.fee`). Until then the site says "ask on WhatsApp".
2. **How people join** after registering (the site currently says the clinic team shares joining details).
3. **What happens in the session** and **who it is for** (especially whether pregnant women can attend).
4. All the education text and quiz answers. Then set `SITE.approved = true` to remove the "Draft" ribbon.

## Run and test
```bash
npm test        # unit tests
npm start       # static preview (the assistant falls back to the FAQ without the API)
```

## Deploy on Vercel
1. Import the GitHub repo in Vercel (no build command, no framework).
2. Add environment variable `GROQ_API_KEY` (and optionally `GROQ_MODEL`).
3. Deploy. Without the key the page still works; the assistant uses the FAQ.

## Result (fill in with real numbers only)
| | Before | After |
|---|---|---|
| "What is DR / how to join" DMs per week | _count for one week_ | _count for one week_ |
| Staff feedback | | |

## Honest limits
This is general education, not medical advice. Content was drafted from the clinic's reel text and common questions and must be reviewed by Dr. Shanu. The rate limiter is per server instance. Hindi text should be proofread by a native speaker.

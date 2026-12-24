# DR Guide: Anksh Physiotherapy Clinic, Indore

A bilingual (English / हिन्दी) website for Dr. Shanu Rohira Paryani's **Diastasis Recti (DR)** sessions. It answers, in one link, the questions the receptionist used to answer one by one on calls and DMs: what DR is, when the session is, how to join, what it costs, and why to join.

## The problem
Dr. Shanu promotes her Sunday DR webinar on Instagram. People then call or message the receptionist to ask what DR is, when it is, how to join, the fee, and why they should join. The receptionist explains the same things again and again.

## What the site does
- **Sunday group webinar (₹99), every Sunday 10:00 to 11:00 AM**, plus a **personal consultation (₹300)** and a **treatment package (₹1200**: 4 sessions in a month, one every week; afterwards the patient continues on her own).
- **Booking on the site:** the person chooses a session and leaves name and phone number. The server emails the request to the clinic (Resend), so it arrives as a notification on the clinic's phone. Without email settings the form runs in a clearly labelled demo mode and offers a pre-written WhatsApp message instead.
- **Your path with Dr. Shanu:** three session cards; each "Book" button selects that session in the booking form.
- **What is DR:** simple explainer with a before / after delivery toggle and an animated diagram.
- **Why join:** five reasons taken from the clinic's own poster. No promises about results.
- **Quizzes:** Myth or Fact (with progress bar) and "which stage are you in?".
- **FAQ and GenAI assistant** (English, Hindi, Hinglish), grounded only in the clinic's own information.
- **Reply Helper for staff** (`/staff.html`): the receptionist pastes a patient's question and gets a ready-to-send WhatsApp reply with the link to the page. This is where GenAI saves staff time directly.
- Contact: WhatsApp, call, Instagram, YouTube, Google Maps directions.

## How the GenAI stays safe
- **Grounded:** the model only sees `content/content.js` and must say it does not know otherwise.
- **No diagnosis, exercises, medicines or promised results.** Questions about the person's own body go to Dr. Shanu.
- **Red flags never reach the AI:** heavy bleeding, fever, infected stitches, chest pain, severe pain, fainting, or thoughts of self-harm get a fixed reply (doctor / 112 / Tele-MANAS 14416), in English, Hindi and Hinglish.
- **Always works:** with no key, an AI outage or a rate limit, a keyword FAQ matcher answers instead.
- **No health data is stored.** Quiz answers stay in the browser.
- Staff are told not to paste names, phone numbers or medical history into the Reply Helper.

## Security
Strict Content-Security-Policy and other headers (`vercel.json`); the AI key lives only in a Vercel environment variable on the server; all text is rendered with `createElement` and text nodes (no `innerHTML`); input is validated and length-limited; best-effort rate limits per visitor (ask: 8 per 10 minutes, staff replies: 20, bookings: 5 per hour); contact links are built from digits-only or allow-listed values; booking requests are validated again on the server, protected by a hidden honeypot field and a rate limit (5 per hour per visitor), nothing is stored in a database, and personal details are never logged.

## Structure
```
index.html, staff.html   pages
css/style.css            blue and white design from the clinic logo, animations
js/                      app.js, staff.js, dom.js, fx.js (scroll effects)
content/content.js       ALL text and fees, English + Hindi (Dr. Shanu edits this one file)
lib/                     pure logic: safety, faq, quiz, links, booking, rate-limit, chat-core, booking-core
api/chat.js, api/book.js Vercel serverless functions (assistant, bookings)
tests/                   53 unit tests (node --test)
```

## What Dr. Shanu must confirm (marked `CONFIRM` in `content/content.js`)
1. How the WhatsApp group link is shared after someone fills the form.
2. Whether the **personal consultation** is online or in the clinic, and how long it lasts.
3. All education text and quiz answers. Then set `SITE.approved = true` to remove the "Draft" ribbon.
4. How the clinic wants to confirm bookings (call or WhatsApp) so the confirmation text on the page matches.

## Run and test
```bash
npm test      # unit tests
npm start     # static preview (the assistant falls back to the FAQ without the API)
```

## Deploy on Vercel
Import the GitHub repo (no build command). Add environment variables:
- `GROQ_API_KEY` for the assistant (optional; without it the FAQ answers).
- `RESEND_API_KEY` and `BOOKING_TO_EMAIL` for booking emails (optional; without them the form runs in demo mode). Create the Resend account with the same email address as `BOOKING_TO_EMAIL`, because Resend's test sender only delivers to the account owner.

## Result (fill in with real numbers only)
| | Before | After |
|---|---|---|
| "What is DR / how to join / fees" calls and DMs per week | _count for one week_ | _count for one week_ |

## Honest limits
General education, not medical advice. Content was drafted from the clinic's reel text, poster and what the team shared, and must be reviewed by Dr. Shanu. Hindi should be proofread. The rate limiter is per server instance. Booking emails were tested with a mocked email service, not a real one, so send one test booking after deploying. The animations and layout were checked in a simulated browser, not on real devices, so test on a phone after deploying.

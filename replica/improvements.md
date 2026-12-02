# FamGenie improvements

Newest run first. Each run: ranked ideas, then what was built, then "Needs your call" (not built; the owner decides).

## 2026-12-02

Inputs: `CLAUDE.md`, `README.md`, `DEPLOY.md` (still no "What's next" section), `git log` (`main` unchanged since November:
6 commits), tests on `main` (`npm test` 5 suites and `npm run test:e2e` passed before this run), `replica/feedback.md` from
2026-11-11 (21 days old, so reused; no new research this run), November's open PR (`improve/2026-11-11`) and its ranked list,
the open monetize PR (`monetize/2026-11-11`), the four growth queues `marketing/queue/2026-11-09` to `2026-11-30` (drafts only:
every README says nothing has been posted yet, so there is no audience feedback), a code read of the text hook, the brief and the
scheduler, and the demo build at 390px wide (Home, Inbox, Money, Family). Missing on every branch: `replica/fixes.md`,
`marketing/results.md`, `marketing/posted.json`.

Not repeated here: November's items 1 to 3 (budget line in texts, month and check-in times in the family's time zone) are built
on `improve/2026-11-11`, still waiting for review. This run did not touch those lines.

| Rank | Idea | Evidence | Impact | Effort | Additive? |
|---|---|---|---|---|---|
| 1 | **Accept answers in words for a text check-in.** With a "Reply 1 / 2" check-in open, "yes", "ok", "here", "made it" or a thumbs up count as 1; "help", "need a ride", "pick me up" count as 2 and text the parent at once. Digits work exactly as before; anything else still goes to the inbox. | Code: `hooks/sms.js` accepted only the digits 1 or 2, so "Yes" or "Need a ride" landed in the inbox, the check-in stayed open, and **a kid asking for a ride in words did not trigger the parent's text**. The app's own demo imagines kids answering `'ok 👍'` (`app.js` `demoReply`). November #5. No user report yet: this is about how kids text, not a quote. | H | S | yes. **Built** |
| 2 | **"Close to budget" line in the brief** when a child has spent 90%+ of their monthly budget (the point where the Money meter already turns hot), or is over it, with a See button to Money. Rules decide; the AI only words it. | Greenlight review: "Greenlight needs to add low balance alert on child's account that is texted to parent." ([Trustpilot](https://www.trustpilot.com/review/greenlight.com?page=5), feedback.md #13). November #6. `app.js` meter `pct >= 90 ? 'hot'`. | M | S | yes. **Built** |
| 3 | Make failed alert texts visible: if the late alert or the "needs a ride or help" text to the parent fails (Twilio error), show it in the brief. Today it is only a log line (`lib/cron.js`, `hooks/sms.js`). | Life360: "never notified!" (feedback.md #6); ClassDojo: notifications "don't come through" (#9). November #4. | H | M | yes (new table or column, new data only). Not built this run: it edits `lib/cron.js`, which the open monetize PR also edits; better after that PR is decided. |
| 4 | A kid texting "2" or "need a ride" **when no check-in is open** (or after the 2-hour window) still goes only to the inbox, where it shows as "waiting on a reply" (priority 4) and no text goes to the parent. Option: treat a kid's "2" / help words as a help signal any time. | Code: `hooks/sms.js` only reads 1/2 when a reply check-in is open; `ruleBrief` lists inbox texts at p 4. Found in this run's sweep. | H | S | **needs your call**: it changes when FamGenie texts a parent and could misfire on a kid's ordinary "2" (for example, an answer to a tutor's question). |
| 5 | One brief line per pair of overlapping weekly activities, not one for today and another for tomorrow. In the demo, two of the six visible brief lines are the same Soccer/Swim overlap. | Demo at 390px, Home (2026-12-02). | M | S | yes |
| 6 | Per-member delivery list for group texts ("sent to 7 of 8: Jen failed"). | Remind: "It is hard to tell sometimes who all received a message." (feedback.md #11). November #7. | M | M | yes |
| 7 | Quiet hours for late alerts (no texts 9pm to 7am except "needs help"). | Bark: alerts "just ridiculous" (#8), "ridiculously wrong" (#7). November #8. | M | M | yes (optional setting; old families keep today's behaviour) |
| 8 | Snooze a single date from a synced calendar (a cancelled practice) so it doesn't trigger a late alert. | FamilyWall: "Is there anyway to snooze specific dates on the calendar that are syncing" (feedback.md, Also seen). November #9. | M | M | yes |
| 9 | Larger tap area for the "Schedules" and "Manage" header links on Home (measured 20px tall at 390px). WCAG 2.2 asks for 24px or enough spacing. | Playwright measurement of the demo, 390x844. | L | S | yes |
| 10 | Growth copy: "never holds your money" and "works by plain text" as `brand.json` facts. Still not added: the growth branches change `brand.json` screen recipes only. | November #10; feedback.md #10, #14. | M | S | needs your call |

### Built on `improve/2026-12-02`

1. **Check-in answers in words** (`lib/sms.js` `checkinAnswer`, used by `functions/hooks/sms.js`). Fixed word lists, at most
   40 characters; "1"/"2" handling is unchanged (same rule: up to 4 characters with a single 1 or 2). The signal and the parent's
   text say what was matched: `Replied "yes": made it`, and `Maya replied "need a ride": needs a ride or help. Call them now.`
   Digit answers keep their exact old wording ("Replied 1: made it", "Maya replied 2: ..."). The quoted part only ever comes from
   the fixed lists, never from the kid's free text. The question sent to the kid is unchanged.
2. **Budget line in the brief** (`shared.js` `ruleBrief`, `lib/brief.js` loads paid entries from about the last month, `app.js`
   gives the line the money tag and a See button to Money). "Maya has spent $140.00 of this month's $150.00 budget ($10.00 left)."
   or "Leo is $5.00 over this month's $40.00 budget." Uses `tally` and `monthKey` with the family's time zone. On `main` those
   ignore the zone (UTC, as today). Once November's PR is merged they follow it, with no further change needed.

Tests: `test/sms.test.mjs` (digits as before; 15 word answers for 1 and 6 for 2, including curly apostrophes and skin-tone thumbs;
10 messages that must still go to the inbox), `test/ics.test.mjs` (budget item at 90%, not at 87%, over budget, top-ups and
allowances not counted, last month not counted, waiting requests not counted, no budget no item), `test/e2e.test.mjs` ("Yes!"
answers an open check-in; "Need a ride" texts the parent `Maya replied "need a ride"...`; both signals stored; after a $100
payment the brief says "Maya has spent $140.00 of this month's $150.00 budget ($10.00 left).").
No new routes, tables, settings or stored fields. No phone numbers or locations go anywhere new. The brief line's text (names and
amounts) is part of what the AI words, like the money-request lines already are.

### Needs your call (not built)

Carried from November, still open:
- **Brand facts for ads**: add "never holds or moves money" and "works by plain text" to `marketing/brand.json` facts.
- **Forward-to address for school email** instead of Gmail read-only (Gmail is a restricted scope with a yearly security
  assessment, per `DEPLOY.md`).
- **Translated kid pages and texts** (Spanish first). ClassDojo reviewer on Capterra (feedback.md, November section). L effort.
- **COPPA before launch**: verifiable parental consent and a written retention policy for under-13s. Needs counsel, not code.
- **A "What's next" section in `DEPLOY.md`** so monthly runs can read the owner's own priorities. Still missing.

New this run:
- **Help words outside an open check-in** (#4): should a kid's "2", "help" or "need a ride" text the parent even when no check-in
  is open? Safer for real emergencies, but it changes when FamGenie texts parents and can misfire.
- **Order of the open PRs**: November's improve PR and the monetize PR both append to the same `"test"` line in `package.json`
  (a one-line conflict between those two). This PR leaves `package.json` alone (its tests go into existing files) and copies
  `replica/feedback.md` byte for byte; `replica/improvements.md` is November's file with this section added on top, so whichever
  of the two improve PRs merges second keeps this file's version.

## 2026-11-11

Inputs: `CLAUDE.md`, `README.md`, `DEPLOY.md`, `git log` (5 commits), tests (`npm test`, `npm run test:e2e` both passed on
`main`), `replica/feedback.md` (new this run: 14 competitor quotes from 9 pages), growth queue `marketing/queue/2026-11-09/`
on `origin/growth/2026-11-09` (drafts only, no audience feedback yet), a code read of the API, kid pages and scheduler, and the
demo build at 390px wide (Home and Money). Missing: `replica/fixes.md`, `marketing/results.md`, `marketing/posted.json`, and
`DEPLOY.md` has no "What's next" section.

| Rank | Idea | Evidence | Impact | Effort | Additive? |
|---|---|---|---|---|---|
| 1 | **Budget line in the parent's money-request text.** "Maya asked for $40.00 to Priya Shah (Tutoring)... After this: $110.00 left of $150.00 this month." or "This would be $10.00 over this month's $150.00 budget." Same math as the app's "After this". | Greenlight review: "Greenlight needs to add low balance alert on child's account that is texted to parent." ([Trustpilot](https://www.trustpilot.com/review/greenlight.com?page=5), feedback.md #13). The app already shows "After this" on the Money card (`app.js` ~line 628) but the text (`lib/kid.js`) didn't, so a parent deciding from the text was missing it. | H | S | yes. **Built** |
| 2 | **Fix: monthly budgets use the family's time zone.** `monthKey` used UTC, so a payment at 7pm on Oct 31 in Chicago counted toward November, and "left this month" reset early on the last evening of each month (US families, every month). | Code: `shared.js` `monthKey = (ts) => new Date(ts).toISOString().slice(0, 7)`; new unit test shows Oct 31 7pm CDT → `2026-11` before the fix. | M | S | yes. **Built** (optional `tz` parameter; old calls behave the same) |
| 3 | **Fix: check-in page shows expiry on the family's clock.** "This link works once and expires at 5:15 PM" was always Chicago time, so 6:15 PM in New York showed as 5:15 PM. | Code: `lib/pages.js` hard-coded `timeZone: 'America/Chicago'`; new `test/pages.test.mjs`. | M | S | yes. **Built** |
| 4 | Make failed alert texts visible: if the late alert or the "replied 2: needs help" text to the parent fails (Twilio error), show it in the brief so it isn't silently lost. Today the failure is only a log line (`lib/cron.js`, `hooks/sms.js`). | Life360: "never notified!" (feedback.md #6); ClassDojo: notifications "don't come through" (#9); Remind: "hard to tell ... who all received a message" (#11). | H | M | yes (needs a small new table or a status column on `alerts_sent`; new data only, old data still reads) |
| 5 | Accept "yes", "y", "ok" as a "1" reply to a text check-in (keep "1"/"2" as the documented answers). Today "Yes" lands in the inbox and the check-in stays open. | Code: `hooks/sms.js` accepts only the digits 1 or 2. No user report yet; a guess about how kids reply. | M | S | yes |
| 6 | "Close to budget" item in the brief when a child has spent 90%+ of their monthly budget (the Money meter already turns "hot" at 90%). Rules decide; the AI only words it. | Greenlight quote #13 (low-balance alert); `app.js` meter `pct >= 90 ? 'hot'`. | M | S | yes |
| 7 | Per-member delivery list for group texts ("sent to 7 of 8: Jen failed"). Today the status is a count only. | Remind: "It is hard to tell sometimes who all received a message." (#11) | M | M | yes |
| 8 | Quiet hours for late alerts (e.g. no texts 9pm to 7am except "needs help"). | Bark: "alerts ... just ridiculous" (#8), "ridiculously wrong" (#7). | M | M | yes (new optional setting; old families default to today's behaviour) |
| 9 | Snooze a single date from a synced calendar (e.g. a cancelled practice) so it doesn't trigger a late alert. | FamilyWall: "Is there anyway to snooze specific dates on the calendar that are syncing" (feedback.md, Also seen). | M | M | yes |
| 10 | Growth copy: "works by plain text, no app for coaches" and "FamGenie never holds your money" as tested angles. | Remind dropped SMS (#10); Greenlight held funds (#14). | M | S | needs your call (add to `brand.json` facts first; marketing, not app) |

### Built on `improve/2026-11-11`

1. Budget line in the parent's request text (`lib/kid.js` `budgetLine`, `shared.js` `budgetAfter`). Only when the child has a
   monthly budget; if the lookup fails, the text goes out as before. Uses plain `'` so texts stay in one SMS encoding.
2. `monthKey(ts, tz)` and `tally(entries, kids, month, tz)` take an optional time zone. The app, the kid page and the new text
   pass the family's time zone. Without `tz` both behave exactly as before.
3. `checkinPage({..., tz})`: `/c/<token>` passes the family's time zone; default stays `America/Chicago`.

Tests: `test/shared.test.mjs` (monthKey and tally across a month boundary in three zones; `budgetAfter` under, at and over budget,
and with no budget), new `test/pages.test.mjs` (expiry time in New York, Los Angeles and the default), `test/e2e.test.mjs`
(the parent's text after a `PAY 40` shows "$110.00 left of $150.00"; after paying, the kid page shows $110.00 left and a $120
request texts "This would be $10.00 over this month's $150.00 budget").
No new routes, tables, settings or stored fields. No location or phone data goes anywhere new; the AI is not involved.

### Needs your call (not built)

- **Brand facts for ads** (#10): add "never holds or moves money" and "works by plain text" to `marketing/brand.json` facts so
  growth posts can use them.
- **Forward-to-address for school email** instead of Gmail read-only (DEPLOY.md already notes Gmail is a "restricted" scope
  with a yearly security assessment). New intake path and new privacy surface: owner decision.
- **Translated kid pages and texts** (Spanish first). A ClassDojo reviewer noted some parents and nannies "might not be so good
  at understanding English" ([Capterra](https://capterra.com/p/124446/ClassDojo/reviews/)). Additive but L effort and changes copy
  in every text; worth a decision on languages and who reviews translations.
- **COPPA before launch**: verifiable parental consent and a written retention policy for under-13s (README). Needs counsel,
  not code.
- **Add a "What's next" section to `DEPLOY.md`** so monthly runs can read the owner's own priorities.

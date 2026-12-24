# FamGenie · week of 2026-12-28 · Set the school week once

**Approve by merging this pull request.** Facebook and Instagram posts then go out at their times. Everything else is a ready-to-paste draft.
To change something, edit `marketing/campaigns/2026-12-28.json` and rebuild, or set `"skip": true` on a post. Delete a post to drop it.

**Goal:** Sign-ups carrying this week's utm_campaign, compared by utm_source (facebook, instagram bio, linkedin, reddit, tiktok, group), to see whether a back-to-school routine angle (weekly activities, who's-driving overlaps, school-email to-dos) brings in parents of younger, busy multi-kid families.
**Why this angle:** New Year's week, and most US schools restart around Jan 4-5: parents are rebuilding the weekly routine of school, practices, lessons and tutoring, and the first week back brings forms and notices. Several real features have never led a week: weekly activities in Schedules (e.g. Soccer, Tue & Thu 4:30-6), the brief's rule that flags two kids due in different places at the same time and asks who's driving (school days are left out as routine), school emails pulled in read-only from Gmail (field trips, forms, early dismissals) and turned into to-dos in the brief, and the optional late-alert text: one text if a child under 18 isn't confirmed 10 minutes after a scheduled activity starts, confirmed only by something the child or parent does (a check-in, a reply, the child's own phone automation). Earlier weeks led with arrival check-ins, holiday schedules and the late text in a holiday setting, the inbox and Held messages, the People inbox and pay handles, calendar links plus the morning brief, and the kid page with money approval. No results yet: there is no results.md or posted.json and all earlier growth PRs are unmerged, so this week adds another comparable baseline rather than building on measured wins. No posts on the morning of Jan 1.

## facebook · Mon, Dec 28, 12:15 PM · auto after approval

![fb-week-once](ads/week-once-portrait.jpg)

```text
School starts again next week, and the weekly puzzle comes back with it: practice Tuesdays and Thursdays, swim on Wednesdays, tutoring Thursday night.

In FamGenie you add each one once as a weekly activity (who, which days, what time, where). From then on, every day shows who needs to be where, and your brief points out anything that needs you.

Ten minutes this week saves re-checking the fridge calendar every afternoon. Free to start: https://famgenie.chase-51e.workers.dev/?utm_source=facebook&utm_medium=social&utm_campaign=2026-12-28-set-the-school-week-once&utm_content=fb-week-once
```

_Posts automatically at the time shown after this is approved (merged)._

## instagram · Mon, Dec 28, 7:30 PM · auto after approval

![ig-week-once](ads/week-once-portrait.jpg)

```text
Set the school week once.

Before school starts back, add each kid's weekly activities to FamGenie: soccer Tue & Thu 4:30–6, swim Wednesdays, tutoring Thursday at 7. Every day then shows who needs to be where, without rebuilding the plan each morning.

Free to start. Link in bio.

#backtoschool #parenting #momlife #dadlife #familyschedule #newyear #busyparents
```

_Posts automatically at the time shown after this is approved (merged)._

## linkedin · Tue, Dec 29, 12:00 PM · post by hand

![linkedin-rules-first](ads/back-to-routine-landscape.jpg)

```text
A lesson from building FamGenie, a family assistant for parents of kids aged 4 to 22.

The daily brief is the part people call "AI", but the AI doesn't decide anything in it. Plain rules decide what needs a parent; the AI only words it. Two of those rules taught me the most:

1. Who's driving? If two kids are due in different places at roughly the same time today or tomorrow, the brief asks who's driving. My first version flagged school every weekday, which was useless: school is routine (bus, carpool). So school days are left out, and so are kids old enough to get themselves there.

2. Late alerts. If a child under 18 isn't confirmed 10 minutes after a scheduled activity starts, the parent gets one text, once. "Confirmed" only comes from something someone does: the child checks in, replies, or their own phone automation fires. No covert tracking, and at 18 it stops.

Keeping the decisions in rules makes the product predictable and testable, and it means phone numbers and locations never go to the AI.

With school restarting next week, this is the week families rebuild their routine, so it's the week I'm asking for feedback. Free plan: https://famgenie.chase-51e.workers.dev/?utm_source=linkedin&utm_medium=community&utm_campaign=2026-12-28-set-the-school-week-once&utm_content=linkedin-rules-first
```

_Post by hand from your profile or the company page: paste the text, attach the image._

## tiktok · Tue, Dec 29, 7:30 PM · post by hand

![tiktok-weekly-activity](ads/week-once-story.jpg)

```text
Back-to-school reset: I add each kid's weekly activities once and stop rebuilding the week every Sunday. Free to start, link in bio. #backtoschool #parentsoftiktok #momtok #dadsoftiktok #familyschedule
```

**Script:**

1. Use the rendered video "weekly-activity-tour" (sample family only).
2. 0-2s HOOK (text on screen, voiceover): "Set the school week once."
3. 2-6s Screen recording, Family tab, Schedules: Soccer practice, Swim lesson, School, Chemistry tutoring, each marked Weekly. VO: "Every practice, lesson and tutor session, added once."
4. 6-12s Tap "+ Weekly activity": type "Basketball practice", pick the kid, Mon and Wed, 5:30 to 7, Save. VO: "Who, which days, what time. Done."
5. 12-16s VO: "Now every day shows who needs to be where, and if two kids need to be in different places at once, my brief asks who's driving."
6. 16-19s TAKEAWAY card: "Set it once. Stop re-planning every Sunday." End on logo, "Free to start, link in bio."
7. Notes: speak to parents, not kids; don't show a map or say anything about location.

_Post by hand from the TikTok app: use the video (or record the script), paste the caption._

## facebook · Wed, Dec 30, 7:30 PM · auto after approval

![fb-whos-driving](ads/whos-driving-portrait.jpg)

```text
Soccer at the park and swim at the Y, both at 4:30. You find out at 4:10.

FamGenie compares your kids' activities for today and tomorrow. When two of them need to be in different places at the same time, your brief says so and asks who's driving, early enough to text a carpool parent or swap with your partner. School days are left out, since the bus and carpool are already routine.

Add your weekly activities before school starts back. Free to start: https://famgenie.chase-51e.workers.dev/?utm_source=facebook&utm_medium=social&utm_campaign=2026-12-28-set-the-school-week-once&utm_content=fb-whos-driving
```

_Posts automatically at the time shown after this is approved (merged)._

## instagram · Thu, Dec 31, 12:15 PM · auto after approval

![ig-whos-driving](ads/whos-driving-portrait.jpg)

```text
Two kids, two places, same time. Who's driving?

FamGenie checks your kids' weekly activities for today and tomorrow, and when two overlap in different places, your brief asks the question for you, while there's still time to sort the ride.

One small thing off the list for the new year. Free to start, link in bio.

#backtoschool #carpool #momlife #dadlife #parenting #newyear #familylife
```

_Posts automatically at the time shown after this is approved (merged)._

## reddit · Sat, Jan 2, 11:00 AM · post by hand

**Where:** r/webdev, Showoff Saturday (Saturday only; last used 11-23, outside the 4-week window). I couldn't fetch the subreddit rules from here, so read the sidebar and Showoff Saturday rules by hand before posting, use any required flair, and reply to comments the same day.

**Title:** Showoff Saturday: a family schedule app on a Cloudflare Worker + D1, plain JS, no build step

![reddit-showoff-saturday](ads/back-to-routine-landscape.jpg)

```text
Disclosure: I made this. FamGenie is a web app for parents: check-ins, one inbox for tutors and coaches, kids' money requests that parents approve, and schedules. This post is about the schedule part, since a lot of families rebuild their weekly routine when school starts back next week.

How it works under the hood:

- Weekly activities are stored as rules ({kidIds, title, days: [0-6], start: "16:30", end: "18:00", placeId}) and expanded into dated events for a window in the family's time zone. Wall-clock to UTC goes through Intl.DateTimeFormat with a small correction loop, so 4:30pm stays 4:30pm across DST changes.
- A "who's driving?" rule looks for two younger kids due in different places within about 45 minutes of each other today or tomorrow. School is skipped on purpose; flagging the bus every weekday was noise.
- A Worker cron runs every 10 minutes. If a child under 18 isn't confirmed 10 minutes after an activity starts (confirmation only comes from the child checking in, replying, or their own phone automation), the parent gets one text. Dedupe is an INSERT OR IGNORE into an alerts table keyed by kid and start time, so retries never double-text.
- The same shared.js runs in the browser and the Worker, so the Today view and the server alert agree. Rules decide what needs a parent; an LLM only words the brief, and no phone numbers or locations go to it.

Stack: one Cloudflare Worker serving static files and the API, D1 tables created in code on first use, no framework. There's a demo with a sample family (Family tab, Schedules) and a free plan: https://famgenie.chase-51e.workers.dev/?utm_source=reddit&utm_medium=community&utm_campaign=2026-12-28-set-the-school-week-once&utm_content=reddit-showoff-saturday

Happy to hear how you'd handle the recurrence and time-zone parts differently.
```

_Post by hand. Read the subreddit rules first, post as yourself, reply to every comment, and don’t post the same thing to several subreddits._

## instagram · Sat, Jan 2, 7:30 PM · auto after approval

![ig-school-email](ads/school-email-portrait.jpg)

```text
The first week back brings the emails: a field trip form, a conference sign-up, an early dismissal.

Connect Gmail read-only and FamGenie finds those school emails and puts them in your brief as to-dos, with a Done button. Disconnect any time.

Free to start, link in bio.

#backtoschool #parenting #momlife #dadlife #schoolmom #organizedmom
```

_Posts automatically at the time shown after this is approved (merged)._

## group · Sun, Jan 3, 12:30 PM · post by hand

**Where:** A local parents' Facebook group or the school PTO page. Ask the admin first whether a member may share an app they made; post only with a yes and follow any promo-day rules.

![group-school-week](ads/back-to-routine-square.jpg)

```text
Hi all, full disclosure: I made the app I mention at the end, so skip this if app posts aren't your thing (I checked with the admins first).

A back-to-school tip that works with or without any app: tonight, write each kid's weekly activities in one place (days, times, where), then look for any afternoon where two kids need to be in different places at once. Sorting those rides now beats finding out at 4pm on Tuesday.

I built FamGenie, a family assistant for parents, around that same idea:

- Add each weekly activity once; every day then shows who needs to be where.
- When two kids overlap in different places today or tomorrow, the brief asks who's driving.
- If you connect Gmail (read-only), school emails like field trip forms and early dismissals show up as to-dos.

There's a free plan. If you try it this week, I'd like to hear what's missing for families here: https://famgenie.chase-51e.workers.dev/?utm_source=group&utm_medium=community&utm_campaign=2026-12-28-set-the-school-week-once&utm_content=group-school-week
```

_Ask the group admin first, then post as yourself. Never in groups that ban promotion._

## facebook · Sun, Jan 3, 7:00 PM · auto after approval

![fb-sunday-before](ads/back-to-routine-portrait.jpg)

```text
School tomorrow. Here's the 10-minute version of getting the week back on track in FamGenie:

1. Add each kid's weekly activities once: who, which days, what time, where.
2. Glance at tomorrow. If two kids need to be in different places at once, your brief asks who's driving.
3. Turn on late alerts if you want them: if a child under 18 hasn't checked in 10 minutes after an activity starts, you get one text. A check-in is your kid's own tap or reply.

Free to start: https://famgenie.chase-51e.workers.dev/?utm_source=facebook&utm_medium=social&utm_campaign=2026-12-28-set-the-school-week-once&utm_content=fb-sunday-before
```

_Posts automatically at the time shown after this is approved (merged)._

## Videos (Reels, TikTok, Shorts)

- [video/weekly-activity-tour.mp4](video/weekly-activity-tour.mp4)

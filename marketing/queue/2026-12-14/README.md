# FamGenie · week of 2026-12-14 · Paste the calendar link once

**Approve by merging this pull request.** Facebook and Instagram posts then go out at their times. Everything else is a ready-to-paste draft.
To change something, edit `marketing/campaigns/2026-12-14.json` and rebuild, or set `"skip": true` on a post. Delete a post to drop it.

**Goal:** Sign-ups carrying this week's utm_campaign, counted per utm_source (facebook, linkedin, reddit, group), to see which channel brings parents in for the calendar and brief features.
**Why this angle:** This is the last school week before winter break for most US districts: half days, concerts, class parties and the break dates themselves all live on school and team calendars, and the routine flips completely on Dec 18-19 (camps, sitters, grandparents, kids home all day). Two real features fit and have never been the lead: calendar links (paste a school, team or family .ics or webcal:// link once, pick which kids it's for, events that name a child go to that child, refreshed hourly in the live app, plus read-only Google Calendar) and the brief at the top of Home (rules pick what needs you: money requests, overlapping activities in different places, texts waiting on a reply, school-email to-dos; the AI only words it). Earlier weeks led with arrival check-ins, holiday schedules and Ask FamGenie, travel check-ins and drafted replies, the Held inbox and gift tally, and the People inbox and saved pay handles, so this rotates to setup-once calendars. No results yet (no results.md or posted.json), so this week adds another comparable baseline per channel.

## facebook · Mon, Dec 14, 12:15 PM · auto after approval

![fb-calendar-link](ads/calendar-link-once-portrait.jpg)

```text
Last school week before break, and the school calendar is doing a lot: a half day, the winter concert, the class party, and the date everyone goes back in January.

Instead of typing those into my phone one at a time, I paste the school's calendar link into FamGenie once. Most school, district and team sites have one. Look for "Subscribe", "iCal" or "Add to calendar" (the link ends in .ics or starts with webcal://).

Pick which kid it's for, and the events land on that kid's week. On a whole-family calendar, events that name a child go to that child. The live app refreshes calendar links every hour, so a moved date shows up on its own.

Do it once before break and January is already there when school starts again. Free to start: https://famgenie.chase-51e.workers.dev/?utm_source=facebook&utm_medium=social&utm_campaign=2026-12-14-paste-the-calendar-link-once&utm_content=fb-calendar-link#family
```

_Posts automatically at the time shown after this is approved (merged)._

## instagram · Mon, Dec 14, 7:30 PM · auto after approval

![ig-calendar-link](ads/calendar-link-once-portrait.jpg)

```text
Half day Wednesday? Concert Thursday? Back in January on which date?

The school already put all of it in a calendar link. Paste it into FamGenie once (look for "Subscribe" or "iCal" on the school or team site), choose which kid it's for, and those dates show up on that kid's week. It refreshes every hour in the live app.

One paste, no retyping. Free plan, link in bio.

#parenting #momlife #dadlife #schoolcalendar #busyparents #winterbreak #familyorganization
```

_Posts automatically at the time shown after this is approved (merged)._

## linkedin · Tue, Dec 15, 12:00 PM · post by hand

![li-founder-calendars](ads/break-week-view-landscape.jpg)

```text
A lesson from building FamGenie, a family assistant for parents of kids aged 4 to 22.

The obvious way to build a family schedule is a form: Soccer Tuesday and Thursday, school 8 to 3, tutoring Thursday night. FamGenie has that, and it's right for the weekly stuff. But it falls apart the week a school sends a half day, a concert and a two-week break, which for most US families is this week.

The data parents need was already sitting on every school and team website: a calendar link. So parents paste a .ics or webcal:// link once, choose which kids it's for, and the app refreshes it every hour.

What surprised me was how much of the work hides in those files. All-day events next to timed ones. Times in UTC, in a named time zone, or in no time zone at all. Repeating events with exceptions and single moved instances. A whole-family calendar where the only clue about which kid an event is for is the child's name in the title.

The lesson: before asking people to type data in, look for where it already lives and meet it there. Typing is the part busy parents skip. A link pasted once keeps working through the week the routine changes completely.

The same schedule feeds the brief at the top of the app: rules decide what needs a parent (two kids' activities overlapping in different places, a money request, a text waiting on a reply), and the AI only words it.

It's free to start if you want to look: https://famgenie.chase-51e.workers.dev/?utm_source=linkedin&utm_medium=community&utm_campaign=2026-12-14-paste-the-calendar-link-once&utm_content=li-founder-calendars

#buildinpublic #parenting #productdesign
```

_Post by hand from your profile or the company page: paste the text, attach the image._

## tiktok · Tue, Dec 15, 7:00 PM · post by hand

![tiktok-calendar-link](ads/calendar-link-once-story.jpg)

```text
The school calendar link is hiding on the school website. Paste it once and every half day and break date lands on your kid's week. Free to start, link in bio. #parentsoftiktok #momtok #dadsoftiktok #winterbreak #schoolcalendar
```

**Script:**

1. Use the rendered video "calendar-tour" (sample family only).
2. 0-2s HOOK (text on screen, voiceover): "Stop retyping the school calendar."
3. 2-6s Screen recording, Family > Schedules. VO: "Every school and team site has a calendar link. Look for Subscribe or iCal."
4. 6-11s Tap "+ Calendar link": the sheet with Name, Calendar link, Type (School, Team or activity, Family) and which kids. VO: "Paste it once and pick which kid it's for."
5. 11-16s Home > Today / the kid's week showing a calendar event (e.g. the sample early dismissal). VO: "Half days and break dates show up on their week. The live app refreshes it every hour."
6. 16-19s TAKEAWAY card: "Paste the calendar link once. Stop retyping." End on logo, "Free to start, link in bio."
7. Notes: speak to parents; don't show or mention location.

_Post by hand from the TikTok app: use the video (or record the script), paste the caption._

## group · Tue, Dec 15, 8:00 PM · post by hand

**Where:** A local parents' Facebook group or the school PTO page. Ask the admin first whether a member may share an app they made; post only with a yes and follow any promo-day rules. Tip: if the PTO page shares the school's calendar link, mention where to find it.

![group-calendar-link](ads/calendar-link-once-square.jpg)

```text
Hi all, full disclosure: I made the app I mention below, so skip this if app posts aren't your thing (I checked with the admins first).

A tip that helped me this week, app or not: most school and district websites have a calendar link (look for "Subscribe", "iCal" or "Add to calendar"). Adding it to your phone's calendar puts every half day, concert and break date there, and it updates when the school changes something.

I built FamGenie, a family assistant for parents, partly around that link:

- Paste a school, team or family calendar link once and choose which kids it's for. Events that name a child go to that child.
- Add weekly activities (practice, lessons, tutoring) next to it, so each kid has one week view.
- A short brief at the top of the app shows what needs you: two kids' activities overlapping in different places, a money request, a text waiting on a reply.

There's a free plan. If you try it over break, I'd like to hear what's missing for families like ours: https://famgenie.chase-51e.workers.dev/?utm_source=group&utm_medium=community&utm_campaign=2026-12-14-paste-the-calendar-link-once&utm_content=group-calendar-link
```

_Ask the group admin first, then post as yourself. Never in groups that ban promotion._

## instagram · Wed, Dec 16, 12:15 PM · auto after approval

![ig-brief](ads/brief-first-thing-portrait.jpg)

```text
Before the day starts, one look: what actually needs you?

The brief at the top of FamGenie answers that. Rules decide what goes in (two kids' activities overlapping in different places, a money request waiting for you, a text from the coach you haven't answered, a to-do from a school email) and the AI only words it. Everything else stays quiet.

Free plan, link in bio.

#parenting #momlife #dadlife #busyparents #workingparents #familyorganization
```

_Posts automatically at the time shown after this is approved (merged)._

## facebook · Wed, Dec 16, 7:30 PM · auto after approval

![fb-brief](ads/brief-first-thing-portrait.jpg)

```text
Party day at school, a half day tomorrow, and two kids with practice at the same time across town. This week the question isn't what's on the calendar. It's which part needs me.

That's what the brief at the top of FamGenie is for. It puts the things that need a parent first:
- two kids' activities that overlap in different places ("who's driving?")
- a money request waiting for your yes
- a tutor, teacher or coach waiting on a reply
- to-dos from school emails, if you connect Gmail (read-only)

Rules decide what makes the list. The AI only writes it up, and it never sees phone numbers or locations. If nothing needs you, it says so.

Free to start: https://famgenie.chase-51e.workers.dev/?utm_source=facebook&utm_medium=social&utm_campaign=2026-12-14-paste-the-calendar-link-once&utm_content=fb-brief
```

_Posts automatically at the time shown after this is approved (merged)._

## reddit · Thu, Dec 17, 9:00 AM · post by hand

**Where:** r/SideProject (last used 11-09, outside the 4-week window). I couldn't load the sub's rules page during planning (the request was blocked), so read the sidebar and rules before posting, use any required flair, and reply to comments the same day.

**Title:** I built a family assistant, and the hard part was school calendar files, not the AI

![reddit-sideproject](ads/calendar-link-once-landscape.jpg)

```text
I made FamGenie, a web app for parents of kids aged 4 to 22: check-ins, one inbox for tutors and coaches, kids' money requests that parents approve, and schedules. Sharing it here because of one design choice that turned into most of the work.

Weekly activities are easy to type in (practice Tue and Thu, 4:30 to 6). December isn't: half days, concerts, the break dates. Nobody retypes those, and the school already publishes them.

So alongside weekly activities there are calendar links. Parents paste a .ics or webcal:// link from the school or team site, choose which kids it's for, and the Worker refreshes it every hour. I wrote a small iCal reader instead of pulling in a library, and the edge cases were the real project:

- all-day events next to timed ones
- times in UTC, with a TZID, or floating with no zone at all
- repeating events (daily and weekly with INTERVAL, BYDAY, UNTIL, COUNT) plus EXDATE and single moved instances
- whole-family calendars where the only hint about which kid an event is for is the child's name in the title, so I match names on word boundaries

The schedule then feeds a brief: plain rules decide what needs a parent (overlapping activities in different places, a pending money request, a text waiting on a reply) and Claude only words it. No phone numbers or locations go to the model.

Stack: Cloudflare Worker, D1, plain JS with no build step. There's a demo with a sample family and a free plan: https://famgenie.chase-51e.workers.dev/?utm_source=reddit&utm_medium=community&utm_campaign=2026-12-14-paste-the-calendar-link-once&utm_content=reddit-sideproject

What I'd love feedback on: is "paste the school calendar link" something parents can actually find on their school's site, or does it need a walkthrough?
```

_Post by hand. Read the subreddit rules first, post as yourself, reply to every comment, and don’t post the same thing to several subreddits._

## facebook · Fri, Dec 18, 12:15 PM · auto after approval

![fb-break-week](ads/break-week-view-portrait.jpg)

```text
First day of break for a lot of us, and the routine just changed completely: day camp instead of school, a sitter two afternoons, a few days at the grandparents'.

Here's how I reset it in FamGenie:
1. If school is set up as a weekly activity, uncheck its days (or remove it until January).
2. Paste the camp or team calendar link if they have one, as "Team or activity", and pick which kid it's for.
3. Add the new weekly things: the sitter afternoons, the swim lesson that moved.

Each kid's "This week" view updates, and the brief at the top points out when two kids' plans overlap in different places.

Free to start: https://famgenie.chase-51e.workers.dev/?utm_source=facebook&utm_medium=social&utm_campaign=2026-12-14-paste-the-calendar-link-once&utm_content=fb-break-week#family
```

_Posts automatically at the time shown after this is approved (merged)._

## instagram · Fri, Dec 18, 7:30 PM · auto after approval

![ig-break-week](ads/break-week-view-portrait.jpg)

```text
Break week = brand new schedule. Camp, sitter afternoons, grandparents, a lesson that moved.

In FamGenie: pause the school days, paste the camp calendar link, add the new weekly activities. Each kid gets their own week view, and the brief flags two kids' plans that overlap in different places.

Free plan, link in bio.

#winterbreak #parenting #momlife #dadlife #busyparents #schoolholidays #familyorganization
```

_Posts automatically at the time shown after this is approved (merged)._

## tiktok · Sat, Dec 19, 10:00 AM · post by hand

![tiktok-brief](ads/brief-first-thing-story.jpg)

```text
Break week brain: what actually needs me today? The brief at the top of FamGenie answers that, and stays quiet otherwise. Free to start, link in bio. #parentsoftiktok #momtok #dadsoftiktok #winterbreak #workingparents
```

**Script:**

1. Record from the real app (sample family), or cut the Home segment from the "calendar-tour" video.
2. 0-2s HOOK (text on screen): "The one screen I check before coffee."
3. 2-7s Screen recording, Home: the brief card at the top. VO: "This brief puts what needs me first."
4. 7-12s Slow scroll through the brief items (overlapping activities, a money request, a reply waiting, a school-email to-do). VO: "Two kids' practices overlapping across town. A money request. The coach waiting on an answer."
5. 12-16s Today view below it. VO: "Rules decide what goes in. The AI only writes it up, and it never sees phone numbers or locations."
6. 16-19s TAKEAWAY card: "What needs you, first thing." End on logo, "Free to start, link in bio."
7. Notes: speak to parents, not kids; don't show or mention location.

_Post by hand from the TikTok app: use the video (or record the script), paste the caption._

## Videos (Reels, TikTok, Shorts)

- [video/calendar-tour.mp4](video/calendar-tour.mp4)

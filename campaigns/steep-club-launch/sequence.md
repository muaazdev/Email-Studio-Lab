# The Steep Club Launch – Email Sequence

**Goes to:** Everyone on the waitlist (about 2,000 people).
**Emails:** 4. The drafts are in `emails/`.
**Status:** Drafts only. Nothing here gets sent or scheduled until a person checks it.

> **Fill in every [CHECK: ...] before using these drafts.** Price, ship dates, tea names, farms, caffeine levels and gift details aren't confirmed yet (see the plan's **[check]** items).

## Which emails from the plan these are

The plan has 8 emails. This sequence covers the 4 that go to everyone:

| File | Plan email |
|---|---|
| `01-we-open-monday.md` | E0 |
| `02-club-is-open.md` | E1 |
| `03-first-box.md` | E2 |
| `04-your-questions.md` | E4 |

Not drafted yet: the group-only emails (E3a, E3b, E3c), the Christmas post date email (E5), the January emails (E6, E7) and the welcome email.

## The story across the four emails

1. **Hello** – remind people they signed up, so the launch email doesn't feel cold.
2. **We're open** – what it is, what it costs, how to stop, when it ships.
3. **Here's what's inside** – real teas, real farms. Shows the "no guessing" promise.
4. **Your questions, answered** – clears the last worries (fuss, caffeine, gifts, cancelling).

The sequence doesn't get louder as it goes. Each email gives one more useful reason to join. No countdowns, no "last chance".

## Overview

| # | Subject | What it's for | Send | Button | Goes to |
|---|---|---|---|---|---|
| 1 | We open on Monday | Say hello and set up the launch | Thu 3 Dec | Have a look at the club | Everyone |
| 2 | The Steep Club is open | Launch: what, price, cancelling, ship date | Mon 7 Dec | Join The Steep Club | Everyone not subscribed |
| 3 | Meet your first box | Show the actual teas and where they're grown | Thu 10 Dec | See the first box | Everyone not subscribed |
| 4 | Questions people have asked us | Answer common worries in one place | Thu 17 Dec | Join The Steep Club | Everyone not subscribed |

Send times: mornings, local time **[check]**, as the plan says.

## Subject line options

Use the first option as the default. The others are for testing.

| # | Option A (in the draft) | Option B | Option C |
|---|---|---|---|
| 1 | We open on Monday | A quick hello before Monday | You asked us to tell you |
| 2 | The Steep Club is open | Your first steep starts here | The club is open, {{first_name}} |
| 3 | Meet your first box | Where your first teas are grown | Three teas, three places **[check: only if 3 teas]** |
| 4 | Questions people have asked us | Price, post and pausing, answered | The small print, without the small print |

## Email 2: three openings

The plan asks for one version of email 2 per group. Only the second paragraph changes. The draft uses the beginner opening, which is also what untagged people get.

- **Tea-curious beginners (in the draft):** If you've mostly made tea with bags and wondered what loose-leaf is like, this is an easy way to find out. We pick the teas. You just steep.
- **Gift buyers:** If there's a tea lover on your list this year, this is a gift that keeps arriving. One gift, and a new tea in the post each month.
- **Daily tea drinkers:** If tea is already part of your day, this is a way to try something new each month. Every tea comes from a farm or region we can name, and you stay in control.

## Flow

```
[Waitlist] --> Email 1 (Thu 3 Dec)
                  |
                  v
               Email 2 (Mon 7 Dec)
                  |
            Subscribed? --Yes--> [EXIT: move to welcome email]
                  |
                  No
                  v
               Email 3 (Thu 10 Dec)
                  |
            Subscribed? --Yes--> [EXIT: move to welcome email]
                  |
                  No
                  v
               Email 4 (Thu 17 Dec)
                  |
            Subscribed? --Yes--> [EXIT: move to welcome email]
                  |
                  No
                  v
            [Continue with the rest of the plan: E5–E7]
```

## Rules for who gets what

- **Exit:** Anyone who subscribes (or buys a gift membership) stops getting these emails and gets the welcome email instead. Test this before email 2.
- **Bounces:** Remove addresses that bounce after email 1.
- **Unsubscribes:** Never email someone who has unsubscribed.
- **Re-entry:** No. Each person gets each email once.
- **No branching on opens.** The list is small and the plan is calm, so we don't resend emails to people who didn't open them.

## Things to know before sending

- **Tracking tags.** The plan wants tags on every link (for example `?src=e1-gift`). Our email file rules say to use the plain link. Add the tags in the email tool, not in these drafts.
- **Group question in email 1.** The plan suggests email 1 could ask "Who are you buying for?" with three links, if groups aren't tagged. That breaks our "one main link" rule, so it's not in the draft. Decide which matters more if tags are missing.
- **"Reply to this email" in email 4.** Only keep this line if someone will read and answer replies.
- **Christmas date in email 4.** Only keep the "order by" line if the date is real.

## A/B tests

1. **Email 2 subject.** Option A vs Option B, split 50/50 on the whole list. Winner: more clicks (not just opens), checked 24 hours after sending.
2. **Email 3 button.** "See the first box" vs "Join The Steep Club". Split 50/50. Winner: more sign-ups from clicks.
3. **Email 4 length.** Full FAQ vs the top four questions only. Split 50/50. Winner: more sign-ups, with unsubscribes still under 0.5%.

Only test one thing per email, so the result is clear.

## What to measure

Targets come from the plan.

- **Main measure:** New subscriptions from the waitlist. Week 1 target is 120. Week 2 target is 80.
- **Each email:** Opens (40%+), clicks (5%+), unsubscribes (under 0.5%).
- **Whole sequence:** Sign-ups by group, and which email people clicked just before they joined.
- **When to check:** The day after each send, and a short summary every Monday. If week 1 is under 90 sign-ups, try new subject lines on email 3.

## Setup checklist (in any email tool)

1. Create one automation for the waitlist.
2. Add the four emails with the dates above.
3. Add the "stop when subscribed" exit and test it.
4. Set up the three versions of email 2 by group tag.
5. Add tracking tags to every link.
6. Send test copies only to your own inbox, after every [CHECK] is filled in.

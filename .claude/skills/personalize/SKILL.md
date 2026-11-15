---
name: personalize
description: Write a version of each campaign email for every lead group in leads/leads.csv. Use when a campaign's emails are final and you want one copy per group.
argument-hint: "[campaign folder]"
context: fork
allowed-tools: Read, Glob, Grep, Write
---

# Personalize a campaign for each lead group

Campaign folder: $ARGUMENTS

You only draft files. Never send, schedule or forward any email, even as a test.

## Step 1. Check the campaign folder

- If no campaign folder was given above, stop. Use Glob on `campaigns/*/` and reply with the list of campaign folders that exist, plus one line: "Run /personalize with one of these folders." Do nothing else.
- If a folder was given but `<campaign folder>/emails/` has no `.md` files, stop and say so. List the campaign folders that do exist.

## Step 2. Read what you need

1. Read every email in `<campaign folder>/emails/*.md`. These are the originals. Never change them.
2. Read `brand/voice.md` and `.claude/rules/emails.md`. Every version must follow both.
3. Read the `group` column of `leads/leads.csv` to get the list of groups. Expect `tea-curious`, `gift-buyers` and `daily-drinkers`. If you find a group that isn't one of these, write versions for it too and mention it in the summary.
4. Use the CSV for group names only. Never copy a lead's name, email address or other details into any file. Keep `{{first_name}}` as the greeting.

## Step 3. Check for existing files

If `<campaign folder>/groups/<group>/emails/` already has any of the files you're about to write, stop. Don't overwrite them. Reply with the files that already exist and ask the user to check or move them first.

## Step 4. Write one version per email, per group

For each email and each group, start from an exact copy of the original. Then change only two things:

1. **The opening line.** This is the first sentence after `Hi {{first_name}},`. Rewrite it so it fits the group.
2. **One example.** Pick one sentence in the body that gives an example (a tea, a moment in the day, a use for the box) and rewrite it for the group. Change one example only.

What fits each group:

- **tea-curious**: new to loose-leaf tea and keen to try new kinds without guessing. Talk about discovery, simple brewing and the card that explains each tea.
- **gift-buyers**: buying the club for someone else. Talk about the person receiving the box, and how easy it is to give. Only mention gift memberships the way the original does, and keep any `[CHECK]` note about gifts.
- **daily-drinkers**: already drink tea every day. Talk about their usual cup, their routine and adding variety to it.

Keep everything else exactly the same:

- the `Subject:` and `Preview:` lines
- the greeting
- the main link and its button text
- every `[CHECK: ...]` note
- the sign-off and the two-line footer, as plain text

Follow the brand voice. Use plain English and short sentences. No health or caffeine promises, no fake scarcity, no hype, and none of the words to avoid. Don't add any facts that aren't in the original email or in `brand/voice.md`.

Save each version to `<campaign folder>/groups/<group>/emails/` with the same file name as the original.

## Step 5. Check your work

Before you reply, read each new file back and check that:

- the subject, preview, link, sign-off and footer match the original exactly
- only the opening line and one example changed
- no lead names or email addresses appear
- there are no three backticks and none of the words to avoid in `brand/voice.md`

Fix anything that fails.

## Step 6. Reply with a short summary only

Reply with just this, and nothing else:

```
Wrote <N> files (<emails> emails × <groups> groups) in <campaign folder>/groups/.

Example opening lines:
- tea-curious: "<opening line from the first email>"
- gift-buyers: "<opening line from the first email>"
- daily-drinkers: "<opening line from the first email>"
```

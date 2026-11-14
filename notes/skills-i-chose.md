# Skills I Chose

Researched 2026-11-14 using `npx skills find` (skills.sh) and the GitHub API. Nothing has been installed yet.

## Use these

**1. For writing campaigns: `anthropics/knowledge-work-plugins`** (35.7K stars, Apache-2.0)
- Published by Anthropic's official GitHub organization, the company that makes Claude.
- It has the three skills I need for planning and writing: `campaign-plan`, `email-sequence` and `draft-content` (all in its `marketing/skills/` folder).
- The repo is actively maintained. It was last updated yesterday.
- Install later with: `npx skills add anthropics/knowledge-work-plugins@campaign-plan` (and the same for `@email-sequence`).

**2. For sending email: `resend/resend-skills`** (212 stars, MIT)
- Published by Resend's official organization, so it comes from the same people who run the sending service.
- It includes `resend` (sending through the API), `resend-cli`, `react-email` (building email templates) and `email-best-practices` (deliverability).
- It has fewer stars than the Anthropic repo because it's a small, specialist repo. That's fine here because it comes straight from the vendor. Resend's main `react-email` project has 19.9K stars, which shows the organization is well established.
- Install later with: `npx skills add resend/resend-skills@resend`.

Runner-up for writing: `coreyhaines31/marketingskills` (60.3K stars, MIT). It's popular and well regarded, but it's published by one person, not an official organization. I'd use it only if the Anthropic skills turn out to be missing something.

## Avoid these

**1. `caffeinelabs/skills@extension-email-marketing`** (31.6K installs, but only **2 stars**)
- It's the top result for "email marketing", but the install count doesn't match the star count. Real popularity usually brings stars along with it.
- The repo has no description, and its email code is written in Motoko, a language for the Internet Computer blockchain. It looks like an add-on for one specific platform, not a general email marketing skill.

**2. `mbfinotti/sales-skills` (and its sibling repos `partnerships-skills` and `advertising-skills`)** (about 33K installs each, **2–3 stars**, 3 followers)
- Several near-identical repos were all created on the same day (2026-09-05), and each one claims tens of thousands of installs. That pattern suggests the install counts were inflated rather than earned.
- They're about cold outreach and sales, not consent-based email marketing.

A third pattern I'd skip: entries listed under a website name, not a GitHub owner, such as `resend.com@Resend` (17 installs) or `skills.volces.com@...`. The name looks official, but the real Resend skills are published under the `resend/` GitHub organization.

## How I decided

Check these three things before installing any skill:

1. **Who published it?** Prefer the company that makes the tool (`anthropics`, `resend`, `vercel-labs`) over individuals. Make sure the owner is the real GitHub organization, not a similar-looking name.
2. **Do installs and stars match?** Look the repo up on GitHub. Thousands of installs with almost no stars, forks or followers is a warning sign. Also check that the repo is recently updated and has a license.
3. **Read the SKILL.md first.** A skill is a set of instructions the AI will follow, and it may include scripts. Open the file on GitHub and make sure it does what its name says. Watch for commands it runs, outside URLs it contacts, or requests for API keys you didn't expect.

---
paths:
  - "campaigns/**/emails/*.md"
---

# Email file rules

These rules apply to every email file in a campaign's `emails/` folder. Every email file must follow all of them.

## 1. Subject and preview come first

- The first line is `Subject: ...`. Keep the subject to 50 characters or fewer.
- The second line is `Preview: ...`. Keep the preview to 90 characters or fewer.
- Count the characters after "Subject: " and "Preview: ", not the labels.

## 2. Greet the reader by first name

Open the email with a greeting that uses `{{first_name}}`. For example: `Hi {{first_name}},`

## 3. Use one main link

Each email has exactly one main link. Write it like this, changing only the button text:

```
[Button text](https://kettlebird.example/steep-club)
```

Don't add other links to the body.

## 4. End with the sign-off, then the footer

Close with our sign-off from `brand/voice.md`:

```
Warmly,
The Steep Club
```

Then add this two-line footer straight after it. Write it as plain text in the email, not inside a code block:

```
You're getting this because you joined the Kettlebird Tea waitlist.
Kettlebird Tea, {{company_address}} · Unsubscribe: {{unsubscribe_url}}
```

(The code blocks in this rule file only show the exact wording. In the email itself, the sign-off and footer are ordinary lines of text.)

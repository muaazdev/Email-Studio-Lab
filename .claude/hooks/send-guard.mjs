// PreToolUse hook for the Resend MCP server.
// Blocks any email that would reach someone other than a Resend test
// address (@resend.dev) or my own address (MY_EMAIL).
// Exit 0 = allow. Exit 2 = block (the reason on stderr is shown to Claude).

const ALWAYS_BLOCK = new Set([
  "send-broadcast",
  "create-automation",
  "send-inbox-draft",
  "send-new-inbox-email",
]);

const CHECK_RECIPIENTS = new Set(["send-email", "send-batch-emails"]);

function block(reason) {
  process.stderr.write(`Blocked by send-guard: ${reason}\n`);
  process.exit(2);
}

function readStdin() {
  return new Promise((resolve, reject) => {
    let data = "";
    process.stdin.setEncoding("utf8");
    process.stdin.on("data", (chunk) => (data += chunk));
    process.stdin.on("end", () => resolve(data));
    process.stdin.on("error", reject);
  });
}

// Turn a to/cc/bcc value into a flat list of bare addresses.
// Handles arrays, single strings, comma lists and "Name <a@b.com>".
function addressesFrom(value) {
  if (value === undefined || value === null) return [];
  const items = Array.isArray(value) ? value : [value];
  const out = [];
  for (const item of items) {
    for (const part of String(item).split(/[,;]/)) {
      const trimmed = part.trim();
      if (!trimmed) continue;
      const angle = trimmed.match(/<([^>]*)>/);
      out.push((angle ? angle[1] : trimmed).trim());
    }
  }
  return out;
}

function isAllowed(address, myEmail) {
  const a = address.toLowerCase();
  if (a.endsWith("@resend.dev")) return true;
  if (myEmail && a === myEmail) return true;
  return false;
}

function checkEmail(email, myEmail, label) {
  if (!email || typeof email !== "object") {
    block(`${label} is not a valid email object.`);
  }
  const recipients = [
    ...addressesFrom(email.to),
    ...addressesFrom(email.cc),
    ...addressesFrom(email.bcc),
  ];
  for (const address of recipients) {
    if (!isAllowed(address, myEmail)) {
      block(
        `"${address}" is not allowed. Only @resend.dev test addresses and your own email may receive mail.`
      );
    }
  }
}

async function main() {
  let call;
  try {
    call = JSON.parse(await readStdin());
  } catch {
    block("could not read the tool call, so it was stopped to be safe.");
  }

  const toolName = String(call?.tool_name ?? "");
  const shortName = toolName.replace(/^mcp__resend__/, "");
  const input = call?.tool_input ?? {};

  if (ALWAYS_BLOCK.has(shortName)) {
    block(`${shortName} can reach whole lists of people, so it is never allowed.`);
  }

  if (!CHECK_RECIPIENTS.has(shortName)) {
    process.exit(0);
  }

  const myEmail = (process.env.MY_EMAIL ?? "").trim().toLowerCase();

  if (shortName === "send-email") {
    checkEmail(input, myEmail, "The email");
  } else {
    if (!Array.isArray(input.emails) || input.emails.length === 0) {
      block("send-batch-emails needs a list of emails to check.");
    }
    input.emails.forEach((email, i) => checkEmail(email, myEmail, `Email ${i + 1}`));
  }

  process.exit(0);
}

main();

#!/usr/bin/env node
// Review every email in a campaign folder against our brand and email rules,
// using Claude Code in headless mode. No one needs to type anything.
//
// Usage: node scripts/review.mjs campaigns/<campaign-name>
//
// Saves the findings to review/findings.json, prints a one-line summary,
// and exits with code 1 if any finding is high severity.

import { spawnSync } from "node:child_process";
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { fileURLToPath } from "node:url";

const root = resolve(dirname(fileURLToPath(import.meta.url)), "..");
const folder = process.argv[2];

if (!folder) {
  console.error("Usage: node scripts/review.mjs <campaign folder>");
  process.exit(2);
}
if (!existsSync(resolve(root, folder))) {
  console.error(`Folder not found: ${folder}`);
  process.exit(2);
}

// Write the folder the same way every time, so "campaigns/x/" and
// "campaigns\x" count as the same folder as "campaigns/x".
const folderKey = folder.replace(/\\/g, "/").replace(/\/+$/, "");
const findingsPath = join(root, "review", "findings.json");

const schema = readFileSync(join(root, "review", "findings.schema.json"), "utf8");
let prompt =
  `Review every email in ${folderKey} against brand/voice.md and .claude/rules/emails.md. ` +
  `Report only real problems.`;

// If the last review was of this same folder, show Claude what it found,
// so this review doesn't repeat findings that have been fixed.
if (existsSync(findingsPath)) {
  try {
    const last = JSON.parse(readFileSync(findingsPath, "utf8"));
    if (last.folder === folderKey && Array.isArray(last.findings) && last.findings.length > 0) {
      prompt +=
        `\n\nThese are findings from the last review. Report only problems that are new ` +
        `or still not fixed. Don't repeat ones that have been fixed.\n\n` +
        JSON.stringify(last.findings, null, 2);
      console.log(`Including ${last.findings.length} finding(s) from the last review of ${folderKey}.`);
    }
  } catch {
    console.warn("Could not read the last review/findings.json, so reviewing from scratch.");
  }
}

const result = spawnSync(
  "claude",
  [
    "-p", prompt,
    "--output-format", "json",
    "--json-schema", schema,
    "--allowedTools", "Read,Glob,Grep",
  ],
  {
    cwd: root,
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
    // No shell: the schema text is passed as one argument, and a shell
    // (especially cmd.exe on Windows) would break its quotes.
  },
);

if (result.error) {
  console.error(`Could not start Claude Code: ${result.error.message}`);
  process.exit(2);
}
if (result.status !== 0) {
  console.error(`Claude Code exited with code ${result.status}.`);
  if (result.stderr) console.error(result.stderr);
  process.exit(2);
}

// The output is either one JSON object, or a list whose last item is the result.
let parsed;
try {
  parsed = JSON.parse(result.stdout);
} catch {
  console.error("Claude Code did not return valid JSON:");
  console.error(result.stdout.slice(0, 2000));
  process.exit(2);
}
const final = Array.isArray(parsed) ? parsed[parsed.length - 1] : parsed;
const output = final?.structured_output;

if (!output || !Array.isArray(output.findings)) {
  console.error("No structured_output with a findings list in the result.");
  console.error(JSON.stringify(final, null, 2).slice(0, 2000));
  process.exit(2);
}

mkdirSync(join(root, "review"), { recursive: true });
writeFileSync(
  findingsPath,
  JSON.stringify({ folder: folderKey, findings: output.findings }, null, 2) + "\n",
);

const count = { high: 0, medium: 0, low: 0 };
for (const f of output.findings) count[f.severity] = (count[f.severity] ?? 0) + 1;

console.log(
  `${folderKey}: ${output.findings.length} finding(s) — ` +
  `${count.high} high, ${count.medium} medium, ${count.low} low. Saved to review/findings.json.`,
);

process.exit(count.high > 0 ? 1 : 0);

![RH Fardin — Open-source email and developer tools](./header.svg)

I build tools for people who run their own email infrastructure. Most of my work is in **TypeScript** and **JavaScript**, using **Cloudflare Workers**, **D1** and **Node.js**.

### [FreeSender](https://github.com/rhfardin/freesender) · Self-hosted email campaigns

Review a campaign before it goes out, keep follow-ups in the same thread, and stop sending when someone replies. You can [try the review screen locally](https://github.com/rhfardin/freesender/blob/main/docs/first-run.md#run-locally) without connecting a mailbox.

[Website](https://freesender.site) · [19-second walkthrough](https://github.com/rhfardin/freesender/releases/download/v1.0.0/FreeSender-first-run.mp4) · [Release notes](https://github.com/rhfardin/freesender/releases/latest) · [Contribute](https://github.com/rhfardin/freesender/blob/main/CONTRIBUTING.md)

### Choose a tool

These five MIT-licensed developer previews include a local example or test suite. Install Node.js 24.11 or later, clone the project and run `npm ci` in its directory before trying the command.

| Task | Project | First local check |
| --- | --- | --- |
| Inspect an email without sending it to a real inbox | [MailSandbox](https://github.com/rhfardin/mailsandbox) | `npm run demo` serves a sample inbox at [localhost](http://127.0.0.1:8025). |
| Check a Worker before staging | [DeployCheck](https://github.com/rhfardin/deploycheck) | `node cli.js example --env staging` reports the missing MEDIA binding. |
| Check setup instructions for coding agents | [AgentAudit](https://github.com/rhfardin/agentaudit) | `node cli.js . --guide` prints a map of the repository. |
| Compare settings with a typed schema | [EnvGuard](https://github.com/rhfardin/envguard) | `node cli.js check example/sample.env --schema example/envguard.json` checks the sample values. |
| Moderate private feedback before publishing | [OpenFeedback](https://github.com/rhfardin/openfeedback) | `npm test` exercises the private inbox and the public voting board using in-memory SQLite. |

### Try an integration

Use MailSandbox to generate a bounce fixture for a reply parser. Send a synthetic message to the local SMTP listener on port 1025, download **Bounce** in the inbox, and open the file as text. Look for `Final-Recipient`, `Action: failed` and `Status: 5.1.1`. Compare those fields with the [FreeSender parser tests](https://github.com/rhfardin/freesender/blob/main/test/replies.test.ts). Keep real email addresses out of shared fixtures.

### Other public work

[AI Caller (TT)](https://github.com/rhfardin/TT) includes simulated call flows and spreadsheet import checks. Run `node --test test/leads.test.js` after installation to inspect phone formatting without making a call.

### Contribute

Start with a failing example, the exact command you ran, the result you expected and the result you saw. Share only synthetic data. For FreeSender, use the [first-run feedback form](https://github.com/rhfardin/freesender/issues/new?template=installation.yml) or the [contributor guide](https://github.com/rhfardin/freesender/blob/main/CONTRIBUTING.md).

Run `node check-links.mjs` in this directory to check the public repository list and local image references. The check uses GitHub’s public API without credentials.

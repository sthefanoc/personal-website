# How do you know a change is safe to ship?

An editorial plan for Sthefano Carvalho • 31 December 2026

Write for full-stack developers who have to maintain what they ship. Start with a decision a reader faces this week. Use Django and React examples to show how you check the outcome, then bring your economics and BI background to the question of what that confidence costs.

**Open with 01.** A real upgrade gives readers a reason to trust your judgment. If your notes are scarce, start with 02. The résumé download is a small, visible example of a larger theme. What evidence would convince you that the feature works?

## Content map

| Series                                    | Recurring question                                      | Reader takeaway                                              |
| ----------------------------------------- | ------------------------------------------------------- | ------------------------------------------------------------ |
| D · Django and Python                     | What could break when the backend changes?              | An upgrade checklist, migration rehearsal or reusable script |
| P · Playwright and autonomous testing     | What can a browser prove on its own?                    | A reproducible journey and limits on agent actions           |
| C · Coverage and confidence               | Which mistakes would still pass?                        | A way to challenge the suite with a specific fault           |
| A · AI tools and developer productivity   | Does delegation save time after verification?           | A comparison another developer can repeat                    |
| W · Full-stack work and business judgment | Which work deserves the next hour?                      | A decision rule grounded in cost, risk or experience         |
| L · Linear and Slack (51–55)              | How does a conversation become a decision?              | A backlog a teammate can act on                              |
| F · Figma and frontend design (56–60)     | What must survive the handoff to code?                  | A responsive, accessible component                           |
| I · Multilingual products (61–65)         | Who owns a translation after the source changes?        | A reviewable translation workflow                            |
| S · Security and privacy (66–70)          | What could a routine change expose?                     | A concrete defensive check                                   |
| O · SEO, AEO and LLM discovery (71–75)    | Can people and answer engines find and verify the page? | A discovery audit with explicit limits                       |
| G · Coding for fun (76–80)                | What makes a hobby app worth returning to?              | An engineering story from a playable project                 |
| K · Kiosks and Raspberry Pi (81–85)       | What happens when nobody is there to help?              | A hardware and recovery checklist                            |
| M · Managing coding agents (86–90)        | Which layer actually manages the work?                  | A reproducible agent comparison                              |
| X · Excel and LLM automation (91–95)      | Can an automated update be trusted?                     | An auditable workbook refresh                                |
| B · Full-stack case studies (96–100)      | How do the pieces work together?                        | A small end-to-end project                                   |

**Reading paths across both seasons**

- For an upgrade, read 01 → 07 → 11 → 37 → 41. Start with the experience, finish with a forward-looking decision.
- For autonomous testing, read 06 → 18 → 29 → 44 → 47. Progress from exploration to reproduction, constrained repairs, permissions and a bounded unattended run.
- For AI and coverage, read 03 → 23 → 13 → 43 → 49. Establish independent expectations before asking whether generated tests pay off.

- For a design handoff, read 52 → 57 → 58 → 59 → 96. Take one request from Slack through a working interface.
- For a hobby project, read 76 → 77 → 79 → 98 → 99. Connect game design to analytics and hardware.
- For spreadsheet automation, read 91 → 92 → 93 → 94 → 95. Start with an Excel habit and end with a tool comparison.
- For multilingual discovery, read 61 → 62 → 64 → 73 → 100. Follow a correction from the editor to search results.
- For agent management, read 44 → 86 → 87 → 88 → 90. Separate permissions and session management from coding performance.

## Publishing rhythm

Season one (01–50) rotates through the five original series. Season two (51–100) groups five related articles together for each topic. At one post a week, each season leaves two weeks off. The IDs are stable references. You can mix seasons freely once prerequisites are met. Dates refer to sources, never to an invented publication history. If time is tight, alternate a substantial piece with a short field note. Move unfinished experiments later.

| Week | Opening assignment           | First thing to collect                                    |
| ---- | ---------------------------- | --------------------------------------------------------- |
| 1    | 01 · Django retrospective    | One real decision from the 3.2 → 4.2 upgrade              |
| 2    | 02 · Playwright walkthrough  | The résumé spec and a sample text download                |
| 3    | 03 · Coverage field note     | Two passing tests and the missed boundary                 |
| 4    | 04 · AI measurement protocol | A blank log for implementation, waiting, review and fixes |
| 5    | 05 · Career essay            | One repetitive marketing task you automated               |

### A five-week alternative if you want to introduce the new topics now

| Week | Article                                                   | Why start here?                                          |
| ---- | --------------------------------------------------------- | -------------------------------------------------------- |
| 1    | 76 · Why I keep building TV guessing games                | Give readers a reason to play and a project to follow.   |
| 2    | 77 · How much context makes a guessing game too easy?     | Show a design decision in two public repositories.       |
| 3    | 91 · What years of Excel taught me about writing software | Connect spreadsheet work to your engineering background. |
| 4    | 98 · An Excel dashboard for a daily guessing game         | Bring both interests together with a worked example.     |
| 5    | 92 · Can ChatGPT or Claude update Excel in a browser?     | Reuse the sample workbook to test an automation claim.   |

## Structure for each article

1. **Open on a concrete moment.** A file downloads, a check goes green or an upgrade stalls. Ask what the reader still needs to know.
2. **State the constraint.** Give the relevant version, input and expected behavior. Explain who would notice a mistake.
3. **Show the evidence.** Include one small diff, trace, timeline or table. Walk through the one detail that changes the decision.
4. **Challenge the conclusion.** Show a surviving bug, a counterexample or an unmeasured cost. For an experiment, report setup, sample size and raw observations.
5. **Leave a next action.** Give a check the reader can try today and one related article ID. Link only after publication.

Aim for 400–650 words for a field note or 900–1,400 for a walkthrough. Keep the direct, practical voice of the existing blog. Extend its copy-button and contact-form pieces with new questions. Use short Markdown headings and named code blocks. Draft in English first. For Portuguese, preserve the translation key and adapt the examples and slug.

## What the author has confirmed

About four years in full-stack development, hands-on Django and Python scripting, and responsibility for Django 3.2 → 4.2. The next upgrade is prospective and its target is open. The site profile adds React, TypeScript, economics, BI, marketing automation and kiosks. Confirm employer spelling before naming it. Use synthetic examples for work material. Never infer internal incidents, company practices, results or personal opinions.

The author also confirmed extensive Excel experience and TV guessing game projects. Six public repository READMEs informed the game briefs. Inspect the current implementation before describing code. Use original examples and synthetic analytics. Treat proposed integrations, tool comparisons and Raspberry Pi setups as prospective work unless corroborated. Verify current product names, plan requirements and permissions. An editorial brief grants no authority to change external services or real data.

## 2026 events worth revisiting

These are selected engineering milestones for this stack. Dates come from project release records or PyPI uploads in UTC. They establish what shipped. Recheck current support and availability when drafting, especially the [Django support table](https://www.djangoproject.com/download/#supported-versions). Check the installed Playwright version before using a newer API.

- **2026-01-23** · E01 · [Playwright 1.58.0 • CLI and skills for coding agents](https://github.com/microsoft/playwright/releases/tag/v1.58.0) — Which interactions belong in a permanent test? → 06
- **2026-03-23** · E02 · [TypeScript 6.0.2](https://github.com/microsoft/TypeScript/releases/tag/v6.0.2) — Establish a baseline before changing compilers. → 15
- **2026-04-01** · E04 · [Playwright 1.59.0 • Screencast API](https://github.com/microsoft/playwright/releases/tag/v1.59.0) — What visual evidence makes a reproduction credible? → 18
- **2026-04-07** · E03 · [Django 4.2.30 on PyPI](https://pypi.org/project/Django/4.2.30/) — Use the patch history to revisit the support window. → 01, 41
- **2026-05-11** · E05 · [Playwright 1.60.0 • HAR recording through tracing](https://github.com/microsoft/playwright/releases/tag/v1.60.0) — When does a network archive justify its privacy cost? → 22
- **2026-07-23** · E09 · [Ruff 0.16 expanded default rules from 59 to 413](https://github.com/astral-sh/ruff/releases/tag/0.16.0) — How much churn comes from tool defaults? → 31
- **2026-08-05** · E06 · [Django 6.1 on PyPI](https://pypi.org/project/Django/6.1/) — What would make a newer feature release worth adopting? → 07, 41
- **2026-08-20** · E07 · [TypeScript 7.0.2 release tag](https://github.com/microsoft/TypeScript/releases/tag/v7.0.2) — Compare compiler behavior on a real project. → 15
- **2026-09-04** · E08 · [Playwright 1.63.0 • Named test locks](https://github.com/microsoft/playwright/releases/tag/v1.63.0) — Which resources really require serialization? → 26
- **2026-10-07** · E10 · [Playwright 1.64.0 • Experimental WebMCP testing](https://github.com/microsoft/playwright/releases/tag/v1.64.0) — Will a new interface honor the same product rules? → 36
- **2026-12-10** · E11 · [Playwright 1.66.0 • Error-based retry rules](https://github.com/microsoft/playwright/releases/tag/v1.66.0) — Which failures should stop immediately? → 28
- **2026-12-23** · E12 · [Codex 0.180 added --effort to exec and review](https://github.com/openai/codex/releases/tag/rust-v0.180.0) — What is a deeper review worth? → 34

## Drafting from the backlog

Use [briefs.json](briefs.json) for automation. Select by the string ID (01 through 100), which stays fixed if the calendar changes. Use pnpm editorial status for live progress. The brief status is the initial state. Only the orchestrator writes progress.json.

- **Interview** — Collect real answers before writing in first person.
- **Repo** — Inspect the named files at draft time. Distinguish assertions from observed test results.
- **Demo** — Build a small illustrative example. Label invented data and verify code before claiming results.
- **Trial** — Run a controlled experiment or write only its protocol. Never infer results from release notes.
- **Synthesis** — Use completed pieces as evidence. If missing, return a gap list.

### Example request for one article

> Select only ID "02" from briefs.json. Read its pillar, mode instructions, dependencies and linked events. Inspect any repositories listed in the brief. Apply the author context and article structure in the plan. Check source versions and identify missing evidence. If personal details are missing, return up to three specific interview questions. If a trial lacks data, return its protocol and a blank results table. Otherwise produce an English Markdown draft with title, slug, translationKey, summary, tags, technologies, body, sources and a private verification checklist. Separate proposals from observations. Suggest one related ID. Do not assign a publication date, edit live content or publish.

## Season one · 01–50

### Group 1 · What makes a change safe?

**01 · What I’d ask before upgrading Django again**

Django and Python · Interview · E03

Revisit the 3.2 → 4.2 upgrade through one decision you owned. Which uncertainty would you resolve first today? **Prepare** — Ask for one dependency constraint, one check you trusted and what you would change. Turn the answers into a preflight checklist.

**02 · Did the right résumé actually download?**

Playwright and autonomous testing · Repo

A successful click can still deliver the wrong document. Follow the download from event listener to file contents and print view. **Prepare** — Annotate tests/e2e/resume.spec.ts. Show how a stale job title could still pass its current checks.

**03 · Can a test cover every line and miss the bug?**

Coverage and confidence · Demo

Use a discount applied at exactly 100 to show how a boundary error survives execution of both branches. **Prepare** — Compare tests for 99 and 101 with a third for 100. Change >= to > and show the failing assertion.

**04 · Does AI save me time once I count review?**

AI tools and developer productivity · Trial

Measure elapsed time to an accepted change, including reading, corrections and reruns. **Prepare** — Rotate comparable tasks between assisted and solo work. Publish the raw time log, familiarity and sample limits.

**05 · From marketing scripts to full-stack development**

Full-stack work and business judgment · Interview

Trace the moment a repetitive business task became a Python problem worth solving. **Prepare** — Reconstruct one manual step, the script’s input and its remaining human check from memory.

### Group 2 · Choose the right tool for the risk

**06 · Give a browser agent a goal, then keep the test**

Playwright and autonomous testing · Trial · E01

Separate exploration of a multilingual menu from repeatable assertions a reviewer can read. **Prepare** — Use Playwright CLI on a local fixture. Compare the action log with a short checked-in style spec and rerun without an agent.

**07 · Which package is blocking my next Django upgrade?**

Django and Python · Demo · E06

A resolver error can hide several separate compatibility decisions. **Prepare** — Build a sample matrix of Python, Django, database driver and add-on support. Mark unknowns and cite version constraints.

**08 · Where should a duplicate submission fail?**

Coverage and confidence · Demo

Assign one distinct responsibility each to a database constraint, an API test and a browser check. **Prepare** — Draw the path of a double click and show why disabling a button alone leaves a race.

**09 · Cursor, Codex and Claude Code get the same bug report**

AI tools and developer productivity · Trial

Compare the questions each tool asks before editing a deliberately ambiguous locale fallback. **Prepare** — Use fresh copies of one fixture and a hidden acceptance case. Log versions, settings, edits and manual rescues.

**10 · What my economics degree brings to a test backlog**

Full-stack work and business judgment · Demo

Use expected loss to choose between a rare broken export and a frequent cosmetic defect. **Prepare** — Publish a hypothetical frequency × impact table and reverse the decision by changing one assumption.

### Group 3 · Make hidden assumptions visible

**11 · Turning Django warnings into an upgrade queue**

Django and Python · Demo

Sort deprecations by ownership and removal version before choosing the first patch. **Prepare** — Capture warnings from a tiny app, group by caller and show a separate path for library warnings.

**12 · Can I change languages and keep my place?**

Playwright and autonomous testing · Repo

A translated navigation label says little about whether the reader stayed on the same article. **Prepare** — Trace tests/e2e/site.spec.ts and content/posts.ts. Diagram translated, missing and fallback destinations.

**13 · Would the tests catch a plausible AI edit?**

Coverage and confidence · Trial

Check whether the suite detects a changed fallback, an inverted guard and a dropped field. **Prepare** — Make three isolated changes locally. Record which check catches each and inspect every survivor.

**14 · What belongs in AGENTS.md after the third correction?**

AI tools and developer productivity · Demo

Decide which recurring review comments should become instructions and which can become executable checks. **Prepare** — Turn a sample locale rule into a short instruction, a test and an example of what to delete.

**15 · Two TypeScript compilers, one repository**

Full-stack work and business judgment · Trial · E02 · E07

Find out whether the newer compiler changes diagnostics, runtime or the build integration. **Prepare** — Inspect package.json and the lockfile. Resolve both binaries explicitly, compare clean and warm runs and save diagnostic differences.

### Group 4 · Diagnose a failure

**16 · Why my screenshots wait for fonts**

Playwright and autonomous testing · Repo

Explain the choices behind a four-image baseline and the regressions a tolerance can hide. **Prepare** — Walk through tests/e2e/visual.spec.ts, Linux Chromium, two widths, two themes and the 0.025 difference threshold.

**17 · How to rerun a half-finished Python import**

Django and Python · Demo

Design for the moment a CSV job stops after writing row 51. **Prepare** — Use a stable external ID and a repeat run. Show final row counts and the treatment of a corrected record.

**18 · Can an agent reproduce a bug before proposing a fix?**

AI tools and developer productivity · Trial · E04

Make reproduction its own deliverable so the reviewer can challenge the diagnosis. **Prepare** — Supply a seeded mobile menu fault. Require a failing test, a recording and an explicit stop before edits.

**19 · Every translation key exists. Can the page still be wrong?**

Coverage and confidence · Repo

Identify what key parity guarantees and where meaning or layout still needs review. **Prepare** — Pair tests/unit/translations.test.ts with a deliberately swapped label and a long Portuguese string.

**20 · What a self-checkout kiosk taught me about failure**

Full-stack work and business judgment · Interview

Connect a real kiosk constraint to a decision a web developer makes when feedback is delayed. **Prepare** — Ask for one concrete interaction from E-Deploy and one design lesson. Draw the states without client details.

### Group 5 · Make a change repeatable

**21 · When a Python script deserves a Django management command**

Django and Python · Demo

Use the need for application settings, model access and repeatable execution to choose a home for a script. **Prepare** — Refactor a toy reconciliation job into a pure function and a command with a dry run.

**22 · What should a failed browser test save?**

Playwright and autonomous testing · Trial · E05

Choose a trace, video or network archive according to the question being investigated. **Prepare** — Stage a slow request with synthetic data. Compare evidence, file sizes and redaction needs across formats.

**23 · The test and the implementation agree on the wrong thing**

Coverage and confidence · Demo

Show how deriving expected totals with the production helper repeats the same rounding mistake. **Prepare** — Write independent examples from a stated rounding rule and compare them with generated assertions.

**24 · Can a smaller prompt produce a better patch?**

AI tools and developer productivity · Trial

Compare a full issue dump with a focused brief containing one invariant and one failing example. **Prepare** — Hold model and permissions fixed. Compare repeated runs for unrelated changes, missing cases and reviewer minutes.

**25 · How I’d split a full-stack change into reviewable pull requests**

Full-stack work and business judgment · Demo

Sequence a new optional field so older frontend and backend versions continue to work together. **Prepare** — Draw a deployment matrix and specify the rollback point for each change.

### Group 6 · Work safely in parallel

**26 · Two parallel tests want the same account**

Playwright and autonomous testing · Trial · E08

Decide when to isolate fixtures and when a named lock is justified. **Prepare** — Reproduce a shared preference collision locally. Compare isolated users, a lock and serial execution for time and failures.

**27 · A Django queryset that gets slower with every row**

Django and Python · Demo

Use query growth to expose a hidden relationship lookup in a list view. **Prepare** — Measure query counts with one and twenty parents. Show when to use select_related or prefetch_related.

**28 · How much confidence does a retry buy?**

Coverage and confidence · Trial · E11

Separate a transient network failure from a deterministic assertion failure in CI. **Prepare** — Compare the site’s two CI retries with error-based rules in a compatible sandbox. Report first-pass failures and total time.

**29 · When should an autonomous test stop repairing itself?**

AI tools and developer productivity · Trial

A changed locator can mean a harmless rename or a missing action. Give the agent a rule for telling them apart. **Prepare** — Seed both changes. Permit locator proposals, forbid weaker assertions and require a human decision on changed behavior.

**30 · A better bug report for a teammate or a coding agent**

Full-stack work and business judgment · Demo

Organize reports around the smallest observable disagreement between expected and actual behavior. **Prepare** — Rewrite a vague search bug with a fixture, precise steps, expected results and an unresolved question.

### Group 7 · Spend review time wisely

**31 · A linter upgrade just changed the scope of my PR**

Django and Python · Trial · E09

Separate newly enabled rules from regressions in a small collection of Python scripts. **Prepare** — Compare Ruff defaults before and after 0.16 on the same files. Group findings by risk and propose adoption batches.

**32 · Can a keyboard user get out of the mobile menu?**

Playwright and autonomous testing · Repo

Follow focus through opening, tabbing, dismissal and return to the trigger. **Prepare** — Inspect tests/e2e/site.spec.ts and navigation.spec.ts. Draw a focus map and mark any untested transitions.

**33 · Which tests earn a place on every pull request?**

Coverage and confidence · Demo

Choose the fastest checks that catch expensive mistakes while keeping a scheduled suite for slower combinations. **Prepare** — Build a sample budget with runtimes, risks, owners and a rule for promoting a nightly check.

**34 · How much reasoning does a code review need?**

AI tools and developer productivity · Trial · E12

Find out whether spending more time on a review uncovers defects a faster pass misses. **Prepare** — Use Codex review on seeded diffs at two supported effort levels. Blind-score true findings, false alarms and latency.

**35 · What happens to an article after I change its slug?**

Full-stack work and business judgment · Repo

Track the consequences of a URL change across discoverability, bookmarks and translated pages. **Prepare** — Follow tests/e2e/metadata.spec.ts and site.spec.ts. Produce a release checklist for redirects, sitemap, feeds and canonical links.

### Group 8 · Check what automation misses

**36 · Can a page’s AI tool and its button disagree?**

Playwright and autonomous testing · Trial · E10

Check whether an experimental browser tool and a visible control produce the same saved preference. **Prepare** — Build a local WebMCP fixture in a supported browser. Compare persisted state and document the unsupported-browser path.

**37 · Can I roll back this Django migration?**

Django and Python · Demo

Distinguish reverting application code from recovering data after a destructive schema change. **Prepare** — Walk a sample field rename through expansion, backfill and cleanup. Mark the last point an old worker can run safely.

**38 · What an accessibility scan leaves for a human**

Coverage and confidence · Repo

Pair an automated rule check with a task that requires judgment about focus order and understandable labels. **Prepare** — Inspect tests/e2e/site.spec.ts. Write a manual keyboard and screen-reader checklist alongside the automated checks.

**39 · Does an AI summary help me review a pull request?**

AI tools and developer productivity · Trial

Study whether a concise summary directs attention to the risky part of a diff or anchors the reader on the wrong story. **Prepare** — Counterbalance matched diffs with and without summaries. Track missed defects and confidence ratings.

**40 · Four years on one product changed which questions I ask**

Full-stack work and business judgment · Interview

Explore how long-term maintenance affects a developer’s willingness to add a dependency or abstraction. **Prepare** — Choose one real decision you would make differently, the constraint at the time and what became visible later.

### Group 9 · Measure the cost of confidence

**41 · How I’d choose the next Django target**

Django and Python · Demo · E03 · E06

Weigh the support window, dependency readiness and cost of intermediate steps before committing to a version. **Prepare** — Refresh official support dates. Map incremental checks between 4.2 and two candidates without assuming the current production version.

**42 · From a support ticket to a browser regression test**

Playwright and autonomous testing · Demo

Turn a report about lost filters into a deterministic journey with a known starting state. **Prepare** — Use a synthetic catalog. Show a failing back-navigation path, stable locators and the exact restored filter assertion.

**43 · Is the coverage gain worth the extra tests?**

Coverage and confidence · Trial

Compare a generated batch with a handful of risk-selected examples on the same module. **Prepare** — Record branch coverage, seeded faults caught, runtime and maintenance edits after one refactor.

**44 · What can a coding agent do without asking me?**

AI tools and developer productivity · Demo

Define a permission boundary for reading code, running local checks, changing files and publishing. **Prepare** — Write a task-specific permission table for a local test agent. Include a stop condition for credentials and external writes.

**45 · Where did the time go between first commit and merge?**

Full-stack work and business judgment · Trial

Use a BI-style breakdown to identify whether waiting, CI or rework dominates a small sample. **Prepare** — Build an anonymized timeline from public PRs. Separate overlapping intervals and explain what timestamps cannot tell you.

### Group 10 · Decide what to keep

**46 · A small Python audit for a multilingual website**

Django and Python · Demo

Use a script to find links that resolve successfully but land in the wrong locale. **Prepare** — Parse a local sitemap and follow sample redirects. Output a CSV with expected locale, actual locale and approved exceptions.

**47 · Can an agent explore a release candidate overnight?**

Playwright and autonomous testing · Trial

Design a bounded run that produces reproducible candidate bugs for morning review. **Prepare** — Run on a disposable local build with synthetic users and a time limit. Count unique confirmed issues, duplicates and invalid reports.

**48 · What should happen after a bug escapes a green build?**

Coverage and confidence · Demo

Place a regression check at the lowest layer that can reproduce the failure and decide when a browser test adds value. **Prepare** — Use a fictional timezone rollover. Build a timeline, a fixed-clock test and a release verification step.

**49 · Which AI tools would I keep paying for?**

AI tools and developer productivity · Trial

Use evidence from the earlier trials to choose tools by task, cost and supervision needs. **Prepare** — Combine available results from 04, 09 and 34. Include subscription assumptions and a break-even calculation. Leave missing results open.

**50 · What I’d keep in my development workflow next year**

Full-stack work and business judgment · Synthesis

Review the year through three decisions about upgrades, automated checks and delegation. **Prepare** — Revisit 01, 28 and 49. For each decision cite one observation, one limitation and a condition that would change your mind.

## Season two · 51–100

### Group 11 · Linear and Slack

**51 · What deserves a place in the Linear backlog?**

Linear and Slack · Demo

Decide whether each incoming request needs a ticket, an answer or a discovery task. **Prepare** — Sort eight fictional requests into a triage view with owner, next decision and review date.

**52 · From a Slack thread to one actionable Linear issue**

Linear and Slack · Demo

Keep the reproduction steps and the decision while leaving unrelated conversation behind. **Prepare** — Show a mock thread, the integration setup, required permissions and a redacted issue linked back to its source.

**53 · Which Linear updates belong in Slack?**

Linear and Slack · Trial

Test whether an engineer can spot blockers without reading every status change. **Prepare** — Compare two notification configurations in a test workspace. Count messages, missed decisions and duplicates.

**54 · How to clean up a backlog without losing good ideas**

Linear and Slack · Demo

Use age as a prompt to revisit the evidence for a request. **Prepare** — Work through five stale issues. Show when to merge, close, defer or schedule and what would reopen each.

**55 · Can AI triage a multilingual support queue?**

Linear and Slack · Trial

Test whether two reports in different languages describe the same bug. **Prepare** — Label synthetic English and Portuguese pairs by hand. Measure missed matches and harmful merges. Keep final edits manual.

### Group 12 · Figma and frontend design

**56 · Design a card that survives real content**

Figma and frontend design · Demo

Give designers predictable layout rules for missing images, long names and translated buttons. **Prepare** — Map Figma Auto Layout constraints to CSS grid and flexbox with three awkward examples.

**57 · Connecting Figma to a coding agent for the first time**

Figma and frontend design · Trial

Find out what a supported Figma MCP connection actually gives the agent. **Prepare** — Use a scratch design, verify current access and plan requirements, inspect one selected frame and log which tokens and assets arrived.

**58 · From a Figma frame to a working React form**

Figma and frontend design · Demo

Turn visual layers into labels, semantic inputs, validation and a real submit state. **Prepare** — Include a frame-to-component map, TypeScript props and a keyboard walkthrough for success and failure.

**59 · What does the AI miss between two breakpoints?**

Figma and frontend design · Trial

Compare generated layouts at widths the designer never supplied. **Prepare** — Test a screenshot-only prompt and one with design context against the same frame. Check overflow, focus order and reused components.

**60 · A design review developers and designers can repeat**

Figma and frontend design · Demo

Decide whether a difference is a rendering artifact, a broken interaction or a deliberate adaptation. **Prepare** — Create a side-by-side review sheet with font, spacing, empty, loading, error and zoom checks.

### Group 13 · Multilingual products

**61 · One website, four languages and a missing article**

Multilingual products · Repo

Explain the difference between translating the interface and translating its content. **Prepare** — Follow lib/i18n/routing.ts and lib/content.ts through English, Spanish, Portuguese and French. Record one fallback path.

**62 · Designing AI translation fields in Django**

Multilingual products · Demo

Keep a source revision, machine suggestion and approved text separately for each locale. **Prepare** — Sketch a translation model and editor view. Show what becomes stale after an English title changes.

**63 · A Translate button that preserves human edits**

Multilingual products · Demo

Handle the race between an editor saving a correction and an older AI response arriving. **Prepare** — Draw a request timeline and test the revision check that prevents overwriting the newer text.

**64 · Does a glossary improve AI translations?**

Multilingual products · Trial

Measure meaning, tone and preservation of placeholders in short product messages. **Prepare** — Compare blind reviews of two prompt variants using a small bilingual glossary. Flag plural rules and variables separately.

**65 · Who reviews a multilingual release?**

Multilingual products · Demo

Choose which strings need a native speaker, a legal reviewer or a simple automated check. **Prepare** — Route sample navigation, billing and consent messages through a risk-based approval table with rollback steps.

### Group 14 · Security and privacy

**66 · What protects a public form when a service goes down?**

Security and privacy · Repo

Trace how the portfolio handles missing security configuration and what visitors see. **Prepare** — Follow lib/security.ts into one form action. Map rate limiting, bot checks and safe failure states without exposing keys.

**67 · What can I safely paste into an AI coding tool?**

Security and privacy · Demo

Turn a production-style error into a useful minimal report without customer details. **Prepare** — Redact a synthetic log, preserve the diagnostic clue and make a review checklist for attached screenshots and traces.

**68 · Permission checks for a Django app with multiple teams**

Security and privacy · Demo

Make the access rule visible to reviewers at the point where a record is fetched. **Prepare** — Use fictional tenants to build an authorization matrix and regression tests for allowed and denied operations.

**69 · A dependency update landed. What should I review first?**

Security and privacy · Demo

Prioritize changes by runtime exposure, release provenance and the impact of rollback. **Prepare** — Annotate a sample lockfile diff and document the checks required before a staged rollout.

**70 · When did you last restore your side project?**

Security and privacy · Trial

Test whether code, configuration and data can be recovered together. **Prepare** — Restore synthetic records to an isolated environment, time the process and reconcile counts and one user journey.

### Group 15 · SEO, AEO and LLM discovery

**71 · What can a crawler read before JavaScript runs?**

SEO, AEO and LLM discovery · Repo

Inspect what a technical article actually exposes in the initial response. **Prepare** — Compare raw HTML, visible headings and links with lib/seo.tsx and tests/e2e/metadata.spec.ts.

**72 · Answer engine optimization for a technical blog**

SEO, AEO and LLM discovery · Demo

Make one Django answer understandable when quoted without the rest of the article. **Prepare** — Rewrite an introduction with a scope, direct answer, version, exception and primary source. Compare the two excerpts.

**73 · Which language should a search engine show?**

SEO, AEO and LLM discovery · Repo

Audit whether a translated URL, fallback content and canonical tags tell the same story. **Prepare** — Check alternate links, canonicals and sitemap entries for a translated page and a missing translation.

**74 · What do robots.txt, structured data and llms.txt actually do?**

SEO, AEO and LLM discovery · Demo

Separate crawler access rules, descriptive markup and voluntary discovery proposals. **Prepare** — Build a support matrix using current crawler documentation. Label unknown adoption and avoid promises of inclusion.

**75 · Can I measure whether AI answers cite my work?**

SEO, AEO and LLM discovery · Trial

Distinguish a correct answer from an attributed one and a referral visit. **Prepare** — Repeat a fixed question set across dates and tools. Log search mode, URLs, unsupported claims and traffic limitations.

### Group 16 · Coding for fun

**76 · Why I keep building TV guessing games**

Coding for fun · Interview

Explore the moment an evening hobby became a family of projects. **Prepare** — Choose the first game you remember building, the detail you cared about and a feature you deliberately left out.

[how-i-guessed-your-mother](https://github.com/sthefanoc/how-i-guessed-your-mother) · [six-seasons-and-a-guess](https://github.com/sthefanoc/six-seasons-and-a-guess) · [the-one-where-you-guessed](https://github.com/sthefanoc/the-one-where-you-guessed) · [thats-when-she-said](https://github.com/sthefanoc/thats-when-she-said) · [guess-or-knope](https://github.com/sthefanoc/guess-or-knope) · [title-of-your-guess-tape](https://github.com/sthefanoc/title-of-your-guess-tape)

**77 · How much context makes a guessing game too easy?**

Coding for fun · Repo

Compare revealing surrounding lines in The One Where You Guessed with the three-try challenge in Six Seasons and a Guess. **Prepare** — Trace hint and attempt state in both repositories. Illustrate the decisions with original sample dialogue.

[six-seasons-and-a-guess](https://github.com/sthefanoc/six-seasons-and-a-guess) · [the-one-where-you-guessed](https://github.com/sthefanoc/the-one-where-you-guessed)

**78 · A memo, a binder and a case file walk into a React app**

Coding for fun · Repo

Show how the same basic interaction takes on different visual identities. **Prepare** — Compare the component trees of the Office, Parks and Recreation and Brooklyn Nine-Nine projects. Identify one reusable boundary.

[thats-when-she-said](https://github.com/sthefanoc/thats-when-she-said) · [guess-or-knope](https://github.com/sthefanoc/guess-or-knope) · [title-of-your-guess-tape](https://github.com/sthefanoc/title-of-your-guess-tape)

**79 · What happens to a daily puzzle at midnight?**

Coding for fun · Repo

Find where How I Guessed Your Mother chooses the daily item and what happens to unfinished play. **Prepare** — Inspect the actual time basis and storage, then propose fixed-clock cases across time zones and refreshes.

[how-i-guessed-your-mother](https://github.com/sthefanoc/how-i-guessed-your-mother)

**80 · Should six side projects share a game engine?**

Coding for fun · Demo

Balance the cost of repeating a bug fix against the freedom to experiment independently. **Prepare** — Compare a shared package, a starter template and independent apps using one hypothetical scoring change.

[how-i-guessed-your-mother](https://github.com/sthefanoc/how-i-guessed-your-mother) · [six-seasons-and-a-guess](https://github.com/sthefanoc/six-seasons-and-a-guess) · [the-one-where-you-guessed](https://github.com/sthefanoc/the-one-where-you-guessed) · [thats-when-she-said](https://github.com/sthefanoc/thats-when-she-said) · [guess-or-knope](https://github.com/sthefanoc/guess-or-knope) · [title-of-your-guess-tape](https://github.com/sthefanoc/title-of-your-guess-tape)

### Group 17 · Kiosks and Raspberry Pi

**81 · What a kiosk developer checks before writing the UI**

Kiosks and Raspberry Pi · Interview

Revisit a real self-checkout constraint and how it affected a screen or interaction. **Prepare** — Ask for one physical constraint, the design response and a test that only made sense on location.

**82 · Will this kiosk run on a Raspberry Pi?**

Kiosks and Raspberry Pi · Trial

Separate CPU and OS compatibility from browser rendering and peripheral support. **Prepare** — Record board, architecture, OS, browser, power supply, cold start and memory use. Mark unavailable hardware as untested.

**83 · Can an ordinary monitor become a touchscreen?**

Kiosks and Raspberry Pi · Demo

Explain the separate jobs of video output and touch input. **Prepare** — Diagram HDMI plus a compatible USB touch overlay, a native touchscreen and a supported DSI display. Check dimensions, power and drivers before buying.

**84 · Why does a tap land on the wrong screen?**

Kiosks and Raspberry Pi · Trial

Check rotation and touch mapping when a kiosk has two displays. **Prepare** — Record display server and connectors, then test corners, center, rotation and mapping after reboot on compatible hardware.

**85 · A kiosk should recover before the next customer**

Kiosks and Raspberry Pi · Trial

Define what should happen after lost connectivity, an abandoned session or a restart. **Prepare** — Rehearse faults on a test device with fake data. Verify return to the start screen, cleared session and no duplicate submission.

### Group 18 · Managing coding agents

**86 · OpenCode, Herdr, Codex and Claude Code on one map**

Managing coding agents · Demo

Identify what runs a task, what manages sessions and where a person approves changes. **Prepare** — Check current official documentation and exact Herdr project identity. Map interfaces, supported integrations, permissions and pricing by version.

**87 · One issue, three coding agents and a fixed acceptance test**

Managing coding agents · Trial

Compare OpenCode, Codex and Claude Code on the same bounded change. **Prepare** — Use clean worktrees, identical tests and equal time budgets. Record model differences, cost, interventions and diff quality.

**88 · Does a session manager help with parallel agents?**

Managing coding agents · Trial

Compare a supported Herdr setup with manual terminal and worktree management. **Prepare** — Run two independent tasks, pause one and resume both. Track lost context, setup time and review effort.

**89 · Two agents edited the same file. Who owns the merge?**

Managing coding agents · Demo

Design task boundaries and an integration order for overlapping frontend work. **Prepare** — Split a sample form change across two worktrees and define the human review and shared test gates.

**90 · Which agent setup would I use for a solo side project?**

Managing coding agents · Synthesis

Choose an arrangement based on overhead, supervision, budget and task type. **Prepare** — Use the comparison and session trials. Include one situation where opening a second agent adds more work than it saves.

Requires results from 86, 87 and 88.

### Group 19 · Excel and LLM automation

**91 · What years of Excel taught me about writing software**

Excel and LLM automation · Interview

Connect a real recurring report to the engineering habit of separating inputs, calculations and outputs. **Prepare** — Reconstruct a safe sample workbook and one reconciliation check you used to trust its totals.

**92 · Can ChatGPT or Claude update Excel in a browser?**

Excel and LLM automation · Trial

Compare supported browser connections on a disposable workbook with a named input table. **Prepare** — Verify current access requirements. Give each tool the same five rows, inspect the proposed range and compare the saved cells and formulas.

**93 · How to refresh a spreadsheet without adding rows twice**

Excel and LLM automation · Demo

Use a stable key to distinguish new transactions, corrections and duplicate input. **Prepare** — Show two imports of a fictional sales table and reconcile row counts, totals and protected formula columns.

**94 · A weekly spreadsheet update that knows when to stop**

Excel and LLM automation · Demo

Separate scheduled data retrieval, model-assisted classification, deterministic writes and human approval. **Prepare** — Diagram a supported scheduler and connector. Cover expired browser sessions, unknown categories, change logs and a restore point.

**95 · Excel formulas, Python or an LLM for messy data?**

Excel and LLM automation · Trial

Choose the cheapest reliable tool for each step of normalizing a supplier report. **Prepare** — Compare Power Query or formulas, a Python script and model suggestions against labeled rows. Report exceptions, elapsed time and cost.

### Group 20 · Full-stack case studies

**96 · From Slack idea to tested Figma implementation**

Full-stack case studies · Demo

Follow a request for a localized empty state through design and delivery. **Prepare** — Use one fictional thread, a Linear issue, a small frame, a React component and a Playwright acceptance check.

**97 · Can an agent translate a UI without breaking its layout?**

Full-stack case studies · Trial

Evaluate wording and rendering independently in a four-locale component. **Prepare** — Save suggestions as drafts, review placeholders and compare narrow screenshots before and after approval.

**98 · An Excel dashboard for a daily guessing game**

Full-stack case studies · Demo

Turn a hobby project into a demonstration of BI and privacy-conscious analytics. **Prepare** — Use synthetic counts by day and attempt. Define completion rate, reconcile totals and draft a weekly summary grounded in cells.

[how-i-guessed-your-mother](https://github.com/sthefanoc/how-i-guessed-your-mother)

**99 · Designing a bilingual game for a touchscreen kiosk**

Full-stack case studies · Demo

Consider a short public session where the next player may prefer another language. **Prepare** — Storyboard language choice, touch targets, timeout and reset. Use original prompts and separate browser checks from physical tests.

**100 · Can a reader find the right answer in four languages?**

Full-stack case studies · Trial

Test whether an updated article stays discoverable and accurate after translation. **Prepare** — Follow one factual edit through translation review, rendered HTML, canonical links and a repeated answer-engine query. Document gaps without inferring ranking causes.

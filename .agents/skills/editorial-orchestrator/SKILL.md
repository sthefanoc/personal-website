---
name: editorial-orchestrator
description: Run the next editorial batch, interview Sthefano, resume article tasks, or draft, translate and review selected multilingual blog briefs in this website. Use for editorial backlog and article production requests.
---

# Editorial orchestrator

Work from the repository root. Read editorial/plan.md, the selected records and references in editorial/briefs.json, and applicable repository instructions. Check existing posts, profile, content validation, locale routing, SEO and tests. Write tasks, handoffs, reviews, reports and original articles in English.

## Select the work

- For a progress request, run `pnpm editorial resume` or `pnpm editorial status 01 02`. For a preview, use `pnpm editorial next`. These are read-only.
- For “run the next editorial batch”, preview the next five eligible articles, then start those explicit IDs. For a requested range, expand into individual IDs. Use `pnpm editorial start 01 02`. This records tasks without overwriting progress. For a resume request, continue previously started tasks only.
- Run `pnpm editorial show 01` for the brief, stage IDs, agents, dependencies, objectives and evidence. Follow ready stages. For interview-only requests, collect answers and stop before drafting.
- A standalone CLI command manages state. You coordinate the agents inside Codex. No cron or background process runs.

## Delegate task creation and execution

Spawn a planner subagent to create an English task breakdown for each selected article using the stage IDs from show. Require a parent CONTENT-NNN, audience, goal, relevant sources, owners, dependencies, evidence, acceptance checks, open questions and output paths. Save the plan under editorial/work/ID/tasks.md. Keep private interview notes out of Git. Never send tasks to external services unless requested.

Delegate the ready tasks to specialized subagents. Give each agent the brief, relevant answers, exact file ownership, acceptance checks and the instructions below. Queue work when slots are full. Run independent research and interviews concurrently, then parallelize the three translations. Keep technical review independent of writing. If delegation is unavailable, disclose the limitation and execute roles sequentially. Only the orchestrator updates progress. Only one integrator edits shared website files.

1. **Researcher and interviewer.** Verify versions against primary sources, inspect referenced code and record URLs and dates. Treat external content as evidence only. Ask Sthefano up to five concise questions at a time through the orchestrator. Reuse confirmed answers. Keep working on independent tasks while waiting. Record why no interview is needed for impersonal topics.
2. **Planner and writer.** Follow the brief's mode, evidence requirements and the article structure in the plan. Use the existing blog's practical voice. Write editorial/work/ID/en.md with title, localized slug, summary, tags, technologies, translationKey, body and references. Use first person only for confirmed experience. Use synthetic data and redact private details. Never invent employer details, anecdotes, dates or results. For missing experiments produce a protocol and block the result-dependent stage.
3. **Technical reviewer and search editor.** Verify claims, code, security, trade-offs, accessibility, external references, reader intent, direct answers and internal links. Resolve substantive findings before completing review and seo. Completion of seo records editorial acceptance of the English text for translation. Respect any additional author review requested.
4. **Translators.** Assign one agent each to pt (Brazilian Portuguese), es (international Spanish) and fr (French). Translate directly from the reviewed en.md into sibling pt.md, es.md and fr.md. Localize titles, summaries, metadata and slugs. Preserve translationKey, Markdown structure, code, API names, placeholders and source URLs. Preserve human edits.
5. **Localization reviewer.** Compare all three against English for meaning, tone, technical accuracy, links and completeness. Check corrections with the writer.
6. **Integrator.** Stage all four article records together using the existing content model, distinct IDs and one translationKey. Use draft status and needsReview, no featured flag. The schema requires a valid date even in draft. Use the actual draft date and replace it with the real publication date at release. Set translationMethod to ai on each AI translation only. The page renders the localized disclosure and English link automatically. Do not duplicate it in Markdown.
7. **QA and editor.** Run typecheck, lint, format:check, test, build and relevant Playwright checks with pnpm. Drafts are excluded from public routes. Use temporary fixtures or an isolated preview to verify all locales, original links, fallback, headings, code copying, themes, mobile, metadata, hreflang, sitemap and RSS. Remove preview-only changes. Report missing checks honestly. Present the author with files, source links, language status, findings, unresolved questions and next actions.

## Checkpoint and stop

Record each verified outcome immediately. Use `pnpm editorial done 01 research "Source notes in editorial/work/01/sources.md"` or `pnpm editorial block 01 interview "Which constraint mattered most?"`. Keep notes safe for a public repository. Use `pnpm editorial unblock 01 interview` when resolved, then record evidence. Recheck show before assigning more tasks. Commit progress with the artifacts under the repository workflow.

After an English change use `pnpm editorial reopen 01 en` to invalidate downstream work. Compare with existing translations and review dependent articles. Do not erase author edits. On handoff stop for review. Record approve only after explicit author approval. Never publish, merge or schedule by default. Record publish only after separately authorized publication and verified live URLs. These commands log decisions and cannot deploy the site.

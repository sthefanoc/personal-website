# How to pause a multilingual article without losing the review

A writer can verify a Django release date while waiting for the developer who managed the upgrade to explain a decision. Tracking the whole article as “in progress” hides that distinction. This site tracks the interview and the research separately.

## Start with a question a script cannot answer

The [editorial plan](../editorial/plan.md) opens with a retrospective on upgrading Django from 3.2 to 4.2. The brief asks for a real dependency constraint. Release notes alone cannot tell us what mattered on that particular project.

Here is an illustrative session. The commands after the preview write local progress.

```sh
pnpm editorial next
pnpm editorial start 01
pnpm editorial block 01 interview "Which dependency affected the upgrade order?"
pnpm editorial show 01
```

The interview stops there. Research remains available. A researcher can check support windows and document sources. Once the author answers, the editor can unblock the interview and record a public-safe summary. The outline becomes available when both tasks have evidence.

## Give the reviewer one English source

The [task definitions](../scripts/editorial.mjs) describe a small dependency graph. Each language waits for review of the English original. The localization reviewer waits for all three translations. This lets separate translators work in parallel without passing a mistake from one translation into the next.

A later correction to the original changes that picture. Suppose a reviewer finds that a version number in an English draft is wrong.

```sh
pnpm editorial reopen 01 en
pnpm editorial show 01
```

Reopening a completed English draft clears the completion records for the reviews, translations and subsequent stages. The files themselves stay intact. A translator can compare the corrected passage with existing wording and keep human edits. Research and interview evidence survive.

## Let readers check the original

The English and translated posts share a translation key. Their slugs can differ. An AI-assisted Portuguese entry includes fields like these.

```ts
const translation = {
  translationKey: 'django-upgrade',
  language: 'pt',
  slug: 'atualizacao-do-django',
  translationMethod: 'ai',
} as const;
```

The article header uses the published English slug from that group for the original link. A visitor reading an English fallback on a Portuguese route sees the ordinary fallback notice. The translation disclosure applies only to a translated text marked as AI-assisted.

## Keep publication separate

The skill assigns work to Codex agents. The command line records what they have finished. A successful command cannot prove that an experiment ran or that the author agreed to publication. Reviewers still need to inspect the evidence. The final handoff leaves the drafts ready for a decision, and the website continues to filter unpublished records out of public pages.

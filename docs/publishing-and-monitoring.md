# Publishing a portfolio from Git

A reader looking for evidence of a project can now follow the same change from an article to its implementation. A writer can propose a correction with the exact code that renders it. The trade-off is a deployment for each publication.

## Decision 1 — Store content with the application

Accepted. The portfolio has one owner and relatively infrequent edits. A typed collection makes changes reviewable and allows rolling back the text, translation keys and page renderer together.

```text
Local objects → locale selection → page and metadata
                               ↘ sitemap and RSS
```

A translation key identifies one piece of work across languages. The slug identifies the address a reader visits. A Portuguese entry can have its own URL while still linking to its English counterpart. When a translation is missing, the English version remains available.

For every change, check the article, its language switcher, and its listing. Removing a page from navigation alone can still leave an indexed address. Verify which records reach static parameters, feeds and sitemaps. Reconsider a separate editing service if nontechnical collaborators need to independently schedule publications.

## Decision 2 — Generate the résumé from reviewed experience

Accepted. The web version, print view and text download share the same job list. A missing historical date should stay out of all three. Check the print preview after adding another job. Review contact information in each language before release.

## Operations

Next.js reports unhandled server request errors as JSON to production stderr. Filter the hosting provider’s logs on `website.request_error`. Group by route template and request kind. The custom event omits request headers, query strings, form data, and error messages. Host logs can also contain independent framework events.

```json
{
  "event": "website.request_error",
  "route": "/[locale]/blog/[slug]",
  "kind": "render"
}
```

To receive notifications, configure a log alert with your provider and a verified destination. Check the release SHA and reproduce on staging with synthetic inputs before rolling back. These events do not cover client-side errors or expected form validation responses. Review retention and access policies before exporting logs.

import type { PluginCallbackArgs } from '@sanity/document-internationalization';
export async function translateNewDraft({
  newDocument,
  sourceLanguageId,
  destinationLanguageId,
  client,
}: PluginCallbackArgs) {
  const schemaId = process.env.NEXT_PUBLIC_SANITY_SCHEMA_ID;
  if (!schemaId || sourceLanguageId !== 'en' || destinationLanguageId === 'en')
    return;
  const draftId = newDocument._id.startsWith('drafts.')
    ? newDocument._id
    : `drafts.${newDocument._id}`;
  await client.withConfig({ apiVersion: 'vX' }).agent.action.translate({
    schemaId,
    documentId: draftId,
    fromLanguage: { id: 'en', title: 'English' },
    toLanguage: { id: destinationLanguageId },
    languageFieldPath: 'language',
    target: {
      include: [
        'title',
        'summary',
        'body',
        'context',
        'constraints',
        'decisions',
        'outcome',
        'learned',
        'role',
        'period',
        'seo',
        'blocks',
        'cover',
        'gallery',
      ],
    },
    styleGuide:
      'Translate from English naturally. Preserve all Markdown formatting, fenced code blocks verbatim, inline code, code filenames, URLs, proper names, and technical terms. Do not invent or embellish claims.',
    protectedPhrases: [
      'Sthefano Carvalho',
      'Unwrapit',
      'Masteradin Press',
      'SthefanoC Resumé',
      'React',
      'TypeScript',
      'Django',
      'Build Notes',
    ],
  });
  await client.patch(draftId).set({ needsReview: true }).commit();
}

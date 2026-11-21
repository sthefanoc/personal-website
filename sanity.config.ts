import { translateNewDraft } from './sanity/translate';
import { defineConfig } from 'sanity';
import { structureTool } from 'sanity/structure';
import { presentationTool, defineLocations } from 'sanity/presentation';
import { documentInternationalization } from '@sanity/document-internationalization';
import { assist } from '@sanity/assist';
import { markdownSchema } from 'sanity-plugin-markdown';
import { schemaTypes } from './sanity/schemas';
const types = ['post', 'project', 'page'];
export default defineConfig({
  name: 'sthefanoc',
  title: 'Sthefano · Content',
  basePath: '/studio',
  projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || 'unconfigured',
  dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || 'production',
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title('Content')
          .items([
            S.listItem()
              .title('Site settings')
              .child(
                S.document()
                  .schemaType('siteSettings')
                  .documentId('siteSettings'),
              ),
            ...types.map((type) =>
              S.listItem()
                .title(
                  type === 'post'
                    ? 'Writing'
                    : type === 'project'
                      ? 'Projects'
                      : 'Pages',
                )
                .child(
                  S.list()
                    .title('Languages')
                    .items(
                      ['en', 'pt', 'es', 'fr'].map((lang) =>
                        S.listItem()
                          .title(lang.toUpperCase())
                          .child(
                            S.documentTypeList(type)
                              .filter('_type == $type && language == $lang')
                              .params({ type, lang }),
                          ),
                      ),
                    ),
                ),
            ),
            ...S.documentTypeListItems().filter(
              (i) =>
                !['siteSettings', ...types, 'translation.metadata'].includes(
                  i.getId()!,
                ),
            ),
          ]),
    }),
    markdownSchema(),
    documentInternationalization({
      supportedLanguages: [
        { id: 'en', title: 'English' },
        { id: 'pt', title: 'Português' },
        { id: 'es', title: 'Español' },
        { id: 'fr', title: 'Français' },
      ],
      schemaTypes: types,
      languageField: 'language',
      callback: translateNewDraft,
    }),
    assist({
      translate: {
        document: { languageField: 'language', documentTypes: types },
      },
    }),
    presentationTool({
      previewUrl: {
        origin: process.env.NEXT_PUBLIC_SITE_URL || 'http://localhost:3000',
        previewMode: {
          enable: '/api/draft-mode/enable',
          disable: '/api/draft-mode/disable',
        },
      },
      resolve: {
        locations: Object.fromEntries(
          types.map((type) => [
            type,
            defineLocations({
              select: {
                title: 'title',
                slug: 'slug.current',
                language: 'language',
              },
              resolve: (doc) => ({
                locations: [
                  {
                    title: doc?.title || 'Untitled',
                    href: `/${doc?.language || 'en'}/${type === 'post' ? 'blog/' : type === 'project' ? 'projects/' : ''}${doc?.slug || ''}`,
                  },
                ],
              }),
            }),
          ]),
        ),
      },
    }),
  ],
  schema: { types: schemaTypes },
  document: {
    actions: (actions, context) =>
      context.schemaType === 'siteSettings'
        ? actions.filter(
            (a) =>
              !['delete', 'duplicate', 'unpublish'].includes(a.action || ''),
          )
        : actions,
    newDocumentOptions: (options, { creationContext }) =>
      creationContext.type === 'global'
        ? options.filter((o) => o.templateId !== 'siteSettings')
        : options,
  },
});

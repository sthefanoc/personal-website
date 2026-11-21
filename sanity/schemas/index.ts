import { defineType, defineField, defineArrayMember } from 'sanity';
const text = (name: string, required = false) =>
  defineField({
    name,
    type: 'string',
    validation: required ? (rule) => rule.required() : undefined,
  });
const markdown = (name: string) =>
  defineField({
    name,
    type: 'markdown',
    description:
      'GitHub-flavored Markdown. Code: ```typescript title="file.ts" showLineNumbers {2-3}',
  });
const refs = (name: string, type: string) =>
  defineField({
    name,
    type: 'array',
    of: [defineArrayMember({ type: 'reference', to: [{ type }] })],
  });
const language = defineField({
  name: 'language',
  type: 'string',
  readOnly: true,
  initialValue: 'en',
  options: {
    list: [
      { title: 'English', value: 'en' },
      { title: 'Português', value: 'pt' },
      { title: 'Español', value: 'es' },
      { title: 'Français', value: 'fr' },
    ],
  },
  validation: (r) => r.required(),
});
const seo = defineField({ name: 'seo', type: 'seo' });
const slug = defineField({
  name: 'slug',
  type: 'slug',
  options: { source: 'title', maxLength: 96 },
  validation: (r) => r.required(),
});
const common = [
  text('title', true),
  slug,
  language,
  text('translationKey', true),
  defineField({
    name: 'summary',
    type: 'text',
    rows: 3,
    validation: (r) => r.required().max(300),
  }),
  defineField({ name: 'cover', type: 'imageWithAlt' }),
  seo,
  defineField({
    name: 'needsReview',
    type: 'boolean',
    initialValue: false,
    description:
      'Keep enabled until historical details and draft content have been reviewed.',
  }),
];
const preview = {
  select: { title: 'title', subtitle: 'language', media: 'cover' },
};
const content = (name: string, extra: ReturnType<typeof defineField>[]) =>
  defineType({
    name,
    type: 'document',
    fields: [...common, ...extra],
    preview,
  });
export const schemaTypes = [
  defineType({
    name: 'imageWithAlt',
    type: 'image',
    options: { hotspot: true },
    fields: [
      defineField({
        name: 'alt',
        type: 'string',
        description: 'Describe what this image communicates.',
        validation: (r) => r.required(),
      }),
    ],
  }),
  defineType({
    name: 'link',
    type: 'object',
    fields: [
      text('label', true),
      defineField({
        name: 'url',
        type: 'url',
        validation: (r) => r.required().uri({ scheme: ['https', 'mailto'] }),
      }),
    ],
  }),
  defineType({
    name: 'seo',
    type: 'object',
    fields: [
      text('title'),
      defineField({
        name: 'description',
        type: 'text',
        rows: 3,
        validation: (r) => r.max(160),
      }),
      defineField({ name: 'image', type: 'imageWithAlt' }),
      defineField({ name: 'noindex', type: 'boolean', initialValue: false }),
    ],
  }),
  content('post', [
    markdown('body'),
    refs('tags', 'tag'),
    refs('technologies', 'technology'),
    defineField({
      name: 'publishedAt',
      type: 'datetime',
      validation: (r) => r.required(),
    }),
    defineField({ name: 'updatedAt', type: 'datetime' }),
    defineField({ name: 'featured', type: 'boolean' }),
    defineField({
      name: 'sample',
      type: 'boolean',
      description:
        'Sample posts are noindexed. Clear after replacing with your own writing.',
    }),
  ]),
  content('project', [
    markdown('body'),
    text('role', true),
    defineField({
      name: 'teamSize',
      type: 'number',
      validation: (r) => r.integer().min(1),
    }),
    text('period'),
    markdown('context'),
    markdown('constraints'),
    markdown('decisions'),
    markdown('outcome'),
    markdown('learned'),
    defineField({
      name: 'gallery',
      type: 'array',
      of: [defineArrayMember({ type: 'imageWithAlt' })],
    }),
    refs('technologies', 'technology'),
    refs('tags', 'tag'),
    defineField({
      name: 'links',
      type: 'array',
      of: [defineArrayMember({ type: 'link' })],
    }),
    refs('relatedPosts', 'post'),
    defineField({ name: 'featured', type: 'boolean' }),
    defineField({ name: 'order', type: 'number' }),
    defineField({ name: 'publishedAt', type: 'datetime' }),
  ]),
  content('page', [
    markdown('body'),
    defineField({
      name: 'blocks',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'object',
          name: 'section',
          fields: [text('heading'), markdown('body')],
        }),
      ],
    }),
  ]),
  defineType({
    name: 'technology',
    type: 'document',
    fields: [
      text('name', true),
      defineField({
        name: 'slug',
        type: 'slug',
        options: { source: 'name' },
        validation: (r) => r.required(),
      }),
      text('category'),
      defineField({ name: 'icon', type: 'imageWithAlt' }),
      text('proficiencyNote'),
      defineField({ name: 'description', type: 'text' }),
      seo,
    ],
    preview: { select: { title: 'name', subtitle: 'category' } },
  }),
  defineType({
    name: 'experience',
    type: 'document',
    fields: [
      text('company', true),
      text('role', true),
      text('location'),
      defineField({
        name: 'startDate',
        type: 'date',
        validation: (r) => r.required(),
      }),
      defineField({ name: 'endDate', type: 'date' }),
      markdown('description'),
      defineField({
        name: 'achievements',
        type: 'array',
        of: [defineArrayMember({ type: 'string' })],
      }),
      refs('technologies', 'technology'),
      defineField({
        name: 'teamSize',
        type: 'number',
        validation: (r) => r.integer().min(1),
      }),
      defineField({
        name: 'peopleManaged',
        type: 'number',
        validation: (r) => r.integer().min(0),
      }),
      defineField({ name: 'needsReview', type: 'boolean' }),
    ],
    preview: { select: { title: 'company', subtitle: 'role' } },
  }),
  ...['education', 'certification'].map((name) =>
    defineType({
      name,
      type: 'document',
      fields: [
        text('title', true),
        text('institution', true),
        text('period'),
        markdown('description'),
        defineField({ name: 'url', type: 'url' }),
        defineField({ name: 'needsReview', type: 'boolean' }),
      ],
      preview: { select: { title: 'title', subtitle: 'institution' } },
    }),
  ),
  defineType({
    name: 'testimonial',
    type: 'document',
    fields: [
      text('name', true),
      text('role', true),
      text('company'),
      defineField({
        name: 'quote',
        type: 'text',
        validation: (r) => r.required(),
      }),
      defineField({ name: 'photo', type: 'imageWithAlt' }),
      defineField({ name: 'url', type: 'url' }),
      language,
    ],
    preview: { select: { title: 'name', subtitle: 'company' } },
  }),
  defineType({
    name: 'tag',
    type: 'document',
    fields: [text('title', true), slug],
    preview: { select: { title: 'title' } },
  }),
  defineType({
    name: 'siteSettings',
    type: 'document',
    fields: [
      text('name', true),
      text('headline'),
      defineField({ name: 'shortBio', type: 'text' }),
      defineField({ name: 'avatar', type: 'imageWithAlt' }),
      defineField({
        name: 'socials',
        type: 'array',
        of: [defineArrayMember({ type: 'link' })],
      }),
      text('contactEmail'),
      defineField({ name: 'defaultSeo', type: 'seo' }),
      defineField({
        name: 'navigation',
        type: 'array',
        of: [defineArrayMember({ type: 'link' })],
      }),
      defineField({
        name: 'cv',
        type: 'array',
        of: [
          defineArrayMember({
            type: 'object',
            name: 'localizedCv',
            fields: [
              defineField({
                name: 'language',
                type: 'string',
                options: { list: ['en', 'pt', 'es', 'fr'] },
                validation: (r) => r.required(),
              }),
              defineField({
                name: 'file',
                type: 'file',
                options: { accept: 'application/pdf' },
                validation: (r) => r.required(),
              }),
            ],
          }),
        ],
      }),
    ],
    preview: { prepare: () => ({ title: 'Site settings' }) },
  }),
];

import { unified } from 'unified';
import remarkParse from 'remark-parse';
import remarkGfm from 'remark-gfm';
import remarkRehype from 'remark-rehype';
import rehypeSanitize, { defaultSchema } from 'rehype-sanitize';
import rehypePrettyCode from 'rehype-pretty-code';
import rehypeSlug from 'rehype-slug';
import rehypeAutolinkHeadings from 'rehype-autolink-headings';
import rehypeStringify from 'rehype-stringify';
export async function renderMarkdown(body: string) {
  const file = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype)
    .use(rehypeSanitize, { ...defaultSchema, clobberPrefix: '' })
    .use(accessibleTaskLists)
    .use(rehypeSlug)
    .use(rehypeAutolinkHeadings, { behavior: 'wrap' })
    .use(rehypePrettyCode, {
      theme: {
        dark: 'github-dark-high-contrast',
        light: 'github-light-high-contrast',
      },
      keepBackground: false,
    })
    .use(rehypeStringify)
    .process(body);
  return String(file);
}
export function readingTime(body: string) {
  return Math.max(1, Math.ceil(body.trim().split(/\s+/).length / 220));
}
export function escapeXml(value: string) {
  return value.replace(
    /[<>&"']/g,
    (c) =>
      ({
        '<': '&lt;',
        '>': '&gt;',
        '&': '&amp;',
        '"': '&quot;',
        "'": '&apos;',
      })[c]!,
  );
}

// remark-gfm emits disabled checkboxes; associate each with its visible task text.
type TaskNode = {
  type: string;
  tagName?: string;
  properties?: Record<string, unknown>;
  children?: TaskNode[];
};
function accessibleTaskLists() {
  return (tree: TaskNode) => {
    function walk(node: TaskNode) {
      if (
        node.tagName === 'li' &&
        node.children?.some(
          (child) =>
            child.tagName === 'input' && child.properties?.type === 'checkbox',
        )
      ) {
        node.children = [
          {
            type: 'element',
            tagName: 'label',
            properties: {},
            children: node.children,
          },
        ];
      }
      for (const child of node.children || []) walk(child);
    }
    walk(tree);
  };
}

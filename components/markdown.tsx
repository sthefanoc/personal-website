import { renderMarkdown } from '@/lib/markdown';
import { CodeTools } from './code-tools';
export async function Markdown({ body }: { body: string }) {
  const html = await renderMarkdown(body);
  return (
    <CodeTools>
      <div className="prose" dangerouslySetInnerHTML={{ __html: html }} />
    </CodeTools>
  );
}

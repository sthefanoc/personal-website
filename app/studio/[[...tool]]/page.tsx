import NextLink from 'next/link';
import { Studio } from '@/components/studio';
export const dynamic = 'force-dynamic';
export const metadata = {
  title: 'Content Studio',
  robots: { index: false, follow: false },
};
export default function StudioPage() {
  return (
    <html lang="en">
      <body>
        {process.env.NEXT_PUBLIC_SANITY_PROJECT_ID ? (
          <Studio />
        ) : (
          <main className="studio-setup">
            <h1>Your content studio</h1>
            <p>
              Add NEXT_PUBLIC_SANITY_PROJECT_ID and NEXT_PUBLIC_SANITY_DATASET
              to .env.local, then restart the development server.
            </p>
            <p>
              The public website works with sample content until Sanity is
              connected.
            </p>
            <NextLink href="/en">Back to the website</NextLink>
          </main>
        )}
      </body>
    </html>
  );
}

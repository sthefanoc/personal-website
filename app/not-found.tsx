import NextLink from 'next/link';
export default function NotFound() {
  return (
    <html lang="en">
      <body>
        <main style={{ padding: '12vh 10%', fontFamily: 'sans-serif' }}>
          <h1>Page not found</h1>
          <NextLink href="/en">Back to home</NextLink>
        </main>
      </body>
    </html>
  );
}

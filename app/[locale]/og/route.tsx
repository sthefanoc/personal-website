import { ImageResponse } from 'next/og';
export async function GET(request: Request) {
  const title =
    new URL(request.url).searchParams.get('title')?.slice(0, 140) ||
    'Thoughtful code. Meaningful impact.';
  return new ImageResponse(
    <div
      style={{
        background: '#0b1220',
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '70px',
        color: '#ebf0f9',
        fontFamily: 'sans-serif',
      }}
    >
      <div style={{ display: 'flex', fontSize: 28, color: '#9abaff' }}>
        sthefanocarvalho.
      </div>
      <div
        style={{
          display: 'flex',
          fontSize: 68,
          lineHeight: 1.12,
          maxWidth: 1050,
          letterSpacing: -3,
        }}
      >
        {title}
      </div>
      <div style={{ display: 'flex', fontSize: 23, color: '#9aaac2' }}>
        Full stack developer · São Paulo, Brazil
      </div>
    </div>,
    { width: 1200, height: 630 },
  );
}

import Image from 'next/image';
import type { Content } from '@/lib/content-types';
export function ContentImage({
  image,
}: {
  image: NonNullable<Content['cover']>;
}) {
  return (
    <Image
      className="cover-image"
      src={image.src}
      width={1600}
      height={900}
      alt={image.alt}
      sizes="(max-width: 800px) 100vw, 900px"
    />
  );
}

import Image from 'next/image';
import { createImageUrlBuilder } from '@sanity/image-url';
import { sanityClient } from '@/lib/sanity/client';
import type { Content } from '@/lib/content-types';
export function SanityImage({
  image,
}: {
  image: NonNullable<Content['cover']>;
}) {
  if (!sanityClient) return null;
  const builder = createImageUrlBuilder(sanityClient)
    .image(image)
    .auto('format');
  return (
    <Image
      className="cover-image"
      src={builder.width(1600).url()}
      width={1600}
      height={900}
      alt={image.alt}
      sizes="(max-width: 800px) 100vw, 900px"
      placeholder="blur"
      blurDataURL={builder.width(24).blur(20).url()}
    />
  );
}

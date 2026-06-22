import type { ImageLoader } from "next/image";

const IMAGEKIT_URL_ENDPOINT = "https://ik.imagekit.io/jgerard";

/**
 * Custom ImageKit loader for Next.js Image component.
 *
 * @see https://nextjs.org/docs/app/api-reference/config/next-config-js/images
 * @see https://imagekit.io/docs/image-transformation
 */
const loader: ImageLoader = ({ src, width, quality }) => {
  const url = new URL(IMAGEKIT_URL_ENDPOINT + src);

  const transformationParameters = [
    `w-${width}`,
    "c-at_max", // Prevent upscaling (https://imagekit.io/docs/image-resize-and-crop#max-size-cropping-strategy---c-at_max)
  ];

  if (quality != null) transformationParameters.push(`q-${quality}`);
  url.searchParams.append("tr", transformationParameters.join(","));
  return url.href;
};

export default loader;

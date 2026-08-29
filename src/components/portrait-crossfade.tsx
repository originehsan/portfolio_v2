import Image from "next/image";

const PORTRAIT_IMAGES = [
  { src: "/images/profile/portrait-1.jpg", alt: "Ehsan Ali" },
  { src: "/images/profile/portrait-2.jpg", alt: "Ehsan Ali" },
];

/**
 * Slowly crossfades between two portrait photos on a continuous loop, using a
 * pure CSS opacity animation (see `.portrait-crossfade-image` in globals.css) —
 * no JS state needed. `prefers-reduced-motion: reduce` freezes on the first
 * photo instead of animating.
 */
export function PortraitCrossfade() {
  return (
    <>
      {PORTRAIT_IMAGES.map((image, index) => (
        <Image
          key={image.src}
          className="portrait-crossfade-image"
          src={image.src}
          alt={image.alt}
          fill
          sizes="(max-width: 1024px) 100vw, 32vw"
          priority={index === 0}
        />
      ))}
    </>
  );
}

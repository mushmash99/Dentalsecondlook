/** Public-domain panoramic film. No written review is attached to it. */
export function PanoramicExample({ className = "" }: { className?: string }) {
  return (
    <figure className={`min-w-0 ${className}`}>
      <div className="overflow-hidden bg-black">
        <picture>
          <source srcSet="/radiographs/panoramic-sample-1600.avif" type="image/avif" />
          <source srcSet="/radiographs/panoramic-sample-1600.webp" type="image/webp" />
          <img
            src="/radiographs/panoramic-sample-1600.jpg"
            alt="Panoramic dental X-ray"
            width={1600}
            height={875}
            className="block aspect-[2.15/1] w-full object-cover object-[center_46%]"
          />
        </picture>
      </div>
      <figcaption className="mt-2">
        <p className="text-sm text-foreground">Example of a panoramic X-ray you can send</p>
        <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
          <a
            href="https://commons.wikimedia.org/wiki/File:Panoramicfilm.JPG"
            className="underline decoration-border underline-offset-2 hover:decoration-foreground"
          >
            Panoramic radiograph: DRosenbach, public domain, via Wikimedia Commons
          </a>
        </p>
      </figcaption>
    </figure>
  );
}

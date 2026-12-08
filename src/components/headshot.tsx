const alt = "Dr. Dan Streitz, DMD";

/** Face-and-shoulders portrait. The 480w file is for the small frame; 800w covers the large one at 2x. */
export function Headshot({ size = "lg" }: { size?: "sm" | "lg" }) {
  const frame = size === "sm" ? "size-[4.5rem]" : "size-52 sm:size-64";
  const sizes = size === "sm" ? "72px" : "(min-width: 640px) 256px, 208px";

  return (
    <div
      className={`relative shrink-0 overflow-hidden rounded-full bg-primary shadow-[0_12px_28px_rgba(22,32,54,0.16)] ring-2 ring-gold/50 ${frame}`}
    >
      <picture>
        <source
          type="image/avif"
          srcSet="/photos/dan-streitz-480.avif 480w, /photos/dan-streitz.avif 800w"
          sizes={sizes}
        />
        <source
          type="image/webp"
          srcSet="/photos/dan-streitz-480.webp 480w, /photos/dan-streitz.webp 800w"
          sizes={sizes}
        />
        <img
          src="/photos/dan-streitz.jpg"
          srcSet="/photos/dan-streitz-480.jpg 480w, /photos/dan-streitz.jpg 800w"
          sizes={sizes}
          alt={alt}
          width={800}
          height={800}
          className="size-full object-cover object-[center_40%]"
          decoding="async"
        />
      </picture>
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full shadow-[inset_0_0_28px_rgba(22,32,54,0.22)]"
      />
    </div>
  );
}

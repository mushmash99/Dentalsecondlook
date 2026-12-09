import Link from "next/link";
import { disclaimer } from "@/config/site";

export function SampleFilm({ className = "" }: { className?: string }) {
  return (
    <figure className={`min-w-0 ${className}`}>
      <picture>
        <source srcSet="/radiographs/panoramic-sample-1600.avif" type="image/avif" />
        <source srcSet="/radiographs/panoramic-sample-1600.webp" type="image/webp" />
        <img
          src="/radiographs/panoramic-sample-1600.jpg"
          alt="Public-domain panoramic dental radiograph used as an illustrative sample. The R mark is the patient's right."
          width={1600}
          height={875}
          className="block h-auto w-full border border-border bg-white"
        />
      </picture>
      <figcaption className="mt-2 text-xs leading-relaxed text-muted-foreground">
        Film: “Panoramicfilm.JPG” by DRosenbach, public domain,{" "}
        <a
          href="https://commons.wikimedia.org/wiki/File:Panoramicfilm.JPG"
          className="underline underline-offset-2"
        >
          Wikimedia Commons
        </a>
        . Not a patient of this service.
      </figcaption>
    </figure>
  );
}

export function SampleCase({ preview = false }: { preview?: boolean }) {
  if (preview) {
    return (
      <div className="grid min-w-0 items-center gap-8 md:grid-cols-12">
        <div className="min-w-0 md:col-span-7">
          <SampleFilm />
        </div>
        <div className="min-w-0 md:col-span-5">
          <p className="text-[0.72rem] font-semibold tracking-[0.2em] text-gold uppercase">
            Sample report, illustrative case
          </p>
          <h2 className="mt-3 text-3xl font-normal tracking-[-0.03em] md:text-4xl">
            What Dr. Dan Streitz would write about this film
          </h2>
          <p className="mt-4 leading-relaxed text-muted-foreground">
            A hypothetical quote of about $9,600 would replace the back-tooth restorations, retreat a root canal, add a
            deep cleaning, and start an implant consult. This film does not show a missing tooth, or a reason by itself
            for all of that work.
          </p>
          <p className="mt-6">
            <Link href="/sample" className="text-sm font-semibold text-primary underline-offset-4 hover:underline">
              Read the sample report
            </Link>
          </p>
        </div>
      </div>
    );
  }

  return (
    <article className="min-w-0 border border-border bg-white px-5 py-8 shadow-[0_12px_32px_rgba(22,32,54,0.06)] md:px-10 md:py-12">
      <p className="text-[0.72rem] font-semibold tracking-[0.2em] text-gold uppercase">
        Sample report, illustrative case
      </p>
      <h1 className="mt-3 font-heading text-4xl font-normal tracking-[-0.03em] md:text-5xl">
        A panoramic film, and a $9,600 quote
      </h1>
      <p className="mt-4 text-sm text-muted-foreground">From Dr. Dan Streitz</p>
      <p className="mt-6 leading-relaxed">
        This is not a real patient. The film is a public-domain panoramic radiograph. The R mark on the lower left of
        the picture is the patient&apos;s right. Imagine they were quoted about $9,600 to replace all four back-tooth
        restorations with new crowns because they are old, retreat the root canal on the lower left first molar, do a
        deep cleaning of all four quadrants, and have an implant consult.
      </p>

      <div className="mt-8">
        <SampleFilm />
      </div>

      <h2 className="mt-10 font-heading text-2xl font-normal tracking-[-0.03em]">Bottom line</h2>
      <p className="mt-3 leading-relaxed">
        I would not approve that plan from this film. The back teeth already have large metal restorations. I do not
        see a missing tooth. A panoramic film cannot show whether an old crown is leaking, or whether a root canal has
        failed.
      </p>

      <h2 className="mt-10 font-heading text-2xl font-normal tracking-[-0.03em]">What the film shows</h2>
      <p className="mt-3 leading-relaxed">
        No third molars are visible in any of the four corners of the mouth.
      </p>
      <ul className="mt-4 list-disc space-y-3 pl-5 leading-relaxed">
        <li>
          Upper right back teeth (left side of the picture): a large metal restoration spans the molar and premolar
          area. It is likely a crown or a bridge. One tooth has a bright vertical density in the root, consistent with
          an older root canal and a post.
        </li>
        <li>
          Upper left back teeth (right side of the picture): a similar large metal restoration spans the molars. One
          root also has a bright vertical density, consistent with a root canal and a post.
        </li>
        <li>
          Lower right back teeth (left side of the picture): large metal restorations span two or three teeth in the
          molar area.
        </li>
        <li>
          Lower left: a metal crown in the first molar area. Root canal filling material is visible in the roots.
        </li>
        <li>Upper and lower front teeth: no large restorations. They look intact on this film.</li>
        <li>
          Bone levels look reasonably even overall. A panoramic film cannot measure gum pockets, and it does not show
          small cavities well.
        </li>
      </ul>

      <h2 className="mt-10 font-heading text-2xl font-normal tracking-[-0.03em]">What I would question</h2>
      <p className="mt-3 leading-relaxed">
        Replacing crowns only because they are old is not a reason, if the edges are sealed and there is no decay and
        no pain. I would ask for bitewing X-rays and close-up films that show the specific problem on each tooth.
      </p>
      <p className="mt-3 leading-relaxed">
        Retreating the root canal on the lower left first molar needs a periapical X-ray that shows infection, or it
        needs symptoms. This panoramic film alone does not justify that retreatment.
      </p>
      <p className="mt-3 leading-relaxed">
        A deep cleaning of all four quadrants needs pocket measurements of 4 mm or more, with bleeding. Ask for the
        perio chart. The film cannot supply those numbers.
      </p>
      <p className="mt-3 leading-relaxed">
        There is no missing tooth on this film to explain an implant consult.
      </p>

      <h2 className="mt-10 font-heading text-2xl font-normal tracking-[-0.03em]">What may be reasonable</h2>
      <p className="mt-3 leading-relaxed">
        If close-up X-rays show decay under a crown, or a broken margin, that specific tooth may need a new crown.
        That is a tooth-by-tooth decision. It is not a reason to replace every back-tooth restoration at once.
      </p>

      <h2 className="mt-10 font-heading text-2xl font-normal tracking-[-0.03em]">Questions to ask your dentist</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
        <li>Which back teeth have decay or a broken edge, and which are being replaced only because they are old?</li>
        <li>Can I see the bitewing or periapical film for each tooth proposed for a new crown?</li>
        <li>What symptom or infection on a close-up X-ray calls for retreating the lower left first molar?</li>
        <li>What are the pocket depths, and which areas bleed, on the perio chart?</li>
        <li>Which tooth is missing, if an implant is being discussed?</li>
      </ul>

      <h2 className="mt-10 font-heading text-2xl font-normal tracking-[-0.03em]">What I would do next</h2>
      <p className="mt-3 leading-relaxed">
        I would get bitewings and a periapical film of the lower left first molar before agreeing to new crowns or a
        root canal retreat. I would read the perio chart before agreeing to a deep cleaning. I would not book an
        implant consult until someone can point to a missing tooth.
      </p>

      <p className="mt-10 font-medium">Dr. Dan Streitz</p>
      <p className="mt-4 border-t border-border pt-6 text-sm leading-relaxed">{disclaimer.opinion}</p>
    </article>
  );
}

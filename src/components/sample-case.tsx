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
            A hypothetical plan priced the four back first molars for crowns, the two lower wisdom teeth for
            extraction, and a deep cleaning, at $8,400. The panoramic film does not support that whole plan.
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
        Panoramic film, written up for a patient
      </h1>
      <p className="mt-4 text-sm text-muted-foreground">From Dr. Dan Streitz</p>
      <p className="mt-6 leading-relaxed">
        This is not a real patient. The film is a public-domain panoramic radiograph. Imagine the person was handed a
        plan for $8,400: crowns on teeth 3, 14, 19, and 30, removal of teeth 17 and 32, and a full-mouth deep cleaning.
        What follows is what I would write from this film alone.
      </p>

      <div className="mt-8">
        <SampleFilm />
      </div>

      <h2 className="mt-10 font-heading text-2xl font-normal tracking-[-0.03em]">Summary</h2>
      <p className="mt-3 leading-relaxed">
        The film shows an adult mouth with most teeth still there. Several back teeth have large bright restorations.
        Both lower wisdom teeth look unerupted or only partly through. I do not see a dark area that, by itself, would
        force crowns on all four first molars. A panoramic film cannot show a crack, new decay under a filling, or how
        the teeth bite.
      </p>

      <h2 className="mt-10 font-heading text-2xl font-normal tracking-[-0.03em]">Findings</h2>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">
        Universal numbers. The R mark is the patient&apos;s right, which is the left side of this picture. Tooth 1 is
        the upper right wisdom tooth.
      </p>
      <ol className="mt-4 list-decimal space-y-4 pl-5 leading-relaxed">
        <li>
          Tooth 1, upper right third molar. It looks present and tipped, not sitting in line with the teeth in front
          of it. I would not take it out from this film alone.
        </li>
        <li>
          Tooth 3, upper right first molar. Large bright restoration. That can be a big metal filling or a crown. I do
          not see a dark shadow under it on this view.
        </li>
        <li>
          Teeth 6 through 11, the upper front. They are present, and they do not show the large bright restorations
          seen on the back teeth.
        </li>
        <li>
          Tooth 14, upper left first molar. Large bright restoration, much like tooth 3.
        </li>
        <li>
          Tooth 16, upper left third molar. I cannot outline it clearly. It may be missing, or it may sit high in the
          bone. I would not plan an extraction from this view.
        </li>
        <li>
          Tooth 17, lower left third molar. It looks unerupted or only partly through, at the back corner of the jaw.
        </li>
        <li>Tooth 19, lower left first molar. Large bright restoration.</li>
        <li>
          Teeth 22 through 27, the lower front. Present, without those large bright restorations.
        </li>
        <li>Tooth 30, lower right first molar. Large bright restoration.</li>
        <li>
          Tooth 32, lower right third molar. It looks unerupted or only partly through, similar to tooth 17.
        </li>
        <li>
          Bone. The height of bone around the back teeth looks mostly even. The back areas sit a little lower, which
          is common. I do not see a large dark hole in the jaw.
        </li>
      </ol>

      <h2 className="mt-10 font-heading text-2xl font-normal tracking-[-0.03em]">
        What looks reasonable in the quoted plan
      </h2>
      <p className="mt-3 leading-relaxed">
        A deep cleaning can be reasonable if the gums bleed or the pocket measurements are deep. This film cannot show
        that. The plan should include those numbers, not only the panoramic film.
      </p>

      <h2 className="mt-10 font-heading text-2xl font-normal tracking-[-0.03em]">What to question</h2>
      <p className="mt-3 leading-relaxed">
        Four crowns. A bright restoration already on a molar is not proof that the tooth needs a crown. Before
        agreeing to crowns on teeth 3, 14, 19, and 30, I would want a bitewing X-ray, a photo, and a note of a crack
        or a broken corner on each tooth.
      </p>
      <p className="mt-3 leading-relaxed">
        Removing both lower wisdom teeth at the same visit. Teeth 17 and 32 look buried or only partly through. That
        appearance is not, by itself, a reason to extract. I would ask whether either tooth hurts, is infected, or is
        damaging the tooth in front of it.
      </p>

      <h2 className="mt-10 font-heading text-2xl font-normal tracking-[-0.03em]">Questions to ask your dentist</h2>
      <ul className="mt-3 list-disc space-y-2 pl-5 leading-relaxed">
        <li>Which of teeth 3, 14, 19, and 30 are already crowns, and which are fillings?</li>
        <li>Is there new decay, a crack, or a broken cusp on each tooth proposed for a crown?</li>
        <li>Are teeth 17 and 32 painful, swollen, or decaying the tooth in front?</li>
        <li>What did the gum measurements show, tooth by tooth?</li>
      </ul>

      <h2 className="mt-10 font-heading text-2xl font-normal tracking-[-0.03em]">What I would do next</h2>
      <p className="mt-3 leading-relaxed">
        I would not accept the $8,400 crown plan from this panoramic film. I would get bitewing X-rays and photos of
        teeth 3, 14, 19, and 30, and decide one tooth at a time. If a lower wisdom tooth hurts or is infected, treat
        that tooth. If it is quiet and fully buried, I would leave it and watch it.
      </p>

      <p className="mt-10 border-t border-border pt-6 text-sm leading-relaxed">{disclaimer.opinion}</p>
    </article>
  );
}

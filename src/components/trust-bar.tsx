import { founder } from "@/config/site";

const items = [
  founder.credentials,
  founder.dentalXp,
  `${founder.yearsExperience} years in practice`,
  "Licensed in Florida and Illinois",
  "Does not sell treatment",
];

export function TrustBar() {
  return (
    <section aria-label="Credentials at a glance" className="border-y border-border bg-white">
      <ul className="mx-auto flex max-w-6xl flex-wrap gap-x-0 px-5">
        {items.map((item) => (
          <li
            key={item}
            className="border-border py-4 pr-6 text-[0.78rem] font-medium tracking-[0.04em] text-foreground uppercase sm:pr-8"
          >
            <span className="mr-6 inline-block h-3 w-px translate-y-px bg-gold align-middle" aria-hidden />
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

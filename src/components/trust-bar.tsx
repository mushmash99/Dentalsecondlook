const items = [
  "DMD · FAGD · FICOI",
  "Dental XP implant fellowship",
  "Licensed in Florida and Illinois",
];

export function TrustBar() {
  return (
    <section aria-label="Credentials at a glance" className="border-y border-border bg-white">
      <ul className="mx-auto grid max-w-6xl grid-cols-1 gap-x-4 gap-y-3 px-5 py-4 sm:grid-cols-3 md:gap-0 md:py-0">
        {items.map((item, index) => (
          <li
            key={item}
            className={`py-1 text-[0.78rem] leading-snug font-medium text-foreground md:px-4 md:py-4 md:text-center ${
              index > 0 ? "md:border-l md:border-border" : ""
            }`}
          >
            {item}
          </li>
        ))}
      </ul>
    </section>
  );
}

type Props = {
  /** "h1" for the page header; section headings stay "h2". */
  as?: "h1" | "h2";
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "left" | "center";
};

export default function SectionHeading({
  as: Heading = "h2",
  eyebrow,
  title,
  subtitle,
  align = "center",
}: Props) {
  return (
    <div
      className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}
    >
      {eyebrow && (
        <span className="inline-block rounded-full bg-forest-50 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.22em] text-forest-700">
          {eyebrow}
        </span>
      )}
      <Heading
        className="mt-4 font-display text-[2rem] sm:text-[2.5rem] lg:text-[3rem] font-medium text-charcoal-900 leading-[1.08]"
        style={{ letterSpacing: "-0.025em" }}
      >
        {title}
      </Heading>
      {subtitle && (
        <p className="mt-4 text-[15.5px] sm:text-[16.5px] text-charcoal-600 leading-[1.65]">
          {subtitle}
        </p>
      )}
    </div>
  );
}

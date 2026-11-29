import type { ReactNode } from "react";

interface Props {
  label?: string;
  /** Pass a string for plain text, or JSX for styled content (e.g. gradient spans). */
  heading: string | ReactNode;
  subheading?: string;
  accent?: "blue" | "teal";
  className?: string;
  /** Set to true when the section background is dark */
  dark?: boolean;
  /** Heading level to render. Defaults to h2; use h1 when this is the page title. */
  as?: "h1" | "h2";
  /** @deprecated — kept for backwards compat; light is always true now */
  light?: boolean;
}

export default function SectionHeading({
  label,
  heading,
  subheading,
  accent = "blue",
  className,
  dark = false,
  as: HeadingTag = "h2",
}: Props) {
  const labelColor = dark ? "text-cra-sky" : accent === "teal" ? "text-cra-teal" : "text-cra-blue-text";
  const headingColor = dark ? "text-[#f0f0f5]" : "text-[#1a1a2e]";
  const subheadingColor = dark ? "text-[#c0c0d0]" : "text-[#3a3a52]";

  return (
    <div className={`text-center ${className ?? ""}`}>
      {label && (
        <p className={`font-body text-xs font-semibold uppercase tracking-[0.18em] ${labelColor} mb-4`}>
          {label}
        </p>
      )}
      <HeadingTag className={`font-serif text-3xl md:text-5xl leading-[1.15] tracking-tight ${headingColor}`}>
        {typeof heading === "string" ? (
          /* Internal-only strings may contain <br/> and <span> for styling.
             All values are hardcoded in our own components — never user input. */
          <span dangerouslySetInnerHTML={{ __html: heading }} />
        ) : (
          heading
        )}
      </HeadingTag>
      {subheading && (
        <p className={`mt-5 text-base md:text-lg leading-relaxed ${subheadingColor} max-w-2xl mx-auto`}>
          {subheading}
        </p>
      )}
    </div>
  );
}

import Link from "next/link";

export default function Accreditations() {
  return (
    <section aria-label="Claim Remedy business information" className="border-y border-cra-border bg-cra-bg py-10">
      <div className="mx-auto grid max-w-7xl gap-6 px-6 md:grid-cols-3">
        <div><h2 className="font-semibold text-cra-text">Eddy D Gomez</h2><p className="mt-2 text-sm text-cra-muted">Florida adjuster license W549958</p><a href="https://licenseesearch.fldfs.com/" target="_blank" rel="noopener noreferrer" className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-cra-blue underline underline-offset-4">Look up a Florida license <span className="sr-only">(opens in a new tab)</span> ↗</a></div>
        <div><h2 className="font-semibold text-cra-text">Claim Remedy Adjusters</h2><p className="mt-2 text-sm text-cra-muted">Florida firm license G084250</p><Link href="/about" className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-cra-blue underline underline-offset-4">Meet your public adjuster →</Link></div>
        <div><h2 className="font-semibold text-cra-text">Based in Miami Lakes</h2><p className="mt-2 text-sm text-cra-muted">7900 Oak Ln, Suite 400<br />Miami Lakes, FL 33016</p><a href="tel:+13057331670" className="mt-2 inline-flex min-h-11 items-center text-sm font-semibold text-cra-blue underline underline-offset-4">Call (305) 733-1670</a></div>
      </div>
    </section>
  );
}

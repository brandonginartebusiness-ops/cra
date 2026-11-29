import Image from "next/image";
import Link from "next/link";

export default function About({ showProfileLink = true }: { showProfileLink?: boolean }) {
  return (
    <section id="about" className="bg-cra-card py-16 lg:py-24">
      <div className="mx-auto max-w-7xl px-6">
        <p className="mb-8 text-xs font-semibold uppercase tracking-widest text-cra-blue">Meet your public adjuster</p>
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,.8fr)_minmax(0,1.2fr)] lg:gap-16">
          <div className="w-full max-w-sm overflow-hidden rounded-2xl border border-cra-border">
            <Image src="/brand_assets/eddy-headshot-enhanced-4k.jpg" alt="Eddy D Gomez, Florida public adjuster at Claim Remedy Adjusters" width={384} height={446} sizes="(max-width: 432px) calc(100vw - 48px), 384px" className="aspect-[6/7] w-full object-cover object-top" />
          </div>
          <div>
            <h2 className="font-serif text-4xl leading-tight text-cra-text">Eddy D Gomez</h2>
            <p className="mt-2 font-semibold text-cra-blue">Florida Public Adjuster · License W549958</p>
            <p className="mt-5 leading-relaxed text-cra-muted">Eddy works with homeowners and commercial property owners through Claim Remedy Adjusters. His role is to help document property damage, prepare the claim, and communicate with the insurer on the policyholder’s behalf.</p>
            <p className="mt-4 leading-relaxed text-cra-muted">From the first review to questions about the insurer’s response, the focus is on clear information and a well-documented claim. The office is based in Miami Lakes and serves property owners across Florida.</p>
            <dl className="mt-6 divide-y divide-cra-border rounded-2xl border border-cra-border px-5">
              <div className="py-4"><dt className="text-xs font-semibold uppercase tracking-wide text-cra-blue">Adjuster license</dt><dd className="mt-1 text-sm text-cra-text">W549958 · Eddy D Gomez</dd></div>
              <div className="py-4"><dt className="text-xs font-semibold uppercase tracking-wide text-cra-blue">Firm license</dt><dd className="mt-1 text-sm text-cra-text">G084250 · Claim Remedy Adjusters</dd></div>
              <div className="py-4"><dt className="text-xs font-semibold uppercase tracking-wide text-cra-blue">Office</dt><dd className="mt-1 text-sm text-cra-text">7900 Oak Ln, Suite 400, Miami Lakes, FL 33016</dd></div>
            </dl>
            <div className="mt-4 flex flex-wrap gap-x-6">
              {showProfileLink && <Link href="/about" className="inline-flex min-h-11 items-center text-sm font-semibold text-cra-blue underline underline-offset-4">How Eddy works with you →</Link>}
              <a href="https://licenseesearch.fldfs.com/" target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center text-sm font-semibold text-cra-blue underline underline-offset-4">Florida license lookup <span className="sr-only">(opens in a new tab)</span> ↗</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import { getLanguageAlternates } from "@/i18n/routes";
import type { Metadata } from "next";
import BreadcrumbSchema from "@/components/seo/BreadcrumbSchema";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: "Privacy Policy for Claim Remedy Adjusters LLC.",
  alternates: { canonical: "https://claimremedyadjusters.com/privacy", languages: getLanguageAlternates("/privacy") },
};

export default function PrivacyPage() {
  const updated = "November 28, 2026";

  return (
    <div className="bg-[#faf8f5] min-h-screen pt-32 pb-24">
      <BreadcrumbSchema
        items={[
          { name: "Home", path: "/" },
          { name: "Privacy Policy", path: "/privacy" },
        ]}
      />
      <div className="max-w-3xl mx-auto px-6">
        <h1 className="font-bebas text-5xl md:text-6xl text-[#1a1a2e] mb-4">
          Privacy Policy
        </h1>
        <p className="text-sm text-[#8888a0] mb-12">Last updated: {updated}</p>

        <div className="flex flex-col gap-10 text-[#5a5a72] leading-relaxed text-sm">

          <section>
            <h2 className="font-bebas text-2xl text-[#1a1a2e] mb-3">1. Who We Are</h2>
            <p>
              Claim Remedy Adjusters LLC (&ldquo;CRA&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo;, or &ldquo;our&rdquo;) is a licensed Florida
              public adjusting firm located at 7900 Oak Ln, Suite 400, Miami Lakes, FL 33016.
              We operate the website <strong className="text-[#1a1a2e]">claimremedyadjusters.com</strong> and
              related services. FL License W549958.
            </p>
            <p className="mt-3">
              For questions about this policy, contact us at{" "}
              <a href="mailto:office@cradjusters.com" className="text-[#2563eb] hover:underline">
                office@cradjusters.com
              </a>{" "}
              or (305) 733-1670.
            </p>
          </section>

          <section>
            <h2 className="font-bebas text-2xl text-[#1a1a2e] mb-3">2. Information We Collect</h2>
            <p>We collect information you provide directly to us, including:</p>
            <ul className="list-disc list-inside mt-3 flex flex-col gap-1.5">
              <li>Name, email address, and phone number (via contact and lead forms)</li>
              <li>Property address and description of damage (claim intake forms)</li>
              <li>Messages you send through our AI chat assistant</li>
              <li>Communications via WhatsApp, phone, or email</li>
            </ul>
            <p className="mt-3">We also collect limited technical data automatically:</p>
            <ul className="list-disc list-inside mt-3 flex flex-col gap-1.5">
              <li>IP address and browser type</li>
              <li>Pages visited and time spent on the site</li>
              <li>Referring URL</li>
              <li>Limited campaign labels, landing-page path, and referring website hostname, as described below</li>
            </ul>
          </section>

          <section>
            <h2 className="font-bebas text-2xl text-[#1a1a2e] mb-3">3. How We Use Your Information</h2>
            <ul className="list-disc list-inside flex flex-col gap-1.5">
              <li>To respond to your claim inquiry and provide our public adjusting services</li>
              <li>To contact you about your insurance claim</li>
              <li>To send follow-up communications you have requested</li>
              <li>To improve our website and services</li>
              <li>To comply with legal obligations</li>
            </ul>
            <p className="mt-3">
              We do <strong className="text-[#1a1a2e]">not</strong> sell your personal information to third parties.
            </p>
          </section>

          <section>
            <h2 className="font-bebas text-2xl text-[#1a1a2e] mb-3">4. AI Chat Assistant</h2>
            <p>
              Our website includes an AI-powered chat assistant for general insurance claim guidance.
              Conversations are processed via the Anthropic API. Messages you submit may be used to
              generate responses but are not stored by CRA beyond your browser session. Do not submit
              sensitive personal or financial information through the chat.
            </p>
          </section>

          <section>
            <h2 className="font-bebas text-2xl text-[#1a1a2e] mb-3">5. Instagram and Social Media</h2>
            <p>
              Our website may display content from our Instagram account via the Instagram Graph API.
              We access only publicly available post data (images, captions, permalinks). We do not
              collect or store data about Instagram users who view our website.
            </p>
          </section>

          <section>
            <h2 className="font-bebas text-2xl text-[#1a1a2e] mb-3">6. Cookies and Tracking Technologies</h2>
            <p>
              We use browser session storage to manage the site loading experience. We may use
              third-party analytics tools (such as Google Analytics) that place cookies to help us
              understand site traffic. You can disable cookies in your browser settings.
            </p>
            <p className="mt-3">
              To understand where inquiries come from, we keep limited campaign labels (such as
              source, medium, and campaign), the landing-page path, and the referring website
              hostname in your browser. The first recorded visit is retained in local storage for
              up to 90 days; a session record in session storage uses a 30-minute attribution window.
              These source details are included with an inquiry you submit so our team can measure
              which channels generate inquiries. This attribution record does not include advertising
              click IDs, URL query strings or fragments, referring-page paths, or contact details
              such as your email address or phone number. You can remove these browser records by
              clearing this site&apos;s stored data in your browser settings.
            </p>
            <p className="mt-3">
              We also use advertising and conversion-measurement tools, including the Meta (Facebook)
              Pixel and the Meta Conversions API, to measure the performance of our ads and to show
              relevant ads on Meta platforms (Facebook and Instagram). These tools may collect
              information such as pages viewed, actions taken on our site, and a hashed identifier
              derived from contact details you submit, which is used solely to match conversions. We
              do not sell this information. You can manage ad personalization in your{" "}
              <a
                href="https://www.facebook.com/settings?tab=ads"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cra-blue underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cra-blue/60"
              >
                Meta ad preferences
              </a>{" "}
              and opt out of interest-based advertising through the{" "}
              <a
                href="https://optout.aboutads.info/"
                target="_blank"
                rel="noopener noreferrer"
                className="text-cra-blue underline focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cra-blue/60"
              >
                Digital Advertising Alliance
              </a>
              .
            </p>
          </section>

          <section>
            <h2 className="font-bebas text-2xl text-[#1a1a2e] mb-3">7. Data Sharing</h2>
            <p>We share your information only with:</p>
            <ul className="list-disc list-inside mt-3 flex flex-col gap-1.5">
              <li>Service providers who assist in operating our website (e.g., Supabase for data storage, Vercel for hosting)</li>
              <li>Law enforcement or regulators when required by law</li>
              <li>Analytics and advertising measurement providers described in Section 6</li>
            </ul>
            <p className="mt-3">We do not sell or rent your data.</p>
          </section>

          <section>
            <h2 className="font-bebas text-2xl text-[#1a1a2e] mb-3">8. Data Security</h2>
            <p>
              We implement reasonable technical and organizational measures to protect your information.
              No method of transmission over the internet is 100% secure, and we cannot guarantee
              absolute security.
            </p>
          </section>

          <section>
            <h2 className="font-bebas text-2xl text-[#1a1a2e] mb-3">9. Your Rights</h2>
            <p>You may contact us to:</p>
            <ul className="list-disc list-inside mt-3 flex flex-col gap-1.5">
              <li>Request access to personal information we hold about you</li>
              <li>Request correction or deletion of your information</li>
              <li>Opt out of marketing communications</li>
            </ul>
            <p className="mt-3">
              Contact:{" "}
              <a href="mailto:office@cradjusters.com" className="text-[#2563eb] hover:underline">
                office@cradjusters.com
              </a>
            </p>
          </section>

          <section>
            <h2 className="font-bebas text-2xl text-[#1a1a2e] mb-3">10. Children&apos;s Privacy</h2>
            <p>
              Our services are not directed to children under 13. We do not knowingly collect
              personal information from children.
            </p>
          </section>

          <section>
            <h2 className="font-bebas text-2xl text-[#1a1a2e] mb-3">11. Changes to This Policy</h2>
            <p>
              We may update this policy from time to time. The &ldquo;Last updated&rdquo; date at the top of
              this page reflects the most recent revision. Continued use of the site after changes
              constitutes acceptance of the updated policy.
            </p>
          </section>

        </div>
      </div>
    </div>
  );
}

import type { Metadata } from "next";
import { pageMetadata } from "@/lib/seo";
import { PageHero } from "@/components/page-hero";
import { company } from "@/lib/data";

export const metadata: Metadata = pageMetadata({
  title: "Privacy Policy | Rain City Sanitation",
  description:
    "How Rain City Sanitation handles the information you share when you text, call or email us about junk removal, roof moss or pressure washing service.",
  path: "/privacy-policy",
});

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Privacy"
        title="Privacy Policy"
        copy="This page explains what information we collect, how we use it, and how to contact us with questions about your data."
        showCtas={false}
      />

      <section className="section-space">
        <div className="container-shell">
          <article className="surface-card space-y-8 p-7 sm:p-10">
            <p className="text-sm text-muted">Last updated: December 23, 2026</p>
            <section>
              <h2 className="text-2xl font-extrabold text-ink">Information we collect</h2>
              <p className="mt-4 text-sm leading-8 text-muted">
                When you use this website, we may collect information you choose to provide, such
                as your name, phone number, email address, ZIP code, requested pickup date, quote
                details, and any information you send to us by text, email, or through the instant
                quote and estimate approval flow.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold text-ink">How we use information</h2>
              <p className="mt-4 text-sm leading-8 text-muted">
                We use submitted information to respond to quote requests, confirm estimates,
                schedule service, communicate with customers, improve the website experience, and
                operate our business. We may also use website and device information for basic
                analytics, security, and fraud prevention.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold text-ink">How information is shared</h2>
              <p className="mt-4 text-sm leading-8 text-muted">
                We do not sell personal information. We may share limited information with service
                providers that help us operate the site and respond to customers, including hosting,
                email delivery, reviews, analytics, and website infrastructure providers. We may
                also disclose information when required by law or when necessary to protect the
                business, customers, or the public.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold text-ink">Google Analytics and cookies</h2>
              <p className="mt-4 text-sm leading-8 text-muted">
                This website uses Google Analytics to count visits and to see which contact buttons
                get tapped (call, text or email). Google Analytics uses cookies to do this. When you
                tap one of those buttons, we only record which button it was, where it is on the
                page, and the page you were on. On the instant quote page, we also record the
                estimated price range shown. We do not send your name, phone number, email address
                or the contents of your messages to Google.
              </p>
              <p className="mt-4 text-sm leading-8 text-muted">
                You can read how Google handles this data in{" "}
                <a className="prose-link" href="https://policies.google.com/privacy">
                  Google&apos;s privacy policy
                </a>
                . To stop Google Analytics from collecting your visits on any website, you can install
                the{" "}
                <a className="prose-link" href="https://tools.google.com/dlpage/gaoptout">
                  Google Analytics opt-out browser add-on
                </a>
                . The site also keeps basic server logs to help keep it secure.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold text-ink">Data security</h2>
              <p className="mt-4 text-sm leading-8 text-muted">
                We use reasonable administrative, technical, and operational safeguards to protect
                submitted information. No website or internet transmission is guaranteed to be fully
                secure, so customers should avoid sending highly sensitive information through web
                forms unless requested directly.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold text-ink">Your choices</h2>
              <p className="mt-4 text-sm leading-8 text-muted">
                You may contact us to ask questions about the information you submitted through this
                website or to request updates to your contact details. If you prefer not to use the
                website forms, you can contact us directly by phone or email instead.
              </p>
            </section>

            <section>
              <h2 className="text-2xl font-extrabold text-ink">Contact us</h2>
              <p className="mt-4 text-sm leading-8 text-muted">
                If you have questions about this Privacy Policy or how information is handled,
                contact {company.name} at {company.email} or {company.phoneDisplay}.
              </p>
            </section>
          </article>
        </div>
      </section>
    </>
  );
}

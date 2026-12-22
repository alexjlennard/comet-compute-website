import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  LegalHero,
  LegalTable,
  PrivacyEmail,
  Prose,
  TextLink,
} from "@/components/Legal";
import {
  LEGAL_ENTITY,
  subprocessorChanges,
  subprocessors,
} from "@/lib/subprocessors";

export const metadata: Metadata = {
  title: "Sub-processors",
  description:
    "Companies that may process personal data for the Comet Cloud GPU and CPU compute services.",
};

const head = [
  "",
  "Sub-processor",
  "Purpose",
  "Access to systems or data",
  "Entity location",
  "Processing location",
  "Privacy documentation",
];

const rowNumber = (i: number) => (
  <span className="mono text-xs text-gold">
    {String(i + 1).padStart(2, "0")}
  </span>
);

const thirdPartyRows: ReactNode[][] = subprocessors.map((s, i) => [
  rowNumber(i),
  <span key="name" className="text-fg">
    {s.name}
  </span>,
  s.purpose,
  s.access,
  s.entityLocation,
  s.processingLocation,
  <TextLink key="privacy" href={s.privacy.href}>
    {s.privacy.label}
  </TextLink>,
]);

const cometRows: ReactNode[][] = [
  [
    rowNumber(0),
    <span key="name" className="text-fg">
      Comet Compute, Inc.
    </span>,
    "Operations, deployment and customer support personnel for the Services",
    <span key="access">
      Physical and remote access to customer clusters for operations and
      maintenance, as limited by our{" "}
      <TextLink href="/privacy">Privacy Statement</TextLink>
    </span>,
    "United States",
    "BOS1, DFW1 and remote",
    <span key="privacy" className="text-fg-faint">
      Not applicable
    </span>,
  ],
];

export default function SubprocessorsPage() {
  return (
    <>
      <Navbar />

      <main>
        <LegalHero
          crumb="Sub-processors"
          title={
            <>
              Sub-<span className="serif-italic text-gold">processors.</span>
            </>
          }
          cta={{ label: "Read the Privacy Statement", href: "/privacy" }}
        />

        {/* Lists */}
        <section className="border-b border-[color:var(--rule)] px-6 py-16 lg:px-10 lg:py-24">
          <div className="mx-auto max-w-[88rem]">
            <div className="grid lg:grid-cols-12">
              <Prose className="lg:col-span-7">
                <p>
                  This page lists the companies that {LEGAL_ENTITY} (“Comet”)
                  engages as sub-processors. It forms part of our{" "}
                  <TextLink href="/privacy">Privacy Statement</TextLink>.
                </p>
                <p>
                  A sub-processor is a company we engage that may process
                  personal data on our behalf, or that can physically or
                  remotely reach systems or media holding Customer Content. We
                  remain responsible to our customers for the work our
                  sub-processors do for us. Suppliers that only deliver
                  equipment are not listed.
                </p>
              </Prose>
            </div>

            <div className="mt-14 flex items-baseline justify-between gap-4 border-b border-[color:var(--rule)] pb-4">
              <h2 className="label">Third-party sub-processors</h2>
              <span className="mono text-xs text-fg-faint">
                {subprocessors.length} companies
              </span>
            </div>
            <LegalTable head={head} rows={thirdPartyRows} wide />

            <div className="mt-14 flex items-baseline justify-between gap-4 border-b border-[color:var(--rule)] pb-4">
              <h2 className="label">Comet entities</h2>
              <span className="mono text-xs text-fg-faint">1 company</span>
            </div>
            <LegalTable head={head} rows={cometRows} wide />

            <p className="mt-8 max-w-3xl text-sm leading-relaxed text-fg-dim">
              People who enter a data center, including customer staff,
              register with the facility operator. The operator collects and
              handles that data, which can include government ID and
              fingerprints, under its own privacy policy.
            </p>
          </div>
        </section>

        {/* Changes and contact */}
        <section className="border-b border-[color:var(--rule)] px-6 py-16 lg:px-10 lg:py-24">
          <div className="mx-auto grid max-w-[88rem] gap-x-16 gap-y-12 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <div className="flex items-baseline gap-4 border-b border-[color:var(--rule)] pb-4">
                <span className="mono text-sm text-gold">01</span>
                <h2 className="label">Changes to this list</h2>
              </div>
              <Prose className="mt-6">
                <p>
                  We give customers at least 45 days’ written notice before we
                  add or replace a sub-processor, with the information they
                  need to assess the change, and we update this page. Customers
                  may object on reasonable data protection grounds as their
                  agreement allows. To receive these notices, email{" "}
                  <PrivacyEmail />.
                </p>
                <LegalTable
                  head={["Date", "Change"]}
                  rows={subprocessorChanges.map((c) => [c.date, c.change])}
                />
              </Prose>
            </div>

            <div className="min-w-0 lg:col-span-5">
              <div className="border border-[color:var(--rule-strong)] bg-ink-raised/40 p-8 lg:p-10">
                <p className="label">Contact</p>
                <p className="mt-5 text-sm leading-relaxed text-fg-dim">
                  Questions about this list can go to <PrivacyEmail />.
                </p>
                <Link
                  href="/privacy"
                  className="group mt-8 flex w-full items-center justify-center gap-2.5 bg-gold px-6 py-3.5 text-sm font-semibold text-[#0a0805] transition-colors hover:bg-gold-bright"
                >
                  Privacy Statement
                  <span className="mono transition-transform group-hover:translate-x-1">
                    →
                  </span>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

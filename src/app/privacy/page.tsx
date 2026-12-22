import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import {
  ArrowList,
  LegalHero,
  LegalTable,
  PrivacyEmail,
  Prose,
  TextLink,
} from "@/components/Legal";
import { LEGAL_ENTITY } from "@/lib/subprocessors";

export const metadata: Metadata = {
  title: "Privacy Statement",
  description:
    "How Comet Cloud handles personal data in customer workloads, the data we collect, and our sub-processors.",
};

interface LegalSection {
  id: string;
  /** Short name shown above the title and in the page index */
  label: string;
  title: string;
  body: ReactNode;
}

const site = (name: string) => <span className="mono text-gold">{name}</span>;

const sections: LegalSection[] = [
  {
    id: "who-we-are",
    label: "Scope",
    title: "Who we are and what this statement covers",
    body: (
      <>
        <p>
          {LEGAL_ENTITY}, a Florida limited liability limited partnership
          (“Comet”, “we”, “us”), provides the Comet Cloud dedicated GPU and CPU
          compute, storage and network services (the “Services”) to business
          customers. Our address is 1680 Michigan Avenue, Suite 800, Miami
          Beach, Florida 33139, United States.
        </p>
        <p>This statement explains:</p>
        <ArrowList
          items={[
            "how we handle personal data contained in the workloads and data that customers run and store on the Services;",
            "the limited personal data we collect ourselves to run customer accounts, support and site access, and through our website at cometcloud.com;",
            <>
              the third parties that may process personal data on our behalf
              (our <TextLink href="/sub-processors">sub-processors</TextLink>),
              and where they do it; and
            </>,
            "the choices and rights you have, and how to use them.",
          ]}
        />
        <p>
          The Services are sold only to businesses. Each customer’s agreement
          with us, including any data processing addendum, governs how we
          process that customer’s data. If this statement and a customer
          agreement conflict, the agreement controls.
        </p>
      </>
    ),
  },
  {
    id: "our-role",
    label: "Roles",
    title: "Our role",
    body: (
      <>
        <p>We play two different roles, depending on whose data it is.</p>
        <LegalTable
          head={["Data", "Examples", "Our role", "Who decides how it is used"]}
          rows={[
            [
              <span key="data">
                <strong>Customer Content</strong>: everything a customer, or a
                customer’s own customers, stores, runs or transmits on the
                Services
              </span>,
              "Datasets, models, inputs and outputs, application data, and any personal data inside them",
              "Processor, or sub-processor where our customer is itself a processor",
              "The customer",
            ],
            [
              <span key="data">
                <strong>Business and account data</strong> we collect to provide
                the Services
              </span>,
              "Names, business email addresses and phone numbers of customer staff; console accounts; support tickets; site-access requests",
              "Controller",
              "Comet",
            ],
          ]}
        />
        <p>
          We process Customer Content only to provide the Services, under the
          customer’s agreement and documented instructions. We do not decide
          what personal data a customer places in its workloads, and we do not
          use Customer Content for our own purposes.
        </p>
        <p>
          If you are an individual whose personal data is held in a customer’s
          workload, please contact that customer. If you contact us instead, we
          will refer your request to the customer and help it respond as its
          agreement with us requires.
        </p>
      </>
    ),
  },
  {
    id: "customer-content",
    label: "Customer Content",
    title: "How we handle Customer Content",
    body: (
      <>
        <p>
          Each cluster at our sites is dedicated to one customer. The customer
          controls the software and data on its nodes and storage.
        </p>
        <h3>No routine access</h3>
        <p>
          Our personnel do not access, read or monitor the content of customer
          workloads or storage in the ordinary course of operating the Services.
          We access Customer Content only to the minimum extent needed, and only
          where:
        </p>
        <ArrowList
          items={[
            "an authorized customer representative requests or approves support, within the scope recorded for that request;",
            "hardware maintenance, repair or replacement requires it under the customer’s instructions;",
            "the law or valid legal process requires it; or",
            "we need to detect, contain or investigate a security incident or abuse of the Services.",
          ]}
        />
        <h3>Maintenance access is announced and logged</h3>
        <p>
          We give the customer advance notice before our personnel use a node’s
          host console, baseboard management controller (BMC) or remote
          keyboard-video-mouse (KVM) session for maintenance. We log that access
          and make the logs available to the customer on request.
        </p>
        <h3>Infrastructure telemetry</h3>
        <p>
          To keep the hardware healthy, we collect operational data from server
          BMCs, network fabric managers and storage systems: temperatures, power
          draw, error counters, link state and device identifiers. This data
          describes our equipment, not the content of workloads. It can include
          host names and IP addresses that the customer assigns.
        </p>
        <h3>No AI training</h3>
        <p>
          We do not use Customer Content, or telemetry tied to an identifiable
          workload, to train, fine-tune or evaluate any artificial intelligence
          or machine learning model, and we do not allow our sub-processors to
          do so.
        </p>
        <h3>Government and legal requests</h3>
        <p>
          Unless the law prohibits it, we tell the affected customer promptly
          when we receive a binding request for its data. We disclose only the
          minimum the request legally requires.
        </p>
      </>
    ),
  },
  {
    id: "hosting",
    label: "Locations",
    title: "Where we host",
    body: (
      <>
        <p>
          All Customer Content is processed and stored in the United States, at
          the site that hosts the customer’s cluster.
        </p>
        <LegalTable
          head={["Location", "Operator", "Address", "What is there"]}
          rows={[
            [
              site("BOS1"),
              "Csquare, Inc.",
              "580 Winter Street, Waltham, Massachusetts 02451",
              "Dedicated customer GPU and CPU clusters, storage and network equipment",
            ],
            [
              site("DFW1"),
              "Csquare, Inc.",
              "14901 FAA Boulevard, Fort Worth, Texas 76155",
              "Dedicated customer GPU and CPU clusters, storage and network equipment",
            ],
            [
              site("AWS US East (Ohio)"),
              "Amazon Web Services, Inc.",
              "United States",
              "Customer console, infrastructure monitoring, audit logs and support ticketing. No Customer Content.",
            ],
          ]}
        />
        <p>
          We do not move or copy Customer Content out of the site that hosts the
          customer’s cluster, including for backup, support or maintenance,
          without the customer’s written consent. The customer console’s static
          web files are delivered through the AWS CloudFront content delivery
          network, which serves them from locations worldwide.
        </p>
      </>
    ),
  },
  {
    id: "data-we-collect",
    label: "Data we collect",
    title: "Personal data we collect as controller",
    body: (
      <>
        <p>
          We collect the following personal data for our own business purposes.
          We collect only what we need for each purpose.
        </p>
        <LegalTable
          head={["Source", "Personal data", "Why we use it"]}
          rows={[
            [
              <strong key="source">Customer console</strong>,
              "Name, business email address, sign-in and multi-factor authentication records, IP address and activity logs",
              "To give customer staff access to their clusters, keep the console secure and keep an audit trail",
            ],
            [
              <strong key="source">Support and account management</strong>,
              "Names, business email addresses and phone numbers of customer staff, and the content of support requests and correspondence",
              "To provide support, run the customer relationship, invoice and meet our contractual obligations",
            ],
            [
              <strong key="source">Site access</strong>,
              "Names and contact details of people we register for access to our data center cages",
              "To arrange access with the facility operator. The operator collects any ID or biometric data itself, under its own privacy policy",
            ],
            [
              <strong key="source">Website contact form</strong>,
              "Name, company, work email address, hardware interest and your message",
              "To answer your request. The form is delivered to our inbox by email",
            ],
            [
              <strong key="source">Job applications</strong>,
              "What you send to careers@cometcloud.com, such as your resume and contact details",
              "To consider your application",
            ],
            [
              <strong key="source">Website visits</strong>,
              "Device and browser details, IP address, referring page and pages viewed, collected by the hosting provider and by the visitor identification service described below",
              "To run and secure the website and to understand which businesses visit it",
            ],
          ]}
        />
        <h3>Website visitor identification</h3>
        <p>
          We use a service called RB2B to understand who visits our website. It
          uses cookies and similar technologies to record visits, and may match
          a visit to an identifiable person or business, including business
          contact details. RB2B handles that data under its own{" "}
          <TextLink href="https://www.rb2b.com/privacy-policy">
            privacy policy
          </TextLink>
          , and may share visitor data with advertising and data partners. You
          can remove yourself from RB2B’s database using its{" "}
          <TextLink href="https://app.retention.com/optout">
            opt-out form
          </TextLink>
          .
        </p>
        <p>
          We do not sell Customer Content or the personal data in it, and we do
          not use console, support or site-access data for advertising.
        </p>
      </>
    ),
  },
  {
    id: "sharing",
    label: "Sharing",
    title: "How we share personal data",
    body: (
      <>
        <p>We share personal data only as follows:</p>
        <ArrowList
          items={[
            <>
              with our{" "}
              <TextLink href="/sub-processors">sub-processors</TextLink>, to
              provide the Services;
            </>,
            "with the facility operator at each site, to arrange physical access;",
            "with the service providers that host our website, deliver its email and identify its visitors: Vercel, Inc., Resend and RB2B;",
            "with authorities or other parties where the law or valid legal process requires it, or to protect the security of the Services, our customers or others; and",
            "with a buyer or successor if Comet is involved in a merger, acquisition or sale of assets, under the same protections.",
          ]}
        />
      </>
    ),
  },
  {
    id: "transfers",
    label: "Transfers",
    title: "International transfers",
    body: (
      <>
        <p>
          Customer Content stays in the United States, at the site that hosts
          the customer’s cluster.
        </p>
        <p>
          Some business data is processed outside the United States by our
          providers: Google Workspace runs in Google data centers worldwide, and
          Tailscale processes staff device data in the United States and the
          European Economic Area.
        </p>
        <p>
          Customers and their staff located outside the United States, including
          in the European Economic Area, the United Kingdom, Switzerland and the
          Republic of Korea, transfer data to us in the United States. Where the
          law requires a transfer mechanism, the customer’s agreement with us
          provides it, for example the European Commission’s Standard
          Contractual Clauses.
        </p>
      </>
    ),
  },
  {
    id: "your-rights",
    label: "Your rights",
    title: "Your choices and rights",
    body: (
      <>
        <p>Depending on where you live, you may have the right to:</p>
        <ArrowList
          items={[
            "know what personal data we hold about you and receive a copy;",
            "correct inaccurate personal data;",
            "delete personal data;",
            "object to or restrict certain processing, and opt out of targeted advertising; and",
            "appeal our decision on your request.",
          ]}
        />
        <p>
          To make a request about personal data we hold as controller, email{" "}
          <PrivacyEmail />. We will verify your identity before acting, respond
          within the time the law requires, and not treat you differently for
          using your rights. An authorized agent may make a request on your
          behalf with your written permission.
        </p>
        <p>
          For personal data inside a customer’s workload, contact that customer:
          it decides how that data is used, and we help it respond.
        </p>
        <p>
          You can block or delete cookies in your browser settings. Doing so
          does not affect your use of the customer console.
        </p>
      </>
    ),
  },
  {
    id: "sub-processors",
    label: "Sub-processors",
    title: "Who processes data for us",
    body: (
      <>
        <p>
          We use a limited number of sub-processors to run our facilities,
          maintain hardware, and operate our customer console and support tools.
          Our <TextLink href="/sub-processors">Sub-processors page</TextLink>{" "}
          lists each one with its purpose, its access to systems or data, and
          where it is located.
        </p>
        <p>
          We give customers at least 45 days’ written notice before we add or
          replace a sub-processor, and we update that page. We remain
          responsible to our customers for the work our sub-processors do for
          us.
        </p>
      </>
    ),
  },
  {
    id: "security",
    label: "Security",
    title: "Security, incidents, retention and deletion",
    body: (
      <>
        <h3>Compliance program</h3>
        <p>
          We build our security program on the SOC 2 and ISO 27001 control
          frameworks. Customers can email <PrivacyEmail /> for our current audit
          status and available documentation, which we share under
          confidentiality.
        </p>
        <h3>Access controls</h3>
        <p>
          Customer console accounts are by invitation only and require
          multi-factor authentication. Comet staff sign in through our company
          identity provider. The console can also accept a customer’s own SAML
          single sign-on. Each customer sees only its own clusters.
        </p>
        <h3>Audit logs</h3>
        <p>
          Console access, sign-in and administrative events are written to
          storage that locks each record against change or deletion for 400 days.
          Administrative activity in our AWS account is recorded with log-file
          integrity validation and kept for 365 days.
        </p>
        <h3>Physical security</h3>
        <p>
          Our cages are access-controlled by the facility operator, including
          biometric readers at cage entry, and entry is logged.
        </p>
        <h3>Security incidents</h3>
        <p>
          If we become aware of a security incident affecting Customer Content,
          we notify the affected customer without undue delay and within the
          time set in its agreement. We then share what we learn and work with
          the customer to contain and remediate it.
        </p>
        <h3>Retention and deletion of Customer Content</h3>
        <p>
          We keep Customer Content for the term of the customer’s agreement. At
          the end of the term, or earlier on request, we return or delete it as
          the agreement provides and confirm completion in writing.
        </p>
        <h3>Storage media</h3>
        <p>
          Before any drive or other storage media that held Customer Content
          leaves our custody, including for warranty return, we sanitize it to
          at least the Purge level of NIST Special Publication 800-88 or
          physically destroy it, and we keep a chain-of-custody record.
        </p>
        <h3>Business and account data</h3>
        <p>
          We keep the data we hold as controller for as long as the customer
          relationship needs it and the law requires, then delete it. Console
          audit records are kept for 400 days.
        </p>
      </>
    ),
  },
  {
    id: "children",
    label: "Children",
    title: "Children",
    body: (
      <p>
        The Services and our website are for businesses and are not directed to
        children. We do not knowingly collect personal data from anyone under
        16.
      </p>
    ),
  },
  {
    id: "contact",
    label: "Contact",
    title: "Changes and contact",
    body: (
      <>
        <p>
          We post any change to this statement on this page and update the
          effective date. Changes to our sub-processors are announced on the{" "}
          <TextLink href="/sub-processors">Sub-processors page</TextLink>.
        </p>
        <p>
          Questions about this statement, or requests about personal data we
          hold as controller, can go to <PrivacyEmail />, or by mail to{" "}
          {LEGAL_ENTITY}, Attn: Privacy, 1680 Michigan Avenue, Suite 800, Miami
          Beach, Florida 33139, United States.
        </p>
      </>
    ),
  },
];

const glance: { term: string; detail: ReactNode }[] = [
  { term: "Provider", detail: LEGAL_ENTITY },
  {
    term: "Address",
    detail: "1680 Michigan Avenue, Suite 800, Miami Beach, Florida 33139",
  },
  {
    term: "Sites",
    detail: (
      <>
        BOS1, Waltham, Massachusetts
        <br />
        DFW1, Fort Worth, Texas
      </>
    ),
  },
  { term: "Privacy contact", detail: <PrivacyEmail /> },
  {
    term: "Compliance program",
    detail: "SOC 2 and ISO 27001 control frameworks",
  },
];

const sectionNumber = (i: number) => String(i + 1).padStart(2, "0");

export default function PrivacyPage() {
  return (
    <>
      <Navbar />

      <main>
        <LegalHero
          crumb="Privacy"
          title={
            <>
              Privacy <span className="serif-italic text-gold">statement.</span>
            </>
          }
          cta={{ label: "View sub-processors", href: "/sub-processors" }}
        />

        <section className="border-b border-[color:var(--rule)] px-6 py-16 lg:px-10 lg:py-24">
          <div className="mx-auto grid max-w-[88rem] gap-x-16 gap-y-12 lg:grid-cols-12">
            {/* Statement */}
            <div className="min-w-0 lg:col-span-8">
              {sections.map((s, i) => (
                <section
                  key={s.id}
                  id={s.id}
                  className="scroll-mt-28 pt-14 first:pt-0"
                >
                  <div className="flex items-baseline gap-4 border-b border-[color:var(--rule)] pb-4">
                    <span className="mono text-sm text-gold">
                      {sectionNumber(i)}
                    </span>
                    <span className="label">{s.label}</span>
                  </div>
                  <h2 className="serif mt-6 text-3xl leading-tight text-fg sm:text-4xl">
                    {s.title}
                  </h2>
                  <Prose className="mt-6">{s.body}</Prose>
                </section>
              ))}
            </div>

            {/* Index and summary */}
            <aside className="min-w-0 lg:col-span-4">
              <div className="space-y-8 lg:sticky lg:top-28">
                <nav
                  aria-label="On this page"
                  className="border border-[color:var(--rule-strong)] bg-ink-raised/40 p-8"
                >
                  <p className="label">On this page</p>
                  <ol className="mt-5">
                    {sections.map((s, i) => (
                      <li key={s.id}>
                        <a
                          href={`#${s.id}`}
                          className="flex items-baseline gap-3 py-1.5 text-sm text-fg-dim transition-colors hover:text-fg"
                        >
                          <span className="mono text-xs text-gold/70">
                            {sectionNumber(i)}
                          </span>
                          {s.label}
                        </a>
                      </li>
                    ))}
                  </ol>
                </nav>

                <div className="border border-[color:var(--rule-strong)] bg-ink-raised/40 p-8">
                  <p className="label">At a glance</p>
                  <dl className="mt-6 space-y-5">
                    {glance.map((g) => (
                      <div
                        key={g.term}
                        className="border-b border-[color:var(--rule)] pb-4"
                      >
                        <dt className="mono text-xs uppercase tracking-[0.12em] text-fg-faint">
                          {g.term}
                        </dt>
                        <dd className="mt-1.5 text-sm leading-relaxed text-fg">
                          {g.detail}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <Link
                    href="/sub-processors"
                    className="group mt-8 flex w-full items-center justify-center gap-2.5 bg-gold px-6 py-3.5 text-sm font-semibold text-[#0a0805] transition-colors hover:bg-gold-bright"
                  >
                    Sub-processors
                    <span className="mono transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </Link>
                </div>
              </div>
            </aside>
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

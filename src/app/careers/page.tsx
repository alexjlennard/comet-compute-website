import type { Metadata } from "next";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { roles, CAREERS_EMAIL } from "@/lib/careers";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Help build dedicated GPU infrastructure for the teams training and serving frontier AI. Open roles across deployment, field engineering, and cluster operations.",
};

const principles = [
  {
    title: "The machine is the product",
    body: "We don't resell someone else's cloud. We buy the silicon, rack it, and stand behind it. Everyone here is close to the hardware, whatever their job title says.",
  },
  {
    title: "Small team, real scope",
    body: "A handful of engineers run infrastructure that most companies would staff with hundreds. You'll own systems end to end, and your name will be on the runbook.",
  },
  {
    title: "Say the number, hit the date",
    body: "We quote fixed prices and written commissioning dates. That culture of blunt commitments applies internally too. No procurement theater, no status theater.",
  },
];

const benefits = [
  "Competitive salary and meaningful equity",
  "Full medical, dental, and vision coverage",
  "Remote-first, with paid travel to datacenter sites",
  "Hardware budget for your home setup",
  "401(k) with company match",
  "Flexible time off that people actually take",
];

export default function CareersPage() {
  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="relative border-b border-[color:var(--rule)] px-6 pb-20 pt-40 lg:px-10">
        <div className="mx-auto max-w-[88rem]">
          <span className="label text-gold">Careers</span>
          <h1 className="serif mt-8 max-w-4xl text-[3rem] leading-[0.95] sm:text-7xl">
            Build the machine
            <br />
            behind the <span className="serif-italic text-gold">models.</span>
          </h1>
          <p className="measure mt-8 text-lg leading-relaxed text-fg-dim">
            Every frontier model runs on hardware somebody racked, cabled, and
            keeps healthy at 3&nbsp;a.m. That somebody is us. Join a small team
            building dedicated GPU infrastructure the blunt way: own the
            silicon, commit to dates, answer the phone.
          </p>
          <Link
            href="#open-roles"
            className="group mt-10 inline-flex items-center gap-2.5 bg-gold px-7 py-4 text-sm font-semibold tracking-tight text-[#0a0805] transition-colors hover:bg-gold-bright"
          >
            See open roles
            <span className="mono transition-transform group-hover:translate-y-0.5">
              ↓
            </span>
          </Link>
        </div>
      </section>

      {/* How we work */}
      <section className="border-b border-[color:var(--rule)] px-6 py-16 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-[88rem]">
          <div className="flex items-baseline gap-4 border-b border-[color:var(--rule)] pb-4">
            <span className="label">How we work</span>
          </div>
          <div className="mt-10 grid gap-px border border-[color:var(--rule)] bg-[color:var(--rule)] md:grid-cols-3">
            {principles.map((p, i) => (
              <Reveal key={p.title} delay={i * 80} className="h-full">
                <div className="flex h-full flex-col bg-ink p-8">
                  <span className="mono text-xs text-gold">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <h3 className="serif mt-4 text-2xl text-fg">{p.title}</h3>
                  <p className="mt-4 text-sm leading-relaxed text-fg-dim">
                    {p.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Open roles */}
      <section
        id="open-roles"
        className="border-b border-[color:var(--rule)] px-6 py-16 lg:px-10 lg:py-24"
      >
        <div className="mx-auto max-w-[88rem]">
          <div className="flex items-baseline justify-between gap-4 border-b border-[color:var(--rule)] pb-4">
            <span className="label">Open roles</span>
            <span className="mono text-xs text-fg-faint">
              {roles.length} positions
            </span>
          </div>

          <ul>
            {roles.map((role, i) => (
              <Reveal key={role.slug} as="li" delay={(i % 3) * 60}>
                <Link
                  href={`/careers/${role.slug}`}
                  className="group grid gap-4 border-b border-[color:var(--rule)] py-8 transition-colors hover:bg-ink-raised/50 sm:grid-cols-12 sm:items-baseline sm:gap-6 sm:px-4"
                >
                  <span className="mono text-xs text-gold sm:col-span-1">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div className="sm:col-span-6">
                    <h3 className="serif text-2xl text-fg transition-colors group-hover:text-gold-bright">
                      {role.title}
                    </h3>
                    <p className="mt-2 max-w-xl text-sm leading-relaxed text-fg-dim">
                      {role.listDescription}
                    </p>
                  </div>
                  <div className="sm:col-span-4">
                    <p className="mono text-xs uppercase tracking-[0.12em] text-fg-dim">
                      {role.area}
                    </p>
                    <p className="mono mt-1 text-xs text-fg-faint">
                      {role.location} · {role.arrangement}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-2 text-sm text-gold sm:col-span-1 sm:justify-self-end">
                    View role
                    <span className="mono transition-transform group-hover:translate-x-1">
                      →
                    </span>
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>

          <p className="mt-10 text-sm leading-relaxed text-fg-dim">
            Nothing that fits? We hire ahead of openings for exceptional people.
            Write to{" "}
            <a
              href={`mailto:${CAREERS_EMAIL}`}
              className="link-grow text-gold transition-colors hover:text-gold-bright"
            >
              {CAREERS_EMAIL}
            </a>{" "}
            and tell us what you&apos;d own.
          </p>
        </div>
      </section>

      {/* Benefits */}
      <section className="border-b border-[color:var(--rule)] px-6 py-16 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-[88rem]">
          <div className="grid gap-x-16 gap-y-10 lg:grid-cols-2">
            <Reveal>
              <div className="flex items-baseline gap-4 border-b border-[color:var(--rule)] pb-4">
                <span className="label">Benefits</span>
              </div>
              <h2 className="serif mt-10 text-4xl leading-[0.98] sm:text-5xl">
                We look after the people
                <br />
                who look after the{" "}
                <span className="serif-italic text-gold">machines.</span>
              </h2>
            </Reveal>
            <Reveal delay={100}>
              <ul className="space-y-3 border-t border-[color:var(--rule)] pt-6 lg:border-t-0 lg:pt-2">
                {benefits.map((item) => (
                  <li
                    key={item}
                    className="flex items-baseline gap-3 border-b border-[color:var(--rule)] pb-3 text-sm text-fg-dim"
                  >
                    <span className="mono text-gold">→</span>
                    {item}
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import Reveal from "@/components/Reveal";
import { roles, getRole, applyHref, CAREERS_EMAIL } from "@/lib/careers";

export function generateStaticParams() {
  return roles.map((r) => ({ slug: r.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const role = getRole(slug);
  if (!role) return { title: "Role not found" };
  return {
    title: `${role.title} (${role.location})`,
    description: role.seo,
  };
}

export default async function RolePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const role = getRole(slug);
  if (!role) notFound();

  const others = roles.filter((r) => r.slug !== role.slug);

  return (
    <>
      <Navbar />

      {/* Hero */}
      <section className="relative border-b border-[color:var(--rule)] px-6 pb-20 pt-40 lg:px-10">
        <div className="mx-auto max-w-[88rem]">
          <nav className="mb-6 flex items-center gap-2 text-sm text-fg-faint">
            <Link href="/careers" className="link-grow transition-colors hover:text-fg">
              Careers
            </Link>
            <span className="mono">/</span>
            <span className="text-fg-dim">Open roles</span>
          </nav>
          <span className="label text-gold">{role.area}</span>
          <h1 className="serif mt-6 max-w-4xl text-balance text-[2.75rem] leading-[0.95] sm:text-6xl">
            {role.title}
          </h1>
          <p className="mono mt-6 text-xs uppercase tracking-[0.12em] text-fg-dim">
            {role.location} · {role.arrangement} · Full-time
          </p>
          <a
            href={applyHref(role)}
            className="group mt-10 inline-flex items-center gap-2.5 bg-gold px-7 py-3.5 text-sm font-semibold text-[#0a0805] transition-colors hover:bg-gold-bright"
          >
            Apply now
            <span className="mono transition-transform group-hover:translate-x-1">→</span>
          </a>
        </div>
      </section>

      {/* Posting */}
      <section className="border-b border-[color:var(--rule)] px-6 py-16 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-[88rem]">
          <div className="grid gap-x-16 gap-y-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <Reveal>
                <p className="serif text-2xl leading-snug text-fg sm:text-3xl">
                  {role.hook}
                </p>
                <p className="mt-6 text-base leading-relaxed text-fg-dim">
                  {role.intro}
                </p>
              </Reveal>

              <Reveal delay={80}>
                <div className="mt-14 flex items-baseline gap-4 border-b border-[color:var(--rule)] pb-4">
                  <span className="label">This role is for you if</span>
                </div>
                <ul className="mt-6 space-y-4">
                  {role.forYou.map((item) => (
                    <li
                      key={item}
                      className="flex items-baseline gap-3 text-sm leading-relaxed text-fg-dim"
                    >
                      <span className="mono text-gold">→</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>

              <Reveal delay={120}>
                <div className="mt-14 flex items-baseline gap-4 border-b border-[color:var(--rule)] pb-4">
                  <span className="label">What we promise you</span>
                </div>
                <ul className="mt-6 space-y-4">
                  {role.promise.map((item) => (
                    <li
                      key={item}
                      className="flex items-baseline gap-3 text-sm leading-relaxed text-fg-dim"
                    >
                      <span className="mono text-gold">→</span>
                      {item}
                    </li>
                  ))}
                </ul>
              </Reveal>
            </div>

            {/* Facts rail */}
            <div className="lg:col-span-5">
              <Reveal delay={100}>
                <div className="border border-[color:var(--rule-strong)] bg-ink-raised/40 p-8 lg:p-10">
                  <p className="label">At a glance</p>
                  <dl className="mt-6 space-y-5">
                    {[
                      { k: "Team", v: role.area },
                      { k: "Location", v: role.location },
                      { k: "Arrangement", v: role.arrangement },
                    ].map((row) => (
                      <div
                        key={row.k}
                        className="border-b border-[color:var(--rule)] pb-4"
                      >
                        <dt className="mono text-xs uppercase tracking-[0.12em] text-fg-faint">
                          {row.k}
                        </dt>
                        <dd className="mt-1.5 text-sm leading-relaxed text-fg">
                          {row.v}
                        </dd>
                      </div>
                    ))}
                  </dl>
                  <a
                    href={applyHref(role)}
                    className="group mt-8 flex w-full items-center justify-center gap-2.5 bg-gold px-6 py-3.5 text-sm font-semibold text-[#0a0805] transition-colors hover:bg-gold-bright"
                  >
                    Apply now
                    <span className="mono transition-transform group-hover:translate-x-1">→</span>
                  </a>
                  <p className="mono mt-4 text-center text-xs text-fg-faint">
                    Or write to {CAREERS_EMAIL}
                  </p>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* Other roles */}
      <section className="px-6 py-16 lg:px-10 lg:py-24">
        <div className="mx-auto max-w-[88rem]">
          <h2 className="serif text-3xl">Other open roles</h2>
          <div className="mt-10 grid gap-px border border-[color:var(--rule)] bg-[color:var(--rule)] md:grid-cols-2 lg:grid-cols-3">
            {others.map((r) => (
              <Link
                key={r.slug}
                href={`/careers/${r.slug}`}
                className="group flex h-full flex-col bg-ink p-8 transition-colors hover:bg-ink-raised"
              >
                <span className="label text-gold">{r.area}</span>
                <h3 className="serif mt-3 text-2xl text-fg transition-colors group-hover:text-gold-bright">
                  {r.title}
                </h3>
                <p className="mt-2 flex-1 text-sm leading-snug text-fg-dim">
                  {r.listDescription}
                </p>
                <p className="mono mt-4 text-xs text-fg-faint">
                  {r.location} · {r.arrangement}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <Footer />
    </>
  );
}

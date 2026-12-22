import type { ReactNode } from "react";
import Link from "next/link";
import {
  LEGAL_EFFECTIVE_DATE,
  LEGAL_ENTITY,
  PRIVACY_EMAIL,
} from "@/lib/subprocessors";
import styles from "./legal.module.css";

const linkClass =
  "link-grow text-gold transition-colors hover:text-gold-bright";

/** Inline link. External links open in a new tab. */
export function TextLink({
  href,
  children,
}: {
  href: string;
  children: ReactNode;
}) {
  if (href.startsWith("/")) {
    return (
      <Link href={href} className={linkClass}>
        {children}
      </Link>
    );
  }
  return (
    <a href={href} target="_blank" rel="noopener" className={linkClass}>
      {children}
    </a>
  );
}

export function PrivacyEmail() {
  return (
    <a href={`mailto:${PRIVACY_EMAIL}`} className={linkClass}>
      {PRIVACY_EMAIL}
    </a>
  );
}

export function LegalHero({
  crumb,
  title,
  cta,
}: {
  crumb: string;
  title: ReactNode;
  cta: { label: string; href: string };
}) {
  return (
    <section className="relative border-b border-[color:var(--rule)] px-6 pb-20 pt-40 lg:px-10">
      <div className="mx-auto max-w-[88rem]">
        <nav
          aria-label="Breadcrumb"
          className="mb-6 flex items-center gap-2 text-sm text-fg-faint"
        >
          <span>Legal</span>
          <span className="mono">/</span>
          <span className="text-fg-dim">{crumb}</span>
        </nav>
        <span className="label text-gold">Legal</span>
        <h1 className="serif mt-6 max-w-4xl text-balance text-[2.75rem] leading-[0.95] sm:text-7xl">
          {title}
        </h1>
        <p className="mono mt-6 text-xs uppercase tracking-[0.12em] text-fg-dim">
          Effective {LEGAL_EFFECTIVE_DATE}
          <span className="hidden sm:inline"> · </span>
          <span className="block whitespace-nowrap sm:inline">
            {LEGAL_ENTITY}
          </span>
        </p>
        <Link
          href={cta.href}
          className="group mt-10 inline-flex items-center gap-2.5 border border-[color:var(--rule-strong)] px-7 py-3.5 text-sm text-fg transition-colors hover:border-gold hover:text-gold-bright"
        >
          {cta.label}
          <span className="mono transition-transform group-hover:translate-x-1">
            →
          </span>
        </Link>
      </div>
    </section>
  );
}

export function Prose({
  children,
  className = "",
}: {
  children: ReactNode;
  className?: string;
}) {
  return <div className={`${styles.prose} ${className}`}>{children}</div>;
}

export function ArrowList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="mt-5 space-y-3">
      {items.map((item, i) => (
        <li key={i} className="flex items-baseline gap-3">
          <span className="mono text-gold">→</span>
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export function LegalTable({
  head,
  rows,
  wide = false,
}: {
  head: string[];
  rows: ReactNode[][];
  wide?: boolean;
}) {
  return (
    <div className={styles.tableWrap}>
      <table className={`${styles.table} ${wide ? styles.wide : ""}`}>
        <thead>
          <tr>
            {head.map((h) => (
              <th key={h} scope="col">
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, r) => (
            <tr key={r}>
              {row.map((cell, c) => (
                <td key={head[c]} data-label={head[c]}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

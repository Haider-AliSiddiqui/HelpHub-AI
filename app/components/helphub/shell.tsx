"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

type NavItem = {
  href: string;
  label: string;
};

export function HelpHubShell({
  navItems,
  actions,
  children,
  siteShell = false,
}: {
  navItems: NavItem[];
  actions?: React.ReactNode;
  children: React.ReactNode;
  siteShell?: boolean;
}) {
  const pathname = usePathname();

  return (
    <div className={siteShell ? "site-shell" : undefined}>
      <header className="topbar">
        <div className="container nav">
          <Link className="brand" href="/">
            <span className="brand-badge">H</span>
            <span>HelpHub AI</span>
          </Link>
          <nav className="nav-links">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className={pathname === item.href ? "active" : undefined}
              >
                {item.label}
              </Link>
            ))}
          </nav>
          {actions ? <div className="nav-actions">{actions}</div> : null}
        </div>
      </header>
      {children}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: React.ReactNode;
  description: string;
}) {
  return (
    <section className="page-hero">
      <div className="panel">
        <p className="eyebrow">{eyebrow}</p>
        <h1 style={{ fontSize: "clamp(2.2rem, 4vw, 4rem)" }}>{title}</h1>
        <p>{description}</p>
      </div>
    </section>
  );
}

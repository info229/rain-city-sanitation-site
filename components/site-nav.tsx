"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { navLinks, serviceLinks } from "@/lib/data";

// Top-level links shown next to the Services group (Business Services lives inside the group).
const primaryLinks = navLinks.filter((link) => link.href !== "/business-services");

export function SiteNav() {
  const pathname = usePathname();
  const servicesRef = useRef<HTMLDetailsElement>(null);
  const mobileRef = useRef<HTMLDetailsElement>(null);

  // Close any open menu after navigating to a new page.
  useEffect(() => {
    servicesRef.current?.removeAttribute("open");
    mobileRef.current?.removeAttribute("open");
  }, [pathname]);

  return (
    <>
      <nav className="hidden items-center gap-6 lg:flex" aria-label="Main navigation">
        <Link href="/" className="text-sm font-semibold text-muted hover:text-brand-dark">
          Home
        </Link>
        <details ref={servicesRef} className="group relative">
          <summary className="flex cursor-pointer list-none items-center gap-1 text-sm font-semibold text-muted hover:text-brand-dark [&::-webkit-details-marker]:hidden">
            Services
            <span aria-hidden="true" className="text-xs transition group-open:rotate-180">
              &#9662;
            </span>
          </summary>
          <ul className="absolute left-1/2 top-full z-50 mt-3 w-60 -translate-x-1/2 space-y-1 rounded-2xl border border-line bg-white p-2 shadow-lift">
            {serviceLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block rounded-xl px-4 py-2.5 text-sm font-semibold text-ink hover:bg-brand-soft hover:text-brand-dark"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </details>
        {primaryLinks
          .filter((link) => link.href !== "/")
          .map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm font-semibold text-muted hover:text-brand-dark"
            >
              {link.label}
            </Link>
          ))}
      </nav>

      <details ref={mobileRef} className="relative lg:hidden">
        <summary className="cursor-pointer list-none rounded-full border border-line bg-white px-4 py-2 text-sm font-bold text-brand-dark shadow-sm [&::-webkit-details-marker]:hidden">
          Menu
        </summary>
        <div className="absolute right-0 top-full z-50 mt-3 w-72 rounded-2xl border border-line bg-white p-4 shadow-lift">
          <p className="px-2 text-xs font-bold uppercase tracking-[0.16em] text-muted">Services</p>
          <ul className="mt-2 space-y-1">
            {serviceLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block rounded-xl px-2 py-2 text-sm font-semibold text-ink hover:bg-brand-soft"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
          <p className="mt-4 px-2 text-xs font-bold uppercase tracking-[0.16em] text-muted">More</p>
          <ul className="mt-2 space-y-1">
            {primaryLinks.map((link) => (
              <li key={link.href}>
                <Link
                  href={link.href}
                  className="block rounded-xl px-2 py-2 text-sm font-semibold text-ink hover:bg-brand-soft"
                >
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </details>
    </>
  );
}

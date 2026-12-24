"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";
import { MenuIcon } from "@/components/icons";
import { navLinks, serviceLinks } from "@/lib/data";

// Short labels for the desktop bar; the mobile menu and footer list everything.
const primaryLinks = [
  { href: "/instant-quote", label: "Instant quote" },
  { href: "/what-we-take", label: "What we take" },
  { href: "/areas-we-serve", label: "Areas" },
  { href: "/blog", label: "Blog" },
];

const moreLinks = navLinks.filter((link) => link.href !== "/business-services");

export function SiteNav({ children }: { children?: React.ReactNode }) {
  const pathname = usePathname();
  const servicesRef = useRef<HTMLDetailsElement>(null);
  const mobileRef = useRef<HTMLDetailsElement>(null);

  // Close any open menu after navigating to a new page.
  useEffect(() => {
    servicesRef.current?.removeAttribute("open");
    mobileRef.current?.removeAttribute("open");
  }, [pathname]);

  const current = (href: string) => (pathname === href ? "page" : undefined);

  return (
    <>
      <nav className="nav" aria-label="Main navigation">
        <details ref={servicesRef} className="nav-group">
          <summary>
            Services
            <span aria-hidden="true" className="caret">
              &#9662;
            </span>
          </summary>
          <ul className="nav-drop">
            {serviceLinks.map((link) => (
              <li key={link.href}>
                <Link href={link.href} aria-current={current(link.href)}>
                  {link.label}
                </Link>
              </li>
            ))}
          </ul>
        </details>
        {primaryLinks.map((link) => (
          <Link key={link.href} href={link.href} aria-current={current(link.href)}>
            {link.label}
          </Link>
        ))}
      </nav>

      <div className="hdr-cta">
        {children}
        <details ref={mobileRef} className="mnav">
          <summary className="btn btn-ghost btn-sm" aria-label="Menu">
            <MenuIcon />
          </summary>
          <div className="mnav-panel">
            <p className="mnav-h">Services</p>
            <ul>
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} aria-current={current(link.href)}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mnav-h">More</p>
            <ul>
              {moreLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href} aria-current={current(link.href)}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </details>
      </div>
    </>
  );
}

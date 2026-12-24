import Link from "next/link";
import { company, navLinks, areas, serviceLinks } from "@/lib/data";
import { resourceLinks } from "@/lib/content";
import { Logo } from "@/components/logo";
import { CameraIcon, PhoneIcon } from "@/components/icons";

export function SiteFooter() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-grid">
          <div className="ftr-about">
            <Logo withTagline={false} />
            <p>
              Kirkland-based junk removal, roof moss cleaning and pressure washing across Greater Seattle and the
              Eastside. Licensed and insured. Trusted by local real estate agents.
            </p>
            <div className="ftr-ctas">
              <a className="btn btn-sky btn-sm" href={company.textHref}>
                <CameraIcon />
                Text a photo
              </a>
              <a className="btn btn-ghost btn-sm" href={company.phoneHref}>
                <PhoneIcon />
                Call {company.phoneDisplay}
              </a>
            </div>
            <p className="ftr-contact">
              <a href={company.phoneHref}>{company.phoneDisplay}</a>
              <br />
              <a href={`mailto:${company.email}`}>{company.email}</a>
              <br />
              {company.address}
            </p>
            {company.instagramHref ? (
              <p>
                <a href={company.instagramHref} target="_blank" rel="noreferrer">
                  Instagram
                </a>
              </p>
            ) : null}
          </div>

          <div>
            <h2>Services</h2>
            <ul>
              {serviceLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
            <h2 className="mt">Site links</h2>
            <ul>
              {navLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2>Resources</h2>
            <ul>
              {resourceLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.title}</Link>
                </li>
              ))}
            </ul>
            <h2 className="mt">Policies</h2>
            <ul>
              <li>
                <Link href="/privacy-policy">Privacy Policy</Link>
              </li>
              <li>
                <Link href="/terms-of-service">Terms of Service</Link>
              </li>
              <li>
                <Link href="/accessibility">Accessibility</Link>
              </li>
            </ul>
          </div>

          <div>
            <h2>Service area</h2>
            <ul className="chips">
              {areas.slice(0, 8).map((area) => (
                <li key={area}>{area}</li>
              ))}
            </ul>
            <p className="mt">
              <Link href="/areas-we-serve">All service areas</Link>
            </p>
          </div>
        </div>
        <p className="note">
          © {new Date().getFullYear()} {company.name}. {company.tagline}
        </p>
      </div>
    </footer>
  );
}

import Link from "next/link";
import { company, navLinks, areas, serviceLinks } from "@/lib/data";
import { Logo } from "@/components/logo";
import { CameraIcon, PhoneIcon } from "@/components/icons";

const serviceHrefs = new Set(serviceLinks.map((link) => link.href));
// Nav links not already listed under Services (Business Services is in both lists).
const siteLinks = navLinks.filter((link) => link.href !== "/" && !serviceHrefs.has(link.href));

export function SiteFooter() {
  return (
    <footer className="ftr">
      <div className="wrap">
        <div className="ftr-grid">
          <div className="ftr-about">
            <Logo withTagline={false} />
            <p>
              Kirkland-based junk removal, storm debris cleanup, roof moss removal and pressure washing across King
              County and south Snohomish County. Pickups start at ${company.startingPrice}. Licensed and insured, WA
              L&amp;I license {company.licenseNumber}.
            </p>
            <div className="ftr-ctas" data-track="footer">
              <a className="btn btn-sky btn-sm" href={company.textHref}>
                <CameraIcon />
                Text a photo
              </a>
              <a className="btn btn-ghost btn-sm" href={company.phoneHref}>
                <PhoneIcon />
                Call {company.phoneDisplay}
              </a>
            </div>
            <p className="ftr-contact" data-track="footer">
              <a href={company.phoneHref}>{company.phoneDisplay}</a>
              <br />
              <a href={`mailto:${company.email}`}>{company.email}</a>
              <br />
              {company.hoursDisplay}
              <br />
              Based in {company.address}. Service area business, no storefront.
            </p>
            <p className="ftr-social">
              <a href={company.facebookHref} target="_blank" rel="noreferrer">
                Facebook
              </a>
              <a href={company.instagramHref} target="_blank" rel="noreferrer">
                Instagram
              </a>
              <a href={company.mapsHref} target="_blank" rel="noreferrer">
                Google Maps
              </a>
            </p>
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
              {siteLinks.map((link) => (
                <li key={link.href}>
                  <Link href={link.href}>{link.label}</Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2>Policies</h2>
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
              {areas.map((area) => (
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

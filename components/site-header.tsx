import { Logo } from "@/components/logo";
import { SiteNav } from "@/components/site-nav";
import { CameraIcon, PhoneIcon } from "@/components/icons";
import { company } from "@/lib/data";

export function SiteHeader() {
  return (
    <header className="hdr" data-track="header">
      <div className="wrap">
        <Logo />
        <SiteNav>
          <a className="btn btn-ghost btn-sm call" href={company.phoneHref}>
            <PhoneIcon />
            {company.phoneDisplay}
          </a>
          <a className="btn btn-ghost btn-sm call-ico" href={company.phoneHref} aria-label={`Call ${company.phoneDisplay}`}>
            <PhoneIcon />
          </a>
          <a className="btn btn-sky btn-sm hdr-text" href={company.textHref}>
            <CameraIcon />
            Text a photo
          </a>
        </SiteNav>
      </div>
    </header>
  );
}

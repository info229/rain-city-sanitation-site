import { CameraIcon, PhoneIcon } from "@/components/icons";
import { company } from "@/lib/data";

export function MobileCtaBar() {
  return (
    <div className="mbar" role="region" aria-label="Quick contact">
      <a className="btn btn-ghost" href={company.phoneHref}>
        <PhoneIcon />
        Call
      </a>
      <a className="btn btn-sky" href={company.textHref}>
        <CameraIcon />
        Text a photo
      </a>
    </div>
  );
}

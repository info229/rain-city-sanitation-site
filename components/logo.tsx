import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  /** Show the small location line under the name. */
  withTagline?: boolean;
  /** Kept for backwards compatibility; the Night theme is always dark. */
  dark?: boolean;
};

export function Logo({ withTagline = true }: LogoProps) {
  return (
    <Link href="/" className="brand" aria-label="Rain City Sanitation home">
      <Image src="/img/logo-128.webp" alt="" width={40} height={30} priority />
      <span>
        Rain City Sanitation
        {withTagline ? <small>Kirkland · Eastside · Seattle</small> : null}
      </span>
    </Link>
  );
}

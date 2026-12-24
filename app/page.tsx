import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { BaSet } from "@/components/ba-set";
import { BaSlider } from "@/components/ba-slider";
import { junkArt, roofArt, washArt } from "@/components/home-art";
import {
  ArrowRightIcon,
  CalendarCheckIcon,
  CameraIcon,
  DollarIcon,
  HomeIcon,
  PhoneIcon,
  SendIcon,
  ShieldIcon,
} from "@/components/icons";
import { resourceLinks } from "@/lib/content";
import { areas, company, testimonials } from "@/lib/data";
import { pageMetadata } from "@/lib/seo";
import { baPairs } from "@/lib/work";

export const metadata: Metadata = pageMetadata({
  title: "Junk Removal, Moss & Pressure Washing | Rain City Sanitation",
  description:
    "Junk removal, roof moss removal and pressure washing in Kirkland, Seattle and the Eastside. Pickups start at $60. Text a photo for a fast quote today.",
  path: "/",
});

const segments = [
  {
    href: "/junk-removal",
    title: "Junk removal",
    copy: "Furniture, appliances, cleanouts, debris.",
    art: junkArt,
  },
  {
    href: "/roof-moss-removal",
    title: "Roof moss removal",
    copy: "Moss off by hand. Gutters cleared.",
    art: roofArt,
  },
  {
    href: "/pressure-washing",
    title: "Pressure washing",
    copy: "Driveways, decks, siding, fences.",
    art: washArt,
  },
];

const moreLinks = [
  { href: "/storm-debris-yard-waste-removal", label: "Storm debris & yard waste removal" },
  { href: "/instant-quote", label: "Junk removal cost estimate" },
  { href: "/what-we-take", label: "What we take" },
  { href: "/business-services", label: "Business services" },
  { href: "/blog", label: "Junk tips blog" },
];

const homeBase = "Kirkland";
const cities = [homeBase, ...areas.filter((city) => city !== homeBase)];

export default function HomePage() {
  return (
    <>
      <section className="hero glow" aria-labelledby="h1">
        <div className="wrap hero-grid">
          <div>
            <h1 id="h1" className="eyebrow">
              Junk removal, roof moss &amp; pressure washing in Kirkland &amp; Seattle
            </h1>
            <p className="hero-title">
              Text a photo. <em>Get a price.</em> Get it gone.
            </p>
            <p className="lede">
              Serving King County and south Snohomish County, every day 8 AM to 9 PM. Junk pickups start at{" "}
              <strong>$60</strong>.
            </p>
            <div className="ctas" data-track="hero">
              <a className="btn btn-sky btn-lg" href={company.textHref}>
                <CameraIcon />
                Text a photo
              </a>
              <a className="btn btn-ghost btn-lg" href={company.phoneHref}>
                <PhoneIcon />
                Call {company.phoneDisplay}
              </a>
            </div>
            <ul className="trust">
              <li>
                <span className="stars" aria-hidden="true">
                  ★★★★★
                </span>
                <span>
                  <strong>5.0</strong> Google · 84 reviews
                </span>
              </li>
              <li>
                <ShieldIcon />
                Licensed &amp; insured
              </li>
              <li>
                <HomeIcon />
                Trusted by local real estate agents
              </li>
            </ul>
          </div>
          <div className="phone-stage">
            <div className="float-chip" style={{ left: "-4%", top: "18%" }}>
              <CameraIcon />
              <span>
                <b>1.</b> Text a photo
              </span>
            </div>
            <div className="float-chip" style={{ right: "-2%", top: "46%" }}>
              <DollarIcon />
              <span>
                <b>2.</b> Get a price
              </span>
            </div>
            <div className="float-chip" style={{ left: "2%", bottom: "14%" }}>
              <CalendarCheckIcon />
              <span>
                <b>3.</b> Booked
              </span>
            </div>
            <div
              className="phone"
              role="img"
              aria-label="Example text conversation: a customer texts a photo of a junk pile, Rain City replies with a price range, and the pickup gets booked."
            >
              <div className="screen">
                <div className="notch" />
                <div className="sms-head">
                  <div className="av">
                    <Image src="/img/logo-128.webp" width={28} height={21} alt="" />
                  </div>
                  <b>Rain City Sanitation</b>
                  <span>{company.phoneDisplay}</span>
                </div>
                <div className="thread" aria-hidden="true">
                  <div className="msg me photo d1">
                    <Image
                      src="/img/slider-carport-before-1600.webp"
                      width={800}
                      height={600}
                      sizes="220px"
                      alt=""
                    />
                  </div>
                  <div className="msg me d2">Can you clear all this?</div>
                  <div className="typing d3">
                    <i />
                    <i />
                    <i />
                  </div>
                  <div className="msg quote-card d4">
                    <small>Your price range</small>
                    <div className="qc-sub">Lifting, loading and haul-away included.</div>
                  </div>
                  <div className="msg me d5">Book it.</div>
                  <div className="msg booked d6">
                    <CalendarCheckIcon />
                    <span>
                      <b>Booked.</b> See you then!
                    </span>
                  </div>
                </div>
                <div className="compose">
                  <span>Text message</span>
                  <i>
                    <SendIcon />
                  </i>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="sec" id="services" aria-labelledby="svc-h">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">Services</span>
            <h2 id="svc-h">What needs doing?</h2>
          </div>
          <div className="segs">
            {segments.map((seg) => (
              <Link key={seg.href} className="seg" href={seg.href}>
                <div className="seg-art" dangerouslySetInnerHTML={{ __html: seg.art }} />
                <div className="seg-body">
                  <h3>{seg.title}</h3>
                  <p>{seg.copy}</p>
                  <span className="go">
                    See {seg.title.toLowerCase()} <ArrowRightIcon />
                  </span>
                </div>
              </Link>
            ))}
          </div>
          <p className="also">
            <b>Also:</b> furniture, appliances, hot tubs, garage &amp; estate cleanouts, construction
            debris and light demolition (
            <Link className="prose-link" href="/what-we-take">
              see what we take
            </Link>
            ), plus yard waste and{" "}
            <Link className="prose-link" href="/storm-debris-yard-waste-removal">
              downed tree cleanup
            </Link>
            .
          </p>
          <nav className="links-row" aria-label="More ways to get started">
            {moreLinks.map((link) => (
              <Link key={link.href} href={link.href}>
                {link.label} <ArrowRightIcon />
              </Link>
            ))}
          </nav>
        </div>
      </section>

      <section className="sec-tight" id="results" aria-labelledby="ba-h">
        <div className="wrap">
          <div className="ba-grid">
            <div>
              <span className="eyebrow">Real jobs</span>
              <h2 id="ba-h" className="h2">
                Before &amp; after.
              </h2>
              <p className="lede">Drag to compare.</p>
            </div>
            <figure className="ba-item">
              <BaSlider
                before={baPairs.carport.before}
                after={baPairs.carport.after}
                beforeAlt={baPairs.carport.beforeAlt}
                afterAlt={baPairs.carport.afterAlt}
              />
              <figcaption className="ba-cap">{baPairs.carport.caption}</figcaption>
            </figure>
          </div>
          <div className="mt-8">
            <BaSet
              pairs={[baPairs.patio, baPairs.sideyard, baPairs.garage]}
              comingSoon={[{ label: "Pressure washing before/after", cta: "Text a photo of your driveway" }]}
            />
          </div>
        </div>
      </section>

      <section className="sec-tight" id="reviews" aria-labelledby="rv-h">
        <div className="wrap">
          <div className="rev">
            <div className="score">
              <div className="row">
                <div className="big">5.0</div>
                <div>
                  <div className="stars" aria-hidden="true">
                    ★★★★★
                  </div>
                  <h2 id="rv-h" className="text-base font-semibold">
                    84 Google reviews
                  </h2>
                </div>
              </div>
              <a
                className="btn btn-ghost btn-sm"
                href="https://www.google.com/search?q=Rain+City+Sanitation+Kirkland+reviews"
                rel="noopener"
              >
                Read them on Google <ArrowRightIcon />
              </a>
            </div>
            <div className="quotes">
              {testimonials.map((review) => (
                <figure key={review.name} className="quote">
                  <span className="stars" aria-hidden="true">
                    ★★★★★
                  </span>
                  <blockquote>“{review.quote}”</blockquote>
                  <figcaption>{review.name}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="sec-tight" id="areas" aria-labelledby="ar-h">
        <div className="wrap area-grid">
          <div className="sec-head" style={{ margin: 0 }}>
            <span className="eyebrow">Service area</span>
            <h2 id="ar-h">Greater Seattle &amp; the Eastside.</h2>
            <p className="mt-3 text-muted">
              <Link className="prose-link" href="/areas-we-serve">
                See every area we serve
              </Link>
            </p>
          </div>
          <ul className="chips" aria-label="Cities we serve">
            {cities.map((city) =>
              city === homeBase ? (
                <li key={city} className="home">
                  {city}
                  <small>Home base</small>
                </li>
              ) : (
                <li key={city}>{city}</li>
              ),
            )}
          </ul>
        </div>
      </section>

      <section className="sec-tight" aria-labelledby="tips-h">
        <div className="wrap">
          <div className="sec-head">
            <span className="eyebrow">Junk tips</span>
            <h2 id="tips-h">Plan your pickup.</h2>
          </div>
          <div className="quotes md:grid-cols-2">
            {resourceLinks.map((resource) => (
              <Link key={resource.href} href={resource.href} className="quote no-underline hover:border-accent/50">
                <h3 className="text-lg font-semibold text-ink">{resource.title}</h3>
                <p className="text-sm leading-7 text-muted">{resource.copy}</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="sec-tight">
        <div className="wrap">
          <div className="cta-band">
            <Image
              src="/img/rcs-truck-wood-1600.webp"
              alt=""
              fill
              sizes="(min-width: 1200px) 1140px, 100vw"
              style={{ objectPosition: "50% 45%" }}
            />
            <h2>Got junk? Text a photo.</h2>
            <p>Pickups start at $60.</p>
            <div className="ctas" data-track="cta-band">
              <a className="btn btn-sky btn-lg" href={company.textHref}>
                <CameraIcon />
                Text a photo
              </a>
              <a className="btn btn-ghost btn-lg" href={company.phoneHref}>
                <PhoneIcon />
                Call {company.phoneDisplay}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

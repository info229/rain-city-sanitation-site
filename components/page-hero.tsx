import { CtaGroup, type CtaGroupProps } from "@/components/cta-group";

type PageHeroProps = {
  eyebrow: string;
  title: string;
  copy: string;
  /** Pages whose H1 sits in the scroll-scene intro render this title as an H2. */
  titleAs?: "h1" | "h2";
  showCtas?: boolean;
  ctaProps?: CtaGroupProps;
  children?: React.ReactNode;
};

export function PageHero({ eyebrow, title, copy, titleAs = "h1", showCtas = true, ctaProps, children }: PageHeroProps) {
  const Title = titleAs;
  return (
    <section className="glow border-b border-line text-white">
      <div className="container-shell py-16 sm:py-20">
        <span className="eyebrow">{eyebrow}</span>
        <Title className="mt-4 max-w-3xl text-balance text-4xl font-bold tracking-[-0.04em] sm:text-5xl">{title}</Title>
        <p className="mt-6 max-w-2xl text-base leading-8 text-muted sm:text-lg">{copy}</p>
        {showCtas ? (
          <div className="mt-8">
            <CtaGroup track="hero" {...ctaProps} />
          </div>
        ) : null}
        {children}
      </div>
    </section>
  );
}

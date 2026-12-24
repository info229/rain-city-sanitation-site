import { Logo } from "@/components/logo";
import { SiteNav } from "@/components/site-nav";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-white/88 text-ink backdrop-blur">
      <div className="container-shell flex min-h-20 items-center justify-between gap-6">
        <Logo />
        <SiteNav />
      </div>
    </header>
  );
}

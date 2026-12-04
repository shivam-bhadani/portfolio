import Link from "next/link";
import { nav, site, type NavKey } from "@/lib/site";
import { ExternalLink } from "./ExternalLink";
import { ThemeToggle } from "./ThemeToggle";

const navLink = "inline-flex min-h-8 items-center text-muted aria-[current=page]:font-medium aria-[current=page]:text-ink";

export function SiteHeader({ current }: { current?: NavKey }) {
  const linkFor = (item: (typeof nav)[number]) => (
    <Link key={item.key} href={item.href} aria-current={item.key === current ? "page" : undefined} className={navLink}>
      {item.label}
    </Link>
  );

  return (
    <header className="border-b border-rule">
      <div className="mx-auto flex min-h-12 max-w-page items-center gap-x-6 px-6 py-2 sm:py-0">
        <nav aria-label="Main" className="flex min-w-0 flex-1 flex-wrap gap-x-4 gap-y-1 text-sm">
          {nav.slice(0, 4).map(linkFor)}
          <ExternalLink href={site.medium} className={navLink}>
            Articles <span aria-hidden="true">&nbsp;↗</span>
          </ExternalLink>
          {nav.slice(4).map(linkFor)}
        </nav>
        <ThemeToggle />
      </div>
    </header>
  );
}

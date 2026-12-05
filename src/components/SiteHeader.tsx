import Link from "next/link";
import { nav, site, type NavKey } from "@/lib/site";
import { ExternalLink } from "./ExternalLink";
import { SearchButton } from "./SearchButton";
import { ThemeToggle } from "./ThemeToggle";

const barLink = "inline-flex min-h-8 items-center text-muted aria-[current=page]:font-medium aria-[current=page]:text-ink";

const menuLink =
  "flex items-center gap-3 px-6 py-3 text-md text-ink hover:bg-wash hover:text-ink hover:no-underline aria-[current=page]:font-semibold";

export function SiteHeader({ current }: { current?: NavKey }) {
  const currentProps = (key: NavKey) => ({ "aria-current": key === current ? ("page" as const) : undefined });

  return (
    <header className="border-b border-rule">
      <div className="mx-auto flex h-12 max-w-page items-center gap-x-8 px-6">
        <button
          type="button"
          popoverTarget="site-menu"
          className="-ml-2 inline-flex h-8 cursor-pointer items-center gap-2 px-2 text-sm font-medium text-ink sm:hidden"
        >
          <svg
            viewBox="0 0 24 24"
            aria-hidden="true"
            focusable="false"
            className="size-4.5 fill-none stroke-current stroke-[1.5] [stroke-linecap:round]"
          >
            <path d="M4 7h16M4 12h16M4 17h16" />
          </svg>
          Menu
        </button>
        <nav aria-label="Main" className="hidden min-w-0 flex-1 items-center gap-x-4 text-sm sm:flex">
          {nav.slice(0, 4).map((item) => (
            <Link key={item.key} href={item.href} {...currentProps(item.key)} className={barLink}>
              {item.label}
            </Link>
          ))}
          <ExternalLink href={site.medium} className={barLink}>
            Articles <span aria-hidden="true">&nbsp;↗</span>
          </ExternalLink>
          {nav.slice(4).map((item) => (
            <Link key={item.key} href={item.href} {...currentProps(item.key)} className={barLink}>
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="ml-auto flex items-center gap-3 sm:ml-0">
          <SearchButton />
          <ThemeToggle />
        </div>
      </div>
      <nav
        id="site-menu"
        popover="auto"
        aria-label="Main"
        className="fixed inset-x-0 top-12.25 bottom-auto m-0 hidden w-auto -translate-y-1 border-x-0 border-t-0 border-b border-rule bg-paper p-0 text-ink opacity-0 shadow-float transition-[opacity,translate,display,overlay] transition-discrete duration-150 ease-out open:block open:translate-y-0 open:opacity-100 starting:open:-translate-y-1 starting:open:opacity-0 sm:hidden"
      >
        <ul>
          {nav.slice(0, 4).map((item) => (
            <li key={item.key} className="border-b border-rule last:border-b-0">
              <Link href={item.href} {...currentProps(item.key)} className={menuLink}>
                {item.label}
              </Link>
            </li>
          ))}
          <li className="border-b border-rule">
            <ExternalLink href={site.medium} className={menuLink}>
              Articles <span aria-hidden="true">↗</span>
            </ExternalLink>
          </li>
          {nav.slice(4).map((item) => (
            <li key={item.key} className="border-b border-rule last:border-b-0">
              <Link href={item.href} {...currentProps(item.key)} className={menuLink}>
                {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}

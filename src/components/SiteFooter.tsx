import Link from "next/link";
import { newTabLabel, newTabProps } from "@/lib/links";
import { site } from "@/lib/site";
import { SocialIcon, type SocialName } from "./SocialIcons";

const links: Array<{ name: SocialName; label: string; href: string }> = [
  { name: "github", label: "GitHub", href: site.github },
  { name: "linkedin", label: "LinkedIn", href: site.linkedin },
  { name: "x", label: "X", href: site.x },
  { name: "instagram", label: "Instagram", href: site.instagram },
];

export function SiteFooter() {
  return (
    <footer className="border-t border-rule">
      <div className="mx-auto flex max-w-page flex-wrap items-center gap-x-4 gap-y-2 px-6 py-2 text-xs text-muted">
        <span>© {new Date().getFullYear()} {site.name}</span>
        <Link href="/support" className="inline-flex min-h-8 items-center text-muted hover:text-ink">
          Buy me a coffee <span aria-hidden="true">&nbsp;☕</span>
        </Link>
        <ul className="-mr-2 ml-auto flex items-center gap-1">
          {links.map((link) => (
            <li key={link.name}>
              <a
                href={link.href}
                {...newTabProps}
                aria-label={`${link.label} (${newTabLabel})`}
                title={link.label}
                className="inline-flex size-8 items-center justify-center text-muted hover:text-ink"
              >
                <SocialIcon name={link.name} className="size-4" />
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}

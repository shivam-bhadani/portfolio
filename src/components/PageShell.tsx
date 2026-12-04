import type { ReactNode } from "react";
import type { NavKey } from "@/lib/site";
import { SiteFooter } from "./SiteFooter";
import { SiteHeader } from "./SiteHeader";

export function PageShell({ current, children }: { current?: NavKey; children: ReactNode }) {
  return (
    <>
      <SiteHeader current={current} />
      <main id="main" className="mx-auto max-w-page px-6 pt-8 pb-14">
        {children}
      </main>
      <SiteFooter />
    </>
  );
}

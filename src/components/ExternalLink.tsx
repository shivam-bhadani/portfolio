import type { ComponentPropsWithoutRef } from "react";
import { newTabLabel, newTabProps } from "@/lib/links";

type ExternalLinkProps = Omit<ComponentPropsWithoutRef<"a">, "href" | "target" | "rel"> & { href: string };

export function ExternalLink({ children, ...props }: ExternalLinkProps) {
  return (
    <a {...props} {...newTabProps}>
      {children}
      <span className="sr-only"> ({newTabLabel})</span>
    </a>
  );
}

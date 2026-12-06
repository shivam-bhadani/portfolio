import Link from "next/link";
import type { ComponentPropsWithoutRef } from "react";
import { cx } from "@/lib/cx";
import { isExternal } from "@/lib/links";
import { ExternalLink } from "./ExternalLink";

type Variant = "primary" | "outline";
type Size = "sm" | "md";

type Style = { variant?: Variant; size?: Size };

export function buttonClass({ variant = "outline", size = "sm" }: Style = {}) {
  return cx(
    "inline-flex items-center justify-center gap-1.5 rounded-control border text-sm font-medium whitespace-nowrap cursor-pointer select-none hover:no-underline",
    "disabled:cursor-not-allowed disabled:border-rule disabled:bg-transparent disabled:text-disabled",
    size === "sm" ? "h-8 px-3" : "h-9 px-4",
    variant === "primary"
      ? "border-ink bg-ink text-paper hover:border-ink-soft hover:bg-ink-soft hover:text-paper"
      : "border-control bg-transparent text-ink hover:border-ink hover:text-ink aria-pressed:border-ink aria-pressed:bg-selected",
  );
}

type ButtonProps = Style & ComponentPropsWithoutRef<"button">;

export function Button({ variant, size, className, type = "button", ...props }: ButtonProps) {
  return <button type={type} className={cx(buttonClass({ variant, size }), className)} {...props} />;
}

type ButtonLinkProps = Style & Omit<ComponentPropsWithoutRef<"a">, "href"> & { href: string };

export function ButtonLink({ variant, size, className, href, ...props }: ButtonLinkProps) {
  const classes = cx(buttonClass({ variant, size }), className);
  if (isExternal(href)) {
    return <ExternalLink href={href} className={classes} {...props} />;
  }
  if (/^(https?:|mailto:|#)/.test(href)) {
    return <a href={href} className={classes} {...props} />;
  }
  return <Link href={href} className={classes} {...props} />;
}

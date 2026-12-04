import { site } from "./site";

export const newTabLabel = "opens in a new tab";

export function isExternal(href: string) {
  if (!/^https?:\/\//.test(href)) return false;
  return new URL(href).host !== new URL(site.url).host;
}

export const newTabProps = { target: "_blank", rel: "noopener noreferrer" } as const;

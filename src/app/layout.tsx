import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { ChatWidget } from "@/components/ChatWidget";
import { CommandPalette } from "@/components/CommandPalette";
import { faqs } from "@/lib/chat/faq";
import { commands } from "@/lib/commands";
import { plexMono, plexSans, plexSansItalic } from "./fonts";
import "./globals.css";

const themeScript = `(function(){var t;try{t=localStorage.getItem("theme")}catch(e){}if(t!=="light"&&t!=="dark")t=matchMedia("(prefers-color-scheme: dark)").matches?"dark":"light";document.documentElement.dataset.theme=t})()`;

export const metadata: Metadata = {
  metadataBase: new URL("https://www.shivambhadani.com"),
  title: {
    default: "Shivam Bhadani",
    template: "%s · Shivam Bhadani",
  },
  description:
    "Software Development Engineer 2 at Zomato. A generalist engineer across backend, frontend, infrastructure and AI. Codeforces Expert.",
  openGraph: { type: "website", siteName: "Shivam Bhadani", locale: "en_IN" },
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = {
  colorScheme: "light dark",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#1e1e1e" },
  ],
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${plexSans.variable} ${plexSansItalic.variable} ${plexMono.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeScript }} />
      </head>
      <body>
        <a
          href="#main"
          className="sr-only z-10 rounded-control border border-ink bg-paper px-3 py-1.5 text-sm text-ink focus:not-sr-only focus:absolute focus:top-2 focus:left-4"
        >
          Skip to content
        </a>
        {children}
        <ChatWidget faqs={faqs()} />
        <CommandPalette commands={commands()} />
        <Analytics />
      </body>
    </html>
  );
}

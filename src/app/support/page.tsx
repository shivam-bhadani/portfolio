import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import QRCode from "qrcode";
import { ButtonLink } from "@/components/Button";
import { ExternalLink } from "@/components/ExternalLink";
import { SectionHeading } from "@/components/SectionHeading";
import { PageShell } from "@/components/PageShell";
import { SocialIcon } from "@/components/SocialIcons";
import { UpiPay, type UpiOption } from "@/components/UpiPay";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Buy me a coffee",
  description: "Shivam Bhadani writes free articles on backend and infrastructure, and a student guide for placements. If one helped you, you can buy him a coffee by UPI or GitHub Sponsors.",
  alternates: { canonical: "/support" },
};

const amounts: Array<{ label: string; amount?: number }> = [
  { label: "₹500", amount: 500 },
  { label: "₹1,000", amount: 1000 },
  { label: "₹5,000", amount: 5000 },
  { label: "Any amount" },
];

function upiLink(amount?: number) {
  const base = `upi://pay?pa=${site.upi}&pn=${encodeURIComponent(site.name)}&cu=INR`;
  return amount ? `${base}&am=${amount.toFixed(2)}` : base;
}

async function upiOptions(): Promise<UpiOption[]> {
  return Promise.all(
    amounts.map(async ({ label, amount }) => {
      const link = upiLink(amount);
      const qr = await QRCode.toString(link, {
        type: "svg",
        margin: 0,
        errorCorrectionLevel: "M",
        color: { dark: "#000000", light: "#ffffff" },
      });
      return { label, amount, link, qr };
    }),
  );
}

function CoffeeIcon({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      focusable="false"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V9Z" />
      <path d="M16 10.5h1.5a2.5 2.5 0 0 1 0 5H16" />
      <path d="M8 3.5c-.6.8-.6 1.7 0 2.5M12 3.5c-.6.8-.6 1.7 0 2.5" />
    </svg>
  );
}

export default async function SupportPage() {
  const options = await upiOptions();

  const otherWays: Array<{ title: string; body: ReactNode }> = [
    {
      title: "Share what helped",
      body: "Pass an article or guide on to a friend or teammate who’d find it useful. It helps as much as a coffee.",
    },
    {
      title: "Send feedback",
      body: (
        <>
          A short <a href={site.x}>DM on X</a> about what worked, or what was missing, shapes what I write next.
        </>
      ),
    },
    {
      title: "Suggest a topic",
      body: (
        <>
          A backend problem you’d like explained, or a placement question the guide doesn’t answer yet? Ask, and it may
          become the next post.
        </>
      ),
    },
  ];

  return (
    <PageShell>
      <section className="border-b border-rule pb-9">
        <div className="flex items-center gap-2.5">
          <span className="inline-flex size-8 items-center justify-center rounded-full border border-rule bg-wash text-ink-soft">
            <CoffeeIcon className="size-4.5" />
          </span>
          <p className="font-mono text-xs font-medium tracking-wide text-muted uppercase">Support · Optional</p>
        </div>
        <h1 className="mt-4 max-w-[22ch] text-2xl font-semibold sm:text-[40px] sm:leading-[48px]">
          If something I wrote helped, buy me a coffee.
        </h1>
        <p className="mt-5 max-w-prose text-md text-ink-soft">
          In my free time I write about building software: <ExternalLink href={site.medium}>articles on Medium</ExternalLink>{" "}
          about backend and infrastructure, and a <Link href="/student-guide">student guide</Link> on
          placements and getting started. All of it is free, with no ads, paywalls or sign-ups. A coffee is a kind way
          to say thanks and keeps new writing coming.
        </p>
        <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
          {["Entirely optional", "No account needed for UPI", "Goes straight to me"].map((item) => (
            <li key={item} className="flex items-center gap-2">
              <span aria-hidden="true" className="size-1.5 rounded-full bg-pass" />
              {item}
            </li>
          ))}
        </ul>
      </section>

      <div className="mt-9 grid overflow-hidden rounded-card border border-rule lg:grid-cols-[1.35fr_1fr]">
        <section aria-labelledby="upi-title" className="flex flex-col gap-5 p-5 sm:p-7">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="upi-title" className="text-lg font-semibold">
              From India
            </h2>
            <span className="rounded-control border border-rule bg-wash px-1.5 font-mono text-xs leading-5 font-medium tracking-wide text-muted uppercase">
              UPI · 0% fees
            </span>
          </div>
          <UpiPay upi={site.upi} options={options} />
        </section>

        <section
          aria-labelledby="sponsors-title"
          className="flex flex-col gap-5 border-t border-rule bg-wash p-5 sm:p-7 lg:border-t-0 lg:border-l"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h2 id="sponsors-title" className="text-lg font-semibold">
              From anywhere
            </h2>
            <span className="rounded-control border border-rule bg-paper px-1.5 font-mono text-xs leading-5 font-medium tracking-wide text-muted uppercase">
              Cards · Worldwide
            </span>
          </div>
          <div className="flex items-center gap-3">
            <span className="inline-flex size-10 items-center justify-center rounded-full border border-rule bg-paper">
              <SocialIcon name="github" className="size-5" />
            </span>
            <div className="flex min-w-0 flex-col">
              <span className="font-semibold">GitHub Sponsors</span>
              <span translate="no" className="font-mono text-sm text-muted">
                @shivam-bhadani
              </span>
            </div>
          </div>
          <p className="text-sm text-ink-soft">
            Support one-time or monthly with a card from any country. GitHub charges no fee on personal sponsorships.
          </p>
          <ButtonLink href={site.sponsors} variant="primary" size="md" className="mt-auto w-fit">
            Sponsor on GitHub <span aria-hidden="true">↗</span>
          </ButtonLink>
        </section>
      </div>

      <section aria-labelledby="other-title" className="mt-10">
        <SectionHeading id="other-title" title="Other ways to help" meta="No money needed." />
        <ol className="grid border-t border-ink sm:grid-cols-3">
          {otherWays.map((item, index) => (
            <li
              key={item.title}
              className="flex flex-col gap-1.5 border-b border-rule py-4 sm:border-b-0 sm:pr-5 sm:not-first:border-l sm:not-first:pl-5"
            >
              <span aria-hidden="true" className="font-mono text-xs text-muted">
                {String(index + 1).padStart(2, "0")}
              </span>
              <h3 className="text-md font-semibold">{item.title}</h3>
              <p className="text-sm text-muted">{item.body}</p>
            </li>
          ))}
        </ol>
      </section>

      <p className="mt-10 text-md text-ink-soft">
        Thank you for reading. — <span className="font-medium text-ink">Shivam</span>
      </p>
    </PageShell>
  );
}

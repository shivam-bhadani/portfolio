"use client";

import { useState } from "react";
import { Button, buttonClass } from "./Button";
import { CopyButton } from "./CopyButton";
import { cx } from "@/lib/cx";

export type UpiOption = { label: string; amount?: number; link: string; qr: string };

export function UpiPay({ upi, options }: { upi: string; options: UpiOption[] }) {
  const [selected, setSelected] = useState(0);
  const option = options[selected];

  return (
    <div className="flex flex-col gap-5 sm:flex-row sm:items-center">
      <div className="mx-auto shrink-0 rounded-float border border-rule bg-white p-3 shadow-float sm:mx-0">
        <div
          role="img"
          aria-label={option.amount ? `UPI QR code for ${option.label} to ${upi}` : `UPI QR code for ${upi}`}
          className="size-40 [&_svg]:size-full"
          dangerouslySetInnerHTML={{ __html: option.qr }}
        />
      </div>

      <div className="flex min-w-0 flex-1 flex-col gap-4">
        <div>
          <p id="upi-amount" className="text-sm font-medium">
            Pick an amount
          </p>
          <div role="group" aria-labelledby="upi-amount" className="mt-2 flex flex-wrap gap-2">
            {options.map((item, index) => (
              <Button
                key={item.label}
                aria-pressed={index === selected}
                onClick={() => setSelected(index)}
                className="tabular-nums"
              >
                {item.label}
              </Button>
            ))}
          </div>
        </div>

        <div className="flex flex-col gap-0.5">
          <span className="text-xs text-muted">Scan with any UPI app, or pay to</span>
          <span translate="no" className="font-mono text-md font-medium wrap-anywhere">
            {upi}
          </span>
        </div>

        <div className="flex flex-wrap gap-2">
          <a href={option.link} className={cx(buttonClass({ variant: "primary", size: "md" }), "sm:hidden")}>
            {option.amount ? `Pay ${option.label} with UPI` : "Pay with UPI app"}
          </a>
          <CopyButton value={upi} label="Copy UPI ID" copiedMessage="UPI ID is on your clipboard." size="md" />
        </div>
      </div>
    </div>
  );
}

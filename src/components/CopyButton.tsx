"use client";

import { useEffect, useRef, useState } from "react";
import { Button } from "./Button";
import { ToastRegion, type ToastState } from "./Toast";

type CopyButtonProps = {
  value?: string;
  label: string;
  copiedMessage: string;
  size?: "sm" | "md";
  className?: string;
};

export function CopyButton({ value, label, copiedMessage, size, className }: CopyButtonProps) {
  const [toast, setToast] = useState<ToastState>(null);
  const timer = useRef<number | undefined>(undefined);

  useEffect(() => () => window.clearTimeout(timer.current), []);

  async function copy() {
    const text = value ?? window.location.href;
    try {
      await navigator.clipboard.writeText(text);
      setToast({ status: "pass", title: "Copied", message: copiedMessage });
    } catch {
      setToast({ status: "fail", title: "Couldn’t copy", message: text });
    }
    window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => setToast(null), 2400);
  }

  return (
    <>
      <Button size={size} className={className} onClick={copy}>
        {label}
      </Button>
      <ToastRegion toast={toast} />
    </>
  );
}

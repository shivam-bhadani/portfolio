type BrandMarkProps = { className?: string; color?: string; height?: number };

export function BrandMark({ className, color = "currentColor", height }: BrandMarkProps) {
  const width = height ? Math.round((height * 172) / 188) : undefined;
  return (
    <svg
      viewBox="42 34 172 188"
      width={width}
      height={height}
      aria-hidden="true"
      focusable="false"
      className={className}
    >
      <path d="M184 64H104a32 32 0 0 0 0 64h48a32 32 0 0 1 0 64H72" fill="none" stroke={color} strokeWidth="28" />
      <circle cx="184" cy="64" r="30" fill={color} />
      <circle cx="72" cy="192" r="30" fill={color} />
    </svg>
  );
}

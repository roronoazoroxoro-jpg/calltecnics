export function Logo({ size = 36 }: { size?: number }) {
  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 64 64"
      fill="none"
      aria-hidden
    >
      <rect width="64" height="64" rx="16" fill="#102033" />
      <rect
        x="1.2"
        y="1.2"
        width="61.6"
        height="61.6"
        rx="14.8"
        stroke="#E8C46E"
        strokeWidth="2.4"
      />
      <path
        d="M20 42V22h10.8c6.2 0 10.4 3.8 10.4 10s-4.2 10-10.4 10H20Z"
        fill="#E8C46E"
      />
      <path
        d="M30.4 38.2c3.9 0 6.4-2.3 6.4-6.2s-2.5-6.2-6.4-6.2H24.4v12.4h6Z"
        fill="#102033"
      />
      <path
        d="M44.2 22.2 39 32.1l5.3 9.7h4.7L43.8 32l5.1-9.8h-4.7Z"
        fill="#5EE0B5"
      />
    </svg>
  );
}

export function Wordmark({ compact = false }: { compact?: boolean }) {
  return (
    <div className="flex items-center gap-2.5">
      <Logo size={compact ? 32 : 40} />
      <div className="leading-none">
        <p className="text-[17px] font-semibold tracking-tight text-[#f6e2ad]">
          CallTecnics
        </p>
        {!compact && (
          <p className="mt-1 text-[11px] tracking-[0.14em] text-[#9aa8b8] uppercase">
            Posadas · Misiones
          </p>
        )}
      </div>
    </div>
  );
}

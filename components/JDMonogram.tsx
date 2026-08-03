export function JDMonogram({ className = "" }: { className?: string }) {
  return (
    <svg className={`jd-monogram ${className}`} viewBox="0 0 84 84" role="img" aria-label="JD monogram">
      <defs>
        <linearGradient id="jdGold" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f4d58f" />
          <stop offset=".48" stopColor="#c8953e" />
          <stop offset="1" stopColor="#8b5d21" />
        </linearGradient>
      </defs>
      <circle cx="42" cy="42" r="37" fill="none" stroke="url(#jdGold)" strokeWidth="1.2" />
      <circle cx="42" cy="42" r="31" fill="none" stroke="currentColor" strokeOpacity=".34" strokeWidth=".7" strokeDasharray="2 3" />
      <path d="M42 4 46 10 42 16 38 10Z" fill="url(#jdGold)" />
      <path d="M42 68 46 74 42 80 38 74Z" fill="url(#jdGold)" />
      <path d="M4 42 10 38 16 42 10 46Z" fill="url(#jdGold)" />
      <path d="M68 42 74 38 80 42 74 46Z" fill="url(#jdGold)" />
      <path d="M18 24c6-8 14-12 24-12M66 60c-6 8-14 12-24 12" fill="none" stroke="url(#jdGold)" strokeWidth="1" strokeLinecap="round" />
      <text x="18" y="57" fill="url(#jdGold)" fontFamily="var(--font-display), Georgia, serif" fontSize="43" fontWeight="500">J</text>
      <text x="36" y="58" fill="#f4efe4" fontFamily="var(--font-display), Georgia, serif" fontSize="39" fontWeight="500">D</text>
      <path d="M23 61c10 5 25 5 38-1" fill="none" stroke="url(#jdGold)" strokeWidth="1" strokeLinecap="round" />
    </svg>
  );
}

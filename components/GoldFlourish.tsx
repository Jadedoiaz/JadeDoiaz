export function GoldFlourish({ compact = false }: { compact?: boolean }) {
  return (
    <svg
      className={compact ? "gold-flourish gold-flourish-compact" : "gold-flourish"}
      viewBox="0 0 1200 160"
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <defs>
        <linearGradient id="flourishGold" x1="0" x2="1">
          <stop offset="0" stopColor="#7e5724" stopOpacity="0" />
          <stop offset="0.15" stopColor="#d6a956" stopOpacity="0.75" />
          <stop offset="0.5" stopColor="#f2cf83" stopOpacity="0.9" />
          <stop offset="0.85" stopColor="#d6a956" stopOpacity="0.75" />
          <stop offset="1" stopColor="#7e5724" stopOpacity="0" />
        </linearGradient>
        <filter id="softGlow" x="-20%" y="-100%" width="140%" height="300%">
          <feGaussianBlur stdDeviation="4" result="blur" />
          <feMerge><feMergeNode in="blur" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
      </defs>
      <path d="M-40 126 C150 45 205 145 360 98 C470 65 495 22 555 54 C602 79 565 122 515 114 C470 107 493 72 525 62 C594 41 632 121 729 124 C850 127 924 39 1240 82" fill="none" stroke="url(#flourishGold)" strokeWidth="1.5" />
      <path d="M-30 105 C145 67 238 159 385 113 C514 72 544 42 602 76 C649 105 616 134 573 121 C535 110 554 82 583 76 C645 64 687 132 782 125 C914 116 990 53 1230 60" fill="none" stroke="url(#flourishGold)" strokeWidth="0.9" opacity="0.75" />
      <path d="M-30 138 C168 91 240 151 398 132 C548 114 606 78 671 112 C716 136 699 152 657 139 C620 126 646 104 678 108 C748 116 780 149 866 129 C978 103 1066 74 1230 102" fill="none" stroke="url(#flourishGold)" strokeWidth="0.65" opacity="0.55" />
      <circle cx="209" cy="98" r="3" fill="#d9aa59" filter="url(#softGlow)" />
      <circle cx="603" cy="77" r="4" fill="#e4bd70" filter="url(#softGlow)" />
      <circle cx="1042" cy="75" r="3" fill="#edcf8c" filter="url(#softGlow)" />
    </svg>
  );
}

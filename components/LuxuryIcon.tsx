type IconName = "book" | "brain" | "heart" | "search" | "cap" | "quote" | "mail" | "shield" | "spark";

export function LuxuryIcon({ name }: { name: IconName }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 1.5, strokeLinecap: "round" as const, strokeLinejoin: "round" as const };
  return (
    <svg className="luxury-icon" viewBox="0 0 32 32" aria-hidden="true">
      {name === "book" && <><path {...common} d="M5 7.5c4-1.8 7.4-1.2 11 1.5v17c-3.6-2.7-7-3.3-11-1.5z"/><path {...common} d="M27 7.5c-4-1.8-7.4-1.2-11 1.5v17c3.6-2.7 7-3.3 11-1.5z"/><path {...common} d="M16 9v17"/></>}
      {name === "brain" && <><path {...common} d="M13 7a4 4 0 0 0-6.4 3.2A4.3 4.3 0 0 0 5 18.4 4.5 4.5 0 0 0 9.5 23H13z"/><path {...common} d="M19 7a4 4 0 0 1 6.4 3.2 4.3 4.3 0 0 1 1.6 8.2 4.5 4.5 0 0 1-4.5 4.6H19z"/><path {...common} d="M13 10c-2 0-3 1.4-3 3M19 10c2 0 3 1.4 3 3M13 17c-2 0-3 1.2-3 3M19 17c2 0 3 1.2 3 3M16 6v20"/></>}
      {name === "heart" && <path {...common} d="M16 26S5 19.2 5 11.7C5 7.8 8 5 11.6 5c2.1 0 3.7 1 4.4 2.4C16.7 6 18.3 5 20.4 5 24 5 27 7.8 27 11.7 27 19.2 16 26 16 26z"/>}
      {name === "search" && <><circle {...common} cx="14" cy="14" r="8"/><path {...common} d="m20 20 7 7"/></>}
      {name === "cap" && <><path {...common} d="m3 12 13-7 13 7-13 7z"/><path {...common} d="M8 15v7c5 3 11 3 16 0v-7M29 12v8"/></>}
      {name === "quote" && <><path {...common} d="M6 9h8v8H9c0 4 2 6 5 7"/><path {...common} d="M18 9h8v8h-5c0 4 2 6 5 7"/></>}
      {name === "mail" && <><rect {...common} x="4" y="7" width="24" height="18" rx="1"/><path {...common} d="m5 9 11 9L27 9"/></>}
      {name === "shield" && <><path {...common} d="M16 3 27 7v8c0 7-4.7 11.3-11 14C9.7 26.3 5 22 5 15V7z"/><path {...common} d="m11 16 3 3 7-8"/></>}
      {name === "spark" && <><path {...common} d="M16 3c1 7 3 11 10 13-7 2-9 6-10 13-1-7-3-11-10-13 7-2 9-6 10-13z"/><path {...common} d="M25 4v5M22.5 6.5h5"/></>}
    </svg>
  );
}

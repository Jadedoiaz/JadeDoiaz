import { JDMonogram } from "./JDMonogram";

export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`brand ${compact ? "brand-compact" : ""}`} aria-label="JadeDoiaz.com">
      <JDMonogram />
      <span className="brand-copy">
        <strong>JadeDoiaz.com</strong>
        {!compact && <small>Scholarship · Empowerment · Intimacy</small>}
      </span>
    </span>
  );
}

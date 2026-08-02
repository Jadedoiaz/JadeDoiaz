export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="brand" aria-label="JadeDoiaz.com">
      <strong>JadeDoiaz.com</strong>
      {!compact && <small>Scholarship · Empowerment · Intimacy</small>}
    </span>
  );
}

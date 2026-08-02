export function Logo({ compact = false }: { compact?: boolean }) {
  return (
    <span className="brand" aria-label="Jade Doiaz home">
      <span className="brand-mark" aria-hidden="true">
        <span>J</span>
      </span>
      {!compact && (
        <span className="brand-copy">
          <strong>Jade Doiaz</strong>
          <small>Intimacy, studied.</small>
        </span>
      )}
    </span>
  );
}

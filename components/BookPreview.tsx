import Link from "next/link";

export function BookPreview() {
  return (
    <div className="book-preview">
      <div className="preview-cover">
        <span className="eyebrow">A research-backed guide</span>
        <span className="preview-title">The Intelligent Dominant</span>
        <span className="preview-rule" />
        <span className="preview-subtitle">Power, ethics &amp; intimacy</span>
        <span className="preview-author">Jade Doiaz</span>
      </div>
      <div className="preview-page preview-page-one"><span>01</span><p>Leadership begins where coercion ends.</p></div>
      <div className="preview-page preview-page-two"><span>02</span><p>Ethical power remains accountable to consent.</p></div>
      <Link href="/book" className="preview-open">Open guide <span aria-hidden="true">↗</span></Link>
    </div>
  );
}

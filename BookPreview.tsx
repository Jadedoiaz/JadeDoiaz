import Link from "next/link";

export function BookPreview() {
  return (
    <div className="book-preview">
      <div className="preview-cover">
        <span className="eyebrow">A Jade Doiaz field guide</span>
        <span className="preview-title">The Architecture of Intimacy</span>
        <span className="preview-rule" />
        <span className="preview-subtitle">Communication, consent, trust &amp; desire</span>
      </div>
      <div className="preview-page preview-page-one">
        <span>01</span>
        <p>Safety is not the absence of risk. It is the presence of agency.</p>
      </div>
      <div className="preview-page preview-page-two">
        <span>02</span>
        <p>Language turns private assumptions into shared agreements.</p>
      </div>
      <Link href="/book" className="preview-open">
        Open guide <span aria-hidden="true">↗</span>
      </Link>
    </div>
  );
}

import Link from "next/link";
import { JDMonogram } from "./JDMonogram";

export function BookPreview() {
  return (
    <div className="book-preview">
      <div className="preview-pages" aria-hidden="true"><span /><span /><span /></div>
      <Link href="/book" className="preview-cover" aria-label="Open The Architecture of Intimacy interactive guide">
        <JDMonogram />
        <span className="eyebrow">An interactive educational guide</span>
        <span className="preview-title">The Architecture<br />of Intimacy</span>
        <span className="preview-rule" />
        <span className="preview-subtitle">Agency · Communication · Trust</span>
        <span className="preview-author">Jade Doiaz</span>
      </Link>
      <Link href="/book" className="preview-open">Open guide <span aria-hidden="true">↗</span></Link>
    </div>
  );
}

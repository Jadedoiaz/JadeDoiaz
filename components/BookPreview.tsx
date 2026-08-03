import Link from "next/link";
import { JDMonogram } from "./JDMonogram";

export function BookPreview() {
  return (
    <div className="book-preview">
      <div className="preview-pages" aria-hidden="true"><span /><span /><span /></div>
      <Link href="/book" className="preview-cover" aria-label="Open The Intelligent Dominant interactive guide">
        <JDMonogram />
        <span className="eyebrow">A research-backed guide</span>
        <span className="preview-title">The Intelligent<br />Dominant</span>
        <span className="preview-rule" />
        <span className="preview-subtitle">Power · Ethics · Intimacy</span>
        <span className="preview-author">Jade Doiaz</span>
      </Link>
      <Link href="/book" className="preview-open">Open guide <span aria-hidden="true">↗</span></Link>
    </div>
  );
}

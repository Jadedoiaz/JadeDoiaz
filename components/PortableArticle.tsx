import type { ReactNode } from "react";

type Span = { _key?: string; _type?: string; text?: string; marks?: string[] };
type MarkDef = { _key?: string; _type?: string; href?: string };
type Block = { _key?: string; _type?: string; style?: string; listItem?: string; children?: Span[]; markDefs?: MarkDef[]; url?: string; alt?: string };

function renderSpan(span: Span, definitions: MarkDef[]) {
  let node: ReactNode = span.text ?? "";
  for (const mark of span.marks ?? []) {
    if (mark === "strong") node = <strong key={`${span._key}-strong`}>{node}</strong>;
    else if (mark === "em") node = <em key={`${span._key}-em`}>{node}</em>;
    else {
      const definition = definitions.find((item) => item._key === mark);
      if (definition?.href) node = <a key={`${span._key}-${mark}`} href={definition.href} target={definition.href.startsWith("http") ? "_blank" : undefined} rel={definition.href.startsWith("http") ? "noreferrer noopener" : undefined}>{node}</a>;
    }
  }
  return <span key={span._key ?? span.text}>{node}</span>;
}

function renderBlock(block: Block) {
  if (block._type === "image" && block.url) return <figure key={block._key}><img src={block.url} alt={block.alt ?? "Article illustration"} /><figcaption>{block.alt}</figcaption></figure>;
  const children = (block.children ?? []).map((span) => renderSpan(span, block.markDefs ?? []));
  if (block.style === "h2") return <h2 key={block._key}>{children}</h2>;
  if (block.style === "h3") return <h3 key={block._key}>{children}</h3>;
  if (block.style === "blockquote") return <blockquote key={block._key}>{children}</blockquote>;
  return <p key={block._key}>{children}</p>;
}

export function PortableArticle({ value }: { value: unknown[] }) {
  const blocks = value as Block[];
  const output: ReactNode[] = [];
  for (let index = 0; index < blocks.length; index++) {
    const block = blocks[index];
    if (!block.listItem) { output.push(renderBlock(block)); continue; }
    const ordered = block.listItem === "number";
    const items: ReactNode[] = [];
    while (index < blocks.length && blocks[index].listItem === block.listItem) {
      const item = blocks[index];
      items.push(<li key={item._key}>{(item.children ?? []).map((span) => renderSpan(span, item.markDefs ?? []))}</li>);
      index++;
    }
    index--;
    output.push(ordered ? <ol key={`list-${index}`}>{items}</ol> : <ul key={`list-${index}`}>{items}</ul>);
  }
  return <>{output}</>;
}

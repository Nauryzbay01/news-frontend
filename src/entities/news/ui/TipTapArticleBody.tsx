import type { ReactNode } from "react";

import type { TipTapContent } from "@/entities/news/model/types";
import { resolveMediaUrl } from "@/shared/lib/media-url";

type TipTapMark = { type: string; attrs?: Record<string, unknown> };
type TipTapNode = {
  type?: string;
  text?: string;
  marks?: TipTapMark[];
  attrs?: Record<string, unknown>;
  content?: TipTapNode[];
};

function getDocumentNodes(content: TipTapContent): TipTapNode[] {
  if (typeof content === "string") {
    return [{ type: "paragraph", content: [{ type: "text", text: content }] }];
  }
  if (Array.isArray(content)) {
    return content as TipTapNode[];
  }
  if (content && typeof content === "object") {
    const doc = content as TipTapNode;
    return doc.content ?? [];
  }
  return [];
}

function applyMarks(text: string, marks?: TipTapMark[]): ReactNode {
  let node: ReactNode = text;
  if (!marks?.length) return node;

  for (const mark of marks) {
    switch (mark.type) {
      case "bold":
        node = <strong>{node}</strong>;
        break;
      case "italic":
        node = <em>{node}</em>;
        break;
      case "underline":
        node = <u>{node}</u>;
        break;
      case "strike":
        node = <s>{node}</s>;
        break;
      case "code":
        node = <code>{node}</code>;
        break;
      case "link": {
        const href =
          typeof mark.attrs?.href === "string" ? mark.attrs.href : "#";
        node = (
          <a href={href} target="_blank" rel="noopener noreferrer">
            {node}
          </a>
        );
        break;
      }
      default:
        break;
    }
  }
  return node;
}

function renderQuoteBody(node: TipTapNode, key: string) {
  return node.content?.map((child, index) =>
    renderNode(child, `${key}-q-${index}`),
  );
}

function renderFeaturedQuote(node: TipTapNode, key: string) {
  const attribution =
    typeof node.attrs?.attribution === "string"
      ? node.attrs.attribution.trim()
      : "";
  const avatarRaw = node.attrs?.avatarSrc;
  const avatarSrc =
    typeof avatarRaw === "string" && avatarRaw ? avatarRaw : null;
  const body = renderQuoteBody(node, key);

  return (
    <blockquote
      key={key}
      className="article-quote article-quote--featured"
      data-type="featured-quote"
    >
      <div className="article-quote-frame">
        {avatarSrc ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            className="article-quote__avatar"
            src={resolveMediaUrl(avatarSrc)}
            alt=""
            loading="lazy"
          />
        ) : null}
        <div className="article-quote__text">
          <div className="article-quote__body">{body}</div>
          {attribution ? (
            <span className="article-quote__attribution">{attribution}</span>
          ) : null}
        </div>
      </div>
    </blockquote>
  );
}

function renderPullQuote(node: TipTapNode, key: string) {
  const attribution =
    typeof node.attrs?.attribution === "string"
      ? node.attrs.attribution.trim()
      : "";
  const body = renderQuoteBody(node, key);

  return (
    <blockquote
      key={key}
      className="article-quote article-quote--pull"
      data-type="pull-quote"
    >
      <div className="article-quote-frame">
        <div className="article-quote__body">{body}</div>
        {attribution ? (
          <span className="article-quote__attribution">{attribution}</span>
        ) : null}
      </div>
    </blockquote>
  );
}

function renderNode(node: TipTapNode, key: string | number): ReactNode {
  const children = node.content?.map((child, index) =>
    renderNode(child, `${key}-${index}`),
  );

  switch (node.type) {
    case "doc":
      return <>{children}</>;
    case "paragraph": {
      const align = node.attrs?.textAlign;
      const style =
        align === "center" || align === "right" || align === "justify"
          ? { textAlign: align as "center" | "right" | "justify" }
          : undefined;
      return (
        <p key={key} className="tiptap-p" style={style}>
          {children}
        </p>
      );
    }
    case "heading": {
      const level = Math.min(Math.max(Number(node.attrs?.level) || 2, 1), 6);
      const Tag = `h${level}` as "h1" | "h2" | "h3" | "h4" | "h5" | "h6";
      return (
        <Tag key={key} className="tiptap-heading">
          {children}
        </Tag>
      );
    }
    case "text":
      return <span key={key}>{applyMarks(node.text ?? "", node.marks)}</span>;
    case "hardBreak":
      return <br key={key} />;
    case "bulletList":
      return (
        <ul key={key} className="tiptap-list">
          {children}
        </ul>
      );
    case "orderedList":
      return (
        <ol key={key} className="tiptap-list">
          {children}
        </ol>
      );
    case "listItem":
      return <li key={key}>{children}</li>;
    case "blockquote":
      return (
        <blockquote key={key} className="tiptap-quote">
          {children}
        </blockquote>
      );
    case "image": {
      const rawSrc = node.attrs?.src;
      if (typeof rawSrc !== "string" || !rawSrc) return null;
      const alt = typeof node.attrs?.alt === "string" ? node.attrs.alt : "";
      return (
        <figure key={key} className="tiptap-figure">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={resolveMediaUrl(rawSrc)}
            alt={alt}
            className="tiptap-image"
            loading="lazy"
          />
        </figure>
      );
    }
    case "featuredQuote":
      return renderFeaturedQuote(node, String(key));
    case "pullQuote":
      return renderPullQuote(node, String(key));
    default:
      if (children?.length) {
        return <div key={key}>{children}</div>;
      }
      return null;
  }
}

type Props = {
  content: TipTapContent;
};

export function TipTapArticleBody({ content }: Props) {
  const nodes = getDocumentNodes(content);

  if (nodes.length === 0) {
    return null;
  }

  return (
    <div className="tiptap-body">
      {nodes.map((node, index) => renderNode(node, index))}
    </div>
  );
}

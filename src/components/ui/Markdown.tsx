import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";

/** Renders author-written Markdown. Raw HTML is not allowed (react-markdown default), links open safely. */
export default function Markdown({ children, className = "" }: { children: string; className?: string }) {
  return (
    <div className={`prose-dy ${className}`}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        rehypePlugins={[rehypeSlug]}
        components={{
          a: ({ href, children }) => {
            const ext = /^https?:\/\//.test(href ?? "");
            return <a href={href} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{children}</a>;
          },
          // eslint-disable-next-line @next/next/no-img-element
          img: ({ src, alt }) => (typeof src === "string" ? <img src={src} alt={alt ?? ""} loading="lazy" className="rounded-xl border border-line" /> : null),
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}

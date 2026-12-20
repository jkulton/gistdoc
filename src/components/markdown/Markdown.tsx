import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { Link } from "../link";
import CodeBlock from "./CodeBlock";

interface MarkdownProps {
  document: string;
}

export default function Markdown({ document }: MarkdownProps) {
  return (
    <div className="markdown-body">
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          a: ({ node, ...props }) => {
            // Footnote back-links: show "↩" as text, not as an emoji
            // (U+FE0E asks for the text presentation, as GitHub does).
            if ("data-footnote-backref" in props) {
              return <Link {...props}>{"↩︎"}</Link>;
            }
            return <Link {...props} />;
          },
          pre: CodeBlock,
        }}
      >
        {document}
      </ReactMarkdown>
    </div>
  );
}

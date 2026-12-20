import { lazy, ReactElement, Suspense } from "react";

const SyntaxHighlighter = lazy(
  () => import("../syntax-highlighter/syntax-highlighter")
);

/**
 * Renders fenced code blocks. Used as react-markdown's `pre` component:
 * since react-markdown 9 the `code` component no longer says whether it is
 * inline, so block code is handled at the `pre` level instead and inline
 * `code` keeps the default rendering.
 */
export default function CodeBlock({ children }: { children?: ReactElement }) {
  const { className, children: code } = (children?.props ?? {}) as {
    className?: string;
    children?: unknown;
  };

  if (!code) {
    return null;
  }

  const language = className?.replace("language-", "");
  const codeToParse = String(code);

  return (
    <pre>
      <code className={className}>
        {language ? (
          <Suspense fallback={codeToParse}>
            <SyntaxHighlighter language={language} code={codeToParse} />
          </Suspense>
        ) : (
          codeToParse
        )}
      </code>
    </pre>
  );
}

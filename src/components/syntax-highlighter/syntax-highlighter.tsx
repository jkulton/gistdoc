// highlight.js's "common" bundle (~37 popular languages), plus a few extras.
// This whole module is lazy-loaded (see CodeBlock.tsx), so pages without
// code blocks never download it. Register more languages the same way.
// Token colors live in styles/globals.css.
import hljs from "highlight.js/lib/common";
import dart from "highlight.js/lib/languages/dart";
import dockerfile from "highlight.js/lib/languages/dockerfile";
import elixir from "highlight.js/lib/languages/elixir";
import haskell from "highlight.js/lib/languages/haskell";
import nginx from "highlight.js/lib/languages/nginx";
import powershell from "highlight.js/lib/languages/powershell";
import scala from "highlight.js/lib/languages/scala";

Object.entries({
  dart,
  dockerfile,
  elixir,
  haskell,
  nginx,
  powershell,
  scala,
}).forEach(([name, language]) => hljs.registerLanguage(name, language));

export interface SyntaxHighlighterProps {
  code: string;
  language: string;
}

export default function SyntaxHighlighter({
  language,
  code = "",
}: SyntaxHighlighterProps) {
  const text = code.trimEnd();

  // Unknown languages render as plain text.
  if (!hljs.getLanguage(language)) return <>{text}</>;

  // highlight.js escapes the code, so its output is safe to inject.
  const { value } = hljs.highlight(text, { language, ignoreIllegals: true });
  return <span dangerouslySetInnerHTML={{ __html: value }} />;
}

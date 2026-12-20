import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import Markdown from "./Markdown";

const render = (document: string) =>
  renderToStaticMarkup(<Markdown document={document} />);

describe("Markdown", () => {
  it("wraps output in .markdown-body", () => {
    expect(render("# Title")).toBe(
      '<div class="markdown-body"><h1>Title</h1></div>'
    );
  });

  it("supports GitHub-flavored tables, task lists and strikethrough", () => {
    const html = render(
      "| a | b |\n| - | - |\n| 1 | 2 |\n\n- [x] done\n\n~~gone~~"
    );
    expect(html).toContain("<table>");
    expect(html).toContain('type="checkbox"');
    expect(html).toContain("<del>gone</del>");
  });

  it("renders footnote back-links as a text arrow, not an emoji", () => {
    const html = render("Claim.[^1]\n\n[^1]: Source.");
    expect(html).toContain("data-footnote-backref");
    expect(html).toContain("↩︎</a>");
  });

  it("keeps inline code as plain <code>", () => {
    expect(render("Use `npm test`.")).toContain("<code>npm test</code>");
  });

  it("renders fenced code blocks inside <pre><code>", () => {
    // The highlighter is lazy-loaded, so a static render shows the plain
    // code (the Suspense fallback); highlighting is tested separately.
    const html = render("```js\nconst x = 1;\n```");
    expect(html).toMatch(/<pre><code class="language-js">.*const x = 1;/s);
  });

  it("renders unlabeled code blocks as plain text", () => {
    expect(render("```\nplain\n```")).toBe(
      '<div class="markdown-body"><pre><code>plain\n</code></pre></div>'
    );
  });

  it("does not render raw HTML from the gist", () => {
    const html = render('<img src=x onerror="alert(1)">');
    expect(html).not.toContain("<img");
  });
});

import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import SyntaxHighlighter from "./syntax-highlighter";

const render = (language: string, code: string) =>
  renderToStaticMarkup(<SyntaxHighlighter language={language} code={code} />);

describe("SyntaxHighlighter", () => {
  it("highlights a common language", () => {
    expect(render("js", "const x = 1;")).toContain(
      '<span class="hljs-keyword">const</span>'
    );
  });

  it("highlights the extra registered languages", () => {
    expect(render("dockerfile", "FROM node")).toContain("hljs-keyword");
    expect(render("elixir", "defmodule Foo do end")).toContain("hljs-keyword");
  });

  it("renders unknown languages as plain, escaped text", () => {
    expect(render("not-a-language", "<b>hi</b>\n")).toBe("&lt;b&gt;hi&lt;/b&gt;");
  });

  it("escapes HTML in highlighted code", () => {
    const html = render("html", "<script>alert(1)</script>");
    expect(html).not.toContain("<script>");
    expect(html).toContain("&lt;");
  });
});

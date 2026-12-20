import { describe, expect, it } from "vitest";
import { findMarkdownFile } from "./utility";

describe("findMarkdownFile", () => {
  it("finds .md and .markdown files, case-insensitively", () => {
    expect(findMarkdownFile(["a.js", "post.md"])).toBe("post.md");
    expect(findMarkdownFile(["POST.MARKDOWN"])).toBe("POST.MARKDOWN");
  });

  it("returns the first markdown file", () => {
    expect(findMarkdownFile(["one.md", "two.md"])).toBe("one.md");
  });

  it("ignores names that merely contain 'md'", () => {
    expect(findMarkdownFile(["notes.mdx", "md.txt", "readme"])).toBeUndefined();
  });

  it("returns undefined for no files", () => {
    expect(findMarkdownFile([])).toBeUndefined();
  });
});

import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import type { Gist, GithubComment, GithubUser } from "../../types/github";
import GistDocument from "./gist-document";

const user = {
  login: "octocat",
  avatar_url: "https://avatars.example/u/1?v=4",
  html_url: "https://github.com/octocat",
} as GithubUser;

const gist = (files: Record<string, string>) =>
  ({
    html_url: "https://gist.github.com/abc123",
    updated_at: "2026-12-19T15:04:00Z",
    owner: user,
    files: Object.fromEntries(
      Object.entries(files).map(([filename, content]) => [
        filename,
        { filename, content },
      ])
    ),
  }) as unknown as Gist;

const comment = {
  id: 42,
  body: "Nice **post**",
  created_at: "2026-12-18T15:04:00Z",
  user,
} as GithubComment;

describe("GistDocument", () => {
  it("renders the gist's markdown file, byline and comments", () => {
    const html = renderToStaticMarkup(
      <GistDocument
        gistData={gist({ "script.js": "ignored", "post.md": "# Hello" })}
        commentData={[comment]}
      />
    );
    expect(html).toContain("<h1>Hello</h1>");
    expect(html).not.toContain("ignored");
    // Byline: author and date
    expect(html).toContain('class="byline"');
    expect(html).toContain(">Dec 19, 2026</a>");
    // Comments: heading, markdown body, permalink and call to action
    expect(html).toContain("Comments (1)");
    expect(html).toContain("<strong>post</strong>");
    expect(html).toContain("https://gist.github.com/abc123#gistcomment-42");
    expect(html).toContain("Comment on GitHub");
    // Commenting happens on GitHub, in a new tab so the post stays open.
    expect(html).toMatch(/<a href="https:\/\/gist.github.com\/abc123" target="_blank" rel="noreferrer"/);
  });

  it("can hide the byline and comments (as the home page does)", () => {
    const html = renderToStaticMarkup(
      <GistDocument
        gistData={gist({ "post.md": "# Hello" })}
        showMeta={false}
        showComments={false}
      />
    );
    expect(html).toContain("<h1>Hello</h1>");
    expect(html).not.toContain("byline");
    expect(html).not.toContain("Comment on GitHub");
  });

  it("explains when a gist has no markdown file", () => {
    const html = renderToStaticMarkup(
      <GistDocument gistData={gist({ "script.js": "x" })} />
    );
    expect(html).toContain("Unsupported gist");
  });
});

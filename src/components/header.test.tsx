import { renderToStaticMarkup } from "react-dom/server";
import { describe, expect, it } from "vitest";
import Header from "./header";

describe("Header", () => {
  it("shows the Gistdoc wordmark and nav links on the home page", () => {
    const html = renderToStaticMarkup(<Header />);
    expect(html).toMatch(/<\/svg>Gistdoc<\/a>/);
    expect(html).toContain("Changelog");
    expect(html).toContain("GitHub");
  });

  it("shows only the logo elsewhere, with a label for screen readers", () => {
    const html = renderToStaticMarkup(<Header variant="minimal" />);
    expect(html).toContain('aria-label="Gistdoc home"');
    expect(html).not.toMatch(/>Gistdoc</);
    expect(html).not.toContain("Changelog");
  });

  it("always includes the theme toggle", () => {
    expect(renderToStaticMarkup(<Header variant="minimal" />)).toContain(
      "theme-toggle"
    );
  });
});

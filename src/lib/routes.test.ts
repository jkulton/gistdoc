import { describe, expect, it } from "vitest";
import { matchRoute } from "./routes";

describe("matchRoute", () => {
  it("routes / to the home page", () => {
    expect(matchRoute("/")).toEqual({ page: "home" });
    expect(matchRoute("")).toEqual({ page: "home" });
  });

  it("routes /:gist_id to a gist", () => {
    expect(matchRoute("/abc123")).toEqual({ page: "gist", gistId: "abc123" });
    expect(matchRoute("/abc123/")).toEqual({ page: "gist", gistId: "abc123" });
  });

  it("routes /:username/:gist_id to the gist and normalizes the URL", () => {
    expect(matchRoute("/octocat/abc123")).toEqual({
      page: "gist",
      gistId: "abc123",
      canonicalPath: "/abc123",
    });
  });

  it("treats deeper paths as not found", () => {
    expect(matchRoute("/a/b/c")).toEqual({ page: "not-found" });
  });
});

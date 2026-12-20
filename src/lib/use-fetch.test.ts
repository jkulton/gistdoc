import { afterEach, describe, expect, it, vi } from "vitest";
import { fetchJSON } from "./use-fetch";

const respond = (status: number, body: unknown = {}) =>
  Promise.resolve(new Response(JSON.stringify(body), { status }));

afterEach(() => {
  vi.unstubAllGlobals();
});

describe("fetchJSON", () => {
  it("caches successful responses so GitHub is only asked once", async () => {
    const fetch = vi.fn(() => respond(200, { id: 1 }));
    vi.stubGlobal("fetch", fetch);

    await expect(fetchJSON("/ok")).resolves.toEqual({ id: 1 });
    await expect(fetchJSON("/ok")).resolves.toEqual({ id: 1 });
    expect(fetch).toHaveBeenCalledTimes(1);
  });

  it("rejects on HTTP errors and doesn't cache them, so a retry refetches", async () => {
    const fetch = vi
      .fn()
      .mockImplementationOnce(() => respond(404))
      .mockImplementationOnce(() => respond(200, { id: 2 }));
    vi.stubGlobal("fetch", fetch);

    await expect(fetchJSON("/flaky")).rejects.toThrow("404");
    await expect(fetchJSON("/flaky")).resolves.toEqual({ id: 2 });
    expect(fetch).toHaveBeenCalledTimes(2);
  });
});

import { defineConfig } from "vitest/config";

// JSX is compiled by Vite's built-in transform (see "jsx" in tsconfig.json),
// so no plugins are needed. Add @vitejs/plugin-react if you want
// Fast Refresh in dev instead of full-page reloads.
export default defineConfig({
  test: {
    // Tests run in Node and render components to HTML strings with
    // react-dom/server, so no browser emulation (jsdom) is needed.
    // A fixed time zone keeps date formatting the same on every machine.
    env: { TZ: "UTC" },
  },
});

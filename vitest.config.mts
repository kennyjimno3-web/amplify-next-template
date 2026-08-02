import codspeedPlugin from "@codspeed/vitest-plugin";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [codspeedPlugin()],
  esbuild: {
    jsx: "automatic",
  },
  test: {
    environment: "node",
    benchmark: {
      include: ["bench/**/*.bench.{ts,tsx}"],
    },
  },
});

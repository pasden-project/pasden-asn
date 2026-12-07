import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: process.env.VITE_BASE_PATH || "/",
  plugins: [react()],
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          const norm = id.replace(/\\/g, "/");
          if (
            norm.includes("node_modules/react") ||
            norm.includes("node_modules/scheduler")
          ) {
            return "vendor-react";
          }
          if (norm.includes("pack02-text") || norm.includes("pack03-text")) {
            return "questions-p02-03";
          }
          if (norm.includes("pack04-text") || norm.includes("pack05-text")) {
            return "questions-p04-05";
          }
          if (norm.includes("pack06-text") || norm.includes("pack07-text")) {
            return "questions-p06-07";
          }
          if (norm.includes("pack08-text") || norm.includes("pack09-text")) {
            return "questions-p08-09";
          }
          if (norm.includes("pack10-text") || norm.includes("pack11-text")) {
            return "questions-p10-11";
          }
          if (norm.includes("pack12-text") || norm.includes("pack13-text")) {
            return "questions-p12-13";
          }
          if (
            norm.includes("twk-pack1") ||
            norm.includes("tiu-pack1") ||
            norm.includes("tkp-pack1") ||
            norm.includes("hots-pack2") ||
            norm.includes("tiuPackBuilder")
          ) {
            return "questions-p01-core";
          }
          return undefined;
        },
      },
    },
  },
  test: {
    environment: "node",
    include: ["src/tests/**/*.test.ts"],
  },
});

/// <reference types="vitest/config" />
import { readFileSync } from "node:fs";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

const { version } = JSON.parse(readFileSync(new URL("./package.json", import.meta.url), "utf-8")) as { version: string };

export default defineConfig({
  plugins: [react()],
  define: {
    // Shown on the About dialog so it's clear which release is live.
    __APP_VERSION__: JSON.stringify(version),
  },
  server: {
    port: 3000,
  },
  build: {
    // Firebase Hosting serves this folder (see firebase.json).
    outDir: "build",
  },
  test: {
    environment: "jsdom",
    setupFiles: "./src/setupTests.ts",
  },
});

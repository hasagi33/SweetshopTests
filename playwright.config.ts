import { defineConfig } from "@playwright/test";

export default defineConfig({
    testDir: "./tests",
    use: {
        baseURL: "https://sweetshop.netlify.app",
        headless: true,
        viewport: { width: 1280, height: 720 },
        actionTimeout: 10000,
        navigationTimeout: 15000,
    },
    reporter: [["list"], ["html", { open: "never" }]],
});

import react from "@vitejs/plugin-react-swc";
import path from "path";
import { defineConfig } from "vitest/config";

export default defineConfig({
  plugins: [react()],

  resolve: {
    dedupe: ["react", "react-dom"],
    alias: {
      "@admin": path.resolve(__dirname, "src/domains/admin"),
      "@animals": path.resolve(__dirname, "src/domains/animals"),
      "@auth": path.resolve(__dirname, "src/domains/auth"),
      "@auth-profile": path.resolve(__dirname, "src/domains/auth/auth-profile"),
      "@dashboard": path.resolve(__dirname, "src/domains/dashboard"),
      "@matches": path.resolve(__dirname, "src/domains/matches"),
      "@players": path.resolve(__dirname, "src/domains/players"),
      "@shared": path.resolve(__dirname, "src/shared"),
    },
  },

  test: {
    globals: true,
    environment: "jsdom",
    setupFiles: ["./src/setupTests.js"],
    server: {
      deps: {
        inline: ["@youngduck/yd-ui"],
      },
    },
    // 단위/컴포넌트 테스트만 대상 (Playwright e2e/**는 `pnpm test:e2e`로 별도 실행)
    include: ["src/**/*.{test,spec}.{ts,tsx}"],
    coverage: {
      provider: "v8",
      reporter: ["text", "json", "html"],
      exclude: [
        "node_modules/",
        "dist/",
        "src/setupTests.js",
        "src/assets/**",
        "src/pages/**",
        "src/public/**",
        "**/*.test.{ts,tsx}",
        "**/*.spec.{ts,tsx}",
        "**/*.stories.{ts,tsx}",
        "**/*.d.ts",
        "**/*Style.{ts,tsx}",
        "**/*ErrorFallback.{ts,tsx}",
        "**/*Loading.{ts,tsx}",
        "**/*Handler.{ts,tsx}",
        "**/index.{ts,tsx}",
        "src/main.tsx",
        "src/vite-env.d.ts",
        "vitest.config.ts",
        "vite.config.ts",
        "src/style/**",
        "build/",
        "coverage/",
      ],
      include: ["src/**/*.{ts,tsx}"],
      thresholds: {
        global: {
          branches: 50,
          functions: 50,
          lines: 50,
          statements: 50,
        },
      },
    },
  },
});

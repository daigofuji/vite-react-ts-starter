import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ mode }) => {
  // .env files aren't in process.env inside this config; loadEnv reads them
  // plus real env vars (CI), with real env vars taking precedence.
  const env = loadEnv(mode, process.cwd());

  // Default: GitHub Pages project site at /<repo-name>/ in CI, "/" locally.
  // Override with VITE_BASE (e.g. "/" for a custom domain or a user.github.io repo).
  // `||` not `??`: an unset GitHub Actions variable arrives as "", not undefined.
  const repoName = process.env.GITHUB_REPOSITORY?.split("/")[1];
  const defaultBase = process.env.CI && repoName ? `/${repoName}/` : "/";
  const base = env.VITE_BASE || defaultBase;

  if (!base.startsWith("/") || !base.endsWith("/")) {
    throw new Error(
      `VITE_BASE must start and end with "/" (got "${base}"). Check .env.local or the VITE_BASE repo variable.`,
    );
  }

  return {
    plugins: [react(), tailwindcss()],
    base,
  };
});

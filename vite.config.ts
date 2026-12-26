import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { componentTagger } from "lovable-tagger";

// https://vitejs.dev/config/
export default defineConfig(({ mode, isSsrBuild }) => ({
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), mode === "development" && componentTagger()].filter(Boolean),
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
  ssr: { noExternal: ["react-helmet-async"] },
  build: {
    copyPublicDir: !isSsrBuild,
    rollupOptions: isSsrBuild ? undefined : {
      output: {
        manualChunks: {
          "vendor-react": ["react", "react-dom", "react-router-dom"],
          "vendor-ui": ["framer-motion", "@radix-ui/react-accordion", "@radix-ui/react-dialog", "@radix-ui/react-tooltip"],
          "vendor-query": ["@tanstack/react-query"],
        },
      },
    },
  },
}));

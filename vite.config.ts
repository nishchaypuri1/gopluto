// import { defineConfig } from 'vite';
// import react from '@vitejs/plugin-react';

// // https://vitejs.dev/config/
// export default defineConfig({
//   plugins: [react()],
//   optimizeDeps: {
//     exclude: ['lucide-react'],
//   },
// });
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';

export default defineConfig({
  plugins: [
    react(),
    {
      name: "serve-robots-files",
      configureServer(server) {
        server.middlewares.use((req, res, next) => {
          if (req.url === "/robots.txt" || req.url === "/robots.tsx") {
            const filePath = path.resolve(__dirname, req.url.slice(1)); // removes the leading slash
            if (fs.existsSync(filePath)) {
              const content = fs.readFileSync(filePath, "utf-8");
              res.setHeader(
                "Content-Type",
                req.url.endsWith(".tsx") ? "text/jsx" : "text/plain"
              );
              res.end(content);
            } else {
              res.statusCode = 404;
              res.end(`${req.url} not found`);
            }
          } else {
            next();
          }
        });
      },
    },
  ],
  define: {
    // Define global constants for browser compatibility
    global: "globalThis",
  },
  resolve: {
    alias: {
      // Provide browser-compatible alternatives for Node.js modules
      util: "rollup-plugin-node-polyfills/polyfills/util",
      events: "rollup-plugin-node-polyfills/polyfills/events",
    },
  },
  optimizeDeps: {
    include: ["lucide-react"],
  },
});;

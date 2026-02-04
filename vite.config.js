// import { defineConfig } from "vite";
// import react from "@vitejs/plugin-react";
// import tailwindcss from "@tailwindcss/vite";
// import tsConfigPath from "vite-tsconfig-paths";
// // https://vite.dev/config/
// export default defineConfig({
//   plugins: [react(), tailwindcss(), tsConfigPath()],
// });


import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import path from "path";
import tailwindcss from "@tailwindcss/vite";
import tsConfigPath from "vite-tsconfig-paths";

export default defineConfig({
  plugins: [react(), tailwindcss(), tsConfigPath()],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "src"),
    },
  },
  server: {
    port: 7000,
    open: true
  }
});

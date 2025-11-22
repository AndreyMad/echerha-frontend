import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    host: true,
    strictPort: true,
  },
  define: {
    "process.env.REACT_APP_API_URL": JSON.stringify(process.env.VITE_API_URL || "") },
  resolve: {
    alias: {
      "@api": path.resolve(__dirname, "./src/api"),
      "@assets": path.resolve(__dirname, "./src/assets"),
      "@components": path.resolve(__dirname, "./src/components"),
      "@hooks": path.resolve(__dirname, "./src/hooks"),
      "@providers": path.resolve(__dirname, "./src/providers"),
      "@utils": path.resolve(__dirname, "./src/utils"),
      "@constants": path.resolve(__dirname, "./src/constants"),
      "@pages": path.resolve(__dirname, "./src/pages"),
      "@stores": path.resolve(__dirname, "./src/stores"),
      "@dto": path.resolve(__dirname, "./src/dto"),
      "@types": path.resolve(__dirname, "./src/types"),
      "@helpers": path.resolve(__dirname, "./src/helpers"),
      "@layouts": path.resolve(__dirname, "./src/layouts"),
    },
  },
});

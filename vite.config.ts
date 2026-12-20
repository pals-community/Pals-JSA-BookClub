import { defineConfig, loadEnv } from "vite";
import app from "./api/index.ts";

export default defineConfig(({ mode }) => {
  Object.assign(process.env, loadEnv(mode, process.cwd(), ""));
  return {
    plugins: [
      {
        name: "ratings-api",
        configureServer(server) {
          server.middlewares.use(app);
        },
      },
    ],
  };
});

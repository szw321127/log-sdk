import { join } from "path";
import { defineConfig, loadEnv } from "vite";

export default defineConfig(({ command, mode }) => {
  // 根据当前工作目录中的 `mode` 加载 .env 文件
  // 设置第三个参数为 '' 来加载所有环境变量，而不管是否有 `VITE_` 前缀。
  const env = loadEnv(mode, process.cwd(), "");
  return {
    build: {
      lib: {
        entry: "src/index.ts",
        name: "log-sdk",
        formats: ["es", "iife", "cjs", "umd"],
        fileName: (format) => `log-sdk.${format}.js`,
      },
      rollupOptions: {
        output: {
          extend: true,
        },
      },
    },
    // vite 配置
    define: {
      __APP_ENV__: JSON.stringify(env.APP_ENV),
    },
    resolve: {
      alias: {
        "@": join(__dirname, "src"),
      },
    },
  };
});

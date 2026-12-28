import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    // Worker 的名称，可以和 GitHub 仓库名保持一致，也可自定义
    name: "my-react-app",
    // 兼容性日期，建议填写你初始化项目当天的日期，格式为 YYYY-MM-DD
    compatibilityDate: "2026-12-28",
    // 关键配置：为 React SPA 开启单页应用路由回退
    assets: {
      notFoundHandling: "single-page-application",
    },
  },
});
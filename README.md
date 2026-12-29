# CCRO's BLOG

[ccro.cc](https://ccro.cc) · Hexo 8 · Node.js 24 推荐

在 source 分支运行 `npm ci`。文章放在 source/_posts，图片放在 source/images。日期使用上海时间（YYYY-MM-DD HH:mm:ss）。已发布文章的日期和文件名决定历史链接。2021 年两篇文章由线上 HTML 恢复，正文保存在 raw 块中。

用 `npm start` 预览，用 `npm run build` 生成 public。当前主题为 themes/orbit，沿用了 Solar 的动画和图片。

## 发布

提交 source 分支后，将 public 的内容同步至独立的 gh-pages 工作树。保留 .git 和 CNAME，检查变更后提交 gh-pages。使用 `git push --atomic origin source gh-pages` 一起推送两个分支，再检查首页、归档和 atom.xml。仅推送 source 不会更新线上页面。

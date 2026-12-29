# CCRO's BLOG

[ccro.cc](https://ccro.cc) · Hexo 8 · Node.js 24 推荐

在 source 分支运行 `npm ci`。文章放在 source/_posts，图片放在 source/images。日期使用上海时间（YYYY-MM-DD HH:mm:ss）。已发布文章的日期和文件名决定历史链接。2021 年两篇文章由线上 HTML 恢复，正文保存在 raw 块中。

用 `npm start` 预览，用 `npm run build` 生成 public。当前主题为 themes/fieldnotes，使用象牙墨绿主题的静态 WebP 主图和文章插图。旧版 orbit 仍然保留。

## 发布

提交 source 分支后，将 public 的内容同步至独立的 gh-pages 工作树。保留 .git 和 CNAME，检查变更后提交 gh-pages。使用 `git push --atomic origin source gh-pages` 一起推送两个分支，再检查首页、归档和 atom.xml。仅推送 source 不会更新线上页面。

## 文章展示

新稿在 front matter 中填写 topic（例如 AI 工程）、description（摘要）、cover（以 /images/ 开头的站内封面路径）、cover_alt（图片说明）。新主题会自动加入首页筛选。正文适合宽幅图，首页缩略图以中心裁切，重要内容尽量居中。图片放在 source/images 下。无封面时使用主题内置插画。

主题的 scripts/notes.js 为旧文绑定封面、摘要与分类，并在构建时生成搜索索引。实验室页面单独链接 /pages/lightup.html，请保留 skip_render。发布时保留 gh-pages 的 .nojekyll。

# LinkGen Vibe 浏览器演示

公开体验地址：<https://samlaying.github.io/linkgen-vibe-demo/>

此仓库是独立静态演示，不依赖或合并进 `linkgen-site`。页面数据只存在当前标签页内存中：刷新后会重置，不会保存作品、投资或评语，也不连接真实登录、发钞或 TokenPay 服务。

## 本地构建与发布

需要 Node.js 24 或更高版本。

```sh
npm ci --prefix vibe
npm run build:demo
```

构建会把 `vibe/dist` 输出复制到仓库根目录。此仓库的 GitHub Pages 从 `main` 分支根目录发布；把构建结果提交并推送到 `main` 后，GitHub Pages 会自动更新公开页面。

浏览器演示使用固定的演示投资人身份。每位演示投资人初始有 3 张百元钞票；投资、挂牌和评语只模拟当前页面会话。至少投向两件不同作品后，才可把余额花到 0。排行榜保持锁定，不公开票数和金额。

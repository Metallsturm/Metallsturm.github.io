# Metallsturm — 个人主页

Metallsturm 的个人主页：记录 C++ 开源项目与 Web 实践。

线上地址：**https://metallsturm.github.io/**  
GitHub：[Metallsturm](https://github.com/Metallsturm)

## 页面内容

| 区块 | 内容 |
| --- | --- |
| **Hero · 主视觉** | 巨型 `METALLSTURM` 报头、旋转铭文徽章、以 GitHub 头像六边形环为灵感的原创六边形晶格、朱红斜楔与动态跑马灯 |
| **01 · 简介 About** | 简短自我介绍：主要写 C++，也做一些 Web 相关的小项目 |
| **02 · 项目 Projects** | 两个公开项目：C++ 函数库 `Cpp-Useful-Function` 与本站源码 `Metallsturm.github.io`；底部为公开 GitHub 信息 |
| **03 · 联系 Contact** | GitHub 联系卡与「复制用户名」按钮 |
| **Footer** | 实时北京时间与返回顶部 |

## 设计

- **风格**：构成主义海报语言——墨黑、旧纸米白、朱红、赭金；巨型窄体字、对角线、同心圆、六边形晶格、硬边投影与纸纹颗粒。
- **字体（全部自托管，无第三方请求）**：Anton（海报大字）、Oswald（标题与标签）、JetBrains Mono（数据与铭文）；中文使用系统重黑体回退。
- **图形**：徽章、晶格、斜纹、半调网点和纸纹均由 CSS / SVG / 程序生成。头像为本人 GitHub 公开头像。
- **交互**：Hero 轻度指针视差、旋转徽章、跑马灯、滚动进度条与导航高亮、滚动渐入、移动端全屏菜单、复制用户名反馈、页脚实时时钟与自动年份。
- **可访问性**：语义化地标、跳至主内容链接、可见焦点样式、图片替代文本、装饰元素 `aria-hidden`；支持 `prefers-reduced-motion`；关闭 JavaScript 时内容仍完整可见。
- **零依赖**：无框架、无构建步骤、无追踪、无 Cookie，字体与图片均为本地资源。

## 目录结构

```text
metallsturm.github.io/
├── index.html                 # 页面、内容与内联 SVG 徽章
├── assets/
│   ├── css/style.css          # 样式、动画与响应式
│   ├── js/main.js             # 原生 JS 交互
│   ├── fonts/                 # 自托管 woff2 及 OFL 许可
│   └── img/
│       ├── avatar.jpg         # GitHub 公开头像
│       ├── favicon.svg        # 站点图标（M 字母标记）
│       ├── grain.png          # 纸纹颗粒
│       └── og-cover.png       # 1200×630 社交分享封面
├── robots.txt
├── sitemap.xml
├── .nojekyll                  # 让 GitHub Pages 原样发布静态资源
└── README.md
```

## 本地预览

无需安装依赖，直接用浏览器打开 `index.html` 即可；或启动静态服务器：

```powershell
python -m http.server 8080
# 访问 http://localhost:8080/
```

## 修改内容

- **介绍、项目文案、链接**：编辑 `index.html`。
- **色彩、字体、间距**：编辑 `assets/css/style.css` 顶部的 `:root` 设计变量。
- **社交分享信息**：`index.html` 的 `og:*`、`twitter:*` 标签及 `assets/img/og-cover.png`。
- **公开信息**：档案条的账号、入驻年月、仓库数、语言、所在地为公开 GitHub 资料的静态快照，变化时手动更新对应 `<dd>` 即可。

## 部署

本站通过 **GitHub Pages** 从 `main` 分支根目录发布。推送到 `main` 后通常一两分钟内生效。

```powershell
git add -A
git commit -m "docs: simplify homepage content"
git push origin main
```

## 许可与致谢

- Anton、Oswald、JetBrains Mono：SIL Open Font License 1.1，许可文本位于 `assets/fonts/`。
- 页面设计、代码与原创 SVG 图形：© 2026 Metallsturm。
- 视觉风格参考 1910–1930 年代构成主义海报的几何与排版语言；页面为原创设计，未使用任何历史宣传画或其素材。

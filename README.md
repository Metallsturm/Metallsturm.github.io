# Metallsturm — 个人主页

Metallsturm 的个人主页：记录 C++ 开源项目与 Web 实践。

线上地址：**https://metallsturm.github.io/**  
GitHub：[Metallsturm](https://github.com/Metallsturm)

## 页面内容

| 区块 | 内容 |
| --- | --- |
| **Hero · 主视觉** | 深空星野、橙色行星、暖色多面体中继卫星（青蓝太阳翼）、金色 `METALLSTURM` 标题 |
| **01 · 简介 About** | 简短自我介绍；暖金色弧形行星、细金色轨道、青蓝小卫星 |
| **02 · 项目 Projects** | 两个公开项目：`Cpp-Useful-Function`（C++ 工具库）与 `Metallsturm.github.io`（本站源码），底部为 GitHub 公开信息 |
| **03 · 联系 Contact** | 复古未来主义放射光芒与金色光轮，头像徽章，GitHub 链接和复制用户名 |
| **Footer** | 实时北京时间与返回顶部 |

## 视觉风格

- **参考方向**：2026 年 4 月 24 日中国航天日前后，央视军事发布的航天主题系列海报（视觉设计：游佳）。只参考其视觉语言，页面中的卫星、终端、行星、纹理与所有图形均为本项目的原创实现，未使用原海报的任何图片、标志或文案。
- **提取的设计语言**：
  - 深空近黑 / 暖橙 / 芥末金 / 青蓝的复古未来配色；
  - 大色块与大面积留白，细轨道线与放射线；
  - 扁平、几何化、多面体的硬件形象；
  - 叠印般的颗粒、沙点与纸面噪声；
  - 中文粗黑体 + 凝缩大写英文的双语图注，标题常压在深色前景上。
- **字体（全部自托管，无第三方请求）**：Anton（主标题）、Oswald（英文标题与图注）、JetBrains Mono（数据与铭牌）；中文使用系统重黑体回退。
- **原创图形**：
  - Hero 的「轨道中继器」为手写 SVG：青蓝网格太阳翼、金色铰链、暖金/赤陶多面体机身、高增益碟形天线与细长天线；
  - 简介区的小卫星为另一组手写 SVG；
  - C++ 项目海报为纯 CSS 绘制的行星、分拣光球、轨道环与星野；
  - Web 项目海报为带轨道航线的金色画布与手写 SVG 复古终端。
- **程序生成纹理**：`grain.png`（印刷颗粒）、`stars.png`（无缝星空）、`dust.png`（彩色纸面沙点）由 Python/Pillow 生成，全站离线可用。
- **交互**：Hero 指针视差、卫星悬浮、滚动进度条与导航高亮、滚动渐入、海报悬停微动、复制用户名反馈、页脚实时时钟与自动年份；支持 `prefers-reduced-motion`，关闭 JavaScript 内容仍完整可见。

## 目录结构

```text
metallsturm.github.io/
├── index.html                 # 语义化页面、手写内联 SVG
├── assets/
│   ├── css/style.css          # 全部样式、动画与响应式
│   ├── js/main.js             # 原生 JS 交互
│   ├── fonts/                 # 自托管 woff2 及 OFL 许可
│   └── img/
│       ├── avatar.jpg         # GitHub 公开头像
│       ├── favicon.svg        # 站点图标（星夜 M 字标）
│       ├── grain.png          # 印刷颗粒纹理
│       ├── stars.png          # 无缝星野
│       ├── dust.png           # 沙点飞尘
│       └── og-cover.png       # 1200×630 社交分享封面
├── robots.txt
├── sitemap.xml
├── .nojekyll                  # 让 GitHub Pages 原样发布静态资源
└── README.md
```

## 本地预览

无需安装依赖，直接用浏览器打开 `index.html`；或启动静态服务器：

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

本站通过 **GitHub Pages** 从 `main` 分支根目录发布，推送到 `main` 后通常一两分钟内生效。

```powershell
git add -A
git commit -m "docs: update homepage"
git push origin main
```

## 许可与致谢

- Anton、Oswald、JetBrains Mono：SIL Open Font License 1.1，许可文本位于 `assets/fonts/`。
- 页面设计、代码、原创 SVG 图形与程序生成纹理：© 2026 Metallsturm。
- 设计风格参考：央视军事 2026 中国航天日系列海报（视觉设计游佳）；仅参考其复古未来主义海报语言，作品与版权归原作者所有。

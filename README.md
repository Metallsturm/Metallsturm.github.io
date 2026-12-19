# RHODIUM · METALLSTURM — 个人构成 № 01

> 以结构为骨，以创造为火。

Rhodium（GitHub：[@Metallsturm](https://github.com/Metallsturm)）的个人主页。一次以**构成主义**为灵感的数字海报实验：深墨色底、朱红斜楔、旧纸米白、赭金点缀，以及构成主义的标志性语言——对角线、粗重无衬线字、同心圆、六边形晶格与硬边投影。

线上地址：**https://metallsturm.github.io/**

## 页面构成

| 区块 | 内容 |
| --- | --- |
| **Hero · 主视觉** | 巨型 `RHODIUM` 报头、旋转铭文徽章、以 GitHub 头像六边形环为灵感的原创六边形晶格、`45 Rh` 元素标签、动态跑马灯 |
| **01 · 个人宣言 Manifesto** | 「在秩序与风暴之间」的人物自述，以及结构 / 张力 / 运动三张彩色宣言卡片 |
| **02 · 锻造记录 Works** | 两件公开作品：开源 C++ 函数库 `Cpp-Useful-Function` 与本站 `Personal Construct`；底部为公开 GitHub 档案条 |
| **03 · 建立连接 Connect** | 朱红收尾海报、GitHub 联系卡与「复制用户名」交互 |
| **Footer** | 实时北京时间、巨型轮廓字与返回顶部 |

## 设计细节

- **色彩**：墨黑 `#17130f`、旧纸 `#f3ead4`、朱红 `#e8412c`、赭金 `#efb13f`，少量亮金用于高光。
- **字体（全部自托管，无第三方请求）**：Anton 用于海报大字，Oswald 用于标题与标签，JetBrains Mono 用于数据与微型铭文，中文使用系统的重黑体回退。
- **原创图形**：旋转的文字光环、晶格徽章、斜纹楔形、半调网点、噪点纸纹均为 CSS / SVG / 程序生成，无外部图片素材；唯一的人像图形是本人公开的 GitHub 头像。
- **交互**：
  - 指针在 Hero 区域移动时产生轻微视差；徽章缓慢旋转、飘浮
  - 顶部阅读进度条与随滚动高亮的导航（滚动监听）
  - 滚动进入视口时的逐段显现
  - 移动端全屏抽屉菜单（Esc 关闭、点击链接自动收起、锁定背景滚动）
  - 「复制用户名」按钮，带成功反馈并在 2.6 秒后复位
  - 页脚实时 Asia/Shanghai 时钟与自动年份
- **可访问性**：语义化地标、跳至主内容链接、可见焦点样式、图片替代文本、装饰元素 `aria-hidden`；尊重 `prefers-reduced-motion`；关闭 JavaScript 时内容完整可见。axe-core 自动审计 0 违规。
- **性能**：零依赖、零构建、零追踪、零 Cookie；字体与图片均为本地资源，整站可离线打开。

## 目录结构

```text
metallsturm.github.io/
├── index.html                 # 语义化页面与内联 SVG 徽章
├── assets/
│   ├── css/style.css          # 全部样式、动画与响应式
│   ├── js/main.js             # 原生 JS 交互
│   ├── fonts/                 # 自托管 woff2 及 OFL 许可
│   └── img/
│       ├── avatar.jpg         # GitHub 公开头像
│       ├── favicon.svg        # 站点图标
│       ├── grain.png          # 纸纹颗粒
│       └── og-cover.png       # 1200×630 社交分享封面
├── robots.txt
├── sitemap.xml
├── .nojekyll                  # 让 GitHub Pages 原样发布静态资源
└── README.md
```

## 本地预览

不需要安装任何依赖，直接用浏览器打开 `index.html` 即可；若想模拟线上环境（字体预加载更准确）：

```powershell
# 在仓库根目录任选一种
python -m http.server 8080
# 或
npx serve .
```

然后访问 `http://localhost:8080/`。

## 修改内容

- **文案 / 作品 / 链接**：编辑 `index.html`，文字都是普通的 UTF-8 HTML。
- **色彩 / 字体 / 间距**：编辑 `assets/css/style.css` 顶部的 `:root` 设计变量。
- **社交分享信息**：`index.html` 的 `og:*`、`twitter:*` 元标签与 `assets/img/og-cover.png`。
- **公开档案数据**：「公开档案」为公开 GitHub 资料的静态快照（账号、入驻年月、公开仓库数、语言、所在地）；资料变化时手动更新对应 `<dd>` 值即可。

## 部署

本站通过 **GitHub Pages** 从 `main` 分支根目录直接发布。推送到 `main` 后通常一两分钟内生效。

```powershell
git add -A
git commit -m "feat: initial constructivist homepage"
git push origin main
```

## 第三方许可

- Anton、Oswald、JetBrains Mono：SIL Open Font License 1.1，许可文本位于 `assets/fonts/`。
- 页面设计、代码与原创 SVG 图形：© 2026 Rhodium · Metallsturm。
- 灵感来自 1910–1930 年代构成主义海报的几何与排版语言；页面为原创设计，未使用任何历史宣传画或其素材。

# 工具 App 通用隐私政策和技术支持

所有不联网、不收集数据的工具 App 共用这一套页面，中英双语，按浏览器语言自动切换，也可以手动切换。

| 页面 | 网址 |
|---|---|
| 隐私政策 | https://reid-tan.github.io/apps/privacy.html |
| 技术支持 | https://reid-tan.github.io/apps/support.html |
| 首页（App 列表） | https://reid-tan.github.io/apps/ |

网址需要先在仓库设置里开启 GitHub Pages（main 分支根目录）才能访问。

## 填到 App Store Connect

- 简体中文、繁体中文：直接用上面的网址，会显示中文。
- 其他语言：网址后面加 `?lang=en`，例如 `https://reid-tan.github.io/apps/privacy.html?lang=en`，固定显示英文。不加的话按浏览器语言判断，非中文系统也会显示英文。
- “App 隐私”问卷选“不收集数据”，和页面里写的一致。

## 新增一个 App

1. 在三个页面的 App 列表里各加一项，中英文都要加：
   - `privacy.html` 第 11 节“适用的 App”：写明用到的系统权限和是否联网。
   - `support.html` 末尾“App 列表”：一句话介绍和最低系统版本。
   - `index.html`：一句话介绍。
2. 如果新 App 和这份政策有出入（比如要联网、要相机或麦克风、要内购），先改 `privacy.html` 的对应章节，并更新顶部的生效日期。
3. 提交推送后，GitHub Pages 一两分钟内更新。

## 文件

- `privacy.html`、`support.html`、`index.html`：三个页面，每页同时放中文和英文两份正文。
- `style.css`：共用样式，只用系统字体，自带深色模式。
- `lang.js`：语言切换和“复制邮箱”按钮。

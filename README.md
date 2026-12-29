# Motion Atelier · 动效工坊（实验 5：CSS3 网页动画）

基于 **Apple Human Interface Guidelines (Layout)** 布局美学与 **IBM Carbon 8px** 空间网格构建的纯静态 CSS3 网页动效交互实验室，完整兼容桌面端键鼠与移动端触控手势。

## 在线预览（GitHub Pages）

- 首页总览与缓动实验台：`https://terzostone.github.io/web-ex5-motion-atelier/`
- 5.1 3D 空间折纸与 Transition：`https://terzostone.github.io/web-ex5-motion-atelier/ex5-1.html`
- 5.2 全屏视差切屏漫游：`https://terzostone.github.io/web-ex5-motion-atelier/ex5-2.html`
- 5.3 星穹精密时计与 `@keyframes`：`https://terzostone.github.io/web-ex5-motion-atelier/ex5-3.html`
- 5.4 焦点轮播与手势拖拽橱窗：`https://terzostone.github.io/web-ex5-motion-atelier/ex5-4.html`

## 技术特性

- 纯 HTML5 + CSS3 + 原生 ES6，零构建依赖
- 硬件加速 `transform: translate3d` / `preserve-3d` / `@keyframes` 动画
- `transitionend` 与 `animationend` 生命周期闭环与粒子 DOM 自动回收
- 支持鼠标拖拽、滚轮节流、键盘快捷键与移动端 `TouchEvents` / `PointerEvents` 手势
- 遵循 Apple HIG `44×44pt` 触控热区规范与 `prefers-reduced-motion` 无障碍支持

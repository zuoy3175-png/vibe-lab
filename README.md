# Vibe Lab · 科技实验室

一个为 AI 科技实验短片设计的 Codex Skill。用同一套 Canvas 绘制函数生成六张分镜预览和 1080 × 1920、30 fps 的视频，给点击、扫描和匹配动作加上同步音效。

![Echo 示例的六个镜头](assets/echo.jpg)

内置 Echo 示例用合成波形演示“寻找回声”。它展示了如何把输入、扫描、匹配和揭晓串成 24 秒短片，不代表真实模型测试结果。

## 安装

准备 Node.js 20+、Git、Google Chrome 和支持 libx264、AAC 的 FFmpeg。混音另需 Python 3。中文排版请确保系统有中文字体。

```sh
S="${CODEX_HOME:-$HOME/.codex}/skills/vibe-lab"
git clone https://github.com/zuoy3175-png/vibe-lab.git "$S"
npm --prefix "$S" install --ignore-scripts
```

在新的 Codex 会话里试试这句提示词。

> 使用 $vibe-lab 做一期“只看影子，能判断光源位置吗？”的竖屏原理演示。让同一条影子从实景延伸进几何推演，先给我六张关键画面。

## 直接运行示例

在同一终端中进入可写的工作目录，运行以下命令。没有安装 Chrome 时，可以把 LAB_CHROMIUM 指向本机 Chromium 可执行文件。

```sh
node "$S/scripts/render.cjs" init echo-demo
node "$S/scripts/render.cjs" preview echo-demo
node "$S/scripts/render.cjs" render echo-demo
```

打开 `echo-demo/preview-v1/index.html` 查看分镜，播放 `echo-demo/render-v1/film.mp4` 检查成片。已有版本会保留，重复渲染可在命令末尾加 `v2`。

## 换成自己的选题

- 在 `episode.json` 里改标题、模型、章节权重、字幕和音效时间点。
- 在 `scenes.js` 里设计本期动作。只改文字会保留示例的波形动画。脚本会在浏览器中执行，请只使用可信代码。
- [制作说明](references/production.md) 包含绘制接口、可选背景音乐混音与验收方式。请自行准备有权使用的音乐和素材。

[MIT License](LICENSE) · 仅包含通用组件和原创示例。

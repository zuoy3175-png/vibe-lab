# 制作与复用

使用本地 Node.js 20+、Playwright、Chrome、FFmpeg（libx264、AAC）和 Python 3。Playwright 可装在项目 node_modules，或设 LAB_CHROMIUM 为本机 Chromium 可执行文件。中文字体优先苹方，其他设备先检查字形。运行场景脚本前先检查其来源，只执行可信的本期代码。

以技能目录绝对路径设置 S，以下命令从工作区运行。init 的目标文件夹应尚不存在，后续同名输出会拒绝覆盖，改用 v2 等新版本。
```sh
S="$HOME/.codex/skills/vibe-lab"
node "$S/scripts/render.cjs" init episode
# 编辑 episode/episode.json 和 episode/scenes.js
node "$S/scripts/render.cjs" preview episode v1
node "$S/scripts/render.cjs" render episode v1
python3 "$S/scripts/mix.py" episode/render-v1/film.mp4 music.wav episode/mix-v1.mp4 --offset 0 --music-db -9 --fx-db -2
```
打开 preview-v1/index.html 并逐张检查。render-v1/film.mp4 含合成动作音，不含音乐。mix 输入为带原始音效的母版与明确可用的音乐，offset 以秒计，整段不跳剪、不变速。若鼓点没对齐，先移动起点。用 ffmpeg -hide_banner -i 文件 -af ebur128=peak=true:framelog=verbose -f null - 检查音量，再复听最密集的交互段和段落连接。单纯换音乐时对比两版 ffmpeg -v error -i 文件 -map 0:v -c copy -f hash - 的结果。

## 如何换题

内置 Echo 是合成波形的示意练习。只换文字会留下示例波形。为每期改写本地 scenes.js 的 scene(i,u,e)，保留独特叙事，必要时重做界面。无需修改全局技能。i 为 0–5，u 为当前段 0–1 的进度，e 为 JSON。六段是容器，可用 u 划分更多动作。可定义 async prepare(e) 在开画前载入经许可并嵌为 data URL 的素材。每帧使用同一随机种子，变化由 u 驱动。全局 d 是 Canvas 2D 上下文，坐标 1080×1920，主体建议在 x=75–955、y=490–1490。需要对比时将同一裁切范围映射到上下两区。

- chapters 每项依次为步骤名、第一行、第二行、页脚。首屏用 model、title 和 chapters[0][1]。status 是演示标记。strength 及 prompt 必须按实际需求改写。
- weights 六个正数按比例分配 duration 秒。cues 为 [段索引,段内进度,类型]，类型包括 click、sweep、lock。相同进度绑定画面和声音。更多主题音效按需替换。
- assets/core.js 提供 fit、tag、footer、corners、spark、glow、shrapnel、panel。主色用六位十六进制 accent。页面动效与静帧共用代码，预览默认取各段 77% 位置。
- 自定义渲染前若需要参考具体实现，可阅读本地已授权项目。离线保留可编辑脚本、输入清单、无音乐母版和独立混音。不要把私有素材、临时坐标、缓存或账号信息带入公开包。

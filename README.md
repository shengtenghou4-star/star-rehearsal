# 行为面试排练室 · STAR Rehearsal

[Hugging Face · Live practice](https://huggingface.co/spaces/shengtenghou4/star-rehearsal)

[在线试用 / Try it](https://shengtenghou4-star.github.io/star-rehearsal/) · [离线下载 / Download](https://github.com/shengtenghou4-star/star-rehearsal/releases/download/v1.0.0-rc.2/star-rehearsal.html) · [反馈 / Issues](https://github.com/shengtenghou4-star/star-rehearsal/issues)

**说一次你纠正错误的经历。**

开一个 90 秒计时，按情境、任务、行动和结果整理回答，再对照虚构示例自评。草稿不存档。

Rehearse one interview story against a 90-second clock. Review your own answer with a STAR checklist.

![行为面试排练室 · STAR Rehearsal 界面](preview.png)

## 从第一步开始

点计时按钮开始 90 秒倒计时，时间到了仍能继续写。输入自己的回答后查看英文示例，勾选实际覆盖的要点。三项全部选中算通过。自评不代表真实面试分数。故事库使用虚构场景，不要拿去冒充自己的经历。

直接打开 [离线文件](https://github.com/shengtenghou4-star/star-rehearsal/releases/download/v1.0.0-rc.2/star-rehearsal.html)，或把这个文件单独放到静态站点。无需账号和安装，现代 Chromium 浏览器可断网使用。右上角可切换语言、管理进度、查看可选统计。浏览器限制本地存储或设备权限时，可使用下方本机服务。

快速练习每轮五题。查看答案记一次未通过，答错的题可以重试或在复习中重做。设置菜单可以备份、导入和清空快速练习记录。可选中文长课单独存档，可能保存你在课内填写的练习内容。 请只导入可信文件。共享设备使用后应清除对应的浏览器站点数据。

## Quick start

Open index.html in a recent desktop browser. No account, dependencies or remote calls are required for offline practice. The top-right language menu changes the interface and quick prompts. English practice material and technical terms keep their teaching language. Long lessons use Simplified Chinese and have their own local saves. Usage counters are off by default. The optional local server accepts counts only when a participant chooses to send them.

简体中文 · 繁體中文 · English · 日本語 · 한국어 · Español · Français · Deutsch · Português · Русский · العربية

## 本地开发

需要 Python 3.10 或更高版本，仅用标准库。直接运行第一行即可从当前目录的源码生成 index.html。第二行用于本机试用，默认监听 127.0.0.1 的 8814 端口。

```sh
python build.py
python server.py --open
```

独立入口由 app.js 和 controls.js 管理，feature.js 包含本项目的专用操作，rounds.js 生成题目，lang.js 提供语言表，state.js 管理本机进度和自愿统计。请修改源码后重新构建。构建同时更新 docs/index.html，供 GitHub Pages 使用。

[统计与隐私说明](PRIVACY.md) · [版本说明](RELEASE.md)

## License

[MIT](LICENSE) · STAR Rehearsal contributors.

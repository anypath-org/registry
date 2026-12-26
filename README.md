# AnyPath 插件注册表

[市场](https://plugins.anypath.org/) · [客户端地址](https://plugins.anypath.org/registry-v1.json)

packages 下保存各插件的签名包，registry.json 是按界面顺序排列的发布目录。使用 Node.js 22.18 或更新版本运行 `node --experimental-strip-types check.mjs` 检查签名、清单与目录一致性。可用 `node --experimental-strip-types sdk/index.mjs dist.json packages/*.json` 生成待审查的新目录。

更新前核对发布者指纹、版本递增、权限和目录排序。根目录的基础目录目前为空：随手记、计数器和乘法计算器已于 AnyPath 1.0.10-beta.3 下架，设备概况与导入统计随后下架。提交新发布者前还需审查网站的信任配置。

v2/packages 保存单独签名的业务插件，v2/registry.json 仅收录业务包。PikPak、本地文件、下载任务、数据看板和文件同步已下架，待逐个重新设计后再发布，目前只有按键重映射。重新发布时须使用新的插件 ID 或由客户端解除下架名单，旧签名包会被新客户端拒绝。可运行 `node --experimental-strip-types sdk/index.mjs candidate.json v2/packages/*.json` 生成候选目录，核对清单顺序后更新。网站构建合并两份目录生成 registry-v2.json，供 1.0.2 及后续客户端按需读取。旧版 registry.json 保持兼容。

## 当前市场

汇率计算器（网页视图，AnyPath 1.0.10 起）只发布在 history，不进入 v2 目录：旧客户端不识别网页视图。

文件（原生插件，`org.anypath.business.files`）同样只发布在 history。2.0.0 起由文件管理与文件服务合并而成，需要 AnyPath 1.0.10-beta.26 及以上；文件服务（`org.anypath.business.fileservice`）的签名包已移除。2.1.0 起点击音视频交给 AnyPath 播放，1.0.10-beta.30 以下的客户端仍为下载。2.2.0 起可把另一台电脑共享的文件夹同步到本机，需要 1.0.10-beta.31 及以上（设备程序替插件程序访问其他设备），旧客户端只提示更新。2.2.1 取消停留时的定时刷新，免得反复唤醒共享设备上休眠的硬盘。2.2.2 起默认不显示隐藏文件，列表末尾可打开。2.2.3 修复停止最后一个共享时设置页报错。2.2.4 起设备列表不显示本机（本机的共享在「本机共享」中设置），离线设备排在最后。2.2.5 起设备状态与「我的设备」一致（直连绿点，中继或经服务器转发黄点，离线灰点），只读的共享不再逐行标注。2.3.0 起没有回收站：读写共享的删除和覆盖、同步时对方的删除都直接生效，早期版本留下的 `.anypath-trash` 会被删除。2.4.0 起「本机」分成「我共享的」和「同步到本机」两页，添加共享改为对话框。2.4.1 去掉「我共享的」页面上的只读与读写说明。程序在 `https://releases.anypath.org/plugins/<标识>/<版本>/`，先上传程序再提交签名包。

网盘（原生插件，`org.anypath.business.drives`）同样只发布在 history，1.2.1 起需要 AnyPath 1.0.10-beta.29 及以上。1.3.0 起点击音视频交给 AnyPath 播放，1.0.10-beta.30 以下的客户端仍为下载。1.3.1 起自动下载只跟随网盘的变化，网盘没有新文件时不访问本地文件夹，「与网盘保持一致」不再补回本地删掉的文件。1.3.2 起默认不显示隐藏文件。1.3.3 起只读的网盘不再逐行标注，可写的网盘标出「读写」。1.4.0 起「与网盘保持一致」没有本地回收站，替换和删除直接生效，早期留下的 `.anypath-trash` 会被删除。1.4.1 随「文件」更新共用界面。

代理启动（原生插件，`org.anypath.business.launcher`）同样只发布在 history。1.0.0 让应用经 HTTP 代理启动，并创建桌面快捷方式；1.0.1 起应用名称前显示图标。1.0.3 起按内核必带的文件识别 Electron、Chromium 应用。1.0.2 起插件图标为火箭，需要 AnyPath 1.0.10-beta.33 及以上，更早的客户端不认识这个图标，会把该包当作无效。只带 Windows x64 和 macOS 两种架构的程序，其他平台显示「不支持本机」。

番茄钟（网页视图，`org.anypath.business.pomodoro`）同样只发布在 history，需要 AnyPath 1.0.11 及以上（权限 `sync`、`background`、`notifications`、`hotkeys` 由 1.0.11 起的客户端识别，更早的客户端拒绝安装）。1.0.0 为首个版本：专注与休息计时，账号内所有设备同步，电脑上全局快捷键和到点提醒。

截图（原生插件，`org.anypath.business.screenshot`）同样只发布在 history，需要 AnyPath 1.0.11-beta.5 及以上（更早的客户端不认识原生插件的 `hotkeys` 和相机图标，会把该包当作无效）。1.0.0 为首个版本：区域、窗口、全屏和长截图，标注后复制或保存，图片只留在本机。1.0.1 加入 macOS arm64 试用版，只有临时签名，更新后可能要重新允许录屏；Developer ID 证书下来后换正式签名。1.0.2 去掉延时截图，程序不变。1.0.3 可在插件页查看和修改快捷键（1.0.11-beta.10 起），程序不变。

邮箱（原生插件，`org.anypath.business.mail`）同样只发布在 history，需要 AnyPath 1.0.11-beta.6 及以上（更早的客户端不认识原生插件的 `notifications` 和信封图标，会把该包当作无效）。1.0.0 为首个版本：IMAP/SMTP 收发、草稿、附件、搜索和新邮件提醒；Outlook 登录等微软应用登记后再开放。

终端（原生插件，`org.anypath.business.terminal`）同样只发布在 history，需要 AnyPath 1.0.11-beta.7 及以上（更早的客户端不认识终端图标，会把该包当作无效）。1.0.0 为首个版本：标签、分屏、搜索、常用命令、启动目录、走代理和命令跑完提醒。1.1.0 加入远程连接：保存服务器、读取 `~/.ssh/config`、断线重连和用 tmux 保持会话。1.1.1 添加服务器时可从列表选密钥。1.1.2 修正两个对话框里无法用键盘输入。1.2.0 可选 10 种终端配色。1.3.0 先显示首页，选择本机终端或服务器。

AnyPath 1.0.7 起，网站构建将基础目录与 history 下每个插件的最新版本合并为 registry-v1.json，旧版本只能从 packages/<id>-<version>.json 单独下载后导入（2026-12-17 起；客户端每次下载整份目录，慢网络下旧版本会拖到超时）。新清单使用 apiVersion 1，已发布版本只读，新增版本请保留旧文件。按插件 ID 固定发布者，单一目录最多 50 个插件、1 MB。registry-v2.json 仅保留历史内容。

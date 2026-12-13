# AnyPath 插件注册表

[市场](https://plugins.anypath.org/) · [客户端地址](https://plugins.anypath.org/registry.json)

packages 下保存各插件的签名包，registry.json 是按界面顺序排列的发布目录。使用 Node.js 22.18 或更新版本运行 `node --experimental-strip-types check.mjs` 检查签名、清单与目录一致性。可用 `node --experimental-strip-types sdk/index.mjs dist.json packages/*.json` 生成待审查的新目录。

更新前核对发布者指纹、版本递增、权限和目录排序。根目录保留五个 SDK v1 插件，供旧客户端使用。提交新发布者前还需审查网站的信任配置。

v2/packages 保存六个单独签名的业务插件，v2/registry.json 仅收录业务包。可运行 `node --experimental-strip-types sdk/index.mjs candidate.json v2/packages/*.json` 生成候选目录，核对清单顺序后更新。网站构建合并两份目录生成 registry-v2.json，供 1.0.2 及后续客户端按需读取。旧版 registry.json 保持兼容。

# AnyPath 插件注册表

[市场](https://plugins.anypath.org/) · [客户端地址](https://plugins.anypath.org/registry.json)

packages 下保存各插件的签名包，registry.json 是按界面顺序排列的发布目录。使用 Node.js 22.18 或更新版本运行 `node --experimental-strip-types check.mjs` 检查签名、清单与目录一致性。可用 `node --experimental-strip-types sdk/index.mjs dist.json packages/*.json` 生成待审查的新目录。

更新前核对发布者指纹、版本递增、权限和目录排序。当前仅收录随 AnyPath 发行的五个签名插件。提交新发布者前还需审查网站的信任配置。

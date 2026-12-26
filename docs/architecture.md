# 架构

Firefox 通过 `chrome_url_overrides.newtab` 打开扩展内的 newtab.html。页面在本地渲染八个公开常用入口，使用内置图标，无重定向、远程框架或网络资源依赖。断网时仍可打开页面和筛选入口。遵循 [Mozilla 开发规范](https://extensionworkshop.com/documentation/publish/add-on-policies/#development-practices)。

入口、地址和图标是同一版本的静态快照。维护时只更新 entrypoints/newtab/index.html 和 public/pins，核对入口顺序与测试中的域名。标志和「全部收藏」都指向网站根地址，由网站负责身份验证和完整收藏。扩展不读取私人数据。

WXT + Firefox Manifest V3 + TypeScript。稳定 ID 和更新地址位于 release-config.json。参见[分发说明](distribution.md)。

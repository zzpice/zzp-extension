# 架构

Firefox 通过 `chrome_url_overrides.newtab` 打开随包提供的 newtab.html。浏览器报告在线时，入口脚本立即调用 `location.replace("https://zzp.moe/")`。离线时显示本地链接，只监听当前页的第一次 online 事件。即使在线，网络故障仍可能导致 Firefox 显示连接错误。

启动页仅使用本地 CSS 和一隅的 SVG 标识。浏览器明暗偏好决定启动背景，一隅网站自行处理用户设置的主题。两者偏好相反时，页面交接仍可能变色。扩展不读取网页存储，也不注册缓存。正常连接时延迟显示备用链接，跳转本身不等待。

公开首页和私人页面各自处理内容。每次新标签页进入公开根路径，用户主动登录后才进入个人页。扩展没有 iframe、网站副本、后台服务、API 权限或主机权限。网站换版无需同步打包，除非入口契约或品牌改变。

稳定 ID 和 HTTPS 更新地址位于 release-config.json。签名和更新流程见[分发说明](distribution.md)。

参考 [Mozilla 新标签页覆盖](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/manifest.json/chrome_url_overrides)和 [Firefox 扩展更新](https://extensionworkshop.com/documentation/manage/updating-your-extension/)。

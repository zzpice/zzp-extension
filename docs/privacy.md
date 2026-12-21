# 权限与隐私

仅使用 Firefox 的 [search 权限](https://developer.mozilla.org/en-US/docs/Mozilla/Add-ons/WebExtensions/API/search/query)。输入时在本地筛选常用入口。主动提交时将搜索词交给 Firefox 默认搜索引擎，不转发给一隅或其他服务，不修改搜索设置。

打开新标签页不请求网站。点击链接后由浏览器访问所选网站，适用该站点的隐私政策。仅在扩展本地保存主题偏好。无主机权限、遥测、后台脚本或私人浏览窗口支持，不读取历史记录、浏览器书签、Cookie 或账号。

Firefox 自带更新器使用 GitHub 上的 HTTPS 更新清单和签名包。签名凭据不进入源码或安装包。

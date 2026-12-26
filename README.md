# 一隅 Nook for Firefox

新标签页直接显示随扩展安装的八个常用网站、问候和日期。页面默认跟随 Firefox 明暗偏好，也能在右上角切换。支持桌面 Firefox 142+。

输入时在本地筛选八个入口。按 ↓ 选中第一个匹配项，按 ↑ 回到输入框，按 Esc 或点清空按钮恢复全部入口。在输入框按回车使用 Firefox 默认搜索引擎。

点击左上角「一隅」或下方「全部收藏」打开[一隅首页](https://zzp.moe/)。未登录时由网站引导验证，登录后可在首页展开完整收藏。

常用网站随扩展版本更新。网站上的改动不会立即同步到新标签页。扩展没有后台脚本或主机权限。

## 安装与更新

从 [最新版本](https://github.com/zzpice/zzp-extension/releases/latest) 下载签名 `.xpi`，在 Firefox `about:addons` → 齿轮 →「从文件安装附加组件」中选择该文件。新标签页更改提示中选择保留 一隅 Nook。

后续保持 Firefox 附加组件自动更新开启即可。Mozilla **unlisted** 签名，通过 GitHub Releases 链接分发，未公开上架商店。Mac 与 Windows 使用同一份安装包，无额外更新服务。

## 开发与验证

需要 Node.js 24、pnpm 10.34.6；发布辅助和原生测试使用 Python 3 标准库。

```sh
git clone https://github.com/zzpice/zzp-extension.git
cd zzp-extension
pnpm install --frozen-lockfile
pnpm dev
```

```sh
pnpm check
python3 -m unittest discover -s tests -p 'test_*.py'
pnpm lint:extension
pnpm zip
```

临时调试：Firefox `about:debugging` →「此 Firefox」→「临时载入附加组件」→ 选择 `.output/firefox-mv3/manifest.json`。临时安装不验证正式签名和自动更新，重启后移除。

原生测试需要 Mozilla Firefox 与 geckodriver，设置 `FIREFOX_BINARY`、`GECKODRIVER_BINARY` 后运行 `python3 scripts/test_firefox.py`。它使用独立临时配置文件，检查浏览器注册的新标签页实际显示本地页面，检查八个入口、筛选、主题和首页链接。CI 在 Linux、Mac、Windows 执行检查。

代码推送只触发检查。签名和分发由 main 的手动工作流执行；正式升级另外使用真实旧签名包验证。

- [架构](docs/architecture.md)
- [权限与隐私](docs/privacy.md)
- [签名、发布与更新](docs/distribution.md)
- [验证记录](docs/validation.md)
- [资源说明](THIRD_PARTY_NOTICES.md)

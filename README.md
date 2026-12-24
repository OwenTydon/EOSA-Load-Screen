# EOSA Load Screen

**FiveM 进服加载界面 · v0.1.0**  
创作者 **EOSA** · © 2026 **EOSA WIKI**

玩家等待资源加载时，可以查看实时进度、浏览服务器公告和规则，也可以展开歌单控制背景音乐。默认提供三张轮播图和三名示例管理员，无需额外安装框架。

[下载安装包](https://github.com/OwenTydon/EOSA-Load-Screen/releases/download/v0.1.0/eosa_load_screen-v0.1.0.zip) · [更新日志与已知限制](CHANGELOG.md)

## 安装

1. 下载 Release 附件 `eosa_load_screen-v0.1.0.zip`，解压到服务器的 `resources` 目录。确认文件位于 `resources/eosa_load_screen/fxmanifest.lua`。使用源码包时请手动将顶层目录改为 `eosa_load_screen`。
2. 停用旧加载页，在 `server.cfg` 中加入下面一行。

   ```cfg
   ensure eosa_load_screen
   ```

3. 重启服务器并重新连接。检查背景轮播、进度条和进入游戏后加载页是否关闭。升级前先备份自定义配置与素材。

## 换成你的服务器内容

编辑 [html/config.js](html/config.js)，保存后执行 `restart eosa_load_screen` 并重新连接。

| 设置 | 用途 |
| --- | --- |
| `serverName`、`serverSubtitle`、`logo` | 修改左上角名称、副标题和图标 |
| `images`、`gallery` | 轮播图放入 `html/images/`，使用小写 .jpg 或 .png。图库留空时沿用轮播图 |
| `staff`、`contacts` | 团队每行最多三人，头像放入 `html/avatars/`，留空显示姓名首字 |
| `news`、`rules`、`tips` | 替换示例公告、规则和进服提示 |
| `language` | 选择 `zh-CN` 或 `en`。自定义内容需自行翻译 |
| `music`、`defaultVolume` | 最多五首，音量范围 0 到 1，默认 0.2 |

默认不附音乐。使用已获授权的本地音频时，把文件放入 `html/music/`，将原有的 `music` 配置项替换为以下示例。即使只有一首也要保留方括号，否则可能影响进度条。

```js
music: ["music/intro.ogg"],
```

## 进服与排查

- 页面监听玩家出生及 ESX、QBCore、Qbox 的角色加载事件。框架可能提前关闭加载页。可在 [config.lua](config.lua) 调整 `Config.MaxShowSeconds`，默认从客户端脚本启动起计时 90 秒。
- 图片不显示时，检查文件名大小写和相对路径。音乐信息异常时先核对资源目录名，再查看[已知限制](CHANGELOG.md)。
- 提交问题时请附框架、复现步骤和已去除敏感信息的错误日志。

## 许可

代码采用 [MIT 许可证](LICENSE)，保留原始版权声明。

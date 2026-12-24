# EOSA Load Screen

**FiveM 进服加载界面 · v0.1.0**  
创作者 **EOSA** · © 2026 **EOSA WIKI**

玩家等待资源加载时，可以查看实时进度、浏览服务器公告和规则，也可以展开歌单控制背景音乐。默认提供三张轮播图和三名示例管理员，无需额外安装框架。

[下载安装包](https://github.com/OwenTydon/EOSA-Load-Screen/releases/download/v0.1.0/eosa_load_screen-v0.1.0.zip) · [更新日志与已知限制](CHANGELOG.md)

## 支持的框架

**支持 ESX、QBCore 和 Qbox，也可在无框架（Standalone）服务器上运行。** 无需额外安装框架或手动选择框架，保留 [config.lua](config.lua) 中的 `Config.Framework = 'auto'` 即可。

[客户端脚本](client.lua) 同时监听以下事件，收到任意一个就关闭加载页。

| 服务器环境 | 触发关闭的事件 |
| --- | --- |
| ESX | `esx:playerLoaded` |
| QBCore | `QBCore:Client:OnPlayerLoaded` |
| Qbox（qbx_core） | `QBCore:Client:OnPlayerLoaded` 或 `qbx_core:client:playerLoaded` |
| 无框架或自定义框架 | `spawnmanager` 或其他出生脚本触发的 `playerSpawned` |

若服务器使用自定义选角或出生流程，请确认客户端会收到上述事件之一。若都未收到，插件默认在客户端脚本启动 **90 秒** 后关闭加载页，可通过 `Config.MaxShowSeconds` 调整。

以上为 v0.1.0 已接入的事件，尚未逐一完成各框架的实机测试。部分选角脚本会提前关闭加载页。

## 界面导览

全屏背景会缓慢推近，画面上、下边缘用渐变压暗，让浅色文字在亮背景上也容易辨认。服务器标识和操作卡片分布在四周，中间留给场景画面。

**先看效果**　解压后用浏览器打开 [html/index.html](html/index.html) 的本地文件，可以查看轮播、展开面板、检查文字长度。普通浏览器若约 1.5 秒后仍未收到进度，会开始模拟加载。真实进度、角色加载和自动关闭需要连接 FiveM 服务器验证。

### 左上角与全屏背景

左上角显示 40 × 40 像素的圆形 Logo、服务器名称和副标题。背景图从中心向四周铺满窗口，屏幕比例不同时边缘会被裁切。建议使用 1920 × 1080 的横图，把人物、车辆等主体放在中间，避免关键信息被右侧面板遮住。

默认三张图依次循环，每张停留 6 秒。切换时上一张先淡到黑色，下一张再淡入，单次淡出或淡入默认用时 1.2 秒。

### 右侧信息面板

右侧是宽 300 像素的深色半透明卡片。**点击标题展开，再点一次收起**。各栏可独立开合，内容过长时将鼠标移到栏内滚动。

| 面板 | 玩家看到的内容 | 服主填写的位置 |
| --- | --- | --- |
| 管理团队 | 默认展开。每行最多三人，一至两人居中。卡片显示头像、姓名和职责，头像留空时显示姓名首字 | `staff` |
| 更新 / 新闻 | 按填写顺序逐条展示，可把最近的维护通知放在第一行 | `news` |
| 服务器规则 | 每条规则单独一行，适合放入服前需要了解的简短要求 | `rules` |
| 服务器信息 | 展示联系方式或带标签的文字。默认内容为空，网址按文本显示 | `contacts` |
| 图库 | 两列缩略图。默认复用轮播图片，也可以指定独立图集 | `gallery` |

### 左下角播放器

安装包默认没有歌曲。配置歌单后，点击 **播放列表** 查看曲目，再点歌名选曲。播放器显示曲名、可用的封面和播放时间。

- 用上一首、播放或暂停、下一首控制播放。歌曲时长可用后，拖动曲目进度条可以跳转。
- 点击扬声器切换静音。将音量滑块调到大于零时会自动解除静音。
- 播放失败时会尝试下一首，整轮都失败后停止重试。在线曲目的歌名和封面可能晚于音频出现。

### 底部加载进度

底部中央的白色细条显示 FiveM 返回的资源加载进度，下方依次显示轮换提示和百分比。百分比四舍五入为整数，收到更低的数值时保留当前进度。**达到 100% 后仍可能短暂停留**，加载页还要等待角色事件或超时关闭。拖动左下角的音乐进度条不会改变进服进度。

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

### 配置示例

下面的片段用于替换 `window.LOADSCREEN_CONFIG` 中的同名字段。保留外层大括号，路径从 `html/` 目录开始写。例如 `html/images/slide1.jpg` 在配置中写成 `images/slide1.jpg`。

**示例一 · 更换服务器信息和团队卡片**

```js
serverName: "海湾市",
serverSubtitle: "角色扮演 | 新人指南",
logo: "images/logo.png",
staff: [
  { name: "小林", role: "社区管理", avatar: "" },
  { name: "小夏", role: "新人引导", avatar: "" }
],
contacts: [{ label: "帮助", value: "请前往社区的帮助频道" }],
news: ["周五开放新手引导活动"],
rules: ["请先阅读社区守则", "遇到争议请联系管理员"],
tips: ["首次进服需要下载资源", "点击右侧标题查看规则"],
tipIntervalSeconds: 5,
```

提示间隔以秒为单位，正数小于 2 时按 2 秒计算。把 `tips` 设为 `[]` 即可停止显示提示。切换 `language` 会改变五个面板标题、播放列表标题和加载文字，部分按钮提示仍为中文。

**示例二 · 调整轮播节奏，单独指定图库**

```js
images: [
  { src: "images/slide1.jpg", duration: 10 },
  "images/slide2.jpg",
  "images/slide3.jpg"
],
slideIntervalSeconds: 6,
crossfadeSeconds: 1.2,
kenBurns: false,
gallery: ["images/slide2.jpg", "images/slide3.jpg"],
```

第一张停留 10 秒，其余两张沿用 6 秒。关闭 `kenBurns` 后背景不再推近，淡入淡出仍保留。调整统一停留时间前，先移除原配置中每张图片单独设置的 `duration`。

**示例三 · 添加本地音乐并默认静音**

将已获授权的 MP3 或 OGG 文件放入 `html/music/`，把示例文件名换成实际文件名。即使只有一首，也要保留方括号。直接写成字符串可能导致页面无法更新加载进度。

```js
music: ["music/intro.ogg"],
defaultVolume: 0.2,
autoplayMuted: true,
```

默认配置为 `autoplayMuted: false`。上例改为静音启动，玩家取消静音后初始音量为 20%。如无需音乐，保留 `music: []`。

### 调整 UI 样式

只换文案与素材时编辑 [html/config.js](html/config.js) 即可。要移动组件或换配色，请先备份 [html/style.css](html/style.css)，再按下表定位。修改后在常用分辨率下分别展开歌单与右侧面板，检查是否遮挡底部提示。

| 样式选择器 | 控制范围 |
| --- | --- |
| `#brand`、`#brand-logo` | 左上角位置、图标大小和圆角 |
| `.slide`、`#vignette` | 背景裁切位置、上下渐变遮罩 |
| `#side-panels`、`.panel` | 信息栏宽度、背景透明度和圆角 |
| `#music-card` | 播放器宽度及与左边、底边的距离 |
| `#load-area`、`#load-fill` | 加载区域位置和进度条填充色 |

## 进服与排查

- 图片不显示时，检查文件名大小写和相对路径。音乐信息异常时先核对资源目录名，再查看[已知限制](CHANGELOG.md)。
- 提交问题时请附框架、复现步骤和已去除敏感信息的错误日志。

## 许可

代码采用 [MIT 许可证](LICENSE)，保留原始版权声明。

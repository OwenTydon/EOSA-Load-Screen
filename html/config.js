// ============================================================
// EOSA Load Screen 进服动画配置 —— 只改这个文件就能自定义全部内容
// ============================================================
window.LOADSCREEN_CONFIG = {

  // ---- 界面语言：'zh-CN' 简体中文 / 'en' English ----
  language: "zh-CN",

  // ---- 服务器信息（右侧信息栏顶部）----
  serverName: "我的服务器",
  serverSubtitle: "角色扮演 | 沉浸体验",
  logo: "images/logo.png",   // 左上角 EOSA Load Screen 左边的服务器 LOGO（换图：覆盖 html/images/logo.png 或改此路径）

  // ---- 轮播图片 ----
  // 把图片放进 html/images/ 文件夹，再把文件名写在这里
  // 建议尺寸 1920×1080，最大不要超过 2K（2560×1440），jpg/png 都行
  // 每张图可以单独设置停留秒数：写成 { src: "路径", duration: 秒数 }
  // 不写 duration 的图，用下面 slideIntervalSeconds 的统一秒数
  images: [
    { src: "images/slide1.jpg", duration: 6 },
    { src: "images/slide2.jpg", duration: 6 },
    { src: "images/slide3.jpg", duration: 6 },
  ],
  slideIntervalSeconds: 6,   // 没单独设置 duration 的图片，统一停留几秒
  crossfadeSeconds: 1.2,     // 黑幕渐隐/渐入时长（秒）：当前图先渐隐到全黑，下一张再从黑幕渐入
  kenBurns: true,            // 图片缓慢推近效果，true 开 / false 关

  // ---- 背景音乐 ----
  // 把音乐放进 html/music/ 文件夹，再把文件名写在这里（mp3/ogg）
  // 可以放多首，会按顺序循环播放；不想放音乐就写成空数组 []
  // 只填链接即可，自动读取歌名和封面（不读歌手），最多 5 条：
  // 网易云歌曲链接直接粘贴（分享链接/歌曲页链接都行），自动解析播放
  // 本地 mp3 放 html/music/ 写路径，读文件标签；直链写完整 https:// 地址
  music: [
    // "https://music.163.com/song?id=1901371647",
    // "music/bgm1.mp3",
  ],
  musicTitle: "背景音乐",     // 没写 title 时的默认曲名
  musicArtist: "",           // 没写 artist 时的默认歌手
  defaultVolume: 0.2,        // 默认音量 0~1（默认 20%）
  autoplayMuted: false,      // true = 进服先静音，玩家点喇叭才出声

  // ---- 运营组人员（右侧信息栏）----
  // 头像图片放进 html/avatars/，avatar 写路径；没有头像就写 ""，会显示名字首字
  staff: [
    { name: "管理员 A", role: "运营组", avatar: "" },
    { name: "管理员 B", role: "运营组", avatar: "" },
    { name: "管理员 C", role: "版主", avatar: "" }
  ],

  // ---- 联系方式（右侧信息栏底部，一行一条）----
  contacts: [],

  // ---- 右侧面板：更新 / 新闻（一行一条）----
  news: [
    "服务器已开服，欢迎新市民入境",
    "每日简报与白名单审核已自动化",
  ],

  // ---- 右侧面板：服务器规则（一行一条）----
  rules: [
    "禁止超人扮演、混淆扮演与无故 DM",
    "执法互动须给对方反应与投降机会",
    "详细规则见 KOOK 与 EOSA 文库",
  ],

  // ---- 右侧面板：图库（留空则自动用轮播图）----
  gallery: [],

  // ---- 底部提示文字 ----
  tips: [
    "正在连接服务器，请稍候…",
    "进服后请先阅读新手指南",
    "遇到问题请到 KOOK 提交工单",
  ],
  tipIntervalSeconds: 5,
};

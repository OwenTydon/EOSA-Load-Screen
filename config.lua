Config = {}

-- 界面语言：'zh-CN' 简体中文 / 'en' English
-- 注意：加载界面文字在 html/config.js 的 language 字段同步设置，两处保持一致
Config.Locale = 'zh-CN'

-- 框架：'auto' 自动兼容 ESX / QBox / QBCore（推荐，不用改）
-- 本插件无硬依赖，不装任何框架也能运行（靠通用出生事件 + 超时兜底关闭）
Config.Framework = 'auto'

-- 加载界面最长显示秒数（超时兜底关闭）
Config.MaxShowSeconds = 90

fx_version 'cerulean'
game 'gta5'
lua54 'yes'

author 'EOSA'
-- Copyright (c) 2026 EOSA WIKI
description 'EOSA Load Screen：图片轮播（黑幕渐隐渐入）+ 自定义音乐 + 加载进度 + 右侧信息栏，兼容 ESX/QBox/QBCore'
version '0.1.0'

-- 依赖说明：本插件无硬依赖，不装任何框架也能运行。
-- 框架兼容靠事件监听实现（ESX / QBox / QBCore 出生事件），
-- 因此不在此声明 dependencies，避免框架未启动时资源被拦截。
-- 如需强制框架先启动，可自行取消下面一行的注释并改成你的框架资源名：
-- dependencies { 'qbx_core' }

loadscreen 'html/index.html'
loadscreen_cursor 'yes'
loadscreen_manual_shutdown 'yes'

shared_scripts {
    'config.lua',
    'locales/zh-CN.lua',
    'locales/en.lua',
}

client_script 'client.lua'
server_script 'server.lua'

files {
    'html/index.html',
    'html/style.css',
    'html/locales.js',
    'html/config.js',
    'html/app.js',
    'html/images/*.jpg',
    'html/images/*.png',
    'html/music/*.mp3',
    'html/music/*.ogg',
    'html/avatars/*.jpg',
    'html/avatars/*.png',
}

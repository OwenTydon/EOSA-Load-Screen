-- 进服动画手动关闭：兼容 ESX / QBox / QBCore 三种框架
-- 玩家出生/角色加载完成后关闭加载界面，另有超时兜底

local closed = false
local function closeLoadScreen()
    if closed then return end
    closed = true
    ShutdownLoadingScreen()
    ShutdownLoadingScreenNui()
end

-- 通用出生事件（spawnmanager）
AddEventHandler('playerSpawned', function()
    closeLoadScreen()
end)

-- ESX：角色加载完成
RegisterNetEvent('esx:playerLoaded', function()
    closeLoadScreen()
end)

-- QBCore / QBox：角色加载完成（两家共用此事件名）
RegisterNetEvent('QBCore:Client:OnPlayerLoaded', function()
    closeLoadScreen()
end)

-- QBox 额外事件（部分版本触发）
RegisterNetEvent('qbx_core:client:playerLoaded', function()
    closeLoadScreen()
end)

-- 超时兜底：最长显示 90 秒，避免卡死在加载界面
CreateThread(function()
    Wait((Config.MaxShowSeconds or 90) * 1000)
    closeLoadScreen()
end)

-- 网易云歌曲信息：客户端不能用 PerformHttpRequest（仅服务端可用），
-- 改为向服务端请求，服务端查询并缓存后回传，再转发给加载界面
local pendingMeta = {}
RegisterNUICallback('fetchSongMeta', function(data, cb)
    local id = data and tostring(data.id or '')
    if id == '' then cb({ ok = false }) return end
    pendingMeta[id] = cb
    TriggerServerEvent('eosa_load_screen:requestSongMeta', id)
    -- 超时兜底：服务端无响应时不让页面一直等
    SetTimeout(8000, function()
        if pendingMeta[id] then pendingMeta[id]({ ok = false }) pendingMeta[id] = nil end
    end)
end)
RegisterNetEvent('eosa_load_screen:songMeta', function(id, meta)
    id = tostring(id)
    if pendingMeta[id] then pendingMeta[id](meta or { ok = false }) pendingMeta[id] = nil end
end)

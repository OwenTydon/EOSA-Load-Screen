-- eosa_load_screen 服务端：启动信息及歌曲信息缓存，无硬依赖
local resource = GetCurrentResourceName()
local version = GetResourceMetadata(resource, 'version', 0) or '0.1.0'
print(('^2[%s]^7 进服动画已启动，版本 %s，语言 %s，框架 %s（无硬依赖，兼容 ESX/QBox/QBCore）')
    :format(resource, version, Config.Locale, Config.Framework))

-- 网易云歌名/封面：服务端查询并缓存（PerformHttpRequest 仅服务端可用）
local metaCache = {}
RegisterNetEvent('eosa_load_screen:requestSongMeta', function(id)
    local src = source
    id = tostring(id or '')
    if not id:match('^%d+$') then
        TriggerClientEvent('eosa_load_screen:songMeta', src, id, { ok = false }) return
    end
    if metaCache[id] then
        TriggerClientEvent('eosa_load_screen:songMeta', src, id, metaCache[id]) return
    end
    PerformHttpRequest(('https://music.163.com/api/v3/song/detail?c=[{"id":%s}]'):format(id),
        function(status, body)
            local meta = { ok = false }
            if status == 200 and body then
                local ok, decoded = pcall(json.decode, body)
                if ok and decoded and decoded.songs and decoded.songs[1] then
                    local song = decoded.songs[1]
                    meta = { ok = true, title = song.name,
                             cover = song.al and song.al.picUrl or nil }
                end
            end
            metaCache[id] = meta
            TriggerClientEvent('eosa_load_screen:songMeta', src, id, meta)
        end, 'GET', '', { ['Referer'] = 'https://music.163.com/' })
end)

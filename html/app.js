(function () {
  var cfg = window.LOADSCREEN_CONFIG || {};
  var LOC = (window.LOADSCREEN_LOCALES || {})[cfg.language] || {};
  document.querySelectorAll('[data-i18n]').forEach(function(el){
    var v = LOC[el.getAttribute('data-i18n')]; if (v) el.textContent = v;
  });
  (function(){
    var tips = (cfg.tips || []).filter(Boolean), tipEl = document.getElementById('load-tip');
    if (!tips.length || !tipEl) return;
    var ti = 0; tipEl.textContent = tips[0];
    setInterval(function(){ ti = (ti + 1) % tips.length; tipEl.textContent = tips[ti]; },
      Math.max(2, cfg.tipIntervalSeconds || 5) * 1000);
  })();


  /* 左上角品牌 */
  document.getElementById('server-name').textContent = cfg.serverName || '';
  document.getElementById('server-subtitle').textContent = cfg.serverSubtitle || '';
  if (cfg.logo) { var lg = document.getElementById('brand-logo'); lg.src = cfg.logo; lg.style.display = 'block'; }

  /* 管理团队网格 */
  var grid = document.getElementById('staff-grid');
  if ((cfg.staff || []).length <= 2) grid.classList.add('centered');
  (cfg.staff || []).forEach(function (s) {
    var card = document.createElement('div'); card.className = 'staff-card';
    var av = document.createElement('div'); av.className = 'staff-avatar';
    if (s.avatar) { var img = document.createElement('img'); img.src = s.avatar; img.alt = ''; av.appendChild(img); }
    else av.textContent = (s.name || '?').charAt(0);
    var nm = document.createElement('div'); nm.className = 'staff-name'; nm.textContent = s.name || '';
    var rl = document.createElement('span'); rl.className = 'staff-role'; rl.textContent = s.role || '';
    card.appendChild(av); card.appendChild(nm); card.appendChild(rl);
    grid.appendChild(card);
  });

  function fillText(id, items) {
    var box = document.getElementById(id);
    (items || []).forEach(function (t) {
      var d = document.createElement('div');
      if (typeof t === 'string') d.textContent = t;
      else { var b = document.createElement('b'); b.textContent = (t.label || '') + ' '; d.appendChild(b); d.appendChild(document.createTextNode(t.value || '')); }
      box.appendChild(d);
    });
  }
  fillText('news-list', cfg.news);
  fillText('rules-list', cfg.rules);
  fillText('contact-list', cfg.contacts);

  var gal = document.getElementById('gallery-grid');
  (cfg.gallery && cfg.gallery.length ? cfg.gallery : (cfg.images || []).map(function(i){return typeof i==='string'?i:i.src;}))
    .forEach(function (src) { var im = document.createElement('img'); im.src = src; im.alt=''; gal.appendChild(im); });

  /* 面板折叠 */
  document.querySelectorAll('.panel-head').forEach(function (h) {
    h.addEventListener('click', function () { h.parentElement.classList.toggle('open'); });
  });

  /* 图片轮播：黑幕渐隐渐入 */
  var slidesBox = document.getElementById('slides');
  var fadeMs = Math.max(200, (cfg.crossfadeSeconds || 1.2) * 1000);
  var items = (cfg.images || []).map(function (it) {
    return typeof it === 'string' ? { src: it, duration: null } : { src: it.src, duration: it.duration };
  });
  var els = items.map(function (it) {
    var d = document.createElement('div');
    d.className = 'slide' + (cfg.kenBurns ? ' kenburns' : '');
    d.style.backgroundImage = 'url("' + it.src + '")';
    d.style.transitionDuration = fadeMs + 'ms';
    slidesBox.appendChild(d);
    return d;
  });
  if (els.length) {
    var cur = 0;
    requestAnimationFrame(function(){ requestAnimationFrame(function(){ els[0].classList.add('active'); }); });
    if (els.length > 1) {
      var next = function () {
        var stay = items[cur].duration == null ? (cfg.slideIntervalSeconds || 6) : items[cur].duration;
        setTimeout(function () {
          els[cur].classList.remove('active');
          cur = (cur + 1) % els.length;
          setTimeout(function () { els[cur].classList.add('active'); next(); }, fadeMs);
        }, Math.max(1, stay) * 1000);
      };
      next();
    }
  }

  /* 音乐 */
  var audio = document.getElementById('bgm');
  var btnPlay = document.getElementById('btn-play');
  var btnMute = document.getElementById('btn-mute');
  var progress = document.getElementById('music-progress');
  var volume = document.getElementById('music-volume');
  var timeEl = document.getElementById('music-time');
  function neteaseId(url) {
    var m = String(url).match(/music\.163\.com\/(?:#\/)?song\?id=(\d+)/) ||
            String(url).match(/music\.163\.com\/song\/(\d+)/) ||
            String(url).match(/[?&]id=(\d+)/);
    return (String(url).indexOf('163.com') > -1 && m) ? m[1] : null;
  }
  var tracks = (cfg.music || []).filter(function(t){ return t && (typeof t==='string' ? t : t.src); }).slice(0, 5).map(function (t) {
    var o = typeof t === 'string' ? { src: t, title: cfg.musicTitle || '背景音乐', artist: cfg.musicArtist || '' } : t;
    var nid = neteaseId(o.src);
    if (nid) { o.neteaseId = nid; o.src = 'https://music.163.com/song/media/outer/url?id=' + nid + '.mp3'; }
    return o;
  });
  var idx = 0, seeking = false;
  var ICON_PLAY = '<svg viewBox="0 0 24 24" width="15" height="15" fill="#c9ccd1"><path d="M7 4l13 8-13 8z"/></svg>';
  var ICON_PAUSE = '<svg viewBox="0 0 24 24" width="15" height="15" fill="#c9ccd1"><rect x="6" y="5" width="4" height="14" rx="1"/><rect x="14" y="5" width="4" height="14" rx="1"/></svg>';
  var ICON_SOUND = '<svg viewBox="0 0 24 24" width="16" height="16"><path d="M4 9v6h4l6 5V4L8 9H4z" fill="none" stroke="#c9ccd1" stroke-width="2" stroke-linejoin="round"/><path d="M17 9a4.5 4.5 0 0 1 0 6" fill="none" stroke="#c9ccd1" stroke-width="2" stroke-linecap="round"/></svg>';
  var ICON_MUTED = '<svg viewBox="0 0 24 24" width="16" height="16"><path d="M4 9v6h4l6 5V4L8 9H4z" fill="none" stroke="#c9ccd1" stroke-width="2" stroke-linejoin="round"/><path d="M17 9l5 6M22 9l-5 6" fill="none" stroke="#c9ccd1" stroke-width="2" stroke-linecap="round"/></svg>';
  function fmt(s){ if(!isFinite(s)||s<0)s=0; var m=Math.floor(s/60),x=Math.floor(s%60); return m+':'+(x<10?'0':'')+x; }
  function updPlay(){ btnPlay.innerHTML = audio.paused ? ICON_PLAY : ICON_PAUSE; }
  function updMute(){ btnMute.innerHTML = (audio.muted || audio.volume===0) ? ICON_MUTED : ICON_SOUND; }

  var pl = document.getElementById('playlist-list');
  function renderPlaylist() {
    pl.innerHTML = '';
    tracks.forEach(function (t, i) {
      var d = document.createElement('div');
      d.className = 'playlist-item' + (i === idx ? ' current' : '');
      d.textContent = (i + 1) + '. ' + (t.title || '背景音乐');
      d.addEventListener('click', function () { playTrack(i); });
      pl.appendChild(d);
    });
    if (!tracks.length) pl.innerHTML = '<div class="playlist-item">未配置音乐（config.js 里添加）</div>';
  }
  function playTrack(i) {
    if (!tracks.length) return;
    idx = ((i % tracks.length) + tracks.length) % tracks.length; window.__lsCurrentTrack = idx; window.__lsTracks = tracks;
    audio.src = tracks[idx].src;
    document.getElementById('music-title').textContent = tracks[idx].title || '背景音乐';
    document.getElementById('music-artist').textContent = '';
    var cEl = document.getElementById('music-cover'); if (tracks[idx].cover) { cEl.src = tracks[idx].cover; cEl.style.display = 'block'; } else { cEl.removeAttribute('src'); cEl.style.display = 'none'; }
    var p = audio.play(); if (p && p.catch) p.catch(function(){});
    renderPlaylist(); updPlay();
  }
  audio.volume = Math.min(1, Math.max(0, cfg.defaultVolume != null ? cfg.defaultVolume : 0.2));
  volume.value = Math.round(audio.volume * 100);
  audio.muted = !!cfg.autoplayMuted; updMute();
  if (tracks.length) { playTrack(0); audio.addEventListener('ended', function(){ playTrack(idx+1); }); }
  else {
    document.getElementById('music-title').textContent = cfg.musicTitle || '背景音乐';
    document.getElementById('music-artist').textContent = '未配置音乐';
    renderPlaylist();
  }
  btnPlay.addEventListener('click', function(){
    if (!tracks.length) return;
    if (audio.paused) { var p=audio.play(); if(p&&p.catch)p.catch(function(){}); } else audio.pause();
    setTimeout(updPlay, 50);
  });
  document.getElementById('btn-prev').addEventListener('click', function(){ playTrack(idx-1); });
  document.getElementById('btn-next').addEventListener('click', function(){ playTrack(idx+1); });
  btnMute.addEventListener('click', function(){ audio.muted = !audio.muted; updMute(); });
  volume.addEventListener('input', function(){ audio.volume = volume.value/100; if (audio.volume>0) audio.muted=false; updMute(); });
  progress.addEventListener('input', function(){ seeking = true; });
  progress.addEventListener('change', function(){
    if (isFinite(audio.duration) && audio.duration>0) audio.currentTime = progress.value/1000*audio.duration;
    seeking = false;
  });
  audio.addEventListener('timeupdate', function(){
    if (!seeking && isFinite(audio.duration) && audio.duration>0)
      progress.value = Math.round(audio.currentTime/audio.duration*1000);
    timeEl.textContent = fmt(audio.currentTime) + ' / ' + fmt(audio.duration);
  });
  var failStreak = 0;
  audio.addEventListener('error', function(){
    if (!tracks.length) return;
    failStreak++;
    if (failStreak < tracks.length) playTrack(idx + 1);
  }, true);
  audio.addEventListener('playing', function(){ failStreak = 0; });
  audio.addEventListener('play', updPlay);
  audio.addEventListener('pause', updPlay);

  var plHead = document.getElementById('playlist-head');
  plHead.addEventListener('click', function(){
    plHead.classList.toggle('open');
    document.getElementById('playlist-body').classList.toggle('open');
  });

  /* 加载进度 */
  var fill = document.getElementById('load-fill');
  var pctEl = document.getElementById('load-percent');
  var shown = 0;
  function setProgress(frac) {
    var pct = Math.round(Math.min(1, Math.max(0, frac)) * 100);
    if (pct < shown) pct = shown;
    shown = pct;
    fill.style.width = pct + '%';
    pctEl.textContent = pct + '%';
  }
  window.addEventListener('message', function (e) {
    var d = e.data || {};
    if (d.eventName === 'loadProgress' && typeof d.loadFraction === 'number') setProgress(d.loadFraction);
  });
  setTimeout(function(){
    if (shown === 0 && !window.invokeNative) {
      var demo = 0;
      var t = setInterval(function(){
        demo += Math.random()*0.09;
        if (demo >= 1) { demo = 1; clearInterval(t); }
        setProgress(demo);
      }, 400);
    }
  }, 1500);
})();

/* 音乐链接自动读取歌名/歌手/封面（ID3 标签） */
(function(){
  var cfg = window.LOADSCREEN_CONFIG || {};
  function parseID3(buf){
    var v = new DataView(buf), u8 = new Uint8Array(buf), out = {};
    if (u8.length < 10 || u8[0]!==0x49 || u8[1]!==0x44 || u8[2]!==0x33) return out;
    var size = ((u8[6]&0x7f)<<21)|((u8[7]&0x7f)<<14)|((u8[8]&0x7f)<<7)|(u8[9]&0x7f);
    var ver = u8[3], pos = 10, end = Math.min(10+size, u8.length);
    function text(bytes){
      if (!bytes.length) return '';
      var enc = bytes[0], b = bytes.subarray(1);
      try {
        if (enc===3) return new TextDecoder('utf-8').decode(b).replace(/\0.*$/,'').trim();
        if (enc===1||enc===2) return new TextDecoder(enc===1?'utf-16':'utf-16be').decode(b).replace(/\0.*$/,'').trim();
        return new TextDecoder('iso-8859-1').decode(b).replace(/\0.*$/,'').trim();
      } catch(e){ return ''; }
    }
    while (pos+10 <= end) {
      var id = String.fromCharCode(u8[pos],u8[pos+1],u8[pos+2],u8[pos+3]);
      if (!/^[A-Z0-9]{4}$/.test(id)) break;
      var fsize = ver>=4 ? (((u8[pos+4]&0x7f)<<21)|((u8[pos+5]&0x7f)<<14)|((u8[pos+6]&0x7f)<<7)|(u8[pos+7]&0x7f))
                         : v.getUint32(pos+4);
      if (fsize<=0 || pos+10+fsize>u8.length) break;
      var frame = u8.subarray(pos+10, pos+10+fsize);
      if (id==='TIT2') out.title = text(frame);
      else if (id==='TPE1') out.artist = text(frame);
      else if (id==='APIC') {
        var p=1; while(p<frame.length && frame[p]!==0) p++;
        var mime = new TextDecoder('iso-8859-1').decode(frame.subarray(1,p)) || 'image/jpeg';
        p += 2; var enc=frame[0];
        if (enc===1||enc===2){ while(p+1<frame.length && !(frame[p]===0&&frame[p+1]===0)) p+=2; p+=2; }
        else { while(p<frame.length && frame[p]!==0) p++; p++; }
        if (p<frame.length) out.coverBlob = new Blob([frame.subarray(p)], {type:mime});
      }
      pos += 10 + fsize;
    }
    return out;
  }
  function applyMeta(i, meta){
    var tr = (window.__lsTracks||[])[i];
    if (tr){ if(meta.title) tr.title=meta.title; if(meta.cover) tr.cover=meta.cover;
      if(meta.coverBlob) tr.cover=URL.createObjectURL(meta.coverBlob); }
    var titleEl=document.getElementById('music-title'), artistEl=document.getElementById('music-artist');
    var items=document.querySelectorAll('.playlist-item');
    if (meta.title && items[i]) items[i].textContent=(i+1)+'. '+meta.title;
    if (window.__lsCurrentTrack===i){
      if (meta.title) titleEl.textContent=meta.title;
      var cov = meta.cover || (tr && tr.cover); if (cov){ var c=document.getElementById('music-cover'); c.src=cov; c.style.display='block'; }
    }
  }
  (cfg.music||[]).filter(function(t){ return t && (typeof t==='string' ? t : t.src); }).slice(0,5).forEach(function(t,i){
    var raw = typeof t==='string' ? t : t.src;
    var nm = String(raw).match(/163\.com[^0-9]*(\d{5,})/);
    if (String(raw).indexOf('163.com') > -1 && nm) {
      var nid = nm[1];
      var applyNetease = function(d){
        if (d && d.ok) applyMeta(i, { title:d.title, cover:d.cover });
        if (d && d.ok && d.cover && window.__lsCurrentTrack===i){
          var c=document.getElementById('music-cover'); c.src=d.cover; c.style.display='block';
        }
        if (d && d.ok && d.cover){
          var items=document.querySelectorAll('.playlist-item');
          if (items[i]) items[i].dataset.cover=d.cover;
        }
      };
      // 优先走 FiveM 客户端代理（绕跨域），浏览器预览走直连
      fetch('https://eosa_load_screen/fetchSongMeta', { method:'POST',
        headers:{'Content-Type':'application/json; charset=UTF-8'},
        body: JSON.stringify({ id:nid }) })
        .then(function(r){ return r.json(); }).then(applyNetease)
        .catch(function(){
          fetch('https://music.163.com/api/v3/song/detail?c='+encodeURIComponent('[{"id":'+nid+'}]'))
            .then(function(r){ return r.json(); })
            .then(function(d){ var s=d.songs&&d.songs[0]; if(s) applyNetease({ok:true,title:s.name,
              cover:s.al&&s.al.picUrl}); })
            .catch(function(){});
        });
      return;
    }
    var src = raw;
    if (!src || (typeof t==='object' && t.title && t.artist && t.cover)) return;
    fetch(src, {headers:{Range:'bytes=0-1048575'}}).then(function(r){ return r.arrayBuffer(); })
      .then(function(buf){ applyMeta(i, parseID3(buf)); })
      .catch(function(){ /* 跨域或无标签时保持 config 里的名字 */ });
  });
})();

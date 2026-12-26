const BUY = 'https://portaly.cc/MasaZl85/product/RigiMfP9u79mWygJppXb';
const LOG = [['1', '第1話 想法', '碰不到她 但可以一起生活', ''], ['2', '第2話 草稿', '這些 都是沒被選上的她', ''], ['3', '第3話 鞦韆', '叫她出來 她跑去盪鞦韆', ''], ['4', '第4話 24 像素', '她坐歪了一點點', ''], ['5', '第5話 她家的太陽', '跟著你電腦的時間走', ''], ['6', '第6話 點不動的她', '再出來 就沒反應了', '']];
const ASK = [['付款之後 怎麼拿到她？', '付款後，信箱會收到安裝檔的下載連結。序號在 24 小時內，另外寄到同一個信箱。'], ['我現在用手機 可以先買嗎？', '可以。連結會寄到信箱，回到電腦再打開就好。她只能住在 Windows 電腦裡，手機和 Mac 目前不能用。'], ['她會偷看我的電腦嗎？', '不會截圖，也不記錄你打的字。她只看最前面那個視窗的名稱和位置，看名稱可以關掉。平常不連網。每週看一次有沒有新版本，有的話她會問你，按了才下載安裝，不想要可以在選單關掉。她記得的事都存在你的電腦裡，檢查時不會送出去。'], ['她像 AI 那樣 什麼都能聊嗎？', '不會。她說的話是事先寫好的，一千多句，會看時間、季節和你在做的事來選。所以她說話不用連網，也沒有月費。'], ['我的電腦跑得動嗎？', '需要 64 位元的 Windows 10 或 11、4 GB 記憶體、1 GB 空間。'], ['可以先試用嗎？', '目前沒有試用。上面「看她過一天」的影片，就是程式實際的樣子。'], ['安裝時跳出 Windows 的提醒？', '新程式常會這樣，因為下載的人還不多。先確認檔案是從信裡的連結下載的，再按「更多資訊」和「仍要執行」。不放心的話，可以先不裝。'], ['圖是怎麼畫的？', '底圖用 AI 生成，再經過挑選、拆圖層和修整，做成會動的她。'], ['換電腦還能用嗎？', '換電腦、重灌都用同一組序號，請把信留著。序號不見或有問題，到 IG @uk_masa.zlong 私訊。']];
const $ = s => document.querySelector(s), $$ = s => [...document.querySelectorAll(s)], clamp = (v, a = 0, b = 1) => Math.max(a, Math.min(b, v)), mix = (a, b, t) => a + (b - a) * t, span = (p, a, b) => clamp((p - a) / (b - a)), ease = t => t * t * (3 - 2 * t);
const still = matchMedia('(prefers-reduced-motion:reduce)').matches;

$$('[data-buy]').forEach(a => { a.href = BUY; a.target = '_blank'; a.rel = 'noopener'; });
$('#street').innerHTML = LOG.map(([n, t, d, u]) => { const i = `<i><img src="media/win${n}.webp" alt="" loading="lazy"></i><b>${t}</b><span>${d}</span>`; return u ? `<a href="${u}" target="_blank" rel="noopener">${i}</a>` : `<div>${i}</div>`; }).join('');
$('#chat').innerHTML = ASK.map(([q, a], i) => `<details${i < 2 ? ' open' : ''}><summary>${q}</summary><div><img src="media/star_calm.webp" alt="" loading="lazy"><p>${a}</p></div></details>`).join('');

const SKY = { hero: ['#b9c4f5', '#dccdf0', '#ffdbe0', 0], door: ['#b9d3f7', '#d9dcf8', '#ffe6d9', 0], out: ['#bfe0f5', '#dfe6fb', '#fde3ea', 0], focus: ['#5f5aa8', '#8f78c0', '#f0a7ae', .35], wear: ['#f2a9b6', '#f7c1b9', '#fde0c4', 0], diary: ['#3b3780', '#5a4a99', '#a06ea9', .8], log: ['#302d6c', '#3e3880', '#5d4c98', 1], ask: ['#2f2c68', '#38337a', '#453b85', 1], end: ['#26235a', '#302b6a', '#40367c', 1] };
const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16)), skies = Object.entries(SKY).map(([k, v]) => ({ el: document.getElementById(k), c: v.slice(0, 3).map(rgb), s: v[3] })), sky = $('#sky'), stars = $('.stars');

const rooms = { door: $('#door .room'), end: $('#end .room') }, frames = { door: $('#door .frame'), end: $('#end .frame') };
function arch(room, frame, k, W, H) {
  const phone = W < 821, w0 = phone ? W * .66 : Math.min(W * .3, H * .56), h0 = phone ? H * .56 : H * .72, e = k ** 2.2, w = mix(w0, W * 1.25, e), h = mix(h0, H * 1.45, e), x = (W - w) / 2, y = mix(phone ? H * .11 : H * .09, -H * .2, e), r = w / 2 * (1 - e * .8);
  room.style.clipPath = k > .995 ? 'none' : `inset(${Math.max(0, y)}px ${Math.max(0, x)}px ${Math.max(0, H - y - h)}px ${Math.max(0, x)}px round ${r}px ${r}px ${26 * (1 - e)}px ${26 * (1 - e)}px)`;
  const b = phone ? 10 : 14; Object.assign(frame.style, { left: x - b + 'px', top: y - b + 'px', width: w + b * 2 + 'px', height: h + b * 2 + 'px', borderRadius: `${r + b}px ${r + b}px ${36}px ${36}px`, opacity: 1 - span(k, .72, .95) });
}

const walk = $('#walk'), wg = walk.getContext('2d'), gaze = $('#gaze'), gg = gaze.getContext('2d'), WI = new Image(), GI = new Image(); let wAt = -1, gAt = -1, look = [0, 0], want = [0, 0], blink = 0, nextBlink = 2500, touched = 0;
const WN = 24, step = n => { n = ((n % WN) + WN) % WN; if (n === wAt || !WI.complete || !WI.naturalWidth) return; wAt = n; wg.clearRect(0, 0, 320, 528); wg.drawImage(WI, n % 6 * 320, Math.floor(n / 6) * 528, 320, 528, 0, 0, 320, 528); };
function eyes(now) {
  if (!GI.naturalWidth) return; if (now - touched > 2600) want = [Math.sin(now / 2300) * .9, Math.sin(now / 3700) * .5];
  look[0] += (want[0] - look[0]) * .13; look[1] += (want[1] - look[1]) * .13; if (now > nextBlink) { blink = now + 130; nextBlink = now + 2400 + Math.random() * 2600; }
  const x = Math.round(clamp((look[0] + 1) * 3, 0, 6)), y = Math.round(clamp(look[1] + 1, 0, 2)), n = (now < blink ? 21 : 0) + y * 7 + x; if (n === gAt) return; gAt = n; gg.clearRect(0, 0, 460, 550); gg.drawImage(GI, n % 7 * 460, Math.floor(n / 7) * 550, 460, 550, 0, 0, 460, 550);
}
addEventListener('pointermove', e => { const r = gaze.getBoundingClientRect(); if (!r.width) return; touched = performance.now(); want = [clamp((e.clientX - r.left - r.width / 2) / (innerWidth * .34), -1, 1), clamp((e.clientY - r.top - r.height * .26) / (innerHeight * .34), -1, 1)]; }, { passive: true });

const door = $('#door'), out = $('#out'), focus = $('#focus'), diary = $('#diary'), ask = $('#ask'), end = $('#end'), day2 = $('#door .room img:nth-child(2)'), when = $('.when'), whenP = $$('.when p'), clock = $('#clock'), peek = $('.peek'), win = $('.win'), tab = $('.tab'), winI = $$('.win img'), pan = { door: $$('#door .room img'), end: $$('#end .room img') }, call = $('#call'), talkH = $('.talk h2'), bubs = $$('.bub'), lit = $('#lit'), min = $('#min'), lines = $$('#lines li'), hush = $('.hush'), deal = $('.deal'), float = $('.float');
const prog = el => { const r = el.getBoundingClientRect(); return clamp(-r.top / (r.height - innerHeight)); }, near = el => { const r = el.getBoundingClientRect(); return r.top < innerHeight * 1.2 && r.bottom > -innerHeight * .2; };
const hm = m => `${String(Math.floor(m / 60)).padStart(2, '0')}:${String(Math.floor(m % 60 / 5) * 5).padStart(2, '0')}`;
function paint() {
  const W = innerWidth, H = $('#door .stage').clientHeight, phone = W < 821;
  let a = skies[0], b = skies[0], t = 0; for (let i = 0; i < skies.length; i++) if (skies[i].el.getBoundingClientRect().top <= H * .1) { a = skies[i]; b = skies[i + 1] || a; t = b === a ? 0 : 1 - clamp((b.el.getBoundingClientRect().top - H * .1) / (H * .9)); }
  const c = a.c.map((s, i) => `rgb(${s.map((v, j) => Math.round(mix(v, b.c[i][j], t))).join(',')})`); sky.style.background = `linear-gradient(${c[0]},${c[1]} 55%,${c[2]})`; stars.style.opacity = mix(a.s, b.s, t);
  if (near(door)) { const p = prog(door), k = ease(span(p, .06, .44)); arch(rooms.door, frames.door, k, W, H); if (!phone) pan.door.forEach(i => i.style.transform = `translateX(${(1 - k) * 28}%)`); peek.style.opacity = 1 - span(p, .04, .16); when.style.opacity = span(p, .44, .52); const d = span(p, .66, .78); day2.style.opacity = d; whenP[0].style.opacity = 1 - span(d, 0, .45); whenP[1].style.opacity = span(d, .55, 1); clock.textContent = hm(mix(510, 870, ease(span(p, .56, .9)))); }
  if (near(out)) {
    const p = prog(out), k = ease(span(p, .02, .2)), ww = phone ? W - 40 : Math.min(W * .46, 720), wh = ww * .6, wx = phone ? 20 : W * .06, wy = phone ? H * .3 : H * .1, x = mix(0, wx, k), y = mix(0, wy, k), w = mix(W, ww, k), h = mix(H, wh, k), gone = span(p, .5, .58);
    Object.assign(win.style, { left: x + 'px', top: y + 'px', width: w + 'px', height: h + 'px', borderRadius: 30 * k + 'px', boxShadow: `0 ${30 * k}px ${60 * k}px -24px #51407a88`, opacity: 1 - gone, transform: `translateY(${gone * 60}px) scale(${1 - gone * .12})`, visibility: gone >= 1 ? 'hidden' : 'visible' }); winI.forEach(i => i.style.objectPosition = phone ? `${mix(95, 80, k)}% 50%` : '50% 50%'); winI[1].style.opacity = span(p, .29, .33); tab.style.opacity = k;
    const cv = span(p, .15, .22) * (1 - span(p, .34, .4)); Object.assign(call.style, { opacity: cv, visibility: cv > .02 ? 'visible' : 'hidden' }); call.classList.toggle('push', p > .27 && p < .31);
    const go = span(p, .3, .54), ch = phone ? H * .4 : H * .62, cw = ch * 320 / 528, x0 = phone ? -cw * .9 : wx + ww - cw * .62, x1 = W + cw * .1; Object.assign(walk.style, { height: ch + 'px', width: cw + 'px', left: mix(x0, x1, go) + 'px', top: (phone ? H * .57 : H * .3) + 'px', opacity: span(p, .3, .325) * (1 - span(go, .97, 1)) }); step(Math.floor(go * (phone ? 34 : 52)));
    const up = ease(span(p, .52, .62)); gaze.style.translate = `0 ${(1 - up) * 110}%`; talkH.style.opacity = span(p, .1, .17); talkH.style.transform = `translateY(${phone ? 0 : (1 - ease(gone)) * H * .275}px)`; bubs.forEach(u => { const q = ease(span(p, +u.dataset.in, +u.dataset.in + .05)); u.style.opacity = q; u.style.transform = `scale(${mix(.7, 1, q)}) translateY(${(1 - q) * 30}px)`; });
  }
  if (near(focus)) { const p = prog(focus), k = ease(span(p, .08, .86)), q = Math.cos(Math.PI * k) * 100; lit.setAttribute('d', `M0-100A100 100 0 0 1 0 100A${Math.abs(q).toFixed(1)} 100 0 0 ${q > 0 ? 0 : 1} 0-100Z`); min.textContent = Math.round(k * 25); }
  if (near(diary)) { const p = span(prog(diary), .06, .86) * lines.length; lines.forEach((l, i) => l.style.setProperty('--p', clamp(p - i))); }
  if (near(end)) { const p = prog(end); const e = ease(span(p, .3, .72)); arch(rooms.end, frames.end, 1 - e * .999, W, H); if (!phone) pan.end.forEach(i => i.style.transform = `translateX(${e * 31}%)`); hush.style.opacity = span(p, .02, .12) * (1 - span(p, .26, .36)); const q = span(p, .7, .84); Object.assign(deal.style, { opacity: q, visibility: q > .02 ? 'visible' : 'hidden', transform: `translateY(${(1 - q) * 40}px)` }); const u = ease(span(p, .66, .86)), cy = H * (phone ? .39 : .45); rooms.end.style.transformOrigin = `50% ${cy}px`; rooms.end.style.transform = frames.end.style.transform = `translateY(${(H * (phone ? .215 : .19) - cy) * u}px) scale(${mix(1, phone ? .62 : .42, u)})`; }
  const dr = diary.getBoundingClientRect(); float.classList.toggle('on', (dr.top < H * .3 && dr.bottom > H * .9) || (ask.getBoundingClientRect().top < H * .5 && $('#before').getBoundingClientRect().top > H));
}
call.onclick = () => { const r = out.getBoundingClientRect(); scrollTo({ top: scrollY + r.top + (r.height - innerHeight) * .66, behavior: still ? 'auto' : 'smooth' }); };

const air = $('#air'), ag = air.getContext('2d'); let fxOn = '', aw = 0, ah = 0; const N = 46, dot = Array.from({ length: N }, (_, i) => ({ x: Math.random(), y: Math.random(), z: .5 + Math.random(), r: Math.random() * 6, i }));
const size = () => { const d = Math.min(devicePixelRatio || 1, 2); aw = innerWidth; ah = innerHeight; air.width = aw * d; air.height = ah * d; ag.setTransform(d, 0, 0, d, 0, 0); };
const petal = (x, y, s, r) => { ag.save(); ag.translate(x, y); ag.rotate(r); ag.scale(s, s * (.45 + .55 * Math.abs(Math.cos(r * 1.2)))); ag.beginPath(); ag.moveTo(0, -9); ag.bezierCurveTo(9, -8, 8, 6, 0, 10); ag.bezierCurveTo(-8, 6, -9, -8, 0, -9); ag.fill(); ag.restore(); };
function breeze(now) {
  ag.clearRect(0, 0, aw, ah); const t = now / 1000, on = near(focus) ? fxOn : '';
  if (on === 'rain') { ag.strokeStyle = '#ffffff9c'; ag.lineWidth = 2.4; ag.lineCap = 'round'; ag.beginPath(); for (const d of dot) { const y = (d.y + t * (.7 + d.z * .5)) % 1.1 * ah, x = d.x * aw; ag.moveTo(x, y); ag.lineTo(x - 3, y + 20 * d.z); } ag.stroke(); return; }
  if (on === 'sea') { for (let k = 0; k < 3; k++) { ag.fillStyle = ['#ffffff38', '#cfd8ff55', '#a9b7f566'][k]; ag.beginPath(); ag.moveTo(0, ah); for (let x = 0; x <= aw + 20; x += 20) ag.lineTo(x, ah * (.8 + k * .055) + Math.sin(x / 130 + t * (1.1 - k * .2) + k * 2) * 13); ag.lineTo(aw, ah); ag.fill(); } return; }
  if (on === 'bug') { for (const d of dot.slice(0, 26)) { ag.globalAlpha = .25 + .75 * Math.max(0, Math.sin(t * 1.6 * d.z + d.r)); ag.fillStyle = '#fff0a6'; ag.beginPath(); ag.arc(d.x * aw + Math.sin(t * .7 + d.r) * 40, d.y * ah + Math.cos(t * .5 + d.r) * 30, 3 + 2 * d.z, 0, 7); ag.fill(); } ag.globalAlpha = 1; return; }
  if (on === 'fire') { for (const d of dot) { const u = (d.y + t * .16 * d.z) % 1; ag.globalAlpha = (1 - u) * .9; ag.fillStyle = d.i % 2 ? '#ffc36e' : '#ff9470'; ag.beginPath(); ag.arc(d.x * aw + Math.sin(t * 2 + d.r) * 18, ah * (1.02 - u * .8), 2 + 2.4 * d.z * (1 - u), 0, 7); ag.fill(); } ag.globalAlpha = 1; return; }
  const windy = on === 'wind', n = windy ? N : aw < 821 ? 7 : 12; for (const d of dot.slice(0, n)) { const v = windy ? 300 : 26, x = ((d.x * (aw + 160) - t * v * d.z) % (aw + 160) + aw + 160) % (aw + 160) - 80, y = ((d.y * (ah + 120) + t * (windy ? 60 : 34) * d.z) % (ah + 120)) - 60; ag.fillStyle = d.i % 3 ? '#ffb7cad9' : '#fff3f6e6'; petal(x + Math.sin(t + d.r) * 24, y, d.z * .95, t * (windy ? 3 : .7) + d.r); }
}
$$('.snd button').forEach(b => b.onclick = () => { fxOn = fxOn === b.dataset.fx ? '' : b.dataset.fx; $$('.snd button').forEach(o => o.setAttribute('aria-pressed', o.dataset.fx === fxOn)); });
$$('.pick button').forEach((b, i) => b.onclick = () => { $('#fit').dataset.on = i; $$('.pick button').forEach((o, k) => o.setAttribute('aria-pressed', k === i)); });

const tv = $('#tv'), vid = $('#vid'); $$('[data-play]').forEach(b => b.onclick = () => { vid.src = `media/${b.dataset.play}.mp4`; tv.showModal(); vid.play().catch(() => {}); }); const shut = () => { vid.pause(); tv.close(); }; $('.shut').onclick = shut; tv.onclick = e => e.target === tv && shut(); tv.addEventListener('close', () => vid.pause());

let dirty = true; addEventListener('scroll', () => dirty = true, { passive: true }); addEventListener('resize', () => { size(); dirty = true; });
size(); WI.onload = () => { wAt = -1; step(0); }; WI.src = 'media/walk.webp'; GI.onload = () => gAt = -1; GI.src = 'media/gaze.webp';
const tick = now => { if (dirty) { dirty = false; paint(); } if (!still) breeze(now); if (near(out)) eyes(now); requestAnimationFrame(tick); }; paint(); requestAnimationFrame(tick);

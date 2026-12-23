(function () {
  const $ = (s, r = document) => r.querySelector(s), $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const app = $('#app'), dlg = $('#dlg');
  const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('sq.' + k)) ?? d; } catch (e) { return d; } }, set(k, v) { try { localStorage.setItem('sq.' + k, JSON.stringify(v)); } catch (e) { } } };
  const I = {
    back: 'M15 5l-7 7 7 7', play: 'M4 9v6h4l5 4V5L8 9zM16.5 8.5a5 5 0 010 7M19 6a8.5 8.5 0 010 12', gear: 'M4 7h9M17 7h3M4 17h3M11 17h9M15 4.5v5M9 14.5v5',
    mic: 'M12 3a3 3 0 013 3v5a3 3 0 01-6 0V6a3 3 0 013-3zM5.5 11a6.5 6.5 0 0013 0M12 17.5V21M8.5 21h7', book: 'M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14', slow: 'M12 7v5l3 2M12 3a9 9 0 109 9', redo: 'M4 12a8 8 0 108-8H7M10 1L7 4l3 3', stop: 'M7 7h10v10H7z', home: 'M4 11l8-7 8 7v9H4z', bag: 'M5 8h14l1 12H4zM9 8V6a3 3 0 016 0v2', x: 'M6 6l12 12M18 6L6 18'
  };
  const ico = n => `<svg class="ico" viewBox="0 0 24 24" aria-hidden="true"><path d="${I[n]}"/></svg>`;
  const prefs = Object.assign({ zh: true, auto: true, tap: false, rate: 1 }, store.get('prefs', {}));
  const savePrefs = () => store.set('prefs', prefs);
  const got = store.get('got', {}), saves = store.get('saves', {}), seen = store.get('phr', {});
  const story = id => STORIES.find(s => s.id === id) || PACKS.find(p => p.id === id);
  const tapMode = () => prefs.tap || !Speech.canListen;
  const inApp = /\bLine\/|FBAN|FBAV|Instagram/i.test(navigator.userAgent);
  let micOK = false, G = null, view = '', startAt = 0;

  /* ---------- 片語 ---------- */
  function rich(text, live) {
    const ph = findPhrases(text), out = []; let pos = 0, cur = null;
    text.split(/(\s+)/).forEach((w, k) => {
      const a = pos, b = pos += w.length;
      if (k % 2) { out.push(w); return; }
      const p = ph.find(x => a < x.end && b > x.start);
      if (cur && p !== cur) { out.push(out.pop() === ' ' ? '</span> ' : '</span>'); cur = null; }
      if (p && p !== cur) { out.push(`<span role="button" tabindex="0" class="ph" data-ph="${esc(p.p.en)}">`); cur = p; }
      out.push(live ? `<span class="w">${esc(w)}</span>` : esc(w));
    });
    if (cur) out.push('</span>');
    return out.join('');
  }
  function collect(text) {
    let n = 0;
    for (const x of findPhrases(text)) if (!seen[x.p.en]) { seen[x.p.en] = text; n++; }
    if (n) store.set('phr', seen);
    return n;
  }
  const total = PHRASES.length;
  function showDef(btn) {
    const p = PHRASES.find(x => x.en === btn.dataset.ph), box = btn.closest('[data-def]');
    let d = $('.def', box);
    if (d && d.dataset.k === p.en) { d.remove(); return; }
    if (!d) { d = document.createElement('p'); d.className = 'def'; box.append(d); }
    d.dataset.k = p.en;
    d.innerHTML = `<b>${esc(p.en)}</b><span>${esc(p.zh)}</span>`;
    if (G) { quiet(); Speech.speak(p.en, null, prefs.rate, () => state('idle')); } else Speech.speak(p.en, null, prefs.rate);
  }

  /* ---------- 首頁 ---------- */
  const GROUPS = [['談生意', '開價、提案、簽約、收款', ['deal', 'proposal', 'contract', 'payment', 'client', 'dinner']],
    ['會議專業', '主持、簡報、募資、危機處理', ['investor', 'crisis', 'meeting', 'call', 'present', 'network']],
    ['辦公室', '閒聊、面談、帶人、談條件', ['office', 'coffee', 'newbie', 'raise', 'review', 'interview']],
    ['中醫診所', '接電話、當翻譯、談合作、上電視', ['consult', 'herbs', 'tvcrew', 'corporate', 'booking', 'frontdesk', 'clinicboss']],
    ['生活趣事', '約會、室友、派對、旅行', ['date', 'roommate', 'party', 'london']],
    ['探險奇遇', '海盜、雪山、叢林，還有外星人', ['pirate', 'yeti', 'jungle', 'train', 'space', 'hotel']]]
    .map(([h, sub, ids]) => [h, sub, ids.filter(story)]);
  const ALL = '全部', EXAM = '公民考試', packs = g => PACKS.filter(p => p.group === g);
  const MINI = { 辦公室: 'office', 生活趣事: 'life' }, talks = PACKS.filter(p => p.type === 'talk'), nTalk = talks.reduce((a, p) => a + p.keys.length, 0);
  let tab = store.get('tab', GROUPS[0][0]), kind = store.get('kind', 'mini');
  if (tab !== ALL && tab !== EXAM && !GROUPS.some(g => g[0] === tab)) tab = GROUPS[0][0];
  const head = (h, sub) => `<h2>${h}<small>${sub}</small></h2>`;
  const tile = p => { const g = got[p.id] || []; return `<button type="button" class="tile" data-open="${p.id}" style="--c:${p.color}"><b>${p.zh}</b><small>${saves[p.id] ? '可以繼續' : g.includes('all') ? '全對' : g.includes('pass') ? '通過' : g.length ? '玩過了' : `${p.type === 'mock' ? '考 20' : p.keys.length} ${p.type === 'exam' || p.type === 'mock' ? '題' : '個情境'}`}</small></button>`; };
  const tiles = list => `<div class="tiles">${list.map(tile).join('')}</div>`;
  const link = (u, t) => `<a href="${u}" target="_blank" rel="noopener">${t}</a>`;
  const UPD = 'https://www.uscis.gov/citizenship/testupdates';
  function exam() {
    const ps = packs('citizen'), of = t => ps.filter(p => p.type === t);
    return `<section>${head('公民模擬考', '跟正式考試一樣用說的')}<div class="mock"><p><b>最多問 20 題，答對 12 題就通過，答錯 9 題就結束。</b>題目從官方題庫隨機抽，不含各州答案不同的 4 題。</p><p class="acts">${saves.us_mock ? '<button type="button" class="btn" data-go="us_mock">繼續上次</button><button type="button" class="btn ghostb" data-new="us_mock">重新開始</button>' : '<button type="button" class="btn" data-new="us_mock">開始模擬考</button>'}</p></div></section>
      <section>${head('分類練習', '答錯會馬上告訴你答案')}${tiles(of('exam'))}</section>
      <section>${head('面試對話', '報到、宣誓、表格問題、聽不懂怎麼說')}${tiles(of('iv'))}</section>
      <section class="facts">${head('考試須知', '')}<p>這裡用的是 2025 年版題庫，適用於 2025 年 10 月 20 日以後遞交 N-400 的人。更早遞交的人考 2008 年版，請看${link('https://www.uscis.gov/citizenship', ' USCIS 官網')}。</p>
        <p>總統、副總統、眾議院議長和首席大法官的名字會變。這裡用的是 2026 年 12 月官網列出的名字，面試前請再查一次${link(UPD, '最新答案')}。</p>
        <p>下面 4 題每一州答案不同，所以沒有放進練習，請先查好自己的答案：</p><ul>${CIVICS_OWN.map(([, q, zh, u]) => `<li><b>${esc(q)}</b><span class="zh">${zh}${link(u, '去查')}</span></li>`).join('')}</ul>
        <p>年滿 65 歲而且持綠卡滿 20 年的人，只需要準備 20 題特別題，用自己的語言回答，10 題答對 6 題就通過。練習時這些題目會標示「65/20」。</p>
        <p>這是練習用的遊戲，不是 USCIS 的官方網站，也不是法律意見。</p></section>`;
  }
  const group = ([h, sub, ids]) => {
    const long = `<div class="grid">${ids.map(cover).join('')}</div>`, m = MINI[h];
    if (!m) return `<section>${head(h, sub)}${long}</section>`;
    const ps = packs(m), n = ps.reduce((a, p) => a + p.keys.length, 0);
    if (tab === ALL) return `<section>${head(h, sub)}${long}</section><section>${head(h + '小情境', `${n} 個，一來一往就有反應`)}${tiles(ps)}</section>`;
    return `<section>${head(h, sub)}<div class="kinds" role="group" aria-label="玩法">${[['mini', `小情境 ${n}`], ['long', `長劇本 ${ids.length}`]].map(([k, t]) => `<button type="button" data-kind="${k}" aria-pressed="${k === kind}">${t}</button>`).join('')}</div>${kind === 'long' ? long : tiles(ps)}</section>`;
  };
  const shelf = () => tab === EXAM ? exam() : GROUPS.filter(g => tab === ALL || g[0] === tab).map(group).join('') + (tab === ALL ? exam() : '');
  function setTab(t) {
    tab = t; store.set('tab', t);
    $$('.tabs [data-tab]').forEach(b => b.setAttribute('aria-pressed', b.dataset.tab === t));
    $('#find').value = ''; $('#shelf').innerHTML = shelf();
  }
  // 搜尋劇本、小情境和考題，中英文都可以
  function search(v) {
    v = v.trim().toLowerCase();
    if (!v) { $('#shelf').innerHTML = shelf(); return; }
    const has = (...t) => t.join(' ').toLowerCase().includes(v), out = [];
    STORIES.forEach(s => has(s.title, s.zh, s.blurb) && out.push([`data-open="${s.id}"`, s.zh, s.title, '長劇本']));
    PACKS.forEach(p => { if (p.type === 'mock') return; const all = has(p.title, p.zh); p.keys.forEach((k, i) => { const n = p.nodes[k]; if (all || has(n.name, ...n.t, ...(p.type === 'exam' ? [] : n.o.flatMap(o => [o[0], o[1]])))) out.push([`data-new="${p.id}" data-at="${i}"`, p.type === 'exam' ? n.t[1] : n.name, n.t[0], p.zh]); }); });
    $('#shelf').innerHTML = `<section>${head(out.length ? `找到 ${out.length} 個` : '找不到', out.length ? out.length > 60 ? '先列出前 60 個，多打幾個字會更準' : '點一個直接開始' : '換個字試試，例如「請假」「點餐」「taxi」')}<ul class="hits">${out.slice(0, 60).map(([d, a, b, c]) => `<li><button type="button" ${d}><b>${esc(a)}</b><span>${esc(b)}</span><small>${esc(c)}</small></button></li>`).join('')}</ul></section>`;
  }
  // 同一類的下一個，讓玩家玩完可以直接接著玩
  function nextOf(id) { const p = story(id), ids = p.quick ? packs(p.group).filter(x => x.type !== 'mock').map(x => x.id) : GROUPS.find(g => g[2].includes(id))[2]; return ids[(ids.indexOf(id) + 1) % ids.length]; }
  function cover(id) {
    const s = story(id), [sc, w, m] = s.cover, n = Object.keys(s.ends).length, g = (got[id] || []).length;
    return `<button type="button" class="cover" data-open="${id}" style="--c:${s.color}">
      <span class="pic">${Art.scene(sc)}${Art.actor(w, m)}${saves[id] ? '<em>可以繼續</em>' : ''}</span>
      <span class="cap"><b>${esc(s.title)}</b><span class="zh">${s.zh}</span><small><i>${s.level}</i>${g ? `結局 ${g} / ${n}` : `${n} 種結局`}</small></span></button>`;
  }
  function home() {
    view = 'home'; G = null;
    const demo = [["I'm here for the coffee.", 0], ["Let's get started.", 1], ['Sorry, wrong room.', 0]];
    const last = [store.get('last', ''), ...Object.keys(saves)].find(id => saves[id] && story(id));
    app.className = 'home' + (last || Object.keys(got).length ? ' again' : ''); // 玩過的人直接看到選單
    app.innerHTML = `<header class="hero"><div class="say">
        <h1>開口冒險</h1>
        <p class="lead">角色問你問題，畫面給你幾句英文。<strong>唸出哪一句，劇情就往哪裡走。</strong></p>
        <p class="stat">${STORIES.length} 個劇本，${STORIES.reduce((a, s) => a + Object.keys(s.ends).length, 0)} 種結局，${nTalk} 個小情境，還有美國公民考試</p>
        <p class="acts">${last ? `<button type="button" class="btn" data-go="${last}">繼續「${story(last).zh}」</button>` : '<button type="button" class="btn" id="pick">挑一個劇本</button>'}<a class="btn ghostb" href="#/book">${ico('book')}片語本 ${Object.keys(seen).length}</a></p>
      </div>
      <div class="stagepic" aria-hidden="true">${Art.scene('meeting')}${Art.actor('leo', 'worried')}${Art.actor('grant', 'surprised')}${Art.actor('nina', 'happy')}
        <div class="demo"><p>Do you want to kick things off?</p><ol>${demo.map(([t, on]) => `<li${on ? ' class="on"' : ''}>${t.split(' ').map((w, i) => `<span style="--i:${i}">${w}</span>`).join(' ')}</li>`).join('')}</ol></div></div></header>
      ${notice()}
      <main><div class="tabs" role="group" aria-label="劇本分類">${[...GROUPS.map(g => [g[0], g[2].length + (MINI[g[0]] ? packs(MINI[g[0]]).reduce((a, p) => a + p.keys.length, 0) : 0)]), [EXAM, '124 題'], [ALL, STORIES.length + nTalk]].map(([t, n]) => `<button type="button" data-tab="${t}" aria-pressed="${t === tab}">${t}<small>${n}</small></button>`).join('')}<button type="button" id="lucky">隨機<small>抽一個</small></button></div>
        <input id="find" type="search" placeholder="搜尋情境，例如：請假、點餐、taxi" aria-label="搜尋情境">
        <div id="shelf">${shelf()}</div></main>
      <footer><p>語音辨識由瀏覽器提供，聲音可能會送到瀏覽器廠商的伺服器處理；這個網站不會錄音，進度只存在你的裝置上。</p></footer>`;
  }
  function notice() {
    if (inApp) return '<p class="notice">想用說的來玩，請點選單，改用 Safari 或 Chrome 開啟。留在這裡多半不能用麥克風，但可以用點選的方式玩。</p>';
    if (!Speech.canListen) return '<p class="notice">這個瀏覽器不支援語音辨識，已改成點選模式。想用說的來玩，請用電腦或 Android 的 Chrome、Edge，或 iPhone 的 Safari。</p>';
    return '';
  }
  function intro(id) {
    const s = story(id), [sc, w, m] = s.cover, g = got[id] || [];
    if (s.quick) return packIntro(s);
    dlg.className = 'intro'; dlg.style.setProperty('--c', s.color);
    dlg.innerHTML = `<div class="pic">${Art.scene(sc)}${Art.actor(w, m)}</div><button type="button" class="round close" data-close aria-label="關閉">${ico('x')}</button>
      <div class="body"><h2 id="dlgTitle">${esc(s.title)}</h2><p class="zh">${s.zh}（難度 ${s.level}）</p><p>${s.blurb}</p>
      <p class="endsh">結局收集 ${g.length} / ${Object.keys(s.ends).length}<small>選不同句子，結局也不同</small></p>
      <ul class="ends" aria-label="結局收集">${Object.entries(s.ends).map(([k, e]) => `<li class="${g.includes(k) ? e[0] : ''}">${g.includes(k) ? e[2] : '未解鎖'}</li>`).join('')}</ul>
      <p class="acts">${saves[id] ? `<button type="button" class="btn" data-go="${id}">繼續上次</button><button type="button" class="btn ghostb" data-new="${id}">重新開始</button>` : `<button type="button" class="btn" data-new="${id}">開始</button>`}</p></div>`;
    dlg.showModal();
  }

  function packIntro(p) {
    const [sc, w, m] = p.cover, q = p.type === 'exam';
    dlg.className = 'intro pack'; dlg.style.setProperty('--c', p.color);
    dlg.innerHTML = `<div class="pic">${Art.scene(sc)}${Art.actor(w, m)}</div><button type="button" class="round close" data-close aria-label="關閉">${ico('x')}</button>
      <div class="body"><h2 id="dlgTitle">${esc(p.zh)}</h2><p class="zh">${esc(p.title)}（難度 ${p.level}）</p>
      <p class="acts">${saves[p.id] ? `<button type="button" class="btn" data-go="${p.id}">繼續上次</button><button type="button" class="btn ghostb" data-new="${p.id}">重新開始</button>` : `<button type="button" class="btn" data-new="${p.id}">${p.type === 'mock' ? '開始模擬考' : `從頭開始，共 ${p.keys.length} ${q ? '題' : '個'}`}</button>`}</p>
      ${p.type === 'mock' ? '' : `<p class="endsh">${q ? '或從某一題開始' : '或直接挑一個情境'}</p><ol class="sits">${p.keys.map((k, i) => `<li><button type="button" data-new="${p.id}" data-at="${i}">${esc(q ? p.nodes[k].t[1] : p.nodes[k].name)}</button></li>`).join('')}</ol>`}</div>`;
    dlg.showModal();
  }

  /* ---------- 遊戲 ---------- */
  const mix = a => { for (let i = a.length - 1; i > 0; i--) { const j = Math.random() * (i + 1) | 0; [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const fresh = (id, at = 0) => {
    const s = story(id), seq = s.quick ? s.type === 'mock' ? mix([...s.keys]).slice(0, 20) : s.keys.slice(at) : null;
    return { id, node: seq ? seq[0] : 'start', items: [], log: [], hist: [], seq };
  };
  const right = () => G.log.filter(l => l[3]).length;
  // 小情境和考題照順序往下走，走完再看表現決定結局
  function nextNode() {
    const s = story(G.id), n = G.log.length, ok = right();
    if (s.type === 'mock') { if (ok >= 12) return 'pass'; if (n - ok >= 9) return 'fail'; }
    if (n < G.seq.length) return G.seq[n];
    if (s.type === 'exam') return ok === n ? 'all' : ok / n >= .6 ? 'pass' : 'fail';
    if (s.type === 'iv') return ok / n >= .8 ? 'pass' : 'fail';
    return ok / n >= .7 ? 'pro' : ok / n > .3 ? 'mix' : 'joker';
  }
  function enter(id) {
    const sv = saves[id], at = startAt; startAt = 0;
    G = sv && (story(id).nodes[sv.node]) ? { ...fresh(id), ...sv } : fresh(id, at);
    show();
  }
  const persist = () => { saves[G.id] = { node: G.node, items: G.items, log: G.log, hist: G.hist, ...(G.seq && { seq: G.seq }) }; store.set('saves', saves); store.set('last', G.id); };
  function show() {
    view = 'play';
    const s = story(G.id), n = s.nodes[G.node], c = Art.cast[n.w];
    G.opts = n.o.filter(o => !o[3]?.need || G.items.includes(o[3].need));
    if (s.quick) mix(G.opts); // 正經的答案不要老是排第一
    G.fails = 0; G.done = false; G.react = false;
    app.className = 'play' + (prefs.zh ? '' : ' nozh') + (tapMode() ? ' tap' : '');
    app.style.setProperty('--c', s.color);
    app.innerHTML = `<div class="stage">${Art.scene(n.s)}${Art.actor(n.w, n.m)}
        <div class="bar"><a class="round" href="#/" aria-label="回首頁">${ico('back')}</a><span class="ttl">${s.quick ? `${G.log.length + 1} / ${G.seq.length} ${s.type === 'mock' ? `答對 ${right()}` : esc(n.name)}` : esc(s.title)}</span><button type="button" class="round" id="setBtn" aria-label="設定">${ico('gear')}</button></div>
        <p class="who">${esc(c.name)}<small>${esc(n.role || c.role)}</small></p>
        ${G.items.length ? `<ul class="items" aria-label="你有的東西">${G.items.map(k => `<li title="${esc(s.items[k][1])}">${esc(s.items[k][0])}</li>`).join('')}</ul>` : ''}
      </div>
      <div class="panel"><div class="scrolly">
        ${n.n ? `<div class="narr" data-def><p>${rich(n.n[0])}</p><p class="zh">${esc(n.n[1])}</p></div>` : ''}
        ${n.senior ? '<p class="tag65">65/20 特別題</p>' : ''}<div class="line" data-def><p class="en">${rich(n.t[0])}</p><p class="zh">${esc(n.t[1])}</p>
          <div class="tools"><button type="button" id="again">${ico('play')}再聽一次</button><button type="button" id="slow">${ico('slow')}慢速</button><button type="button" id="zhBtn" aria-pressed="${prefs.zh}">中文</button></div></div>
        <ol class="opts" aria-label="你可以說">${G.opts.map((o, i) => `<li class="opt" data-i="${i}" data-def style="--n:${i}"><div class="txt"><p class="en">${rich(o[0], true)}</p><p class="zh">${esc(o[1])}</p>${o[3]?.need ? `<p class="need">因為你有${esc(s.items[o[3].need][1])}</p>` : ''}</div>
          <button type="button" class="hear" aria-label="聽這一句的發音">${ico('play')}</button><button type="button" class="pick">選這句</button></li>`).join('')}</ol></div>
        <div class="dock"><button type="button" id="mic">${ico('mic')}</button><p id="msg" role="status"></p><button type="button" class="btn" id="next" hidden>繼續</button></div>
      </div>`;
    collect(n.t[0]); if (n.n) collect(n.n[0]); G.opts.forEach(o => collect(o[0]));
    persist();
    say(1);
    if (saves[G.id].hist.length === 0) window.scrollTo(0, 0);
  }
  const IOS = /iPhone|iPad|iPod/.test(navigator.userAgent) || (/Mac/.test(navigator.platform) && navigator.maxTouchPoints > 1);
  const MSG = { idle: '按麥克風，把其中一句唸出來', talk: '仔細聽，想插話可以直接按麥克風', listen: '我在聽，請唸出其中一句', off: '點一句來回答' };
  function state(s, msg) {
    const d = $('.dock'); if (!d || !G || G.react) return;
    $('.stage .actor')?.classList.toggle('talking', s === 'talk');
    if (tapMode() && (s === 'idle' || s === 'talk')) s = 'off';
    d.dataset.s = s;
    $('#msg').textContent = msg || MSG[s] || '';
    const m = $('#mic'); m.innerHTML = ico(s === 'listen' ? 'stop' : 'mic'); m.setAttribute('aria-label', s === 'listen' ? '停止聆聽' : '開始說話');
  }
  const quiet = () => { Speech.abort(); Speech.stop(); clearMarks(); $('.stage .actor')?.classList.remove('talking'); };
  const clearMarks = () => $$('.opt .w.hit').forEach(w => w.classList.remove('hit'));
  function say(rate) {
    const n = story(G.id).nodes[G.node];
    quiet(); state('talk');
    Speech.speak(n.t[0], Art.cast[n.w], rate * prefs.rate, () => {
      if (!G || G.done) return;
      if (prefs.auto && micOK && !tapMode() && !dlg.open) hear(); else state('idle');
    });
  }
  function hear() {
    if (!G || G.done) return;
    if (!Speech.canListen) { state('off'); return; }
    quiet(); state('listen');
    const texts = G.opts.map(o => o[0]);
    Speech.listen({
      heard(alts, final) {
        micOK = true;
        const r = Match.pick(texts, alts, final);
        clearMarks();
        if (r.top.cov > .15) $$('.w', $$('.opt')[r.top.i]).forEach((w, k) => w.classList.toggle('hit', !!r.top.words[k]));
        if (r.hit) { choose(r.top.i, Math.round(r.top.cov * 100), 'voice'); return true; }
        G.heard = alts[0]; G.near = r.top;
        $('#msg').textContent = alts[0];
        return false;
      },
      end(err, any) {
        if (!G || G.done) return;
        if (err === 'not-allowed' || err === 'service-not-allowed' || err === 'start') {
          if (micOK) { micOK = false; state('idle'); return; } // 自動開麥被瀏覽器擋下，改成手動按
          G.fails = 2; allowPick(); state('idle', IOS ? '語音辨識沒有開放。請用 Safari 開啟並允許麥克風，再到 iPhone「設定 > 一般 > 鍵盤」打開「啟用聽寫」。也可以先用「選這句」繼續。' : '麥克風沒有開放。請在網址列允許使用麥克風，或先用「選這句」繼續。'); return;
        }
        if (err === 'network' || err === 'audio-capture' || err === 'language-not-supported') { G.fails = 2; allowPick(); state('idle', err === 'audio-capture' ? '找不到麥克風。可以先用「選這句」繼續。' : '語音辨識現在連不上。可以先用「選這句」繼續，或換用 Chrome、Safari。'); return; }
        if (!any) { state('idle', '沒有聽到聲音，再按一次麥克風試試'); return; }
        G.fails++; Speech.ding('no'); if (G.fails >= 2) allowPick();
        state('idle', `我聽到「${G.heard}」。${G.near.cov > .35 ? `很接近第 ${G.near.i + 1} 句，再唸一次看看` : '再試一次，慢慢唸就好'}`);
      }
    });
  }
  const allowPick = () => app.classList.add('canpick');
  function choose(i, pct, by) {
    if (G.done) return;
    G.done = true; Speech.stop(); if (by !== 'voice') Speech.abort();
    const s = story(G.id), o = G.opts[i], from = { node: G.node, items: [...G.items], n: G.log.length };
    $$('.opt').forEach((e, k) => e.classList.add(k === i ? 'chosen' : 'gone'));
    Speech.ding('ok');
    if (s.quick) return react(o, from, pct, by);
    const e = o[3] || {}; let msg = by === 'voice' ? `很好！唸對了 ${pct}%` : '選好了';
    if (e.give && !G.items.includes(e.give)) { G.items.push(e.give); msg += `，得到${s.items[e.give][1]}`; }
    state('done', msg);
    G.hist.push(from); G.log.push([o[0], o[1], by === 'voice' ? pct : null]);
    const me = G;
    setTimeout(() => { if (G !== me || view !== 'play') return; G.node = o[2]; s.ends[o[2]] ? finish() : show(); }, e.give ? 1700 : 1150);
  }
  // 小情境：對方馬上回應你說的話，再往下一個
  function react(o, from, pct, by) {
    const s = story(G.id), n = s.nodes[G.node], x = o[3], me = G, test = s.type === 'exam' || s.type === 'mock', judged = test || s.type === 'iv';
    G.hist.push(from); G.log.push([o[0], o[1], by === 'voice' ? pct : null, x.ok, test && !x.ok ? n.o.find(p => p[3].ok).slice(0, 2) : 0]);
    G.go = nextNode(); s.ends[G.go] || (saves[G.id] = { node: G.go, items: [], log: G.log, hist: G.hist, seq: G.seq }, store.set('saves', saves));
    state('done', (judged ? x.ok ? '答得好' : test ? '答錯了' : '可以說得更清楚' : x.ok ? '說得好' : '真敢說') + (by === 'voice' ? `，唸對 ${pct}%` : ''));
    setTimeout(() => {
      if (G !== me || view !== 'play') return;
      G.react = true;
      const st = $('.stage'), line = $('.line');
      $('.actor', st).outerHTML = Art.actor(n.w, judged ? x.ok ? 'happy' : 'worried' : x.ok ? 'happy' : 'surprised');
      $('.narr')?.remove();
      line.className = 'line react' + (judged ? x.ok ? ' yes' : ' no' : '');
      line.innerHTML = `<p class="en">${rich(x.r[0])}</p><p class="zh">${esc(x.r[1])}</p>${n.now ? `<p class="small">這個答案會隨選舉或任命改變，面試前請查${link(UPD, '官網最新答案')}。</p>` : ''}`;
      collect(x.r[0]);
      $('.scrolly').scrollTop = 0;
      $('.dock').dataset.s = 'react'; const b = $('#next'); b.hidden = false; b.focus({ preventScroll: true });
      $('.actor', st).style.animation = 'none'; $('.actor', st).classList.add('talking');
      if (s.type === 'mock') $('.ttl').textContent = `${G.log.length} / ${G.seq.length} 答對 ${right()}`;
      Speech.speak(x.r[0], Art.cast[n.w], prefs.rate, () => {
        if (G !== me || !G.react) return;
        $('.actor', st)?.classList.remove('talking');
        if (prefs.auto && !(judged && !x.ok) && !dlg.open) G.timer = setTimeout(() => G === me && G.react && forward(), 1200); // 答錯時停下來讓人看完
      });
    }, 650);
  }
  function forward() {
    clearTimeout(G.timer); Speech.stop(); G.react = false; G.node = G.go;
    story(G.id).ends[G.node] ? finish() : show();
  }
  function finish() {
    view = 'end';
    const s = story(G.id), k = G.node, e = s.ends[k], last = s.nodes[G.hist.at(-1).node], list = got[G.id] ||= [];
    const isNew = !list.includes(k); if (isNew) { list.push(k); store.set('got', got); }
    delete saves[G.id]; store.set('saves', saves);
    const said = G.log, ph = new Map(); said.forEach(l => findPhrases(l[0]).forEach(x => ph.set(x.p.en, x.p)));
    const missed = said.map((l, i) => l[4] && [s.nodes[G.seq[i]].t, l[4]]).filter(Boolean), test = s.type === 'exam' || s.type === 'mock';
    const score = missed.length ? `<h2>要再複習的題目</h2><ol class="said">${missed.map(([q, a]) => `<li><button type="button" class="hearp" data-say="${esc(a[0])}" aria-label="聽答案的發音">${ico('play')}</button><div><p class="en">${esc(q[0])}</p><p class="zh">${esc(q[1])}</p><p><b>${esc(a[0])}</b> ${esc(a[1])}</p></div></li>`).join('')}</ol>` : '';
    const v = said.filter(l => l[2] != null), avg = v.length ? Math.round(v.reduce((a, l) => a + l[2], 0) / v.length) : 0;
    app.className = 'play end' + (prefs.zh ? '' : ' nozh');
    app.innerHTML = `<div class="stage">${Art.scene(last.s)}${Art.actor(last.w, { good: 'happy', ok: 'neutral', odd: 'surprised' }[e[0]])}<div class="bar"><a class="round" href="#/" aria-label="回首頁">${ico('back')}</a><span class="ttl">${esc(s.title)}</span></div></div>
      <div class="panel"><div class="scrolly"><p class="kind ${e[0]}">${test ? '考試結果' : s.type === 'iv' ? '面試練習' : { good: '好結局', ok: '普通結局', odd: '意外結局' }[e[0]]}${isNew && !test && s.type !== 'iv' ? '，第一次發現' : ''}</p>
        <h1>${esc(e[1])}</h1><p class="zh big">${e[2]}</p><div class="tale" data-def><p class="en">${rich(e[3])}</p><p class="zh">${esc(e[4])}</p></div>
        <p class="prog"><span style="width:${(test ? right() / said.length : list.length / Object.keys(s.ends).length) * 100}%"></span></p><p class="small">${test ? `答對 ${right()} / ${said.length} 題` : `${s.quick ? '這一包' : '這個劇本'}的結局 ${list.length} / ${Object.keys(s.ends).length}`}${v.length ? `，這次開口 ${v.length} 句，平均唸對 ${avg}%` : ''}</p>
        <p class="acts"><button type="button" class="btn" id="undo">${ico('redo')}回到上一個選擇</button><button type="button" class="btn ghostb" data-new="${G.id}">從頭再玩</button><button type="button" class="btn ghostb" data-open="${nextOf(G.id)}">下一個：${story(nextOf(G.id)).zh}</button><a class="btn ghostb" href="#/">其他劇本</a></p>
        ${score}
        ${ph.size ? `<h2>這次用到的片語</h2><ul class="plist">${[...ph.values()].map(p => `<li><button type="button" class="hearp" data-say="${esc(p.en)}" aria-label="聽發音">${ico('play')}</button><b>${esc(p.en)}</b><span>${esc(p.zh)}</span></li>`).join('')}</ul>` : ''}
        <h2>你說過的句子</h2><ol class="said">${said.map(l => `<li><button type="button" class="hearp" data-say="${esc(l[0])}" aria-label="聽發音">${ico('play')}</button><div><p class="en">${esc(l[0])}</p><p class="zh">${esc(l[1])}</p></div>${l[2] != null ? `<em>${l[2]}%</em>` : ''}</li>`).join('')}</ol></div></div>`;
    collect(e[3]); Speech.ding('end');
  }

  /* ---------- 片語本 ---------- */
  function book() {
    view = 'book'; G = null; app.className = 'book';
    const mine = PHRASES.filter(p => seen[p.en]).sort((a, b) => a.en.localeCompare(b.en));
    app.innerHTML = `<header><a class="round" href="#/" aria-label="回首頁">${ico('back')}</a><h1>片語本</h1><p>遊戲裡遇到的片語會自動收進來，已收集 <b>${mine.length}</b> / ${total}</p>
      ${mine.length ? '<div class="find"><input id="q" type="search" placeholder="搜尋英文或中文" aria-label="搜尋片語"><button type="button" class="btn ghostb" id="hide" aria-pressed="false">遮住中文</button></div>' : ''}</header>
      ${mine.length ? `<ul class="cards">${mine.map(p => `<li data-t="${esc((p.en + p.zh).toLowerCase())}"><button type="button" class="hearp" data-say="${esc(p.en)}" aria-label="聽發音">${ico('play')}</button><div><b>${esc(p.en)}</b><span class="mean">${esc(p.zh)}</span><q>${esc(seen[p.en])}</q></div></li>`).join('')}</ul><p class="none" hidden>找不到符合的片語</p>` : '<div class="blank"><p>還沒有片語。玩一段劇情，畫線的字就會收進來。</p><button type="button" class="btn" data-open="coffee">玩咖啡閒聊</button></div>'}`;
  }

  function settings() {
    Speech.abort(); Speech.stop(); state('idle');
    dlg.className = 'set';
    const row = (id, on, t, d, dis) => `<label class="row"><span><b>${t}</b><small>${d}</small></span><input type="checkbox" role="switch" id="${id}"${on ? ' checked' : ''}${dis ? ' disabled' : ''}></label>`;
    dlg.innerHTML = `<div class="body"><h2 id="dlgTitle">設定</h2>${row('pZh', prefs.zh, '顯示中文', '想挑戰可以關掉')}${row('pAuto', prefs.auto, '自動開麥', '角色說完就直接聽你說')}${row('pTap', tapMode(), '點選模式', Speech.canListen ? '不方便出聲時，用點的選' : '這個瀏覽器只能用點選', !Speech.canListen)}
      <label class="row"><span><b>角色語速</b></span><select id="pRate">${[[.75, '慢'], [1, '正常'], [1.2, '快']].map(([v, t]) => `<option value="${v}"${v === prefs.rate ? ' selected' : ''}>${t}</option>`).join('')}</select></label>
      <p class="acts"><button type="button" class="btn" data-close>完成</button></p></div>`;
    dlg.showModal();
  }
  function applyPrefs() { savePrefs(); if (view === 'play') { app.classList.toggle('nozh', !prefs.zh); app.classList.toggle('tap', tapMode()); $('#zhBtn')?.setAttribute('aria-pressed', prefs.zh); if (!Speech.listening) state('idle'); } }

  /* ---------- 事件 ---------- */
  const go = h => { if (location.hash === h) route(); else location.hash = h; };
  document.addEventListener('click', e => {
    const t = e.target.closest('button,a,.ph,.opt'); if (!t) { if (e.target === dlg) dlg.close(); return; }
    const d = t.dataset;
    if (d.tab) return setTab(d.tab);
    if (d.kind) { kind = d.kind; store.set('kind', kind); $('#shelf').innerHTML = shelf(); return $(`[data-kind="${kind}"]`).focus(); }
    if (t.id === 'next') return G?.react && forward();
    if (t.id === 'pick') return $('.tabs').scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
    if (t.id === 'lucky') { if (Math.random() < .5) return intro(talks[Math.random() * talks.length | 0].id); const fresh = STORIES.filter(s => !got[s.id]), from = fresh.length ? fresh : STORIES; return intro(from[Math.random() * from.length | 0].id); } // 優先抽沒玩過的
    if (d.open) return intro(d.open);
    if ('close' in d) return dlg.close();
    if (d.new || d.go) { const id = d.new || d.go; if (d.new) { delete saves[id]; store.set('saves', saves); } startAt = +d.at || 0; Speech.unlock(); dlg.close(); return go('#/play/' + id); }
    if (d.ph) { if (G) clearTimeout(G.timer); return showDef(t); }
    if (d.say) return Speech.speak(d.say, null, prefs.rate);
    if (t.id === 'setBtn') return settings();
    if (t.id === 'undo') { const h = G.hist.pop(); G.node = h.node; G.items = h.items; G.log.length = h.n; return show(); }
    if (t.id === 'hide') { const on = app.classList.toggle('masked'); t.setAttribute('aria-pressed', on); t.textContent = on ? '顯示中文' : '遮住中文'; return; }
    if (app.classList.contains('masked') && t.closest('.cards')) return;
    if (view !== 'play' || !G || G.done) return;
    if (t.id === 'mic') { if (Speech.listening) { quiet(); state('idle'); } else hear(); return; }
    if (t.id === 'again') return say(1);
    if (t.id === 'slow') return say(.65);
    if (t.id === 'zhBtn') { prefs.zh = !prefs.zh; return applyPrefs(); }
    const op = t.closest('.opt'); if (!op) return;
    const i = +op.dataset.i;
    if (t.classList.contains('pick') || (tapMode() && !t.classList.contains('hear'))) return choose(i, 0, 'tap');
    quiet(); state('idle', '聽完換你唸'); op.classList.add('sounding');
    Speech.speak(G.opts[i][0], null, .9 * prefs.rate, () => { op.classList.remove('sounding'); if (G && !G.done && !Speech.listening) state('idle'); });
  });
  document.addEventListener('click', e => { const li = e.target.closest('.masked .cards li'); if (li) li.classList.toggle('open'); });
  document.addEventListener('input', e => {
    const t = e.target;
    if (t.id === 'q') { const v = t.value.trim().toLowerCase(); let n = 0; $$('.cards li').forEach(l => { l.hidden = !l.dataset.t.includes(v); n += !l.hidden; }); $('.none').hidden = n > 0; }
    if (t.id === 'find') return search(t.value);
    if (t.id === 'pZh') prefs.zh = t.checked; else if (t.id === 'pAuto') prefs.auto = t.checked; else if (t.id === 'pTap') prefs.tap = t.checked; else if (t.id === 'pRate') prefs.rate = +t.value; else return;
    applyPrefs();
  });
  document.addEventListener('keydown', e => {
    if (e.target.classList?.contains('ph') && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); return showDef(e.target); }
    if (view !== 'play' || dlg.open || !G || G.done || e.metaKey || e.ctrlKey || e.altKey) return;
    if (e.code === 'Space' && !/^(BUTTON|A|INPUT|SELECT)$/.test(document.activeElement.tagName)) { e.preventDefault(); $('#mic').click(); }
    if (/^[1-4]$/.test(e.key)) $$('.opt')[e.key - 1]?.querySelector('.hear').click();
  });
  document.addEventListener('visibilitychange', () => { if (document.hidden) { quiet(); if (view === 'play' && !G.done) state('idle'); } });
  function route() {
    if (G) clearTimeout(G.timer);
    quiet(); if (dlg.open) dlg.close();
    const [, a, b] = location.hash.split('/');
    if (a === 'play' && story(b)) enter(b); else if (a === 'book') book(); else home();
    window.scrollTo(0, 0);
  }
  addEventListener('hashchange', route);
  route();
})();

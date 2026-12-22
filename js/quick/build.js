/* 把 js/quick/ 的文字資料變成跟劇本一樣的物件，放進 window.PACKS
   type：talk 小情境（正經 / 搞笑），exam 公民題庫，mock 模擬考，iv 面試對話 */
(function () {
  const MOOD = { h: 'happy', n: 'neutral', w: 'worried', a: 'angry', s: 'surprised' };
  const COLOR = { office: ['#2440e0', '#0b7a4b', '#7a3fb8', '#b0420c'], life: ['#c02b6b', '#0e6f86', '#8a4b12', '#4a5a12'], citizen: ['#1c3f94', '#a3213a'] };
  const PACKS = window.PACKS = [], lines = t => t.split('\n').map(l => l.trim()).filter(Boolean);
  const TALK = {
    pro: ['good', 'The Professional', '說話得體', 'You were polite, clear and helpful. People will remember you for the right reasons.', '你有禮貌、清楚又願意幫忙，大家會記得你的好。'],
    mix: ['ok', 'Work Hard, Joke Hard', '收放自如', 'You were serious when it mattered and funny when it did not. That is a rare gift.', '該認真時認真，該搞笑時搞笑，這是難得的天分。'],
    joker: ['odd', 'The Comedian', '全場笑點', 'Nobody got a straight answer from you, but everybody is still laughing.', '沒人從你口中得到正經答案，但大家都還在笑。']
  };
  const EXAM = {
    all: ['good', 'A Perfect Score', '全部答對', 'You answered every question correctly.', '你每一題都答對了。'],
    pass: ['ok', 'Good Enough to Pass', '達到及格比例', 'You got at least 60 percent right, the same share that the real test asks for.', '你至少答對六成，和正式考試要求的比例相同。'],
    fail: ['odd', 'Keep Studying', '再練一次', 'You are not there yet. Look at the answers below and try again.', '還差一點，看看下面的正確答案，再試一次。']
  };
  const MOCK = {
    pass: ['good', 'You Passed!', '模擬考通過', 'You answered 12 questions correctly, so the officer stopped the test. Congratulations!', '你答對 12 題，移民官提前結束測驗。恭喜！'],
    fail: ['odd', 'Not This Time', '模擬考沒通過', 'You missed 9 questions, so the officer stopped the test. Study the answers and come back.', '你答錯 9 題，移民官提前結束測驗。看看正確答案，再來一次。']
  };
  const IV = {
    pass: ['good', 'Ready for the Interview', '準備好面試了', 'You listened carefully, answered clearly, and asked for help when you needed it.', '你仔細聽、清楚回答，需要時也會請對方說明。'],
    fail: ['ok', 'Almost Ready', '再練一次更穩', 'Some answers could confuse the officer. Practise the clear ones again.', '有些回答可能讓移民官誤會，把清楚的說法再練一次。']
  };
  const add = p => { p.quick = true; p.keys = Object.keys(p.nodes); PACKS.push(p); return p; };

  (window.QUICK || []).forEach(text => {
    let p, n; const L = lines(text);
    for (let i = 0; i < L.length; i++) {
      if (L[i].startsWith('# ')) {
        const [id, title, zh, group] = L[i].slice(2).split('|'), k = PACKS.filter(x => x.group === group).length;
        const iv = group === 'citizen';
        p = { id: 'q_' + id, title, zh, group, type: iv ? 'iv' : 'talk', color: COLOR[group][k % COLOR[group].length], level: iv ? 'B1' : 'A2', ends: iv ? IV : TALK, nodes: {} };
        n = 0; add(p); continue;
      }
      const [head, name, en, tw] = L[i].split('|'), m = head.match(/^(\w+) (\w+):(\S+) ([hnwas])$/), o = [L[++i], L[++i]].map((l, k) => { const [a, b, c, d] = (l || '').split('|'); return [a, b, '', { r: [c, d], ok: !k }]; });
      if (!m) throw Error('小情境格式：' + head);
      p.nodes['q' + n++] = { s: m[1], w: m[2], role: m[3], m: MOOD[m[4]], name, t: [en, tw], o };
      p.keys = Object.keys(p.nodes); if (n === 1) p.cover = [m[1], m[2], MOOD[m[4]]];
    }
  });

  const all = {}; let e;
  lines(window.CIVICS || '').forEach(l => {
    if (l.startsWith('# ')) {
      const [id, title, zh] = l.slice(2).split('|');
      e = add({ id: 'us_' + id, title, zh, group: 'citizen', type: 'exam', color: COLOR.citizen[PACKS.filter(x => x.type === 'exam').length % 2], level: 'B1', ends: EXAM, nodes: {}, cover: ['office', 'reed', 'neutral'] });
      return;
    }
    const [no, en, tw, ...a] = l.split('|'), num = parseInt(no), now = no.includes('!');
    const dot = s => /[.!?]$/.test(s) ? s : s + '.', o = [0, 2, 4].map(k => [dot(a[k]), a[k + 1], '', {
      ok: !k, r: k ? [`Not quite. The answer is: ${dot(a[0])}`, `不對，答案是：${a[1]}`] : ["That's correct.", '答對了'], now
    }]);
    all['c' + num] = e.nodes['c' + num] = { s: 'office', w: 'reed', role: '移民官', m: 'neutral', name: `官方第 ${num} 題`, senior: no.includes('*'), now, t: [en, tw], o };
    e.keys = Object.keys(e.nodes);
  });
  if (e) add({ id: 'us_mock', title: 'Mock Civics Test', zh: '公民模擬考', group: 'citizen', type: 'mock', color: '#1c3f94', level: 'B1', ends: MOCK, nodes: all, cover: ['office', 'reed', 'happy'] });
})();

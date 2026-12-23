/* 語音：角色說話 (speechSynthesis) 與聽玩家說話 (SpeechRecognition) */
(function () {
  const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
  const syn = window.speechSynthesis;
  let voices = [], turn = 0, rec = null, keep = null;
  const load = () => { voices = syn ? syn.getVoices().filter(v => /^en/i.test(v.lang)) : []; };
  if (syn) { load(); syn.addEventListener?.('voiceschanged', load); }
  const FEM = /female|samantha|zira|aria|jenny|karen|susan|hazel|moira|tessa|emma|michelle|ava|allison|google us english|sonia|libby/i;
  const MALE = /\bmale|daniel|david|guy|alex|fred|mark|george|ryan|rishi|aaron|arthur|gordon|brian|christopher/i;
  function voiceFor(c) {
    const us = [...voices].sort((a, b) => (/US|GB/.test(b.lang) - /US|GB/.test(a.lang)));
    return us.find(v => (c && !c.f ? MALE : FEM).test(v.name) && !/(eloquence|novelty)/i.test(v.voiceURI)) || us.find(v => /en.US/i.test(v.lang)) || us[0];
  }
  function stop() { turn++; if (syn) syn.cancel(); }
  /* 不管瀏覽器有沒有發聲，done 一定會被呼叫一次 */
  function speak(text, c, rate, done) {
    stop();
    const my = turn, end = () => { if (my === turn) { turn++; clearTimeout(timer); done && done(); } };
    const ms = 900 + text.length * 75 / rate;
    let timer = setTimeout(end, syn && voices.length ? ms * 2 + 2500 : ms);
    if (!syn) return;
    const u = keep = new SpeechSynthesisUtterance(text), v = voiceFor(c);
    if (v) { u.voice = v; u.lang = v.lang; } else u.lang = 'en-US';
    u.pitch = c ? c.pitch : 1; u.rate = 0.95 * rate; u.onend = end;
    u.onerror = e => { if (e.error !== 'interrupted' && e.error !== 'canceled') { clearTimeout(timer); timer = setTimeout(end, ms); } };
    setTimeout(() => { if (my === turn) syn.speak(u); }, 40);
  }
  /* iOS 需要在使用者點擊時先發聲一次才會解鎖 */
  const unlock = () => { if (syn) { const u = new SpeechSynthesisUtterance(' '); u.volume = 0; syn.speak(u); } };

  let wait = 0;
  function abort() { clearTimeout(wait); if (rec) { const r = rec; rec = null; r.onstart = r.onresult = r.onend = r.onerror = null; try { r.abort(); } catch (e) { } } }
  /* on.heard(候選文字[], 是否最終) 傳回 true 表示已選中；on.end(錯誤代碼, 有沒有聽到東西) */
  function listen(on) {
    abort(); stop();
    const r = rec = new SR(); let err = '', got = false, last = null;
    /* iPhone 的 Safari 常常不送最終結果，也不送 onend，所以自己計時收尾：把最後聽到的當成最終結果來比對 */
    const finish = () => {
      if (rec !== r) return;
      const hit = last && on.heard(last, true);
      abort(); if (!hit) on.end(err, got);
    };
    const arm = ms => { clearTimeout(wait); wait = setTimeout(finish, ms); };
    r.onstart = () => { if (rec === r && !got) arm(10000); };
    r.lang = 'en-US'; r.interimResults = true; r.maxAlternatives = 5; r.continuous = false;
    r.onresult = e => {
      if (rec !== r) return;
      let base = '', alts = [''], final = true;
      for (let i = 0; i < e.results.length; i++) {
        const x = e.results[i];
        if (!x.isFinal) final = false;
        if (i < e.results.length - 1) base += x[0].transcript + ' ';
        else alts = Array.from(x, a => base + a.transcript);
      }
      if (!alts[0].trim()) return;
      got = true;
      if (on.heard(alts, final)) return abort();
      last = final ? null : alts; // 已經用最終結果比過的不用再比
      arm(final ? 1000 : 1800);
    };
    r.onerror = e => { err = e.error; };
    r.onend = finish;
    arm(25000); // 第一次使用要留時間讓人按「允許」
    try { r.start(); } catch (e) { abort(); on.end('start', false); }
  }
  let ac;
  function ding(kind) {
    try {
      ac ||= new (window.AudioContext || window.webkitAudioContext)();
      (kind === 'ok' ? [660, 880] : kind === 'end' ? [523, 659, 784, 1047] : [300, 240]).forEach((f, i) => {
        const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + i * .1;
        o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.12, t + .015); g.gain.exponentialRampToValueAtTime(.0001, t + .22);
        o.connect(g).connect(ac.destination); o.start(t); o.stop(t + .24);
      });
    } catch (e) { }
  }
  window.Speech = { canListen: !!SR, speak, stop, unlock, listen, abort, ding, get listening() { return !!rec; } };
})();

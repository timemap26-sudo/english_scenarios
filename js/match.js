/* 語音比對：把辨識到的文字和每個選項對齊，算出最像哪一句 */
(function () {
  const CONTR = { "won't": 'will not', "can't": 'can not', cannot: 'can not', "let's": 'let us', "y'all": 'you all', gonna: 'going to', wanna: 'want to' };
  const ONES = 'zero one two three four five six seven eight nine ten eleven twelve thirteen fourteen fifteen sixteen seventeen eighteen nineteen'.split(' ');
  const TENS = ', ,twenty,thirty,forty,fifty,sixty,seventy,eighty,ninety'.split(',');
  const LIGHT = new Set('a an the to of in on at for and or but is are am was were be it i you we they he she my your me us that this so do does did will would can not have has just please'.split(' '));
  const num = n => n < 20 ? ONES[n] : n < 100 ? TENS[n / 10 | 0] + (n % 10 ? ' ' + ONES[n % 10] : '') : n < 1000 ? ONES[n / 100 | 0] + ' hundred' + (n % 100 ? ' ' + num(n % 100) : '') : String(n);
  function expand(w) {
    if (CONTR[w]) return CONTR[w];
    if (/^\d+$/.test(w)) return num(+w);
    return w.replace(/n't$/, ' not').replace(/'m$/, ' am').replace(/'re$/, ' are').replace(/'ll$/, ' will').replace(/'ve$/, ' have')
      .replace(/'d$/, ' would').replace(/^(it|he|she|that|there|what|who|where|how|here)'s$/, '$1 is').replace(/'/g, '');
  }
  const clean = s => s.toLowerCase().replace(/[’‘`]/g, "'").replace(/(\d+):00/g, "$1").replace(/\b([a-z])\.\s?([a-z])\b\.?/g, '$1$2').replace(/[^a-z0-9' ]+/g, ' ').trim().split(/\s+/).filter(Boolean);
  /* 傳回 [{w, i}]，i 是原句第幾個字，用來上色 */
  const tokens = s => clean(s).flatMap((raw, i) => expand(raw).split(' ').filter(Boolean).map(w => ({ w, i })));
  function lev(a, b) {
    let p = Array.from({ length: b.length + 1 }, (_, i) => i);
    for (let i = 1; i <= a.length; i++) {
      const c = [i];
      for (let j = 1; j <= b.length; j++) c[j] = Math.min(p[j] + 1, c[j - 1] + 1, p[j - 1] + (a[i - 1] !== b[j - 1]));
      p = c;
    }
    return p[b.length];
  }
  function like(a, b) {
    if (a === b) return 1;
    const m = Math.max(a.length, b.length);
    if (m < 4) return 0;
    const s = 1 - lev(a, b) / m;
    return s >= 0.7 ? s : 0;
  }
  const wt = w => LIGHT.has(w) ? 0.5 : 1;
  function score(option, heard) {
    const A = tokens(option), B = tokens(heard), n = A.length, m = B.length;
    const D = Array.from({ length: n + 1 }, () => new Float64Array(m + 1));
    for (let i = 1; i <= n; i++) for (let j = 1; j <= m; j++)
      D[i][j] = Math.max(D[i - 1][j], D[i][j - 1], D[i - 1][j - 1] + like(A[i - 1].w, B[j - 1].w) * wt(A[i - 1].w));
    const ok = new Array(n).fill(false);
    let i = n, j = m, used = 0;
    while (i && j) {
      const l = like(A[i - 1].w, B[j - 1].w);
      if (l && Math.abs(D[i][j] - D[i - 1][j - 1] - l * wt(A[i - 1].w)) < 1e-9) { ok[i - 1] = true; used += wt(B[j - 1].w); i--; j--; }
      else if (D[i - 1][j] >= D[i][j - 1]) i--; else j--;
    }
    const sum = L => L.reduce((s, t) => s + wt(t.w), 0);
    const cov = n ? D[n][m] / sum(A) : 0, prec = m ? used / sum(B) : 0;
    const words = option.split(/\s+/).map(() => true);
    A.forEach((t, k) => { if (!ok[k]) words[t.i] = false; });
    return { cov, prec, score: cov * 0.8 + prec * 0.2 * Math.min(1, cov * 2), words, last: !!ok[n - 1] };
  }
  /* heard 可以是多個辨識候選；final=false 時只有幾乎整句唸完才會選中 */
  function pick(options, heard, final) {
    let all = options.map((o, i) => ({ i, score: 0, cov: 0, words: [], last: false }));
    for (const h of heard) options.forEach((o, i) => { const s = score(o, h); if (s.score > all[i].score) all[i] = { i, ...s }; });
    const rank = [...all].sort((a, b) => b.score - a.score), top = rank[0], gap = top.score - (rank[1] ? rank[1].score : 0);
    const hit = final ? top.score >= 0.6 && gap >= 0.08 : top.cov >= 0.93 && top.last && gap >= 0.15;
    return { all, top, hit };
  }
  window.Match = { score, pick, tokens };
})();

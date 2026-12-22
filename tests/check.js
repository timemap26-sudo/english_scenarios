/* node tests/check.js：檢查劇本連結、每個結局都到得了、選項之間不會被語音搞混 */
const fs = require('fs'), path = require('path');
global.window = {};
const root = path.join(__dirname, '..');
const run = f => (0, eval)(fs.readFileSync(path.join(root, f), 'utf8'));
run('js/match.js'); run('js/art.js');
fs.readdirSync(path.join(root, 'js/stories')).forEach(f => run('js/stories/' + f));
const { Match, STORIES, Art } = window;
let bad = 0, drops = 0, kept = 0; const fail = m => { bad++; console.log('✗', m); };
for (const st of STORIES) {
  const seen = new Set(), got = new Set(), states = new Set(), q = [['start', '']];
  while (q.length) {
    const [id, inv] = q.pop(), key = id + '|' + inv;
    if (states.has(key)) continue; states.add(key);
    if (st.ends[id]) { got.add(id); continue; }
    const n = st.nodes[id];
    if (!n) { fail(`${st.id}: 找不到節點 ${id}`); continue; }
    const items = new Set(inv.split(',').filter(Boolean));
    const opts = n.o.filter(o => !o[3]?.need || items.has(o[3].need));
    if (opts.length < 2) fail(`${st.id}.${id}: 只有 ${opts.length} 個選項`);
    opts.forEach((o, i) => {
      seen.add(id + i);
      if (o.length < 3 || !o[1]) fail(`${st.id}.${id}: 選項格式`);
      const e = o[3] || {};
      for (const k of [e.give, e.need]) if (k && !st.items[k]) fail(`${st.id}.${id}: 沒有道具 ${k}`);
      const L = opts.map(x => x[0]);
      for (const f of [true, false]) { const r = Match.pick(L, [o[0]], f); if (!r.hit || r.top.i !== i) fail(`${st.id}.${id}: 唸「${o[0]}」沒選到 (final=${f})`); }
      // 漏掉一個字時不可以選到別句（聽不出差別時會請玩家再唸一次）
      const w = o[0].split(' ');
      if (w.length > 4) w.forEach((_, k) => { const r = Match.pick(L, [w.filter((_, x) => x !== k).join(' ')], true); if (r.hit && r.top.i !== i) fail(`${st.id}.${id}: 漏「${w[k]}」會選錯：${o[0]}`); if (r.hit) kept++; drops++;; });
      const inv2 = new Set(items); if (e.give) inv2.add(e.give);
      q.push([o[2], [...inv2].sort().join(',')]);
    });
    if (!Art.has(n.s, n.w)) fail(`${st.id}.${id}: 沒有場景/角色 ${n.s}/${n.w}`);
  }
  const reach = new Set([...states].map(s => s.split('|')[0]));
  for (const id in st.nodes) if (!reach.has(id)) fail(`${st.id}: 到不了節點 ${id}`);
  for (const id in st.ends) if (!got.has(id)) fail(`${st.id}: 到不了結局 ${id}`);
  console.log(`${st.id}: ${Object.keys(st.nodes).length} 段對話, ${got.size} 個結局`);
}
const t = (o, h, want) => { const r = Match.pick(o, [h], true), g = r.hit ? r.top.i : -1; if (g !== want) fail(`「${h}」應為 ${want}，得到 ${g} (${r.top.score.toFixed(2)})`); };
const O = ["I'll take room twelve.", 'How much is it?', "No, I don't believe in ghosts."];
t(O, 'i will take room 12', 0); t(O, 'no i do not believe in ghost', 2); t(O, 'hello', -1); t(O, 'the weather is nice today', -1); t(O, 'i', -1); t(O, 'how much is', 1);
console.log(`漏一個字仍能選中：${(kept / drops * 100).toFixed(1)}%`);
console.log(bad ? `${bad} 個問題` : '全部通過'); process.exit(bad ? 1 : 0);

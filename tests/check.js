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
/* 小情境、公民題庫、面試對話 */
['office1', 'office2', 'life1', 'life2', 'interview', 'civics', 'build'].forEach(f => run(`js/quick/${f}.js`));
const { PACKS } = window, count = {}, ids = new Set(STORIES.map(s => s.id)), nums = [];
for (const p of PACKS) {
  if (ids.has(p.id)) fail('id 重複：' + p.id); ids.add(p.id);
  if (p.type === 'mock') continue;
  const names = new Set(); count[p.type + ' ' + p.group] = (count[p.type + ' ' + p.group] || 0) + p.keys.length;
  if (p.type !== 'exam' && p.keys.length !== 10) fail(`${p.id}: 有 ${p.keys.length} 個情境，應該是 10`);
  for (const k of p.keys) {
    const n = p.nodes[k], L = n.o.map(o => o[0]), at = `${p.id}.${k}`;
    if (names.has(n.name)) fail(at + ': 標題重複 ' + n.name); names.add(n.name);
    if (p.type === 'exam') nums.push(+k.slice(1));
    if (L.length !== (p.type === 'exam' ? 3 : 2) || n.o.filter(o => o[3].ok).length !== 1) fail(at + ': 選項數量');
    if (!Art.has(n.s, n.w)) fail(`${at}: 沒有場景/角色 ${n.s}/${n.w}`);
    for (const x of [n.t, ...n.o, ...n.o.map(o => o[3].r)]) if (!x[0] || !x[1] || /[\u4e00-\u9fff]/.test(x[0]) || !/[\u4e00-\u9fff]/.test(x[1])) fail(`${at}: 中英文缺漏或放反 ${x.slice(0, 2)}`);
    L.forEach((o, i) => {
      for (const f of [true, false]) { const r = Match.pick(L, [o], f); if (!r.hit || r.top.i !== i) fail(`${at}: 唸「${o}」沒選到 (final=${f})`); }
      const w = o.split(' '); if (w.length > 4) w.forEach((_, x) => { const r = Match.pick(L, [w.filter((_, y) => y !== x).join(' ')], true); if (r.hit && r.top.i !== i) fail(`${at}: 漏「${w[x]}」會選錯：${o}`); });
    });
  }
}
if (count['talk office'] !== 250 || count['talk life'] !== 250) fail('小情境數量不對 ' + JSON.stringify(count));
const want = Array.from({ length: 128 }, (_, i) => i + 1).filter(n => !window.CIVICS_OWN.some(q => q[0] === n));
if (nums.sort((a, b) => a - b).join() !== want.join()) fail('公民題庫的題號有缺或重複');
console.log('小情境與考題：', JSON.stringify(count));
const t = (o, h, want) => { const r = Match.pick(o, [h], true), g = r.hit ? r.top.i : -1; if (g !== want) fail(`「${h}」應為 ${want}，得到 ${g} (${r.top.score.toFixed(2)})`); };
const O = ["I'll take room twelve.", 'How much is it?', "No, I don't believe in ghosts."];
t(['Washington, D.C.', 'New York City.'], 'washington dc', 0); t(['Nine.', 'Twelve.', 'Fifty.'], '9', 0); t(O, 'i will take room 12', 0); t(O, 'no i do not believe in ghost', 2); t(O, 'hello', -1); t(O, 'the weather is nice today', -1); t(O, 'i', -1); t(O, 'how much is', 1);
console.log(`漏一個字仍能選中：${(kept / drops * 100).toFixed(1)}%`);
console.log(bad ? `${bad} 個問題` : '全部通過'); process.exit(bad ? 1 : 0);

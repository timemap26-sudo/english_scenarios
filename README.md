# 開口冒險

用說的玩英文情境遊戲：角色問你問題，畫面給你幾句英文，**唸出哪一句，劇情就往哪裡走**。

線上玩：https://timemap26-sudo.github.io/english_scenarios/

- 12 個劇本：上班第一天、主持會議、咖啡閒聊、談加薪、難搞的客戶、求職面試、朋友的派對、倫敦、叢林、夜行列車、太空站、靈異旅館
- 對話裡畫線的是常用片語，點一下看意思，遇過的會收進「片語本」
- 語音辨識建議用 Chrome、Edge 或 iPhone 的 Safari，其他瀏覽器會自動改成點選

## 新增劇本

純靜態網站，不用編譯。劇本在 `js/stories/`，節點格式寫在 `office.js` 最上面；片語在 `js/phrases.js`。新檔案要加進 `index.html`，新劇本的 id 要加進 `js/app.js` 的 `GROUPS`。改完執行：

```bash
node tests/check.js
```

它會檢查每個節點和結局都走得到，而且同一題的選項不會被語音搞混。

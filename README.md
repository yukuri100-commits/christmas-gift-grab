# 🎄 Christmas Gift Grab｜聖誕禮物夾夾樂（大屏幕＋教務處雲端核銷版）

這是一個專為校園電子大屏幕與教務處雙主機設計的 3D 聖誕英語夾禮物遊戲：
- **大屏幕主機**：開啟 `index-bigscreen.html`（直接開 GitHub Pages 網址即可玩）。
- **教務處／老師電腦**：開啟 `teacher.html`，登入教務處帳號即可查看中獎驗證碼、一鍵核銷領扭蛋、匯出 Excel（CSV），並可遠端調整大屏幕秒數與效能模式。

---

## 📁 檔案說明

| 檔案 | 用途 |
| :--- | :--- |
| `index-bigscreen.html` | **電子大屏幕觸控版遊戲畫面**（大按鈕、每局自動歸零、扭蛋驗證碼） |
| `teacher.html` | **教務處／老師專用即時核銷後台** |
| `cloud-config.js` | **Firebase 網頁設定**（僅包含公開的用戶端設定） |
| `cloud-sync.js` | Firebase 登入、同步及核銷交易 |
| `database.rules.json` | Realtime Database 的裝置與教務處權限規則 |
| `vendor/three.min.js` | 內建 Three.js 3D 引擎（不依賴外部 CDN，更穩定） |
| `index.html` | 保留的一般電腦／平板版 |

---

## 啟用跨電腦同步

1. 在 Firebase Console 的 **Authentication → Sign-in method** 啟用 **Email/Password**。於 **Users** 建立大螢幕和教務處兩個帳號，並複製各自的 UID。請在 Firebase 管理密碼。
2. 在 **Realtime Database → Rules** 發布本專案的 `database.rules.json`。在 **Data** 建立角色資料，將 `roles/<大螢幕的 UID>` 設為字串 `kiosk`，將 `roles/<教務處的 UID>` 設為字串 `teacher`。
3. 在大螢幕開啟 `index-bigscreen.html`，長按遊戲標題，在教師設定中用大螢幕帳號登入。若有多台大螢幕，可以在網址加上 `?station=機台名稱` 供教務處辨識。
4. 在教務處開啟 `teacher.html`，用教務處帳號登入。完成一局測試並產生兌換碼，確認 Bingo 成立時後台立刻增加一筆中獎，並在同一回合追加連線時更新扭蛋次數。回合結束後再測試核銷。每次關閉登入分頁後，重新開啟時請確認登入狀態。

---

## 👩‍🏫 教務處後台操作小提醒

- **核銷防重複**：學生拍照帶驗證碼到教務處時，在 `teacher.html` 搜尋完整驗證碼，按 **「✅ 核銷領取」** 即會打上核銷時間並標為已領取。
- **斷網保護**：若大屏幕短暫斷網，中獎紀錄會先暫存在本機，網路恢復後自動補傳到後台不遺失。
- **匯出備份**：活動結束前可按右上角 **「📥 匯出 CSV」** 下載清單，直接用 Excel 開啟不會亂碼。

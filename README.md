# 🎄 Christmas Gift Grab｜聖誕禮物夾夾樂（大屏幕＋教務處雲端核銷版）

這是一個專為校園電子大屏幕與教務處雙主機設計的 3D 聖誕英語夾禮物遊戲：
- **大屏幕主機**：開啟 `index-bigscreen.html`（直接開 GitHub Pages 網址即可玩）。
- **教務處／老師電腦**：開啟 `teacher.html`，輸入密碼即可即時查看所有中獎驗證碼、一鍵核銷領扭蛋、匯出 Excel（CSV），並可遠端調整大屏幕秒數與效能模式。

---

## 📁 檔案說明

| 檔案 | 用途 |
| :--- | :--- |
| `index-bigscreen.html` | **電子大屏幕觸控版遊戲畫面**（大按鈕、每局自動歸零、扭蛋驗證碼） |
| `teacher.html` | **教務處／老師專用即時核銷後台**（預設密碼 `1225`） |
| `cloud-config.js` | **共用雲端設定檔**（只需在這裡貼上 Firebase 網址與修改後台密碼） |
| `vendor/three.min.js` | 內建 Three.js 3D 引擎（不依賴外部 CDN，更穩定） |
| `index.html` | 保留的一般電腦／平板版 |

---

## 🚀 步驟一：建立免費 Firebase 雲端資料庫（約 3 分鐘）

1. 使用 Google 帳號登入 [Firebase Console](https://console.firebase.google.com/)，點擊 **「建立專案」**（名稱可填 `christmas-gift-grab`，Google Analytics 可關閉）。
2. 進入專案後，左側選單點擊 **「建構」→「Realtime Database」→「建立資料庫」**。
3. 地區建議選擇 **新加坡 (`asia-southeast1`)**。
4. 安全規則先選 **「以測試模式啟動」**（或進入「規則」分頁貼上以下建議規則，避免任意寫入其他欄位）：
   ```json
   {
     "rules": {
       "redemptions": {
         ".read": true,
         ".write": true
       },
       "settings": {
         ".read": true,
         ".write": true
       }
     }
   }
   ```
5. 回到「資料」分頁，複製最上方的資料庫網址（格式類似：`https://christmas-gift-grab-xxxxx-default-rtdb.asia-southeast1.firebasedatabase.app`）。
6. 打開本專案的 `cloud-config.js`，貼上網址並可修改教師後台密碼：
   ```js
   window.XMAS_CLOUD_CONFIG = {
     databaseURL: 'https://你的資料庫網址.firebasedatabase.app',
     teacherPin: '1225',
     defaultStation: '主舞台大屏'
   };
   ```

---

## 🌐 步驟二：上傳到 GitHub Pages（約 2 分鐘）

1. 到 [GitHub](https://github.com/) 建立一個新的公開（Public）Repository，例如 `christmas-gift-grab`。
2. 將本資料夾內的所有檔案（包含 `vendor/` 資料夾、`cloud-config.js`、`index-bigscreen.html`、`teacher.html`）全部上傳（Upload files / `git push`）。
3. 到 Repository 的 **Settings → Pages**：
   - Source 選擇 **Deploy from a branch**
   - Branch 選擇 `main`（資料夾 `/ (root)`）→ 點 **Save**。
4. 等待約 1～2 分鐘，就會取得網站網址：
   - **大屏幕請開**：`https://你的帳號.github.io/christmas-gift-grab/index-bigscreen.html`
   - **教務處請開**：`https://你的帳號.github.io/christmas-gift-grab/teacher.html`

> 💡 **若學校同時開多台大屏幕**，可以在大屏網址後面加上 `?station=機台名稱`，例如：
> - `.../index-bigscreen.html?station=1樓穿堂大屏`
> - `.../index-bigscreen.html?station=2樓英語角`
> 教務處後台就能清楚看到每張兌換券是哪一台大屏夾中的！

---

## 👩‍🏫 教務處後台操作小提醒

- **核銷防重複**：學生拍照帶驗證碼（如 `XMAS-4829`）到教務處時，在 `teacher.html` 搜尋後 4 碼，按 **「✅ 核銷領取」** 即會打上核銷時間並標為已領取。
- **斷網保護**：若大屏幕短暫斷網，中獎紀錄會先暫存在本機，網路恢復後自動補傳到後台不遺失。
- **匯出備份**：活動結束前可按右上角 **「📥 匯出 CSV」** 下載清單，直接用 Excel 開啟不會亂碼。

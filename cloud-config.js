/**
 * 聖誕禮物夾夾樂 — 雲端同步與教師後台設定檔
 *
 * 【啟用跨主機同步步驟】
 * 1. 前往 https://console.firebase.google.com/ 建立免費專案
 * 2. 左側選單 → 建構 → Realtime Database → 建立資料庫（建議選新加坡 asia-southeast1）
 * 3. 複製資料庫網址（例如 https://my-school-xmas-default-rtdb.asia-southeast1.firebasedatabase.app）
 * 4. 貼到下方 databaseURL 引號內，儲存並推上 GitHub Pages 即可！
 *
 * 若 databaseURL 留空 ''，遊戲與後台會自動使用本機瀏覽器 localStorage（單機模式）。
 */
window.XMAS_CLOUD_CONFIG = {
  // 貼上您的 Firebase Realtime Database 網址（結尾不要加斜線 /）
  databaseURL: '',

  // 教師後台登入密碼（開啟 teacher.html 時輸入，建議上線前自行修改）
  teacherPin: '1225',

  // 預設機台名稱（若有多台大屏幕，也可用網址參數區分，例如 ?station=A館大屏）
  defaultStation: '主舞台大屏'
};

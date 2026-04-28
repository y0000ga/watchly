# Watchly 專案說明

Watchly 是一個以 Nuxt 4 為基礎的 IMDb 資料瀏覽網站，重點放在電影與人物頁面，並透過 server API 統一串接外部 IMDb 類型資料來源。

## 技術棧

- Nuxt 4
- Vue 3
- Pinia
- VueUse
- Tailwind CSS
- Nuxt Image

## 專案結構

- `app/`
  - 前端頁面、版型、元件與 composables。
- `server/api/`
  - Nitro server routes，負責資料代理與整理。
- `shared/types/`
  - 前後端共用的 TypeScript 型別。
- `public/`
  - 靜態資源，例如 `favicon.ico` 和 `robots.txt`。

## 資料流

1. 使用者從 `app/pages` 進入頁面。
2. 頁面或元件呼叫 `server/api/imdb/...`。
3. Server 端向 IMDb 類型資料來源取資料。
4. 回傳後由前端元件組合成電影、人物、圖片、演職員等資訊。

## 主要頁面

- `app/pages/index.vue`
  - 首頁。
- `app/pages/movie/[id].vue`
  - 電影詳情頁。
- `app/pages/people/[id].vue`
  - 人物詳情頁。

## API 分類

- `server/api/imdb/movies/[id]/...`
  - 電影詳情、圖片、上映日、集數、演職員、公司、獎項等資料。
- `server/api/imdb/people/[id]/...`
  - 人物詳情、圖片、作品列表、趣聞等資料。
- `server/api/imdb/discover/interests.get.ts`
  - 興趣導向的探索資料。

## 開發指令

- `npm run dev`
  - 啟動開發伺服器。
- `npm run build`
  - 建置 production 版本。
- `npm run preview`
  - 預覽 production build。
- `npm run lint`
  - 執行 ESLint 檢查。
- `npm run format`
  - 執行 Prettier 格式化。

## 後續目標 - 個人電影筆記本
- 電影查詢
- 收藏
- 待看清單
- 標記已看
- 評分
- 心得
- 觀影日期
- 月曆
- 年度統計
- 分類
- 標籤
- 輸出個人化紀錄卡
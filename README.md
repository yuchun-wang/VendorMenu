# 菜攤今日現貨

客人掃 QR code 看今天的現貨與價格，老闆在手機後台每天更新。

- 網站：GitHub Pages（純靜態，免費）
- 資料庫與老闆登入：Supabase（免費方案）
- 必須先設定資料庫；`config.js` 沒填或連不上時，網站會顯示「連不上資料庫」
- 商品清單不會每天重置，沿用上一次的內容，頁首顯示「最後更新」時間

## 一次性設定（約 15 分鐘）

### 1. 建立 Supabase 專案
1. 到 https://supabase.com 註冊並 New project（地區選 Northeast Asia / Tokyo 或 Singapore）
2. 左邊 **SQL Editor** → New query → 貼上 `supabase/schema.sql` 的全部內容 → Run
3. 左邊 **Authentication → Sign In / Providers → Email**：
   - 關閉 **Allow new users to sign up**（避免陌生人自己註冊成老闆）
   - 關閉 **Confirm email**（或之後手動確認）
4. **Authentication → Users → Add user → Create new user**：填老闆的 Email 與密碼（勾選 Auto Confirm User）
5. **Project Settings → API**：複製 **Project URL** 與 **anon public** key

### 2. 填入設定
編輯 `config.js`，貼上剛剛複製的兩個值（只貼 anon key，**不要**貼 service_role）。

### 3. 開啟網站
倉庫 **Settings → Pages** → Source 選 `Deploy from a branch`，Branch 選 `main` / `(root)`。
約一分鐘後網址是 `https://<帳號>.github.io/<倉庫名>/`，把這個網址做成 QR code 貼在攤位上。

## 日常使用
- 客人：掃 QR code 直接看。
- 老闆：首頁 →「社群」分頁 →「老闆登入」。登入狀態會記住，不用每天輸入。

## 注意事項
- Supabase 免費專案**連續 7 天沒有任何請求會被暫停**，需到後台按 Restore。每天有客人掃或老闆登入就不會發生；長假前後留意一下。
- 免費方案的資料庫上限 500 MB；照片已縮小，一般用不到。
- GitHub 免費帳號的 Pages 需要**公開倉庫**，所以程式碼是公開的，但資料不在倉庫裡。
- 兩支手機同時編輯時，後存檔的會收到「另一支手機剛剛更新過」的提示並載入最新版本。

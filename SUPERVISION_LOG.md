# SUPERVISION_LOG

## 2026-08-16｜v2 重建

- 新建本機 v2，不修改舊專案與來源網站。
- 複製 25 個本機參考圖片與唯讀內容資料。
- 導入獨立 design-system 搜尋結果，並以作品集圖像優先規則覆寫泛用 bento/card 建議。
- 確認 FFF、Brik、ShaderGradient 三個參考來源。
- 將 ShaderGradient 限制在桌面入口色場；手機與 reduced motion 使用 CSS/靜態 fallback。
- 將 FFF 的概念轉為可操作作品軸，不複製旋轉輪盤。
- 將 Brik 的概念轉為 motion module 分工，不把 Brik 作為 runtime 依賴。

## 2026-08-16｜QA 結案

- 內容完整性：2 個測試檔、12 項測試全部通過；七案順序、11 個片段路由與禁用作品名均受測。
- 原始資料隔離：內容資料、來源稽核、參考清單與 25 個圖片檔均與舊本機唯讀副本 SHA-256 一致。
- 瀏覽器：首頁、作品軸點擊／拖曳／鍵盤、七個專案路由、圖板 lightbox、About 與作品索引導覽均通過。
- 響應式：390×844 手機檢查通過，無水平頁面溢出，手機不載入 ShaderGradient。
- 工程檢查：lint 通過、build 通過；build 僅保留延遲載入 ShaderGradient chunk 的大小提示。
- 已知非阻斷紀錄：ShaderGradient 上游目前產生 `THREE.Clock` deprecation warning，未造成錯誤或互動失效。

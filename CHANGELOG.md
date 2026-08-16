# CHANGELOG

## 0.2.0 — v2 Visual Field rebuild

- 建立全新的本機專案資料夾。
- 將唯讀內容資料與視覺元件分離。
- 建立圖面地形場入口與桌面 ShaderGradient 色場。
- 建立手機 CSS 視差 fallback。
- 建立 FFF 啟發的作品海報軸，保留原始作品順序。
- 建立作品圖面閱讀器、步驟索引與圖板放大器。
- 建立 About、Learning、Capabilities 與 Verified Record 的編輯式排版。
- 使用 ShaderGradient 的色場探索概念建立介面色彩 token。
- 將 Brik 納入 motion system 參考與監督規範。
- 加入 lint、test、build 與內容完整性測試。

## 0.2.1 — QA refinement

- 補上桌面作品軸拖曳、方向鍵、Home／End 互動，並避免拖曳後誤觸單一作品。
- 修正首頁導覽元件引用，完成瀏覽器 smoke test。
- 補上視覺互動契約測試，確認七案順序、作品片段路由與視差層級。
- 以 SHA-256 核對新版內容資料、來源稽核、參考清單與 25 個圖片檔均與舊本機唯讀副本一致。
- 補上 `REFERENCE_LENSES.md`，將外部設計網站限制在視覺、互動與工程方法層，不進入作品內容層。
- 建立獨立 Git repository 與 GitHub Pages workflow；workflow 尚未推送或啟用。
- 加入 project-site base path 與 SPA `404.html` fallback，準備支援 GitHub Pages 深層路由。
- 依 B 模式加入 `noindex`／`nofollow`／`noarchive` meta 與 `robots.txt`；網站仍會是公開連結可存取，不宣稱為私人安全防護。

## 0.2.2 — GitHub Pages route QA

- 以 `import.meta.env.BASE_URL` 統一處理 GitHub Pages 專案路徑，修正深層作品頁回到首頁的問題。
- 修正站內連結與作品素材在 GitHub Pages 子路徑下的 href／src。
- Pages source 已設定為 GitHub Actions，並完成正式部署與線上路由驗證。

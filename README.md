# 陳祺昀景觀設計作品集｜Local v2

這是全新的本機重製專案。原作品集與舊版本機專案均為唯讀參考，沒有部署、推送或覆蓋。

## 啟動

```powershell
$env:Path = 'C:\Users\user\.cache\codex-runtimes\codex-primary-runtime\dependencies\node\bin;' + $env:Path
& 'C:\Users\user\.cache\codex-runtimes\codex-primary-runtime\dependencies\bin\fallback\pnpm.cmd' dev
```

預覽網址：<http://127.0.0.1:5174/>

## B 模式可見性

GitHub Pages 會以公開網站提供連結觀看；`index.html` 已加入 `noindex, nofollow, noarchive`，`public/robots.txt` 也禁止遵守規則的搜尋引擎抓取。這是降低曝光的連結限定近似方案，不是登入式存取控制。

## 內容與視覺分離

- `src/content/`：從來源整理出的唯讀內容資料。
- `public/reference-assets/`：原始作品圖片的本機副本。
- `src/components/`：作品頁、圖面閱讀器與導覽。
- `src/visual/`：色場、視差與 motion token。
- `design-system/`：本 v2 獨立的 UI/UX 搜尋結果。
- `REFERENCE_LENSES.md`：外部設計參考的用途分配與內容隔離規則。
- `vendor/shadergradient/`：ShaderGradient 的來源與整合紀錄。

## 檢查

```powershell
pnpm lint
pnpm test
pnpm build
```

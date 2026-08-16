# DESIGN_DECISIONS

## v2 核心方向

新版採用「Visual Field／圖面地形場」：先讓原始作品影像建立視覺入口，再讓 metadata、圖說與完整文字逐層進入。

## 互動分配

- FFF 的「作品海報即入口」概念被轉成七案作品軸，不直接複製旋轉輪盤。
- 桌面作品軸可點擊、拖曳與使用鍵盤；手機改為水平滑動。
- 入口動畫由一次性開場接續到滾動視差，不鎖住頁面。
- ShaderGradient 只作為介面色場，不代表新的作品或基地資料。
- Brik 只作為 motion system 與互動控制的參考，不作為外部 runtime 依賴。

## 文字留白

- 作品原文不改寫、不濃縮、不新增未確認敘述。
- 文學感由留白、窄欄、行距、圖文停頓與內容順序產生。
- 一個畫面維持一個主句；完整原文在詳細閱讀區呈現。

## 色彩

色場由原作圖像的色彩方向與中性紙張色調建立，分為基礎、景觀、都市與競賽四種介面語氣。色彩只改變呈現，不改變作品內容。

## 效能與無障礙

- WebGL 在桌面且未啟用 reduced motion 時延遲載入。
- 手機使用 CSS 視差，不載入 ShaderGradient。
- `prefers-reduced-motion` 會停用 ShaderGradient、視差與複雜轉場。
- 所有互動均保留按鈕、鍵盤與焦點狀態。

## 參考來源

- FFF：<https://fff.cmiscm.com/#!/main>
- Brik：<https://brik.space>
- ShaderGradient：<https://shadergradient.co>
- ShaderGradient React repository：<https://github.com/ruucm/shadergradient>

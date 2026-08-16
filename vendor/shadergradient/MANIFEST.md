# ShaderGradient

- **來源**: https://github.com/ruucm/shadergradient
- **官方展示**: https://shadergradient.co
- **授權**: MIT
- **版本**: `@shadergradient/react@2.4.20`（整合日期：2026-08-16）
- **搜尋層級**: module
- **評估**: 功能覆蓋率 90 / 維護健康度 90 / 技術棧相容性 95 / 可讀性 80 → 綜合 89
- **角色**: `src/components/ShaderField.jsx` 的桌面入口色場 renderer
- **整合方式**: 以 `ShaderField` wrapper 接入，不修改套件原始碼；手機與 reduced motion 不載入此模組。
- **使用範圍**: 只產生介面背景色場，不產生作品內容、不替換原始作品圖片。
- **依賴**: `@react-three/fiber`、`three`、`three-stdlib`。
- **後續注意**: 若上游 major version 改變，需重新確認 React、R3F、Three 相容性與 fallback 行為。
- **QA 註記**: 本地瀏覽器 smoke test 無 runtime error；上游目前會產生 `THREE.Clock` deprecation warning，未阻斷入口互動。

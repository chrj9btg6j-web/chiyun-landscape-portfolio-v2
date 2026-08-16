# VISUAL_INTERACTION_SPEC

## Entry Field

### Layers

1. Paper：固定紙張底色。
2. Topography：中性等高線與線稿材質。
3. Image：目前作品的原始 hero image。
4. Foreground：作品索引、metadata、遮罩與操作提示。

### Motion

- 入口一次播放 1.4 秒，完成後由 scroll progress 接管。
- scroll progress 只改變圖層位移與 ShaderGradient 的視覺狀態，不攔截原生捲動。
- 作品切換使用遮罩、色場延伸與影像交叉轉換。
- 不使用自動輪播、不使用聲音、不把文字繪製到 Canvas。

## Project Arc

- 七個作品以原始順序維持索引。
- active item 以色彩、尺寸與影像飽和度突出。
- 桌面版採弧形排列；手機版採水平滑動；鍵盤保持線性順序。
- 點擊作品進入原始 route，不建立新作品。

## Story Reader

- `story.steps` 是操作索引。
- `story.images` 是圖像順序。
- 點擊步驟、方向鍵與圖像放大都會更新目前狀態。
- 文字來自唯讀內容層，不由元件自行生成。

## Mobile

- 入口改為三層 CSS 視差。
- 圖像、caption、正文採單欄順序。
- hover 行為改為 tap。
- 不使用桌面 WebGL。

## Reduced Motion

- 固定顯示原作圖像。
- 停止 shader animation。
- 保留選擇、展開、導覽與圖板放大功能。

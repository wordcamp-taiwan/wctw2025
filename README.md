# wctw2025
WordCamp Taiwan 2025 活動網站樣式開發

## 功能
- 由於是 WordCamp 的活動網站，因此無法使用 JavaScript，整個專案以 CSS 為主
- 用 SASS 進行預處理
- 利用 WordCamp 網站的 Remote CSS 功能存取 Build 完的 Style.css 檔案

## SASS 開發指南

### 專案結構

```
src/
├── abstracts/
│   ├── _variables.scss  # 顏色、間距、斷點等變數
│   └── _mixins.scss     # 可重複使用的 mixin
├── components/
│   ├── _utilities.scss        # 通用工具類別
│   ├── _glass-card.scss       # 毛玻璃效果卡片
│   ├── _wave-effects.scss     # 各種海浪動畫效果
│   ├── _kaohsiung-scene.scss  # 高雄港都場景
│   ├── _ship-effect.scss      # 輪船浮動效果
│   └── _sunset-background.scss # 日落背景
├── layouts/
│   ├── _schedule-grid.scss    # 議程網格佈局
│   └── _sponsors-table.scss   # 贊助商表格
└── style.scss               # 主要匯入文件

build/ (編譯後的檔案)
└── style.css              # 編譯完成的 CSS 檔案
```

## 使用方式

1. 安裝依賴：
```bash
npm install
```

2. 開發模式（監看檔案變動，熱重載）：
```bash
npm run dev
```

3. 編譯為生產環境（壓縮、最佳化）：
```bash
npm run build
```

**注意**: 使用 `@wordpress/scripts` 可提供更好的 WordPress 開發體驗，包含：
- 自動 CSS 最佳化和 autoprefixer
- 現代 JavaScript 轉譯
- 熱重載功能  
- WordPress 開發標準

## SASS 功能

### 變數使用
- 顏色：`$color-primary`, `$color-secondary` 等
- 間距：`$spacing-sm`, `$spacing-md` 等  
- 斷點：`$breakpoint-tablet`, `$breakpoint-desktop`

### Mixin 使用
- 毛玻璃效果：`@include glass-effect();`
- 漸層文字：`@include gradient-text();`
- 響應式設計：`@include respond-above($breakpoint-tablet);`

### 檔案組織
- 所有 partial 檔案以底線 `_` 開頭
- 按功能分類到不同資料夾
- 主檔案 `style.scss` 負責匯入所有 partial

這樣的結構讓樣式更容易維護和擴展。
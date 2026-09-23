---
created: 2026-09-15 22:15
updated: 2026-09-16 13:26
---
關掉
Get-CimInstance Win32_Process | Where-Object { $_.Name -eq "node.exe" -and $_.CommandLine -like "*AI tutor*" } | ForEach-Object { Stop-Process -Id $_.ProcessId -Force }


### 樹狀
AI_tutor_portable/
├─ AI Tutor.exe                         Windows 啟動入口
├─ 使用說明.txt
│
├─ app/
│  ├─ apps/
│  │  └─ web/
│  │     ├─ server.js                   Next.js 本機伺服器入口
│  │     ├─ package.json
│  │     └─ .next/                      已編譯的 Web App
│  │        ├─ server/app/              頁面與 API 路由
│  │        ├─ static/                  前端 JS、CSS 等靜態資源
│  │        └─ 各類 Next.js manifest
│  │
│  └─ node_modules/                     Next.js、React、Sharp 等依賴
│
├─ content/
│  ├─ manifest.json                     課程內容索引
│  └─ chapter_03_interactive_
│     lesson_package_v6.json            主要互動課程包
│
├─ data/
│  ├─ settings.json                     一般設定
│  ├─ instance.json                     此安裝實例的資訊
│  ├─ developer-overrides.json          開發者覆寫設定
│  ├─ server.log                        本機伺服器紀錄
│  └─ user-data/
│     └─ app-state.json                 使用者進度或介面狀態
│
└─ runtime/
   ├─ node.exe                          內建 Node.js
   └─ NODE_LICENSE.txt
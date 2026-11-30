---
created: 2026-11-26 22:18
updated: 2026-11-26 22:23
---
### 目前專案

cd "D:\ok-RWTD"
py main_debug.py
Set-Location -LiteralPath 'D:\PUB-tool'
py .\main_debug.py

### OK 系列管理

對照及覆蓋
```
powershell -ExecutionPolicy Bypass -File "D:\ok-dev\dev_tools\compare-update-project.ps1"
```
Set-ExecutionPolicy -Scope Process Bypass
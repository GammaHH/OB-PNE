---
title: OK-script × PyAppify｜精簡學習筆記
updated: 2026-11-15 17:59
scope: Windows / Python 3.12 / GitHub / Qt
created: 2026-11-15 17:53
---
# OK-script × PyAppify｜精簡學習筆記

> **核心心法：程式碼版本、Python 依賴環境、安裝器是三件不同的事。** 修改其中一個，不代表另外兩個自動同步。先驗證執行環境，再測試功能，最後才發布。

## 1. 先搞懂兩者的角色

| 元件 | 負責什麼 | 常見誤解 |
|---|---|---|
| **OK-script** | 自動化框架、Task 執行、截圖／辨識、Qt 介面 | 腳本能執行 ≠ 所有 Task 都正常 |
| **PyAppify** | Windows 啟動器、獨立 Python 環境、安裝與更新 | 不是把 `main.py` 單純編成一個 EXE |
| **Git repository** | 版本控制與更新來源 | GitHub Release 不一定是 updater 的資料來源 |
| **requirements.txt** | 決定安裝哪些 Python 套件 | 降版程式碼不一定會復原已安裝套件 |

典型流程：`原始碼 → 測試 → 固定依賴 → PyAppify → 安裝器 → 乾淨安裝 → 發布`

### Source repo 與 update repo

- **單一 repo**：開發碼與 updater 來源相同；架構簡單，但要注意公開內容與發布範圍。
- **雙 repo**：source repo 保留開發資料，update repo 只保留執行所需內容；適合需要獨立部署篩選的專案。
- **兩種做法都可行**；不能把「一定要有 update repo」當成 PyAppify 的通用規則。
- `pyappify.yml` 的 `git_url` 才是判斷 updater 讀取來源的重點。公開發行時應使用一般使用者可以存取的 HTTPS repository；不要依賴開發者個人的 SSH key。

> **目前 OK-RwtD 專案實例（2026-11-15 查核）：** `Global` profile 的 `git_url` 指向 `https://github.com/GammaHH/ok-RwtD.git`，也就是單一 repo；舊筆記中的 WoG／TBH 雙 repo 是其他專案的實作案例，不應直接套用。

## 2. 認識發布設定檔

| 檔案 | 重點 |
|---|---|
| `pyappify.yml` | 名稱、圖示、profile、Python 版本、依賴檔、更新 repo、啟動入口 |
| `requirements.txt` | 正式執行依賴與版本鎖定 |
| `deploy.txt`（若有） | 篩選部署檔案；不是 Release 附件清單 |
| `.github/workflows/*.yml`（若有） | CI／打包／發布的自動化步驟 |
| `main.py` | 執行入口；須區分開發啟動和安裝版啟動 |

簡化的 `pyappify.yml` 範例（**示意；不代表所有欄位都必填**）：

```yaml
name: "APP"
profiles:
  - name: "Global"
    git_url: "https://github.com/OWNER/REPO.git"
    main_script: "main.py"
    requires_python: "3.12"
    requirements: "requirements.txt"
    pip_args: "--no-deps"
    use_pythonw: true
```

**`--no-deps` 的關鍵：** pip 不會自動遞迴安裝相依套件。每個執行時需要的依賴都必須在 requirements 的直接／引用清單中完整覆蓋，否則安裝成功也可能在啟動時失敗。

## 3. Qt 與 Python 套件：最重要的新教訓

### PySide6 套件不是可以任意混搭

- `ok-pyside-minimal` 是縮減的 PySide6 發行版，**保留 `QtCore`／`QtGui`／`QtWidgets`，但移除 `QtSvgWidgets`**。
- 官方 `PySide6-Essentials` **包含 `QtSvgWidgets`**；若 `qfluentwidgets` 使用 `QSvgWidget`，就需要能提供該模組的套件組合。
- `ok-pyside-minimal` 和 `PySide6-Essentials` **共用 `PySide6` 命名空間，不可混裝**。
- `shiboken6` 與所用 PySide6 版本應保持一致；不要把不同版本的 DLL 拼成一套。

**2026-11 的 OK-RwtD 實例：**

```text
v1.1.8  → ImportError: QtSvgWidgets DLL load failed
降到 v1.1.7 → ImportError: QtCore DLL load failed
```

**學到什麼？** Git tag／原始碼降版了，**共用的安裝版 Python 環境不一定同步降版**。另外，`QtCore` 也失敗時，要考慮殘留 DLL、版本衝突或載入路徑，不能只認為缺少 `QtSvgWidgets`。

目前 GitHub 上的 `requirements.txt` 仍可看到 `ok-pyside-minimal==6.12.0.post2`、`shiboken6==6.12.0`；這是**待核對／修正的部署依賴**，不代表安裝版已修好。

### 最小診斷步驟

```powershell
# 先用安裝版自己的 Python，不要誤用系統 Python
$py = "$env:LOCALAPPDATA\ok-RwtD\data\apps\ok-RwtD\python\python.exe"

& $py -m pip list --format=freeze |
    Select-String 'PySide6|shiboken6|ok-pyside'

& $py -c "from PySide6.QtCore import QFileSystemWatcher; print('QtCore OK')"
& $py -c "from PySide6.QtSvgWidgets import QSvgWidget; print('QtSvgWidgets OK')"
& $py -c "from qfluentwidgets import FluentTranslator; print('QFluentWidgets OK')"
```

**判讀要點：**

1. **Import 驗證通過**：只代表該 Python 程序的套件可載入；**不等於 PyAppify 啟動器或完整 FARM 已通過測試**。
2. **人工修好安裝版**：只能算緊急修復；正式方案還要修改 `requirements.txt`，並用全新環境測試更新與安裝。
3. **修復前關閉所有安裝版程序**：避免 DLL／`working` 被占用；修復腳本若因殘留 PID 而拒絕執行，是保護措施。
4. **先備份、再移除衝突套件**；不要為了排除 Qt 問題直接刪除使用者設定、SQLite 或整個專案。

## 4. 正確的測試層次

| 層次 | 驗證什麼 | 無法代表什麼 |
|---|---|---|
| 語法／編譯 | Python 程式可被解析 | UI、遊戲實際操作正常 |
| Unit test | 邏輯、條件、狀態轉換 | 遊戲真的收到點擊 |
| Runtime smoke test | Qt import、OCR、主介面能啟動 | 完整 FARM 可長時間運作 |
| 實機測試 | 截圖 → 辨識 → 輸入 → 畫面狀態改變 | 安裝器在新電腦也可使用 |
| Clean install／update | 安裝器、依賴、更新流程 | 所有遊戲情境皆無問題 |

重點：`click() == True` **只代表動作呼叫成功，不等於遊戲狀態已改變**。可靠流程要在輸入後重新截圖並驗證狀態。

### 發布前最基本的檢查

```powershell
git status --short
git diff --check
python -m compileall .\src .\ok_tasks
python -m unittest discover -s tests -p 'test_*.py' -v
```

> 專案沒有 `ok_tasks` 或 `tests` 時，要依實際資料夾調整；以上是**通用寫法**，不是可無條件套用的腳本。

## 5. 發布的最短正確流程

```text
確認要發布的 commit／tag
    ↓
語法、Unit test、實機測試
    ↓
檢查 requirements 與 pyappify.yml
    ↓
從乾淨的 source／worktree 建置
    ↓
如果使用獨立 update repo，先同步部署內容與版本
    ↓
PyAppify 打包＋profile setup
    ↓
檢查 installer、ZIP、checksum 等實際產物
    ↓
在乾淨 Windows 測首次安裝及舊版更新
    ↓
建立／確認 GitHub Release 已發布（非 Draft）
```

### 別混淆三個「成功」

- **Rust／Tauri build 成功**：不代表 PyAppify profile setup 成功。
- **安裝器產出**：不代表第一次安裝能存取更新 repo。
- **Release 附件上傳完成**：不代表 Release 已公開（還要檢查 `isDraft`）。

GitHub CLI 快速確認：

```powershell
gh release view TAG --repo OWNER/REPO --json tagName,isDraft,isPrerelease,publishedAt,assets
```

## 6. 常見錯誤速查

| 錯誤／現象 | 優先檢查 | 避免的誤判 |
|---|---|---|
| `QtSvgWidgets` import 失敗 | 精簡版缺模組、PySide6 DLL／版本衝突 | 不必先修改 FARM 邏輯 |
| `QtCore` DLL load failed | DLL 混裝／殘留、Python 環境、載入路徑 | 降版程式碼不會必然修好環境 |
| `ModuleNotFoundError` | requirements 漏依賴，特別是 `--no-deps` | 本機能跑不代表新安裝能跑 |
| `os error 32` | 上一輪 setup／pip／Python 還占用目錄 | 不必立刻清空全部 build cache |
| `EACCES` | 權限、`uac: true`、安裝路徑 | 不一定是 Rust 編譯錯誤 |
| HTTPS `401` | repository 權限／認證／libgit2 連線路徑 | SSH 在開發機可用不等於公開部署可用 |
| SSH `publickey` 拒絕 | Git 實際使用的 SSH 程式、agent、key | `ssh -T` 成功仍不足以證明 `git ls-remote` 可用 |
| YAML 無法解析 | BOM、`---`／`...` 多 document、縮排 | 不要重建整個專案 |
| `commit_refs` 遠端拒絕 | GitHub 遠端 ref 更新、權限／保護規則、服務狀態 | 不等於程式碼有錯；需看完整 push log |
| 舊版本更新後又閃退 | 版本與安裝環境沒有一起驗證 | 不應只繼續降 tag |

### 發現 packaging 失敗時，先定位層級

```text
主 EXE 尚未產生 → 查 Rust／Tauri build
EXE 已存在但安裝器缺失 → 查 packaging／NSIS
安裝器有了但 setup 失敗 → 查 repo／權限／依賴／殘留程序
安裝成功但主程式閃退 → 查 Python runtime traceback
主程式正常但 FARM 失效 → 查截圖／辨識／互動流程
```

## 7. 五條最值得記住的原則

1. **Code rollback ≠ dependency rollback**：回退 Git tag 前，先想清楚 Python runtime 是否共用。
2. **Don't mix Qt distributions**：同一 Python 環境不可同時混裝 `ok-pyside-minimal` 和官方 PySide6 套件。
3. **Test the real runtime**：開發環境、安裝版 Python、launcher 是不同測試對象。
4. **Fix the source of truth**：手動修復只是暫時止血，`requirements.txt` 與更新流程才是長期修正處。
5. **Verify outcomes, not just logs**：成功訊息、單元測試和實機完成，是不同層級的證據。

---

### 參考資料

- 原始筆記：《OK-script + PyAppify 建構與發布(1)》，2026-09-21 版（WoG／TBH 的歷史流程與本機打包紀錄）。
- OK-RwtD GitHub：<https://github.com/GammaHH/ok-RwtD>（2026-11-15 查核 `requirements.txt`、`pyappify.yml`）。
- `ok-pyside-minimal` 套件規格：<https://pypi.org/project/ok-pyside-minimal/>。
- 官方 `PySide6-Essentials` 模組清單：<https://pypi.org/project/PySide6-Essentials/>。

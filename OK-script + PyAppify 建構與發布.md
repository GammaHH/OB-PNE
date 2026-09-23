---
created: 2026-09-17 00:46
updated: 2026-09-21 01:05
---

> 用途：整理 source repo、update repo、PyAppify、測試與正式發布流程。  
> 原則：**先確定本機與實機穩定，再打包；source repo 與 update repo 分工。**

---

## 1. 架構總覽

建議維持兩個 repository：

```text
<PROJECT>                 # 開發原始碼
    │
    ├─ source / tasks / tests / dev tools
    │
    └─ Release pipeline
          │
          ├─ tests
          ├─ inline ok-script
          ├─ deploy.txt 篩選
          ▼
<PROJECT>-update          # updater 使用的輕量 repo
          │
          ▼
       PyAppify
          │
          ▼
<PROJECT>-win32-Global-setup.exe
```

兩者用途：

```text
source repo
= 開發者使用的完整專案

update repo
= 安裝後 updater 抓取的精簡執行內容
```

---

## 2. PyAppify 不是單純把 main.py 編譯成一個 EXE

概念上是：

```text
Python source
↓
requirements
↓
PyAppify
↓
launcher + Python runtime + dependencies + app source
↓
installer
```

因此 `pyappify.yml` 不只控制打包，也會指定 updater 要使用哪個 repository。

---

## 3. 四個最重要的發布檔案

### `pyappify.yml`

公開版建議只保留真正需要的 profile，例如：

```yaml
name: "ok-TBH"
uac: true
icon: "icons/icon.png"

profiles:
  - name: "Global"
    git_url: "https://github.com/GammaHH/ok-TBH-update.git"
    admin: true
    main_script: "main.py"
    requires_python: "3.12"
    requirements: "requirements.txt"
    pip_args: "--no-deps"
    use_pythonw: true
    show_add_defender: true
```

注意：

```text
公開 update repo → 用 HTTPS
不要用 git@github.com:...
```

一般使用者沒有你的 SSH key。

---

### `deploy.txt`

用途是：

> 決定哪些檔案會進入 update repo。

不是 GitHub Release artifact 清單。

TBH 目前可維持：

```text
src
ok_tasks
main.py
main_debug.py
icons
requirements.txt
README.md
i18n
assets
pyappify.yml
```

原則：

```text
source repo
→ 可以有 tests / dev_tools / patch / debug 資料

update repo
→ 只放使用者執行真正需要的檔案
```

---

### `requirements.txt`

正式打包前確認：

```text
依賴版本正確
沒有遺漏 runtime dependency
沒有不必要的開發套件
ok-script 版本 / commit 正確
```

如果使用 inline 流程，還要確認 inline 後的更新來源能正常執行。

---

### `.github/workflows/build.yml`

若使用 GitHub Actions，建議順序：

```text
checkout
↓
Python 3.12
↓
install dependencies
↓
inline ok-script
↓
tests
↓
sync update repo
↓
PyAppify
↓
GitHub Release
```

目前 WoG 的 workflow 並沒有跑 unit tests；因此以前打包時不會出現這次 TBH 的 fake executor / 舊 test 問題。

---

# 4. 測試分成兩層

## Unit tests

TBH 目前可使用：

```powershell
python -m unittest discover -s tests -p "test_*.py" -v
```

不要使用：

```powershell
python -m unittest .	ests	est_xxx.py
```

因為 Windows 路徑可能被 unittest 當成 module name，造成 import error。

TBH 目前：

```text
29 tests
OK
```

Unit test 適合檢查：

```text
狀態判斷
流程分支
頁籤計算
FULL template 邏輯
chest 邏輯
lock 釋放
storage / synthesis flow
```

但不代表實機 100% 正常。

---

## 實機測試

Pynput、foreground、遊戲 UI timing 不能只靠 unit test。

真正成功條件：

```text
Action
↓
重新 capture
↓
辨識 state marker
↓
UI 狀態確實改變
```

例如：

```text
click() return True
≠
遊戲一定有吃到 click
```

TBH 已驗證：

```text
鍵盤：Global Genshin interaction

滑鼠：
BaseTBHTask
→ 專用 Pynput interaction
```

不要為了滑鼠把全域 interaction 改成 Pynput。

---

# 5. Release 前固定 Preflight

建議固定跑：

```powershell
git status --short

python -m py_compile .\src\config.py
python -m compileall .\src .\ok_tasks

python -m unittest discover -s tests -p "test_*.py" -v

git diff --check
```

再做實機測試：

```text
AutoChest
AutoStore
AutoSynthesis
主要 UI interaction
乾淨啟動
```

最後人工確認：

```text
deploy.txt
pyappify.yml
build.yml
requirements.txt
repo URL
package name
icon
```

---

# 6. 遷移新遊戲時要檢查的東西

從 WoG 複製成 TBH 這類新專案時，不要只改名稱。

至少要檢查：

```text
Base Task 名稱
所有 import / inheritance
Task 名稱
template 名稱
COCO ROI
relative anchors
threshold
視窗尺寸
interaction
repo URL
package name
README / description
deploy.txt
pyappify.yml
```

例如：

```text
BaseWoGTask
→ BaseTBHTask
```

一起檢查：

```text
src/tasks/BaseWoGTask.py
class BaseWoGTask
import
inheritance
class-level reference
```

---

# 7. 不要用 PowerShell 直接重編碼 Python

曾實際踩過：

```powershell
Get-Content ...
| Set-Content -Encoding utf8
```

可能破壞原本 Python 檔的中文內容。

結果可能變成：

```text
中文亂碼
SyntaxError
unterminated string literal
```

修改 Python 原始碼時優先：

```text
1. Python 明確指定 encoding
2. byte-level ASCII replacement
```

如果只是改：

```text
BaseWoGTask
BaseTBHTask
module path
class name
```

這些 ASCII token，優先用 bytes 取代。

---

# 8. 打包前搜尋舊專案殘留

例如 TBH：

```powershell
Get-ChildItem .\src,.\ok_tasks -Recurse -Filter *.py |
    Select-String -Pattern 'WoG|BaseWoGTask|ok-WoG|AutoTraining'
```

需要修掉的通常是：

```text
import
class name
repo URL
update URL
package name
正式 UI 文案
```

單純歷史註解可以視情況保留，但正式專案最好清乾淨。

---

# 9. 常見 Packaging 錯誤

## YAML 多 document

錯誤：

```text
Failed to parse pyappify.yml
deserializing from YAML containing more than one document is not supported
```

檢查是否多了：

```yaml
---
```

正式版 `pyappify.yml` 保持單一 document。

---

## update repo 用 SSH

錯誤情境：

```text
開發者電腦正常
一般使用者更新失敗
```

避免：

```text
git@github.com:OWNER/REPO-update.git
```

使用：

```text
https://github.com/OWNER/REPO-update.git
```

---

## source / update tag 不一致

正式發布最好維持：

```text
source repo tag
=
update repo tag
=
GitHub Release tag
```

不同步就可能造成：

```text
Release 是新版本
updater 卻抓舊版本
```

---

## deploy.txt 漏檔

症狀：

```text
本機 main_debug.py 正常
installer / update 後壞掉
```

常見原因：

```text
assets 沒進 deploy
runtime JSON 遺漏
requirements 遺漏
main_script 錯誤
只在 DEV 電腦存在的檔案被依賴
```

---

## 第一個前景滑鼠操作被 focus 吃掉

Pynput 可能出現：

```text
第一下同時 bring_to_front
→ focus 剛切換
→ 真正 click 被吃掉
```

重要流程可採：

```text
tbh_ensure_foreground()
↓
短暫 settle
↓
再做第一個真正操作
```

對非 toggle、可安全重複的操作，可以再做一次確認點擊。

---

# 10. TBH 目前特別注意

## interaction

全域：

```python
'interaction': [
    'Genshin',
    'Pynput',
    'PostMessage',
    'PyDirect',
    'ForegroundPostMessage'
]
```

重點不是列表裡有 Pynput，而是：

```text
Global selected interaction
= Genshin

TBH mouse
= BaseTBHTask 專用 Pynput
```

---

## COCO

正式 config：

```python
'coco_feature_json':
    os.path.join('assets', 'coco_annotations.json')
```

正式 runtime 使用：

```text
assets/
```

不要誤指向：

```text
ok_templates/
```

`ok_templates` 如果保留，應視為測試 / debug fixture，而不是正式 runtime 路徑。

---

## Storage page1

已遇過：

```text
第一頁 click 被 focus 切換吃掉
```

目前做法：

```text
ensure foreground
↓
settle
↓
click page1
↓
重新定位
↓
再確認 page1
↓
重新定位
↓
Stash All
```

測試也應覆蓋：

```text
舊 deposit 座標
→ page click
→ reacquire
→ 使用新 deposit 座標
```

---

# 11. GitHub Actions 的 tests

若之後重新啟用 Actions，測試步驟使用：

```yaml
- name: Run tests
  shell: pwsh
  run: |
    python -m unittest discover -s tests -p "test_*.py" -v
```

不要再逐檔：

```powershell
python -m unittest $_.FullName
```

---

# 12. 建議正式 Release 流程

本機：

```text
git status
↓
syntax / compile
↓
unit tests
↓
實機測試
↓
git diff --check
↓
確認 deploy / pyappify / workflow
↓
commit
```

若使用 GitHub Actions：

```text
tag
↓
Actions
↓
inline
↓
tests
↓
sync update repo
↓
PyAppify
↓
Release
```

若暫時採本地打包：

```text
本機 preflight
↓
本地 PyAppify
↓
乾淨安裝測試
↓
再發布 installer
```

---

# 13. 最小 Release Checklist

```text
[ ] git status 已確認
[ ] 舊專案名稱 / URL 無殘留
[ ] config.py py_compile 通過
[ ] src + ok_tasks compileall 通過
[ ] unit tests 全過
[ ] 實機主要 Task 全過
[ ] git diff --check 無 error
[ ] deploy.txt 正確
[ ] pyappify.yml 為單一 YAML document
[ ] git_url 使用公開 HTTPS
[ ] requirements 正確
[ ] installer 乾淨安裝測試通過
[ ] source / update / Release 版本一致
```

---

---

# 14. 本地 PyAppify：WoG 已驗證流程

WoG 之前已經成功在本機跑過 PyAppify，因此 TBH 可以優先沿用同一套本地打包方式。

核心入口：

```powershell
node D:\pyappify-action-local\dist\index.js
```

概念流程：

```text
專案根目錄
↓
設定 GitHub Action 模擬環境變數
↓
使用可用的 Visual Studio / Rust / Tauri build 環境
↓
執行本地 pyappify-action
↓
Tauri / NSIS build
↓
pyappify_dist
```

WoG 當時實際產物位於：

```text
D:\ok-WoG\pyappify_dist\
```

包含：

```text
ok-WoG-win32-Global-setup.exe
ok-WoG-win32-online-setup.exe
ok-WoG-win32.zip
win32_sha256.txt
```

NSIS 中間產物曾出現在：

```text
D:\pyappify-temp\p\src-tauri\target\release\bundle\nsis\
```

TBH 預期沿用：

```text
D:\ok-TBH
↓
node D:\pyappify-action-local\dist\index.js
↓
D:\ok-TBH\pyappify_dist\
```

目前 TBH 只保留 `Global` profile，因此比 WoG 當時的多 profile 打包流程更單純。

注意事項：

```text
1. 本地 PyAppify 成功 ≠ updater 一定可用
2. 正式版仍要確認 pyappify.yml 的 git_url 指向有效的公開 update repo
3. 打包完成後仍要做乾淨安裝測試
4. 若出現 Rust / Tauri / NSIS 問題，優先檢查本機 build 環境，而不是先改 Task 邏輯
```


## 一句話版

```text
開發 repo
→ 本機檢查
→ unit test
→ 實機 test
→ deploy 篩選
→ update repo
→ PyAppify
→ installer
→ clean install
→ Release
```

核心原則只有三個：

1. **Unit test 過，不代表遊戲實機一定吃到輸入。**
2. **source repo 與 update repo 分工，不要混在一起。**
3. **先驗證 runtime 狀態，再打包；不要用「沒有 exception」當成功。**

---

# 15. TBH 本地 PyAppify 打包：2026-09-19 實測除錯紀錄

這次 TBH 本機打包驗證確認：**Rust / Tauri / NSIS build 本身可成功，主要問題集中在 profile setup、Git 來源與殘留程序。**

## 15.1 不要每次都刪 `D:\pyappify-temp`

若 log 已經出現：

```text
Finished `release` profile
Built application at:
D:\pyappify-temp\p\src-tauri\target\release\ok-TBH.exe
```

代表主 exe 已完成。後續若只是在 profile setup / installer 階段失敗，**保留 `D:\pyappify-temp` 可重用 Rust/Cargo build 結果**，避免再花數分鐘完整重編。

只有在 build cache 污染、PyAppify/Tauri 本體需重編、或主 exe 尚未產生時，才考慮清掉 `D:\pyappify-temp`。

## 15.2 `uac: true` 時，本機打包 PowerShell 要用系統管理員

TBH 的 `pyappify.yml`：

```yaml
uac: true
```

若在一般 PowerShell 執行 profile setup，可能在：

```text
ok-TBH.exe -c setup -p Global
```

遇到：

```text
EACCES
```

處理方式：改用 **系統管理員 PowerShell** 執行本地 pyappify-action。

## 15.3 Release exe 會把 CWD 切到 exe 所在資料夾

PyAppify release build 啟動後會把目前工作目錄切到：

```text
pyappify_dist\ok-TBH\
```

因此即使專案根目錄有：

```text
D:\ok-TBH-release-src\pyappify.yml
```

`ok-TBH.exe -c setup -p Global` 也不一定讀得到它；找不到時會 fallback 到 **編譯進 exe 的 embedded `pyappify.yml`**。

本機 action 的 workaround：profile setup 前，把目前 `pyappify.yml` 複製到 exe 旁：

```text
pyappify_dist\ok-TBH\pyappify.yml
```

已在 `D:\pyappify-action-local\dist\index.js` 加入本機 patch：

```js
fs.copyFileSync(configFile, path.join(appDistDir, configFile));
```

這樣 profile setup 才會讀到目前測試用設定。

## 15.4 YAML 要避免 BOM / 多 document 問題

曾遇到：

```text
Failed to parse pyappify.yml:
deserializing from YAML containing more than one document is not supported
```

本機測試時可用 UTF-8 無 BOM 重寫 YAML。檔案開頭正常應為：

```text
6E 61 6D
```

即 `nam`；不要是：

```text
EF BB BF
```

另外確認沒有：

```yaml
---
```

或：

```yaml
...
```

等 YAML document separator。

## 15.5 HTTPS 401 與 SSH 本機 smoke test

TBH 正式設定原本是：

```yaml
git_url: "https://github.com/GammaHH/ok-TBH-update.git"
```

本機 profile setup 曾遇到：

```text
request failed with status code: 401; class=Http (34)
```

SSH 已實測可用：

```text
ssh -T git@github.com
→ Hi GammaHH! You've successfully authenticated
```

以及：

```powershell
git ls-remote git@github.com:GammaHH/ok-TBH-update.git
```

可正常列出 `main` 與 tags。

因此本機 smoke test 暫時可改成：

```yaml
git_url: "git@github.com:GammaHH/ok-TBH-update.git"
```

實際 PyAppify log 已確認：

```text
ensure_repository ok-TBH git@github.com:GammaHH/ok-TBH-update.git
Attempting to clone ...
Clone successful.
```

**注意：正式發布給一般使用者時不可依賴開發者 SSH key；正式 update source 最終仍應恢復可匿名存取的 HTTPS。**

## 15.6 `v0.0.1-dev.1` 不符合 PyAppify v1.2.3 的版本 parser

PyAppify v1.2.3 可辨識的 prerelease 類型為：

```text
alpha
beta
rc
```

例如：

```text
v0.0.1-alpha.1
v0.0.1-beta.1
v0.0.1-rc.1
```

目前使用的：

```text
v0.0.1-dev.1
```

Git 本身可以看到，但 PyAppify 會忽略，因此 clone 後可能出現：

```text
No tags found. Repository will remain on default branch.
```

後續 TBH prerelease 建議改用：

```text
v0.0.1-alpha.1
```

## 15.7 `os error 32`：先檢查是否有上一輪 setup 還在跑

曾遇到：

```text
Failed to remove dir ...\working
os error 32
程序無法存取檔案，因為檔案正由另一個程序使用
```

實際原因不是 Visual Studio，而是上一輪 setup 尚未結束：

```text
ok-TBH.exe
└─ python.exe
   └─ pip install ...\working\requirements.txt
```

Windows GUI exe 從 PowerShell 直接啟動時，prompt 可能立刻返回，**不代表 setup 已結束**。

檢查：

```powershell
Get-CimInstance Win32_Process |
Where-Object {
    $_.Name -match 'ok-TBH|python|pythonw' -or
    $_.ExecutablePath -like '*ok-TBH*' -or
    $_.CommandLine -like '*ok-TBH*'
} |
Select-Object ProcessId,Name,ExecutablePath,CommandLine |
Format-List
```

若上一輪仍在跑，不要同時開第二個 setup；否則第二個 setup 會嘗試刪除第一個仍在使用的 `working`。

## 15.8 手動測 `setup` 時，要等待並收 stdout / stderr

不要只用：

```powershell
.\pyappify_dist\ok-TBH\ok-TBH.exe -c setup -p Global
```

因為 PowerShell 對 Windows GUI executable 可能不等待。

應改用：

```powershell
$out = "D:\ok-TBH-release-src\setup-out.txt"
$err = "D:\ok-TBH-release-src\setup-err.txt"

Remove-Item $out,$err -ErrorAction SilentlyContinue

$p = Start-Process `
    -FilePath "D:\ok-TBH-release-src\pyappify_dist\ok-TBH\ok-TBH.exe" `
    -ArgumentList "-c","setup","-p","Global" `
    -WorkingDirectory "D:\ok-TBH-release-src\pyappify_dist\ok-TBH" `
    -RedirectStandardOutput $out `
    -RedirectStandardError $err `
    -Wait `
    -PassThru

"ExitCode = $($p.ExitCode)"
Get-Content $out -ErrorAction SilentlyContinue
Get-Content $err -ErrorAction SilentlyContinue
```

這樣才能正確知道 setup 是否真的成功。

## 15.9 TBH 本次已確認到的進度

```text
Rust compile            ✓
Tauri build             ✓
NSIS online installer   ✓
UAC/EACCES              ✓ 已定位
外部 pyappify.yml       ✓ 已成功讀取
SSH authentication      ✓
SSH clone update repo   ✓
profile setup           → 仍在驗證中
Global offline installer→ setup 成功後再完成
```

### 目前核心判斷流程

```text
打包失敗
↓
先看 target\release\<app>.exe 是否已存在
├─ 有 → 保留 pyappify-temp，直接處理 packaging/setup
└─ 無 → 才需要重新 build

setup 問題
↓
確認 exe 旁 pyappify.yml
↓
確認 repo URL / SSH or HTTPS
↓
確認沒有上一輪 setup / pip process
↓
再重跑單一 setup 測試
↓
setup 成功後才重跑完整 pyappify-action
```


---

# 16. WoG v1.1.3 本地打包與發布：2026-09-19 已驗證流程

這次 `ok-WoG v1.1.3` 已完整走過本地 PyAppify 打包、GitHub Release 上傳與既有安裝更新驗證，可作為後續 WoG / TBH 的實務基準。

## 16.1 Release source 使用乾淨 worktree

正式打包使用：

```text
D:\ok-WoG-release-src
```

來源固定在要發布的 tag，避免把開發目錄中的未提交檔案一起打進去。

典型建立方式：

```powershell
cd D:\ok-WoG

git worktree remove --force D:\ok-WoG-release-src 2>$null
git worktree prune
git worktree add --detach D:\ok-WoG-release-src v1.1.3

cd D:\ok-WoG-release-src
```

打包前至少確認：

```powershell
git status
git describe --tags --exact-match HEAD
Get-Content .\pyappify.yml
```

## 16.2 本地 PyAppify 完整打包入口

本機 action：

```text
D:\pyappify-action-local\dist\index.js
```

Visual Studio Build Tools 路徑由 `vswhere.exe` 自動取得，再透過 `VsDevCmd.bat` 建立 x64 build environment。

```powershell
$vswhere = "${env:ProgramFiles(x86)}\Microsoft Visual Studio\Installer\vswhere.exe"

$vsPath = & $vswhere `
    -latest `
    -products * `
    -requires Microsoft.VisualStudio.Component.VC.Tools.x86.x64 `
    -property installationPath

$env:RUNNER_TEMP = "D:\pyappify-temp"
$env:GITHUB_OUTPUT = "D:\pyappify-temp\github_output.txt"
$env:GITHUB_ENV = "D:\pyappify-temp\github_env.txt"
$env:GITHUB_PATH = "D:\pyappify-temp\github_path.txt"
$env:INPUT_VERSION = ""
$env:INPUT_USE_RELEASE = ""
$env:INPUT_BUILD_EXE_ONLY = "false"

cd D:\ok-WoG-release-src

cmd /c "`"$vsPath\Common7\Tools\VsDevCmd.bat`" -arch=x64 && cd /d D:\ok-WoG-release-src && node D:\pyappify-action-local\dist\index.js"
```

注意：本地 action 目前有一個重要 patch，會在 profile setup 前把目前專案的 `pyappify.yml` 複製到 release exe 旁，確保 setup 讀到正確設定：

```js
fs.copyFileSync(configFile, path.join(appDistDir, configFile));
```

## 16.3 成功後應出現四個正式產物

位置：

```text
D:\ok-WoG-release-src\pyappify_dist\
```

本次 v1.1.3 實際發布成功的檔案：

```text
ok-WoG-win32-Global-setup.exe
ok-WoG-win32-online-setup.exe
ok-WoG-win32.zip
win32_sha256.txt
```

可用：

```powershell
Get-ChildItem D:\ok-WoG-release-src\pyappify_dist -File |
    Select-Object Name,
        @{Name="SizeMB";Expression={[math]::Round($_.Length / 1MB, 2)}},
        LastWriteTime
```

檢查。

## 16.4 GitHub Release 要確認「上傳完成」與「已發布」是兩件事

檔案上傳後：

```powershell
gh release view v1.1.3 `
    --repo GammaHH/ok-WoG `
    --json name,tagName,url,assets
```

本次四個 assets 都回報：

```text
state = uploaded
```

但還要額外確認 Release 不是 Draft：

```powershell
gh release view v1.1.3 `
    --repo GammaHH/ok-WoG `
    --json name,tagName,isDraft,isPrerelease,publishedAt,url
```

本次正式結果：

```text
isDraft      = false
isPrerelease = false
publishedAt  = 2026-09-19T13:21:46Z
tagName      = v1.1.3
```

如果 assets 已 uploaded、但 `isDraft = true`，不用重新 build / upload，只要：

```powershell
gh release edit v1.1.3 `
    --repo GammaHH/ok-WoG `
    --draft=false
```

## 16.5 update repo 不需要另外發 GitHub Release

目前分工：

```text
GammaHH/ok-WoG
= source + installer GitHub Release

GammaHH/ok-WoG-update
= PyAppify / updater 實際抓取的部署內容
```

`ok-WoG-update` 只要同步正確內容並 push：

```powershell
cd D:\ok-WoG-update

git status
git add .
git commit -m "Update deployment files"
git push origin main
```

不需要再建立另一份 `.exe` Release。

## 16.6 v1.1.3 updater 已在既有安裝實測成功

本次舊版應用已實測：

```text
v1.0.4
↓
檢查更新
↓
找到 v1.1.3
↓
更新成功
↓
v1.1.3
```

UI 顯示：

```text
更新成功 v1.0.4 -> v1.1.3
```

並正確顯示該版更新內容。

因此可確認：

```text
既有安裝
→ 檢查版本
→ 取得 update repo 內容
→ 套用更新
→ 切換到 v1.1.3
```

在目前開發機上已跑通。

## 16.7 公開版仍要做「無 SSH key」乾淨環境測試

目前 `GammaHH/ok-WoG` 的 GitHub `pyappify.yml` 仍曾確認為：

```yaml
git_url: "git@github.com:GammaHH/ok-WoG-update.git"
```

這在開發機有 SSH key 時可以工作，但不代表一般使用者的新 Windows 能成功 clone。

正式公開設定應優先使用公開 HTTPS：

```yaml
git_url: "https://github.com/GammaHH/ok-WoG-update.git"
```

最有價值的 smoke test 是在 Windows Sandbox / 乾淨 Windows 中直接執行：

```text
ok-WoG-win32-online-setup.exe
```

環境刻意不提供：

```text
開發者 SSH key
GitHub CLI login
既有 repo
Python 開發環境
```

這樣才能驗證真正一般使用者的首次安裝路徑。

## 16.8 目前可採用的實務發布順序

```text
source 開發完成
↓
preflight / compile / tests / 實機測試
↓
commit + push
↓
同步 deploy 內容到 update repo
↓
push update repo
↓
source 建立正式 tag
↓
建立乾淨 release worktree
↓
本地 pyappify-action
↓
確認四個 pyappify_dist 產物
↓
GitHub Release upload
↓
確認 assets = uploaded
↓
確認 isDraft = false
↓
舊版 updater 測試
↓
乾淨 Windows / Sandbox online installer 測試
```

### 一句話版

```text
update repo 只 push；source repo 才發 Release。
```


---

# 17. TBH 本地 PyAppify：2026-09-19～2026-09-20 最新實測狀態

這一段取代先前「Global setup 因 HTTPS 401 尚未完成」的舊結論。

目前已確認：

```text
Rust / Cargo release build        ✓
Tauri app build                   ✓
NSIS base bundle                  ✓
win32 zip                         ✓
online installer                  ✓
Global profile setup              可透過本機 SSH workaround 完成
Global offline installer          可在完整 packaging 流程中產生
incremental Rust rebuild          ✓ 2026-09-20 再次驗證
```

核心結論：

> **TBH 與先前 WoG 的情況相同：如果主 exe 已經成功編出，而失敗發生在 profile setup / packaging，先保留 Cargo/Tauri cache，修 packaging 條件後重跑，不要把整個 temp 刪掉重新編 Rust。**

---

## 17.1 本次固定使用的路徑

正式 release source：

```text
D:\ok-TBH-release-src
```

TBH 專用 PyAppify temp / build cache：

```text
D:\pyappify-temp\TBH-release2
```

本機 PyAppify action：

```text
D:\pyappify-action-local\dist\index.js
```

目前成功編出的 release exe：

```text
D:\pyappify-temp\TBH-release2\p\src-tauri\target\release\ok-TBH.exe
```

NSIS 中間產物：

```text
D:\pyappify-temp\TBH-release2\p\src-tauri\target\release\bundle\nsis\
```

正式 packaging output：

```text
D:\ok-TBH-release-src\pyappify_dist\
```

---

## 17.2 2026-09-20 incremental Rust build 已再次成功

本次修正後重新 build，log：

```text
Compiling ok-TBH v0.1.0 (D:\pyappify-temp\TBH-release2\p\src-tauri)
Finished `release` profile [optimized] target(s) in 8m 52s
Built application at: D:\pyappify-temp\TBH-release2\p\src-tauri\target\release\ok-TBH.exe
IncrementalBuildExitCode = 0
```

因此目前 Rust 階段判定：

```text
Rust source / Cargo / linker
= 已成功
```

如果接下來 packaging 出錯，不要先改 Rust。

---

## 17.3 `663/665` 停很久不代表卡住

實測 build 曾停在：

```text
Building [=======================> ] 663/665: ok-TBH
```

最後仍成功完成。

原因是最後兩個步驟通常包含較重的 link / finalization。

判斷是否真的還在跑：

```powershell
Get-Process cargo,rustc -ErrorAction SilentlyContinue |
Select-Object Id,ProcessName,CPU,WorkingSet
```

若 process 還存在，或 CPU 累積值持續增加，就不要按 `Ctrl+C`。

---

## 17.4 Vite `Some chunks are larger than 500 kB` 只是 warning

若看到：

```text
Some chunks are larger than 500 kB
```

這是 Vite bundle size warning，與 Rust/Tauri build 成敗無直接關係。

只要最後是：

```text
Finished `release` profile
Built application at: ...\ok-TBH.exe
IncrementalBuildExitCode = 0
```

就視為 Rust build 成功。

---

## 17.5 HTTPS 401 的真正定位

正式 `pyappify.yml` 使用：

```yaml
git_url: "https://github.com/GammaHH/ok-TBH-update.git"
```

本機曾在 Global setup 遇到：

```text
request failed with status code: 401; class=Http (34)
```

這不是：

```text
Rust compile fail
Tauri fail
NSIS fail
pip cache fail
```

而是：

```text
PyAppify Global setup
→ git2/libgit2 HTTPS fetch
→ GitHub update repo
→ HTTP 401
```

`GammaHH/ok-TBH-update` 是 public repo，但該環境中的 libgit2 HTTPS 路徑仍可能回 401。

正式對外設定仍必須保留 HTTPS，因為一般使用者沒有開發者 SSH key。

---

## 17.6 本機 action 的 SSH workaround

本機 `D:\pyappify-action-local\dist\index.js` 已採用 workaround：

```text
正式 pyappify.yml
仍保持 HTTPS

↓

只在本機 profile setup 階段
暫時把 git_url 換成 SSH

↓

setup 結束後
finally 恢復 HTTPS
```

目的：

```text
開發機 packaging
→ 可以使用本機 SSH key 完成 setup

最終輸出的正式設定
→ 仍維持 HTTPS
```

不要把正式 repo 的 `pyappify.yml` 永久改成：

```yaml
git_url: "git@github.com:GammaHH/ok-TBH-update.git"
```

---

## 17.7 本機 SSH 前置檢查

若 Global setup 需要走 SSH workaround，先在系統管理員 PowerShell：

```powershell
Get-Service ssh-agent
Start-Service ssh-agent

ssh-add "$env:USERPROFILE\.ssh\id_ed25519"
```

若 key 有 passphrase，手動輸入。

再指定 Windows OpenSSH：

```powershell
$env:GIT_SSH_COMMAND = "C:/Windows/System32/OpenSSH/ssh.exe"
```

驗證：

```powershell
ssh -T git@github.com
```

成功時會看到類似：

```text
Hi GammaHH! You've successfully authenticated
```

再驗證 update repo：

```powershell
git ls-remote git@github.com:GammaHH/ok-TBH-update.git
```

能列出 `main` / tags 才繼續 packaging。

---

## 17.8 mirror 若殘留舊狀態，要刪「mirror」，不要刪整個 temp

曾使用的 mirror 路徑：

```text
D:\pyappify-temp\TBH-release2\p\profile-repo-mirrors\ok-TBH-Global.git
```

如果之前的 HTTPS / SSH 嘗試留下壞 mirror，可只刪這個：

```powershell
Remove-Item -Recurse -Force `
    "D:\pyappify-temp\TBH-release2\p\profile-repo-mirrors\ok-TBH-Global.git" `
    -ErrorAction SilentlyContinue
```

不要順手刪：

```text
D:\pyappify-temp\TBH-release2\p\src-tauri\target\
```

因為這會把已經成功的 Rust incremental cache 一起丟掉。

---

## 17.9 `pyappify.yml` 必須複製到 release exe 旁

release exe 會把 CWD 切到：

```text
pyappify_dist\ok-TBH\
```

因此本機 action 已有 patch：

```js
fs.copyFileSync(configFile, path.join(appDistDir, configFile));
```

確保 setup 執行：

```text
ok-TBH.exe -c setup -p Global
```

時讀到的是目前 release source 的 `pyappify.yml`，而不是舊 embedded config。

---

## 17.10 `uac: true` → packaging 用系統管理員 PowerShell

TBH：

```yaml
uac: true
```

因此本地完整 packaging 建議固定用：

```text
系統管理員 PowerShell
```

否則 setup 可能出現 `EACCES`。

---

## 17.11 不要同時跑兩個 setup

若上一輪 setup 還有：

```text
ok-TBH.exe
python.exe
pythonw.exe
pip
```

下一輪可能因為 working directory 還被占用而出現：

```text
os error 32
```

檢查：

```powershell
Get-CimInstance Win32_Process |
Where-Object {
    $_.Name -match 'ok-TBH|python|pythonw' -or
    $_.ExecutablePath -like '*ok-TBH*' -or
    $_.CommandLine -like '*ok-TBH*'
} |
Select-Object ProcessId,Name,ExecutablePath,CommandLine |
Format-List
```

確認沒有上一輪 setup 後再重跑。

---

# 18. TBH 可完整重現的本地 Packaging SOP（2026-09-20）

這一節作為之後最優先使用的 TBH 本地打包流程。

## 18.1 Step 0：前提

以下狀態已確認：

```text
D:\ok-TBH-release-src
= 正式 release source

D:\pyappify-temp\TBH-release2
= TBH 專用 temp/cache

D:\pyappify-action-local\dist\index.js
= 本機 patched PyAppify action
```

並且 Rust build 若已成功：

```text
D:\pyappify-temp\TBH-release2\p\src-tauri\target\release\ok-TBH.exe
```

存在時，不要刪 temp。

---

## 18.2 Step 1：確認 release source

```powershell
cd D:\ok-TBH-release-src

git status --short
Get-Content .\pyappify.yml
```

正式 `pyappify.yml` 的 update repo 保持：

```yaml
git_url: "https://github.com/GammaHH/ok-TBH-update.git"
```

不要為了本機 workaround 永久改成 SSH。

---

## 18.3 Step 2：確認 Rust exe 已存在

```powershell
Test-Path "D:\pyappify-temp\TBH-release2\p\src-tauri\target\release\ok-TBH.exe"
```

若回：

```text
True
```

而且前一輪已有：

```text
IncrementalBuildExitCode = 0
```

就不要清 Cargo target。

---

## 18.4 Step 3：準備 SSH（如果本機 action 需要 SSH workaround）

```powershell
Start-Service ssh-agent
ssh-add "$env:USERPROFILE\.ssh\id_ed25519"

$env:GIT_SSH_COMMAND = "C:/Windows/System32/OpenSSH/ssh.exe"
$env:GIT_SSH_VARIANT = "ssh"

ssh -T git@github.com

& "C:\\Program Files\\Git\\cmd\\git.exe" `
    ls-remote git@github.com:GammaHH/ok-TBH-update.git
```

**注意：`ssh -T` 成功還不夠。** Packaging 真正使用的是 Git for Windows 的 `git.exe`，因此一定要連最後的 `git.exe ls-remote` 都成功列出 `HEAD`、`refs/heads/main`、tags，才算 packaging-ready。若 `ssh -T` 成功但 `git.exe ls-remote` 仍要求 passphrase 或出現 `Permission denied (publickey)`，表示 Git 使用的 SSH 實作仍未固定到 Windows OpenSSH。

---

## 18.5 Step 4：若 Global mirror 曾失敗，只刪 mirror

```powershell
Remove-Item -Recurse -Force `
    "D:\pyappify-temp\TBH-release2\p\profile-repo-mirrors\ok-TBH-Global.git" `
    -ErrorAction SilentlyContinue
```

不要刪：

```text
D:\pyappify-temp\TBH-release2
```

整棵目錄。

---

## 18.6 Step 5：完整 packaging command

在 **系統管理員 PowerShell**：

```powershell
$runRoot = "D:\pyappify-temp\TBH-release2"

$env:RUNNER_TEMP = $runRoot
$env:GITHUB_OUTPUT = Join-Path $runRoot "github_output.txt"
$env:GITHUB_ENV    = Join-Path $runRoot "github_env.txt"
$env:GITHUB_PATH   = Join-Path $runRoot "github_path.txt"

$env:INPUT_VERSION = ""
$env:INPUT_USE_RELEASE = ""
$env:INPUT_BUILD_EXE_ONLY = "false"

$env:GIT_SSH_COMMAND = "C:/Windows/System32/OpenSSH/ssh.exe"
$env:GIT_SSH_VARIANT = "ssh"

$vswhere = "${env:ProgramFiles(x86)}\Microsoft Visual Studio\Installer\vswhere.exe"

$vsPath = & $vswhere `
    -latest `
    -products * `
    -requires Microsoft.VisualStudio.Component.VC.Tools.x86.x64 `
    -property installationPath

cmd /c "`"$vsPath\Common7\Tools\VsDevCmd.bat`" -arch=x64 && cd /d D:\ok-TBH-release-src && node D:\pyappify-action-local\dist\index.js"
```

重點：

```text
RUNNER_TEMP
= D:\pyappify-temp\TBH-release2

真正執行 action 的 working source
= D:\ok-TBH-release-src
```

不要 `cd` 到 `TBH-release2` 當 source。

---

## 18.7 Step 6：Packaging 成功判據

最終應確認：

```text
D:\ok-TBH-release-src\pyappify_dist\
```

至少有：

```text
ok-TBH-win32.zip
ok-TBH-win32-online-setup.exe
ok-TBH-win32-Global-setup.exe
win32_sha256.txt
```

檢查：

```powershell
Get-ChildItem D:\ok-TBH-release-src\pyappify_dist -File |
Select-Object Name,
    @{Name="SizeMB";Expression={[math]::Round($_.Length / 1MB, 2)}},
    LastWriteTime
```

四個檔都存在，才把這輪完整 packaging 判為成功。

---

## 18.8 Step 7：若失敗，依層級判斷，不要全部重來

```text
A. target\release\ok-TBH.exe 不存在
   → Rust / Tauri build 問題

B. exe 存在，但 zip / online installer 沒出
   → packaging / NSIS/action 問題

C. zip / online installer 已有，但 Global setup 失敗
   → profile setup / repo / SSH / HTTPS / process 問題

D. Global setup 成功但 Global installer 沒出
   → offline installer / final packaging 問題
```

處理原則：

```text
Rust 已成功
→ 不要因 packaging 失敗就刪 Cargo cache

Global setup 失敗
→ 先看 SSH / HTTPS / mirror / 殘留 process

os error 32
→ 先找上一輪 ok-TBH/python/pip process
```

---

## 18.9 Step 8：必要時單獨驗證 Global setup

不要直接執行 GUI exe 後看 prompt 是否返回，因為 PowerShell 可能不等待。

使用：

```powershell
$out = "D:\ok-TBH-release-src\setup-out.txt"
$err = "D:\ok-TBH-release-src\setup-err.txt"

Remove-Item $out,$err -ErrorAction SilentlyContinue

$p = Start-Process `
    -FilePath "D:\ok-TBH-release-src\pyappify_dist\ok-TBH\ok-TBH.exe" `
    -ArgumentList "-c","setup","-p","Global" `
    -WorkingDirectory "D:\ok-TBH-release-src\pyappify_dist\ok-TBH" `
    -RedirectStandardOutput $out `
    -RedirectStandardError $err `
    -Wait `
    -PassThru

"ExitCode = $($p.ExitCode)"
Get-Content $out -ErrorAction SilentlyContinue
Get-Content $err -ErrorAction SilentlyContinue
```

成功判據：

```text
ExitCode = 0
Setup successful
```

---

## 18.10 Step 9：公開版仍要驗證 HTTPS / clean install

本機 SSH workaround 只用於開發機 packaging。

真正發布給一般使用者時，仍要用乾淨 Windows / Windows Sandbox 測：

```text
ok-TBH-win32-online-setup.exe
```

測試環境不要提供：

```text
開發者 SSH key
GitHub CLI login
既有 repo
開發 Python 環境
```

這才能確認公開 HTTPS 路徑真的可用。

---

## 18.11 最短版決策樹

```text
先看 ok-TBH.exe
│
├─ 不存在
│   └─ build Rust/Tauri
│
└─ 存在
    │
    ├─ IncrementalBuildExitCode = 0
    │   └─ Rust 結束，不再碰 Rust
    │
    └─ 跑 packaging
        │
        ├─ HTTPS 401
        │   └─ 本機 SSH workaround + 檢查 mirror
        │
        ├─ os error 32
        │   └─ 清殘留 setup/python/pip process
        │
        └─ 四個 artifact 都有
            └─ packaging 成功
```

---

## 18.12 一句話版

```text
Rust 成功後就保留 TBH-release2；
packaging 失敗只修 packaging，
本機用 SSH workaround，正式設定維持 HTTPS，
直到 pyappify_dist 四個產物全部出現才算完成。
```


---

## 18.13 2026-09-20 SSH 判定修正版：`ssh -T` 成功 ≠ Packaging SSH 成功

本次再次失敗後確認了一個 Windows 特有陷阱：

```text
PowerShell 的 ssh.exe
≠
Git for Windows 內部實際呼叫的 SSH 路徑
```

曾出現：

```text
ssh-add -l
→ 已載入 GammaHH GitHub ED25519 key

ssh -T git@github.com
→ 成功

PyAppify 中 git fetch
→ Permission denied (publickey)
```

原因是 packaging 使用：

```text
C:\Program Files\Git\cmd\git.exe
```

如果沒有明確指定，Git for Windows 可能使用與 PowerShell 不同的 SSH 實作或 agent 路徑。

因此今後在**同一個系統管理員 PowerShell**中固定：

```powershell
Start-Service ssh-agent

ssh-add "$env:USERPROFILE\.ssh\id_ed25519"

$env:GIT_SSH_COMMAND = "C:/Windows/System32/OpenSSH/ssh.exe"
$env:GIT_SSH_VARIANT = "ssh"
```

然後一定要做兩層驗證：

```powershell
ssh -T git@github.com

& "C:\Program Files\Git\cmd\git.exe" `
    ls-remote git@github.com:GammaHH/ok-TBH-update.git
```

只有第二個命令能正常列出：

```text
HEAD
refs/heads/main
refs/tags/...
```

才算真正可以跑 PyAppify packaging。

### 正確判斷

```text
ssh -T 成功
但 git.exe ls-remote 失敗
→ 還不能 packaging

ssh -T 成功
而且 git.exe ls-remote 成功
→ SSH packaging environment 正常
```

本次成功實測後，`git.exe ls-remote` 已能列出 `main` 與 `v0.0.1-alpha.1`、`v0.0.1-dev.1`、`v1.0.0` 等 tags。

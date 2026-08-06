---
updated: 2025-12-15 15:57:15
created: 2025-12-08 18:40:47
---

### 1\. 抓取 KEY ELEMENT (關鍵要素)

* **核心議題：** 熱中暑 (Heatstroke) 引發的血小板功能障礙 (Platelet dysfunction)。
	* Hypotension, tachycardia, multiple organ dysfunction, and coagulopathy
	- 分為熱中暑組和健康組(對照)
* **關鍵發現：** 血小板功能變差**不是**因為血小板「死掉」了，而是因為血漿中的**纖維蛋白原 (Fibrinogen) 被大量消耗**導致不足 。
	* Notably, fibrinogen sup- plementation markedly *augmented* the aggregation responses of platelets in the heatstroke group.
	* **介入手段：** 補充纖維蛋白原 (Fibrinogen supplementation) 直接介入
	* 過度的凝集反應
* 早期補充纖維蛋白原應該是治療嚴重熱中暑併發凝血障礙的潛在策略

### 2\. Abstract (摘要解析)

* 背景 (Introduction): 熱中暑中的 DIC 是致命併發症
* 血小板會被消耗，但具體功能障礙的機制（特別是與 Fibrinogen 的關係）尚不清楚 。
* **結果 (Results):**
	* 熱中暑大鼠出現低血壓、器官損傷和凝血異常（Fibrinogen ↓, 血小板計數 ↓） 。
	* **關鍵點：** 血小板的存活率（Viability）與健康組無異，但在功能上（凝集、黏附等）顯著下降
    * 好像與 Fibrinogen 存在與否*有關連性*
* 只要補充 fibrinogen，血小板的聚集功能就被拉上來，而且拉得很明顯


### 3. 問題解決 (Problem Solved) vs 未解問題 (Unsolved)

##### 已解決的問題 (Solved)

* **釐清了「血小板為何沒反應」的機制：** 過去可能懷疑高熱直接熱損傷了血小板導致其壞死。但本研究證實，熱中暑時血小板**是活著的** (Viability 正常)，其功能障礙主要是因為「缺乏燃料」（低 Fibrinogen），導致 Integrin $\alpha_{IIb}\beta_3$ 訊號路徑無法有效運作 。
* **驗證了特定療法的有效性：** 證實單純補充 Fibrinogen 就能在體外實驗中恢復血小板功能，不需要輸入整體的血小板 。
The interaction between fibrinogen and platelets is vital to both the formation and the stability of blood clots, and therefore, it plays a critical role in the body's ability to halt bleeding and initiate healing following vascular injuries
- fibrinogen and platelets 是共同幫助穩定血栓的角色
##### 未解問題/潛在變數 (Unsolved / Future Work)

* 一氧化氮 (NO)： 熱中暑時體內 NO 濃度也會升高，NO 本身也會抑制血小板。本研究主要證實 Fibrinogen 的效果，但未完全排除 NO 的協同抑制作用，這部分需要更多證據。
* 其他血漿物質： 研究發現補充 Fibrinogen 只能「部分」或「顯著」改善，暗示可能還有其他血漿抑制物質存在 



### 4\. 材料方法 ⇔ 結果(圖) 對應

> 熱中暑模型 2-1

Wistar rats 10w old
置入導管，左側頸動脈、右側頸靜脈
要中暑前一小時先採血

> 血流動力學 2-2

- ressure transducer (P23ID
- 肌肉受傷因子
	- CPK、LDH、ALT、CRE、BUN

> 凝血數值評估 2-3

- automatic cell counter (Sys- mex KX-21 N Hematology Analyzer  → 血小板記數
- Sysmex CA-500 → 凝集分析儀
	1. PT (凝血酶原時間)：外源性途徑 + 共通途徑 凝血速度
		- 血漿加上 組織因子 + 鈣離子，看要幾秒鐘會形成凝塊
		- 變長為凝血功能異常
	2. INR (國際標準化比值)
		- 組織因子試劑不一樣，測出來的 PT 秒數會有差，所以直接比秒數不準
		- 視為 PT 延長的「標準化指標」

> 樣品準備 2-4

- **從心臟採血** (和學姊採的一樣，為何)
- PRP 以離心製成，以 PPP 稀釋
	 (i) control, (ii) heatstroke, and (iii) heatstroke + fibrinogen
- 加入 apyrase(水解 ATP 和 ADP) 和 prostaglandin I2(提升胞內 cAMP，強效抑制凝集) 防止因為離心剪力而被活化

> 光學偵測血小板凝集 2-5

- 多管道光學偵測儀
- 使用在 595 nm 下的吸光度來判斷凝集程度

> 光穿透聚集程度 2-7

- 添加檸檬酸鹽螯合鈣離子、不用 EDTA 因為它太強
- Zombie Dye 一種胺基反應染劑，活細胞進不去，所以訊號弱 (就像是甲基藍染色一樣，活細胞進不去)
	- Zombie Negative (下半部): **活細胞** (Live)。
	- Zombie Positive (上半部): **死細胞** (Dead)
- 分為控制組、中暑組、以及高溫煮過的血小板 (*正對照*)
- 為啥以 10$^{-3}$ 作為邊界 → 區分陰性（活細胞）與陽性（死細胞）的水平線，通常會落在螢光強度 $10^3$ 附近
- 圖片解析：
	- X 軸 (橫軸)：CD61-PE
		→ 成份確認
	- Y 軸 (縱軸)：Zombie Dye (Alexa Fluor 488-A)
		→ 染劑訊號

> 血栓反應 2-8

- 加入 5 μL 紅血球（目的是為了讓凝塊顯色）
- 加入 Thrombin (凝血酶) 作為啟動劑
- 使用錄影紀錄 血塊體積縮小到初始體積的 50% 為止，類似 EC50/IC50 的概念
→ **為了評估血小板功能**的實驗

> 其他血小板相關功能 2-9

- 評估血小板在血管受損部位表面（例如纖維蛋白原表面）的表現
- 成像板預先塗上纖維蛋白原
- 標準化 PRP 加入塗層表面孵育，以移除未黏附的血小板
- **對黏附和擴展的血小板進行染色**，量化黏附的數量和擴展的程度 (*Alexa Fluor 488-conjugated phalloidin*)

> 使用 Zombie Green 進行染色評估血小板存活率 2-10

- 有一個煮熟的正相關組 → 確保儀器的基本功能正常

> 數據說明 2-11


> 圖片問題

1. 既然都以 INR 作為國際標準化標準，為何需要附上 PT
	- A、B PT/INR 均顯著上升
	- C 為何正常組的血小板也會下降
	- D fibrinogen 同時下降

| 圖片                                    | 推論及描述                                                                                                                                                                                                                                                                                                                                          |
| ------------------------------------- | ---------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ![[Pasted image 20251208200458.png]]1 | 就是比較不同組間的凝血相關數值<br>橫線表示標準差SEM<br>Normalized PRP 濃度設定在 $3 \times 10^8$ 是因為 40 萬是中暑小鼠的濃度                                                                                                                                                                                                                                                         |
| ![[Pasted image 20251208200507.png]]2 | A：Zombie Green dye 的部分(**存活率分析**)，通常是流式細胞儀的結果<br>B：血小板存活率比較<br>- 這邊是為了確認外在因子的影響比例，確認到底是因為熱而壞掉還是因為其他因素而壞掉                                                                                                                                                                                                                                       |
| ![[Pasted image 20251208200517.png]]3 | 熱中暑會顯著降低對 ADP 和 PAR-4 的反應 並且 在不同濃度提度下以觀察濃度依賴性的反應 (使用多個濃度是為了確立一個完整的**劑量-反應曲線**)<br>1. AC 圖為何要做一個全血和 PRP 之間的差異 → 確保全血在這環境下的聚集反應<br>2. 為何 PRP 組的 ADP 濃度梯度為 log → 為了畫一個完整的濃度－反應曲線，而全血只是要知道有沒有<br>***為何使用 LOG 而非較細的點*** (不清楚?)<br>使用五個點的原因為：不同強度的濃度梯度<br>連結成圓滑曲線的方式：<br>通常趨勢是 S 形曲線(EC50)<br>Hill Equation、4-Parameter Logistic Regression, 簡稱 4PL？ |
| ![[Pasted image 20251208200527.png]]4 | 用高通量的方法**測 PRP**，凝集功能顯著回升。也就是說「自動化」與「大量平行處理」<br>圖 A 使用 $30 \mu M$<br>圖 B 使用 $100 \mu M$<br>因為大鼠在中暑上的血小板嚴重不足，所以使用數量多的 PRP 進行確認試驗 (補了 Fibrinogen 有效)<br>#和黑色的比                                                                                                                                                                                   |
| ![[Pasted image 20251208200632.png]]5 | Rescue Experiment<br>去除數量優勢，加了 Fibrinogen 仍有效<br><br>**LTA 測量血小板功能的黃金標準**<br><br>- B 挑選了ADP (30 μM)<br>- D 挑選 PAR-4 (100 μM)<br>*同圖4*                                                                                                                                                                                                          |
| ![[Pasted image 20251208200700.png]]6 | 血塊收縮程度，使用肉眼或相機觀察。看血塊隨時間 「縮小了多少」 以及 「擠出多少水」 **一半**<br>                                                                                                                                                                                                                                                                                          |
| ![[Pasted image 20251208200708.png]]7 | 進一步證實了 Fibrinogen 塗布表面對於染色血小板的觀察<br>Heatstroke： 即使地板上已經鋪滿了 Fibrinogen（表面有塗），但中暑大鼠的血小板還是黏不住也攤不平<br>+Fibrinogen： 額外補充 Fibrinogen 後，血小板就能成功黏附並延展了<br>BC 使用 ImageJ 進行計算?<br>B (黏附數量)<br>視野中血小板的總顆數 (Count)。這代表了血小板的黏附能力<br>C (延展數量)<br>只計算那些面積夠大（代表已攤平）的血小板數量                                                                                      |
| ![[Pasted image 20251208200717.png]]8 | 總機轉圖<br>補充 Fibrinogen 可能是治療熱中暑凝血功能障礙的有效策略<br>3-5、3-6、3-7                                                                                                                                                                                                                                                                                       |




### 5. 討論、結論 ⇔ 結果和材料方法的整理 (圖的強調法)




#### 3-1、3-2 → 動物模型驗證
##### 表1
> 血流動力學會因熱中暑改變 3-1

*熱中暑模型的確會造成全身性的多重器官衰竭*
1. + 心跳
2. [[CPK]], LDH, ALT, CRE, and BUN
- **和熱中暑的人類相同**

##### 圖1
> 血液中的東西因為熱中暑而被改變 3-2

*熱中暑模型的確會造成凝血功能障礙*
- 為何這類生理性指標需要顯著性差異?，如 PT/INR、platelet counts、plasma fibrinogen
	- 這些都是用來衡量血小板的功能
- 中暑大鼠有出血表現，包括流鼻血 (nosebleed)、血便 (bloody stool) 和迴腸出血 → *病情相當嚴重*
- 必須先證明「這隻大鼠真的得了嚴重的熱中暑」 且 病情跟人類很像
- 證明「壞掉」了，才有機會證明能「修好」

#### 凝集功能探討
##### 圖2
> 血小板不是因為外在因子而壞掉的 3-3
##### 圖3
> 熱中暑影響血小板凝集功能在全血、PRP、稀釋過的 PRP 中均顯著影響 3-4

- PRP (Platelet-Rich Plasma，富血小板血漿)
- Normalized PRP (標準化/定量後的 PRP)，將血小板濃度調成設定濃度的血漿
	→ 不以數量(濃度)看功能(凝集)
	- **證明為質而非量的問題**

> 以 ADP 和 PAR-4 添加並加上 Fibrinogen  進行 LTA 3-5

- ADP 和 PAR-4：啟動血小板
- Fibrinogen：連結材料
##### 圖6
> 說明 fibrinogen 在血塊收縮中的角色重要性，以目視證實 3-6

- Fibrinogen 結合受體後啟動 由外向內訊號 (Outside-In Signaling)
- 中暑大鼠血塊鬆散 (無法收縮)，補充 Fibrinogen 後恢復緊實 (成功收縮)
##### 圖7
> 進一步證明Fibrinogen 不只是「被抓住」、還提供「立足點」 3-7

- 結合受體後，透過 Outside-In Signaling 誘導細胞骨架重組
- *螢光顯微鏡觀察*，將 fibrinogen 塗在固定表面上
- 中暑大鼠血小板黏附力差、無法延展 (圓形)；補充 Fibrinogen 後，恢復抓地力與變形能力

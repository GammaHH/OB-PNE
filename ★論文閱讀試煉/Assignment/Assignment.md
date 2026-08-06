---
updated: 2026-02-25 16:46:46
created: 2026-02-24 11:13:26
---
# 作業


- [ ] ★聽錄音
- [ ] **血小板凝集訊號和維持的機轉**
- [ ] 真菌 → *抑制還是活化*
- [ ] adenosine 在能量代謝方面的關聯性
	1. [ ] 降低能量消耗
	2. [ ] Adenosine-R 的相關實驗、cAMP 找關聯性
	3. [ ] 為啥血小板不能保存
- [ ] P2Y 那一篇的 **REFRAME**





# LA 的相關資訊
## Effect of a-Lipoic Acid on Platelet Reactivity in Type 1 Diabetic Patients
2012
- 調查主因：因為 Type 1 diabetes 和些小板活動有關聯，所以測試 ALA (a-lipoic acid) 在這些病人身上的效果（?
1. N = 51、5 w (600mg)

### 測量
1. PFA-100 method + CD41 and CD62 表現
2. CRP
3. 8-iso-prostaglandin F2a serum levels (?)

### 結果
closure time was longer (P = 0.006) and CD62P platelet expression was lower, both before (P = 0.002) and after (P = 0.009) ADP stimulation in the ALA group compared with the placebo group. 

- ALA 可以降低血小板活性 (ex vivo) 
	- 但對於 CRP 沒有顯著影響 (推測 not related to a reduction of inflammation)
	- 但研究最近報告 ALA 可能會直接抑制血小板功能，機轉是透過 **抑制 COX-1**
- 獨立的抗氧化以及抗發炎活性
- 兩組無顯著年齡、性別分布差異
- CRP、8-iso-PGF2α (發炎標記) **均無差異**
- 有a significant difference in CD41 changes
	吃 ALA 的那組，CD41 在沒刺激和 ADP 刺激後都變少了；
	安慰劑組則沒什麼變化 (CD41)，所以兩組拉出統計上的差異
- CD62P 表現都比安慰劑組低

### 相關資訊
- ALA 是 cofactor in multienzyme complex
	1. pyruvate dehydrogenase
	2. branched-chain ketoacid dehydrogenase
- 用於治療 糖尿病周邊神經病變

## Antiplatelet Activity of r-Lipoic Acid
2010
- 為了investigate the mechanisms of the antiplatelet activity of ALA
- ALA 已知可以 **significantly** inhibited
	1. **collagen**-induced platelet aggregation 
	2. [[thromboxane B2]] (TXB2) formation (抗發炎)
	3. $Ca^{2+}$ mobilization (鈣濃度提升)
	4. protein kinase CR (PKCR) activation
	5.  **increased** cyclic AMP formation in rabbit washed platelets 但可被 2'5'-ddAdo 反轉 (adenylate cyclase inhibitor)
	6. ROS、COX-1 抑制
		- 推測與 *subsequent inhibition of TXA2, $Ca^{2+}$ mobilization, and PKC$\alpha$-mediated pathways* 相關

### 測量方法
- 兔子耳緣靜脈做 platelet-rich plasma (PRP) → washed platelets：*3×10^8 platelets/mL*
- 37 °C、攪拌 1000 rpm 下使用 **[[量化-turbidimetric aggregometer|LTA]]** 測量 (濁度式血小板聚集儀)
- 先以 ALA（200–800 μM）預孵育 3 min，再加入 **collagen 10 μg/mL** 或 **arachidonic acid (AA) 100 μM** 誘發聚集，記錄 6 min 內最大聚集百分比。 
- ROS
	1. H₂O₂：DCFH-DA 染色後，以 AA 刺激
	2. O₂⁻：AA + NBT 反應，以 560 nm 吸光度反映超氧陰離子產生
-  DPH 螢光探針 → *膜流動性*

- ==機轉驗證== 以 2',5'-dideoxyadenosine (2',5'-ddAdo) 抑制 adenylate cyclase 觀察 cAMP 依賴性
### 結果
- ALA 對 collagen 與 AA 誘發之聚集呈 dose-dependent inhibition，最高濃度 ==800 μM 抑制幅度最明顯== (非細胞毒性)
- 單獨即可顯著提升血小板內 **cAMP 濃度**，且被 2',5'-ddAdo 明顯反轉
- cGMP 不受影響 → 主要走 cAMP 路徑，間接壓低 PKCα(對 PDBu 誘發無影響，不直接抑制 PKC)
	- 先 **提升血小板內 cAMP** → 抑制 AA 釋放與 TXA₂ 生成、減弱 Ca²⁺ 動員與 DAG 生成 → 進一步抑制 **PKCα 相關路徑**
- 降低 TXB2 生成與 COX 路徑活性
- 2',5'-ddAdo 時，只會部分逆轉「collagen → TXB2」
	1. AA 誘發的 TXB2 抑制不受影響
	2. 直接抑制 COX-1
- 減少 intracellular stores 的 Ca²⁺ 釋放，且效應是 cAMP-dependent
- 減少 ROS、改變膜流動性

### 相關資訊
- ==使用的 ALA 濃度過高，好沒用==
- 先前研究顯示 ALA 在 T lymphocytes / NK cells 中也會提升 cAMP，推測在血小板中也可能有類似上游受體參與
- 可能對 platelet hyperaggregation-based diseases（如動脈粥樣硬化性血栓） 有保護作用

### 圖片解釋

| ![[Pasted image 20260224152633.png]] | Tyrode’s solution 的吸光度設成 100% aggregation，platelet suspension 設成 0% aggregation<br>**劑量和聚集量在不同活化劑下呈現線性關係**                                                                                                                                                  |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| ![[Pasted image 20260224152625.png]] | - 沒有寫到 Inhibition (%) 計算式<br>`#`表同組相比差異顯著性(與`*`相同)<br>`*`P <0.05、`**`0.01、`***`0.001                                                                                                                                                                        |
| ![[Pasted image 20260224152702.png]] | Aspirin 200 μM<br>直接泡 COX-1 enzyme 10 min，再加入 AA 0.01<br>量測 PGE2 的量對比 control 計算%<br>****<br>洗滌血小板在 37 °C 下與 ALA 預孵育 3 分鐘，接著加入 PGH₂（5 μM）誘發 TXB₂ 生成，之後量測 TXB₂ 的產生量                                                                                          |
| ![[Pasted image 20260224152715.png]] | Y軸是 count 流式中該強度的細胞數量<br>X軸是該螢光強度的大小(以 log 呈現)<br>*未提及Fluorescence intensity* 應該是以每個 sample 的 Fluo-4 平均亮度計算之 (我想應該是類似積分的效果)<br>**看 Fluo-4 的峰有沒有後退**<br><br>collagen 讓 Ca²⁺ 大幅上升；ALA 以劑量依賴壓低 Ca²⁺ ，而這個抑制效果被 2′,5′-ddAdo 顯著反轉，證明「ALA 抑制 Ca²⁺」主要是透過提升 cAMP 來達成 |
| ![[Pasted image 20260224152724.png]] | 關於 ALA 抗發炎的關聯<br>DCFH-DA 作為 label [[量化-ROS\|DCF]]<br>OD = optical density，560 nm<br><br>不被 2'5' -ddAdo 反轉<br>→<br>ALA 的抗氧化效果主要不是靠 cAMP，而是它本身的還原能力 / 抗氧化特性                                                                                                   |
| ![[Pasted image 20260224152741.png]] | 使用SDS-PAGE + Western blot 去看 PKCα 的磷酸化<br>β-actin 作為內部對照<br><br>**PDBu 可以直接活化 PKC** 作為對照                                                                                                                                                                    |
| ![[Pasted image 20260224152906.png]] | DPH 螢光光譜 → 膜流動性」的對應關係<br>X 軸：Wavelength (nm)＝螢光發射波長<br><br>Y 軸：Fluorescence intensity＝在那個波長的螢光強度<br><br>ALA ↑ → DPH 螢光↓ → 解讀成 膜流動性上升                                                                                                                        |


## Inhibitory Effect of  $\alpha$-Lipoic Acid on Platelet Aggregation Is Mediated by PPARs
2011
- ALA 已知能抑制血小板且在其他細胞可活化 PPARα/γ，而血小板的 PPAR 活化本身具有抗血小板效果；但 ALA 的抗血小板作用是否透過 PPARα/γ 仍未明，因此**本研究要檢驗 PPAR 介導性**
- *國防醫學院做的東西*

### 測量方法
- 兔子採血後製備 washed platelets （3.0×10^8 platelets/mL）
- 藥物/溶媒**預孵育 3 min，再加 AA 100 μM 反應 6 min**
- ELISA kit 做 PPAR
- [[方法-量測cAMP、cGMP|cAMP 測定]]，差不多
- [[量化-COX酵素]]
- 免疫沉澱（IP）：用 protein A 磁珠 + PPARR 或 PPARγ 抗體過夜，檢測 IP 產物中的 PKCR、phospho-PKCR、COX-1 等（WB）
### 結果

- ALA 會活化血小板 PPARα/γ：400–800 μM 讓 PPARR、PPARγ 的 OD450 顯著上升
- ALA 抑制 AA 誘發的血小板聚集，且依賴 PPARα/γ：加入 GW6471 或 GW9662 會明顯削弱 ALA 的抗聚集效果
- cAMP 上升、Ca²⁺ 動員下降：ALA 會提高 cAMP，而這個上升在加入 PPARα/γ 的拮抗劑後明顯被消掉
- ALA 抑制 AA 誘發的 Ca²⁺ 動員也同樣會被 GW6471 (PPARα antagonist ) / GW9662 (PPARγ antagonist) 逆轉
- ALA 增強 PPARR/γ 與 COX-1 的交互作用；在 COX-1 活性測試中，ALA 會降低 PGE2（COX-1 活性下降），而 GW6471 / GW9662 會逆轉這個抑制
- ALA 會**阻止活化血小板把 PPARα/γ「釋放到細胞外」**：AA 活化 1–10 min 會讓細胞內 PPARα/γ 下降、supernatant 上升；ALA 可明顯阻斷這個釋放，使 PPARα/γ 留在細胞質（作者推論因此更有機會去結合 PKCR、COX-1）

### 相關資訊
- 主要透過 PPARα/γ 依賴的非基因體路徑，串起 PKCR 抑制、COX-1 抑制、cAMP 上升、Ca²⁺ 動員下降，最後讓聚集反應變弱
- 提到 **ALA 在體外需要 200–800 μM 才看得到作用**？
- PPAR 拮抗劑無法把 ALA 的抗血小板作用完全「救回來」，代表**可能還有 PPAR-independent 機制參與**
### 圖片解釋
- 抑制率以「AA 單獨誘發聚集＝100%」作基準

| ![[Pasted image 20260225103910.png]] | OD450 表示 PPAR 活性；400、800 μM ALA 讓 PPARα 與 PPARγ 活性明顯上升                                          |
| ------------------------------------ | ----------------------------------------------------------------------------------------------- |
| ![[Pasted image 20260225103955.png]] | 用來判斷是哪個 PPAR 亞型在負責<br>- 抑制率以「AA 單獨誘發聚集＝100%」作基準<br>ALA 200–800 μM 產生抑制<br><br>**抑制數據來源為 LTA**   |
| ![[Pasted image 20260225104318.png]] | ALA（400、800 μM）使 cAMP 上升；加 PPAR 拮抗劑後，cAMP 上升被壓回（支持「PPAR 參與 cAMP 上升」）                            |
| ![[Pasted image 20260225104756.png]] | Fluo-4 的 flow cytometry；AA 讓螢光（Ca²⁺）變高，ALA 讓它下降；再加 GW6471 /文中標成 GW6992/GW9662 會**把下降效果逆轉**      |
| ![[Pasted image 20260225104846.png]] | 先 IP（PPARα 或 PPARγ），再 WB 檢測總 PKCR 與 phospho-PKCR；ALA 讓 PPAR 與 PKCR 拉得更緊，且 phospho-PKCR 變少（活性下降） |
| ![[Pasted image 20260225104932.png]] | ALA（800 μM）± GW6471 / G<br>W9662，觀察 phospho-PKCR 隨時間變化；β-actin 作 loading control                |
| ![[Pasted image 20260225104944.png]] | 上半部 IP/WB 顯示 ALA 增強 PPARα/γ 與 COX-1 結合；下半部用 PGE2 代表 COX-1 活性，ALA 會抑制，且可被 GW6471 / GW9662 逆轉     |
| ![[Pasted image 20260225105023.png]] | AA 會把 PPARα/γ 從 cell lysate 釋放到 supernatant；ALA 可阻斷釋放，使 PPAR 留在細胞內                              |



## R-lipoic acid overdosing affects platelet life span via ROS mediated autophagy
- 2018，當 ALA 劑量過高時，反而會透過產生活性氧（ROS）誘導血小板自噬，進而縮短血小板壽命並導致數量減少
### 測量方法
- 低劑量（20 mg/kg/d）與高劑量（80 mg/kg/d）的 ALA，連續 7 天
- NHS-biotin 在體內標記小鼠血小板，計算半衰期
- 分離出的血小板載入螢光探針 $H_2DCFDA$，利用流式細胞儀檢測其氧化後的[[量化-ROS|DCF]] 螢光強度
- Western blotting 檢測 自噬相關蛋白(LC3-II, ATG5, ATG7, Beclin1)、凋亡相關蛋白
	- 使用 qRT-PCR 檢測相關 mRNA 的表達量
- 路徑驗證：使用 3-MA（class III PtdIns3K 抑制劑）或 CQ（溶酶體抑制劑）來驗證自噬路徑的必要性
### 結果

### 相關資訊
- ALA 通常被視為抗氧化劑，但在高劑量下可能展現出「促氧化」（Pro-oxidant）的特性
- 誘導的自噬是由 class III PtdIns3K(PI3K) 活性、mTOR 抑制以及 AKT 與 MAPK/ERK 路徑所調節

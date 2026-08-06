---
created: 2026-04-30 12:26
updated: 2026-05-10 15:41
---
observational studies 包括 Cohort study、Case-control study、標準化的計量單位Cross-sectional study、Ecologic study 等
****
### 兩大研究類型

##### 實驗性研究 (Experimental Studies)
- RCTs
##### 觀察性研究 (Observational Studies)
- 提供相對關聯性在 暴露 (exposure) 和結果 (outcome) 之間
- 在介入性試驗不符合倫理時
- 缺乏隨機化 → **必須要有批判性評讀**
##### 評估品質的 9 個核心 (重要)

1. 研究設計是否適當 (study design appropriate)
2. 入選／排除標準是否合適 (inclusion and exclusion criteria appropriate)
3. 研究場域是否與臨床實務場域相似 (study setting similar to practice setting)
4. 結果衡量指標是否適當 (outcome measures appropriate)
5. 是否使用適當的統計檢定 (appropriate statistical tests used)
6. 是否控制混雜因素 (confounders controlled for)
7. 資料中的偏差來源是否被降到最低 (sources of bias in data minimized)
8. 研究結果與結論是否適當 (results and conclusions appropriate)
9. 對臨床實務有什麼意義 (meaning to clinical practice)

###### 案例分析 (例子練習，看問題方向)

- 針對 69.8 萬名丹麥女性的隊列研究
	- 荷爾蒙療法 (HT) 與心肌梗塞 (MI) 的關係
1. 研究設計是否適當
	- A：適當。這篇研究使用 cohort study，因為研究者是依照「暴露因子」來選取或分類參與者，也就是是否接受 hormone replacement therapy，而不是依照研究結果來選人
	- *study base 是誰？* (**需要清楚的知道族群來源**)
	- 從 CRS 系統中找出：1995 年 1 月 1 日時已滿 51 歲，或在 1995 年 1 月 1 日至 2001 年 12 月 31 日期間滿 51 歲的丹麥女性
	- *為什麼使用 51 歲作為納入年齡？* (**需要知道為何選擇該年齡**)
	- 51 歲是丹麥女性的平均停經年齡，所以用 51 歲作為切點，讓研究族群比較接近 postmenopausal women。
2. 入選／排除標準是否合適
	- **納入** 51–70 歲女性，並**排除**過去有心血管疾病或惡性腫瘤／荷爾蒙敏感性癌症的女性，**減少原本疾病對結果造成干擾**
	- *排除了哪些人？*
	1. 過去有心血管疾病的女性
	2. 過去有惡性腫瘤或荷爾蒙敏感性癌症的女性
	3. 只有一天觀察時間的女性
	- *總觀察時間是多少？*
	- 為 2,987,068 person-years
3. 研究場域是否與臨床實務場域相似
	- **部分相似** → 若要套用到其他國家，例如美國或台灣，仍要考慮藥品種類、醫療制度與族群差異
	- *如何確認心肌梗塞事件？*
	- 透過 National Registers 找出心肌梗塞事件。
	- *發現哪些細部差異？*
	- 不同年齡、使用時間、regimen 和給藥途徑可能會影響風險。
4. 結果衡量指標是否適當
	- 心肌梗塞是一個相對客觀、明確的臨床結果
	- *研究的 end point 是什麼？*
	- 在追蹤期間內第一次出現心肌梗塞事件
	- *如何定義心肌梗塞？*
	- ICD-10 code DI21–22 (透過診斷編碼來確認 MI)
	- *哪些資料來源確認？*
	1. NPR，National Patient Register，國家病人登錄資料庫
	2. cause of death registry，死因登錄資料庫，由死亡證明提供資訊
5. 是否使用適當的統計檢定
	- 使用 Poisson regression analysis，是適當的統計方法 (**事件數／人年** 適合)
	- *分析時考慮了哪些變項？*
	- 依照不同的 exposure axis、age band，以及 confounders 的組合來分析
	- *有檢查交互作用嗎？* (因素之間的交互作用)
	- *為什麼 interaction testing 的 p value 降到 0.01？*
	- 因為研究中**做了很多次**交互作用檢定
6. 是否控制混雜因素
	- 有，變項包括：年齡、教育程度、手術史、地理區域，以及共病狀態
	- **混雜因素是指會同時影響暴露與結果的因素**
	- *控制了哪些共病？*
	- (列出共病)
	- *如何判斷？*
	- 開立至少 100 個 DDD，defined daily doses
	- *有做敏感度分析嗎？*
	- **用來評估不同變項設定是否會影響研究結果**
7. 資料中的偏差來源是否被降到最低
	- 根據**資料品質**可以大致上降低
	- *這篇研究可以降低哪些 bias？*
	- recall bias，回憶偏差 → 因為根據處方資料判斷
	- selection bias，選擇偏差 → 使用全國性資料庫，較無地區上的偏差
	- data collection bias，資料收集偏差 → 資料本來就存在於國家登錄與處方系統中，不是研究者後來依主觀方式重新收集
	- *還可能存在什麼 bias？*
	- 可能仍有 misclassification bias，分類錯誤偏差 (**受試者的暴露狀態或疾病結果被分錯類**)
	- 1995 年資料庫變更可能造成 misclassification bias
	- ==只納入健康女性，也可能是一種 bias== (和真實族群狀態不相同)
8. 研究結果與結論是否適當
	- 結果與結論大致適當，且和 **RCT** 中的估計值相近
	- 使用的是 data suggest，意思是「資料顯示／資料暗示」，語氣比「證明」保守，符合觀察性研究的限制 (**只是小細節**)
9. 對臨床實務有什麼意義
	- 不同 hormone therapy 類型與不同給藥途徑，可能會影響心肌梗塞風險
	- *可以直接說 HRT 會或不會造成 MI 嗎？*
	- 觀察性研究，==只能支持==「HRT 類型與給藥途徑可能和 MI 風險有關」，==不能完全證明因果關係==

### 設計與方法評讀
- 前瞻性研究 (Prospective) 從**開始追蹤至事件發生**
- 回溯性研究 (Retrospective) 則暴露與結果**皆已發生**

> 當判斷 研究適合用 observational study，必須檢查它的 methodology，研究方法

- 有沒有真的適合回答研究假設？
1. 判斷研究方法是否適合
2. 研究者是否有能力找到**足夠多**的病人或暴露族群
3. **是前瞻性還是回溯性**

###### 假設
- 假設有沒有道理？
> 1. 生物學合理性

- 這個假設在生理、病理或藥理機轉上要說得通
	例如作者如果想研究：
	HRT 是否會影響心肌梗塞風險
	- 那他要能說明 estrogen、progestin、血脂、凝血、血管功能之間可能有關係。不能只是憑空說：「我覺得 HRT 可能和 MI 有關。」

> 2. 時間框架合理性

- 暴露和結果之間的時間關係要合理 (**暴露和結果之間的時間關係要合理**)
- 時間長短要符合目前對藥物與疾病的理解

###### 參與者

1. **要有明確的納入與排除標準**
2. 病人人口學特徵
3. 診斷標準符合目前知識

###### 研究場域／研究背景

1. 估這個研究是在什麼環境下進行？
2. 照護程度隨*時間、地域*不同 (不同年代，診斷或治療方式會不同)
	- 如果時代、國家、醫療制度或標準照護不同，研究結果就要更小心外推

###### 評估時長 (重要)

- **是觀察性研究的重要變項**
	1. 時間太長，可能增加 confounding (**干擾因子變多**)
- **要批判性評估研究者設定的 time frame**
	- 會影響研究的 *internal validity，內部效度*
	- 且 要暴露夠久，才符合生物學假說 (符合前面的[[#假設|生物學合理性]])

###### 衡量數據指標

- 數據來源：**第一手數據（直接收集）或第二手數據（資料庫**，成本低但可能有漏項）

##### 結論評讀
###### 數據分析

- 需要有 勝算比 (OR)、相對風險 (RR) 與信賴區間 (CI)
- ==統計顯著性不等於臨床意義==

###### 結果呈現

- 應該包含足夠資料：**研究人數、事件數、暴露組與非暴露組差異、統計結果、信賴區間、p value、次族群分析**等
- 也可以幫助找出 potential biases
	1. 某些重要資料缺失很多，可能有 missing data bias。
	2. 某個 subgroup 樣本太少，但作者卻強調結果，可能有過度解讀問題。
	3. 兩組病人基礎特徵差很多，可能有 selection bias。
- **小心作者只強調 trends** → 不能直接當成確定結論，但可以幫助設計後續研究
- 不要誇大或不當外推結果 (幹話)

###### 混雜因素 (Confounders)

- **同時**與暴露及疾病相關的因子，會影響觀察到的關聯性 (B → A，且 B → C)
	⇔ Mediator 是「暴露造成結果的中間步驟」，在 causal pathway 裡面 (A → *B* → C，因果路徑的一部分)
	- 抽菸 → 肺癌 (年齡可能是 confounder)
	- DNA damage 為其 Mediator

> 影響

1. **高估** exposure 和 outcome 的關係，低估真正的關係 (被其他保護性因素蓋掉)
2. 有機會改變關聯方向

- 減小方式：
	1. 設計階段可用「**限制**」(Restriction) 或「**配對**」(Matching)
	2. 分析階段可用「**分層**」(Stratification) 或「**調整/多變量分析**」(Adjustment/Multivariable analysis)
		- 分層：分成年輕組、年長組，各自分析
		- 多變量：用統計模型同時控制多個混雜因素，例如年齡、教育程度、高血壓、糖尿病
	3. Restriction (收案時限制受試者條件)
	4. Matching 讓不同組別在某些混雜因素上盡量相似
		- 研究 HRT 和 MI，可以讓 HRT 使用者和非使用者*在年齡、共病、教育程度* (其它因素) 上配對，過度為 Overmatching


##### 其他評估因素
- 這些地方有遺漏或錯誤，代表有 **重大問題**
	- *沒有說明資金來源、沒有交代倫理審查、沒有清楚描述資料來源*
- 研究資金來源與支持單位是誰 → **有無利益衝突**
- 是否發表在經同儕審查的期刊
- 是否有 IRB approval 或 IRB exemption
- **發表偏差** → (研究真相：)大多數研究都沒看到效果，只是沒被發表出來
	- 文獻世界裡看到的研究，可能不是全部真相
	- 倖存者偏差

### 各類研究設計額外要考慮的因素

##### Cohort studies

- 測量時間點要適當：追蹤與測量間隔要合理，才能得到準確結果，也避免漏掉重要資料。
- 注意 lost to follow-up：如果很多受試者中途失聯，結果可能會偏掉，尤其是失聯者和留下來的人本身風險不同時
- 要小心 immortal person-time bias：如果研究設計讓某些人必須「存活到某個時間點」才會被歸類為暴露組，可能會讓暴露組看起來風險比較低，造成偏差。

##### Case-control studies

- control 必須能代表沒有發生 outcome 的來源族群，否則容易產生 selection bias。
- 可能耗時且花費高：雖然 case-control 常被認為比 cohort 快，但若要找合適 control、確認暴露資料，仍可能很花時間與成本。
- 容易受到 bias 影響：**例如 recall bias**，病人回想過去暴露時可能記錯；或 selection bias，控制組選擇不當。
- 設計**有不同變形**：例如 nested case-control study 和 case-cohort study，這些是在 cohort 裡面再抽出病例與對照，可提高效率，但設計與解讀要更小心

##### Cross-sectional studies

- 暴露與結果是同時收集 → **因果推論較弱**
- 注意 **sampling bias** → 問卷或調查工具可能只接觸到某些特定族群，沒有真正找到代表性的受試者
- 注意 **survivor bias**：研究只看到「還存在、還活著、還能被調查到」的人，可能漏掉已經死亡、病情嚴重或退出系統的人
- nonresponders 會造成偏差 → *結果偏向願意回答的人*
- silent majority → 研究結果只反映較積極、較有意見或較容易接觸到的人 (**會吵的孩子有糖吃**)
- 問卷工具有無驗證
- 作者*有沒有做 pilot test 或 face validity test* (先測試問卷是否看得懂、題目合理性)

### observational studies 常見 BIAS


- ==Confounding 有時可以用統計調整，但 bias 多半要靠研究設計先擋下來==
- Selection bias：選進研究的人不具代表性，導致結果偏差。
- Sampling bias：研究者因方便、成本或偏好選樣本，而不是選真正能代表母群體的人。
- Response bias：願意參加研究的人和不願意參加的人可能不同。
- Information bias：暴露或結果資料的收集方式不一致，導致資訊偏差。
- Recall bias：受試者回憶過去暴露或結果時記錯，尤其常見於問卷或 case-control study。
- Interviewer / observer bias：研究者在詢問、紀錄或解讀資料時受到主觀影響。
- Follow-up bias：失訪者和完成追蹤者不同，導致結果偏差。
- Misclassification bias：暴露、疾病或結果被分錯類，例如有病被記成沒病，或有用藥被記成沒用藥。
- Confounding：某個第三因素同時影響暴露與結果，使兩者看起來有關，但其實可能是混雜因素造成的。

###### 各研究設計常見 bias 對照

1. Ecologic bias → Ecologic study
	- 用「群體資料」推論「個人關係」時可能出錯
	- *EX 巧克力攝取總量和諾貝爾獎人數*
2. Follow-up bias → Prospective cohort
	- 如果失訪者和留下來的人特徵不同，結果就會偏
3. Immortal person-time bias → Prospective cohort
	- 如果某些人必須「活到某個時間點」才會**被歸類到暴露組**，那暴露組看起來可能會比較安全，因為他們已經先活過一段不可能死亡的時間
4. Misclassification bias → All observational designs
	- **所有觀察性研究都可能發生**
5. Recall bias → Case-control
	- 病例對照研究常見
6. Selection bias → Case-control
	- 如果 control 不能代表真正來源族群，就會造成 BIAS
7. Survivor bias → Cross-sectional
	- 因為只看某一時間點還存在的人，結果偏向「存活者」
8. Temporal bias → Cross-sectional、Case-control
	- 比較難確認時間順序

### 常見國際報告指南

- STROBE：觀察性研究報告的加強準則
	- 要求作者把研究背景、研究設計、研究對象、暴露、結果、混雜因素、統計方法、bias、限制等交代清楚
- RECORD：針對利用常規收集之健康數據（如行政資料、病歷、登記系統）進行的研究，是 STROBE 的延伸
	- 專門給使用 routinely collected health data 的研究。如 行政資料、電子病歷、監測資料、疾病登錄系統等
- RECORD-PE：專門針對藥物流行病學 (Pharmacoepidemiology) 的 RECORD 延伸準則
	- 應該和 RECORD、STROBE 一起使用

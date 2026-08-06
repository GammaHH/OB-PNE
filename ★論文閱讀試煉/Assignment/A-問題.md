---
updated: 2026-02-25 16:11:56
created: 2026-02-24 14:15:44
---
# 一些待解問題

- Outside-In 訊號，對於血小板是為了什麼?
	維持血栓最倚賴：P2Y12（抑制 cAMP、維持 integrin）＋ TXA₂ 放大＋ αIIbβ3 outside-in ＋ fibrin/thrombin
- 所以會上翹

# 根據目前觀察到的問題提出解決方案
關於 LA，我想要解決的問題是？
- 為何跑 LTA 的時候，圖形會上翹 
	- 沒有劑量越高，回彈越明顯的問題
	- 推論 VE 組沒有解聚現象的話，AA濃度應該是可以的
	- AA 濃度調高的時候，**LA將會沒有反應性**
	- **血小板凝集訊號和維持的機轉** [[血小板#細胞膜上受體]]


# 文獻回顧的部分
## Antiplatelet Activity of r-Lipoic Acid

- 先以 ALA（200–800 μM）預孵育 3 min，再加入 **collagen 10 μg/mL** 或 **arachidonic acid (AA) 100 μM** 誘發聚集，記錄 6 min 內最大聚集百分比
- 預孵育時間不同，差很多
- 15最保險

- 流式直方圖的辨識 (下面)

| ![[Pasted image 20260224152715.png]] | Y軸是 count 流式中該強度的細胞數量<br>X軸是該螢光強度的大小(以 log 呈現)<br>*未提及Fluorescence intensity* 應該是以每個 sample 的 Fluo-4 平均亮度計算之 (我想應該是類似積分的效果)<br>**看 Fluo-4 的峰有沒有後退**<br><br>collagen 讓 Ca²⁺ 大幅上升；ALA 以劑量依賴壓低 Ca²⁺ ，而這個抑制效果被 2′,5′-ddAdo 顯著反轉，證明「ALA 抑制 Ca²⁺」主要是透過提升 cAMP 來達成 |
| ------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |



[[凝集相關路徑.canvas]]

### 總整資訊

- 自身為抗氧化物質
- ALA 已知可以 **significantly** inhibited
	1. **collagen**-induced platelet aggregation 
	2. [[thromboxane B2]] (TXB2) formation (抗發炎)
	3. $Ca^{2+}$ mobilization (鈣濃度提升)
	4. protein kinase CR (PKCR) activation
	5.  **increased** cyclic AMP formation in rabbit washed platelets 但可被 2'5'-ddAdo 反轉 (adenylate cyclase inhibitor) → cAMP **屬於內源性新合成**
	6. ROS、COX-1 抑制
		- 推測與 *subsequent inhibition of TXA2, $Ca^{2+}$ mobilization, and PKC$\alpha$-mediated pathways* 相關

****
- 第一型糖尿病患者身上，ALA (600mg) 能顯著延長止血時間 (closure time)，並降低血小板表面活化標記 (CD62P, CD41) 的表現
	- 與 CRP 或 8-iso-PGF2α 等發炎/氧化指標無關
- in vitro 對 collagen 和 AA 誘發的血小板聚集有**劑量依賴性**的抑制效果
- 增加血小板膜的流動性，直接減少 ROS 的生成
*微觀機制*
非基因體途徑
- 血小板被 AA 活化時，原本會將細胞內的 PPARα/γ 釋放到細胞外
	- **被阻斷**
- 胞內的 PPARα/γ 會與 PKCα 以及 COX-1 產生強烈的交互作用，進而降低 PKCα 的磷酸化
	- **抑制 COX-1** 的酵素活性（減少 TXB2 和 PGE2 的生成） TXB2 會造成血小板凝集
- *二級信使*
- ALA 能夠顯著提升血小板內的 cAMP 濃度 (部分受 PPAR 調控，由添加 PPAR 拮抗劑得知)
- ==必定有平行的機制影響 ALA==



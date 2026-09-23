---
created: 2026-09-21 17:20
updated: 2026-09-21 18:23
---

第一層 快速篩選
第二層 廣範圍的 PubMed MeSH 搜尋 ([國家生技信息中心](https://meshb-prev.nlm.nih.gov/record/ui?ui=D010431))
- 固定「藥物 + H2O2」
- 挖其他 cell model
- 確認濃度、處理時間、H2O2 condition 與 treatment sequence
第三層
- *把第二層程式化*
- 使用 PubMed / Europe PMC API 進行自動化文獻搜尋與交叉驗證
- 尚未實作

### 1. Dexmedetomidine

```text
(
  "Dexmedetomidine"[MeSH Terms]
  OR dexmedetomidine[Title/Abstract]
  OR "dexmedetomidine hydrochloride"[Title/Abstract]
  OR "MPV-1440"[Title/Abstract]
  OR Precedex[Title/Abstract]
)
AND
(
  "Hydrogen Peroxide"[MeSH Terms]
  OR "hydrogen peroxide"[Title/Abstract]
  OR H2O2[Title/Abstract]
)
```

### 2. α-Lipoic acid


```text
(
  "Thioctic Acid"[MeSH Terms]
  OR "alpha-lipoic acid"[Title/Abstract]
  OR "α-lipoic acid"[Title/Abstract]
  OR "lipoic acid"[Title/Abstract]
  OR "thioctic acid"[Title/Abstract]
)
AND
(
  "Hydrogen Peroxide"[MeSH Terms]
  OR "hydrogen peroxide"[Title/Abstract]
  OR H2O2[Title/Abstract]
)
```

### 3. Pentoxifylline

Pentoxifylline 是正式 MeSH term；MeSH 另外列有 **Oxpentyfilline、Trental、Torental、Agapurin、BL-191** 等名稱。([Meshb_prev][4])

```text
(
  "Pentoxifylline"[MeSH Terms]
  OR pentoxifylline[Title/Abstract]
  OR oxpentifylline[Title/Abstract]
  OR Trental[Title/Abstract]
  OR Torental[Title/Abstract]
  OR Agapurin[Title/Abstract]
  OR "BL-191"[Title/Abstract]
)
AND
(
  "Hydrogen Peroxide"[MeSH Terms]
  OR "hydrogen peroxide"[Title/Abstract]
  OR H2O2[Title/Abstract]
)
```

### 4. Naftidrofuryl

這個特別重要：正式 MeSH heading 是 **Nafronyl**，不是 Naftidrofuryl。MeSH entry terms 才包含 Naftidrofuryl、Nafronyl Oxalate、Praxilene、LS-121、Dusodril 等。([國家生技信息中心][5])

```text
(
  "Nafronyl"[MeSH Terms]
  OR naftidrofuryl[Title/Abstract]
  OR nafronyl[Title/Abstract]
  OR "nafronyl oxalate"[Title/Abstract]
  OR nafronyloxalate[Title/Abstract]
  OR "naftidrofuryl oxalate"[Title/Abstract]
  OR Praxilene[Title/Abstract]
  OR "LS-121"[Title/Abstract]
  OR LS121[Title/Abstract]
  OR Dusodril[Title/Abstract]
)
AND
(
  "Hydrogen Peroxide"[MeSH Terms]
  OR "hydrogen peroxide"[Title/Abstract]
  OR H2O2[Title/Abstract]
)
```

這個搜尋式尤其值得人工跑一次，因為先前 Naftidrofuryl 找不到文獻，很可能不是單純用 `naftidrofuryl` 就能判斷完。

### 5. LCZ696 / Sacubitril–Valsartan

這個比較麻煩，因為 NLM 將 **sacubitril and valsartan sodium hydrate drug combination** 收錄為 Supplementary Concept，而且 entry terms 包含 Entresto、LCZ696、LCZ-696、sacubitril-valsartan 等。([MeSH 瀏覽器][6])

所以我會故意把名稱寫得比較完整：

```text
(
  "sacubitril and valsartan sodium hydrate drug combination"[Supplementary Concept]
  OR "sacubitril valsartan"[Title/Abstract]
  OR "sacubitril/valsartan"[Title/Abstract]
  OR "sacubitril-valsartan"[Title/Abstract]
  OR LCZ696[Title/Abstract]
  OR "LCZ-696"[Title/Abstract]
  OR Entresto[Title/Abstract]
  OR (
    sacubitril[Title/Abstract]
    AND valsartan[Title/Abstract]
  )
  OR (
    LBQ657[Title/Abstract]
    AND valsartan[Title/Abstract]
  )
)
AND
(
  "Hydrogen Peroxide"[MeSH Terms]
  OR "hydrogen peroxide"[Title/Abstract]
  OR H2O2[Title/Abstract]
)
```

我特別加了 **LBQ657 + valsartan**，是因為有些 cell experiment 不一定直接寫商品複方 LCZ696，而會寫 sacubitril 的 active metabolite LBQ657 加 valsartan。如果只搜 `LCZ696`，有機會漏掉這類 mechanistic study。

而這套「第二層」我建議**先不要加入**：

```text
AND cardiomyocyte
AND oxidative stress
AND cell
```

因為這些限制反而可能讓你漏文獻。尤其 `"Hydrogen Peroxide"[MeSH Terms]` 已經足以鎖定 stress 核心；你的納入條件又是「一定要 H2O2」，所以沒有必要用 `"Oxidative Stress"[MeSH]` 取代 H2O2。Hydrogen Peroxide 本身就是 Reactive Oxygen Species / peroxide hierarchy 下的正式 MeSH term。([國家生技信息中心][1])

如果跑出來的結果真的太多，再加一個**第二階段 narrowing block**：

```text
AND
(
  cell*[Title/Abstract]
  OR "Cells, Cultured"[MeSH Terms]
  OR "Cell Line"[MeSH Terms]
  OR "Cell Line, Tumor"[MeSH Terms]
)
```

這樣你的三層架構其實滿清楚：

**Layer 1：GPT + 指定 cell hierarchy**
→ 快速找最接近 AC16 的高價值文獻。

**Layer 2：人工 broad MeSH**
→ 五個 drug block × H2O2 block，不限制細胞，專門補漏。

**Layer 3：API**
→ 未來用 PubMed E-utilities / Europe PMC API 對同一套 query 批量抓 PMID、DOI、abstract，再與前兩層做去重與交叉驗證。

這樣跟老師報告時，第 3 層「尚未實作」反而很好解釋：它不是另一套搜尋邏輯，而是**把第二層已經確認過的搜尋邏輯程式化**。這樣整個研究方法會比單純說「我叫 GPT 幫我找文獻」扎實很多。

[1]: https://www.ncbi.nlm.nih.gov/mesh/68006861?utm_source=chatgpt.com "Hydrogen Peroxide - MeSH - NCBI"
[2]: https://www.ncbi.nlm.nih.gov/mesh?Cmd=ShowDetailView&Db=mesh&TermToSearch=68020927&utm_source=chatgpt.com "Dexmedetomidine - MeSH - NCBI"
[3]: https://www.ncbi.nlm.nih.gov/mesh/68008063?utm_source=chatgpt.com "Thioctic Acid - MeSH - NCBI"
[4]: https://meshb-prev.nlm.nih.gov/record/ui?ui=D010431&utm_source=chatgpt.com "MeSH Browser"
[5]: https://www.ncbi.nlm.nih.gov/mesh/68009257?utm_source=chatgpt.com "Nafronyl - MeSH - NCBI"
[6]: https://meshb.nlm.nih.gov/record/ui?ui=C549068&utm_source=chatgpt.com "MeSH Browser"

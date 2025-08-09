---
category: 利尿劑
tags:
  - 藥理藥化
  - CAIs
  - 磺胺類
  - 利尿劑
created: 2025-03-30
updated: 2025-04-24 21:07
source:
  - 藥理藥化平安符
Abstract: 藥物個論
---

#首刷 #review #GEN3

## 🔹 1. 基本資訊
- **藥名（Drug Name）**：Acetazolamide
- **分類（Category）**：CAIs、磺胺類
- **MOA（Mechanism of Action）**：
?
> [!ERROR] 一句話MOA
> - 抑制近曲小管內碳酸酐酶活性，減少H⁺分泌與HCO₃⁻重吸收，導致鹼性尿並產生輕度利尿作用。


### 結構

#需要結構 


## 🔹 2. Acetazolamide 相關字尾/口訣(3)
?
> [!tip] 口訣
> - -azolamide、-phenamide 不用特別記
> - 結構由 acetyl + azole環 + sulfoneamide (磺胺類)

## 🔹 3. 特色
#### 🧪 藥理（Pharmacology）

- 治療青光眼、高山症(通用)
- **癲癇治療輔助劑** - 特殊



#### 🧬 藥化（Medicinal Chemistry）
- 可增加 鋰鹽 的排泄，避免中毒
- Sulfonamide 基團（-SO₂NH₂）為作用核心，可與 CA 的 **Zn²⁺ 結合**抑制酶活性


#### ⚡副作用（Adverse Effects）

- 酸中毒、嘔吐


## 🔹 4. ADME（藥代動力學）
 - 不重要
## 🔹 5. 比較、連結

- [[CAIs]]
##### 同類藥物(1)
?
- [[Dichlorphenamide]]

##### 類似藥物(1) - 相關性比較高那種
?
- [[Methazolamide]]



```dataviewjs
// ---------- 標籤推薦區塊（以列表呈現） ----------

// 排除標籤（藥理藥化 + 當前 category）
const excludeTags = ["藥理藥化", dv.current().category];

// 擷取當前筆記的有效標籤（排除上面兩項）
const currentTags = dv.current().tags?.filter(t => !excludeTags.includes(t)) ?? [];

// 💡 顯示用標籤：dash 改為空格（預先處理好）
const displayTag = t => t.replace(/-/g, " ");
const displayTags = currentTags.map(displayTag);

let allCandidates = dv.pages()
  .where(p => p.file?.path?.startsWith("國考/") && p.tags && p.file.name !== dv.current().file.name);

// 先分出 multi 和 single
let multiMatch = [];
let singleMatch = [];

for (let p of allCandidates) {
  const matchCount = currentTags.reduce((acc, tag) => acc + (p.tags.includes(tag) ? 1 : 0), 0);
  if (matchCount >= 2) {
    multiMatch.push(p);
  } else if (matchCount === 1) {
    singleMatch.push(p);
  }
}

// 建立 singleMatch 的分類 group
let singleGroups = {};
for (let p of singleMatch) {
  let matchedTag = currentTags.find(tag => p.tags.includes(tag));
  if (matchedTag) {
    if (!singleGroups[matchedTag]) singleGroups[matchedTag] = [];
    singleGroups[matchedTag].push(p);
  }
}

// 合併總筆數（無重複）
let totalUnique = new Set([...multiMatch, ...singleMatch].map(p => p.file.path)).size;

dv.header(5, `相關藥物（共 ${totalUnique} 筆）`);

// 🟦 多標籤命中的區塊
if (multiMatch.length > 0) {
  dv.header(6, `▸ ${displayTags.join("、")}（${multiMatch.length}）`);
  dv.list(
    multiMatch.map(p => {
      const tagsToShow = p.tags
        .filter(t => !excludeTags.includes(t))
        .map(displayTag);
      return `${p.file.link}　${tagsToShow.join("、")}`;
    })
  );
}

// 🟩 單一標籤命中的區塊（依照該標籤分類）
for (let [tag, pages] of Object.entries(singleGroups)) {
  const display = displayTag(tag);
  dv.header(6, `▸ ${display}（${pages.length}）`);
  dv.list(
    pages.map(p => {
      const tagsToShow = p.tags
        .filter(t => !excludeTags.includes(t) && t !== tag)
        .map(displayTag);
      return `${p.file.link}　${tagsToShow.join("、")}`;
    })
  );
}

// 🔕 無結果時提醒
if (multiMatch.length === 0 && Object.keys(singleGroups).length === 0) {
  dv.paragraph("沒有找到與本藥物具有相同標籤的其他筆記。");
}

```



## 🔹 6. 閃卡區

- Acetazolamide最大特色::可增加 鋰鹽 的排泄，避免中毒。作為 **癲癇治療輔助劑**

- Acetazolamide藥名拆字(3)::Acet-（乙醯基）+ -azol-（azole 環）+ -amide（酰胺）→ 結構中含有 acetyl、azole 環與 sulfonamide 結構
- Acetazolamide所屬類別(2)::碳酸酐酶抑制劑（Carbonic Anhydrase Inhibitors, CAIs）、磺胺類藥物（Sulfonamides）


/**
 * Obsidian Templater 腳本：
 * 將目前檔案內容中的非法符號替換成合法符號
 * 用法：<%* await tp.user.sanitize_content() %>
 */
module.exports = async (tp) => {
  const app = tp?.app ?? window.app;
  const file = tp?.file?.path ? app.vault.getAbstractFileByPath(tp.file.path) : app.workspace.getActiveFile();

  if (!file) {
    new Notice("⚠️ 無法取得目前筆記，請先開啟一個檔案再執行模板。");
    return;
  }

  // 替換表（可自行調整）
  const replacements = {
    "\\": "／",
    "/": "／",
    ":": "：",
    "*": "＊",
    "?": "？",
    "\"": "”",
    "<": "〈",
    ">": "〉",
    "|": "｜"
  };

  // 讀取原始內容
  const content = await app.vault.read(file);
  let newContent = content;
  let replacedCount = 0;

  // 執行替換
  for (const [bad, good] of Object.entries(replacements)) {
    const regex = new RegExp(bad.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"), "g");
    if (regex.test(newContent)) {
      newContent = newContent.replace(regex, good);
      replacedCount++;
    }
  }

  // 若無更動
  if (replacedCount === 0 || newContent === content) {
    new Notice("✅ 內容中沒有需要替換的符號。");
    return;
  }

  // 確認再寫回
  const confirmMsg = `將替換 ${replacedCount} 種非法符號，是否執行？`;
  if (!window.confirm(confirmMsg)) {
    new Notice("❎ 已取消替換。");
    return;
  }

  await app.vault.modify(file, newContent);
  new Notice(`✅ 已完成內容替換，共修正 ${replacedCount} 類符號。`);
};
import fs from "node:fs/promises";

const requiredFields = [
  "id",
  "title",
  "en",
  "department",
  "category",
  "date",
  "lead",
  "clearance",
  "abstract",
  "source",
];
const isText = (value) => typeof value === "string" && value.trim().length > 0;

export function validateContent(content) {
  const errors = [];
  if (!content || typeof content !== "object" || Array.isArray(content)) {
    throw new Error("档案数据必须是 JSON 对象。");
  }
  for (const key of ["categories", "columns"]) {
    const names = content[key];
    if (!Array.isArray(names) || names.length !== 5 || !names.every(isText)) {
      errors.push(`${key}：必须包含五个非空分类名称`);
    } else if (new Set(names).size !== 5 || names.includes("全部档案")) {
      errors.push(`${key}：分类名称不能重复，也不能使用“全部档案”`);
    }
  }
  const categories = Array.isArray(content.categories)
    ? content.categories
    : [];
  const columns = Array.isArray(content.columns) ? content.columns : [];
  if (
    categories.some((name) => !columns.includes(name)) ||
    columns.some((name) => !categories.includes(name))
  ) {
    errors.push("categories 与 columns 必须包含相同的五个分类（顺序可以不同）");
  }
  const records = Array.isArray(content.records) ? content.records : [];
  if (records.length < 25) errors.push("records：至少需要二十五份档案");
  const ids = new Set();
  let lastNumber = 0;
  records.forEach((record, index) => {
    const label = `records[${index}]`;
    if (!record || typeof record !== "object" || Array.isArray(record)) {
      errors.push(`${label}：必须是档案对象`);
      return;
    }
    for (const key of requiredFields) {
      if (!isText(record[key])) errors.push(`${label}.${key}：必须是非空文本`);
    }
    const match = /^X-(\d{3})$/.exec(record.id ?? "");
    if (!match)
      errors.push(`${label}.id：应为 X-001 形式的稳定编号`);
    else {
      const number = Number(match[1]);
      if (number <= lastNumber)
        errors.push(`${label}.id：编号须严格递增，不能重复或倒序`);
      lastNumber = number;
    }
    if (ids.has(record.id)) errors.push(`${label}.id：重复编号 ${record.id}`);
    ids.add(record.id);
    if (!categories.includes(record.category))
      errors.push(`${label}.category：未知分类 ${record.category}`);
    if (
      !Array.isArray(record.findings) ||
      record.findings.length === 0 ||
      !record.findings.every(isText)
    ) {
      errors.push(`${label}.findings：必须包含至少一条非空研究记录`);
    }
    try {
      const url = new URL(record.source);
      if (!["https:", "http:"].includes(url.protocol)) throw new Error();
    } catch {
      errors.push(`${label}.source：必须是有效的 HTTP 或 HTTPS 链接`);
    }
  });
  for (const name of columns) {
    const own = records.filter((record) => record?.category === name).length;
    if (own < 4 || own > 8) {
      errors.push(`分类“${name}”：需要四到八份档案`);
    }
  }
  if (errors.length)
    throw new Error(`档案数据校验失败：\n- ${errors.join("\n- ")}`);
  return content;
}

export async function loadContent() {
  return validateContent(
    JSON.parse(
      await fs.readFile(
        new URL("../content/archives.json", import.meta.url),
        "utf8",
      ),
    ),
  );
}

export function archiveText(r) {
  // Private documents are reachable only through the in-site hyperlink.
  const sourcePath = new URL(r.source).pathname;
  const reference = sourcePath.startsWith("/profile-archive/docs/")
    ? "个人简历 PDF（请通过站内 VISIT SOURCE 打开）"
    : r.source;
  return `\uFEFFHAOBIN LUO · PERSONAL ARCHIVE\nFILE ${r.id} / ${r.title}\n${r.en}\n\n领域：${r.department}\n时间：${r.date}\n角色：${r.lead}\n访问范围：${r.clearance}\n\n${r.abstract}\n\n要点记录\n${r.findings.map((f, i) => `${i + 1}. ${f}`).join("\n")}\n\n延伸参考：${reference}\n本文为个人履历与项目记录的精简条目。\n`;
}

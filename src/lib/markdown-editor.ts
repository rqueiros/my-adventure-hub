import yaml from "js-yaml";

export type EditorField = {
  key: string; label: string; type: string; required?: boolean;
  options?: { value: string; label: string }[];
  min?: number; max?: number; pattern?: string;
};
export type EditorFacet = { key: string; label: string; prefix: string; fields: EditorField[] };
export type EditorConfig = { labels: Record<string, string>; facets: EditorFacet[] };
const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/;

export function parseDocument(raw: string) {
  const match = raw.match(frontmatter);
  if (!match) throw new Error("document");
  const data: unknown = yaml.load(match[1]);
  if (!data || typeof data !== "object" || Array.isArray(data)) throw new Error("document");
  return { data: data as Record<string, unknown>, body: match[2] ?? "" };
}

export function createEditorItem(facet: EditorFacet, values: Record<string, string>) {
  const item: Record<string, unknown> = {};
  for (const field of facet.fields) {
    const value = (values[field.key] ?? "").trim();
    if (!value) {
      if (field.required) throw new Error("invalid");
      continue;
    }
    if (field.options && !field.options.some((option) => option.value === value)) throw new Error("invalid");
    if (field.type === "date" && (!/^\d{4}-\d{2}-\d{2}$/.test(value) || !Number.isFinite(Date.parse(value)) || new Date(value).toISOString().slice(0, 10) !== value)) throw new Error("invalid");
    if (field.pattern && !new RegExp(`^(?:${field.pattern})$`).test(value)) throw new Error("invalid");
    if (field.type === "url" && !/^https?:\/\/\S+$/i.test(value)) throw new Error("invalid");
    if (field.key === "image" && !/^(?:https?:\/\/\S+|\/(?!\/)[^\s]+)$/i.test(value)) throw new Error("invalid");
    if (field.type === "number") {
      const number = Number(value);
      if (!Number.isFinite(number) || (field.min !== undefined && number < field.min) || (field.max !== undefined && number > field.max)) throw new Error("invalid");
      item[field.key] = number;
    } else if (field.type === "lines") {
      item[field.key] = value.split(/\r?\n/).map((line) => line.trim()).filter(Boolean);
    } else {
      item[field.key] = value;
    }
  }
  if (facet.key === "running") item.year = Number(String(item.date).slice(0, 4));
  return item;
}

const dumpOptions = { lineWidth: -1, noRefs: true, forceQuotes: true, quotingType: '"' as const };
export function generateMarkdown(raw: string, item: Record<string, unknown>) {
  const { data, body } = parseDocument(raw);
  if (!Array.isArray(data.items)) throw new Error("document");
  if (data.items.some((existing) => existing && String(existing.id) === String(item.id))) throw new Error("duplicate");
  const snippet = yaml.dump([item], dumpOptions).split("\n").map((line) => line ? `  ${line}` : line).join("\n");
  const complete = `---\n${yaml.dump({ ...data, items: [...data.items, item] }, dumpOptions)}---\n${body}`;
  return { snippet, complete };
}

export function nextId(raw: string, prefix: string) {
  const { data } = parseDocument(raw);
  if (!Array.isArray(data.items)) throw new Error("document");
  const used = new Set(data.items.map((item) => String(item?.id)));
  let index = 1;
  while (used.has(`${prefix}${index}`)) index += 1;
  return `${prefix}${index}`;
}